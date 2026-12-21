import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const TIMEZONE = "Europe/Bucharest";
const STALE_AFTER_HOURS = 36;
const ROOM_CALENDARS = {
  "room-1":
    "8cba78375a194dddb59d822188b516cfc88550d4c0c03f110efd45fa266c914c@group.calendar.google.com",
  "room-2":
    "d20026cbef97fda2428d0d4d11f1c7df1c848761ad247047b0a381df7215a582@group.calendar.google.com",
  "room-3":
    "9589423dcac386aec5fab1ea3f0155efa28c524f9280e04069c631d42e4be90f@group.calendar.google.com",
};

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = resolve(root, "public/availability.json");

function todayInBucharest(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function addDays(iso, amount) {
  const [year, month, day] = iso.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + amount));
  return next.toISOString().slice(0, 10);
}

function unfoldIcs(text) {
  return text.replace(/\r\n/g, "\n").replace(/\n[ \t]/g, "");
}

function bucharestDateFromStamp(value, tzid) {
  if (/^\d{8}$/.test(value)) {
    return `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`;
  }

  const match = value.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z)?$/);
  if (!match) {
    throw new Error(`Unsupported calendar timestamp: ${value}`);
  }

  const [, year, month, day, hour, minute, second, zulu] = match;
  const utcGuess = Date.UTC(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute),
    Number(second),
  );
  if (!zulu && tzid === TIMEZONE) {
    return `${year}-${month}-${day}`;
  }
  if (!zulu && tzid && tzid !== "UTC") {
    throw new Error(`Unexpected event timezone: ${tzid}`);
  }
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(utcGuess));
}

function parseOccupiedIntervals(icsText) {
  const text = unfoldIcs(icsText);
  if (!text.includes("BEGIN:VCALENDAR") || !text.includes("END:VCALENDAR")) {
    throw new Error("Response is not a complete iCalendar document");
  }

  const timezone = text.match(/^X-WR-TIMEZONE:(.*)$/m)?.[1]?.trim();
  if (timezone && timezone !== TIMEZONE) {
    throw new Error(`Calendar timezone is ${timezone}, expected ${TIMEZONE}`);
  }

  const events = [...text.matchAll(/BEGIN:VEVENT\n([\s\S]*?)\nEND:VEVENT/g)];
  if (events.length === 0) {
    throw new Error("Calendar feed contained no events to interpret");
  }

  const occupied = [];
  for (const [, body] of events) {
    const lines = body.split("\n");
    const fields = {};
    for (const line of lines) {
      const separator = line.indexOf(":");
      if (separator === -1) continue;
      const rawKey = line.slice(0, separator);
      const value = line.slice(separator + 1).trim();
      const [name, ...params] = rawKey.split(";");
      fields[name] = { value, params };
    }

    if (fields.STATUS?.value === "CANCELLED") continue;
    if (!fields.DTSTART || !fields.DTEND) {
      throw new Error("Calendar event is missing DTSTART or DTEND");
    }

    const startTzid = fields.DTSTART.params.find((param) => param.startsWith("TZID="))?.slice(5);
    const endTzid = fields.DTEND.params.find((param) => param.startsWith("TZID="))?.slice(5);
    const start = bucharestDateFromStamp(fields.DTSTART.value, startTzid);
    const end = bucharestDateFromStamp(fields.DTEND.value, endTzid);
    if (start >= end) {
      throw new Error(`Calendar event has an invalid range ${start} → ${end}`);
    }
    occupied.push({ start, end });
  }

  occupied.sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end));
  return occupied;
}

async function fetchCalendar(calendarId) {
  const url = `https://calendar.google.com/calendar/ical/${encodeURIComponent(calendarId)}/public/basic.ics`;
  const response = await fetch(url, {
    headers: { Accept: "text/calendar", "User-Agent": "csobogo-availability-sync" },
  });
  if (!response.ok) {
    throw new Error(`Calendar request failed with HTTP ${response.status}`);
  }
  const contentType = response.headers.get("content-type") || "";
  const body = await response.text();
  if (!contentType.includes("text/calendar") && !body.startsWith("BEGIN:VCALENDAR")) {
    throw new Error(`Unexpected calendar content type: ${contentType || "missing"}`);
  }
  if (body.length < 40) {
    throw new Error("Calendar response was incomplete");
  }
  return parseOccupiedIntervals(body);
}

function unverifiedPayload(reason, now = new Date()) {
  const today = todayInBucharest(now);
  return {
    generatedAt: now.toISOString(),
    timezone: TIMEZONE,
    source: "google-calendar-public-ics",
    coverage: { start: today, end: addDays(today, 1) },
    status: "unverified",
    staleAfterHours: STALE_AFTER_HOURS,
    rooms: {
      "room-1": { status: "unverified", occupied: [] },
      "room-2": { status: "unverified", occupied: [] },
      "room-3": { status: "unverified", occupied: [] },
    },
    error: reason,
  };
}

async function writePayload(payload) {
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(payload, null, 2)}\n`);
}

async function main() {
  const now = new Date();
  const today = todayInBucharest(now);
  const coverageEnd = `${Number(today.slice(0, 4)) + 1}-10-01`;

  try {
    const rooms = {};
    for (const [roomId, calendarId] of Object.entries(ROOM_CALENDARS)) {
      rooms[roomId] = {
        status: "ok",
        occupied: await fetchCalendar(calendarId),
      };
    }

    const payload = {
      generatedAt: now.toISOString(),
      timezone: TIMEZONE,
      source: "google-calendar-public-ics",
      coverage: { start: today, end: coverageEnd },
      status: "ok",
      staleAfterHours: STALE_AFTER_HOURS,
      rooms,
    };
    await writePayload(payload);
    console.log(
      `Wrote sanitized availability for ${Object.keys(rooms).length} rooms, coverage ${today} → ${coverageEnd}`,
    );
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Unknown synchronization error";
    await writePayload(unverifiedPayload(reason, now));
    console.error(`Availability sync failed: ${reason}`);
    process.exitCode = 1;
  }
}

await main();

export const TIMEZONE = "Europe/Bucharest";
export const ROOM_IDS = ["room-1", "room-2", "room-3"] as const;
export const STAY_IDS = ["whole-house", ...ROOM_IDS] as const;
export const MIN_NIGHTS = 2;
export const STALE_AFTER_HOURS = 36;
export const ROOM_CAPACITIES = {
  "whole-house": 9,
  "room-1": 3,
  "room-2": 4,
  "room-3": 2,
} as const;

export type RoomId = (typeof ROOM_IDS)[number];
export type StayId = (typeof STAY_IDS)[number];
export type DayStatus = "available" | "occupied" | "off-season" | "unknown" | "past";
export type RangeIssue =
  | "min-stay"
  | "occupied"
  | "off-season"
  | "unknown"
  | "past"
  | "order"
  | "capacity";

export interface OccupiedInterval {
  start: string;
  end: string;
}

export interface RoomAvailability {
  status: "ok" | "unverified";
  occupied: OccupiedInterval[];
}

export interface AvailabilityFile {
  generatedAt: string;
  timezone: string;
  source: string;
  coverage: { start: string; end: string };
  status: "ok" | "unverified";
  staleAfterHours: number;
  rooms: Record<RoomId, RoomAvailability>;
  error?: string;
}

export interface CivilDate {
  year: number;
  month: number;
  day: number;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function isIsoDate(value: string): boolean {
  if (!ISO_DATE.test(value)) return false;
  const parsed = parseIsoDate(value);
  return formatIsoDate(parsed) === value;
}

export function parseIsoDate(value: string): CivilDate {
  const [year, month, day] = value.split("-").map(Number);
  return { year, month, day };
}

export function formatIsoDate(date: CivilDate): string {
  return `${String(date.year).padStart(4, "0")}-${String(date.month).padStart(2, "0")}-${String(date.day).padStart(2, "0")}`;
}

export function addDays(iso: string, amount: number): string {
  const date = parseIsoDate(iso);
  const utc = Date.UTC(date.year, date.month - 1, date.day + amount);
  const next = new Date(utc);
  return formatIsoDate({
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
  });
}

export function compareIso(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function nightsBetween(arrival: string, departure: string): number {
  const start = parseIsoDate(arrival);
  const end = parseIsoDate(departure);
  const ms =
    Date.UTC(end.year, end.month - 1, end.day) - Date.UTC(start.year, start.month - 1, start.day);
  return Math.round(ms / 86_400_000);
}

export function eachNight(arrival: string, departure: string): string[] {
  const nights: string[] = [];
  for (let cursor = arrival; compareIso(cursor, departure) < 0; cursor = addDays(cursor, 1)) {
    nights.push(cursor);
  }
  return nights;
}

export function weekdayMondayFirst(iso: string): number {
  const date = parseIsoDate(iso);
  const weekday = new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay();
  return weekday === 0 ? 6 : weekday - 1;
}

export function todayInBucharest(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isOperatingNight(iso: string): boolean {
  const { month, day } = parseIsoDate(iso);
  if (month > 5 && month < 8) return true;
  if (month === 5) return day >= 1;
  if (month === 8) return day <= 31;
  return false;
}

export function isSeasonCheckoutDay(iso: string): boolean {
  const { month, day } = parseIsoDate(iso);
  return month === 9 && day === 1;
}

export function isSeasonBoundaryNight(iso: string): boolean {
  return isSeasonCheckoutDay(iso);
}

export function isWinterDate(iso: string): boolean {
  const { month, day } = parseIsoDate(iso);
  if (month === 9) return day >= 2;
  return month < 5 || month > 9;
}

export function initialVisibleMonth(today: string): { year: number; month: number } {
  const { year, month } = parseIsoDate(today);
  if (month < 5) return { year, month: 5 };
  if (month >= 9) return { year: year + 1, month: 5 };
  return { year, month };
}

export function monthMatrix(year: number, month: number): Array<string | null> {
  const first = formatIsoDate({ year, month, day: 1 });
  const leading = weekdayMondayFirst(first);
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: Array<string | null> = Array.from({ length: leading }, () => null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(formatIsoDate({ year, month, day }));
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function intervalOccupiesNight(interval: OccupiedInterval, night: string): boolean {
  return compareIso(night, interval.start) >= 0 && compareIso(night, interval.end) < 0;
}

export function roomNightOccupied(room: RoomAvailability | undefined, night: string): boolean | null {
  if (!room || room.status !== "ok") return null;
  return room.occupied.some((interval) => intervalOccupiesNight(interval, night));
}

export function stayNightOccupied(
  availability: AvailabilityFile | null,
  stay: StayId,
  night: string,
): boolean | null {
  if (!availability || availability.status !== "ok") return null;
  if (stay === "whole-house") {
    const states = ROOM_IDS.map((roomId) => roomNightOccupied(availability.rooms[roomId], night));
    if (states.some((state) => state === null)) return null;
    return states.some(Boolean);
  }
  return roomNightOccupied(availability.rooms[stay], night);
}

export function isAvailabilityFresh(
  availability: AvailabilityFile | null,
  now = new Date(),
): boolean {
  if (!availability || availability.status !== "ok") return false;
  if (availability.timezone !== TIMEZONE) return false;
  const generated = Date.parse(availability.generatedAt);
  if (!Number.isFinite(generated)) return false;
  const maxAgeMs = (availability.staleAfterHours || STALE_AFTER_HOURS) * 3_600_000;
  if (now.getTime() - generated > maxAgeMs) return false;
  return ROOM_IDS.every((roomId) => availability.rooms[roomId]?.status === "ok");
}

export function parseAvailabilityFile(value: unknown): AvailabilityFile | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Partial<AvailabilityFile>;
  if (!data.generatedAt || !data.coverage || !data.rooms) return null;
  if (!isIsoDate(data.coverage.start) || !isIsoDate(data.coverage.end)) return null;

  const rooms = {} as Record<RoomId, RoomAvailability>;
  for (const roomId of ROOM_IDS) {
    const room = data.rooms[roomId];
    if (!room || (room.status !== "ok" && room.status !== "unverified") || !Array.isArray(room.occupied)) {
      return null;
    }
    const occupied: OccupiedInterval[] = [];
    for (const interval of room.occupied) {
      if (!interval || !isIsoDate(interval.start) || !isIsoDate(interval.end)) return null;
      if (compareIso(interval.start, interval.end) >= 0) return null;
      occupied.push({ start: interval.start, end: interval.end });
    }
    rooms[roomId] = { status: room.status, occupied };
  }

  return {
    generatedAt: data.generatedAt,
    timezone: data.timezone || "",
    source: data.source || "",
    coverage: data.coverage,
    status: data.status === "ok" ? "ok" : "unverified",
    staleAfterHours: data.staleAfterHours || STALE_AFTER_HOURS,
    rooms,
    error: data.error,
  };
}

export function nightStatus(options: {
  iso: string;
  today: string;
  stay: StayId;
  availability: AvailabilityFile | null;
  fresh: boolean;
}): DayStatus {
  const { iso, today, stay, availability, fresh } = options;
  if (compareIso(iso, today) < 0) return "past";
  if (isWinterDate(iso) || (!isOperatingNight(iso) && !isSeasonBoundaryNight(iso))) return "off-season";
  if (isSeasonBoundaryNight(iso)) return "unknown";
  if (!fresh || !availability) return "unknown";
  if (compareIso(iso, availability.coverage.start) < 0 || compareIso(iso, availability.coverage.end) >= 0) {
    return "unknown";
  }
  const occupied = stayNightOccupied(availability, stay, iso);
  if (occupied === null) return "unknown";
  return occupied ? "occupied" : "available";
}

export function canSelectArrival(status: DayStatus): boolean {
  return status === "available";
}

export function canSelectDeparture(options: {
  iso: string;
  arrival: string;
  today: string;
  stay: StayId;
  availability: AvailabilityFile | null;
  fresh: boolean;
}): boolean {
  const { iso, arrival, today, stay, availability, fresh } = options;
  if (compareIso(iso, arrival) <= 0) return false;
  if (compareIso(iso, today) < 0) return false;
  const nights = eachNight(arrival, iso);
  if (nights.length < MIN_NIGHTS) return false;
  return nights.every((night) => nightStatus({ iso: night, today, stay, availability, fresh }) === "available");
}

export function validateRange(options: {
  arrival: string;
  departure: string;
  guests?: number;
  today: string;
  stay: StayId;
  availability: AvailabilityFile | null;
  fresh: boolean;
}): RangeIssue | null {
  const { arrival, departure, guests, today, stay, availability, fresh } = options;
  if (compareIso(departure, arrival) <= 0) return "order";
  if (compareIso(arrival, today) < 0) return "past";
  if (nightsBetween(arrival, departure) < MIN_NIGHTS) return "min-stay";
  if (typeof guests === "number" && guests > ROOM_CAPACITIES[stay]) return "capacity";

  for (const night of eachNight(arrival, departure)) {
    const status = nightStatus({ iso: night, today, stay, availability, fresh });
    if (status === "occupied") return "occupied";
    if (status === "off-season" || status === "past") return "off-season";
    if (status !== "available") return "unknown";
  }

  const checkoutStatus = nightStatus({
    iso: departure,
    today,
    stay,
    availability,
    fresh,
  });
  if (checkoutStatus === "past") return "past";
  if (isWinterDate(departure)) return "off-season";
  return null;
}

export function unverifiedAvailability(reason: string, now = new Date()): AvailabilityFile {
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

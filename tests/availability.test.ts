import assert from "node:assert/strict";
import test from "node:test";
import {
  ROOM_CAPACITIES,
  canSelectDeparture,
  eachNight,
  initialVisibleMonth,
  isAvailabilityFresh,
  isOperatingNight,
  monthMatrix,
  nightStatus,
  parseAvailabilityFile,
  stayNightOccupied,
  validateRange,
  weekdayMondayFirst,
  type AvailabilityFile,
} from "../src/lib/availability.ts";

const freshFile: AvailabilityFile = {
  generatedAt: "2026-12-21T12:00:00.000Z",
  timezone: "Europe/Bucharest",
  source: "google-calendar-public-ics",
  coverage: { start: "2026-12-21", end: "2027-10-01" },
  status: "ok",
  staleAfterHours: 36,
  rooms: {
    "room-1": {
      status: "ok",
      occupied: [
        { start: "2027-05-03", end: "2027-05-07" },
        { start: "2027-05-10", end: "2027-05-14" },
      ],
    },
    "room-2": {
      status: "ok",
      occupied: [{ start: "2027-05-07", end: "2027-05-10" }],
    },
    "room-3": {
      status: "ok",
      occupied: [{ start: "2027-06-01", end: "2027-06-04" }],
    },
  },
};

const now = new Date("2026-12-21T12:00:00.000Z");
const today = "2026-12-21";

test("Monday is the first weekday and May 2027 starts on Saturday", () => {
  assert.equal(weekdayMondayFirst("2027-05-01"), 5);
  const cells = monthMatrix(2027, 5);
  assert.equal(cells[0], null);
  assert.equal(cells[5], "2027-05-01");
  assert.equal(cells.length % 7, 0);
});

test("closed December starts the calendar in the next May", () => {
  assert.deepEqual(initialVisibleMonth("2026-12-21"), { year: 2027, month: 5 });
  assert.deepEqual(initialVisibleMonth("2027-04-12"), { year: 2027, month: 5 });
  assert.deepEqual(initialVisibleMonth("2027-07-08"), { year: 2027, month: 7 });
});

test("operating nights run from 1 May through 31 August", () => {
  assert.equal(isOperatingNight("2027-05-01"), true);
  assert.equal(isOperatingNight("2027-08-31"), true);
  assert.equal(isOperatingNight("2027-09-01"), false);
  assert.equal(isOperatingNight("2027-04-30"), false);
});

test("adjacent bookings leave the checkout day free for a new arrival", () => {
  assert.equal(stayNightOccupied(freshFile, "room-1", "2027-05-06"), true);
  assert.equal(stayNightOccupied(freshFile, "room-1", "2027-05-07"), false);
  assert.equal(
    nightStatus({
      iso: "2027-05-07",
      today,
      stay: "room-1",
      availability: freshFile,
      fresh: true,
    }),
    "available",
  );
});

test("overlapping occupied nights cannot be selected", () => {
  assert.equal(
    validateRange({
      arrival: "2027-05-05",
      departure: "2027-05-08",
      today,
      stay: "room-1",
      availability: freshFile,
      fresh: true,
    }),
    "occupied",
  );
});

test("minimum stay of two nights is required", () => {
  assert.equal(
    validateRange({
      arrival: "2027-05-07",
      departure: "2027-05-08",
      today,
      stay: "room-1",
      availability: freshFile,
      fresh: true,
    }),
    "min-stay",
  );
  assert.equal(
    canSelectDeparture({
      iso: "2027-05-08",
      arrival: "2027-05-07",
      today,
      stay: "room-1",
      availability: freshFile,
      fresh: true,
    }),
    false,
  );
});

test("a valid two-night stay can end on a checkout boundary", () => {
  assert.equal(
    validateRange({
      arrival: "2027-05-07",
      departure: "2027-05-10",
      today,
      stay: "room-1",
      availability: freshFile,
      fresh: true,
    }),
    null,
  );
  assert.deepEqual(eachNight("2027-05-07", "2027-05-10"), ["2027-05-07", "2027-05-08", "2027-05-09"]);
});

test("whole-house availability requires all three rooms", () => {
  assert.equal(stayNightOccupied(freshFile, "whole-house", "2027-05-08"), true);
  assert.equal(stayNightOccupied(freshFile, "room-1", "2027-05-08"), false);
  assert.equal(stayNightOccupied(freshFile, "whole-house", "2027-05-14"), false);
  assert.equal(
    validateRange({
      arrival: "2027-05-14",
      departure: "2027-05-16",
      today,
      stay: "whole-house",
      availability: freshFile,
      fresh: true,
    }),
    null,
  );
});

test("room capacities stay 3, 4 and 2, with 9 for the whole house", () => {
  assert.equal(ROOM_CAPACITIES["room-1"], 3);
  assert.equal(ROOM_CAPACITIES["room-2"], 4);
  assert.equal(ROOM_CAPACITIES["room-3"], 2);
  assert.equal(ROOM_CAPACITIES["whole-house"], 9);
  assert.equal(
    validateRange({
      arrival: "2027-05-14",
      departure: "2027-05-16",
      guests: 3,
      today,
      stay: "room-3",
      availability: freshFile,
      fresh: true,
    }),
    "capacity",
  );
});

test("winter dates and the unverified 1 September night are not bookable", () => {
  assert.equal(
    nightStatus({
      iso: "2027-01-15",
      today,
      stay: "room-1",
      availability: freshFile,
      fresh: true,
    }),
    "off-season",
  );
  assert.equal(
    nightStatus({
      iso: "2027-04-20",
      today: "2027-04-01",
      stay: "room-1",
      availability: freshFile,
      fresh: true,
    }),
    "off-season",
  );
  assert.equal(
    nightStatus({
      iso: "2027-09-01",
      today,
      stay: "room-1",
      availability: freshFile,
      fresh: true,
    }),
    "unknown",
  );
  assert.equal(
    validateRange({
      arrival: "2027-08-30",
      departure: "2027-09-02",
      today,
      stay: "room-1",
      availability: freshFile,
      fresh: true,
    }),
    "unknown",
  );
  assert.equal(
    validateRange({
      arrival: "2027-08-30",
      departure: "2027-09-01",
      today,
      stay: "room-1",
      availability: freshFile,
      fresh: true,
    }),
    null,
  );
});

test("missing, incomplete or stale calendar data never looks available", () => {
  assert.equal(parseAvailabilityFile({ generatedAt: "nope" }), null);
  assert.equal(isAvailabilityFresh(null, now), false);
  assert.equal(
    isAvailabilityFresh(
      { ...freshFile, generatedAt: "2026-12-18T12:00:00.000Z" },
      now,
    ),
    false,
  );
  assert.equal(
    nightStatus({
      iso: "2027-05-20",
      today,
      stay: "room-2",
      availability: null,
      fresh: false,
    }),
    "unknown",
  );
  assert.equal(
    stayNightOccupied(
      {
        ...freshFile,
        rooms: {
          ...freshFile.rooms,
          "room-2": { status: "unverified", occupied: [] },
        },
      },
      "whole-house",
      "2027-05-20",
    ),
    null,
  );
});

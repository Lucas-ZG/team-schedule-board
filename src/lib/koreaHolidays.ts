import * as holidaysByYear from "@hyunbinseo/holidays-kr/all";
import { getKoreanDateParts, toKoreanISODate } from "@/lib/timezone";

export { getKoreanDateParts, toKoreanISODate };

type HolidayMap = Readonly<Record<string, readonly string[]>>;

// The package exports one map per year (y2018, y2019, ...). Looking years up
// by name means a new year only needs a package update, not a code change.
const holidayMaps: Readonly<Record<string, HolidayMap | undefined>> =
  holidaysByYear;

export function getKoreanHolidayName(date: Date): string | null {
  const isoDate = toKoreanISODate(date);
  const year = isoDate.slice(0, 4);
  const names = holidayMaps[`y${year}`]?.[isoDate];

  return names?.join(", ") || null;
}

export function isKoreanHoliday(date: Date): boolean {
  return getKoreanHolidayName(date) !== null;
}

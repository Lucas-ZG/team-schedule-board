import assert from "node:assert/strict";
import { registerHooks } from "node:module";

// Resolve the "@/..." path alias from tsconfig.json so the real module runs under Node.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      return nextResolve(new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href, context);
    }
    return nextResolve(specifier, context);
  },
});

const { getKoreanHolidayName, isKoreanHoliday } = await import("./koreaHolidays.ts");
const seoulNoon = (isoDate) => new Date(`${isoDate}T12:00:00+09:00`);

for (const isoDate of ["2018-01-01", "2026-12-25", "2027-01-01", "2027-02-07", "2027-02-09"]) {
  assert.ok(isKoreanHoliday(seoulNoon(isoDate)), `${isoDate} must be a holiday`);
}
assert.equal(getKoreanHolidayName(seoulNoon("2027-02-07")), "설날");
assert.equal(getKoreanHolidayName(seoulNoon("2027-01-04")), null);
assert.equal(getKoreanHolidayName(seoulNoon("1999-01-01")), null, "years without data must not throw");

console.log("koreaHolidays tests passed");

import { describe, expect, it } from "@jest/globals";

import {
  formatReleaseDate,
  getDaysUntilRelease,
} from "../../../shared/date.utils";

describe("formatReleaseDate", () => {
  it("formats a full English date in Russian", () => {
    expect(formatReleaseDate("12 Jan, 2027")).toBe("12 января 2027");
  });

  it("formats quarter dates", () => {
    expect(formatReleaseDate("Q3 2027")).toBe("III квартал 2027");
  });

  it("leaves unknown date formats unchanged", () => {
    expect(formatReleaseDate("Coming soon")).toBe("Coming soon");
  });
});

describe("getDaysUntilRelease", () => {
  it("returns null for year-only and invalid dates", () => {
    expect(getDaysUntilRelease("2027")).toBeNull();
    expect(getDaysUntilRelease("not a date")).toBeNull();
  });

  it("returns zero for a date in the past", () => {
    expect(getDaysUntilRelease("2000-01-01")).toBe(0);
  });
});

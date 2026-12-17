import { describe, expect, it } from "@jest/globals";

import { formatCurrency } from "../../../shared/message.utils";

describe("formatCurrency", () => {
  it("formats supported currencies", () => {
    expect(formatCurrency("RUB")).toBe("руб.");
    expect(formatCurrency("USD")).toBe("$");
    expect(formatCurrency("EUR")).toBe("€");
  });

  it("returns unknown currency codes unchanged", () => {
    expect(formatCurrency("JPY")).toBe("JPY");
  });
});

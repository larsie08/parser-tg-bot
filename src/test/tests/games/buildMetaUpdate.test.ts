import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { buildMetaUpdate } from "../../../modules";
import { getUpcomingReleaseDateForTest } from "../../helpers/getUpcomingReleaseDate";
import {
  BASE_EXPECTED_META_UPDATE_RESULT,
  BASE_META,
  BASE_STEAMGAMEDATA,
  META_WITH_PRICE,
  META_WITH_RELEASEDATE,
  STEAMGAMEDATA_META_RELEASED,
  STEAMGAMEDATA_META_WITH_CURRENCY_CHANGES,
  STEAMGAMEDATA_META_WITH_MULTIPLE_CHANGES,
  STEAMGAMEDATA_META_WITH_RELEASEDATE_QUARTER_CHANGES,
  STEAMGAMEDATA_WITH_RELEASEDATE_CHANGES,
  STEAMGAMEDATA_WITH_RELEASEDATE_LIKE_YEAR_CHANGES,
} from "../../_data";

describe("buildMetaUpdate", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-12-17T12:00:00Z"));
  });

  afterEach(async () => jest.useRealTimers());

  it("updates releaseDate", () => {
    expect(
      buildMetaUpdate(STEAMGAMEDATA_WITH_RELEASEDATE_CHANGES, BASE_META),
    ).toEqual({
      ...BASE_EXPECTED_META_UPDATE_RESULT,
      releaseDate: getUpcomingReleaseDateForTest("date"),
      comingSoon: true,
    });
  });

  it("updates releaseDate with quarter", () => {
    expect(
      buildMetaUpdate(
        STEAMGAMEDATA_META_WITH_RELEASEDATE_QUARTER_CHANGES,
        BASE_META,
      ),
    ).toEqual({
      ...BASE_EXPECTED_META_UPDATE_RESULT,
      releaseDate: getUpcomingReleaseDateForTest("quarter"),
      comingSoon: true,
    });
  });

  it("updates releaseDate with year", () => {
    expect(
      buildMetaUpdate(
        STEAMGAMEDATA_WITH_RELEASEDATE_LIKE_YEAR_CHANGES,
        BASE_META,
      ),
    ).toEqual({
      ...BASE_EXPECTED_META_UPDATE_RESULT,
      releaseDate: getUpcomingReleaseDateForTest("year"),
    });
  });

  it("updates price metadata", () => {
    expect(
      buildMetaUpdate(
        STEAMGAMEDATA_META_WITH_MULTIPLE_CHANGES,
        META_WITH_PRICE,
      ),
    ).toMatchObject({
      price: 240,
      oldPrice: 360,
      currency: "RUB",
      discount: "10",
    });
  });

  it("sets releaseDate to null when the game is released", () => {
    expect(
      buildMetaUpdate(STEAMGAMEDATA_META_RELEASED, META_WITH_RELEASEDATE),
    ).toEqual({
      ...BASE_EXPECTED_META_UPDATE_RESULT,
      price: 240,
      currency: "RUB",
      releaseDate: null,
    });
  });

  it("returns unchanged fields when there are no changes", () => {
    expect(buildMetaUpdate(BASE_STEAMGAMEDATA, BASE_META)).toEqual(
      BASE_EXPECTED_META_UPDATE_RESULT,
    );
  });

  it("handles multiple meta changes", () => {
    expect(
      buildMetaUpdate(STEAMGAMEDATA_META_WITH_MULTIPLE_CHANGES, BASE_META),
    ).toEqual({
      ...BASE_EXPECTED_META_UPDATE_RESULT,
      price: 240,
      oldPrice: null,
      discount: "10",
      currency: "RUB",
      releaseDate: getUpcomingReleaseDateForTest("date"),
      comingSoon: true,
      isEarlyAccess: true,
    });
  });

  it("updates currency", () => {
    expect(
      buildMetaUpdate(
        STEAMGAMEDATA_META_WITH_CURRENCY_CHANGES,
        META_WITH_PRICE,
      ),
    ).toMatchObject({ currency: "USD", price: 12.0, oldPrice: 360 });
  });

  it("normalizes missing and invalid numeric and string values", () => {
    expect(
      buildMetaUpdate(
        {
          ...BASE_STEAMGAMEDATA,
          price: Number.NaN,
          discount: "   ",
          currency: undefined,
        },
        BASE_META,
      ),
    ).toEqual(BASE_EXPECTED_META_UPDATE_RESULT);
  });

  it("preserves old price when current price has not changed", () => {
    expect(
      buildMetaUpdate(
        { ...BASE_STEAMGAMEDATA, price: 240 },
        { ...BASE_META, price: 240, oldPrice: 300 },
      ).oldPrice,
    ).toBe(300);
  });
});

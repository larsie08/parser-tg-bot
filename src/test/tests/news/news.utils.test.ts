import { describe, expect, it } from "@jest/globals";

import {
  compareNewNews,
  createNewsMessage,
  editNewsText,
  filterRelevantNews,
} from "../../../modules/game-tracking/news-game/news.utils";
import { GameNewsInfo, NewsItem } from "../../../modules";

const makeNews = (overrides: Partial<NewsItem>): NewsItem => ({
  gid: "1",
  contents: "News text",
  title: "General update",
  url: "https://example.com/news",
  date: 1,
  feed_type: 1,
  feedname: "other",
  feedlabel: "Other",
  is_external_url: false,
  author: "",
  appid: 42,
  ...overrides,
});

const makeNewsInfo = (...newsitems: NewsItem[]): GameNewsInfo => ({
  appnews: { appid: 42, newsitems },
});

describe("news utilities", () => {
  it("filters news by enabled subscription categories", () => {
    const patch = makeNews({ gid: "patch", tags: ["patchnotes"] });
    const discount = makeNews({ gid: "sale", title: "Summer Sale" });
    const unrelated = makeNews({ gid: "other" });

    const result = filterRelevantNews(
      makeNewsInfo(patch, discount, unrelated),
      {
        patches: true,
        discounts: false,
        announcements: false,
        devDiary: false,
      },
    );

    expect(result.appnews.newsitems).toEqual([patch]);
  });

  it("recognizes announcement feed metadata and developer diary titles", () => {
    const announcement = makeNews({
      gid: "announcement",
      feedname: "steam_community_announcements",
    });
    const diary = makeNews({ gid: "diary", title: "Developer Diary #4" });

    const result = filterRelevantNews(makeNewsInfo(announcement, diary), {
      patches: false,
      discounts: false,
      announcements: true,
      devDiary: true,
    });

    expect(result.appnews.newsitems).toEqual([announcement, diary]);
  });

  it("returns only news IDs that have not been saved", () => {
    const existing = makeNews({ gid: "saved" });
    const fresh = makeNews({ gid: "fresh" });

    expect(
      compareNewNews(makeNewsInfo(existing, fresh), [
        { newsId: "saved" } as never,
      ]).appnews.newsitems,
    ).toEqual([fresh]);
  });

  it("removes Steam clan image placeholders from news content", () => {
    const news = makeNews({
      contents:
        'Before {STEAM_CLAN_IMAGE}/abc/image.jpg after <img src="{STEAM_CLAN_IMAGE}/xyz/other.png">',
    });

    expect(editNewsText(news).contents).toBe('Before  after <img src="">');
  });

  it("adds the new-news prefix only when the item is absent from history", () => {
    const news = makeNews({ gid: "fresh", title: "Patch" });

    expect(createNewsMessage(news, "Game", [])).toContain("Новая новость!");
    expect(createNewsMessage(news, "Game", [news])).not.toContain(
      "Новая новость!",
    );
  });
});

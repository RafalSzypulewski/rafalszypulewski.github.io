import { test, expect } from "../fixtures";
import { posts, site } from "../data/site";

test.describe("Search", () => {
  for (const { title } of posts) {
    test(`finds "${title}" without page chrome in the excerpt`, async ({
      search,
    }) => {
      await search.search(title);
      const result = search.result(title);

      await expect(result).toBeVisible();
      // Check the whole result: posts with headings also get one
      // sub-result excerpt per heading.
      await expect(result).not.toContainText(site.editPageLabel);
    });
  }
});

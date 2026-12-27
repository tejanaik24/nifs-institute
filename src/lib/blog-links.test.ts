import { describe, expect, it } from "vitest";
import { fixBlogLinks } from "./blog-links";

describe("fixBlogLinks", () => {
  it("adds the closing slash and drops the www address", () => {
    expect(fixBlogLinks('<a href="https://www.nifsindia.net/about">x</a>')).toBe('<a href="/about/">x</a>');
    expect(fixBlogLinks('<a href="https://www.nifsindia.net">x</a>')).toBe('<a href="/">x</a>');
  });
  it("points moved addresses at the final page and keeps the query", () => {
    expect(fixBlogLinks('<a class="a" href="/jobs?x=1">x</a>')).toBe('<a class="a" href="/placements/?x=1">x</a>');
  });
  it("leaves other sites, files and in-page links alone", () => {
    const html = '<a href="https://nebosh.org.uk/a">x</a><a href="//cdn.test/a">y</a><a href="/brochure.pdf">z</a><a href="#top">t</a>';
    expect(fixBlogLinks(html)).toBe(html);
  });
});

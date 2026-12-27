import { describe, expect, it } from "vitest";
import { fixBlogWhatsApp } from "./blog-whatsapp";

describe("fixBlogWhatsApp", () => {
  it("moves the link and the number shown inside it", () => {
    expect(
      fixBlogWhatsApp('<a class="b" href="https://wa.me/918374340999?text=Hi">\n Chat (+91-8374-340-999)\n</a>'),
    ).toBe('<a class="b" href="https://wa.me/917093058594?text=Hi">\n Chat (+91 70930 58594)\n</a>');
    expect(fixBlogWhatsApp('<a href="https://wa.me/918374340999">+91 83743 40999</a>')).toBe(
      '<a href="https://wa.me/917093058594">+91 70930 58594</a>',
    );
    expect(fixBlogWhatsApp('<a href="https://api.whatsapp.com/send?phone=918374340999">x</a>')).toContain("917093058594");
  });
  it("fixes the number written after the word WhatsApp", () => {
    expect(fixBlogWhatsApp("<p>WhatsApp: +91 83743 40999.</p>")).toBe("<p>WhatsApp: +91 70930 58594.</p>");
    const s = '<a href="https://wa.me/917093058594">WhatsApp NIFS</a> <a href="tel:+918374340999">Call +91 83743 40999</a><p>WhatsApp us or call 83743 40999</p>';
    expect(fixBlogWhatsApp(s)).toBe(s);
  });
  it("leaves calls and other links alone", () => {
    const s = '<p>Call 83743 40999</p><a href="tel:+918374340999">+91 83743 40999</a><a href="https://wa.me/919989315222">x</a>';
    expect(fixBlogWhatsApp(s)).toBe(s);
  });
});

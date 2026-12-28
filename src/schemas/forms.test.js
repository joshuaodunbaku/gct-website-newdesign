import { describe, expect, it } from "vitest";
import {
  contactSchema,
  newsletterSchema,
} from "@/schemas/forms";
import { courses } from "@/data/courses";
import { LEARNING_PATH } from "@/data/content";

describe("contactSchema", () => {
  it("accepts a valid payload", () => {
    const result = contactSchema.safeParse({
      name: "Ada Lovelace",
      email: "ada@example.com",
      phone: "+234 803 000 0000",
      programme: "ReactJS",
      message: "I would like to learn React.",
    });
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = contactSchema.safeParse({
      name: "Ada Lovelace",
      email: "not-an-email",
      message: "I would like to learn React.",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a missing name and too-short message", () => {
    const result = contactSchema.safeParse({
      name: "",
      email: "ada@example.com",
      message: "hi",
    });
    expect(result.success).toBe(false);
  });
});

describe("newsletterSchema", () => {
  it("validates email addresses", () => {
    expect(
      newsletterSchema.safeParse({ email: "dev@gctechies.com" }).success,
    ).toBe(true);
    expect(newsletterSchema.safeParse({ email: "nope" }).success).toBe(false);
  });
});

describe("content data", () => {
  it("exposes the expected programmes and learning path", () => {
    expect(courses).toHaveLength(16);
    expect(LEARNING_PATH).toHaveLength(4);
    expect(courses.every((c) => c.name && c.icon && c.slug)).toBe(true);
  });
});

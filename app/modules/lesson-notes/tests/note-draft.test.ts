import { describe, it, expect } from "vitest";
import { describeNoteDraft } from "../index";
import { MAX_NOTE_LENGTH as MAX } from "~/lib/notes";

describe("describeNoteDraft", () => {
  it("counts characters against the limit", () => {
    expect(describeNoteDraft("Hello", "")).toEqual({
      length: 5,
      max: MAX,
      tooLong: false,
      canSave: true,
    });
  });

  it("allows a note of exactly the limit", () => {
    const draft = describeNoteDraft("a".repeat(MAX), "");
    expect(draft.tooLong).toBe(false);
    expect(draft.canSave).toBe(true);
  });

  it("flags a note one character over the limit and blocks saving it", () => {
    const draft = describeNoteDraft("a".repeat(MAX + 1), "");
    expect(draft.tooLong).toBe(true);
    expect(draft.canSave).toBe(false);
  });

  it("blocks saving an empty or whitespace-only note", () => {
    expect(describeNoteDraft("", "old").canSave).toBe(false);
    expect(describeNoteDraft("   \n", "old").canSave).toBe(false);
  });

  it("blocks saving a note that matches the saved one", () => {
    expect(describeNoteDraft("Same", "Same").canSave).toBe(false);
    expect(describeNoteDraft("Same!", "Same").canSave).toBe(true);
  });
});

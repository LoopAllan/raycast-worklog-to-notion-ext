import { describe, expect, it } from "vitest";
import { parsePrefill } from "../lib/prefill";

describe("parsePrefill", () => {
  it("keeps every known string field", () => {
    expect(
      parsePrefill({
        timeStart: "1330",
        timeEnd: "1545",
        action: "Extra",
        ticket: "VIPOP-49500",
        description: "line 1\n    - nested",
      }),
    ).toEqual({
      timeStart: "1330",
      timeEnd: "1545",
      action: "Extra",
      ticket: "VIPOP-49500",
      description: "line 1\n    - nested",
    });
  });

  it.each([undefined, null, "text", 42, ["1330"]])("returns an empty prefill for %j", (context) => {
    expect(parsePrefill(context)).toEqual({});
  });

  it("drops fields that are not strings or are unknown", () => {
    expect(parsePrefill({ timeStart: 1330, ticket: null, extra: "x", timeEnd: "1545" })).toEqual({ timeEnd: "1545" });
  });

  it("drops an action that is not in the action list", () => {
    expect(parsePrefill({ action: "睡覺", timeStart: "1330" })).toEqual({ timeStart: "1330" });
  });
});

import { describe, expect, it } from "vitest";

import { planLessonProgressScaffold } from "./lesson-progress-scaffold.generator";

const baseSections = [
  { id: "what-foo-is", label: "What Foo is", access: "public" as const },
  { id: "interactive-foo-flow", label: "Interactive Foo flow", access: "public" as const },
  { id: "inspect-foo-evidence", label: "Inspect Foo evidence", access: "account" as const },
  { id: "knowledge-check-summary", label: "Knowledge check and summary", access: "account" as const },
  { id: "pro-deep-dive", label: "Pro Deep Dive", access: "pro" as const, preview: "preview" },
];

describe("planLessonProgressScaffold", () => {
  it("builds a new-lesson plan matching the standard single-manifest pattern", () => {
    const result = planLessonProgressScaffold({
      pathwayId: "path_security_protocols",
      lessonId: "lesson_foo",
      sections: baseSections,
      interactiveAnchors: ["interactive-foo-flow"],
      knowledgeCheckItemIds: ["foo_check_1", "foo_check_2", "foo_check_3"],
    });

    expect(result.mode).toBe("new-lesson");
    expect(result.requiredItemCount).toBe(3);
    expect(result.warnings).toHaveLength(0);
    expect(result.items.map(({ itemId, kind, ordinal, required }) => ({ itemId, kind, ordinal, required }))).toEqual([
      { itemId: "foo_section_what_foo_is", kind: "section", ordinal: 1, required: false },
      { itemId: "foo_interactive_interactive_foo_flow", kind: "interactive", ordinal: 2, required: false },
      { itemId: "foo_section_inspect_foo_evidence", kind: "section", ordinal: 3, required: false },
      { itemId: "foo_check_1", kind: "knowledge_check", ordinal: 4, required: true },
      { itemId: "foo_check_2", kind: "knowledge_check", ordinal: 5, required: true },
      { itemId: "foo_check_3", kind: "knowledge_check", ordinal: 6, required: true },
    ]);
    expect(result.items.some((item) => item.anchor === "pro-deep-dive")).toBe(false);
    expect(result.items.some((item) => item.anchor === "knowledge-check-summary")).toBe(false);

    expect(result.migrationSql).toContain("begin;");
    expect(result.migrationSql).toContain("insert into public.lesson_progress_manifests");
    expect(result.migrationSql).toContain("('path_security_protocols', 'lesson_foo', 1, 3)");
    expect(result.migrationSql).toContain("'foo_check_3', 6, 'knowledge_check', 'Knowledge check 3', 'foo-check-3', true");
    expect(result.migrationSql.trimEnd()).toMatch(/commit;$/);

    expect(result.definitionSnippet).toBe(
      '{ lessonId: "lesson_foo", interactiveAnchors: ["interactive-foo-flow"], knowledgeCheckCount: 3, knowledgeAnchor: "knowledge-check-summary" },',
    );
  });

  it("builds an update-existing-lesson plan with a delete-then-reinsert migration when required count is unchanged", () => {
    const result = planLessonProgressScaffold({
      pathwayId: "path_security_protocols",
      lessonId: "lesson_foo",
      sections: baseSections,
      interactiveAnchors: ["interactive-foo-flow"],
      knowledgeCheckItemIds: ["foo_check_1", "foo_check_2", "foo_check_3"],
      existingRequiredItemCount: 3,
    });

    expect(result.mode).toBe("update-existing-lesson");
    expect(result.warnings).toHaveLength(0);
    expect(result.migrationSql).toContain("delete from public.lesson_progress_items");
    expect(result.migrationSql).not.toContain("lesson_progress_manifests");
  });

  it("warns instead of silently rewriting required items when the knowledge-check count changes", () => {
    const result = planLessonProgressScaffold({
      pathwayId: "path_security_protocols",
      lessonId: "lesson_foo",
      sections: baseSections,
      interactiveAnchors: ["interactive-foo-flow"],
      knowledgeCheckItemIds: ["foo_check_1", "foo_check_2", "foo_check_3", "foo_check_4"],
      existingRequiredItemCount: 3,
    });

    expect(result.warnings.some((warning) => warning.includes("required_item_count would change from 3 to 4"))).toBe(true);
  });

  it("warns when no knowledge-check IDs were found instead of inventing them", () => {
    const result = planLessonProgressScaffold({
      pathwayId: "path_security_protocols",
      lessonId: "lesson_foo",
      sections: baseSections,
      interactiveAnchors: ["interactive-foo-flow"],
      knowledgeCheckItemIds: [],
    });

    expect(result.requiredItemCount).toBe(0);
    expect(result.warnings.some((warning) => warning.includes("progressItemId"))).toBe(true);
  });

  it("warns when the lesson has no knowledge-check-summary section", () => {
    const result = planLessonProgressScaffold({
      pathwayId: "path_security_protocols",
      lessonId: "lesson_foo",
      sections: baseSections.filter((section) => section.id !== "knowledge-check-summary"),
      interactiveAnchors: ["interactive-foo-flow"],
      knowledgeCheckItemIds: ["foo_check_1"],
    });

    expect(result.warnings.some((warning) => warning.includes("knowledge-check-summary"))).toBe(true);
  });

  it("emits knowledgeCheckItemIds in the definition snippet only when IDs don't follow the plain convention", () => {
    const conventional = planLessonProgressScaffold({
      pathwayId: "path_security_protocols",
      lessonId: "lesson_foo",
      sections: baseSections,
      interactiveAnchors: ["interactive-foo-flow"],
      knowledgeCheckItemIds: ["foo_check_1", "foo_check_2"],
    });
    expect(conventional.definitionSnippet).not.toContain("knowledgeCheckItemIds");

    const custom = planLessonProgressScaffold({
      pathwayId: "path_security_protocols",
      lessonId: "lesson_foo",
      sections: baseSections,
      interactiveAnchors: ["interactive-foo-flow"],
      knowledgeCheckItemIds: ["foo_check_public_1", "foo_check_account_1"],
    });
    expect(custom.definitionSnippet).toContain('knowledgeCheckItemIds: ["foo_check_public_1", "foo_check_account_1"]');
  });
});

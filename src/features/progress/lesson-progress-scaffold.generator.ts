import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { pathways } from "@/features/catalog/catalog.data";
import type { LessonSection } from "@/features/catalog/catalog.types";
import { lessonProgressManifests } from "./progress-manifests";

export type ScaffoldItemPlan = Readonly<{
  itemId: string;
  ordinal: number;
  kind: "section" | "interactive" | "knowledge_check";
  label: string;
  anchor: string;
  required: boolean;
}>;

export type ScaffoldCoreInput = Readonly<{
  pathwayId: string;
  lessonId: string;
  sections: readonly LessonSection[];
  interactiveAnchors: readonly string[];
  knowledgeCheckItemIds: readonly string[];
  existingRequiredItemCount?: number;
}>;

export type ScaffoldResult = Readonly<{
  mode: "new-lesson" | "update-existing-lesson";
  items: readonly ScaffoldItemPlan[];
  requiredItemCount: number;
  definitionSnippet: string;
  migrationSql: string;
  warnings: readonly string[];
}>;

const underscored = (id: string) => id.replaceAll("-", "_");

/**
 * Pure planning core: given a lesson's catalog sections, which of them are
 * interactive players, and the knowledge-check item IDs already present in
 * its content files, computes the exact progress-manifest item list (same
 * derivation buildItems() in progress-manifests.ts uses), the migration SQL
 * to register it, and a definitions-array snippet to paste into
 * progress-manifests.ts. Takes no action beyond returning strings — nothing
 * is written to disk here.
 */
export function planLessonProgressScaffold(input: ScaffoldCoreInput): ScaffoldResult {
  const { pathwayId, lessonId, sections, interactiveAnchors, knowledgeCheckItemIds, existingRequiredItemCount } = input;
  const prefix = lessonId.replace(/^lesson_/, "");
  const warnings: string[] = [];

  if (!sections.some((section) => section.id === "knowledge-check-summary")) {
    warnings.push(
      "No 'knowledge-check-summary' section found — this scaffolder only handles the common single-knowledge-anchor shape. Build this lesson's manifest entry by hand instead.",
    );
  }
  if (knowledgeCheckItemIds.length === 0) {
    warnings.push(
      "No <KnowledgeCheck progressItemId=\"...\"> found in this lesson's content files. Write the content (with its progressItemId attributes) first, then re-run this scaffolder — it reads the IDs from content, it doesn't invent them.",
    );
  }

  const items: ScaffoldItemPlan[] = [];
  let ordinal = 1;

  for (const section of sections) {
    if (section.access === "pro" || section.id === "knowledge-check-summary") continue;
    const isInteractive = interactiveAnchors.includes(section.id);
    items.push({
      itemId: `${prefix}_${isInteractive ? "interactive" : "section"}_${underscored(section.id)}`,
      ordinal: ordinal++,
      kind: isInteractive ? "interactive" : "section",
      label: section.label,
      anchor: section.id,
      required: false,
    });
  }

  knowledgeCheckItemIds.forEach((itemId, index) => {
    items.push({
      itemId,
      ordinal: ordinal++,
      kind: "knowledge_check",
      label: `Knowledge check ${index + 1}`,
      anchor: `${prefix.replaceAll("_", "-")}-check-${index + 1}`,
      required: true,
    });
  });

  const requiredItemCount = knowledgeCheckItemIds.length;
  const mode: ScaffoldResult["mode"] = existingRequiredItemCount === undefined ? "new-lesson" : "update-existing-lesson";

  if (mode === "update-existing-lesson" && existingRequiredItemCount !== requiredItemCount) {
    warnings.push(
      `required_item_count would change from ${existingRequiredItemCount} to ${requiredItemCount}. ` +
        "This scaffolder never backfills learner completions for a required-item change — review whether " +
        "existing attempts need carrying forward (see supabase/migrations/202609210001_expand_hubs_lesson.sql " +
        "for that pattern) before using the generated SQL as-is.",
    );
  }

  const valuesLines = items
    .map(
      (item) =>
        `  ('${pathwayId}', '${lessonId}', 1, '${item.itemId}', ${item.ordinal}, '${item.kind}', '${item.label.replace(/'/g, "''")}', '${item.anchor}', ${item.required}),`,
    )
    .join("\n")
    .replace(/,$/, ";");

  const migrationSql =
    mode === "new-lesson"
      ? [
          "begin;",
          "",
          "insert into public.lesson_progress_manifests (pathway_id, lesson_id, content_version, required_item_count) values",
          `  ('${pathwayId}', '${lessonId}', 1, ${requiredItemCount})`,
          "on conflict (pathway_id, lesson_id, content_version) do update",
          "set required_item_count = excluded.required_item_count;",
          "",
          "insert into public.lesson_progress_items (pathway_id, lesson_id, content_version, item_id, ordinal, kind, label, anchor, required) values",
          valuesLines,
          "on conflict (pathway_id, lesson_id, content_version, item_id) do update set",
          "  ordinal = excluded.ordinal, kind = excluded.kind, label = excluded.label,",
          "  anchor = excluded.anchor, required = excluded.required;",
          "",
          "commit;",
        ].join("\n")
      : [
          "begin;",
          "",
          "-- Adds/reorders this lesson's progress items without changing any existing",
          "-- required item's ID, so no completion backfill is needed here.",
          "delete from public.lesson_progress_items",
          `where pathway_id = '${pathwayId}'`,
          `  and lesson_id = '${lessonId}'`,
          "  and content_version = 1;",
          "",
          "insert into public.lesson_progress_items (pathway_id, lesson_id, content_version, item_id, ordinal, kind, label, anchor, required) values",
          valuesLines,
          "",
          "commit;",
        ].join("\n");

  const interactiveLine = interactiveAnchors.length
    ? ` interactiveAnchors: [${interactiveAnchors.map((id) => `"${id}"`).join(", ")}],`
    : " interactiveAnchors: [],";
  const usesCustomIds = !knowledgeCheckItemIds.every((id, index) => id === `${prefix}_check_${index + 1}`);
  const customIdsLine = usesCustomIds
    ? ` knowledgeCheckItemIds: [${knowledgeCheckItemIds.map((id) => `"${id}"`).join(", ")}],`
    : "";
  const definitionSnippet =
    `{ lessonId: "${lessonId}",${interactiveLine} knowledgeCheckCount: ${requiredItemCount},${customIdsLine} knowledgeAnchor: "knowledge-check-summary" },`;

  return { mode, items, requiredItemCount, definitionSnippet, migrationSql, warnings };
}

function readKnowledgeCheckIds(contentRoot: string, pathwaySlug: string, lessonSlug: string): string[] {
  const tiers = ["public", "account", "pro"] as const;
  const source = tiers
    .map((tier) => join(contentRoot, pathwaySlug, `${lessonSlug}.${tier}.mdx`))
    .filter(existsSync)
    .map((path) => readFileSync(path, "utf8"))
    .join("\n");

  return [...source.matchAll(/<KnowledgeCheck\s+progressItemId="([^"]+)"/g)].map((match) => match[1]);
}

/**
 * I/O wrapper: looks up the lesson in the real catalog, reads its real
 * content files for the knowledge-check IDs already written into them, and
 * checks whether a progress manifest for it already exists — then hands all
 * of that to the pure planner above.
 */
export function generateLessonProgressScaffold(
  pathwayId: string,
  lessonId: string,
  options?: { interactiveAnchors?: readonly string[]; contentRoot?: string },
): ScaffoldResult {
  const pathway = pathways.find((candidate) => candidate.id === pathwayId);
  if (!pathway) throw new Error(`Unknown pathwayId: ${pathwayId}`);

  const lesson = pathway.modules.flatMap((mod) => mod.lessons).find((candidate) => candidate.id === lessonId);
  if (!lesson) throw new Error(`Unknown lessonId: ${lessonId} in ${pathwayId}`);

  const contentRoot = options?.contentRoot ?? join(process.cwd(), "src/content");
  const sections = lesson.sections ?? [];
  const interactiveAnchors =
    options?.interactiveAnchors ?? sections.filter((section) => section.id.startsWith("interactive-")).map((section) => section.id);
  const knowledgeCheckItemIds = readKnowledgeCheckIds(contentRoot, pathway.slug, lesson.slug);
  const existingManifest = lessonProgressManifests.find(
    (manifest) => manifest.pathwayId === pathwayId && manifest.lessonId === lessonId,
  );
  const existingRequiredItemCount = existingManifest
    ? existingManifest.items.filter((item) => item.required).length
    : undefined;

  return planLessonProgressScaffold({
    pathwayId,
    lessonId,
    sections,
    interactiveAnchors,
    knowledgeCheckItemIds,
    existingRequiredItemCount,
  });
}

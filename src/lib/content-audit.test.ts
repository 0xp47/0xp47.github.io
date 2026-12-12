import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  profile,
  navItems,
  sectionMeta,
  heroHeadline,
  heroDescription,
  heroAboutSegment,
  heroWorkSegment,
  aboutDescription,
  aboutHighlights,
  developmentInterests,
  projects,
  experience,
  contactDescription,
  blogPosts,
} from "./portfolio-data";

const FORBIDDEN_POSITIONING_PATTERNS = [
  /\bfreelanc(e|er|ing)\b/i,
  /\bavailable for\b/i,
  /\bhire me\b/i,
  /\bcommission(s|ed)?\b/i,
  /\bservices? i offer\b/i,
  /\bwhat i can build for you\b/i,
  /\blet'?s work together\b/i,
  /\bstart a project\b/i,
  /\brequest a quote\b/i,
  /\b(for|with)\s+(local\s+and\s+international\s+)?clients?\b/i,
  /\bclient\s+(work|projects?|communication|portal|solutions?)\b/i,
  /\bconsulting\b/i,
  /\bagency\b/i,
];

const FORBIDDEN_HYPE_PATTERNS = [
  /\brevolutionary\b/i,
  /\bgroundbreaking\b/i,
  /\bworld-class\b/i,
  /\bvisionary\b/i,
  /\bindustry-leading\b/i,
  /\benterprise-grade\b/i,
  /\bcutting-edge\b/i,
  /\bseamless\b/i,
  /\bbespoke\b/i,
];

function collectCoreCopy(): Array<{ label: string; text: string }> {
  const entries: Array<{ label: string; text: string }> = [
    { label: "profile.title", text: profile.title },
    ...profile.roles.map((r, i) => ({ label: `profile.roles[${i}]`, text: r })),
    { label: "heroHeadline.line1", text: heroHeadline.line1 },
    { label: "heroHeadline.line2", text: heroHeadline.line2 },
    { label: "heroDescription", text: heroDescription },
    { label: "heroAboutSegment", text: heroAboutSegment },
    { label: "heroWorkSegment", text: heroWorkSegment },
    { label: "aboutDescription", text: aboutDescription },
    { label: "contactDescription", text: contactDescription },
    ...Object.entries(sectionMeta).flatMap(([key, value]) => [
      { label: `sectionMeta.${key}.eyebrow`, text: value.eyebrow },
      { label: `sectionMeta.${key}.title`, text: value.title },
    ]),
    ...aboutHighlights.flatMap((h, i) => [
      { label: `aboutHighlights[${i}].title`, text: h.title },
      { label: `aboutHighlights[${i}].description`, text: h.description },
    ]),
    ...developmentInterests.flatMap((d, i) => [
      { label: `developmentInterests[${i}].title`, text: d.title },
      { label: `developmentInterests[${i}].description`, text: d.description },
    ]),
    ...experience.flatMap((e, i) => [
      { label: `experience[${i}].company`, text: e.company },
      { label: `experience[${i}].position`, text: e.position },
      { label: `experience[${i}].description`, text: e.description },
    ]),
    ...projects.flatMap((p) => [
      { label: `projects.${p.name}.displayName`, text: p.displayName },
      { label: `projects.${p.name}.description`, text: p.description },
      ...(p.overview ? [{ label: `projects.${p.name}.overview`, text: p.overview }] : []),
      ...(p.problem ? [{ label: `projects.${p.name}.problem`, text: p.problem }] : []),
      ...(p.highlights ?? []).map((hl, idx) => ({
        label: `projects.${p.name}.highlights[${idx}]`,
        text: hl,
      })),
    ]),
  ];
  return entries;
}

describe("Portfolio content positioning and writing quality", () => {
  it("presents Jay Patrick Cano honestly as a software developer without unearned titles", () => {
    assert.equal(profile.title, "Software Developer");
    assert.ok(!/entrepreneur|founder|senior/i.test(profile.title));
    for (const role of profile.roles) {
      assert.ok(!/entrepreneur|senior/i.test(role), `Unexpected role title: ${role}`);
    }
  });

  it("replaces Services and Collab navigation items with Interests and Contact", () => {
    const hrefs = navItems.map((item) => item.href);
    const labels = navItems.map((item) => item.label);
    assert.ok(hrefs.includes("#interests"));
    assert.ok(hrefs.includes("#contact"));
    assert.ok(!hrefs.includes("#services"));
    assert.ok(!labels.includes("Services"));
    assert.ok(!labels.includes("Collab"));
  });

  it("contains zero freelance, agency, hire, or service-provider copy", () => {
    for (const { label, text } of collectCoreCopy()) {
      for (const pattern of FORBIDDEN_POSITIONING_PATTERNS) {
        assert.ok(
          !pattern.test(text),
          `Forbidden positioning pattern ${pattern} matched in ${label}: "${text}"`
        );
      }
    }
  });

  it("contains zero em dashes or exaggerated marketing buzzwords", () => {
    for (const { label, text } of collectCoreCopy()) {
      assert.ok(!text.includes("—"), `Em dash found in ${label}: "${text}"`);
      for (const pattern of FORBIDDEN_HYPE_PATTERNS) {
        assert.ok(
          !pattern.test(text),
          `Exaggerated buzzword ${pattern} matched in ${label}: "${text}"`
        );
      }
    }
  });

  it("provides plain-English display names, descriptions, and valid statuses for all projects", () => {
    const validStatuses = new Set(["Completed", "Active", "Experimental"]);
    assert.ok(projects.length > 0, "Expected at least one project");

    for (const project of projects) {
      assert.ok(project.displayName.trim().length > 0, `Missing displayName for ${project.name}`);
      assert.ok(
        validStatuses.has(project.status),
        `Invalid status "${project.status}" for ${project.name}`
      );
      assert.ok(
        project.description.trim().length >= 20,
        `Description too short for ${project.name}: "${project.description}"`
      );
      assert.notEqual(
        project.description,
        "A project built by 0xp47.",
        `Generic placeholder description found for ${project.name}`
      );
    }
  });

  it("preserves all existing blog articles with clean metadata", () => {
    assert.equal(blogPosts.length, 8);
    for (const post of blogPosts) {
      assert.ok(post.slug.length > 0);
      assert.ok(post.title.length > 0);
      assert.ok(!post.description.includes("—"), `Em dash in blog description for ${post.slug}`);
      assert.ok(
        !/entrepreneur/i.test(post.description),
        `Unexpected entrepreneur claim in blog description for ${post.slug}`
      );
    }
  });
});

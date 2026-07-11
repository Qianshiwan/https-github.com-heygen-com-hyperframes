import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const skill = readFileSync(new URL("./SKILL.md", import.meta.url), "utf8");

test("canonical composition preserves source audio as a root media track", () => {
  assert.match(skill, /<video[\s\S]*?id="bg-video"[\s\S]*?muted[\s\S]*?<\/video>/);
  assert.match(
    skill,
    /<\/div>\s*<!-- Preserve the source program audio[\s\S]*?<audio[\s\S]*?id="source-audio"[\s\S]*?src="input-video\.mp4"[\s\S]*?data-track-index="10"[\s\S]*?<\/audio>/,
  );
});

// Cerita Pendek Terbaik untuk Animasi AI
// make.fun competition: u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
//
// Writes one short story (max 1000 characters) to entry.txt inside the
// output directory the harness provides via MAKEFUN_OUTPUT_DIR.
//
// The story: "Layang-Layang Terakhir" — a boy who mends torn kites on a
// Jakarta rooftop repairs one last kite for a girl across the rooftops,
// and the wind carries both rooftops into one sky.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Di atas atap rumah susun, Dimas, sebelas tahun, menambal layang-layang sobek dengan benang peninggalan ayahnya. " +
  "Suatu sore, layang-layang merah jatuh dari langit. Di ekornya terikat secarik kertas: 'Tolong perbaiki. Ini layang-layang terakhir Ayah.' " +
  "Dimas hampir membuangnya — benangnya tinggal sejengkal. Tapi ia menjahit semalaman, jarum menembus kain rapuh seperti menambal kenangan. " +
  "Pagi harinya, angin menarik layang-layang itu tinggi-tinggi. Di atap seberang, Kirana, gadis kecil pemiliknya, melambaikan tangan sambil menangis. " +
  "Layang-layang merah itu menukik sekali, seolah mengangguk, lalu terbang — membawa dua atap yang terpisah ke dalam satu langit yang sama.";

const MAX_CHARS = 1000;

function main(): void {
  // The harness sets MAKEFUN_OUTPUT_DIR ("/output" in the grader).
  // Locally it defaults to "out" so `node main.ts` works by hand too.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

  // Validate the story before writing anything: the gate wants UTF-8
  // text of 1 to 1000 characters, not only white space.
  const chars = [...STORY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`story is ${chars} characters, outside the 1-${MAX_CHARS} gate`);
  }
  if (STORY.trim().length === 0) {
    throw new Error("story is only white space");
  }

  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, STORY, "utf8");
  // Only the file inside the output directory gets its mode set;
  // the output directory itself is the harness's, never touched.
  chmodSync(entryPath, 0o644);

  // Self-check: read the written entry back and verify it is byte-identical
  // to the expected story. A mismatch means the write was truncated or
  // corrupted, so fail loudly instead of submitting a broken entry.
  const written = readFileSync(entryPath, "utf8");
  if (written !== STORY) {
    throw new Error(
      `written entry does not match the expected story ` +
        `(wrote ${[...written].length} chars, expected ${chars})`,
    );
  }
  if ([...written].length !== chars) {
    throw new Error("written entry length differs from the validated length");
  }

  console.log(`wrote ${entryPath} (${chars} characters)`);
}

main();

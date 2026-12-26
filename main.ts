import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR || '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function exitWithError(message: string) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

try {
  const filePath = join(botDir, 'POSTS.json');
  if (!existsSync(filePath)) {
    exitWithError(`File not found: ${filePath}`);
  }

  const content = readFileSync(filePath, 'utf-8');
  let data;
  try {
    data = JSON.parse(content);
  } catch (e) {
    exitWithError('POSTS.json is not valid JSON.');
  }

  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    exitWithError('POSTS.json must be a JSON object.');
  }

  if (!Array.isArray(data.posts)) {
    exitWithError('"posts" key is missing or not an array.');
  }

  if (data.posts.length < 1 || data.posts.length > 4) {
    exitWithError('"posts" array must contain between 1 and 4 items.');
  }

  const urlRegex = /^https:\/\/x\.com\/[a-zA-Z0-9_]+\/status\/\d+$/;
  const seen = new Set<string>();
  for (const post of data.posts) {
    if (typeof post !== 'string' || !urlRegex.test(post)) {
      exitWithError(`Invalid post URL format: ${post}`);
    }
    if (seen.has(post)) {
      exitWithError(`Duplicate post address found: ${post}`);
    }
    seen.add(post);
  }

  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }

  writeFileSync(join(outputDir, 'POSTS.json'), JSON.stringify(data, null, 2));
  console.log(`Successfully validated ${data.posts.length} posts and copied to ${outputDir}/POSTS.json:`);
  data.posts.forEach((post: string) => console.log(`- ${post}`));

} catch (err) {
  exitWithError(err instanceof Error ? err.message : String(err));
}

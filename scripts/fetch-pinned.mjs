// Refreshes src/data/projects.json from the GitHub profile's pinned repositories.
// Token: GITHUB_TOKEN (set in CI), else `gh auth token`. Without a token, or on any
// failure, the committed projects.json is kept and the build continues.
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const LOGIN = 'm-lanoil';
const OUT = new URL('../src/data/projects.json', import.meta.url);

function token() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execSync('gh auth token', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return null;
  }
}

const query = `query($login: String!) {
  user(login: $login) {
    pinnedItems(first: 6, types: REPOSITORY) {
      nodes { ... on Repository {
        name description url homepageUrl stargazerCount
        primaryLanguage { name color }
        repositoryTopics(first: 6) { nodes { topic { name } } }
      } }
    }
  }
}`;

const t = token();
if (!t) {
  console.warn('[pinned] no GitHub token; keeping committed projects.json');
  process.exit(0);
}

try {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${t}`, 'Content-Type': 'application/json', 'User-Agent': 'personal-site-build' },
    body: JSON.stringify({ query, variables: { login: LOGIN } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors ?? res.status));
  const projects = json.data.user.pinnedItems.nodes.map((r) => ({
    name: r.name,
    description: r.description ?? '',
    url: r.url,
    homepage: r.homepageUrl || null,
    stars: r.stargazerCount,
    language: r.primaryLanguage?.name ?? null,
    languageColor: r.primaryLanguage?.color ?? null,
    topics: r.repositoryTopics.nodes.map((n) => n.topic.name),
  }));
  writeFileSync(OUT, JSON.stringify(projects, null, 2) + '\n');
  console.log(`[pinned] wrote ${projects.length} pinned repo(s)`);
} catch (err) {
  console.warn(`[pinned] fetch failed (${err.message}); keeping committed projects.json`);
}

import type { APIRoute } from "astro";

const SEARCH_AND_ANSWER_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "Bingbot",
  "Googlebot",
  "Applebot",
];

/** Training crawlers: allowed by default pending client decision (C12 / TODO_CLIENT_AI_TRAINING_POLICY). */
const TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

function blockForAgents(agents: string[]) {
  return agents
    .map(
      ua => `# User-agent: ${ua}
User-agent: ${ua}
Allow: /
`,
    )
    .join("\n");
}

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL("sitemap-index.xml", site).href;
  const body = `# Liddle Adventures — robots.txt
# AI training crawler policy: allow (default). Client decision pending — TODO_CLIENT_AI_TRAINING_POLICY (C12).

User-agent: *
Allow: /

${blockForAgents(SEARCH_AND_ANSWER_BOTS)}
${blockForAgents(TRAINING_BOTS)}
Sitemap: ${sitemap}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

// Single source of truth for D2C Guard scope classification, link gates, and lockfile filtering.

export const MAX_PR_LINES = 400;

export const LOCKFILE_RE =
  /(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?)$/i;

export const DESIGN_PATTERNS = [
  /(^|\/)(src\/)?components\/(ui|shared)\//,
  /(^|\/)(src\/)?styles\//,
  /(^|\/)(src\/app\/)?globals\.css$/,
  /(^|\/)(src\/)?app\/design-system\//,
  /(^|\/)(theme|tokens)\.(ts|tsx|js|jsx|css|json)$/i,
];

export const SCREEN_PATTERNS = [
  /(^|\/)(src\/)?(features|pages|screens|views|routes)\//,
  /(^|\/)(src\/)?app\/.+\/page\.(tsx|jsx|ts|js)$/,
  /(^|\/)(src\/)?app\/page\.(tsx|jsx|ts|js)$/,
];

export const ISSUE_KEYWORD_RE =
  /\b(close[sd]?|fix(e[sd])?|resolve[sd]?|refs?)\s+#\d+\b/i;

export const TICKET_URL_RE =
  /https?:\/\/([^\s/]+\.)?(atlassian\.net\/browse\/[A-Z]+-\d+|linear\.app\/[^\s/]+\/issue\/[A-Z]+-\d+)/i;

export const FIGMA_LINK_RE = /https:\/\/(www\.)?figma\.com\/(design|file)\//i;

// Design System / UI Kit layer
export function isDesignFile(filePath) {
  const p = String(filePath || "").replace(/\\/g, "/");
  return DESIGN_PATTERNS.some((re) => re.test(p));
}

// Feature / Screen layer (supports Next.js App/Pages, Vite/React, Remix, Vue, Svelte, etc.)
export function isScreenFile(filePath) {
  const p = String(filePath || "").replace(/\\/g, "/");
  if (isDesignFile(p)) return false;
  return SCREEN_PATTERNS.some((re) => re.test(p));
}

export function isLockfile(filePath) {
  return LOCKFILE_RE.test(String(filePath || ""));
}

// Strict Issue / Ticket link check — rejects casual mentions like "step #2".
export function hasValidIssueLink(text) {
  const body = String(text || "");
  return ISSUE_KEYWORD_RE.test(body) || TICKET_URL_RE.test(body);
}

export function hasFigmaLink(text) {
  return FIGMA_LINK_RE.test(String(text || ""));
}

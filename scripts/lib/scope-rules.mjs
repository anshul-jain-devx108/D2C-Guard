// Single source of truth for D2C Guard scope classification, link gates, and lockfile filtering.

export const MAX_PR_LINES = 400;

export const LOCKFILE_RE =
  /(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?)$/i;

// Design System / UI Kit layer
export function isDesignFile(filePath) {
  const p = String(filePath || "").replace(/\\/g, "/");
  return (
    /(^|\/)(src\/)?components\/(ui|shared)\//.test(p) ||
    /(^|\/)(src\/)?styles\//.test(p) ||
    /(^|\/)(src\/app\/)?globals\.css$/.test(p) ||
    /(^|\/)(src\/)?app\/design-system\//.test(p) ||
    /(^|\/)(theme|tokens)\.(ts|tsx|js|jsx|css|json)$/i.test(p)
  );
}

// Feature / Screen layer (supports Next.js App/Pages, Vite/React, Remix, Vue, etc.)
export function isScreenFile(filePath) {
  const p = String(filePath || "").replace(/\\/g, "/");
  if (isDesignFile(p)) return false;
  return (
    /(^|\/)(src\/)?(features|pages|screens|views|routes)\//.test(p) ||
    /(^|\/)(src\/)?app\/.+\/page\.(tsx|jsx|ts|js)$/.test(p) ||
    /(^|\/)(src\/)?app\/page\.(tsx|jsx|ts|js)$/.test(p)
  );
}

export function isLockfile(filePath) {
  return LOCKFILE_RE.test(String(filePath || ""));
}

// Strict Issue / Ticket link check — rejects casual mentions like "step #2".
export function hasValidIssueLink(text) {
  const body = String(text || "");
  return (
    /\b(close[sd]?|fix(e[sd])?|resolve[sd]?|refs?)\s+#\d+\b/i.test(body) ||
    /https?:\/\/([^\s/]+\.)?(atlassian\.net\/browse\/[A-Z]+-\d+|linear\.app\/[^\s/]+\/issue\/[A-Z]+-\d+)/i.test(
      body
    )
  );
}

export function hasFigmaLink(text) {
  return /https:\/\/(www\.)?figma\.com\/(design|file)\//i.test(
    String(text || "")
  );
}

// Who may see the drafts. The preview is for the owner of the site: a draft
// is public the moment anyone can switch the preview on.
import { cookies } from "next/headers";

// The repository the admin writes to (the same as in the GitHub mode).
const repo = "marienkovatetiana-source/marienkova-tetiana";

/**
 * Locally (`npm run dev`) anyone on this computer may preview. On the live site
 * the visitor must be signed in to the admin with GitHub (the cookie that
 * Keystatic sets) and have the right to write to the repository.
 */
export async function canPreview(): Promise<boolean> {
  if (process.env.NODE_ENV === "development") return true;
  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token) return false;
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
      },
      cache: "no-store",
    });
    if (!response.ok) return false;
    const data = (await response.json()) as {
      permissions?: { push?: boolean };
    };
    return data.permissions?.push === true;
  } catch {
    return false;
  }
}

/** Only an address of this site, never another one (no open redirect). */
export function safePath(value: string | null, fallback: string): string {
  return value && /^\/(?!\/)[\w\-./]*$/.test(value) ? value : fallback;
}

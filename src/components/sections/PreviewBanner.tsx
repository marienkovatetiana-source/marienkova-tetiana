import { draftMode } from "next/headers";
import { Button } from "@/components/Button";

/**
 * A bar at the bottom while the draft preview is on, with the way out. It is
 * the only thing in the layout that waits for the request, so it sits in its
 * own Suspense boundary and the rest of the pages stay static.
 */
export async function PreviewBanner() {
  if (!(await draftMode()).isEnabled) return null;
  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-page flex-col gap-3 rounded-card bg-ink p-4 text-canvas shadow-soft md:flex-row md:items-center md:justify-between"
    >
      <p className="font-text text-body">
        Draft preview. Only you see drafts. Visitors still get “not found”.
      </p>
      <Button href="/api/preview/disable" variant="primary" size="md">
        Exit preview
      </Button>
    </div>
  );
}

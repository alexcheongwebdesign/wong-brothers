import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

// The old site's doors.html lands here (a 301 keeps any #fragment). With an old door fragment, go to that door;
// without one, open the technical page at its doors section rather than at panels.
export const Route = createFileRoute("/doors")({
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  component: DoorsRedirect,
});

function DoorsRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    void navigate({ to: "/technical", hash: hash || "doors", replace: true });
  }, [navigate]);
  return <p className="p-8 text-sm">Opening door specifications…</p>;
}

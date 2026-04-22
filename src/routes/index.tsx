import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/lifting-hub.html"
      title="Lifting & Hoisting Safety Hub"
      style={{ width: "100vw", height: "100vh", border: "none", display: "block" }}
    />
  );
}

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/")({
  component: Dashboard,
  head: () => ({
    meta: [
      {
        title: "Prediction Review",
      },
    ],
  }),
});

function Dashboard() {
  return (
    <div className="p-8 w-full">
      <h1 className="text-3xl font-bold text-foreground">Prediction Review</h1>
      <p className="text-foreground mt-2">Welcome to Prediction Review.</p>
      <div className="mx-auto w-1/2">
        <strong>CHART HERE</strong>
      </div>
      {/* <PopulationChart data={} title={"Predictions over time"} /> */}
    </div>
  );
}

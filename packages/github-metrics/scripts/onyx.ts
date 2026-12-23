import {
  createClient,
  getBugFixingRatio,
  getDevelopmentRatio,
  getMeanStorySize,
  getMeanStorySizeAtStart,
  getPlanningReliability,
  getStoriesAddedAfterStart,
  getStoriesRemovedAfterStart,
  getEstimationDeviation,
  getThroughput,
} from "@sit-onyx/github-metrics";

const client = createClient({
  organization: "SchwarzIT",
  projectId: 5,
  iteration: new Date("2026-12-12"),
  authToken: process.env.GITHUB_TOKEN ?? "",
  fields: {
    effort: "Planned Effort (d)",
    actualEffort: "Actual effort (d)",
    iteration: "Iteration",
    status: {
      fieldName: "Status",
      options: {
        finished: "Done",
      },
    },
  },
});

const data: Record<PropertyKey, unknown> = {};

// collect various GitHub metrics
await Promise.all([
  getMeanStorySize({ client }).then((value) => (data.meanStorySize = value)),
  getBugFixingRatio({ client }).then((value) => (data.bugFixingRatio = value)),
  getThroughput({ client }).then((value) => (data.throughput = value)),
  getDevelopmentRatio({ client }).then((value) => (data.developmentRatio = value)),
  getPlanningReliability({ client }).then((value) => (data.planningReliability = value)),
  getMeanStorySizeAtStart({ client }).then((value) => (data.meanStorySizeAtStart = value)),
  getStoriesAddedAfterStart({ client }).then((value) => (data.storiesAddedAfterStart = value)),
  getStoriesRemovedAfterStart({ client }).then((value) => (data.storiesRemovedAfterStart = value)),
  getEstimationDeviation({ client }).then((value) => (data.estimationDeviation = value)),
]);

console.log(JSON.stringify(data, null, 2));

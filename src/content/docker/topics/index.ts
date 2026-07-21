import type { Topic } from "../types";
import { whatIsDocker } from "./m01/what-is-docker";
import { problemsDockerSolves } from "./m01/problems-docker-solves";
import { vmsVsContainers } from "./m01/vms-vs-containers";
import { imagesVsContainers } from "./m01/images-vs-containers";
import { dockerArchitecture } from "./m01/docker-architecture";
import { clientAndDaemon } from "./m01/client-and-daemon";
import { dockerEngine } from "./m01/docker-engine";
import { dockerDesktop } from "./m01/docker-desktop";
import { dockerHubRegistries } from "./m01/docker-hub-registries";
import { containerLifecycle } from "./m01/container-lifecycle";

export const dockerTopics: Topic[] = [
  whatIsDocker,
  problemsDockerSolves,
  vmsVsContainers,
  imagesVsContainers,
  dockerArchitecture,
  clientAndDaemon,
  dockerEngine,
  dockerDesktop,
  dockerHubRegistries,
  containerLifecycle,
];

export function getTopic(topicId: string) {
  return dockerTopics.find((t) => t.id === topicId);
}

export function getTopicsByModule(moduleId: string) {
  return dockerTopics
    .filter((t) => t.moduleId === moduleId)
    .sort((a, b) => a.order - b.order);
}

export function getAdjacentTopics(topicId: string) {
  const topic = getTopic(topicId);
  if (!topic) return { prev: undefined, next: undefined };
  const list = getTopicsByModule(topic.moduleId);
  const index = list.findIndex((t) => t.id === topicId);
  return {
    prev: index > 0 ? list[index - 1] : undefined,
    next: index < list.length - 1 ? list[index + 1] : undefined,
  };
}

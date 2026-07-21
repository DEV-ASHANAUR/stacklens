import type { Topic } from "../types";
import { dataTypes } from "./m01/data-types";
import { howJsWorks } from "./m01/how-js-works";
import { introduction } from "./m01/introduction";
import { operators } from "./m01/operators";
import { truthyFalsy } from "./m01/truthy-falsy";
import { typeConversion } from "./m01/type-conversion";
import { variables } from "./m01/variables";
import { conditionals } from "./m02/conditionals";
import { loops } from "./m02/loops";
import { switchStatements } from "./m02/switch-statements";

export const jsTopics: Topic[] = [
  introduction,
  howJsWorks,
  variables,
  dataTypes,
  operators,
  typeConversion,
  truthyFalsy,
  conditionals,
  switchStatements,
  loops,
];

export function getTopic(topicId: string) {
  return jsTopics.find((t) => t.id === topicId);
}

export function getTopicsByModule(moduleId: string) {
  return jsTopics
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

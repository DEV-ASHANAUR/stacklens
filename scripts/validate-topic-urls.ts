import { getModule as getJsModule } from "../src/content/js/modules";
import { getTopic as getJsTopic, jsTopics } from "../src/content/js/topics";
import { getModule as getDockerModule } from "../src/content/docker/modules";
import {
  getTopic as getDockerTopic,
  dockerTopics,
} from "../src/content/docker/topics";

let errors = 0;

function validateTrack(
  track: string,
  topics: { id: string; moduleId: string; prerequisites: string[] }[],
  getModule: (id: string) => { topicIds: string[] } | undefined,
  getTopic: (id: string) => { moduleId: string; id: string } | undefined,
) {
  for (const topic of topics) {
    const mod = getModule(topic.moduleId);
    if (!mod) {
      console.error(`[${track}] Missing module for topic ${topic.id}: ${topic.moduleId}`);
      errors += 1;
      continue;
    }

    if (!mod.topicIds.includes(topic.id)) {
      console.error(
        `[${track}] Topic ${topic.id} missing from module.topicIds (${topic.moduleId})`,
      );
      errors += 1;
    }

    for (const preId of topic.prerequisites) {
      const prereq = getTopic(preId);
      if (!prereq) {
        console.error(`[${track}] Broken prerequisite: ${topic.id} -> ${preId}`);
        errors += 1;
        continue;
      }
      console.log(
        `OK  [${track}] ${topic.id} -> /learn/${track}/${prereq.moduleId}/${prereq.id}`,
      );
    }
  }
}

validateTrack("js", jsTopics, getJsModule, getJsTopic);
validateTrack("docker", dockerTopics, getDockerModule, getDockerTopic);

if (errors > 0) {
  console.error(`\nFAIL: ${errors} issue(s)`);
  process.exit(1);
}

console.log("\nALL TOPIC / PREREQUISITE URLS VALID");

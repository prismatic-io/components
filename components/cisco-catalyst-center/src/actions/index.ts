import assurance from "./assurance";
import clients from "./clients";
import commandRunner from "./commandRunner";
import devices from "./devices";
import discovery from "./discovery";
import interfaces from "./interfaces";
import misc from "./misc";
import pathTrace from "./pathTrace";
import sites from "./sites";
import tags from "./tags";
import tasks from "./tasks";
import templates from "./templates";

export default {
  ...devices,
  ...interfaces,
  ...sites,
  ...clients,
  ...assurance,
  ...templates,
  ...discovery,
  ...tags,
  ...pathTrace,
  ...commandRunner,
  ...tasks,
  ...misc,
};

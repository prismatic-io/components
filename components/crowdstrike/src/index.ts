import { component } from "@prismatic-io/spectral";
import { handleErrors } from "@prismatic-io/spectral/dist/clients/http";
import actions from "./actions";
import connections from "./connections";
import dataSources from "./dataSources";
import triggers from "./triggers";

export default component({
  key: "crowdstrike",
  public: true,
  documentationUrl: "https://prismatic.io/docs/components/crowdstrike/",
  display: {
    label: "CrowdStrike Falcon (Beta)",
    description:
      "Manage hosts, alerts, and indicators of compromise in CrowdStrike Falcon, search threat intelligence, and react to new and updated alerts with a polling trigger.",
    iconPath: "icon.png",
    category: "Application Connectors",
  },
  actions,
  triggers,
  dataSources,
  connections,
  hooks: { error: handleErrors },
});

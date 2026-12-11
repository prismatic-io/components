import { component } from "@prismatic-io/spectral";
import { handleErrors } from "@prismatic-io/spectral/dist/clients/http";
import actions from "./actions";
import connections from "./connections";
import dataSources from "./dataSources";
import triggers from "./triggers";

export default component({
  key: "cisco-catalyst-center",
  public: true,
  documentationUrl:
    "https://prismatic.io/docs/components/cisco-catalyst-center/",
  display: {
    label: "Cisco Catalyst Center (Beta)",
    description:
      "Manage network devices, sites, tags, and configuration templates in Cisco Catalyst Center, receive event notifications with a webhook trigger, and detect new assurance issues with a polling trigger.",
    iconPath: "icon.png",
    category: "Application Connectors",
  },
  hooks: {
    error: handleErrors,
  },
  actions,
  connections,
  triggers,
  dataSources,
});

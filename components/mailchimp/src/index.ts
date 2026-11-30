import { component } from "@prismatic-io/spectral";
import actions from "./actions";
import connections from "./connections";
import dataSources from "./dataSources";
import triggers from "./triggers";
import { handleErrors } from "@prismatic-io/spectral/http";

export default component({
  key: "mailchimp",
  public: true,
  documentationUrl: "https://prismatic.io/docs/components/mailchimp/",
  display: {
    category: "Application Connectors",
    label: "Mailchimp",
    description:
      "Manage Mailchimp lists, members, and webhooks, send campaigns, and manage e-commerce stores, customers, products, carts, and orders.",
    iconPath: "icon.png",
  },
  actions,
  connections,
  dataSources,
  triggers,
  hooks: { error: handleErrors },
});

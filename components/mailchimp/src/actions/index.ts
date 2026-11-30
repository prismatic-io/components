import campaignsActions from "./campaigns";
import eCommerceActions from "./e-commerce";
import listsActions from "./lists";
import miscActions from "./misc";
import webhooksActions from "./webhooks";

export default {
  ...campaignsActions,
  ...eCommerceActions,
  ...listsActions,
  ...miscActions,
  ...webhooksActions,
};

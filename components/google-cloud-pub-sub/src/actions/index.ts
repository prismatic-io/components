import miscActions from "./misc";
import policiesActions from "./policies";
import subscriptionsActions from "./subscriptions";
import topicsActions from "./topics";

export default {
  ...topicsActions,
  ...subscriptionsActions,
  ...policiesActions,
  ...miscActions,
};

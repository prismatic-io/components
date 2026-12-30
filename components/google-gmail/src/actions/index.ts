import historyActions from "./history";
import labelActions from "./labels";
import messageActions from "./messages";
import miscActions from "./misc";
import pushNotificationActions from "./pushNotifications";
import userActions from "./users";

export default {
  ...labelActions,
  ...messageActions,
  ...userActions,
  ...miscActions,
  ...pushNotificationActions,
  ...historyActions,
};

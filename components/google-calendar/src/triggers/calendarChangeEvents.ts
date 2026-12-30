import { trigger } from "@prismatic-io/spectral";
import { LOG_MESSAGES_BRANCH, PUSH_NOTIFICATIONS_BRANCH } from "../constants";
import { calendarChangeEventsExamplePayload } from "../examplePayloads";
import {
  calendarChangeEventsCreate,
  calendarChangeEventsDelete,
  calendarChangeEventsPerform,
} from "../helpers";
import { calendarChangeEventsInputs } from "../inputs";

export const calendarChangeEvents = trigger({
  display: {
    label: "Calendar Change Events",
    description:
      "Receive change notifications for a Google Calendar. Automatically creates and manages a Google Calendar push notification subscription when the instance is deployed, and removes the subscription when the instance is deleted.",
  },
  perform: calendarChangeEventsPerform,
  inputs: calendarChangeEventsInputs,
  synchronousResponseSupport: "invalid",
  scheduleSupport: "valid",
  allowsBranching: true,
  staticBranchNames: [PUSH_NOTIFICATIONS_BRANCH, LOG_MESSAGES_BRANCH],
  examplePayload: calendarChangeEventsExamplePayload,
  webhookLifecycleHandlers: {
    create: calendarChangeEventsCreate,
    delete: calendarChangeEventsDelete,
  },
});

import chatActions from "./chat/createChatCompletion";
import completionsActions from "./completions/createCompletions";
import summarizeTextActions from "./completions/summarizeText";
import imageActions from "./images/createImage";
import rawRequestAction from "./misc/rawRequest";

export default {
  ...chatActions,
  ...completionsActions,
  ...summarizeTextActions,
  ...imageActions,
  ...rawRequestAction,
};

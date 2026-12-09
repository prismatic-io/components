import mailboxesActions from "./mailboxes";
import messagesActions from "./messages";

export default {
  ...mailboxesActions,
  ...messagesActions,
};

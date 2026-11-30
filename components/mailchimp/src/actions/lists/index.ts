import addList from "./addList";
import deleteList from "./deleteList";
import getList from "./getList";
import getListsInfo from "./getListsInfo";
import membersActions from "./members";
import updateList from "./updateList";

export default {
  addList,
  deleteList,
  getList,
  getListsInfo,
  updateList,
  ...membersActions,
};

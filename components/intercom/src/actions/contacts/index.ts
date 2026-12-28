import { archiveContact } from "./archiveContact";
import { attachCompany } from "./attachCompany";
import { attachTag } from "./attachTag";
import { createContact } from "./createContact";
import { deleteContact } from "./deleteContact";
import { detachCompany } from "./detachCompany";
import { detachTag } from "./detachTag";
import { getContact } from "./getContact";
import { listContacts } from "./listContacts";
import { searchContacts } from "./searchContacts";
import { unarchiveContact } from "./unarchiveContact";
import { updateContact } from "./updateContact";

export default {
  listContacts,
  createContact,
  updateContact,
  deleteContact,
  archiveContact,
  unarchiveContact,
  searchContacts,
  attachTag,
  detachTag,
  attachCompany,
  detachCompany,
  getContact,
};

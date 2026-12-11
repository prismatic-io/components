import { assignDevicesToSite } from "./assignDevicesToSite";
import { createSite } from "./createSite";
import { deleteSite } from "./deleteSite";
import { getSiteHealth } from "./getSiteHealth";
import { getSiteMembership } from "./getSiteMembership";
import { listSites } from "./listSites";
import { updateSite } from "./updateSite";

export default {
  listSites,
  createSite,
  updateSite,
  deleteSite,
  getSiteMembership,
  assignDevicesToSite,
  getSiteHealth,
};

import alertsActions from "./alerts";
import hostGroupsActions from "./hostGroups";
import hostsActions from "./hosts";
import iocsActions from "./iocs";
import miscActions from "./misc";
import realTimeResponseActions from "./realTimeResponse";
import threatIntelActions from "./threatIntel";
import vulnerabilitiesActions from "./vulnerabilities";

export default {
  ...hostsActions,
  ...hostGroupsActions,
  ...alertsActions,
  ...iocsActions,
  ...vulnerabilitiesActions,
  ...realTimeResponseActions,
  ...threatIntelActions,
  ...miscActions,
};

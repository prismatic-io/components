import { deployTemplate } from "./deployTemplate";
import { getTemplateDeploymentStatus } from "./getTemplateDeploymentStatus";
import { getTemplateDetails } from "./getTemplateDetails";
import { listTemplateProjects } from "./listTemplateProjects";
import { listTemplates } from "./listTemplates";

export default {
  listTemplateProjects,
  listTemplates,
  getTemplateDetails,
  deployTemplate,
  getTemplateDeploymentStatus,
};

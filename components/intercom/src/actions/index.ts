import companies from "./companies";
import contacts from "./contacts";
import misc from "./misc";
import tags from "./tags";
import tickets from "./tickets";

export default {
  ...contacts,
  ...companies,
  ...tags,
  ...tickets,
  ...misc,
};

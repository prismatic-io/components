import { pollChangesTrigger } from "./pollChangesTrigger";
import { pubsubNotificationTrigger } from "./pubsubNotificationTrigger";

export default { myTrigger: pubsubNotificationTrigger, pollChangesTrigger };

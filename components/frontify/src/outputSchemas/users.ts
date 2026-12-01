import { userWithAvatarSchema } from "./shared";

export const getCurrentUserOutputSchema = {
  type: "object" as const,
  properties: {
    currentUser: userWithAvatarSchema,
  },
  required: ["currentUser"],
};

import type { GoogleGenAI, Model } from "@google/genai";

export const listModelsFN = async (
  client: GoogleGenAI,
  fetchAll: boolean,
  config: Record<string, unknown>,
): Promise<Model[]> => {
  const listedModels = await client.models.list({
    config,
  });

  let modelArray = listedModels.page;
  const models = [];
  if (fetchAll) {
    while (fetchAll) {
      for (const model of modelArray) {
        models.push(model);
      }
      if (!listedModels.hasNextPage()) {
        break;
      }
      modelArray = await listedModels.nextPage();
    }
  } else {
    for (const model of modelArray) {
      models.push(model);
    }
  }
  return models;
};

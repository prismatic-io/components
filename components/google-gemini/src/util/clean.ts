import type { ImagePromptLanguage, SafetySetting } from "@google/genai";
import { util } from "@prismatic-io/spectral";
import { SAFETY_SETTINGS_ERROR, VIDEO_RESOLUTION_VALUES } from "../constants";

export const cleanString = (value: unknown): string | undefined =>
  value ? util.types.toString(value) : undefined;

export const cleanNumber = (value: unknown): number | undefined =>
  value ? util.types.toNumber(value) : undefined;

export const cleanCode = (value: unknown): object | undefined =>
  value ? util.types.toObject(value) : undefined;

const isSafetySetting = (setting: unknown): boolean => {
  if (!setting) {
    return false;
  }
  const { category, threshold } = util.types.toObject(
    setting,
  ) as Partial<SafetySetting>;
  return Boolean(category && threshold);
};

const parseSafetySettings = (parsed: unknown): SafetySetting[] => {
  const settings: unknown[] = Array.isArray(parsed) ? parsed : [parsed];
  if (!settings.every(isSafetySetting)) {
    throw new Error(SAFETY_SETTINGS_ERROR);
  }
  return settings as SafetySetting[];
};

export const cleanSafetySettings = (
  value: unknown,
): SafetySetting[] | undefined =>
  value ? parseSafetySettings(util.types.toObject(value)) : undefined;

export const cleanKeyValueList = (
  value: unknown,
): Record<string, unknown> | undefined => {
  if (Array.isArray(value) && value.length > 0) {
    return util.types.keyValPairListToObject(value);
  }
  return undefined;
};

export const cleanImagePromptLanguage = (
  value: unknown,
): ImagePromptLanguage | undefined =>
  value ? (util.types.toString(value) as ImagePromptLanguage) : undefined;

export const cleanVideoResolution = (value: unknown): string | undefined => {
  if (!value) {
    return undefined;
  }
  const resolution = util.types.toString(value);
  return VIDEO_RESOLUTION_VALUES[resolution] || resolution;
};

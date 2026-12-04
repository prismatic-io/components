import { type DataPayload, util } from "@prismatic-io/spectral";
import type { Data } from "../types";

export const isMultidimensionalArray = (
  arr: unknown[],
  dimension: number,
): boolean => {
  if (!Array.isArray(arr)) {
    return false;
  }
  if (dimension === 1) {
    return true;
  }
  return isMultidimensionalArray(arr[0] as unknown[], dimension - 1);
};

export const is2dArray = (val: unknown) => {
  const value = util.types.toObject(val);
  if (value) {
    if (isMultidimensionalArray(value as unknown[], 2)) {
      return value;
    }
  }
  throw new Error("Expecting a valid 2D array");
};

export const is3dArray = (val: unknown) => {
  const value = util.types.toObject(val);
  if (value) {
    if (isMultidimensionalArray(value as unknown[], 3)) {
      return value;
    }
  }
  throw new Error("Expecting a valid 3D array");
};

const isData = (input: unknown): input is Data =>
  typeof input === "object" && "data" in input;

const isParsable = (input: unknown): input is string | ArrayBuffer | Buffer =>
  typeof input === "string" ||
  input instanceof ArrayBuffer ||
  input instanceof Buffer;

export const validateFileParsable = (input: unknown): DataPayload => {
  const file = util.types.toData(input);
  if (!isData(file)) {
    throw new Error("Expecting an object");
  }

  if (!isParsable(file.data)) {
    throw new Error(
      `expecting data to be a string or ArrayBuffer but found ${typeof file.data}`,
    );
  }

  return file;
};

export const cleanStringValueListInput = (value: unknown) => {
  if (value && Array.isArray(value)) {
    return value.map((val) => {
      if (val) {
        return util.types.toString(val);
      }
      throw new Error("Expecting a string value");
    });
  }
  return undefined;
};

export const buildMultidimensionalSheet = <T>(
  sheetData: unknown[],
  sheetNames: string[],
  createOptions = null,
) => {
  if (sheetData.length !== sheetNames.length) {
    throw new Error("The number of sheet data and sheet names must be equal.");
  }
  return sheetData.map((data, index) => {
    return {
      name: sheetNames[index],
      data: data as T,
      options: createOptions,
    };
  });
};

export const cleanString = (value: unknown): string | undefined =>
  value ? util.types.toString(value) : undefined;

export const cleanNumber = (value: unknown): number | undefined =>
  value ? util.types.toNumber(value) : undefined;

export const cleanCode = (value: unknown) =>
  value ? util.types.toObject(value) : undefined;

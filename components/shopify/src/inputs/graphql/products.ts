import { input, util } from "@prismatic-io/spectral";
import { cleanOptionalValueListInput, cleanStringInput, cleanValueListInput } from "../../util";
import {
  additionalFields,
  getAlldata,
  pagination,
  productId,
  shopifyConnection,
  tags,
} from "./common";
import { imageAlt, imageURL } from "./productImages";

const title = input({
  label: "Title",
  type: "string",
  required: true,
  example: "Example Product",
  placeholder: "Enter product title",
  comments: "The product name shown to customers and in the Shopify admin.",
  clean: util.types.toString,
});

const vendor = input({
  label: "Vendor",
  type: "string",
  required: true,
  example: "Burton inc.",
  placeholder: "Enter vendor name",
  comments: "The name of the product's vendor or manufacturer, used to filter and group products.",
  clean: util.types.toString,
});

const productType = input({
  label: "Product Type",
  type: "string",
  required: true,
  example: "T-shirt",
  placeholder: "Enter product type",
  comments: "A product classification used for filtering, such as T-shirt, Shoes, or Accessories.",
  clean: util.types.toString,
});

const productStatus = input({
  label: "Product Status",
  type: "string",
  required: true,
  model: [
    { label: "Active", value: "ACTIVE" },
    { label: "Draft", value: "DRAFT" },
    { label: "Archived", value: "ARCHIVED" },
  ],
  comments:
    "Whether the product is ready to sell (Active), still being prepared (Draft), or no longer sold (Archived). Draft and archived products are hidden from customers.",
  clean: util.types.toString,
});

const descriptionHtml = input({
  label: "Description HTML",
  type: "string",
  required: true,
  example: "<p>This is an example product.</p>",
  placeholder: "Enter product description HTML",
  comments: "Provide an HTML string for the description of the product.",
  clean: util.types.toString,
});

export const listProductsInputs = {
  shopifyConnection,
  getAlldata,
  pagination,
};

export const getProductInputs = {
  shopifyConnection,
  productId,
};

export const deleteProductInputs = {
  shopifyConnection,
  productId,
};

export const createProductInputs = {
  shopifyConnection,
  title,
  descriptionHtml,
  productType,
  vendor,
  productStatus,
  imageUrl: input({
    ...imageURL,
    required: false,
    comments: "The publicly accessible URL of an image to add to the product.",
    clean: cleanStringInput,
  }),
  imageAlt: input({
    ...imageAlt,
    required: false,
    comments: "Alternative text for the product image, used for accessibility and SEO.",
    clean: cleanStringInput,
  }),
  tags: input({
    ...tags,
    comments: "Provide a list of tags for the product.",
    example: "Style",
    clean: cleanValueListInput,
  }),
  additionalFields,
};

export const updateProductInputs = {
  shopifyConnection,
  productId,
  title: input({
    ...title,
    required: false,
    clean: cleanStringInput,
  }),
  descriptionHtml: input({
    ...descriptionHtml,
    required: false,
    clean: cleanStringInput,
  }),
  productType: input({
    ...productType,
    required: false,
    clean: cleanStringInput,
  }),
  vendor: input({
    ...vendor,
    required: false,
    clean: cleanStringInput,
  }),
  productStatus: input({
    ...productStatus,
    required: false,
    clean: cleanStringInput,
  }),
  imageUrl: input({
    ...createProductInputs.imageUrl,
    required: false,
    clean: cleanStringInput,
  }),
  imageAlt: input({
    ...createProductInputs.imageAlt,
    required: false,
    clean: cleanStringInput,
  }),
  tags: input({
    ...tags,
    clean: cleanOptionalValueListInput,
  }),
  additionalFields,
};

export const countProductsInputs = {
  shopifyConnection,
};

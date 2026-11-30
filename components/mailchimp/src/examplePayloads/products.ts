const exampleProduct = {
  id: "prod_tee_001",
  currency_code: "USD",
  title: "Organic Cotton T-Shirt",
  handle: "organic-cotton-t-shirt",
  url: "https://shop.example.com/products/organic-cotton-t-shirt",
  description: "Soft, breathable t-shirt made from 100% organic cotton.",
  type: "Apparel",
  vendor: "Acme Apparel",
  image_url: "https://shop.example.com/images/organic-cotton-t-shirt.jpg",
  variants: [
    {
      id: "var_tee_001_l_blue",
      title: "Large / Blue",
      url: "https://shop.example.com/products/organic-cotton-t-shirt?variant=l-blue",
      sku: "TEE-ORG-L-BLU",
      price: 24.99,
      inventory_quantity: 58,
      image_url:
        "https://shop.example.com/images/organic-cotton-t-shirt-blue.jpg",
      backorders: "false",
      visibility: "visible",
      created_at: "2024-04-02T14:10:05+00:00",
      updated_at: "2024-11-20T11:47:32+00:00",
    },
  ],
  images: [
    {
      id: "img_tee_001_blue",
      url: "https://shop.example.com/images/organic-cotton-t-shirt-blue.jpg",
      variant_ids: ["var_tee_001_l_blue"],
    },
  ],
  published_at_foreign: "2024-04-02T14:10:05+00:00",
  _links: [
    {
      rel: "self",
      href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/products/prod_tee_001",
      method: "GET",
      targetSchema:
        "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Products/Response.json",
    },
  ],
};

export const getProductInfoExamplePayload = {
  data: exampleProduct,
};

export const listProductsExamplePayload = {
  data: {
    store_id: "acme_store_001",
    products: [exampleProduct],
    total_items: 1,
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/products",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Products/CollectionResponse.json",
      },
    ],
  },
};

export const deleteProductExamplePayload = {
  data: {
    success: true,
    id: "prod_tee_001",
    message: "Product deleted successfully",
  },
};

export const selectProductExamplePayload = {
  result: [
    {
      label: "Organic Cotton T-Shirt",
      key: "prod_tee_001",
    },
  ],
};

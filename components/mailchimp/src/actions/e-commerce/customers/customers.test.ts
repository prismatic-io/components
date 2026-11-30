import { createHarness } from "@prismatic-io/spectral/testing";
import nock from "nock";
import component from "../../..";
import {
  addCustomerExamplePayload,
  updateCustomerExamplePayload,
} from "../../../examplePayloads";
import { API_HOST, apiKeyConnection } from "../../../testHelpers";

const harness = createHarness(component);

const STORE_ID = "my_store_01";
const CUSTOMER_ID = "cust_abc123xyz";
const EMAIL = "john.doe@example.com";
const CUSTOMERS_PATH = `/3.0/ecommerce/stores/${STORE_ID}/customers`;
const BLANK_ADDRESS = {
  address1: "",
  address2: "",
  city: "",
  province: "",
  provinceCode: "",
  postalCode: "",
  country: "",
  countryCode: "",
};
const FULL_ADDRESS = {
  address1: "123 Main Street",
  address2: "Apt 4B",
  city: "Vancouver",
  province: "British Columbia",
  provinceCode: "BC",
  postalCode: "V5K 0A1",
  country: "Canada",
  countryCode: "CA",
};

describe("customer write actions", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("addCustomer sends only the required fields when every optional input is blank", async () => {
    const scope = nock(API_HOST)
      .post(CUSTOMERS_PATH, {
        id: CUSTOMER_ID,
        email_address: EMAIL,
        opt_in_status: true,
      })
      .reply(200, addCustomerExamplePayload.data);

    const result = await harness.action("addCustomer", {
      connection: apiKeyConnection,
      storeId: STORE_ID,
      customerId: CUSTOMER_ID,
      email: EMAIL,
      optInStatus: true,
      company: "",
      firstName: "",
      lastName: "",
      address: BLANK_ADDRESS,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(addCustomerExamplePayload);
  });

  test("addCustomer omits the address when the Address group is not set", async () => {
    const scope = nock(API_HOST)
      .post(CUSTOMERS_PATH, {
        id: CUSTOMER_ID,
        email_address: EMAIL,
        opt_in_status: false,
        company: "Acme Corporation",
        first_name: "John",
        last_name: "Doe",
      })
      .reply(200, addCustomerExamplePayload.data);

    const result = await harness.action("addCustomer", {
      connection: apiKeyConnection,
      storeId: STORE_ID,
      customerId: CUSTOMER_ID,
      email: EMAIL,
      optInStatus: false,
      company: "Acme Corporation",
      firstName: "John",
      lastName: "Doe",
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(addCustomerExamplePayload);
  });

  test("addCustomer sends only the address fields that have a value", async () => {
    const scope = nock(API_HOST)
      .post(CUSTOMERS_PATH, {
        id: CUSTOMER_ID,
        email_address: EMAIL,
        opt_in_status: true,
        address: { city: "Vancouver", country_code: "CA" },
      })
      .reply(200, addCustomerExamplePayload.data);

    const result = await harness.action("addCustomer", {
      connection: apiKeyConnection,
      storeId: STORE_ID,
      customerId: CUSTOMER_ID,
      email: EMAIL,
      optInStatus: true,
      company: "",
      firstName: "",
      lastName: "",
      address: { ...BLANK_ADDRESS, city: "Vancouver", countryCode: "CA" },
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(addCustomerExamplePayload);
  });

  test("updateCustomer sends only the opt-in status when every optional input is blank", async () => {
    const scope = nock(API_HOST)
      .patch(`${CUSTOMERS_PATH}/${CUSTOMER_ID}`, { opt_in_status: false })
      .reply(200, updateCustomerExamplePayload.data);

    const result = await harness.action("updateCustomer", {
      connection: apiKeyConnection,
      storeId: STORE_ID,
      customerId: CUSTOMER_ID,
      optInStatus: false,
      company: "",
      firstName: "",
      lastName: "",
      address: BLANK_ADDRESS,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(updateCustomerExamplePayload);
  });

  test("updateCustomer maps every field to its Mailchimp name", async () => {
    const scope = nock(API_HOST)
      .patch(`${CUSTOMERS_PATH}/${CUSTOMER_ID}`, {
        opt_in_status: true,
        company: "Acme Corporation",
        first_name: "John",
        last_name: "Doe",
        address: {
          address1: "123 Main Street",
          address2: "Apt 4B",
          city: "Vancouver",
          country_code: "CA",
          postal_code: "V5K 0A1",
          province_code: "BC",
          province: "British Columbia",
          country: "Canada",
        },
      })
      .reply(200, updateCustomerExamplePayload.data);

    const result = await harness.action("updateCustomer", {
      connection: apiKeyConnection,
      storeId: STORE_ID,
      customerId: CUSTOMER_ID,
      optInStatus: true,
      company: "Acme Corporation",
      firstName: "John",
      lastName: "Doe",
      address: FULL_ADDRESS,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(updateCustomerExamplePayload);
  });
});

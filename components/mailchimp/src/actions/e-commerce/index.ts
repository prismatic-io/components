import cartLinesActions from "./cartLines";
import cartsActions from "./carts";
import customersActions from "./customers";
import orderLinesActions from "./orderLines";
import ordersActions from "./orders";
import productsActions from "./products";
import storesActions from "./stores";

export default {
  ...cartLinesActions,
  ...cartsActions,
  ...customersActions,
  ...orderLinesActions,
  ...ordersActions,
  ...productsActions,
  ...storesActions,
};

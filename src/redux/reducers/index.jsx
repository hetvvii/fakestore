import { combineReducers } from "redux";

import {
  handleCart,
  productReducer,
  selectedProductReducer,
} from "./productReducer";

const reducers = combineReducers({
  allProducts: productReducer,
  product: selectedProductReducer,
  cart: handleCart,
});

export default reducers;

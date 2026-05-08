import { ActionTypes } from "../constants/action-types";

const initialState = {
  products: [],
};

export const productReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case ActionTypes.SET_PRODUCTS:
      return {
        ...state,
        products: payload,
      };
    default:
      return state;
  }
};

export const selectedProductReducer = (state = {}, { type, payload }) => {
  switch (type) {
    case ActionTypes.SELECTED_PRODUCT:
      return { ...state, ...payload };
    case ActionTypes.REMOVE_SELECTED_PRODUCT:
      return {};
    default:
      return state;
  }
};

const initialCartState = [];

export const handleCart = (state = initialCartState, action) => {
  const product = action.payload;

  switch (action.type) {
    case ActionTypes.ADD_TO_CART:
      const exists = state.find((x) => x.id === product.id);
      if (exists) {
        return state.map((x) =>
          x.id === product.id ? { ...x, qty: x.qty + 1 } : x
        );
      } else {
        return [...state, { ...product, qty: 1 }];
      }

    case ActionTypes.REMOVE_FROM_CART:
      const item = state.find((x) => x.id === product.id);
      if (item.qty === 1) {
        return state.filter((x) => x.id !== product.id);
      } else {
        return state.map((x) =>
          x.id === product.id ? { ...x, qty: x.qty - 1 } : x
        );
      }
    case ActionTypes.DELETE_FROM_CART:
      return state.filter((x) => x.id !== product.id);

    case ActionTypes.BUY_NOW:
      return [{ ...product, qty: 1 }];

    case ActionTypes.EMPTY_CART:
      return [];

    default:
      return state;
  }
};

export const cartReducer = (state, action) => {
    const { type, payload } = action;

    switch (type) {
        case "CART_LIST":
            return { cartList: payload.cartList, cartTotal: payload.cartTotal };
        case "ADD_TO_CART":
        case "REMOVE_FROM_CART":
            return { ...state, cartList: payload.cartList, cartTotal: payload.cartTotal };
        case "CLEAR_CART":
            return { ...state, cartList: [], cartTotal: 0 };
        case "UPDATE_PRICE":
            return {};
        default:
            throw new Error("No case found");
    }
}
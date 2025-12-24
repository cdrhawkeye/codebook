import { createContext, useContext, useReducer } from "react"

import { cartReducer } from "../reducers";

const cartInitialState = {
    cartList: [],
    cartTotal: 0
}

export const CartContext = createContext(cartInitialState);


export const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, cartInitialState);

    function addToCart(product) {
        const updatedList = state.cartList.concat(product);
        const updatedTotal = state.cartTotal + product.price;

        dispatch({
            type: "ADD_TO_CART",
            payload: {
                cartList: updatedList,
                cartTotal: updatedTotal
            }
        });
    }

    function removeFromCart(product) {
        const updatedList = state.cartList.filter(x => x.id !== product.id);
        const updatedTotal = state.cartTotal - product.price;
        dispatch({
            type: "REMOVE_FROM_CART",
            payload: {
                cartList: updatedList,
                cartTotal: updatedTotal
            }
        });
    }

    function clearCart() {
        dispatch({
            type: "CLEAR_CART",
        });
    }

    const value = {
        cartList: state.cartList,
        cartTotal: state.cartTotal,
        addToCart,
        removeFromCart,
        clearCart
    }

    return (
        <CartContext.Provider value={ value }>
            { children }
        </CartContext.Provider>
    )
};

export const useCart = () => {
    const context = useContext(CartContext);
    return context;
}
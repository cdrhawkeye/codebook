import { createContext, useContext, useReducer } from "react"

import { filterReducer } from "../reducers";

const filterInitialState = {
    productList: [],
    sortBy: null,
    rating: null,
    onlyInStock: false,
    onlyBestSeller: false
}

export const FilterContext = createContext(filterInitialState);

export const FilterProvider = ({ children }) => {
    const [state, dispatch] = useReducer(filterReducer, filterInitialState);

    function initialProductList(products) {
        dispatch({
            type: "PRODUCT_LIST",
            payload: {
                products: products
            }
        });
    }

    function bestSeller(products) {
        return state.onlyBestSeller ? products.filter(x => x.best_seller === true) : products;
    }

    function inStock(products) {
        return state.onlyInStock ?  products.filter(x => x.in_stock === true) : products;
    }

    function sort(products) {
        if (state.sortBy === "lowtohigh") {
            return products.sort((a, b) => Number(a.price) - Number(b.price));
        }
        if (state.sortBy === "hightolow") {
            return products.sort((a, b) => Number(b.price) - Number(a.price));
        }
        return products;
    }

    function rating(products){
        if(state.rating === "5STARSABOVE"){
            return products.filter(x => x.rating >= 5);
        }
        if(state.rating === "4STARSABOVE"){
            return products.filter(x => x.rating >= 4);
        }
        if(state.rating === "3STARSABOVE"){
            return products.filter(x => x.rating >= 3);
        }
        if(state.rating === "2STARSABOVE"){
            return products.filter(x => x.rating >= 2);
        }
        return products;
    }

    const filteredProductList = sort(rating(inStock(bestSeller(state.productList))));

    const value = {
        state,
        dispatch,
        products: filteredProductList,
        initialProductList
    }
    return (
        <FilterContext.Provider value={value}>
            {children}
        </FilterContext.Provider>
    )
};

export const useFilter = () => {
    const context = useContext(FilterContext);
    return context;
}
import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"

import { useTitle, showError } from "../hooks";

import { useCart } from "../context/CartContext";

import { Rating } from "../components/Elements/Rating";
import { getProduct } from "../services";

export const ProductDetail = () => {

  const { id } = useParams();

  const { cartList, addToCart, removeFromCart } = useCart();

  const [product, setProduct] = useState({});
  const [isInCart, setIsInCart] = useState(false);


  useTitle(product.name);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProduct(id);
        setProduct(data);
      } catch (error) {
        showError(error.message);
      }
    }

    fetchProduct();
  }, [id]);

  useEffect(() => {
    const productInCart = cartList.find(x => x.id === product.id);
    setIsInCart(Boolean(productInCart));
  }, [cartList, product.id]);

  return (
    <main>
      <section>
        <h1 className="mt-10 mb-5 text-4xl text-center font-bold text-gray-900 dark:text-slate-200">{ product.name }</h1>
        <p className="mb-5 text-lg text-center text-gray-900 dark:text-slate-200">{ product.overview }</p>
        <div className="flex flex-wrap justify-around">
          <div className="max-w-xl my-3">
            <img className="rounded" src={ product.poster } alt={ `Cover of ${product.title}` } />
          </div>
          <div className="max-w-xl my-3">
            <p className="text-3xl font-bold text-gray-900 dark:text-slate-200">
              <span className="mr-1">$</span>
              <span className="">{ product.price }</span>
            </p>
            <p className="my-3">
              <span>
                <Rating rating={ product.rating } />
              </span>
            </p>
            <p className="my-4 select-none">
              { product.best_seller && <span className="font-semibold text-amber-500 border bg-amber-50 rounded-lg px-3 py-1 mr-2">BEST SELLER</span> }
              {
                product.in_stock ?
                  (<span className="font-semibold text-emerald-600	border bg-slate-100 rounded-lg px-3 py-1 mr-2">IN STOCK</span>) :
                  (<span className="font-semibold text-rose-700 border bg-slate-100 rounded-lg px-3 py-1 mr-2">OUT OF STOCK</span>)
              }
              <span className="font-semibold text-blue-500 border bg-slate-100 rounded-lg px-3 py-1 mr-2">{ `${product.size} MB` }</span>
            </p>
            <p className="my-3">
              {
                !isInCart ?
                  <button onClick={ () => addToCart(product) } className={ `inline-flex items-center py-2 px-5 text-lg font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 ${product.in_stock ? "" : "cursor-not-allowed"}` } disabled={ product.in_stock ? "" : "disabled" }>Add To Cart <span className="ml-1 bi bi-plus-lg"></span></button> :
                  <button onClick={ () => removeFromCart(product) } className={ `inline-flex items-center py-2 px-5 text-lg font-medium text-center text-white bg-red-600 rounded-lg hover:bg-red-800` } disabled={ product.in_stock ? "" : "disabled" }>Remove Item <span className="ml-1 bi bi-trash3"></span></button>
              }
            </p>
            <p className="text-lg text-gray-900 dark:text-slate-200">
              { product.long_description }
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

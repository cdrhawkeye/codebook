import { OrderSuccess } from "./components/OrderSuccess"
import { OrderFail } from "./components/OrderFail"
import { useLocation } from "react-router-dom"
import { useTitle } from "../../hooks";

export const OrderPage = () => {
  const { state } = useLocation();

  useTitle(state.status ? "Order Complete!" : "Order Problem");

  return (
    <main>
      { state.status ? <OrderSuccess data={ state.data } /> : <OrderFail /> }
    </main>
  )
}

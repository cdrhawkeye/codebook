import { useEffect, useState } from "react";
import { DashboardCard } from "./components/DashboardCard";
import { DashboardEmpty } from "./components/DashboardEmpty";
import { getUserOrders } from "../../services";
import { useTitle, showError } from "../../hooks";

export const DashboardPage = () => {
  useTitle("Dashboard");

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    async function getOrders() {
      try {
        const data = await getUserOrders();
        setOrders(data);
      } catch (error) {
        showError(error.message);
      }
    }

    getOrders();
  }, []);

  return (
    <main>
      <section>
        <p className="text-2xl text-center font-semibold dark:text-slate-100 my-10 underline underline-offset-8">My Dashboard</p>
      </section>
      <section>
        { orders.length !== 0 && orders.map((order) => (
          <DashboardCard key={ order.id } order={ order } />
        )) }
        { orders.length === 0 && <DashboardEmpty /> }
      </section>
    </main>
  )
}

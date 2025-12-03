import React, { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";
import { getCustomers } from "../api/customerApi";
import { getOrders } from "../api/orderApi";

const Dashboard: React.FC = () => {
  const [productCount, setProductCount] = useState(0);
  const [customerCount, setCustomerCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const products = await getProducts();
        const customers = await getCustomers();
        const orders = await getOrders();
        setProductCount(products.data.length);
        setCustomerCount(customers.data.length);
        setOrderCount(orders.data.length);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">Sản phẩm</h2>
          <p className="text-3xl">{productCount}</p>
        </div>
        <div className="bg-green-500 text-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">Khách hàng</h2>
          <p className="text-3xl">{customerCount}</p>
        </div>
        <div className="bg-yellow-500 text-white p-6 rounded shadow">
          <h2 className="text-xl font-bold">Đơn hàng</h2>
          <p className="text-3xl">{orderCount}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import React, { useEffect, useState } from "react";
import DataTable from "../components/DataTable";
import { getOrders } from "../api/orderApi";

interface Order {
  id: number;
  customerName: string;
  createdAt: string;
  totalProducts: number;
}

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  const fetchOrders = async () => {
    try {
      const res = await getOrders();
      setOrders(res.data);
    } catch (err) {
      console.error(err);
      alert("Lỗi khi tải đơn hàng");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const columns = [
    { key: "id", label: "ID" },
    { key: "customerName", label: "Khách hàng" },
    { key: "createdAt", label: "Thời gian" },
    { key: "totalProducts", label: "Số sản phẩm" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Quản lý Đơn hàng</h1>
      <DataTable columns={columns} data={orders} />
    </div>
  );
};

export default Orders;

import React, { useEffect, useState } from "react";
import { getCustomerHistory } from "../api/customerApi";

interface HistoryItem {
  orderId: number;
  productName: string;
  quantity: number;
  createdAt: string;
}

interface Props {
  customerId: number;
}

const CustomerHistory: React.FC<Props> = ({ customerId }) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await getCustomerHistory(customerId);
        setHistory(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchHistory();
  }, [customerId]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Lịch sử mua hàng</h1>
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="px-4 py-2 border">Mã đơn</th>
            <th className="px-4 py-2 border">Sản phẩm</th>
            <th className="px-4 py-2 border">Số lượng</th>
            <th className="px-4 py-2 border">Ngày</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item) => (
            <tr key={item.orderId + item.productName} className="hover:bg-gray-100">
              <td className="px-4 py-2 border">{item.orderId}</td>
              <td className="px-4 py-2 border">{item.productName}</td>
              <td className="px-4 py-2 border">{item.quantity}</td>
              <td className="px-4 py-2 border">{item.createdAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerHistory;

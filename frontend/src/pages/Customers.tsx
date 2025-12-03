import React, { useEffect, useState } from "react";
import DataTable from "../components/DataTable";
import { getCustomers } from "../api/customerApi";

interface Customer {
  id: number;
  name: string;
  birthYear: number;
  address: string;
}

const Customers: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);

  const fetchCustomers = async () => {
    try {
      const res = await getCustomers();
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
      alert("Lỗi khi tải khách hàng");
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Họ tên" },
    { key: "birthYear", label: "Năm sinh" },
    { key: "address", label: "Địa chỉ" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Quản lý Khách hàng</h1>
      <DataTable columns={columns} data={customers} />
    </div>
  );
};

export default Customers;

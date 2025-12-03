import React, { useEffect, useState } from "react";
import DataTable from "../components/DataTable";
import { getImports } from "../api/importApi";

interface Import {
  id: number;
  supplier: string;
  createdAt: string;
  totalProducts: number;
}

const Imports: React.FC = () => {
  const [imports, setImports] = useState<Import[]>([]);

  const fetchImports = async () => {
    try {
      const res = await getImports();
      setImports(res.data);
    } catch (err) {
      console.error(err);
      alert("Lỗi khi tải nhập kho");
    }
  };

  useEffect(() => {
    fetchImports();
  }, []);

  const columns = [
    { key: "id", label: "ID" },
    { key: "supplier", label: "Nhà cung cấp" },
    { key: "createdAt", label: "Thời gian" },
    { key: "totalProducts", label: "Số sản phẩm" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Quản lý Nhập kho</h1>
      <DataTable columns={columns} data={imports} />
    </div>
  );
};

export default Imports;

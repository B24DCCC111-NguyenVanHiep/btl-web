import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const links = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/products", label: "Sản phẩm" },
    { path: "/customers", label: "Khách hàng" },
    { path: "/orders", label: "Đơn hàng" },
    { path: "/imports", label: "Nhập kho" },
    { path: "/inventory", label: "Báo cáo tồn kho" },
    { path: "/customer-history", label: "Lịch sử khách hàng" },
  ];

  return (
    <div className="w-64 bg-gray-800 text-white flex flex-col p-4">
      <h1 className="text-xl mb-4">Quản lý cửa hàng</h1>
      {links.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className={`p-2 rounded mb-1 hover:bg-gray-700 ${
            location.pathname === link.path ? "bg-gray-700" : ""
          }`}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
};

export default Sidebar;

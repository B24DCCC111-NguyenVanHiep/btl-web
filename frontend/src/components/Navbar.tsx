import React from "react";
import { useAuth } from "../hooks/useAuth";
const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="w-full bg-blue-600 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="text-xl font-bold">Hệ thống quản lý cửa hàng</h1>

      {user && (
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white"
        >
          Đăng xuất
        </button>
      )}
    </nav>
  );
};

export default Navbar;



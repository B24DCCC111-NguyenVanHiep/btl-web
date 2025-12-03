import React, { useEffect, useState } from "react";
import DataTable from "../components/DataTable";
import { getProducts, createProduct, updateProduct, hideProduct, showProduct } from "../api/productApi";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  hidden?: boolean;
}

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({ name: "", price: 0, stock: 0 });

  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert("Lỗi khi tải sản phẩm");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({ name: product.name, price: product.price, stock: product.stock });
    setIsModalOpen(true);
  };

  const handleDelete = async (product: Product) => {
    if (product.hidden) {
      await showProduct(product.id);
    } else {
      await hideProduct(product.id);
    }
    fetchProducts();
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, formData);
      } else {
        await createProduct(formData);
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      setFormData({ name: "", price: 0, stock: 0 });
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Lỗi khi lưu sản phẩm");
    }
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Tên sản phẩm" },
    { key: "price", label: "Giá" },
    { key: "stock", label: "Tồn kho" },
    { key: "hidden", label: "Ẩn" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Quản lý Sản phẩm</h1>
      <button
        onClick={() => setIsModalOpen(true)}
        className="mb-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Thêm sản phẩm
      </button>
      <DataTable columns={columns} data={products} onEdit={handleEdit} onDelete={handleDelete} />

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow w-96">
            <h2 className="text-xl font-bold mb-4">{editingProduct ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Tên sản phẩm"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border p-2 rounded"
                required
              />
              <input
                type="number"
                placeholder="Giá"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full border p-2 rounded"
                min={0}
                required
              />
              <input
                type="number"
                placeholder="Tồn kho"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                className="w-full border p-2 rounded"
                min={0}
                required
              />
              <div className="flex justify-end space-x-2 mt-4">
                <button
                  type="button"
                  onClick={() => { setIsModalOpen(false); setEditingProduct(null); }}
                  className="px-4 py-2 rounded border"
                >
                  Hủy
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                  Lưu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;

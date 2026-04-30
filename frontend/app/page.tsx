"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch("http://localhost:3000/items");
        const data = await res.json();
        if (data.success) {
          setItems(data.payload);
        }
      } catch (error) {
        console.error("Gagal mengambil data barang:", error);
      }
    };
    fetchItems();
  },[]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Daftar barang dijual</h1>
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {items.length > 0 ? (
            items.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded shadow border">
                <h2 className="text-xl font-semibold">{item.name}</h2>
                <p className="text-gray-600">Harga: Rp {item.price}</p>
                <p className="text-gray-500 text-sm">Stok: {item.stock}</p>
              </div>
            ))
          ) : (
            <p>Loading</p>
          )}
        </div>
      </div>
    </div>
  );
}
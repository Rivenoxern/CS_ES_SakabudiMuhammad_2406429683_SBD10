"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", username: "", email: "", phone: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        alert("Register sukses silakan login");
        router.push("/login");
      } else {
        alert("Register gagal. Cek kembali data");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96 flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-center">Register</h1>
        <input className="border p-2 rounded" type="text" placeholder="Name" required onChange={e => setForm({...form, name: e.target.value})} />
        <input className="border p-2 rounded" type="text" placeholder="Username" required onChange={e => setForm({...form, username: e.target.value})} />
        <input className="border p-2 rounded" type="email" placeholder="Email" required onChange={e => setForm({...form, email: e.target.value})} />
        <input className="border p-2 rounded" type="text" placeholder="Phone" onChange={e => setForm({...form, phone: e.target.value})} />
        <input className="border p-2 rounded" type="password" placeholder="Password" required onChange={e => setForm({...form, password: e.target.value})} />
        <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">Register</button>
        <a href="/login" className="text-sm text-center text-blue-500">Sudah punya akun? Login</a>
      </form>
    </div>
  );
}
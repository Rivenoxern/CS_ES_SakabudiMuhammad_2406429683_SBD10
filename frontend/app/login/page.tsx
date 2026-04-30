"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const[password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        localStorage.setItem("token", data.payload.token);
        alert("Login sukses");
        router.push("/"); 
      } else {
        alert("Login Gagal: " + data.message);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96 flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <input className="border p-2 rounded" type="email" placeholder="Email" required onChange={e => setEmail(e.target.value)} />
        <input className="border p-2 rounded" type="password" placeholder="Password" required onChange={e => setPassword(e.target.value)} />
        <button className="bg-green-500 text-white p-2 rounded hover:bg-green-600">Login</button>
        <a href="/register" className="text-sm text-center text-blue-500">Belum punya akun? Register</a>
      </form>
    </div>
  );
}
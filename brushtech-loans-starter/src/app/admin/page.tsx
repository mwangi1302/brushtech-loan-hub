"use client";
import { useEffect, useState } from "react";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<any[]|null>(null);
  const [error, setError] = useState<string|undefined>();

  async function load() {
    setError(undefined);
    try {
      const res = await fetch("/api/applications", { headers: { Authorization: `Bearer ${password}` }});
      if (!res.ok) throw new Error("Unauthorized or error");
      const data = await res.json();
      setRows(data.items);
    } catch (e:any) {
      setError(e.message);
    }
  }

  useEffect(()=>{ /* noop */ },[]);

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Admin</h2>
      <div className="flex gap-2 mb-4">
        <input className="input" type="password" placeholder="Admin Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn" onClick={load}>Load Applications</button>
      </div>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      {rows && (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead><tr>
              <th className="border px-2 py-1">Date</th>
              <th className="border px-2 py-1">Name</th>
              <th className="border px-2 py-1">Amount</th>
              <th className="border px-2 py-1">Months</th>
              <th className="border px-2 py-1">Phone</th>
              <th className="border px-2 py-1">Email</th>
              <th className="border px-2 py-1">Total</th>
              <th className="border px-2 py-1">Monthly</th>
            </tr></thead>
            <tbody>
              {rows.map((r:any)=>(
                <tr key={r.id}>
                  <td className="border px-2 py-1">{new Date(r.createdAt).toLocaleString('en-KE', { timeZone: process.env.NEXT_PUBLIC_TIMEZONE || 'Africa/Nairobi' })}</td>
                  <td className="border px-2 py-1">{r.fullName}</td>
                  <td className="border px-2 py-1">{r.amount}</td>
                  <td className="border px-2 py-1">{r.months}</td>
                  <td className="border px-2 py-1">{r.phone}</td>
                  <td className="border px-2 py-1">{r.email || ""}</td>
                  <td className="border px-2 py-1">{r.totalPayable}</td>
                  <td className="border px-2 py-1">{r.estimatedMonthly}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

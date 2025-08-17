"use client";
import { useMemo, useState } from "react";

export default function Calculator() {
  const [amount, setAmount] = useState(10000);
  const [months, setMonths] = useState(3);
  const rate = Number(process.env.NEXT_PUBLIC_INTEREST_RATE || 0.30);

  const { totalInterest, totalPayable, monthly } = useMemo(() => {
    const ti = amount * rate * months;
    const tp = amount + ti;
    const m = months > 0 ? tp / months : 0;
    return { totalInterest: ti, totalPayable: tp, monthly: m };
  }, [amount, months, rate]);

  const fmt = (v:number) => v.toLocaleString('en-KE', { style: 'currency', currency: process.env.NEXT_PUBLIC_BASE_CURRENCY || 'KES' });

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Loan Calculator</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="label">Loan Amount ({process.env.NEXT_PUBLIC_BASE_CURRENCY})</label>
          <input className="input" type="number" min={1000} max={300000} value={amount}
            onChange={e=>setAmount(Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Duration (months)</label>
          <input className="input" type="number" min={1} max={12} value={months}
            onChange={e=>setMonths(Number(e.target.value))} />
        </div>
      </div>
      <div className="mt-4 grid md:grid-cols-3 gap-4">
        <div className="card border bg-gray-50">
          <div className="text-sm text-gray-600">Total Interest (@ {(rate*100).toFixed(0)}%/mo)</div>
          <div className="text-xl font-bold">{fmt(totalInterest)}</div>
        </div>
        <div className="card border bg-gray-50">
          <div className="text-sm text-gray-600">Total Payable</div>
          <div className="text-xl font-bold">{fmt(totalPayable)}</div>
        </div>
        <div className="card border bg-gray-50">
          <div className="text-sm text-gray-600">Monthly Installment</div>
          <div className="text-xl font-bold">{fmt(monthly)}</div>
        </div>
      </div>
      <p className="text-sm mt-4 text-gray-600">
        Formula: Total Payable = Principal + (Principal × {(rate*100).toFixed(0)}% × Months). This is an estimate; approval subject to review.
      </p>
    </div>
  );
}

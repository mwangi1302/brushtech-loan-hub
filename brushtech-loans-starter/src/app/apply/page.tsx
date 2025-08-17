"use client";
import { useState } from "react";

type Payload = Record<string, any>;

export default function Apply() {
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string|undefined>();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(undefined);
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const payload: Payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data?.error || "Submission failed");
      setOk(true);
      e.currentTarget.reset();
    } catch (err:any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (ok) {
    return (
      <div className="card">
        <h2 className="text-2xl font-bold mb-2">Thank you!</h2>
        <p>We received your application. We will contact you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="card grid gap-4">
        <h2 className="text-xl font-semibold">Loan Application</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div><label className="label">Full Name</label><input name="fullName" className="input" required/></div>
          <div><label className="label">National ID</label><input name="nationalId" className="input" required/></div>
          <div><label className="label">Phone (+254…)</label><input name="phone" className="input" required/></div>
          <div><label className="label">Email</label><input name="email" type="email" className="input"/></div>
          <div><label className="label">County</label><input name="county" className="input"/></div>
          <div><label className="label">Sub-County</label><input name="subCounty" className="input"/></div>
          <div><label className="label">Employment Status</label><input name="employmentStatus" className="input"/></div>
          <div><label className="label">Employer/Business</label><input name="employerOrBusiness" className="input"/></div>
          <div><label className="label">Monthly Income (KES)</label><input name="monthlyIncome" type="number" min="0" className="input"/></div>
          <div><label className="label">Loan Amount (KES)</label><input name="amount" type="number" min="1000" max="300000" required className="input"/></div>
          <div><label className="label">Repayment Duration (months)</label><input name="months" type="number" min="1" max="12" required className="input"/></div>
          <div><label className="label">Loan Purpose</label><input name="purpose" className="input"/></div>
        </div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="consentAccuracy" required/> I confirm the information is true.</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="consentTerms" required/> I agree to the Terms & Conditions.</label>

        <div className="p-4 bg-emerald-50 rounded-xl text-sm">
          <b>Repayment instructions:</b> Repay via M-Pesa to <b>{process.env.NEXT_PUBLIC_CONTACT_NUMBER || "0792261069"}</b>. Use your <b>National ID</b> as reference.
        </div>

        {error && <div className="text-red-600">{error}</div>}
        <button className="btn" disabled={loading}>{loading ? "Submitting..." : "Submit Application"}</button>
      </div>
    </form>
  );
}

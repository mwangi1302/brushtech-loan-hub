export default function Terms() {
  return (
    <div className="card space-y-3">
      <h1 className="text-2xl font-bold">Terms & Conditions</h1>
      <p>Interest is <b>30% per month (simple interest)</b>. Example formula: Total Payable = Principal + (Principal × 0.30 × Months).</p>
      <p>Repayments must be made via M-Pesa to <b>{process.env.NEXT_PUBLIC_CONTACT_NUMBER || "0792261069"}</b>. Use your National ID as payment reference.</p>
      <p>Approval is subject to verification and review. By applying you consent to be contacted via phone/SMS/email.</p>
    </div>
  );
}

export default function Privacy() {
  return (
    <div className="card space-y-3">
      <h1 className="text-2xl font-bold">Privacy Policy</h1>
      <p>We collect the information you submit in the application form to assess eligibility. Data is stored securely and only used for lending purposes.</p>
      <p>We may send email notifications to the admin address to process your application.</p>
      <p>Contact: {process.env.ADMIN_EMAIL || "mwangibrian1302@gmail.com"}</p>
    </div>
  );
}

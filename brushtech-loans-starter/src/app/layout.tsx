import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "BRUSHTECH LOANS",
  description: "Fast, Simple, Reliable Loans in Kenya"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-white border-b">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold" style={{color: 'var(--brand)'}}>
              {process.env.NEXT_PUBLIC_COMPANY_NAME || "BRUSHTECH LOANS"}
            </Link>
            <nav className="flex gap-4 text-sm">
              <Link href="/apply">Apply</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/admin">Admin</Link>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
        <footer className="border-t bg-white mt-12">
          <div className="max-w-5xl mx-auto px-4 py-6 text-sm text-gray-600">
            <div>Phone: {process.env.NEXT_PUBLIC_CONTACT_NUMBER || "0792261069"} • Email: {process.env.ADMIN_EMAIL || "mwangibrian1302@gmail.com"}</div>
            <div className="mt-1">All repayments via M-Pesa to {process.env.NEXT_PUBLIC_CONTACT_NUMBER || "0792261069"}. Use your National ID as reference.</div>
          </div>
        </footer>
      </body>
    </html>
  );
}

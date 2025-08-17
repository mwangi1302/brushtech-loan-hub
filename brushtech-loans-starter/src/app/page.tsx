import Link from "next/link";
import Calculator from "@/components/Calculator";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="card">
        <h1 className="text-3xl font-bold mb-2">
          Fast, Simple, Reliable Loans in Kenya
        </h1>
        <p className="text-gray-600">
          Apply online and get an estimate instantly. Interest is 30% per month (simple interest).
        </p>
        <div className="mt-4">
          <Link href="/apply" className="btn">Apply Now</Link>
        </div>
      </section>
      <Calculator />
    </div>
  );
}

import { prisma } from "@/lib/db";
import { sendAdminEmail } from "@/lib/email";
import { isAuthorized } from "@/lib/auth";
import { z } from "zod";

const AppSchema = z.object({
  fullName: z.string().min(2),
  nationalId: z.string().min(5),
  phone: z.string().regex(/^\+?2547\d{8}$|^07\d{8}$/),
  email: z.string().email().optional().or(z.literal("")),
  county: z.string().optional(),
  subCounty: z.string().optional(),
  employmentStatus: z.string().optional(),
  employerOrBusiness: z.string().optional(),
  monthlyIncome: z.coerce.number().int().nonnegative().optional(),
  amount: z.coerce.number().int().min(1000).max(300000),
  months: z.coerce.number().int().min(1).max(12),
  purpose: z.string().optional(),
  consentAccuracy: z.coerce.boolean(),
  consentTerms: z.coerce.boolean()
});

const rate = Number(process.env.NEXT_PUBLIC_INTEREST_RATE || 0.30);

export async function GET(req: Request) {
  if (!isAuthorized(req.headers.get("authorization"))) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }
  const items = await prisma.application.findMany({ orderBy: { createdAt: "desc" }});
  return Response.json({ items });
}

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = AppSchema.parse(json);

    const totalInterest = parsed.amount * rate * parsed.months;
    const totalPayable = parsed.amount + totalInterest;
    const estimatedMonthly = totalPayable / parsed.months;

    const rec = await prisma.application.create({
      data: {
        ...parsed,
        monthlyRate: rate,
        totalInterest,
        totalPayable,
        estimatedMonthly,
        ip: (req.headers.get("x-forwarded-for") || "").split(",")[0] || undefined,
        userAgent: req.headers.get("user-agent") || undefined
      }
    });

    const subject = `New Loan Request – ${parsed.fullName} – KES ${parsed.amount} for ${parsed.months} months`;
    const repay = process.env.NEXT_PUBLIC_CONTACT_NUMBER || "0792261069";
    const html = `
      <h2>New Loan Request</h2>
      <p><b>Name:</b> ${parsed.fullName}</p>
      <p><b>Phone:</b> ${parsed.phone} | <b>Email:</b> ${parsed.email || "-"}</p>
      <p><b>Amount:</b> KES ${parsed.amount} | <b>Months:</b> ${parsed.months}</p>
      <p><b>Total Interest:</b> KES ${totalInterest}</p>
      <p><b>Total Payable:</b> KES ${totalPayable}</p>
      <p><b>Monthly Installment:</b> KES ${estimatedMonthly}</p>
      <p><b>Purpose:</b> ${parsed.purpose || "-"}</p>
      <hr/>
      <p><b>Repayment instructions:</b> Client must repay via M-Pesa to <b>${repay}</b>. Use National ID as reference.</p>
    `;
    await sendAdminEmail(subject, html);

    return Response.json({ success: true, id: rec.id });
  } catch (e:any) {
    const msg = e?.issues?.[0]?.message || e?.message || "Invalid request";
    return new Response(JSON.stringify({ success: false, error: msg }), { status: 400 });
  }
}

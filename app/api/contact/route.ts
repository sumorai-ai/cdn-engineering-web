// Contact form — pre-wired to Resend
import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'
const resend = new Resend(process.env.RESEND_API_KEY)
export async function POST(req: NextRequest) {
  const body = await req.json()
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: process.env.RESEND_TO_EMAIL!,
    subject: `New inquiry from ${body.name}`,
    text: body.message
  })
  return NextResponse.json({ success: true })
}

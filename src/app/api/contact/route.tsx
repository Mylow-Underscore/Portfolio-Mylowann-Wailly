import { NextResponse } from 'next/server'
import { sendMail } from '@/lib/mailer'
import { escapeHtml, textField } from '@/lib/escapeHtml'
import { companyInfo } from '@/data/infos'

const LIMITS = {
  name: 150,
  email: 254,
  phone: 40,
  sujet: 200,
  service: 100,
  message: 5000,
} as const

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const data = Object.fromEntries(formData.entries())

    const sujet = textField(data, 'sujet', LIMITS.sujet) || 'Sans sujet'
    const fields = {
      name: escapeHtml(textField(data, 'name', LIMITS.name)),
      email: escapeHtml(textField(data, 'email', LIMITS.email)),
      phone: escapeHtml(textField(data, 'phone', LIMITS.phone) || 'Non fourni'),
      sujet: escapeHtml(sujet),
      service: escapeHtml(textField(data, 'service', LIMITS.service)),
      message: escapeHtml(textField(data, 'message', LIMITS.message)),
    }

    const htmlContent = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2>Nouveau message de contact</h2>
        <p><strong>Nom:</strong> ${fields.name}</p>
        <p><strong>Email:</strong> ${fields.email}</p>
        <p><strong>Téléphone:</strong> ${fields.phone}</p>
        <p><strong>Sujet:</strong> ${fields.sujet}</p>
        <p><strong>Service:</strong> ${fields.service}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap">${fields.message}</p>
        <hr />
        <p>Répondre directement : <a href="mailto:${fields.email}">${fields.email}</a></p>
      </div>
    `

    await sendMail(
      process.env.EMAIL_RECEIVER || companyInfo.email,
      `Contact: ${sujet}`,
      htmlContent
    )

    return NextResponse.json({ message: 'Message envoyé avec succès !' }, { status: 200 })
  } catch (error) {
    console.error('Route Error:', error)
    return NextResponse.json({ error: 'Une erreur interne est survenue.' }, { status: 500 })
  }
}

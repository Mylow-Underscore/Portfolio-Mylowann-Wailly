import { Resend } from 'resend'

export const sendMail = async (to: string, subject: string, html: string) => {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { data, error } = await resend.emails.send({
      from: 'Contact | Wyloz Buisness <wailly.mylowann@hotmail.com>',
      to: [to],
      replyTo: 'wailly.mylowann@hotmail.com',
      subject: subject,
      html: html,
    })
    if (error) throw new Error(`Resend error: ${error.message}`)
    return data
  } catch (error) {
    console.error('Resend error:', error)
    throw error
  }
}

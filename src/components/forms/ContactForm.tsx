'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Card from '@/components/ui/Card'
import { Select } from '@/components/ui/Select'

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [message, setMessage] = useState<string>('')
  const statusRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (status === 'success') statusRef.current?.focus()
  }, [status])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)

    setStatus('loading')
    setMessage('Envoi en cours...')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      })

      const result = await res.json().catch(() => null)

      if (!res.ok) {
        setStatus('error')
        setMessage(result?.error || "Erreur lors de l'envoi.")
        return
      }

      setStatus('success')
      setMessage('Message envoyé, merci ! Je vous réponds rapidement.')
      form.reset()
    } catch {
      setStatus('error')
      setMessage('Erreur réseau ou serveur.')
    }
  }

  return (
    <Card variant="default" className="mx-auto max-w-2xl">
      <form
        onSubmit={handleSubmit}
        className="space-y-6"
        aria-busy={status === 'loading'}
        aria-describedby={status === 'error' ? 'contact-form-status' : undefined}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Input label="Nom complet" name="name" autoComplete="name" required />
          <Input label="Email" name="email" type="email" autoComplete="email" required />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Input label="Sujet" name="sujet" required />
          <Input
            label="Téléphone (optionnel)"
            name="phone"
            type="tel"
            autoComplete="tel"
          />
        </div>

        <Select
          label="Motif de contact"
          name="service"
          options={[
            { value: 'devis', label: 'Devis complet' },
            { value: 'web-dev', label: 'Site web' },
            { value: 'iot', label: 'IoT & automatisation' },
            { value: 'informatique', label: 'Support informatique' },
            { value: 'montage-pc', label: 'Montage PC' },
          ]}
          required
        />

        <div>
          <label
            className="mb-2 block text-sm font-medium text-secondary-100"
            htmlFor="message"
          >
            Message
            <span className="ml-1 text-accent-400" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full resize-y rounded-lg border border-secondary-400/15 bg-primary-950/60 px-4 py-2.5 text-secondary-50 placeholder:text-secondary-300/45 transition-colors focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20 focus:outline-none"
            placeholder="Votre message..."
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Envoi...' : 'Envoyer le message'}
        </Button>

        <p className="mb-0 text-xs leading-relaxed text-secondary-300/70">
          Les informations transmises servent uniquement à répondre à votre demande. Consultez la{' '}
          <Link href="/Confidentialite" className="text-accent-400 underline hover:text-accent-300">
            politique de confidentialité
          </Link>
          .
        </p>
      </form>

      {status !== 'idle' && (
        <p
          ref={statusRef}
          id="contact-form-status"
          tabIndex={status === 'success' ? -1 : undefined}
          role={status === 'error' ? 'alert' : 'status'}
          aria-live={status === 'error' ? 'assertive' : 'polite'}
          className={`mt-4 text-sm ${
            status === 'success'
              ? 'text-accent-300'
              : status === 'error'
                ? 'text-red-400'
                : 'text-secondary-200/75'
          }`}
        >
          {message}
        </p>
      )}
    </Card>
  )
}

'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useRouter } from 'next/navigation'

interface Client {
  id: number
  code: string
  nomPrenom: string
  raison_Sociale: string | null
  siret: string | null
  tel: string | null
  email: string | null
  createdAt: string
}

type FormValues = {
  nom: string
  prenom: string
  tel: string
  email: string
  raison_Sociale: string
  siret: string
}

const EMPTY_FORM: FormValues = {
  nom: '',
  prenom: '',
  tel: '',
  email: '',
  raison_Sociale: '',
  siret: '',
}

const C = {
  blanc: '#f3f3f3',
  gris: '#9a9aa3',
  grisMid: '#17171b',
  grisDark: '#0f0f12',
  border: '#2a2a30',
  rose: '#ff4d8d',
  bordeaux: '#7b1e3a',
  success: '#34c759',
  error: '#ff5a5a',
  gold: '#d4af37',
  accent: '#f5c55d',
}

const FORM_FIELDS: Array<{
  key: keyof FormValues
  label: string
  placeholder: string
  type?: string
  required?: boolean
  inputMode?: 'text' | 'email' | 'tel' | 'numeric'
}> = [
  { key: 'nom', label: 'Nom', placeholder: 'Wailly', required: true },
  { key: 'prenom', label: 'Prénom', placeholder: 'Mylowann', required: true },
  {
    key: 'raison_Sociale',
    label: 'Raison sociale',
    placeholder: 'Wyloz Business',
    required: true,
  },
  {
    key: 'siret',
    label: 'SIRET',
    placeholder: '123 456 789 00012',
    required: true,
    inputMode: 'numeric',
  },
  { key: 'tel', label: 'Téléphone', placeholder: '06 XX XX XX XX', type: 'tel' },
  { key: 'email', label: 'Email', placeholder: 'client@mail.com', type: 'email' },
]

export const Clients = () => {
  const [loading, setLoading] = useState(true)
  const [clients, setClients] = useState<Client[]>([])
  const [form, setForm] = useState<FormValues>(EMPTY_FORM)
  const [creating, setCreating] = useState(false)
  const [newCode, setNewCode] = useState<string | null>(null)
  const [newMDP, setNewMDP] = useState<string | null>(null)
  const [formError, setFormError] = useState('')
  const [clientSearch, setClientSearch] = useState('')
  const router = useRouter()

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/clients')
      if (response.ok) {
        const data = await response.json()
        setClients(data.clients ?? [])
      }
    } catch (error) {
      console.error('Fetch clients error:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetch('/api/auth/me')
      .then(async (response) => {
        if (!response.ok) {
          router.replace('/login')
          return
        }

        const data = await response.json()
        if (!data.isAdmin) {
          router.replace('/compte')
          return
        }

        await fetchData()
      })
      .catch(() => router.replace('/login'))
  }, [router, fetchData])

  const updateField = (key: keyof FormValues, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    setFormError('')
    setNewCode(null)
    setNewMDP(null)
  }

  const handleCreate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (
      !form.nom.trim() ||
      !form.prenom.trim() ||
      !form.raison_Sociale.trim() ||
      !form.siret.trim()
    ) {
      setFormError('Champs obligatoires : Nom, Prénom, Raison Sociale, SIRET')
      return
    }

    setCreating(true)
    setFormError('')
    setNewCode(null)
    setNewMDP(null)

    try {
      const response = await fetch('/api/clients/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await response.json()
      if (!response.ok) {
        setFormError(data.error ?? 'Erreur')
        return
      }

      setNewCode(data.code)
      setNewMDP(data.temporaryPassword ?? null)
      setForm(EMPTY_FORM)
      await fetchData()
    } catch {
      setFormError('Erreur serveur.')
    } finally {
      setCreating(false)
    }
  }

  const formatDate = (date: string) => new Date(date).toLocaleDateString('fr-FR')
  const filteredClients = clientSearch
    ? clients.filter((client) => {
        const query = clientSearch.toLowerCase()
        return (
          client.nomPrenom.toLowerCase().includes(query) ||
          client.code.toLowerCase().includes(query) ||
          (client.email ?? '').toLowerCase().includes(query) ||
          client.id.toString() === clientSearch.trim()
        )
      })
    : clients

  if (loading) {
    return <div style={{ padding: '40px 20px', color: C.gris, textAlign: 'center' }}>Chargement...</div>
  }

  return (
    <motion.div
      key="clients"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{ paddingTop: 32 }}
    >
      <div className="mb-9 grid grid-cols-1 gap-7 lg:grid-cols-2">
        <section style={{ background: C.grisDark, border: `1px solid ${C.border}`, padding: '28px' }}>
          <p
            style={{
              color: C.rose,
              fontSize: 11,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              fontWeight: 700,
              margin: '0 0 20px',
            }}
          >
            Créer un client
          </p>

          <form onSubmit={handleCreate}>
            <AnimatePresence>
              {(newCode || newMDP) && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  style={{
                    background: `${C.success}15`,
                    border: `1px solid ${C.success}40`,
                    padding: '12px 16px',
                    marginBottom: 16,
                  }}
                >
                  <p style={{ color: C.success, fontSize: 13, fontWeight: 700, margin: '0 0 8px' }}>
                    ✓ Client créé
                  </p>
                  {newCode && (
                    <p style={{ color: C.gris, fontSize: 12, margin: '0 0 5px' }}>
                      Code client :{' '}
                      <strong style={{ color: C.blanc, letterSpacing: '0.15em', fontSize: 16 }}>
                        {newCode}
                      </strong>
                    </p>
                  )}
                  {newMDP && (
                    <p style={{ color: C.gris, fontSize: 12, margin: 0, overflowWrap: 'anywhere' }}>
                      Mot de passe temporaire :{' '}
                      <strong style={{ color: C.blanc, letterSpacing: '0.08em', fontSize: 15 }}>
                        {newMDP}
                      </strong>
                    </p>
                  )}
                </motion.div>
              )}
              {formError && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  role="alert"
                  style={{
                    background: `${C.error}15`,
                    border: `1px solid ${C.error}40`,
                    color: C.error,
                    padding: '10px 14px',
                    marginBottom: 12,
                    fontSize: 12,
                  }}
                >
                  {formError}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FORM_FIELDS.map((field) => (
                <div key={field.key}>
                  <label
                    htmlFor={`client-${field.key}`}
                    style={{
                      fontSize: 10,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: C.gris,
                      display: 'block',
                      marginBottom: 5,
                    }}
                  >
                    {field.label}
                    {field.required ? ' *' : ''}
                  </label>
                  <input
                    id={`client-${field.key}`}
                    name={field.key}
                    type={field.type ?? 'text'}
                    inputMode={field.inputMode}
                    required={field.required}
                    value={form[field.key]}
                    onChange={(event) => updateField(field.key, event.target.value)}
                    placeholder={field.placeholder}
                    style={{
                      width: '100%',
                      background: C.grisMid,
                      border: `1px solid ${C.border}`,
                      color: C.blanc,
                      padding: '9px 11px',
                      fontSize: 13,
                      fontFamily: 'inherit',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                    onFocus={(event) => {
                      event.currentTarget.style.borderColor = C.rose
                    }}
                    onBlur={(event) => {
                      event.currentTarget.style.borderColor = C.border
                    }}
                  />
                </div>
              ))}
            </div>

            <div style={{ background: C.grisMid, padding: '9px 13px', marginBottom: 14 }}>
              <p style={{ color: C.gris, fontSize: 11, margin: 0 }}>
                Code auto : <strong style={{ color: C.blanc }}>initiales + numéro séquentiel</strong>{' '}
                · Ex : <span style={{ color: C.rose }}>WM001</span>
              </p>
            </div>

            <motion.button
              type="submit"
              disabled={creating}
              whileTap={!creating ? { scale: 0.97 } : {}}
              style={{
                width: '100%',
                background: creating ? C.grisMid : C.bordeaux,
                color: creating ? '#555' : C.blanc,
                border: 'none',
                padding: '13px',
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                cursor: creating ? 'not-allowed' : 'pointer',
                fontFamily: 'inherit',
                transition: 'background 0.2s',
              }}
            >
              {creating ? 'Création…' : 'Créer le client →'}
            </motion.button>
          </form>
        </section>

        <section style={{ background: C.grisDark, border: `1px solid ${C.border}`, padding: '28px' }}>
          <p
            style={{
              color: C.rose,
              fontSize: 11,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              fontWeight: 700,
              margin: '0 0 20px',
            }}
          >
            Statistiques clients
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { label: 'Total clients', value: clients.length, color: C.rose },
              { label: 'Avec email', value: clients.filter((client) => client.email).length, color: C.gris },
              {
                label: 'Avec téléphone',
                value: clients.filter((client) => client.tel).length,
                color: C.gris,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{ background: C.grisMid, padding: '14px 16px', border: `1px solid ${C.border}` }}
              >
                <p
                  style={{
                    color: C.gris,
                    fontSize: 10,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    margin: '0 0 4px',
                  }}
                >
                  {stat.label}
                </p>
                <p style={{ color: stat.color, fontWeight: 900, fontSize: 24, margin: 0 }}>{stat.value}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p
          style={{
            color: C.rose,
            fontSize: 11,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            fontWeight: 700,
            margin: 0,
          }}
        >
          Liste clients ({filteredClients.length})
        </p>
        <label htmlFor="client-search" className="sr-only">
          Rechercher un client
        </label>
        <input
          id="client-search"
          type="search"
          placeholder="Rechercher par code, nom, email ou identifiant..."
          value={clientSearch}
          onChange={(event) => setClientSearch(event.target.value)}
          style={{
            width: 'min(100%, 460px)',
            background: C.grisMid,
            border: `2px solid ${C.border}`,
            borderRadius: '8px',
            color: C.blanc,
            padding: '14px',
            fontSize: '1rem',
            fontFamily: '"Inter", sans-serif',
          }}
        />
      </div>

      <div style={{ border: `1px solid ${C.border}`, overflowX: 'auto' }}>
        <div style={{ minWidth: 700 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr 1fr',
              padding: '10px 18px',
              background: C.grisMid,
            }}
          >
            {['Nom', 'Téléphone', 'Code', 'Depuis'].map((heading) => (
              <span
                key={heading}
                style={{
                  fontSize: 10,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: C.gris,
                  fontWeight: 700,
                }}
              >
                {heading}
              </span>
            ))}
          </div>

          {filteredClients.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: C.gris, fontSize: 13 }}>
              Aucun client trouvé.
            </div>
          ) : (
            filteredClients.map((client, index) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.02 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 1fr 1fr 1fr',
                  padding: '12px 18px',
                  borderTop: `1px solid ${C.border}`,
                  alignItems: 'center',
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.background = C.grisDark
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.background = 'transparent'
                }}
              >
                <div>
                  <p style={{ fontWeight: 700, fontSize: 13, margin: '0 0 2px' }}>{client.nomPrenom}</p>
                  {client.email && <p style={{ color: C.gris, fontSize: 11, margin: 0 }}>{client.email}</p>}
                </div>
                <span style={{ color: C.blanc, fontWeight: 700, fontSize: 12 }}>
                  {client.tel || 'Non renseigné'}
                </span>
                <span style={{ color: C.gold, fontWeight: 700, fontSize: 12 }}>{client.code}</span>
                <span style={{ color: C.accent, fontSize: 11 }}>{formatDate(client.createdAt)}</span>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </motion.div>
  )
}

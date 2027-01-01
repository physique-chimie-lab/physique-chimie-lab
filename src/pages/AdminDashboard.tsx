import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function AdminDashboard() {
  const [email, setEmail] = useState('')
  const [licenses, setLicenses] = useState<any[]>([])
  const [message, setMessage] = useState('Chargement...')
  const [licenseName, setLicenseName] = useState('')
  const [ownerEmail, setOwnerEmail] = useState('')
  const [endDate, setEndDate] = useState('')
  const [saving, setSaving] = useState(false)

  async function loadLicenses() {
    const { data, error } = await supabase
      .from('licenses')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setMessage('Erreur : ' + error.message)
      return
    }

    setLicenses(data || [])
    setMessage('')
  }

  useEffect(() => {
    async function loadDashboard() {
      const { data: sessionData } = await supabase.auth.getSession()

      if (!sessionData.session) {
        window.location.href = '/admin/login'
        return
      }

      setEmail(sessionData.session.user.email || '')

      const { data: admin } = await supabase.rpc('is_app_admin')

      if (!admin) {
        await supabase.auth.signOut()
        window.location.href = '/admin/login'
        return
      }

      await loadLicenses()
    }

    loadDashboard()
  }, [])

  async function createLicense(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    const { error } = await supabase.from('licenses').insert({
      license_name: licenseName.trim(),
      owner_email: ownerEmail.trim().toLowerCase(),
      status: 'active',
      start_date: new Date().toISOString().slice(0, 10),
      end_date: endDate,
      max_users: 1,
    })

    if (error) {
      setMessage('Erreur : ' + error.message)
    } else {
      setMessage('Licence créée avec succès.')
      setLicenseName('')
      setOwnerEmail('')
      setEndDate('')
      await loadLicenses()
    }

    setSaving(false)
  }

  async function logout() {
    await supabase.auth.signOut()
    window.location.href = '/admin/login'
  }

  return (
    <main style={{ maxWidth: 1000, margin: '40px auto', padding: 24 }}>
      <h1>Tableau de bord</h1>
      <h2>Physique & Chimie Lab</h2>
      <p>Administrateur : {email}</p>
      <hr />

      <h2>Créer une licence</h2>
      <form onSubmit={createLicense} style={{ display: 'grid', gap: 12, maxWidth: 450 }}>
        <label>Nom de la licence</label>
        <input
          value={licenseName}
          onChange={e => setLicenseName(e.target.value)}
          placeholder="Licence annuelle"
          required
          style={{ padding: 10 }}
        />

        <label>Email du abonné</label>
        <input
          type="email"
          value={ownerEmail}
          onChange={e => setOwnerEmail(e.target.value)}
          placeholder="abonne@example.com"
          required
          style={{ padding: 10 }}
        />

        <label>Date d'expiration</label>
        <input
          type="date"
          value={endDate}
          onChange={e => setEndDate(e.target.value)}
          min={new Date().toISOString().slice(0, 10)}
          required
          style={{ padding: 10 }}
        />

        <button type="submit" disabled={saving}>
          {saving ? 'Création...' : 'Créer une licence'}
        </button>
      </form>

      <hr />
      <h2>Gestion des licences</h2>
      <p>Nombre de licences : {licenses.length}</p>
      {message && <p>{message}</p>}

      {licenses.map(license => (
        <div key={license.id} style={{ border: '1px solid #ccc', padding: 12, marginBottom: 10 }}>
          <strong>{license.license_name}</strong>
          <p>Email : {license.owner_email}</p>
          <p>Statut : {license.status}</p>
          <p>Expiration : {license.end_date}</p>
<div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
  <button
    onClick={async () => {
      const { error } = await supabase
        .from('licenses')
        .update({
          status: license.status === 'active' ? 'suspended' : 'active'
        })
        .eq('id', license.id)

      if (error) {
        setMessage('Erreur : ' + error.message)
      } else {
        await loadLicenses()
      }
    }}
  >
    {license.status === 'active' ? 'Suspendre' : 'Activer'}
  </button>

  <button
    onClick={async () => {
      if (!window.confirm('Supprimer cette licence ?')) return

      const { error } = await supabase
        .from('licenses')
        .delete()
        .eq('id', license.id)

      if (error) {
        setMessage('Erreur : ' + error.message)
      } else {
        await loadLicenses()
      }
    }}
  >
    Supprimer
  </button>
<button
  onClick={async () => {
    const name = window.prompt('Nom de la licence', license.license_name)
    if (name === null || !name.trim()) return

    const email = window.prompt('Email du abonné', license.owner_email)
    if (email === null || !email.trim()) return

    const date = window.prompt("Date d'expiration (YYYY-MM-DD)", license.end_date)
    if (date === null || !date.trim()) return

    const { error } = await supabase
      .from('licenses')
      .update({
        license_name: name.trim(),
        owner_email: email.trim().toLowerCase(),
        end_date: date
      })
      .eq('id', license.id)

    if (error) {
      setMessage('Erreur : ' + error.message)
    } else {
      setMessage('Licence modifiée avec succès.')
      await loadLicenses()
    }
  }}
>
  Modifier
</button>
</div>        </div>
      ))}

      <button onClick={logout}>Déconnexion</button>
    </main>
  )
}

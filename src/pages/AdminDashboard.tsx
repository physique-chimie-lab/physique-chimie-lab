import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function AdminDashboard() {
  const [email, setEmail] = useState('')
  const [licenses, setLicenses] = useState<any[]>([])
  const [message, setMessage] = useState('Chargement...')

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

    loadDashboard()
  }, [])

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
      <h2>Gestion des licences</h2>
      <p>Nombre de licences : {licenses.length}</p>
      {message && <p>{message}</p>}
      {licenses.map(license => (
        <div key={license.id} style={{ border: '1px solid #ccc', padding: 12, marginBottom: 10 }}>
          <strong>{license.license_name}</strong>
          <p>Email : {license.owner_email}</p>
          <p>Statut : {license.status}</p>
          <p>Expiration : {license.end_date}</p>
        </div>
      ))}
      <button onClick={logout}>Déconnexion</button>
    </main>
  )
}

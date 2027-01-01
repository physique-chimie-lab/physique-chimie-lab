import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function UserLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    })

    if (error) {
      setMessage('Erreur : ' + error.message)
      setLoading(false)
      return
    }

    const { data, error: licenseError } =
      await supabase.rpc('claim_my_license')

    if (licenseError || !data) {
      await supabase.auth.signOut()
      setMessage('Accès refusé : licence invalide ou inexistante.')
      setLoading(false)
      return
    }

    window.location.href = '/dashboard'
  }

  return (
    <main style={{ maxWidth: 420, margin: '60px auto', padding: 24 }}>
      <h1>Espace abonné</h1>
      <p>Physique &amp; Chimie Lab</p>

      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ display: 'block', width: '100%', marginBottom: 16, padding: 10 }}
        />

        <label>Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{ display: 'block', width: '100%', marginBottom: 16, padding: 10 }}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>

      {message && <p>{message}</p>}
    </main>
  )
}

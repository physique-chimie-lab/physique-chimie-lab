import { useState } from 'react'
import { supabase } from '../lib/supabase'

const courses = [
  { title: 'Le condensateur – Dipôle RC', file: 'Chapitre_1_Condensateur_RC_sans_noms (1).pdf' },
  { title: 'La bobine – Dipôle RL', file: 'Chapitre_2_Bobine_RL_sans_noms.pdf' },
  { title: 'Oscillations électriques libres', file: 'Chapitre_3_Oscillations_libres_sans_noms.pdf' },
  { title: 'Oscillations électriques forcées', file: 'Chapitre_4_Oscillations_forcees_sans_noms.pdf' },
]

export default function Courses() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState<string | null>(null)
  const [error, setError] = useState('')

  async function openCourse(file: string) {
    setLoading(file)
    setError('')
    setPdfUrl(null)

    const { data, error } = await supabase.storage
      .from('courses')
      .createSignedUrl(file, 3600)

    setLoading(null)

    if (error) {
      setError('Impossible d’ouvrir ce cours. Vérifiez le fichier dans Supabase.')
      return
    }

    setPdfUrl(data.signedUrl)
  }

  return (
    <main style={{ minHeight: '100vh', background: '#f1f5f9', padding: '30px 6%', fontFamily: 'Arial, sans-serif', color: '#10243e' }}>
      <button onClick={() => window.location.href = '/dashboard'}>
        ← Retour à mon espace
      </button>

      <h1 style={{ textAlign: 'center', marginTop: 35 }}>Bibliothèque des cours</h1>
      <p style={{ textAlign: 'center' }}>Physique et Chimie – Baccalauréat Sciences expérimentales</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginTop: 40 }}>
        {courses.map((course) => (
          <article key={course.file} style={{ background: 'white', padding: 25, borderRadius: 14, boxShadow: '0 4px 15px rgba(0,0,0,0.07)' }}>
            <h3>Physique</h3>
            <h2>{course.title}</h2>
            <button onClick={() => openCourse(course.file)} disabled={loading !== null}>
              {loading === course.file ? 'Chargement...' : 'Lire le cours'}
            </button>
          </article>
        ))}
      </div>

      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      {pdfUrl && (
        <section style={{ marginTop: 35 }}>
          <button onClick={() => setPdfUrl(null)}>Fermer le cours</button>
          <iframe
            src={pdfUrl}
            title="Cours PDF"
            style={{ width: '100%', height: '80vh', marginTop: 15, border: 'none', borderRadius: 10 }}
          />
        </section>
      )}
    </main>
  )
}

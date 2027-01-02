import { useState } from 'react'

const courses = [
  {
    category: 'Physique',
    title: 'Dipôle RC',
    chapters: ['Charge et décharge d’un condensateur'],
  },
  {
    category: 'Physique',
    title: 'Oscillations électriques',
    chapters: ['Oscillations libres', 'Étude énergétique'],
  },
  {
    category: 'Physique',
    title: 'Ondes mécaniques',
    chapters: ['Propagation des ondes', 'Propriétés des ondes'],
  },
  {
    category: 'Chimie',
    title: 'Acides et bases',
    chapters: ['Couples acide-base', 'Réactions acido-basiques'],
  },
  {
    category: 'Chimie',
    title: 'Cinétique chimique',
    chapters: ['Vitesse de réaction', 'Facteurs cinétiques'],
  },
]

export default function Courses() {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <main style={{
      minHeight: '100vh',
      background: '#f1f5f9',
      color: '#10243e',
      fontFamily: 'Arial, sans-serif',
      padding: '30px 6%',
    }}>
      <button onClick={() => window.location.href = '/dashboard'}>
        ← Retour à mon espace
      </button>

      <h1 style={{ textAlign: 'center', marginTop: 35 }}>
        Bibliothèque des cours
      </h1>

      <p style={{ textAlign: 'center' }}>
        Physique et Chimie – Baccalauréat Sciences expérimentales
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 20,
        marginTop: 40,
      }}>
        {courses.map((course) => (
          <article key={course.title} style={{
            background: 'white',
            padding: 25,
            borderRadius: 14,
            boxShadow: '0 4px 15px rgba(0,0,0,0.07)',
          }}>
            <h3>{course.category}</h3>
            <h2>{course.title}</h2>

            <button onClick={() => setSelected(
              selected === course.title ? null : course.title
            )}>
              {selected === course.title ? 'Fermer' : 'Voir les chapitres'}
            </button>

            {selected === course.title && (
              <ul>
                {course.chapters.map((chapter) => (
                  <li key={chapter}>{chapter}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </main>
  )
}

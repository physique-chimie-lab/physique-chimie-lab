import { supabase } from '../lib/supabase'

const sections = [
  {
    icon: '📚',
    title: 'Cours',
    description: 'Découvrez les cours de physique et de chimie.',
    status: 'Bientôt disponible',
  },
  {
    icon: '🧪',
    title: 'Expériences',
    description: 'Explorez les expériences scientifiques.',
    status: 'Bientôt disponible',
  },
  {
    icon: '⚡',
    title: 'Simulations',
    description: 'Manipulez et explorez les phénomènes physiques.',
    status: 'Disponible',
  },
  {
    icon: '✍️',
    title: 'Exercices',
    description: 'Entraînez-vous avec des exercices corrigés.',
    status: 'Bientôt disponible',
  },
  {
    icon: '🎬',
    title: 'Vidéos',
    description: 'Apprenez grâce aux vidéos pédagogiques.',
    status: 'Bientôt disponible',
  },
]

export default function SubscriberDashboard() {
  async function logout() {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: '#f1f5f9',
      fontFamily: 'Arial, sans-serif',
      color: '#10243e',
    }}>
      <header style={{
        background: '#102b50',
        color: 'white',
        padding: '25px 6%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '15px',
      }}>
        <h2>PHYSIQUE & CHIMIE LAB</h2>
        <button onClick={logout} style={{
          padding: '10px 20px',
          borderRadius: '8px',
          border: '1px solid white',
          background: 'transparent',
          color: 'white',
          cursor: 'pointer',
        }}>
          Déconnexion
        </button>
      </header>

      <section style={{
        textAlign: 'center',
        padding: '55px 20px 30px',
      }}>
        <h1>Bienvenue dans votre espace abonné</h1>
        <p>Explorez – Comprenez – Expérimentez – Réussissez</p>
        <p>Votre espace d'apprentissage en physique et chimie.</p>
      </section>

      <section style={{
        maxWidth: '1100px',
        margin: 'auto',
        padding: '20px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: '20px',
      }}>
        {sections.map((section) => (
          <article key={section.title} style={{
            background: 'white',
            padding: '25px',
            borderRadius: '14px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.07)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '38px' }}>{section.icon}</div>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
{section.title === 'Cours' ? (
  <button
    onClick={() => window.location.href = '/courses'}
    style={{
      background: '#0878c9',
      color: 'white',
      border: 'none',
      padding: '12px 20px',
      borderRadius: '8px',
      cursor: 'pointer',
    }}
  >
    Accéder aux cours
  </button>
) : section.title === 'Simulations' ? (            
              <button
                onClick={() => window.location.href = '/lab'}
                style={{
                  background: '#0878c9',
                  color: 'white',
                  border: 'none',
                  padding: '12px 20px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                }}
              >
                Accéder aux simulations
              </button>
            ) : (
              <p style={{ color: '#64748b', fontWeight: 'bold' }}>
                {section.status}
              </p>
            )}
          </article>
        ))}
      </section>

      <footer style={{
        textAlign: 'center',
        padding: '35px',
        color: '#64748b',
      }}>
        © 2027 Physique & Chimie Lab
      </footer>
    </main>
  )
}

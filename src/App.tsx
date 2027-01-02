import { supabase } from './lib/supabase'
import { useEffect, useState } from 'react'
import './App.css'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import UserLogin from './pages/UserLogin'
import SubscriberDashboard from './pages/SubscriberDashboard'
import Courses from './pages/Courses'
type Mode = 'charge' | 'discharge'

function App() {

  const [labAccess, setLabAccess] = useState<'checking' | 'allowed' | 'denied'>('checking')

  useEffect(() => {
if (!['/lab', '/dashboard', '/courses'].includes(window.location.pathname)) return
    let active = true

    async function verifyAccess() {
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        window.location.replace('/login')
        return
      }

      const { data, error } = await supabase.rpc('claim_my_license')

      if (error || !data) {
        await supabase.auth.signOut()
        window.location.replace('/login')
        return
      }

      if (active) setLabAccess('allowed')
    }

    void verifyAccess()

    return () => {
      active = false
    }
  }, [])
  const [mode, setMode] = useState<Mode>('charge')
  const [resistance, setResistance] = useState(10)
  const [capacitance, setCapacitance] = useState(100)
  const [voltage, setVoltage] = useState(12)
  const [timeFactor, setTimeFactor] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  // Constante de temps : R en kΩ et C en µF
  const tau = resistance * capacitance / 1000

  // Temps réel en secondes
  const time = tau * timeFactor

  const exponential = Math.exp(-timeFactor)

  // Tension aux bornes du condensateur
  const capacitorVoltage =
    mode === 'charge'
      ? voltage * (1 - exponential)
      : voltage * exponential

  // Intensité du courant en mA
  const current =
    (voltage / resistance) *
    exponential *
    (mode === 'charge' ? 1 : -1)

  // Énergie stockée en µJ
  const energy =
    0.5 * capacitance * capacitorVoltage ** 2

  const fraction =
    voltage > 0 ? capacitorVoltage / voltage : 0

  // Animation de la simulation
  useEffect(() => {
    if (!isPlaying) return

    const timer = window.setInterval(() => {
      setTimeFactor(previous =>
        Math.min(5, previous + 0.05)
      )
    }, 80)

    return () => window.clearInterval(timer)
  }, [isPlaying])

  useEffect(() => {
    if (timeFactor >= 5) {
      setIsPlaying(false)
    }
  }, [timeFactor])

  // Construction du graphique
  const graphPoints = Array.from(
    { length: 51 },
    (_, i) => {
      const x = i / 10

      const value =
        mode === 'charge'
          ? 1 - Math.exp(-x)
          : Math.exp(-x)

      const px = 55 + (x / 5) * 430
      const py = 170 - value * 140

      return `${px},${py}`
    }
  ).join(' ')

  const cursorX = 55 + (timeFactor / 5) * 430
  const cursorY = 170 - fraction * 140

  function changeMode(nextMode: Mode) {
    setMode(nextMode)
    setTimeFactor(0)
    setIsPlaying(false)
  }

  function resetSimulation() {
    setTimeFactor(0)
    setIsPlaying(false)
  }

  function playSimulation() {
    if (timeFactor >= 5) {
      setTimeFactor(0)
    }

    setIsPlaying(true)
  }

if (['/lab', '/dashboard', '/courses'].includes(window.location.pathname) && labAccess !== 'allowed') return <main>Vérification de votre licence...</main>
  if (window.location.pathname === '/admin/login') return <AdminLogin />  
  if (window.location.pathname === '/login') return <UserLogin />
  if (window.location.pathname === '/admin') return <AdminDashboard />
if (window.location.pathname === '/dashboard') return <SubscriberDashboard />
if (window.location.pathname === '/courses') return <Courses />

if (window.location.pathname === '/') {
  return (
    <main style={{ minHeight: '100vh', background: '#071a35', color: 'white', fontFamily: 'Arial', textAlign: 'center', padding: '80px 20px' }}>
      <div style={{ fontSize: '60px' }}>⚛</div>
      <h1>PHYSIQUE & CHIMIE LAB</h1>
      <h2>Explorer – Comprendre – Expérimenter – Réussir</h2>
      <p style={{ maxWidth: '750px', margin: '25px auto', lineHeight: 1.8 }}>
        Une plateforme pédagogique dédiée à l'apprentissage de la physique et de la chimie, à travers des cours, des expériences interactives et des simulations scientifiques.
      </p>
      <button onClick={() => window.location.href = '/login'}>
        ACCÉDER À MON ESPACE
      </button>
      <br /><br />
      <button onClick={() => window.location.href = '/admin/login'}>
        ESPACE ADMINISTRATION
      </button>
    </main>
  )
}return (
    <main className="lab-app" dir="ltr">

      <header className="lab-header">
        <div className="brand">
          <div className="brand-symbol">⚛</div>

          <div>
            <strong>Physique & Chimie Lab</strong>
            <span>Créé et développé par Lotfi Akermi</span>
          </div>
        </div>

        <span className="status">
          Laboratoire virtuel
        </span>
      </header>

      <section className="page-intro">
        <div className="intro-label">
          PHYSIQUE / ÉLECTRICITÉ
        </div>

        <h1>
          Charge et décharge d'un condensateur
        </h1>

        <p>
          Étudiez l'évolution de la tension électrique
          aux bornes d'un condensateur et l'influence
          de la résistance et de la capacité.
        </p>
      </section>

      <section className="simulation-card">

        <div className="simulation-heading">
          <div>
            <span className="small-label">
              CIRCUIT RC
            </span>

            <h2>Expérience électrique</h2>
          </div>

          <div className="mode-selector">
            <button
              className={mode === 'charge' ? 'selected' : ''}
              onClick={() => changeMode('charge')}
            >
              Charge
            </button>

            <button
              className={mode === 'discharge' ? 'selected' : ''}
              onClick={() => changeMode('discharge')}
            >
              Décharge
            </button>
          </div>
        </div>

        <div className="experiment-layout">

          <div className="controls-panel">
            <h3>Paramètres de l'expérience</h3>

            <div className="control-item">
              <div className="control-title">
                <label>Résistance R</label>
                <strong>{resistance} kΩ</strong>
              </div>

              <input
                type="range"
                min="1"
                max="100"
                step="1"
                value={resistance}
                onChange={e => {
                  setResistance(Number(e.target.value))
                  resetSimulation()
                }}
              />

              <div className="range-labels">
                <span>1 kΩ</span>
                <span>100 kΩ</span>
              </div>
            </div>

            <div className="control-item">
              <div className="control-title">
                <label>Capacité C</label>
                <strong>{capacitance} µF</strong>
              </div>

              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                value={capacitance}
                onChange={e => {
                  setCapacitance(Number(e.target.value))
                  resetSimulation()
                }}
              />

              <div className="range-labels">
                <span>10 µF</span>
                <span>1000 µF</span>
              </div>
            </div>

            <div className="control-item">
              <div className="control-title">
                <label>Tension du générateur E</label>
                <strong>{voltage} V</strong>
              </div>

              <input
                type="range"
                min="1"
                max="24"
                step="1"
                value={voltage}
                onChange={e => {
                  setVoltage(Number(e.target.value))
                  resetSimulation()
                }}
              />

              <div className="range-labels">
                <span>1 V</span>
                <span>24 V</span>
              </div>
            </div>

            <div className="control-item">
              <div className="control-title">
                <label>Temps écoulé</label>
                <strong>{time.toFixed(3)} s</strong>
              </div>

              <input
                type="range"
                min="0"
                max="5"
                step="0.05"
                value={timeFactor}
                onChange={e => {
                  setTimeFactor(Number(e.target.value))
                  setIsPlaying(false)
                }}
              />

              <div className="range-labels">
                <span>0 s</span>
                <span>{(5 * tau).toFixed(2)} s</span>
              </div>
            </div>

            <div className="simulation-buttons">
              <button
                className="play-button"
                onClick={playSimulation}
                disabled={isPlaying}
              >
                {timeFactor >= 5
                  ? 'Recommencer'
                  : '▶ Lancer la simulation'}
              </button>

              <button
                className="reset-button"
                onClick={resetSimulation}
              >
                ↺ Réinitialiser
              </button>

              {isPlaying && (
                <button
                  className="reset-button"
                  onClick={() => setIsPlaying(false)}
                >
                  Pause
                </button>
              )}
            </div>
          </div>

          <div className="results-panel">
            <h3>Résultats de l'expérience</h3>

            <div className="result-grid">

              <div className="result-box">
                <span>Tension du condensateur Uc</span>
                <strong>
                  {capacitorVoltage.toFixed(3)} V
                </strong>
              </div>

              <div className="result-box">
                <span>Intensité du courant I</span>
                <strong>
                  {current.toFixed(3)} mA
                </strong>
              </div>

              <div className="result-box">
                <span>Constante de temps τ</span>
                <strong>
                  {tau.toFixed(3)} s
                </strong>
              </div>

              <div className="result-box">
                <span>Énergie stockée W</span>
                <strong>
                  {energy.toFixed(2)} µJ
                </strong>
              </div>

            </div>

            <div className="graph-container">

              <div className="graph-heading">
                <strong>
                  Évolution de la tension Uc
                </strong>

                <span>
                  {mode === 'charge' ? 'Charge' : 'Décharge'}
                </span>
              </div>

              <svg
                viewBox="0 0 520 220"
                className="graph"
                role="img"
                aria-label="Courbe de la tension du condensateur en fonction du temps"
              >

                {[0, 1, 2, 3, 4].map(i => (
                  <line
                    key={`h${i}`}
                    x1="55"
                    x2="485"
                    y1={170 - i * 35}
                    y2={170 - i * 35}
                    stroke="#e8edf3"
                    strokeDasharray="4 4"
                  />
                ))}

                {[0, 1, 2, 3, 4, 5].map(i => (
                  <g key={`v${i}`}>
                    <line
                      x1={55 + i * 86}
                      x2={55 + i * 86}
                      y1="30"
                      y2="170"
                      stroke="#edf1f6"
                    />

                    <text
                      x={55 + i * 86}
                      y="190"
                      textAnchor="middle"
                      fontSize="10"
                      fill="#8797aa"
                    >
                      {i}
                    </text>
                  </g>
                ))}

                <line
                  x1="55"
                  y1="30"
                  x2="55"
                  y2="170"
                  stroke="#8293a8"
                />

                <line
                  x1="55"
                  y1="170"
                  x2="490"
                  y2="170"
                  stroke="#8293a8"
                />

                <polyline
                  points={graphPoints}
                  fill="none"
                  stroke={mode === 'charge' ? '#1684d7' : '#18a477'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <line
                  x1={cursorX}
                  y1="30"
                  x2={cursorX}
                  y2="170"
                  stroke="#f0a13a"
                  strokeDasharray="5 4"
                />

                <circle
                  cx={cursorX}
                  cy={cursorY}
                  r="6"
                  fill="#f0a13a"
                  stroke="white"
                  strokeWidth="2"
                />

                <text
                  x="16"
                  y="32"
                  fontSize="11"
                  fill="#64768a"
                >
                  100 %
                </text>

                <text
                  x="25"
                  y="174"
                  fontSize="11"
                  fill="#64768a"
                >
                  0 %
                </text>

                <text
                  x="490"
                  y="207"
                  fontSize="11"
                  fill="#64768a"
                >
                  t / τ
                </text>

              </svg>

              <div className="graph-note">
                Axe horizontal : temps rapporté à la constante
                de temps τ. Axe vertical : tension relative
                à la tension du générateur.
              </div>
            </div>

            <div className="formula-box">
              <strong>Relation mathématique</strong>

              <p>
                {mode === 'charge'
                  ? 'Uc(t) = E × (1 − e^(−t/τ))'
                  : 'Uc(t) = E × e^(−t/τ)'}
              </p>

              <span>
                Constante de temps : τ = R × C
              </span>
            </div>

          </div>
        </div>
      </section>

      <footer className="lab-footer">
        Physique & Chimie Lab · Conçu et développé par Lotfi Akermi
      </footer>

    </main>
  )
}

export default App

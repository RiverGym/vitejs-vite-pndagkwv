import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';

const muscles = [
  { id: 'pierna', label: 'Pierna' },
  { id: 'pecho', label: 'Pecho' },
  { id: 'espalda', label: 'Espalda' },
  { id: 'bicep', label: 'Bíceps' },
  { id: 'tricep', label: 'Tríceps' },
  { id: 'hombro', label: 'Hombro' },
];
const tabVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 40 : -40,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -40 : 40,
    opacity: 0,
  }),
};
const routines = [
  {
    id: '5-dias',
    title: 'Entrenamiento de 5 días',
    days: '5 días',
    image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e',
  },
  {
    id: 'pierna',
    title: 'Entrenamiento enfocado a pierna',
    days: '5 días',
    image: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1',
  },
  {
    id: 'ppl',
    title: 'PPL',
    days: '6 días',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61',
  },
  {
    id: 'upper-lower',
    title: 'Inferior - Superior',
    days: '4 días',
    image:
      'https://static.vecteezy.com/system/resources/thumbnails/037/228/850/small/ai-generated-exercise-machines-in-a-gym-free-photo.jpg',
  },
];

export default function Home() {
  
  const navigate = useNavigate();
  const [tab, setTab] = useState<'ejercicios' | 'rutinas'>('ejercicios');

  return (
    <motion.div
      style={styles.app}
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* HEADER */}
      <header style={styles.header}>
        <h1 style={styles.logo}>
          <span style={{ color: '#ffffff' }}>River</span>{' '}
          <span style={{ color: '#ef4444' }}>Gym</span>
        </h1>
      </header>

      {/* CONTENT */}
      <main style={styles.content}>
        {tab === 'ejercicios' ? (
          <>
            <h2 style={styles.title}>¿Qué quieres entrenar hoy?</h2>

            <div style={styles.grid}>
              {muscles.map((muscle) => (
                <button
                  key={muscle.id}
                  style={styles.card}
                  onClick={() => navigate(`/muscle/${muscle.id}`)}
                >
                  {muscle.label}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 style={styles.title}>Plan entrenamiento</h2>

            <div style={styles.routineGrid}>
              {routines.map((routine) => (
                <div
                  key={routine.id}
                  style={styles.routineCard}
                  onClick={() => navigate(`/routine/${routine.id}`)}
                >
                  <img
                    src={routine.image}
                    alt={routine.title}
                    style={styles.routineImage}
                  />
                  <div style={styles.routineOverlay}>
                    <h3 style={styles.routineTitle}>{routine.title}</h3>
                    <span style={styles.routineDays}>{routine.days}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      {/* TAB BAR */}
      <nav style={styles.tabBar}>
        <button
          style={{
            ...styles.tabItem,
            color: tab === 'ejercicios' ? '#6366f1' : '#94a3b8',
          }}
          onClick={() => setTab('ejercicios')}
        >
          🏋️
          <span>Ejercicios</span>
        </button>

        <button
          style={{
            ...styles.tabItem,
            color: tab === 'rutinas' ? '#6366f1' : '#94a3b8',
          }}
          onClick={() => setTab('rutinas')}
        >
          📋
          <span>Rutinas</span>
        </button>
      </nav>
    </motion.div>
  );
}
const styles: Record<string, React.CSSProperties> = {
  app: {
    minHeight: '100vh',
    background: '#020617',
    color: 'white',
    fontFamily: 'system-ui, -apple-system',
    display: 'flex',
    flexDirection: 'column',
    overflowX: 'hidden',
  },
  header: {
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottom: '1px solid #1e293b',
    flexShrink: 0,
  },
  logo: {
    fontSize: '26px',
    fontWeight: 800,
  },
  content: {
    flex: 1,
    padding: '24px 20px 90px',
    maxWidth: '420px',
    margin: '0 auto',
    width: '100%',
  },
  title: {
    fontSize: '22px',
    marginBottom: '28px',
    textAlign: 'center',
    fontWeight: 600,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
  },
  card: {
    height: '110px',
    borderRadius: '18px',
    border: '1px solid #1e293b',
    background: '#020617',
    color: 'white',
    fontSize: '18px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  placeholder: {
    textAlign: 'center',
    marginTop: '60px',
    color: '#94a3b8',
  },
  tabBar: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: '72px',
    background: '#020617',
    borderTop: '1px solid #1e293b',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: {
    background: 'transparent',
    border: 'none',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    fontSize: '12px',
    cursor: 'pointer',
    gap: '4px',
  },
  routineGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
  },

  routineCard: {
    position: 'relative',
    height: '170px',
    borderRadius: '16px',
    overflow: 'hidden',
    cursor: 'pointer',
  },

  routineImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },

  routineOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.85))',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    padding: '12px',
  },

  routineTitle: {
    fontSize: '14px',
    fontWeight: 700,
    marginBottom: '4px',
  },

  routineDays: {
    fontSize: '12px',
    color: '#cbd5f5',
  },
};

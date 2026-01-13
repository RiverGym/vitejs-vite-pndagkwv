import { useParams, useNavigate } from 'react-router-dom';
import { exercisesByMuscle } from '../data/exercises';
import { motion } from 'framer-motion';

export default function MusclePage() {
  const { muscle } = useParams<{ muscle: string }>();
  const navigate = useNavigate();

  // Normalizar el músculo (minúsculas, sin acentos)
  const muscleKey =
    muscle
      ?.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim() ?? '';

  const exercises = exercisesByMuscle[muscleKey] || [];

  return (
    <motion.div
      style={styles.app}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {/* HEADER */}
      <header style={styles.header}>
        <button style={styles.back} onClick={() => navigate('/')}>
          ←
        </button>
        <h1 style={styles.logo}>
          <span style={{ color: '#fff' }}>River</span>{' '}
          <span style={{ color: '#ef4444' }}>Gym</span>
        </h1>
      </header>

      <main style={styles.content}>
        <h2 style={styles.title}>{muscle?.toUpperCase()}</h2>

        {exercises.length === 0 ? (
          <p style={styles.empty}>No hay ejercicios para este músculo.</p>
        ) : (
          <div style={styles.grid}>
            {exercises.map((exercise) => (
              <div
                key={exercise.id}
                style={styles.card}
                onClick={() => navigate(`/exercise/${exercise.id}`)}
              >
                {/* IMAGEN */}
                <img
                  src={exercise.image}
                  alt={exercise.name}
                  style={styles.image}
                />

                {/* INFO */}
                <div style={styles.cardBody}>
                  <span style={styles.muscle}>{exercise.muscle}</span>
                  <h3 style={styles.name}>{exercise.name}</h3>
                  <p style={styles.description}>{exercise.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </motion.div>
  );
}

/* =======================
   ESTILOS
======================= */

const styles: Record<string, React.CSSProperties> = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #020617, #020617)',
    color: 'white',
    fontFamily: 'system-ui',
    overflowX: 'hidden', // 🔥 evita scroll lateral en animaciones
  },
  header: {
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderBottom: '1px solid #1e293b',
  },
  back: {
    position: 'absolute',
    left: '16px',
    background: 'transparent',
    border: 'none',
    color: '#60a5fa',
    fontSize: '22px',
    cursor: 'pointer',
  },
  logo: {
    fontSize: '22px',
    fontWeight: 800,
  },
  content: {
    padding: '20px',
    maxWidth: '420px',
    margin: '0 auto',
  },
  title: {
    fontSize: '22px',
    marginBottom: '16px',
  },
  empty: {
    textAlign: 'center',
    color: '#94a3b8',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '14px',
  },
  card: {
    background: '#020617',
    border: '1px solid #1e293b',
    borderRadius: '16px',
    overflow: 'hidden',
    cursor: 'pointer',
  },
  image: {
    width: '100%',
    height: '120px',
    objectFit: 'contain',
    background: '#ffffff',
    padding: '8px',
  },
  cardBody: {
    padding: '10px',
  },
  muscle: {
    fontSize: '12px',
    color: '#60a5fa',
    fontWeight: 600,
  },
  name: {
    fontSize: '16px',
    margin: '4px 0',
  },
  description: {
    fontSize: '13px',
    color: '#cbd5f5',
  },
};

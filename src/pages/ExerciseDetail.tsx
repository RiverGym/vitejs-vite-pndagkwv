import { useParams, useNavigate } from 'react-router-dom';
import { exercisesByMuscle } from '../data/exercises';
import { motion } from 'framer-motion';

export default function ExerciseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const exercise = Object.values(exercisesByMuscle)
    .flat()
    .find(
      (ex) =>
        ex.id === id ||
        ex.id.toLowerCase() === id?.toLowerCase() ||
        ex.name.toLowerCase().replace(/\s+/g, '-') === id
    );
  if (!exercise) {
    return (
      <motion.div
        style={{ color: 'white', padding: '20px' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <button onClick={() => navigate(-1)}>← Volver</button>
        <p>Ejercicio no encontrado</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      style={styles.app}
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 60 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* HEADER */}
      <header style={styles.header}>
        <button style={styles.back} onClick={() => navigate(-1)}>
          ←
        </button>
        <h1 style={styles.logo}>
          <span style={{ color: '#fff' }}>River</span>{' '}
          <span style={{ color: '#ef4444' }}>Gym</span>
        </h1>
      </header>

      {/* HERO IMAGE */}
      <div style={styles.imageWrapper}>
        <img src={exercise.image} alt={exercise.name} style={styles.image} />
      </div>

      <main style={styles.content}>
        {/* TITLE */}
        <h2 style={styles.name}>{exercise.name}</h2>

        {/* INFO CARD */}
        <div style={styles.infoCard}>
          <Info label="Músculo" value={exercise.muscle} />
          <Info label="Equipamiento" value={exercise.equipment} />
          <Info label="Series" value={exercise.series} />
          <Info label="Repeticiones" value={exercise.reps} />
        </div>

        {/* TIPS */}
        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>💡 Tips</h3>
          <p style={styles.text}>{exercise.tips}</p>
        </section>

        {/* ERRORES */}
        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>⚠️ Errores comunes</h3>
          <p style={styles.text}>{exercise.commonErrors}</p>
        </section>
      </main>
    </motion.div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div style={styles.row}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>{value}</span>
    </div>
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
    overflowX: 'hidden',
  },
  header: {
    height: '64px',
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
    fontSize: '20px',
    fontWeight: 800,
  },

  /* IMAGE */
  imageWrapper: {
    background: '#ffffff',
    padding: '16px',
  },
  image: {
    width: '100%',
    height: '240px',
    objectFit: 'contain',
  },

  content: {
    padding: '20px',
    maxWidth: '420px',
    margin: '0 auto',
  },
  name: {
    fontSize: '24px',
    fontWeight: 700,
    marginBottom: '16px',
  },

  infoCard: {
    background: '#020617',
    border: '1px solid #1e293b',
    borderRadius: '16px',
    padding: '16px',
    marginBottom: '24px',
    display: 'grid',
    rowGap: '12px',
  },

  section: {
    marginBottom: '24px',
  },
  sectionTitle: {
    fontSize: '18px',
    marginBottom: '8px',
  },
  text: {
    color: '#cbd5f5',
    lineHeight: 1.6,
    fontSize: '15px',
  },

  row: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '14px',
  },
  label: {
    color: '#94a3b8',
  },
  value: {
    fontWeight: 600,
  },
};

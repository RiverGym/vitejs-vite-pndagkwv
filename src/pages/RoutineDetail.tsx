import { useParams, useNavigate } from 'react-router-dom';
import { routines } from '../data/routines';
import { motion } from 'framer-motion';

export default function RoutineDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const routine = routines.find((r) => r.id === id);

  if (!routine) {
    return <div style={{ color: 'white' }}>Rutina no encontrada</div>;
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
      </header>

      {/* HERO */}
      <div style={styles.hero}>
        <img src={routine.image} alt={routine.title} style={styles.heroImage} />
        <div style={styles.heroOverlay}>
          <h1 style={styles.title}>{routine.title}</h1>
          <span style={styles.subtitle}>{routine.days} días</span>
        </div>
      </div>

      {/* CONTENT */}
      <main style={styles.content}>
        {routine.plan.map((day) => (
          <section key={day.day} style={styles.daySection}>
            <div style={styles.dayHeader}>
              <h2 style={styles.dayTitle}>{day.day}</h2>
              <span style={styles.dayBadge}>{day.focus}</span>
            </div>
            {day.exercises.map((ex, i) => (
              <div
                key={i}
                style={styles.exerciseRow}
                onClick={() => navigate(`/exercise/${ex.exerciseId}`)}
              >
                <div>
                  <strong>{ex.name}</strong>
                  <div style={styles.sets}>{ex.sets}</div>
                </div>
              </div>
            ))}
          </section>
        ))}
      </main>
    </motion.div>
  );
}
const styles: Record<string, React.CSSProperties> = {
  app: {
    minHeight: '100vh',
    background: '#020617',
    color: 'white',
    fontFamily: 'system-ui',
    overflowX: 'hidden',
  },
  header: {
    height: '56px',
    display: 'flex',
    alignItems: 'center',
    paddingLeft: '16px',
  },
  back: {
    background: 'transparent',
    border: 'none',
    color: '#60a5fa',
    fontSize: '22px',
    cursor: 'pointer',
  },
  hero: {
    position: 'relative',
    height: '200px',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.9))',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    padding: '16px',
  },
  title: {
    fontSize: '22px',
    fontWeight: 700,
  },
  subtitle: {
    fontSize: '14px',
    color: '#cbd5f5',
  },
  content: {
    padding: '16px',
    maxWidth: '420px',
    margin: '0 auto',
  },
  daySection: {
    marginBottom: '24px',
  },
  dayHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '12px',
    paddingBottom: '6px',
    borderBottom: '1px solid #1e293b',
  },
  addBtn: {
    background: '#6366f1',
    border: 'none',
    color: 'white',
    borderRadius: '999px',
    padding: '6px 14px',
    cursor: 'pointer',
  },
  exerciseRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid #1e293b',
    cursor: 'pointer',
  },
  sets: {
    fontSize: '13px',
    color: '#94a3b8',
  },
  dots: {
    fontSize: '22px',
    color: '#94a3b8',
  },
  dayTitle: {
    fontSize: '20px',
    fontWeight: 700,
    marginBottom: '4px',
    color: '#ffffff',
    letterSpacing: '0.3px',
  },
  dayBadge: {
    background: 'rgba(99, 102, 241, 0.15)',
    color: '#6366f1',
    fontSize: '12px',
    fontWeight: 600,
    padding: '4px 10px',
    borderRadius: '999px',
  },
};

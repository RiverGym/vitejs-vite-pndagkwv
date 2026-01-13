import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Home from './pages/Home';
import MusclePage from './pages/MusclePage';
import ExerciseDetail from './pages/ExerciseDetail';
import RoutineDetail from './pages/RoutineDetail';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/routine/:id" element={<RoutineDetail />} />
        <Route path="/muscle/:muscle" element={<MusclePage />} />
        <Route path="/exercise/:id" element={<ExerciseDetail />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

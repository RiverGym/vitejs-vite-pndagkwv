export const routines = [
  {
    id: '5-dias',
    title: 'Entrenamiento de 5 días',
    days: 5,
    image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e',
    plan: [
      {
        day: 'Día 1',
        focus: 'Glúteo / Femoral',
        exercises: [
          { exerciseId: 'hip-thrust', name: 'Hip thrust', sets: '4x10' },
          {
            exerciseId: 'peso-muerto-rumano',
            name: 'Peso muerto rumano',
            sets: '4x8',
          },
          {
            exerciseId: 'curl-femoral-acostado',
            name: 'Curl femoral acostado',
            sets: '3x12',
          },
          {
            exerciseId: 'curl-femoral-sentado',
            name: 'Curl femoral sentado',
            sets: '3x12',
          },
          {
            exerciseId: 'sentadilla-búlgara',
            name: 'Sentadilla búlgara',
            sets: '3x10',
          },
          {
            exerciseId: 'elevación-de-talones-de-pie',
            name: 'Elevación de talones de pie',
            sets: '4x15',
          },
        ],
      },
      {
        day: 'Día 2',
        focus: 'Espalda / Bíceps',
        exercises: [
          { exerciseId: 'jalón-al-pecho', name: 'Jalón al pecho', sets: '4x8' },
          {
            exerciseId: 'remo-con-barra',
            name: 'Remo con barra',
            sets: '3x10',
          },
          {
            exerciseId: 'remo-con-mancuerna',
            name: 'Remo con mancuerna',
            sets: '3x12',
          },
          { exerciseId: 'dominadas', name: 'Dominadas', sets: '4x8' },
          {
            exerciseId: 'curl-con-barra',
            name: 'Curl con barra',
            sets: '3x10',
          },
          {
            exerciseId: 'curl-con-mancuerna',
            name: 'Curl con mancuernas',
            sets: '3x12',
          },
          { exerciseId: 'curl-martillo', name: 'Curl martillo', sets: '3x12' },
        ],
      },
      {
        day: 'Día 3',
        focus: 'Pecho / Tríceps',
        exercises: [
          { exerciseId: 'press-de-banca', name: 'Press de banca', sets: '4x8' },
          {
            exerciseId: 'press-inclinado-con-mancuernas',
            name: 'Press inclinado con mancuernas',
            sets: '3x10',
          },
          { exerciseId: 'fondos', name: 'Fondos', sets: '3 al fallo' },
          { exerciseId: 'press-cerrado', name: 'Press cerrado', sets: '3x8' },
          { exerciseId: 'press-frances', name: 'Press francés', sets: '3x10' },
          {
            exerciseId: 'extensión-en-polea-alta',
            name: 'Extensión en polea alta',
            sets: '3x12',
          },
        ],
      },
      {
        day: 'Día 4',
        focus: 'Hombro',
        exercises: [
          {
            exerciseId: 'press-militar-con-mancuerna',
            name: 'Press militar con mancuerna',
            sets: '4x8',
          },
          { exerciseId: 'arnold-press', name: 'Arnold press', sets: '3x10' },
          {
            exerciseId: 'elevaciones-laterales',
            name: 'Elevaciones laterales',
            sets: '4x12',
          },
          {
            exerciseId: 'elevaciones-frontales',
            name: 'Elevaciones frontales',
            sets: '3x12',
          },
          { exerciseId: 'pájaros', name: 'Pájaros', sets: '3x12' },
          { exerciseId: 'face-pull', name: 'Face pull', sets: '3x15' },
        ],
      },
      {
        day: 'Día 5',
        focus: 'Cuádriceps / Pantorrilla',
        exercises: [
          {
            exerciseId: 'sentadilla',
            name: 'Sentadilla',
            sets: '4x8',
          },
          { exerciseId: 'prensa', name: 'Prensa', sets: '4x10' },
          {
            exerciseId: 'extensión-de-pierna',
            name: 'Extensión de piernas',
            sets: '3x10',
          },
          {
            exerciseId: 'good-morning',
            name: 'Good Morning',
            sets: '3x10',
          },
          {
            exerciseId: 'elevación-de-talones-sentado',
            name: 'Elevaciones de talones sentado',
            sets: '3x15',
          },
          {
            exerciseId: 'elevación-de-talones-de-pie',
            name: 'Elevación de talones de pie',
            sets: '4x15',
          },
        ],
      },
    ],
  },

  {
    id: 'ppl',
    title: 'PPL (Push Pull Legs)',
    days: 6,
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61',
    plan: [
      {
        day: 'Día 1',
        focus: 'Empuje',
        exercises: [
          { exerciseId: 'press-de-banca', name: 'Press de banca', sets: '4x8' },
          {
            exerciseId: 'press-inclinado-con-mancuernas',
            name: 'Press inclinado con mancuernas',
            sets: '3x10',
          },
          {
            exerciseId: 'press-militar-con-mancuerna',
            name: 'Press militar con mancuerna',
            sets: '3x10',
          },
          {
            exerciseId: 'elevaciones-laterales',
            name: 'Elevaciones laterales',
            sets: '3x12',
          },
          { exerciseId: 'press-cerrado', name: 'Press cerrado', sets: '3x8' },
          {
            exerciseId: 'extensión-en-polea-alta',
            name: 'Extensión en polea alta',
            sets: '3x12',
          },
        ],
      },
      {
        day: 'Día 2',
        focus: 'Jalón',
        exercises: [
          {
            exerciseId: 'jalón-al-pecho',
            name: 'Jalón al pecho',
            sets: '4x10',
          },
          { exerciseId: 'remo-con-barra', name: 'Remo con barra', sets: '4x8' },
          {
            exerciseId: 'remo-con-mancuerna',
            name: 'Remo con mancuerna',
            sets: '3x10',
          },
          { exerciseId: 'face-pull', name: 'Face pull', sets: '3x15' },
          {
            exerciseId: 'curl-con-barra',
            name: 'Curl con barra',
            sets: '3x10',
          },
          { exerciseId: 'curl-martillo', name: 'Curl martillo', sets: '3x12' },
        ],
      },
      {
        day: 'Día 3',
        focus: 'Pierna',
        exercises: [
          {
            exerciseId: 'sentadilla',
            name: 'Sentadilla',
            sets: '4x8',
          },
          { exerciseId: 'prensa', name: 'Prensa', sets: '3x10' },
          {
            exerciseId: 'perso-muerto-rumano',
            name: 'Peso muerto rumano',
            sets: '3x10',
          },
          {
            exerciseId: 'curl-femoral-acostado',
            name: 'Curl femoral acostado',
            sets: '3x12',
          },
          {
            exerciseId: 'elevación-de-talones',
            name: 'Elevación de talones',
            sets: '4x15',
          },
        ],
      },
      {
        day: 'Día 4',
        focus: 'Empuje',
        exercises: [
          {
            exerciseId: 'press-inclinado-con-mancuerna',
            name: 'Press inclinado con mancuerna',
            sets: '4x8',
          },
          {
            exerciseId: 'press-en-maquina',
            name: 'Press en máquina',
            sets: '3x10',
          },
          {
            exerciseId: 'press-arnold',
            name: 'Press arnold',
            sets: '3x10',
          },
          {
            exerciseId: 'elevaciones-laterales-en-polea',
            name: 'Elevaciones laterales en polea',
            sets: '3x12',
          },
          { exerciseId: 'press-francés', name: 'Press francés', sets: '3x10' },
          {
            exerciseId: 'Fondos-sobre-banco-horizontal',
            name: 'Fondos sobre banco horizontal',
            sets: '3 al fallo',
          },
        ],
      },
      {
        day: 'Día 5',
        focus: 'Jalon',
        exercises: [
          { exerciseId: 'dominadas', name: 'Dominadas', sets: '4 al fallo' },
          {
            exerciseId: 'remo-en-polea-baja',
            name: 'Remo en polea baja',
            sets: '3x10',
          },
          {
            exerciseId: 'jalón-con-agarre-estrecho',
            name: 'Jalón con agarre estrecho',
            sets: '3x12',
          },
          { exerciseId: 'pullover', name: 'Pullover', sets: '3x12' },
          {
            exerciseId: 'curl-predicador',
            name: 'Curl predicador',
            sets: '3x10',
          },
          {
            exerciseId: 'curl-con-cuerda',
            name: 'Curl con cuerda',
            sets: '3x10',
          },
        ],
      },
      {
        day: 'Día 6',
        focus: 'Pierna',
        exercises: [
          {
            exerciseId: 'peso-muerto-rumano',
            name: 'Peso muerto rumano',
            sets: '4x8',
          },
          { exerciseId: 'hip-thrust', name: 'Hip thrust', sets: '4x10' },
          {
            exerciseId: 'sentadilla-búlgara',
            name: 'Sentadilla búlgara',
            sets: '3x10',
          },
          {
            exerciseId: 'extensión-de-piernas',
            name: 'Extensión de piernas',
            sets: '3x12',
          },
          {
            exerciseId: 'elevación-de-talones-sentado',
            name: 'Elevación de talones sentado',
            sets: '4x15',
          },
        ],
      },
    ],
  },
  {
    id: 'upper-lower',
    title: 'Inferior - Superior',
    days: 4,
    image:
      'https://static.vecteezy.com/system/resources/thumbnails/037/228/850/small/ai-generated-exercise-machines-in-a-gym-free-photo.jpg',
    plan: [
      {
        day: 'Día 1',
        focus: 'Inferior',
        exercises: [
          { exerciseId: 'sentadilla', name: 'Sentadilla', sets: '4x8' },
          { exerciseId: 'prensa', name: 'Prensa', sets: '3x10' },
          {
            exerciseId: 'peso-muerto-rumano',
            name: 'Peso muerto rumano',
            sets: '3x8',
          },
          {
            exerciseId: 'curl-femoral-acostado',
            name: 'Curl femoral acostado',
            sets: '3x12',
          },
          {
            exerciseId: 'elevación-de-talones-de-pie',
            name: 'Elevación de talones de pie',
            sets: '4x15',
          },
        ],
      },
      {
        day: 'Día 2',
        focus: 'Superior',
        exercises: [
          { exerciseId: 'press-de-banca', name: 'Press de banca', sets: '4x8' },
          {
            exerciseId: 'jalón-al-pecho',
            name: 'Jalón al pecho',
            sets: '4x10',
          },
          {
            exerciseId: 'press-militar-con-mancuerna',
            name: 'Press militar con mancuerna',
            sets: '3x10',
          },
          {
            exerciseId: 'remo-con-barra',
            name: 'Remo con barra',
            sets: '3x10',
          },
          {
            exerciseId: 'curl-con-barra',
            name: 'Curl con barra',
            sets: '3x10',
          },
          {
            exerciseId: 'extensión-en-polea-alta',
            name: 'Extensión en polea alta',
            sets: '3x12',
          },
        ],
      },
      {
        day: 'Día 3',
        focus: 'Inferior',
        exercises: [
          {
            exerciseId: 'sentadilla-búlgara',
            name: 'Sentadilla búlgara',
            sets: '3x10',
          },
          { exerciseId: 'hip-thrust', name: 'Hip Thrust', sets: '3x12' },
          {
            exerciseId: 'peso-muerto-rumano',
            name: 'Peso muerto rumano',
            sets: '4x10',
          },
          {
            exerciseId: 'extensión-de-piernas',
            name: 'Extensión de piernas',
            sets: '3x12',
          },
          {
            exerciseId: 'elevación-de-talones-sentado',
            name: 'Elevación de talones sentado',
            sets: '4x15',
          },
        ],
      },
      {
        day: 'Día 4',
        focus: 'Superior',
        exercises: [
          {
            exerciseId: 'press-inclinado-con-mancuerna',
            name: 'Press inclinado con mancuerna',
            sets: '4x8',
          },
          {
            exerciseId: 'remo-en-polea-baja',
            name: 'Remo en polea baja',
            sets: '3x10',
          },
          {
            exerciseId: 'dominadas',
            name: 'Dominadas',
            sets: '3 al fallo',
          },
          { exerciseId: 'arnold-press', name: 'Arnold press', sets: '3x10' },
          { exerciseId: 'curl-martillo', name: 'Curl martillo', sets: '3x12' },
          { exerciseId: 'press-francés', name: 'Press francés', sets: '3x10' },
        ],
      },
    ],
  },
  {
    id: 'pierna',
    title: 'Entrenamiento enfocado a pierna',
    days: 5,
    image: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1',
    plan: [
      {
        day: 'Día 1',
        focus: 'Cuadricep / Pantorrilla',
        exercises: [
          { exerciseId: 'sentadilla', name: 'Sentadilla', sets: '4x8' },
          { exerciseId: 'prensa', name: 'Prensa', sets: '4x10' },
          {
            exerciseId: 'extensión-de-piernas',
            name: 'Extensión de piernas',
            sets: '3x12',
          },
          {
            exerciseId: 'sentadilla-hack',
            name: 'Sentadilla hack',
            sets: '3x12',
          },
          {
            exerciseId: 'elevación-de-talones-de-pie',
            name: 'Elevación de talones de pie',
            sets: '4x15',
          },
          {
            exerciseId: 'elevación-de-talones-sentado',
            name: 'Elevación de talones sentado',
            sets: '4x15',
          },
        ],
      },
      {
        day: 'Día 2',
        focus: 'Femoral / Glúteo',
        exercises: [
          {
            exerciseId: 'peso-muerto-rumano',
            name: 'Peso muerto rumano',
            sets: '4x8',
          },
          { exerciseId: 'hip-thrust', name: 'Hip Thrust', sets: '4x10' },
          {
            exerciseId: 'curl-femoral-acostado',
            name: 'Curl femoral acostado',
            sets: '3x12',
          },
          {
            exerciseId: 'curl-femoral-sentado',
            name: 'Curl femoral sentado',
            sets: '3x10',
          },
          {
            exerciseId: 'sentadilla-búlgara',
            name: 'Sentadilla búlgara',
            sets: '3x10',
          },
        ],
      },
      {
        day: 'Día 3',
        focus: 'Tren superior',
        exercises: [
          {
            exerciseId: 'press-de-banca',
            name: 'Press de banca',
            sets: '4x8',
          },
          {
            exerciseId: 'jalón-al-pecho',
            name: 'Jalón al pecho',
            sets: '4x12',
          },
          {
            exerciseId: 'remo-con-barra',
            name: 'Remo con barra',
            sets: '3x10',
          },
          {
            exerciseId: 'press-militar-con-mancuerna',
            name: 'Press militar con mancuerna',
            sets: '3x8',
          },
          {
            exerciseId: 'curl-con-barra',
            name: 'Curl con barra',
            sets: '3x10',
          },
          {
            exerciseId: 'extensión-en-polea-alta',
            name: 'Extensión en polea alta',
            sets: '3x12',
          },
        ],
      },
      {
        day: 'Día 4',
        focus: 'Cuadricep / Pantorrilla',
        exercises: [
          {
            exerciseId: 'sentadilla',
            name: 'Sentadilla',
            sets: '4x6',
          },
          {
            exerciseId: 'prensa',
            name: 'Prensa',
            sets: '3x12',
          },
          {
            exerciseId: 'extensión-de-piernas',
            name: 'Extensión de piernas',
            sets: '3x15',
          },
          {
            exerciseId: 'desplantes',
            name: 'Desplantes',
            sets: '3x15',
          },
          {
            exerciseId: 'elevación-de-talones-sentado',
            name: 'Elevación de talones sentado',
            sets: '4x15',
          },
        ],
      },
      {
        day: 'Día 5',
        focus: 'Femoral / Glúteo',
        exercises: [
          {
            exerciseId: 'peso-muerto-rumano',
            name: 'Peso muerto rumano',
            sets: '4x6',
          },
          {
            exerciseId: 'hip-thrust',
            name: 'Hip Thrust',
            sets: '4x8',
          },
          {
            exerciseId: 'curl-femoral-acostado',
            name: 'Curl femoral acostado',
            sets: '3x12',
          },
          {
            exerciseId: 'curl-femoral-sentado',
            name: 'Curl femoral sentado',
            sets: '3x12',
          },
          {
            exerciseId: 'step-up-con-mancuernas',
            name: 'Step-up con mancuerna',
            sets: '3x10',
          },
        ],
      },
    ],
  },
];

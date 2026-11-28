import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Rosa kawaii: de día, algodón de azúcar; de noche, rosa oscuro para programar.
const FUCSIA = '#FF4FA3'

const { theme, problems } = makeColors({
  label: 'Lazo Rosa',
  roles: {
    accent: FUCSIA, // botones, enlaces y palabras clave del código
    danger: '#FF5A4E', // rojo coral, distinto del fucsia
    success: '#4FD69C', // menta: cadenas de texto
    warning: '#FFB54D', // ámbar: variables
    pro: '#B58CFF', // lavanda: literales
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#FBE3EE',
        'surface-1': '#FDEDF4',
        'surface-2': '#FFF6FA',
        'surface-3': '#FFF6FA',
        'text-primary': '#3B0E25',
        'text-secondary': '#6E2149',
        'text-muted': '#8C3963',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1A0A14',
        'surface-1': '#230F1C',
        'surface-2': '#2C1424',
        'surface-3': '#331829',
        'text-primary': '#FFE9F3',
        'text-secondary': '#F4B9D5',
        'text-muted': '#CC8DAC',
      },
    },
  },
})

// Colores de los mensajes, distintos en cada modo.
const inputs = theme.inputs as Record<string, Record<string, string> | undefined>
Object.assign(inputs.light ?? {}, {
  'bg-user-message': '#FFD3E6',
  'text-user-message': '#3B0E25',
  'bg-assistant-message': '#FDEDF4',
  'text-assistant-message': '#3B0E25',
})
Object.assign(inputs.dark ?? {}, {
  'bg-user-message': '#4A1B38',
  'text-user-message': '#FFE9F3',
  'bg-assistant-message': '#1A0A14',
  'text-assistant-message': '#FFE9F3',
})

// Fondo: corazoncitos y puntitos fucsia muy suaves, en mosaico. Dibujo propio.
const HEART = 'M14 20l-4.6-4.4a2.9 2.9 0 0 1 4.6-3.6a2.9 2.9 0 0 1 4.6 3.6Z'
const DOT = 'M38 38m-1.4 0a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0Z'

export const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: {
    vector: {
      viewBox: 48,
      size: [48, 48],
      repeat: true,
      paths: [
        { d: 'M0 0H48V48H0Z', color: 'surface-0' },
        { d: HEART, color: '#FF4FA338' },
        { d: DOT, color: '#FF4FA347' },
      ],
    },
  },
  style: {
    Heading: { color: 'text-accent', fontWeight: 'bold' },
    // Tus mensajes: burbuja rosa con un lacito fucsia en la esquina.
    UserMessage: {
      color: 'text-user-message',
      backgroundColor: 'bg-user-message',
      paddingX: 16,
      paddingY: 12,
      paddingRight: 30,
      fill: {
        vector: {
          viewBox: 64,
          slice: 24,
          paths: [
            { d: 'M16 0H48A16 16 0 0 1 64 16V48A16 16 0 0 1 48 64H16A16 16 0 0 1 0 48V16A16 16 0 0 1 16 0Z', color: 'bg-user-message' },
            { d: 'M52 11L43 5Q40 11 43 17Z', color: FUCSIA },
            { d: 'M52 11L61 5Q64 11 61 17Z', color: FUCSIA },
            { d: 'M52 8.2a2.8 2.8 0 1 0 0.01 0Z', color: '#C2185B' },
          ],
        },
      },
    },
    // Respuestas de Claude: sin burbuja, sobre un fondo casi opaco para leer bien.
    AssistantMessage: { color: 'text-assistant-message', backgroundColor: 'bg-assistant-message', radius: 10, paddingX: 6 },
    ToolUse: { backgroundColor: 'surface-1', radius: 10, paddingX: 8 },
  },
}

export { problems }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // Una versión de la app que no acepte `style` rechaza todo: reintenta sin él.
      $.ui.log(String(error))
      const { style: _style, ...rest } = LOOK
      set = await $.theme.set(rest)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })
}

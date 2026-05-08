import { createContext } from 'react';

// Contexto que guarda las expresiones regulares para validar formularios
// (lo pide el enunciado en el punto 8 de las validaciones)
export const ContextoRegex = createContext({
  // ID con formato IDXXXXX (5 dígitos)
  regexId: /^ID\d{5}$/,
  // Matrícula española: 4 números + 3 letras (sin las prohibidas)
  regexMatricula: /^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/
});

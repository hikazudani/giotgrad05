const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:7015";

export const API_ENDPOINTS = {
  LOGIN: `${BASE_URL}/usuarios/login`,
  USUARIOS: `${BASE_URL}/usuarios`,
  SENSORES: `${BASE_URL}/sensores`,
  DISPOSITIVOS: `${BASE_URL}/dispositivos`,
  RELATORIOS_USUARIOS: `${BASE_URL}/usuarios/relatorios`,
  RELATORIOS_DISPOSITIVOS: `${BASE_URL}/dispositivos/relatorios`,
};

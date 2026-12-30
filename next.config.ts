import type { NextConfig } from 'next';

const config: NextConfig = {
  // Gera um site estático em out/, que roda em qualquer hospedagem.
  output: 'export',
  trailingSlash: true,
};

export default config;

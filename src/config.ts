import * as dotenv from 'dotenv';
import { environments } from './enviroments';

// Determinamos qué entorno cargar (por defecto 'dev')
const envFile = environments[process.env.NODE_ENV as keyof typeof environments] || '.env';

dotenv.config({ path: envFile });

export const config = {
  database: {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '3306', 10),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    name: process.env.DB_DATABASE,
  },
  // Aquí puedes agregar más configuraciones (API Keys, Puertos del server, etc.)
  isProd: process.env.NODE_ENV === 'prod',
};
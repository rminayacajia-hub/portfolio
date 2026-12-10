// Servidor Node.js seguro para el portafolio
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Configuración de ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Cargar variables de entorno
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware de seguridad
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      fontSrc: ["'self'"],
      connectSrc: ["'self'"],
      objectSrc: ["'none'"],
      frameSrc: ["'none'"],
      frameAncestors: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"],
      manifestSrc: ["'self'"],
      mediaSrc: ["'self'"],
      workerSrc: ["'self'", "blob:"],
      childSrc: ["'self'", "blob:"],
      upgradeInsecureRequests: []
    }
  },
  crossOriginEmbedderPolicy: false,
  crossOriginOpenerPolicy: "same-origin",
  crossOriginResourcePolicy: "same-origin"
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // límite de 100 peticiones por ventana
  message: {
    error: "Demasiadas peticiones, intenta de nuevo más tarde"
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Aplicar rate limiting a todas las rutas
app.use(limiter);

// CORS configuration
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS || 'http://localhost:8000',
  credentials: true,
  optionsSuccessStatus: 200
}));

// Parseo de JSON y formularios
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Servir archivos estáticos
app.use(express.static(path.join(__dirname, '.')));

// Rutas de API seguras
app.post('/api/contact', (req, res) => {
  // Validación básica de entrada
  const { name, email, message } = req.body;
  
  // Validación con expresiones regulares
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const nameRegex = /^[a-zA-Z\s]{2,50}$/;
  
  if (!name || !email || !message) {
    return res.status(400).json({ 
      error: 'Todos los campos son obligatorios' 
    });
  }
  
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      error: 'Formato de email inválido' 
    });
  }
  
  if (!nameRegex.test(name)) {
    return res.status(400).json({ 
      error: 'Nombre inválido' 
    });
  }
  
  // Simulación de envío (en producción, usaría un servicio de email)
  console.log('Nuevo mensaje de contacto:', { name, email: '***@***.***', message: '***' });
  
  // Respuesta segura (sin泄露 información sensible)
  res.json({ 
    success: true,
    message: 'Mensaje enviado correctamente'
  });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Página no encontrada' 
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error del servidor:', err);
  res.status(500).json({ 
    error: 'Error interno del servidor'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor seguro escuchando en http://localhost:${PORT}`);
});
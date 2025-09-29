require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

// Importar rotas
const eventRoutes = require('./routes/events');
const territoryRoutes = require('./routes/territories');

const app = express();
const PORT = process.env.PORT || 5000;

// Conectar ao MongoDB
connectDB();

// Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Rotas
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'VTM Timeline Atlas API is running' });
});

app.use('/api/events', eventRoutes);
app.use('/api/territories', territoryRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Algo deu errado!',
    message: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

app.listen(PORT, () => {
  console.log(`?? Servidor rodando na porta ${PORT}`);
  console.log(`?? Health check: http://localhost:${PORT}/api/health`);
  console.log(`?? Eventos: http://localhost:${PORT}/api/events`);
  console.log(`?? Territórios: http://localhost:${PORT}/api/territories`);
});
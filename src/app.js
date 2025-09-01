import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import questionRoutes from './routes/question.routes.js';
import gameRoutes from './routes/game.routes.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';


const app = express();


app.use(helmet());
app.use(cors({ origin: '*', methods: 'GET,POST,PUT,DELETE' }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));


app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/questions', questionRoutes);
app.use('/api/game', gameRoutes);


app.use(notFound);
app.use(errorHandler);


export default app;
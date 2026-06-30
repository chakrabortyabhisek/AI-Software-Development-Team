import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { pipelineHandler } from './pipeline.js';

dotenv.config({ path: './.env' });

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/pipeline', pipelineHandler);

const port = Number(process.env.PORT) || 4000;
const host = process.env.HOST || '0.0.0.0';
app.listen(port, host, () => {
  console.log(`Server listening on http://${host}:${port}`);
});

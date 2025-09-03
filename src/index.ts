import 'dotenv/config';
import express from 'express';
import { json } from 'express';
import uuidRoutes from './routes/uuid';

const app = express();
const port = process.env.PORT || 3000;

app.use(json());
app.use('/uuid', uuidRoutes);

app.listen(port, () => {
  console.log(`UUID Generator service listening at http://localhost:${port}`);
});

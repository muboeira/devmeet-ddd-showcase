import 'reflect-metadata';
import express from 'express';
import { container } from './core/container';
import { registerRoutes } from './core/routes';

const app = express();
app.use(express.json());

registerRoutes(app, container);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

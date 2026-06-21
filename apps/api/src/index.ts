import express from 'express';
import { formatCurrency } from '@pnpm-monorepo/utils';

const app = express();
const port = 8000;

app.get('/', (req, res) => {
    const Currency = formatCurrency(1234.56);
    res.json({ Currency });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
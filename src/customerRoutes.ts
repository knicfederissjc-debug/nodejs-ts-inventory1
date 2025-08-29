// routes/customerRoutes.ts
import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json([
    { id: 1, name: 'Juan Dela Cruz' },
    { id: 2, name: 'Maria Clara' }
  ]);
});

export default router;

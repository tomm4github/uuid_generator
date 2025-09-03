import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getUuid, createUuid, updateUuid, patchUuid, deleteUuid } from '../services/uuidService';

const router = Router();

// POST /uuid - generate new UUID
router.post('/', async (req: Request, res: Response) => {
  try {
    const { info } = req.body;
    const result = await createUuid(info);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create UUID', details: err });
  }
});

// GET /uuid/:id - retrieve UUID info
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await getUuid(id);
    if (!result) return res.status(404).json({ error: 'UUID not found' });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve UUID', details: err });
  }
});

// PUT /uuid/:id - update UUID info
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { info } = req.body;
    const result = await updateUuid(id, info);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update UUID', details: err });
  }
});

// PATCH /uuid/:id - partially update UUID info
router.patch('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { info } = req.body;
    const result = await patchUuid(id, info);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to patch UUID', details: err });
  }
});

// DELETE /uuid/:id - remove UUID
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await deleteUuid(id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete UUID', details: err });
  }
});

export default router;

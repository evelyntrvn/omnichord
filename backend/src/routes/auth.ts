import { Router, Response } from 'express';
import { AuthenticatedRequest, authenticateToken } from '../middleware/auth';

const router = Router();

// Verify token endpoint
router.get('/verify', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    res.json({ 
      authenticated: true, 
      userId: req.userId 
    });
  } catch (error) {
    console.error('Error verifying token:', error);
    res.status(500).json({ error: 'Failed to verify token' });
  }
});

export default router;


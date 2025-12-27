import { Router, Response } from 'express';
import { supabase } from '../config/database';
import { AuthenticatedRequest, authenticateToken } from '../middleware/auth';

const router = Router();

// Get user settings
router.get('/', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const { data, error } = await supabase
      .from('user_settings')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No settings found, return defaults
        return res.json({
          sustain_mode: false,
          show_key_labels: true,
          power_on: true,
          chord_config: null,
          keyboard_mapping: null,
        });
      }
      throw error;
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

// Update user settings (auto-save)
router.put('/', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const { sustain_mode, show_key_labels, power_on, chord_config, keyboard_mapping } = req.body;

    // Upsert settings
    const { data, error } = await supabase
      .from('user_settings')
      .upsert({
        user_id: userId,
        sustain_mode: sustain_mode ?? false,
        show_key_labels: show_key_labels ?? true,
        power_on: power_on ?? true,
        chord_config: chord_config || null,
        keyboard_mapping: keyboard_mapping || null,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id',
      })
      .select()
      .single();

    if (error) throw error;

    res.json(data);
  } catch (error) {
    console.error('Error updating settings:', error);
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

// Manual save endpoint (same as PUT, but explicit)
router.post('/save', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const { sustain_mode, show_key_labels, power_on, chord_config, keyboard_mapping } = req.body;

    const { data, error } = await supabase
      .from('user_settings')
      .upsert({
        user_id: userId,
        sustain_mode: sustain_mode ?? false,
        show_key_labels: show_key_labels ?? true,
        power_on: power_on ?? true,
        chord_config: chord_config || null,
        keyboard_mapping: keyboard_mapping || null,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id',
      })
      .select()
      .single();

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error) {
    console.error('Error saving settings:', error);
    res.status(500).json({ error: 'Failed to save settings' });
  }
});

export default router;


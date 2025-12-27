import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { useSettings } from '../contexts/SettingsContext';
import { KeyboardMapping, DEFAULT_KEY_MAPPINGS } from '../lib/chordUtils';
import { toast } from 'sonner';

interface KeyboardConfigModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  chordColumns: Array<{ 
    label: string; 
    major: { key: string }; 
    minor: { key: string }; 
    seventh: { key: string } 
  }>;
}

export function KeyboardConfigModal({ open, onOpenChange, chordColumns }: KeyboardConfigModalProps) {
  const { settings, updateSettings } = useSettings();
  const [localMapping, setLocalMapping] = useState<KeyboardMapping>(DEFAULT_KEY_MAPPINGS);
  const [assigningKey, setAssigningKey] = useState<string | null>(null);
  const keyListenerRef = useRef<((e: KeyboardEvent) => void) | null>(null);

  useEffect(() => {
    if (open) {
      // Initialize with saved mapping or defaults
      if (settings.keyboard_mapping) {
        setLocalMapping(settings.keyboard_mapping);
      } else {
        setLocalMapping(DEFAULT_KEY_MAPPINGS);
      }
    }
  }, [open, settings.keyboard_mapping]);

  useEffect(() => {
    if (assigningKey && open) {
      const handleKeyPress = (e: KeyboardEvent) => {
        e.preventDefault();
        const key = e.key.toUpperCase();

        // Don't allow special keys
        if (key.length > 1 && !['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].includes(key)) {
          return;
        }

        setLocalMapping((prev) => {
          const newMapping = { ...prev };
          
          // Check if key is already assigned
          const existingChord = Object.entries(newMapping.chords).find(([_, value]) => value === assigningKey);
          const existingSideKey = Object.entries(newMapping.sideKeys).find(([_, value]) => {
            const chordKey = Object.keys(newMapping.chords).find((k) => newMapping.chords[k] === assigningKey);
            return false;
          });

          if (existingChord) {
            delete newMapping.chords[existingChord[0]];
          }

          // Determine if this is a chord or side key assignment
          if (assigningKey.startsWith('chord-')) {
            const chordId = assigningKey.replace('chord-', '');
            // Remove old mapping for this chord
            Object.keys(newMapping.chords).forEach(k => {
              if (newMapping.chords[k] === chordId) {
                delete newMapping.chords[k];
              }
            });
            newMapping.chords[key] = chordId;
          } else if (assigningKey.startsWith('side-')) {
            const sideIndex = parseInt(assigningKey.replace('side-', ''));
            // Remove old mapping for this side key
            Object.keys(newMapping.sideKeys).forEach(k => {
              if (newMapping.sideKeys[k] === sideIndex) {
                delete newMapping.sideKeys[k];
              }
            });
            newMapping.sideKeys[key] = sideIndex;
          }

          return newMapping;
        });

        setAssigningKey(null);
        if (keyListenerRef.current) {
          window.removeEventListener('keydown', keyListenerRef.current);
          keyListenerRef.current = null;
        }
      };

      keyListenerRef.current = handleKeyPress;
      window.addEventListener('keydown', handleKeyPress);

      return () => {
        if (keyListenerRef.current) {
          window.removeEventListener('keydown', keyListenerRef.current);
        }
      };
    }
  }, [assigningKey, open]);

  const handleAssignKey = (type: 'chord' | 'side', id: string | number) => {
    setAssigningKey(`${type}-${id}`);
    toast.info('Press a key to assign...');
  };

  const handleReset = () => {
    setLocalMapping(DEFAULT_KEY_MAPPINGS);
    toast.info('Reset to default mappings');
  };

  const handleSave = () => {
    updateSettings({ keyboard_mapping: localMapping });
    toast.success('Keyboard configuration saved');
    onOpenChange(false);
  };

  const getCurrentKey = (chordId: string): string => {
    const entry = Object.entries(localMapping.chords).find(([_, value]) => value === chordId);
    return entry ? entry[0] : '';
  };

  const getChordId = (type: 'major' | 'minor' | 'seventh', index: number): string => {
    return `${type}-${index}`;
  };

  const getCurrentSideKey = (index: number): string => {
    const entry = Object.entries(localMapping.sideKeys).find(([_, value]) => value === index);
    return entry ? entry[0] : '';
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Keyboard Configuration</DialogTitle>
          <DialogDescription>
            Click on a button below, then press the key you want to assign to it. Press Escape to cancel assignment.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Chord Mappings */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Chord Buttons</h3>
            <div className="grid grid-cols-3 gap-2">
              {chordColumns.map((chord, colIndex) => (
                <div key={colIndex} className="space-y-2 p-2 border rounded">
                  <div className="text-xs font-medium">{chord.label}</div>
                  <div className="space-y-1">
                    <Button
                      variant={assigningKey === `chord-major-${colIndex}` ? 'default' : 'outline'}
                      size="sm"
                      className="w-full text-xs"
                      onClick={() => handleAssignKey('chord', getChordId('major', colIndex))}
                    >
                      Major: {getCurrentKey(getChordId('major', colIndex)) || chord.major.key || 'Not assigned'}
                    </Button>
                    <Button
                      variant={assigningKey === `chord-minor-${colIndex}` ? 'default' : 'outline'}
                      size="sm"
                      className="w-full text-xs"
                      onClick={() => handleAssignKey('chord', getChordId('minor', colIndex))}
                    >
                      Minor: {getCurrentKey(getChordId('minor', colIndex)) || chord.minor.key || 'Not assigned'}
                    </Button>
                    <Button
                      variant={assigningKey === `chord-seventh-${colIndex}` ? 'default' : 'outline'}
                      size="sm"
                      className="w-full text-xs"
                      onClick={() => handleAssignKey('chord', getChordId('seventh', colIndex))}
                    >
                      7th: {getCurrentKey(getChordId('seventh', colIndex)) || chord.seventh.key || 'Not assigned'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Side Keys */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Side Keys (1-9, 0)</h3>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num, index) => (
                <Button
                  key={index}
                  variant={assigningKey === `side-${index}` ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleAssignKey('side', index)}
                >
                  {num}: {getCurrentSideKey(index) || 'Not assigned'}
                </Button>
              ))}
            </div>
          </div>

          {assigningKey && (
            <div className="bg-blue-50 p-3 rounded-md text-sm text-blue-800">
              Press a key to assign to this button, or click Cancel to stop.
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleReset}>
            Reset to Default
          </Button>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!!assigningKey}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


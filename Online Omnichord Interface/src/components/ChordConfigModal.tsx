import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useSettings } from '../contexts/SettingsContext';
import { ChordConfig, NoteName, DEFAULT_CHORD_COLUMNS, calculateChordNotes } from '../lib/chordUtils';
import { toast } from 'sonner';

interface ChordConfigModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const NOTE_OPTIONS: NoteName[] = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const OCTAVE_OPTIONS = [2, 3, 4, 5, 6, 7];

export function ChordConfigModal({ open, onOpenChange }: ChordConfigModalProps) {
  const { settings, updateSettings } = useSettings();
  const [localConfig, setLocalConfig] = useState<ChordConfig | null>(null);

  useEffect(() => {
    if (open) {
      // Initialize with saved config or defaults
      if (settings.chord_config && settings.chord_config.columns) {
        setLocalConfig(settings.chord_config);
      } else {
        // Use default keys from DEFAULT_KEY_MAPPINGS
        const defaultKeys = ['Q', 'A', 'Z', 'W', 'S', 'X', 'E', 'D', 'C', 'R', 'F', 'V', 'T', 'G', 'B', 'Y', 'H', 'N', 'U', 'J', 'M', 'I', 'K', ',', 'O', 'L', '.', 'P', ';', '/'];
        setLocalConfig({
          columns: DEFAULT_CHORD_COLUMNS.map((col, index) => {
            const keyIndex = index * 3;
            return {
              label: col.label,
              rootNote: col.rootNote,
              octave: col.octave,
              major: {
                key: defaultKeys[keyIndex] || '',
                notes: calculateChordNotes(col.rootNote, 'major', col.octave),
              },
              minor: {
                key: defaultKeys[keyIndex + 1] || '',
                notes: calculateChordNotes(col.rootNote, 'minor', col.octave),
              },
              seventh: {
                key: defaultKeys[keyIndex + 2] || '',
                notes: calculateChordNotes(col.rootNote, 'seventh', col.octave),
              },
            };
          }),
        });
      }
    }
  }, [open, settings.chord_config]);

  const handleColumnChange = (index: number, field: 'rootNote' | 'octave', value: string | number) => {
    if (!localConfig) return;

    const newConfig = { ...localConfig };
    const column = { ...newConfig.columns[index] };

    if (field === 'rootNote') {
      column.rootNote = value as NoteName;
      column.label = value as string;
    } else {
      column.octave = value as number;
    }

    // Recalculate chord notes
    column.major.notes = calculateChordNotes(column.rootNote, 'major', column.octave);
    column.minor.notes = calculateChordNotes(column.rootNote, 'minor', column.octave);
    column.seventh.notes = calculateChordNotes(column.rootNote, 'seventh', column.octave);

    newConfig.columns[index] = column;
    setLocalConfig(newConfig);
  };

  const handleSave = () => {
    if (!localConfig) return;

    // Validate no duplicate root notes in same position
    const rootNotes = localConfig.columns.map((col) => col.rootNote);
    const duplicates = rootNotes.filter((note, index) => rootNotes.indexOf(note) !== index);
    if (duplicates.length > 0) {
      toast.error('Each column must have a unique root note');
      return;
    }

    updateSettings({ chord_config: localConfig });
    toast.success('Chord configuration saved');
    onOpenChange(false);
  };

  if (!localConfig) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Chord Configuration</DialogTitle>
          <DialogDescription>
            Configure the root notes and octaves for each chord column. Each column can have a different root note and octave.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 py-4">
          {localConfig.columns.map((column, index) => (
            <div key={index} className="flex flex-col gap-2 p-3 border rounded-md">
              <Label className="text-xs font-semibold">Column {index + 1}</Label>
              
              <div className="flex flex-col gap-2">
                <div>
                  <Label htmlFor={`root-${index}`} className="text-xs">Root Note</Label>
                  <Select
                    value={column.rootNote}
                    onValueChange={(value) => handleColumnChange(index, 'rootNote', value)}
                  >
                    <SelectTrigger id={`root-${index}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {NOTE_OPTIONS.map((note) => (
                        <SelectItem key={note} value={note}>
                          {note}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor={`octave-${index}`} className="text-xs">Octave</Label>
                  <Select
                    value={column.octave.toString()}
                    onValueChange={(value) => handleColumnChange(index, 'octave', parseInt(value))}
                  >
                    <SelectTrigger id={`octave-${index}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {OCTAVE_OPTIONS.map((octave) => (
                        <SelectItem key={octave} value={octave.toString()}>
                          {octave}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          ))}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


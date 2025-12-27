// Note frequencies (base octave 4)
export const NOTES = {
  C: 261.63,
  Db: 277.18,
  D: 293.66,
  Eb: 311.13,
  E: 329.63,
  F: 349.23,
  Gb: 369.99,
  G: 392.00,
  Ab: 415.30,
  A: 440.00,
  Bb: 466.16,
  B: 493.88,
};

export type NoteName = keyof typeof NOTES;

// Helper to get note frequency at a specific octave
export const getNoteFrequency = (noteName: NoteName, octave: number = 4): number => {
  const baseFreq = NOTES[noteName];
  const octaveOffset = octave - 4; // Base is octave 4
  return baseFreq * Math.pow(2, octaveOffset);
};

// Calculate chord notes based on root note and chord type
export const calculateChordNotes = (
  rootNote: NoteName,
  chordType: 'major' | 'minor' | 'seventh',
  octave: number = 4
): number[] => {
  const root = getNoteFrequency(rootNote, octave);
  
  // Define intervals (in semitones from root)
  const intervals: { [key: string]: number[] } = {
    major: [0, 4, 7],      // Root, Major 3rd, Perfect 5th
    minor: [0, 3, 7],      // Root, Minor 3rd, Perfect 5th
    seventh: [0, 4, 7, 10], // Root, Major 3rd, Perfect 5th, Minor 7th
  };

  const semitones = intervals[chordType];
  return semitones.map((semitones) => {
    // Convert semitones to frequency multiplier
    const multiplier = Math.pow(2, semitones / 12);
    let noteFreq = root * multiplier;
    
    // If the note goes beyond the base octave, adjust
    if (noteFreq > NOTES.B * 2) {
      noteFreq = noteFreq / 2;
    } else if (noteFreq < NOTES.C) {
      noteFreq = noteFreq * 2;
    }
    
    return noteFreq;
  });
};

// Default chord columns configuration
export const DEFAULT_CHORD_COLUMNS = [
  { label: "Db", rootNote: "Db" as NoteName, octave: 4 },
  { label: "Ab", rootNote: "Ab" as NoteName, octave: 4 },
  { label: "Eb", rootNote: "Eb" as NoteName, octave: 4 },
  { label: "F", rootNote: "F" as NoteName, octave: 4 },
  { label: "C", rootNote: "C" as NoteName, octave: 4 },
  { label: "G", rootNote: "G" as NoteName, octave: 4 },
  { label: "D", rootNote: "D" as NoteName, octave: 4 },
  { label: "A", rootNote: "A" as NoteName, octave: 4 },
  { label: "E", rootNote: "E" as NoteName, octave: 4 },
  { label: "B", rootNote: "B" as NoteName, octave: 4 },
];

// Default keyboard mappings (using index-based IDs for consistency)
export const DEFAULT_KEY_MAPPINGS = {
  chords: {
    "Q": "major-0",
    "A": "minor-0",
    "Z": "seventh-0",
    "W": "major-1",
    "S": "minor-1",
    "X": "seventh-1",
    "E": "major-2",
    "D": "minor-2",
    "C": "seventh-2",
    "R": "major-3",
    "F": "minor-3",
    "V": "seventh-3",
    "T": "major-4",
    "G": "minor-4",
    "B": "seventh-4",
    "Y": "major-5",
    "H": "minor-5",
    "N": "seventh-5",
    "U": "major-6",
    "J": "minor-6",
    "M": "seventh-6",
    "I": "major-7",
    "K": "minor-7",
    ",": "seventh-7",
    "O": "major-8",
    "L": "minor-8",
    ".": "seventh-8",
    "P": "major-9",
    ";": "minor-9",
    "/": "seventh-9",
  },
  sideKeys: {
    "1": 0,
    "2": 1,
    "3": 2,
    "4": 3,
    "5": 4,
    "6": 5,
    "7": 6,
    "8": 7,
    "9": 8,
    "0": 9,
  },
};


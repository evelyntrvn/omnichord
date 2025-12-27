import { useEffect, useRef, useState, useMemo } from "react";
import svgPaths from "../imports/svg-uvr8ez57or";
import { OmnichordControls } from "./OmnichordControls";
import { UserProfile } from "./UserProfile";
import { useSettings } from "../contexts/SettingsContext";
import { NOTES, DEFAULT_CHORD_COLUMNS, DEFAULT_KEY_MAPPINGS, calculateChordNotes, NoteName } from "../lib/chordUtils";
import { ChordConfig, KeyboardMapping } from "../lib/api";

// Helper to get octave notes
const note = (base: number, octave: number) => base * Math.pow(2, octave);

function Outline() {
  return (
    <div className="absolute inset-[0.24%_0.13%_0.28%_0.16%]">
      <div className="absolute inset-[-0.2%_-0.12%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1045.44 600.34">
          <g>
            <path d={svgPaths.p30b8a000} fill="#F6EEE3" stroke="#A6A18B" strokeWidth="2.44227" />
            <path d={svgPaths.p1bb8a200} fill="#A6A18B" />
          </g>
        </svg>
      </div>
    </div>
  );
}

interface ChordButtonProps {
  keyLabel: string;
  showLabel: boolean;
  isActive: boolean;
  onClick: () => void;
  onMouseDown: () => void;
  onMouseUp: () => void;
}

function ChordButton({ keyLabel, showLabel, isActive, onClick, onMouseDown, onMouseUp }: ChordButtonProps) {
  return (
    <button
      onClick={onClick}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      className={`absolute bg-white h-[32px] w-[26px] rounded-[2px] shadow-[4px_4px_5px_0px_rgba(0,0,0,0.05)] transition-all hover:bg-gray-100 active:translate-y-0.5 ${
        isActive ? "translate-y-0.5 bg-blue-200" : ""
      }`}
    >
      {showLabel && (
        <p className="absolute font-normal leading-[16px] left-1/2 not-italic text-[#6a7282] text-[12px] text-center text-nowrap top-[calc(50%-8px)] translate-x-[-50%]">
          {keyLabel}
        </p>
      )}
    </button>
  );
}

interface ChordGroupProps {
  chord: {
    label: string;
    major: { key: string; notes: number[] };
    minor: { key: string; notes: number[] };
    seventh: { key: string; notes: number[] };
  };
  activeKeys: Set<string>;
  showKeyLabels: boolean;
  onChordPress: (key: string) => void;
  onChordRelease: (key: string) => void;
}

function ChordGroup({ chord, activeKeys, showKeyLabels, onChordPress, onChordRelease }: ChordGroupProps) {
  return (
    <div className="h-[155px] mr-[-42px] relative shrink-0 w-[88px]">
      {/* Outline */}
      <div className="absolute h-[155px] left-0 top-0 w-[88px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 155">
          <g>
            <path d={svgPaths.p274ee800} stroke="black" />
          </g>
        </svg>
      </div>
      
      {/* Chord Label - at the top */}
      <div className="absolute h-[24px] left-[11px] top-[5px] w-[18px]">
        <p className="absolute font-normal leading-[24px] not-italic text-[#101828] text-[12px] text-center text-nowrap tracking-[-0.3125px]">
          {chord.label}
        </p>
      </div>
      
      {/* Major button - top row */}
      <div className="absolute left-[23px] top-[37px]">
        <ChordButton
          keyLabel={chord.major.key}
          showLabel={showKeyLabels}
          isActive={activeKeys.has(chord.major.key)}
          onClick={() => {}}
          onMouseDown={() => onChordPress(chord.major.key)}
          onMouseUp={() => onChordRelease(chord.major.key)}
        />
      </div>
      
      {/* Minor button - middle row */}
      <div className="absolute left-[37px] top-[78px]">
        <ChordButton
          keyLabel={chord.minor.key}
          showLabel={showKeyLabels}
          isActive={activeKeys.has(chord.minor.key)}
          onClick={() => {}}
          onMouseDown={() => onChordPress(chord.minor.key)}
          onMouseUp={() => onChordRelease(chord.minor.key)}
        />
      </div>
      
      {/* 7th button - bottom row */}
      <div className="absolute left-[51px] top-[119px]">
        <ChordButton
          keyLabel={chord.seventh.key}
          showLabel={showKeyLabels}
          isActive={activeKeys.has(chord.seventh.key)}
          onClick={() => {}}
          onMouseDown={() => onChordPress(chord.seventh.key)}
          onMouseUp={() => onChordRelease(chord.seventh.key)}
        />
      </div>
    </div>
  );
}

interface SideKeyButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  onMouseDown: () => void;
  onMouseUp: () => void;
}

function SideKeyButton({ label, isActive, onClick, onMouseDown, onMouseUp }: SideKeyButtonProps) {
  return (
    <button
      onClick={onClick}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      className={`bg-[#99a1af] relative rounded-[4px] shrink-0 w-full transition-all hover:bg-[#8891a0] active:translate-y-0.5 ${
        isActive ? "translate-y-0.5 bg-[#7881a0]" : ""
      }`}
    >
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative w-full">
          <p className="font-normal leading-[16px] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap tracking-[-0.1504px]">
            {label}
          </p>
        </div>
      </div>
    </button>
  );
}

export default function Omnichord() {
  const { settings } = useSettings();
  const [activeChordKeys, setActiveChordKeys] = useState<Set<string>>(new Set());
  const [activeSideKeys, setActiveSideKeys] = useState<Set<string>>(new Set());
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const chordOscillatorsRef = useRef<Map<string, OscillatorNode[]>>(new Map());
  const sideOscillatorsRef = useRef<OscillatorNode[]>([]);

  // Build chord columns from settings
  const chordColumns = useMemo(() => {
    const config = settings.chord_config || null;
    const keyMapping = settings.keyboard_mapping || DEFAULT_KEY_MAPPINGS;

    if (!config || !config.columns) {
      // Use defaults
      return DEFAULT_CHORD_COLUMNS.map((col, index) => {
        const defaultKeys = ['Q', 'A', 'Z', 'W', 'S', 'X', 'E', 'D', 'C', 'R', 'F', 'V', 'T', 'G', 'B', 'Y', 'H', 'N', 'U', 'J', 'M', 'I', 'K', ',', 'O', 'L', '.', 'P', ';', '/'];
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
      });
    }

    // Build from saved config
    return config.columns.map((col, index) => {
      // Find keys from mapping - try both label-based and index-based
      const majorKeyId = `major-${index}`;
      const minorKeyId = `minor-${index}`;
      const seventhKeyId = `seventh-${index}`;
      
      const majorKey = Object.entries(keyMapping.chords).find(([_, value]) => value === majorKeyId)?.[0] || 
                       Object.entries(keyMapping.chords).find(([_, value]) => value === `major-${col.label}`)?.[0] || 
                       col.major.key;
      const minorKey = Object.entries(keyMapping.chords).find(([_, value]) => value === minorKeyId)?.[0] || 
                       Object.entries(keyMapping.chords).find(([_, value]) => value === `minor-${col.label}`)?.[0] || 
                       col.minor.key;
      const seventhKey = Object.entries(keyMapping.chords).find(([_, value]) => value === seventhKeyId)?.[0] || 
                         Object.entries(keyMapping.chords).find(([_, value]) => value === `seventh-${col.label}`)?.[0] || 
                         col.seventh.key;

      return {
        label: col.label,
        rootNote: col.rootNote,
        octave: col.octave,
        major: {
          key: majorKey,
          notes: col.major.notes,
        },
        minor: {
          key: minorKey,
          notes: col.minor.notes,
        },
        seventh: {
          key: seventhKey,
          notes: col.seventh.notes,
        },
      };
    });
  }, [settings.chord_config, settings.keyboard_mapping]);

  // Get keyboard mapping
  const keyboardMapping = useMemo(() => {
    return settings.keyboard_mapping || DEFAULT_KEY_MAPPINGS;
  }, [settings.keyboard_mapping]);

  useEffect(() => {
    // Initialize AudioContext
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Get the currently active chord notes
  const getActiveChordNotes = (): number[] => {
    const allNotes: number[] = [];
    
    for (const chord of chordColumns) {
      if (activeChordKeys.has(chord.major.key)) {
        allNotes.push(...chord.major.notes);
      }
      if (activeChordKeys.has(chord.minor.key)) {
        allNotes.push(...chord.minor.notes);
      }
      if (activeChordKeys.has(chord.seventh.key)) {
        allNotes.push(...chord.seventh.notes);
      }
    }
    
    return [...new Set(allNotes)];
  };

  const playChord = (key: string, notes: number[]) => {
    stopChordByKey(key);

    if (!audioContextRef.current || !settings.power_on) return;

    const audioContext = audioContextRef.current;
    const now = audioContext.currentTime;
    const oscillators: OscillatorNode[] = [];

    notes.forEach((frequency) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = frequency;

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.12, now + 0.05);

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.start(now);
      oscillators.push(oscillator);
    });

    chordOscillatorsRef.current.set(key, oscillators);
  };

  const stopChordByKey = (key: string) => {
    const oscillators = chordOscillatorsRef.current.get(key);
    if (oscillators) {
      oscillators.forEach((osc) => {
        try {
          osc.stop();
        } catch (e) {
          // Ignore if already stopped
        }
      });
      chordOscillatorsRef.current.delete(key);
    }
  };

  const playSideNote = (noteIndex: number) => {
    stopSideNotes();

    if (!audioContextRef.current || !settings.power_on) return;

    const audioContext = audioContextRef.current;
    const now = audioContext.currentTime;

    const chordNotes = getActiveChordNotes();
    const scaleNotes = chordNotes.length > 0 
      ? chordNotes 
      : [NOTES.C, NOTES.E, NOTES.G, note(NOTES.C, 1)];

    const extendedScale: number[] = [];
    for (let octave = 0; octave < 3; octave++) {
      scaleNotes.forEach(n => extendedScale.push(note(n, octave)));
    }
    extendedScale.sort((a, b) => a - b);

    const noteToPlay = extendedScale[noteIndex % extendedScale.length];

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = noteToPlay;

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.2, now + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.5);
    sideOscillatorsRef.current.push(oscillator);
  };

  const stopSideNotes = () => {
    sideOscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop();
      } catch (e) {
        // Ignore if already stopped
      }
    });
    sideOscillatorsRef.current = [];
  };

  const handleChordPress = (key: string) => {
    if (!settings.power_on) return;
    
    if (settings.sustain_mode && activeChordKeys.size > 0) {
      activeChordKeys.forEach(k => stopChordByKey(k));
      setActiveChordKeys(new Set());
    }
    
    setActiveChordKeys(prev => new Set(prev).add(key));
    
    for (const chord of chordColumns) {
      if (chord.major.key === key) {
        playChord(key, chord.major.notes);
        return;
      }
      if (chord.minor.key === key) {
        playChord(key, chord.minor.notes);
        return;
      }
      if (chord.seventh.key === key) {
        playChord(key, chord.seventh.notes);
        return;
      }
    }
  };

  const handleChordRelease = (key: string) => {
    if (!settings.power_on) return;
    
    if (settings.sustain_mode) return;
    
    setActiveChordKeys(prev => {
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
    stopChordByKey(key);
  };

  const handleSideKeyPress = (index: number) => {
    if (!settings.power_on) return;
    setActiveSideKeys(prev => new Set(prev).add(String(index)));
    playSideNote(index);
  };

  const handleSideKeyRelease = (index: number) => {
    setActiveSideKeys(prev => {
      const next = new Set(prev);
      next.delete(String(index));
      return next;
    });
  };

  // Keyboard event handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();

      // Check chord buttons using keyboard mapping
      for (const chord of chordColumns) {
        if (chord.major.key === key && !activeChordKeys.has(key)) {
          e.preventDefault();
          handleChordPress(key);
          return;
        }
        if (chord.minor.key === key && !activeChordKeys.has(key)) {
          e.preventDefault();
          handleChordPress(key);
          return;
        }
        if (chord.seventh.key === key && !activeChordKeys.has(key)) {
          e.preventDefault();
          handleChordPress(key);
          return;
        }
      }

      // Check side keys
      const sideKeyMap = keyboardMapping.sideKeys;
      if (key in sideKeyMap) {
        e.preventDefault();
        const index = sideKeyMap[key];
        if (!activeSideKeys.has(String(index))) {
          handleSideKeyPress(index);
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();
      
      if (activeChordKeys.has(key)) {
        handleChordRelease(key);
      }

      const sideKeyMap = keyboardMapping.sideKeys;
      if (key in sideKeyMap) {
        const index = sideKeyMap[key];
        handleSideKeyRelease(index);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [activeChordKeys, activeSideKeys, chordColumns, keyboardMapping, settings]);

  return (
    <div className="relative size-full" style={{ backgroundImage: "linear-gradient(146.162deg, rgb(255, 222, 218) 0%, rgb(238, 216, 134) 100%)" }}>
      {/* User Profile - Top Right */}
      <div className="absolute top-4 right-4 z-10">
        <UserProfile />
      </div>

      <div className="absolute content-stretch flex flex-col gap-[23px] items-center left-[calc(50%-0.46px)] px-[103px] py-[34px] top-[calc(50%-0.35px)] translate-x-[-50%] translate-y-[-50%]">
        {/* Omnichord */}
        <div className="h-[601px] relative shrink-0 w-[1046px]">
          <Outline />
          
          {/* Controls Panel */}
          <OmnichordControls chordColumns={chordColumns} />
          
          {/* Chord Groups */}
          <div className="absolute content-stretch flex items-center left-[161.96px] pl-0 pr-[42px] py-0 top-[calc(50%-50.65px)] translate-y-[-50%]">
            {/* Chord Variations Labels */}
            <div className="h-[153px] mr-[-42px] relative shrink-0 w-[90px]">
              <div className="absolute h-[153px] left-0 top-0 w-[90px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 90 153">
                  <g>
                    <path d={svgPaths.p23774140} stroke="black" />
                  </g>
                </svg>
              </div>
              <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[11px] top-[41px]">
                <div className="content-stretch flex items-center justify-center relative shrink-0">
                  <p className="font-normal leading-[24px] not-italic relative shrink-0 text-[#101828] text-[12px] text-nowrap tracking-[-0.3125px]">Major</p>
                </div>
                <div className="content-stretch flex items-center justify-end pl-[17px] pr-0 py-0 relative shrink-0">
                  <p className="font-normal leading-[24px] not-italic relative shrink-0 text-[#101828] text-[12px] text-nowrap tracking-[-0.3125px]">Minor</p>
                </div>
                <div className="content-stretch flex items-center justify-end pl-[46px] pr-0 py-0 relative shrink-0">
                  <p className="font-normal leading-[24px] not-italic relative shrink-0 text-[#101828] text-[12px] text-nowrap tracking-[-0.3125px]">7th</p>
                </div>
              </div>
            </div>
            
            {/* Chord Columns */}
            {chordColumns.map((chord, index) => (
              <ChordGroup
                key={index}
                chord={chord}
                activeKeys={activeChordKeys}
                showKeyLabels={settings.show_key_labels}
                onChordPress={handleChordPress}
                onChordRelease={handleChordRelease}
              />
            ))}
          </div>
          
          {/* Side Keys */}
          <div className="absolute content-stretch flex flex-col gap-[2px] items-center justify-center left-[725.96px] px-0 py-[4px] rounded-[10px] top-[87.35px] w-[85px]">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((label, index) => (
              <SideKeyButton
                key={index}
                label={label}
                isActive={activeSideKeys.has(String(index))}
                onClick={() => {}}
                onMouseDown={() => handleSideKeyPress(index)}
                onMouseUp={() => handleSideKeyRelease(index)}
              />
            ))}
          </div>
        </div>
        
        {/* Instructions */}
        <div className="h-[20px] relative shrink-0 w-[445.766px]">
          <p className="absolute font-normal leading-[20px] left-[223px] not-italic text-[#364153] text-[14px] text-center text-nowrap top-[0.5px] tracking-[-0.1504px] translate-x-[-50%]">
            Press keyboard keys to play chords • Click chord buttons with mouse
          </p>
        </div>
      </div>
    </div>
  );
}

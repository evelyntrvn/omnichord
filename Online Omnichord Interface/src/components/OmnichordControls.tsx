import { useState } from "react";
import { Switch } from "./ui/switch";
import { Button } from "./ui/button";
import { Settings, Keyboard, Save, Loader2 } from "lucide-react@0.487.0";
import { useSettings } from "../contexts/SettingsContext";
import { ChordConfigModal } from "./ChordConfigModal";
import { KeyboardConfigModal } from "./KeyboardConfigModal";

interface OmnichordControlsProps {
  chordColumns: Array<{ label: string; major: { key: string }; minor: { key: string }; seventh: { key: string } }>;
}

export function OmnichordControls({ chordColumns }: OmnichordControlsProps) {
  const { settings, updateSettings, saveSettings, saving } = useSettings();
  const [chordConfigOpen, setChordConfigOpen] = useState(false);
  const [keyboardConfigOpen, setKeyboardConfigOpen] = useState(false);

  const handlePowerToggle = () => {
    updateSettings({ power_on: !settings.power_on });
  };

  const handleSustainToggle = (checked: boolean) => {
    updateSettings({ sustain_mode: checked });
  };

  const handleShowLabelsToggle = (checked: boolean) => {
    updateSettings({ show_key_labels: checked });
  };

  return (
    <div className="absolute left-[30px] top-[80px] flex flex-col gap-6 bg-[#d4cec0]/30 p-6 rounded-lg border border-[#a6a18b]/20">
      {/* Power Control */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <div className={`size-3 rounded-full ${settings.power_on ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]' : 'bg-gray-400'} transition-all`} />
          <span className="text-xs text-[#101828]">Power</span>
        </div>
        <Button
          onClick={handlePowerToggle}
          variant={settings.power_on ? "destructive" : "secondary"}
          size="sm"
          className="w-full"
        >
          {settings.power_on ? 'ON' : 'OFF'}
        </Button>
      </div>

      {/* Sustain Mode */}
      <div className="flex items-center justify-between gap-3">
        <label htmlFor="sustain" className="text-xs text-[#101828] cursor-pointer">
          Sustain Mode
        </label>
        <Switch
          id="sustain"
          checked={settings.sustain_mode}
          onCheckedChange={handleSustainToggle}
          disabled={!settings.power_on}
        />
      </div>

      {/* Show Key Labels */}
      <div className="flex items-center justify-between gap-3">
        <label htmlFor="labels" className="text-xs text-[#101828] cursor-pointer">
          Show Labels
        </label>
        <Switch
          id="labels"
          checked={settings.show_key_labels}
          onCheckedChange={handleShowLabelsToggle}
        />
      </div>

      {/* Chord Configuration */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setChordConfigOpen(true)}
        className="w-full justify-start"
      >
        <Settings className="mr-2 h-4 w-4" />
        Chord Config
      </Button>
      <ChordConfigModal open={chordConfigOpen} onOpenChange={setChordConfigOpen} />

      {/* Keyboard Configuration */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setKeyboardConfigOpen(true)}
        className="w-full justify-start"
      >
        <Keyboard className="mr-2 h-4 w-4" />
        Key Mapping
      </Button>
      <KeyboardConfigModal 
        open={keyboardConfigOpen} 
        onOpenChange={setKeyboardConfigOpen}
        chordColumns={chordColumns}
      />

      {/* Manual Save Button */}
      <Button
        variant="default"
        size="sm"
        onClick={saveSettings}
        disabled={saving}
        className="w-full"
      >
        {saving ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <Save className="mr-2 h-4 w-4" />
            Save Settings
          </>
        )}
      </Button>
    </div>
  );
}

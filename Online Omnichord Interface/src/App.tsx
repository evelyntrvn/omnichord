import Omnichord from "./components/Omnichord";
import { AuthProvider } from "./contexts/AuthContext";
import { SettingsProvider } from "./contexts/SettingsContext";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <Omnichord />
        <Toaster />
      </SettingsProvider>
    </AuthProvider>
  );
}

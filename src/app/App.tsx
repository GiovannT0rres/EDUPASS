import { useIsMobile } from "./hooks/useIsMobile";
import { MobileView } from "./MobileView";
import { DesktopView } from "./DesktopView";

export default function App() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileView /> : <DesktopView />;
}

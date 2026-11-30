import type { CSSProperties } from 'react';
import { Toaster } from 'sonner';
import ControlBody from './components/ControlBody';
import { LiveRegion } from './components/Feedback';
import { InfoDialogs } from './components/InfoDialog';
import { InfoLayer, InfoTop, MissionInfo } from './components/InfoLayer';
import { MissionControl } from './components/MissionControl';
import { Starfield } from './components/Starfield';
import { Workbench } from './components/Workbench';
import { COMPACT_WIDTH, STAGE_HEIGHT, STAGE_WIDTH, useAudioUnlock, useViewport } from './state/hooks';
import { StoreProvider } from './state/store';

function DesktopStage({ scale }: { scale: number }) {
  // Lift the frame so the info text below it stays on screen; 64 matches the original layout.
  const lift = Math.min(64, Math.max(56, (window.innerHeight / scale - STAGE_HEIGHT) / 2));
  return (
    <div className="flex min-h-full w-full items-center justify-center overflow-hidden">
      <div className="relative shrink-0" style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, zoom: scale, top: -lift, '--s': scale } as CSSProperties}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <ControlBody />
        </div>
        <InfoLayer />
        <main id="main" className="absolute left-[238.11px] top-[270px] z-10 flex w-[833px] items-start gap-[29px]">
          <Workbench />
          <MissionControl />
        </main>
      </div>
    </div>
  );
}

function CompactStage({ scale }: { scale: number }) {
  return (
    <div className="flex w-full justify-center py-[16px]">
      <div className="flex flex-col items-center gap-[28px]" style={{ width: COMPACT_WIDTH, zoom: scale, '--s': scale } as CSSProperties}>
        <header className="w-full px-[8px]">
          <InfoTop compact />
        </header>
        <main id="main" className="flex flex-col items-center gap-[28px]">
          <Workbench />
          <MissionControl />
        </main>
        <footer className="w-full px-[8px] pb-[8px]">
          <MissionInfo compact />
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  const { compact, scale } = useViewport();
  useAudioUnlock();
  return (
    <StoreProvider>
      <a href="#main" className="skip-link">
        Skip to the workbench
      </a>
      <h1 className="sr-only">Pixeta: turn any SVG or image into pixel art</h1>
      <Starfield />
      <div className="relative z-10 h-full">{compact ? <CompactStage scale={scale} /> : <DesktopStage scale={scale} />}</div>
      <InfoDialogs />
      <LiveRegion />
      <Toaster position="top-center" toastOptions={{ unstyled: true }} />
    </StoreProvider>
  );
}

import { createContext, useContext, useMemo, useReducer, type Dispatch, type ReactNode } from 'react';
import { DEFAULT_CONFIG, PRESETS, clampGrid, resizePalette, type PixelConfig, type PresetId } from '../lib/config';
import { DEFAULT_EXPORT_SIZE, type ExportSize } from '../lib/export';
import { quantize, type PixelGrid } from '../lib/quantize';
import { sampleGrid, type LoadedSource } from '../lib/source';

export type Tab = 'earth' | 'space';
export type Page = 'about' | 'howto' | null;

export interface AppState {
  config: PixelConfig;
  source: LoadedSource | null;
  loading: boolean;
  tab: Tab;
  page: Page;
  attempts: number;
  exportSize: ExportSize;
  /** Set once the user moves the grid slider, so uploads stop auto-adjusting it. */
  gridTouched: boolean;
}

export type Action =
  | { type: 'loading' }
  | { type: 'loaded'; source: LoadedSource }
  | { type: 'loadFailed' }
  | { type: 'patch'; patch: Partial<PixelConfig> }
  | { type: 'grid'; size: number }
  | { type: 'preset'; id: PresetId }
  | { type: 'replace'; config: PixelConfig }
  | { type: 'color'; index: number; color: string | null }
  | { type: 'colorCount'; count: number }
  | { type: 'tab'; tab: Tab }
  | { type: 'page'; page: Page }
  | { type: 'exportSize'; size: ExportSize }
  | { type: 'attempt' };

export const initialState: AppState = {
  config: DEFAULT_CONFIG,
  source: null,
  loading: false,
  tab: 'earth',
  page: null,
  attempts: 0,
  exportSize: DEFAULT_EXPORT_SIZE,
  gridTouched: false,
};

const PHOTO_GRID = 40;

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'loading':
      return { ...state, loading: true };
    case 'loadFailed':
      return { ...state, loading: false };
    case 'loaded': {
      // Photos need more cells than icons; suggest 40 unless the user already chose a size.
      const gridSize =
        action.source.kind === 'image' && !state.gridTouched && state.config.gridSize < PHOTO_GRID
          ? PHOTO_GRID
          : state.config.gridSize;
      return { ...state, loading: false, source: action.source, config: { ...state.config, gridSize } };
    }
    case 'patch':
      return { ...state, config: { ...state.config, ...action.patch } };
    case 'grid':
      return { ...state, gridTouched: true, config: { ...state.config, gridSize: clampGrid(action.size) } };
    case 'preset':
      return { ...state, config: { ...PRESETS[action.id], palette: [...PRESETS[action.id].palette] } };
    case 'replace':
      return { ...state, config: action.config };
    case 'color': {
      const palette = [...state.config.palette];
      palette[action.index] = action.color;
      return { ...state, config: { ...state.config, palette } };
    }
    case 'colorCount': {
      const palette = resizePalette(state.config.palette, action.count);
      return { ...state, config: { ...state.config, colorCount: palette.length, palette } };
    }
    case 'tab':
      return { ...state, tab: action.tab };
    case 'page':
      return { ...state, page: action.page };
    case 'exportSize':
      return { ...state, exportSize: action.size };
    case 'attempt':
      return { ...state, attempts: state.attempts + 1 };
  }
}

interface Store {
  state: AppState;
  dispatch: Dispatch<Action>;
  /** Quantized result for the current source + config. */
  result: PixelGrid | null;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { source, config } = state;

  const sampled = useMemo(() => {
    if (!source) return null;
    try {
      return sampleGrid(source, config.gridSize);
    } catch {
      return null;
    }
  }, [source, config.gridSize]);

  const result = useMemo(() => (sampled ? quantize(sampled, config) : null), [sampled, config]);
  const value = useMemo(() => ({ state, dispatch, result }), [state, result]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside <StoreProvider>');
  return store;
}

import { describe, expect, it } from 'vitest';
import { PRESETS } from '../lib/config';
import type { LoadedSource } from '../lib/source';
import { initialState, reducer } from './store';

const source = (kind: 'svg' | 'image'): LoadedSource =>
  ({ kind, name: `x.${kind === 'svg' ? 'svg' : 'png'}`, url: 'blob:x', image: {} as HTMLImageElement, width: 100, height: 50 });

describe('reducer', () => {
  it('colour count resizes the palette that pixelation uses (audit 2.7)', () => {
    const s = reducer(initialState, { type: 'colorCount', count: 2 });
    expect(s.config.colorCount).toBe(2);
    expect(s.config.palette).toHaveLength(2);
    const back = reducer(s, { type: 'colorCount', count: 4 });
    expect(back.config.palette).toHaveLength(4);
    expect(back.config.palette.every(Boolean)).toBe(true);
  });

  it('photos suggest a finer grid only until the user picks one (audit 2.6)', () => {
    const photo = reducer(initialState, { type: 'loaded', source: source('image') });
    expect(photo.config.gridSize).toBe(40);
    const svgAfter = reducer(photo, { type: 'loaded', source: source('svg') });
    expect(svgAfter.config.gridSize).toBe(40); // never silently changed back either

    const chosen = reducer(initialState, { type: 'grid', size: 20 });
    expect(reducer(chosen, { type: 'loaded', source: source('image') }).config.gridSize).toBe(20);
  });

  it('clamps the grid size', () => {
    expect(reducer(initialState, { type: 'grid', size: 999 }).config.gridSize).toBe(160);
    expect(reducer(initialState, { type: 'grid', size: -4 }).config.gridSize).toBe(8);
  });

  it('presets do not share palette arrays with the preset table', () => {
    const s = reducer(initialState, { type: 'preset', id: 'gameboy' });
    const edited = reducer(s, { type: 'color', index: 0, color: '#123456' });
    expect(edited.config.palette[0]).toBe('#123456');
    expect(PRESETS.gameboy.palette[0]).toBe('#9BBC0F');
  });

  it('counts each export once', () => {
    expect(reducer(reducer(initialState, { type: 'attempt' }), { type: 'attempt' }).attempts).toBe(2);
  });
});

import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { SatoriOptions } from 'satori';

const fontFile = (...segments: string[]) =>
  readFileSync(path.join(process.cwd(), 'public', 'fonts', ...segments));

export const ogFonts: SatoriOptions['fonts'] = [
  {
    name: 'Spectral',
    data: fontFile('Spectral', 'Spectral-Regular.ttf'),
    weight: 400,
    style: 'normal',
  },
  {
    name: 'Spectral',
    data: fontFile('Spectral', 'Spectral-SemiBold.ttf'),
    weight: 600,
    style: 'normal',
  },
  {
    name: 'JetBrains Mono',
    // satori reads woff but not woff2
    data: readFileSync(
      path.join(
        process.cwd(),
        'node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff',
      ),
    ),
    weight: 400,
    style: 'normal',
  },
];

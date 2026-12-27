import { SITE } from '../config';
import dayjs from 'dayjs';

type Props = {
  title: string;
  tags?: string[];
  pubDate?: Date;
};

// Same values as the tokens in styles/global.css: satori can't read CSS vars.
const PAPER = '#f3f4ef';
const INK = '#0b0b0b';
const MUTED = '#5c5c5b';
const BORDER = '#d7d8d3';
const BLUE = '#2b4c9b';
const SKY = '#86bbd8';

export const og = ({ title, tags = [], pubDate }: Props) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      width: '100%',
      height: '100%',
      padding: '64px 80px',
      backgroundColor: PAPER,
      color: INK,
      fontFamily: 'Spectral',
    }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      {/* the favicon mark */}
      <svg width='56' height='56' viewBox='0 0 256 256'>
        <rect width='256' height='256' rx='48' fill={INK} />
        <path
          fill={PAPER}
          transform='matrix(0.2368 0 0 -0.2368 65.83 215.04)'
          d='M254 0Q198 0 155.5 21.5Q113 43 88.5 84Q64 125 64 184L64 367Q64 425 88 466Q112 507 155 528.5Q198 550 255 550L391 550Q397 550 400.5 553.5Q404 557 404 563L404 727Q404 735 412 735L453 735Q461 735 461 727L461 13Q461 7 457.5 3.5Q454 0 448 0L254 0ZM121 190Q121 121 157.5 84.5Q194 48 263 48Q332 48 368 84.5Q404 121 404 190L404 360Q404 429 368 465.5Q332 502 263 502Q194 502 157.5 465.5Q121 429 121 360L121 190Z'
        />
      </svg>
      <div
        style={{
          display: 'flex',
          fontFamily: 'JetBrains Mono',
          fontSize: 24,
          color: BLUE,
        }}>
        {new URL(SITE.website).host}
      </div>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div style={{ width: 96, height: 8, backgroundColor: BLUE }} />
      <div
        style={{
          display: 'flex',
          // long titles step down so they stay within three lines
          fontSize: title.length > 48 ? 64 : 84,
          fontWeight: 600,
          lineHeight: 1.1,
          maxWidth: 960,
        }}>
        {title}
      </div>
    </div>

    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: `2px solid ${BORDER}`,
        paddingTop: 28,
        minHeight: 72,
        fontFamily: 'JetBrains Mono',
        fontSize: 22,
      }}>
      <div style={{ display: 'flex', gap: 12 }}>
        {tags.slice(0, 4).map((tag) => (
          <div
            key={tag}
            style={{
              display: 'flex',
              backgroundColor: SKY,
              borderRadius: 4,
              padding: '4px 12px',
            }}>
            #{tag}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', color: MUTED }}>
        {pubDate ? dayjs(pubDate).format('YYYY-MM-DD') : 'Gustavo Dantas'}
      </div>
    </div>
  </div>
);

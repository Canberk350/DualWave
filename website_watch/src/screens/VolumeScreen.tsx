import { useRef, type PointerEvent } from 'react';
import ScreenScaffold from '../components/ScreenScaffold.tsx';
import { colors } from '../theme';
import { useApp } from '../context/AppContext';
import '../App.css';

// Helper to convert polar coordinates to SVG Cartesian coordinates
function polarToCartesian(cx: number, cy: number, r: number, angleInDegrees: number) {
  const angleInRadians = (angleInDegrees * Math.PI) / 180.0;
  return {
    x: cx + r * Math.cos(angleInRadians),
    y: cy + r * Math.sin(angleInRadians)
  };
}

// Describe a clockwise arc path
function describeArcCW(x: number, y: number, radius: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(x, y, radius, startAngle);
  const end = polarToCartesian(x, y, radius, endAngle);
  
  const diff = Math.abs(startAngle - endAngle);
  const largeArcFlag = diff <= 180 ? "0" : "1";
  
  // Sweep flag is 1 for clockwise direction
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
}

export default function VolumeScreen() {
  const { volume, setVolume, t, language } = useApp();
  const svgRef = useRef<SVGSVGElement>(null);
  const isDragging = useRef(false);

  const updateVolumeFromCoords = (clientX: number, clientY: number) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const dx = clientX - cx;
    const dy = clientY - cy;

    let angleRad = Math.atan2(dy, dx);
    let angleDeg = angleRad * (180 / Math.PI);
    if (angleDeg < 0) angleDeg += 360;

    // Direct clockwise mapping (0-360 degrees, starting at 3 o'clock)
    const percent = (angleDeg / 360) * 100;
    setVolume(Math.max(0, Math.min(100, Math.round(percent))));
  };

  const handlePointerDown = (e: PointerEvent<SVGSVGElement>) => {
    isDragging.current = true;
    svgRef.current?.setPointerCapture(e.pointerId);
    updateVolumeFromCoords(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!isDragging.current) return;
    updateVolumeFromCoords(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: PointerEvent<SVGSVGElement>) => {
    if (isDragging.current) {
      svgRef.current?.releasePointerCapture(e.pointerId);
      isDragging.current = false;
    }
  };

  // SVGSVGElement properties
  const cx = 150;
  const cy = 150;
  const r = 110;
  const strokeWidth = 18;
  const unusedColor = '#027567'; // Unused circle color

  // Calculate Knob positions (CW angle)
  const activeAngle = (volume / 100) * 360;
  const thumbPos = polarToCartesian(cx, cy, r, activeAngle);

  return (
    <ScreenScaffold title={t('volume.title')}>
      <div className="volume-screen">
        <div className="volume-screen__svg-container">
          {/* Interactive SVG Slider */}
          <svg
            ref={svgRef}
            viewBox="0 0 300 300"
            className="volume-screen__svg"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {/* Draw Arcs based on active volume percentage */}
            {volume === 0 ? (
              // Fully unused circle
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={unusedColor}
                strokeWidth={strokeWidth}
              />
            ) : volume === 100 ? (
              // Fully active circle
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={colors.accentBorderColor}
                strokeWidth={strokeWidth}
              />
            ) : (
              // Partial arcs
              <>
                {/* Active Progress Arc (From 0 to activeAngle, Clockwise) */}
                <path
                  d={describeArcCW(cx, cy, r, 0, activeAngle)}
                  fill="none"
                  stroke={colors.accentBorderColor}
                  strokeWidth={strokeWidth}
                />
                {/* Unused Progress Arc (From activeAngle to 360, Clockwise) */}
                <path
                  d={describeArcCW(cx, cy, r, activeAngle, 360)}
                  fill="none"
                  stroke={unusedColor}
                  strokeWidth={strokeWidth}
                />
              </>
            )}

            {/* Dark Green Solid Knob */}
            <circle
              cx={thumbPos.x}
              cy={thumbPos.y}
              r={18}
              fill="#0A3C36"
              style={{ cursor: 'pointer' }}
            />
          </svg>

          {/* Center text showing %[volume] formatted for active language */}
          <div className="volume-screen__label">
            <span style={{
              color: colors.textColor,
              fontSize: '44px',
              fontWeight: 'bold',
              fontFamily: 'sans-serif',
              userSelect: 'none'
            }}>
              {language === 'tr' ? `%${Math.round(volume)}` : `${Math.round(volume)}%`}
            </span>
          </div>
        </div>
      </div>
    </ScreenScaffold>
  );
}
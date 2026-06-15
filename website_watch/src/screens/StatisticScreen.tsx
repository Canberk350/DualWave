import ScreenScaffold from '../components/ScreenScaffold';
import { colors } from '../theme';
import { useApp } from '../context/AppContext';

export default function StatisticScreen() {
  const { t } = useApp();
  const buttonWidth = '248px';

  return (
    <ScreenScaffold title={t('stats.title')}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '42px',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <div style={{
          width: buttonWidth,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}>
          <span style={{
            color: colors.subtitleColor,
            fontSize: '13px',
            fontFamily: 'sans-serif',
            marginBottom: '4px',
            letterSpacing: '0.2px'
          }}>
            {t('stats.today')}
          </span>
          <span style={{
            color: colors.textColor,
            fontSize: '34px',
            fontWeight: 'bold',
            fontFamily: 'sans-serif',
            marginBottom: '16px'
          }}>
            {t('stats.duration')}
          </span>
          
          {/* Custom SVG Bar Chart */}
          <div style={{
            width: '100%',
            height: '130px',
            position: 'relative',
            marginTop: '45px'
          }}>
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 248 130"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer Cyan Border Box with Rounded Corners */}
              <rect
                x="1"
                y="1"
                width="246"
                height="128"
                rx="12"
                fill="none"
                stroke={colors.accentBorderColor}
                strokeWidth="1.5"
              />

              {/* Pair 1 */}
              <rect x="24" y="25" width="10" height="75" rx="3.5" fill={colors.accentBorderColor} />
              <rect x="38" y="55" width="10" height="45" rx="3.5" fill={colors.accentBorderColor} />

              {/* Pair 2 */}
              <rect x="68" y="50" width="10" height="50" rx="3.5" fill={colors.accentBorderColor} />
              <rect x="82" y="75" width="10" height="25" rx="3.5" fill={colors.accentBorderColor} />

              {/* Pair 3 */}
              <rect x="112" y="40" width="10" height="60" rx="3.5" fill={colors.accentBorderColor} />
              <rect x="126" y="65" width="10" height="35" rx="3.5" fill={colors.accentBorderColor} />

              {/* Pair 4 */}
              <rect x="156" y="25" width="10" height="75" rx="3.5" fill={colors.accentBorderColor} />
              <rect x="170" y="55" width="10" height="45" rx="3.5" fill={colors.accentBorderColor} />

              {/* Pair 5 */}
              <rect x="200" y="50" width="10" height="50" rx="3.5" fill={colors.accentBorderColor} />
              <rect x="214" y="75" width="10" height="25" rx="3.5" fill={colors.accentBorderColor} />
            </svg>
          </div>
        </div>
      </div>
    </ScreenScaffold>
  );
}
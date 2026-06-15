import { useNavigate } from 'react-router-dom';
import DualWaveButton from '../components/DualWaveButton';
import { colors } from '../theme';
import { useApp } from '../context/AppContext';

export default function HomeScreen() {
  const navigate = useNavigate();
  const { t, language, volume } = useApp();
  const buttonWidth = '248px';

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      width: '100%',
      minHeight: '100%',
      backgroundColor: 'transparent',
      padding: '8px 0 16px 0',
      boxSizing: 'border-box',
      overflowY: 'auto'
    }}>
      {/* Header Card */}
      <div style={{
        width: buttonWidth,
        height: '164px',
        backgroundColor: '#111111',
        borderRadius: '8px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        marginBottom: '12px',
        overflow: 'hidden'
      }}>
        {/* Top Graphic Area */}
        <div style={{
          width: '100%',
          height: '110px',
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          {/* Gradient Glow Effect */}
          <div style={{
            position: 'absolute',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${colors.accentBorderColor}66 0%, transparent 70%)`,
            transform: 'scaleX(1.2) scaleY(0.8)'
          }} />
          <img src="/headphone_blue.png" alt="Home illustration" style={{ width: '180px', height: '120px', zIndex: 1, objectFit: 'scale-down' }} />
        </div>

        {/* Bottom Text Area */}
        <div style={{ padding: '0 0 12px 12px', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
            <img src="/connected_icon.png" alt="Connected" style={{ width: '8px', height: '8px', marginRight: '6px', objectFit: 'contain' }} />
            <span style={{ fontSize: '14px', color: 'white', fontFamily: 'sans-serif' }}>{t('home.connected')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', paddingRight: '12px' }}>
            <img src="/battery_icon.png" alt="Battery" style={{ width: '14px', height: '14px', marginRight: '6px' }} />
            <span style={{ fontSize: '14px', color: 'white', fontFamily: 'sans-serif' }}>{t('home.battery')}</span>
            <div style={{ flex: 1 }} />
            <span style={{ fontSize: '13px', color: 'white', fontFamily: 'sans-serif' }}>82%</span>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div style={{ width: buttonWidth, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <DualWaveButton width={buttonWidth} title={t('home.mode')} subtitle={t('home.modeSub')} isSelected={false} iconSrc="/mode_icon.png" onClick={() => navigate('/mode')} />
        <DualWaveButton
          width={buttonWidth}
          title={t('home.volume')}
          subtitle={language === 'tr' ? `${t('home.volumeSub')} %${volume}` : `${t('home.volumeSub')} ${volume}%`}
          isSelected={false}
          iconSrc="/volume_icon.png"
          onClick={() => navigate('/volume')}
        />
        <DualWaveButton width={buttonWidth} title={t('home.stats')} subtitle={t('home.statsSub')} isSelected={false} iconSrc="/stat_icon.png" onClick={() => navigate('/statistic')} />
        <DualWaveButton width={buttonWidth} title={t('home.location')} subtitle={t('home.locationSub')} isSelected={false} iconSrc="/location_icon.png" onClick={() => navigate('/location')} />
        <DualWaveButton width={buttonWidth} title={t('home.settings')} subtitle={t('home.settingsSub')} isSelected={false} iconSrc="/setting_icon.png" onClick={() => navigate('/settings')} />
      </div>
    </div>
  );
}
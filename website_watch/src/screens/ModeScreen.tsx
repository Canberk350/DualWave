import { useState } from 'react';
import ScreenScaffold from '../components/ScreenScaffold';
import DualWaveButton from '../components/DualWaveButton';
import { useApp } from '../context/AppContext';

export default function ModeScreen() {
  const [selectedMode, setSelectedMode] = useState('ANC');
  const { t } = useApp();
  const buttonWidth = '248px';

  return (
    <ScreenScaffold title={t('mode.title')}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '45px', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ width: buttonWidth, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <DualWaveButton
          width={buttonWidth}
          title={t('mode.ancOpen')}
          subtitle={t('mode.ancDesc')}
          isSelected={selectedMode === 'ANC'}
          iconSrc="/mode_icon.png"
          onClick={() => setSelectedMode('ANC')}
        />
        <DualWaveButton
          width={buttonWidth}
          title={t('mode.transparency')}
          subtitle={t('mode.transpDesc')}
          isSelected={selectedMode === 'Transparency'}
          iconSrc="/transparency_icon.png"
          onClick={() => setSelectedMode('Transparency')}
        />
        </div>
      </div>
    </ScreenScaffold>
  );
}
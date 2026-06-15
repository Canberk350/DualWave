import DualWaveButton from '../components/DualWaveButton';
import { colors } from '../theme';

export default function HistoryScreen() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      minHeight: '100vh',
      backgroundColor: colors.backgroundColor
    }}>
      <span style={{ color: 'white', fontFamily: 'sans-serif', marginBottom: '16px' }}>History</span>
      <DualWaveButton
        title="Last Session"
        subtitle="2 Hours ago"
        isSelected={false}
        onClick={() => {}}
      />
    </div>
  );
}
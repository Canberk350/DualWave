import React from 'react';
import { useDevice } from '../context/DeviceContext';
import CustomSwitch from '../components/CustomSwitch';
import InteractiveEqualizer from '../components/InteractiveEqualizer';
import { FaChevronLeft, FaSliders, FaVolumeLow, FaVolumeHigh } from 'react-icons/fa6';
import ScrollContainer from '../components/ScrollContainer';

const DEFAULT_PROFILE_BANDS = {
  1: [40, 60, 80, 70, 50, 60, 55, 45], // Pop
  2: [80, 50, 40, 60, 80, 75, 65, 55], // Rock
  3: [30, 50, 70, 50, 40, 45, 55, 60], // Jazz
  4: [50, 50, 50, 50, 50, 50, 50, 50], // Klasik
  5: [90, 70, 50, 60, 85, 80, 70, 60], // Elektronik
  6: [40, 55, 75, 80, 60, 50, 45, 40], // Akustik
  7: [70, 80, 60, 50, 70, 80, 75, 65], // Dans
  8: [30, 40, 50, 75, 85, 80, 70, 60]  // Vokal
};

export default function EqualizerScreen() {
  const { 
    goBack,
    selectedPreset,
    setSelectedPreset,
    selectedProfile,
    setSelectedProfile,
    bassBoostEnabled,
    setBassBoostEnabled,
    bassLevel,
    setBassLevel,
    profileBands,
    setProfileBands
  } = useDevice();

  const presets = [
    { label: 'Varsayılan', key: 'Varsayılan' },
    { label: 'bas arttır', key: 'bas arttır' },
    { label: 'Net', key: 'Net' },
    { label: 'Özel', key: 'Özel' }
  ];

  const profiles = [
    { id: 1, name: 'Pop' },
    { id: 2, name: 'Rock' },
    { id: 3, name: 'Jazz' },
    { id: 4, name: 'Klasik' },
    { id: 5, name: 'Elektronik' },
    { id: 6, name: 'Akustik' },
    { id: 7, name: 'Dans' },
    { id: 8, name: 'Vokal' }
  ];

  const handlePresetSelect = (presetKey) => {
    setSelectedPreset(presetKey);

    if (presetKey === 'Varsayılan') {
      setProfileBands(prev => ({
        ...prev,
        [selectedProfile]: [...DEFAULT_PROFILE_BANDS[selectedProfile]]
      }));
    } else if (presetKey === 'bas arttır') {
      setBassBoostEnabled(true);
      setBassLevel(80);
      setProfileBands(prev => {
        const bands = [...DEFAULT_PROFILE_BANDS[selectedProfile]];
        bands[0] = 85; 
        bands[1] = 80; 
        bands[2] = 75; 
        bands[3] = 65; 
        return { ...prev, [selectedProfile]: bands };
      });
    } else if (presetKey === 'Net') {
      setProfileBands(prev => {
        const bands = [...DEFAULT_PROFILE_BANDS[selectedProfile]];
        bands[4] = 75; 
        bands[5] = 80; 
        bands[6] = 80; 
        bands[7] = 70; 
        return { ...prev, [selectedProfile]: bands };
      });
    }
  };

  const handleProfileSelect = (profileId) => {
    setSelectedProfile(profileId);
    setSelectedPreset('Varsayılan');
    setProfileBands(prev => ({
      ...prev,
      [profileId]: prev[profileId] || [...DEFAULT_PROFILE_BANDS[profileId]]
    }));
  };

  const handleBandChange = (profileId, bandIndex, newValue) => {
    setProfileBands(prev => {
      const currentBands = prev[profileId] ? [...prev[profileId]] : [...DEFAULT_PROFILE_BANDS[profileId]];
      currentBands[bandIndex] = newValue;
      return {
        ...prev,
        [profileId]: currentBands
      };
    });
    setSelectedPreset('Özel');
  };

  const activeBands = profileBands[selectedProfile] || DEFAULT_PROFILE_BANDS[selectedProfile];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: 'var(--bg-darker)',
        position: 'relative',
        overflow: 'hidden',
        minHeight: 0,
      }}
    >
      {/* Wave background image at the bottom */}
      <img
        src="/assets/background/background.png"
        alt="Background Wave"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '260px',
          objectFit: 'cover',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      <div
        style={{
          flex: 1,
          padding: '0 20px',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginTop: '60px',
            marginBottom: '20px',
            paddingLeft: '4px',
          }}
        >
          <button
            type="button"
            onClick={goBack}
            style={{
              width: '36px',
              height: '36px',
              backgroundColor: 'transparent',
              border: 'none',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              marginRight: '24px',
              padding: 0
            }}
          >
            <img
              src="/assets/icons/return_icon.png"
              alt="Back"
              style={{ width: '24px', height: '24px', objectFit: 'contain' }}
            />
          </button>
          <h1
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: '24px',
              color: 'var(--secondary)',
              fontWeight: '700',
              margin: 0,
              lineHeight: '29px',
            }}
          >
            Ekolayzer
          </h1>
        </div>

        {/* Scroll Content */}
        <ScrollContainer style={{ paddingBottom: '40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: '0 auto' }}>
            
            {/* Presets Row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              {presets.map((preset) => {
                const isActive = selectedPreset === preset.key;
                return (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => handlePresetSelect(preset.key)}
                    style={{
                      width: '74px',
                      height: '36px',
                      borderRadius: '10px',
                      border: '1px solid rgba(91, 117, 225, 0.22)',
                      backgroundColor: isActive ? 'rgba(91, 117, 225, 0.22)' : '#FFFFFF',
                      color: isActive ? 'var(--secondary)' : 'var(--text-light)',
                      fontFamily: 'var(--font-inter)',
                      fontSize: '11px',
                      fontWeight: isActive ? '600' : '400',
                      cursor: 'pointer',
                    }}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Interactive Equalizer Chart */}
            <InteractiveEqualizer
              values={activeBands}
              onChange={(index, val) => handleBandChange(selectedProfile, index, val)}
            />

            {/* Özel EQ Header Card */}
            <div
              style={{
                width: '100%',
                height: '48px',
                backgroundColor: '#5B75E1',
                borderRadius: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0 16px',
                marginBottom: '20px',
                border: '1px solid #FFFFFF',
                boxSizing: 'border-box',
                color: '#FFFFFF'
              }}
            >
              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', fontWeight: '400' }}>Özel EQ</span>
              <FaSliders size={16} />
            </div>

            {/* Profiles Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '12px',
                marginBottom: '20px',
                width: '100%',
              }}
            >
              {profiles.map((profile) => {
                const isActive = selectedProfile === profile.id;
                const bands = profileBands[profile.id] || DEFAULT_PROFILE_BANDS[profile.id];
                return (
                  <div
                    key={profile.id}
                    onClick={() => handleProfileSelect(profile.id)}
                    style={{
                      height: '70px',
                      borderRadius: '16px',
                      border: isActive ? '1.5px solid var(--primary)' : '1px solid #FFFFFF',
                      backgroundColor: isActive ? 'rgba(91, 117, 225, 0.22)' : '#FFFFFF',
                      padding: '6px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      boxSizing: 'border-box'
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-inter)',
                        fontSize: '9px',
                        fontWeight: '600',
                        color: isActive ? 'var(--secondary)' : 'var(--text-light)',
                        textAlign: 'left',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {profile.name}
                    </span>

                    {/* Mini Equalizer Bars */}
                    <div style={{ display: 'flex', height: '24px', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 2px' }}>
                      {bands.map((val, idx) => (
                        <div key={idx} style={{ flex: 1, height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', margin: '0 0.5px' }}>
                          <div
                            style={{
                              width: '2.5px',
                              borderRadius: '1px',
                              height: `${(val / 100) * 100}%`,
                              backgroundColor: isActive ? 'var(--primary)' : '#C7C7CC',
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bass Boost Card */}
            <div
              style={{
                width: '100%',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '16px',
                boxSizing: 'border-box',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)', // Prominent Card Shadow
                marginBottom: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', color: 'var(--text-light)' }}>Bas arttır</span>
                <CustomSwitch value={bassBoostEnabled} onValueChange={setBassBoostEnabled} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: bassBoostEnabled ? 1 : 0.5, width: '100%' }}>
                <FaVolumeLow size={12} color="var(--text-light)" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  disabled={!bassBoostEnabled}
                  value={bassLevel}
                  onChange={(e) => setBassLevel(Number(e.target.value))}
                  style={{
                    flex: 1,
                    height: '24px',
                    accentColor: 'var(--teal)',
                    cursor: bassBoostEnabled ? 'pointer' : 'not-allowed',
                    outline: 'none',
                    background: 'transparent'
                  }}
                />
                <FaVolumeHigh size={14} color="var(--text-light)" />
              </div>
            </div>

          </div>
        </ScrollContainer>
      </div>
    </div>
  );
}

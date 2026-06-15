import React, { useState } from 'react';
import { useDevice } from '../context/DeviceContext';
import { FaChevronLeft, FaUser, FaPen, FaXmark } from 'react-icons/fa6';
import ScrollContainer from '../components/ScrollContainer';

export default function ProfileScreen() {
  const {
    goBack,
    profileImage,
    setProfileImage,
    handleLogout,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    email,
    setEmail
  } = useDevice();

  // Profile Info States
  const [phone, setPhone] = useState('555 555 55 55');
  const [password, setPassword] = useState('123456');

  // Modals active states
  const [activeModal, setActiveModal] = useState(null); // null | 'change_password' | 'edit_avatar'

  // Change password modal states
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Preset avatar background options
  const presetAvatars = [
    'linear-gradient(135deg, #5B7FFF 0%, #3CF2D2 100%)',
    'linear-gradient(135deg, #FF5B7F 0%, #F23CA6 100%)',
    'linear-gradient(135deg, #7F5BFF 0%, #D23CF2 100%)',
    'linear-gradient(135deg, #FFAC5B 0%, #F25C3C 100%)'
  ];

  const handleSave = (e) => {
    e.preventDefault();
    alert('Profil bilgileriniz başarıyla kaydedildi.');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPassword && newPassword === confirmPassword) {
      setPassword(newPassword);
      setNewPassword('');
      setConfirmPassword('');
      setActiveModal(null);
      alert('Şifreniz başarıyla güncellendi.');
    } else {
      alert('Şifreler uyuşmuyor.');
    }
  };

  const handleLogoutClick = () => {
    if (window.confirm('Hesabınızdan çıkış yapmak istediğinize emin misiniz?')) {
      handleLogout();
    }
  };

  const handleSelectPresetAvatar = (gradient) => {
    // We can store the gradient styling or just set it
    setProfileImage(gradient);
    setActiveModal(null);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: 'var(--bg-darker)',
        position: 'relative',
        overflow: 'hidden',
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
        </div>

        {/* Scroll Content */}
        <ScrollContainer style={{ paddingBottom: '40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: '0 auto', textAlign: 'left' }}>

            {/* Profile Header (Avatar & Name fields) */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', paddingLeft: '4px', paddingRight: '4px', gap: '18px', position: 'relative' }}>

              {/* Avatar picture circle */}
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  boxShadow: '0px 4px 6px rgba(0,0,0,0.04)',
                  border: '1px solid #FFFFFF',
                  position: 'relative',
                  flexShrink: 0
                }}
              >
                {profileImage ? (
                  profileImage.startsWith('linear-gradient') ? (
                    <div style={{ width: '110px', height: '110px', borderRadius: '50%', background: profileImage, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      <FaUser size={48} color="#FFFFFF" />
                    </div>
                  ) : (
                    <img src={profileImage} alt="Avatar" style={{ width: '118px', height: '118px', borderRadius: '50%', objectFit: 'cover' }} />
                  )
                ) : (
                  <div style={{ width: '100px', height: '100px', borderRadius: '50%', backgroundColor: '#EEF4FF', border: '1.5px solid rgba(91,127,255,0.2)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <FaUser size={48} color="var(--primary)" />
                  </div>
                )}

                {/* Pencil Edit button overlay */}
                <button
                  type="button"
                  onClick={() => setActiveModal('edit_avatar')}
                  style={{
                    position: 'absolute',
                    bottom: '2px',
                    right: '2px',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary)',
                    border: '2px solid #FFFFFF',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: 'pointer',
                    color: '#FFFFFF',
                    boxShadow: '0px 2px 4px rgba(0,0,0,0.1)'
                  }}
                >
                  <FaPen size={10} />
                </button>
              </div>

              {/* Name fields col */}
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
                <div style={{ fontFamily: 'var(--font-inter)', fontSize: '22px', fontWeight: '700', color: 'var(--secondary)', marginBottom: '8px', marginLeft: '4px' }}>
                  Profil
                </div>
                <input
                  type="text"
                  placeholder="Adı"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  style={{
                    width: '100%',
                    height: '37px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '8px',
                    border: 'none',
                    paddingLeft: '12px',
                    paddingRight: '12px',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '500',
                    color: 'var(--secondary)',
                    marginTop: '4px',
                    boxShadow: '0px 2px 4px rgba(0,0,0,0.02)',
                    outline: 'none'
                  }}
                />
                <input
                  type="text"
                  placeholder="Soyadı"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  style={{
                    width: '100%',
                    height: '37px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '8px',
                    border: 'none',
                    paddingLeft: '12px',
                    paddingRight: '12px',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '500',
                    color: 'var(--secondary)',
                    marginTop: '6px',
                    boxShadow: '0px 2px 4px rgba(0,0,0,0.02)',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            {/* Inputs section */}
            <form onSubmit={handleSave}>

              {/* Phone row */}
              <div style={{ display: 'flex', width: '100%', marginTop: '26px', gap: '14px' }}>
                <div
                  style={{
                    width: '115px',
                    height: '55px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '500',
                    color: 'var(--text-light)'
                  }}
                >
                  +90
                </div>
                <input
                  type="tel"
                  placeholder="Telefon"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    width: '240px',
                    height: '55px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '8px',
                    border: 'none',
                    paddingLeft: '16px',
                    paddingRight: '16px',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '500',
                    color: 'var(--secondary)',
                    boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Password Card (Triggers modal on tap) */}
              <div
                onClick={() => setActiveModal('change_password')}
                style={{
                  width: '100%',
                  height: '55px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: '16px',
                  paddingRight: '16px',
                  marginTop: '24px',
                  boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                  cursor: 'pointer',
                  boxSizing: 'border-box'
                }}
              >
                <input
                  type="password"
                  value={password}
                  readOnly
                  placeholder="Şifre"
                  style={{
                    border: 'none',
                    width: '100%',
                    background: 'none',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '500',
                    color: 'var(--secondary)',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                />
              </div>

              {/* Email Card */}
              <input
                type="email"
                placeholder="E-posta"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  height: '55px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '8px',
                  border: 'none',
                  paddingLeft: '16px',
                  paddingRight: '16px',
                  fontFamily: 'var(--font-inter)',
                  fontSize: '16px',
                  fontWeight: '500',
                  color: 'var(--secondary)',
                  marginTop: '24px',
                  boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />

              {/* Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', marginTop: '34px', gap: '16px' }}>
                <button
                  type="submit"
                  style={{
                    width: '164px',
                    height: '37px',
                    backgroundColor: 'var(--primary)',
                    borderRadius: '8px',
                    border: 'none',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    boxShadow: '0px 4px 6px rgba(91,127,255,0.3)'
                  }}
                >
                  Kaydet
                </button>

                <button
                  type="button"
                  onClick={handleLogoutClick}
                  style={{
                    width: '164px',
                    height: '37px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '8px',
                    border: '1px solid #FFFFFF',
                    color: 'var(--text-light)',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  Çıkış Yap
                </button>
              </div>

            </form>

          </div>
        </ScrollContainer>
      </div>

      {/* Change Password Modal */}
      {activeModal === 'change_password' && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(28, 35, 64, 0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              width: '85%',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              position: 'relative',
              boxShadow: '0px 10px 15px rgba(0,0,0,0.2)',
              boxSizing: 'border-box',
              textAlign: 'left'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModal(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: '#F3F4F6',
                border: 'none',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                color: 'var(--secondary)'
              }}
            >
              <FaXmark size={14} />
            </button>

            <h3 style={{ margin: '0 0 6px 0', fontFamily: 'var(--font-inter)', fontSize: '20px', fontWeight: '700', color: 'var(--secondary)' }}>Şifre Değiştir</h3>
            <p style={{ margin: '0 0 20px 0', fontFamily: 'var(--font-inter)', fontSize: '13px', color: 'var(--text-light)', lineHeight: '18px' }}>Hesabınızın güvenliğini artırmak için yeni şifre belirleyin.</p>

            <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input
                type="password"
                placeholder="Yeni Şifre"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                style={{
                  width: '100%',
                  height: '50px',
                  backgroundColor: '#F9FAFB',
                  border: '1px solid #E5E7EB',
                  borderRadius: '12px',
                  paddingLeft: '16px',
                  paddingRight: '16px',
                  fontSize: '15px',
                  fontFamily: 'var(--font-inter)',
                  color: 'var(--secondary)',
                  outline: 'none',
                  boxSizing: 'border-box',
                  paddingLeft: '16px'
                }}
              />
              <input
                type="password"
                placeholder="Şifre Tekrar"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={{
                  width: '100%',
                  height: '50px',
                  backgroundColor: '#F9FAFB',
                  border: '1px solid #E5E7EB',
                  borderRadius: '12px',
                  paddingLeft: '16px',
                  paddingRight: '16px',
                  fontSize: '15px',
                  fontFamily: 'var(--font-inter)',
                  color: 'var(--secondary)',
                  outline: 'none',
                  boxSizing: 'border-box',
                  paddingLeft: '16px'
                }}
              />

              <button
                type="submit"
                style={{
                  width: '100%',
                  backgroundColor: 'var(--primary)',
                  borderRadius: '16px',
                  padding: '14px 0',
                  color: '#FFFFFF',
                  fontFamily: 'var(--font-inter)',
                  fontSize: '16px',
                  fontWeight: '600',
                  border: 'none',
                  cursor: 'pointer',
                  marginTop: '10px'
                }}
              >
                Güncelle
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Avatar Modal */}
      {activeModal === 'edit_avatar' && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(28, 35, 64, 0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              width: '85%',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              position: 'relative',
              boxShadow: '0px 10px 15px rgba(0,0,0,0.2)',
              boxSizing: 'border-box',
              textAlign: 'left'
            }}
          >
            <button
              onClick={() => setActiveModal(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: '#F3F4F6',
                border: 'none',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                color: 'var(--secondary)'
              }}
            >
              <FaXmark size={14} />
            </button>

            <h3 style={{ margin: '0 0 6px 0', fontFamily: 'var(--font-inter)', fontSize: '18px', fontWeight: '700', color: 'var(--secondary)' }}>Profil Resmi Seç</h3>
            <p style={{ margin: '0 0 20px 0', fontFamily: 'var(--font-inter)', fontSize: '13px', color: 'var(--text-light)', lineHeight: '18px' }}>Bir avatar renk stili seçin.</p>

            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', marginBottom: '24px' }}>
              {presetAvatars.map((gradient, index) => (
                <div
                  key={index}
                  onClick={() => handleSelectPresetAvatar(gradient)}
                  style={{
                    width: '45px',
                    height: '45px',
                    borderRadius: '50%',
                    background: gradient,
                    cursor: 'pointer',
                    boxShadow: '0px 4px 6px rgba(0,0,0,0.1)',
                    border: profileImage === gradient ? '2px solid var(--secondary)' : '2px solid transparent'
                  }}
                />
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={() => {
                  setProfileImage(null);
                  setActiveModal(null);
                }}
                style={{
                  width: '100%',
                  height: '44px',
                  borderRadius: '12px',
                  border: 'none',
                  backgroundColor: '#FF4D4F',
                  color: '#FFFFFF',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Varsayılana Dön
              </button>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                style={{
                  width: '100%',
                  height: '44px',
                  borderRadius: '12px',
                  border: 'none',
                  backgroundColor: '#F3F4F6',
                  color: '#4B5563',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Vazgeç
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { useDevice } from '../context/DeviceContext';
import { FaChevronLeft, FaEye, FaEyeSlash, FaCheck } from 'react-icons/fa6';
import ScrollContainer from '../components/ScrollContainer';

export default function RegisterScreen() {
  const { navigate, goBack, setFirstName, setLastName, setEmail } = useDevice();
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rePasswordVisible, setRePasswordVisible] = useState(false);
  const [kvkkChecked, setKvkkChecked] = useState(false);
  const [agreementChecked, setAgreementChecked] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const isFormValid = name.trim() !== '' &&
    surname.trim() !== '' &&
    emailInput.trim() !== '' &&
    phone.trim() !== '' &&
    password.trim() !== '' &&
    rePassword.trim() !== '' &&
    kvkkChecked &&
    agreementChecked;

  const handleRegister = (e) => {
    e.preventDefault();
    if (isFormValid) {
      setFirstName(name.trim());
      setLastName(surname.trim());
      setEmail(emailInput.trim());
      navigate('RegisterSuccess');
    }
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
          left: '16px',
          width: '100%',
          height: '271px',
          objectFit: 'fill',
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
          paddingTop: '30px',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px',
            marginTop: '36px',
          }}
        >
          <button
            type="button"
            onClick={goBack}
            style={{
              width: '36px',
              height: '36px',
              backgroundColor: 'transparent',
              border: '1px solid var(--secondary)',
              borderRadius: '8px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              color: 'var(--secondary)',
              marginRight: '24px'
            }}
          >
            <FaChevronLeft size={12} />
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
            Kayıt Ol
          </h1>
        </div>

        {/* Form */}
        <ScrollContainer style={{ paddingBottom: '20px' }}>
          <style>
            {`
              .no-scrollbar::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>

          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '300px', margin: '0 auto' }}>
            {/* Ad */}
            <input
              type="text"
              placeholder="Ad"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: 'var(--glass-bg)',
                borderRadius: '16px',
                paddingLeft: '16px',
                fontSize: '15px',
                fontFamily: 'var(--font-inter)',
                color: 'var(--secondary)',
                border: '1px solid #E1E6F0',
                outline: 'none',
              }}
            />

            {/* Soyad */}
            <input
              type="text"
              placeholder="Soyad"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: 'var(--glass-bg)',
                borderRadius: '16px',
                paddingLeft: '16px',
                fontSize: '15px',
                fontFamily: 'var(--font-inter)',
                color: 'var(--secondary)',
                border: '1px solid #E1E6F0',
                outline: 'none',
              }}
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: 'var(--glass-bg)',
                borderRadius: '16px',
                paddingLeft: '16px',
                fontSize: '15px',
                fontFamily: 'var(--font-inter)',
                color: 'var(--secondary)',
                border: '1px solid #E1E6F0',
                outline: 'none',
              }}
            />

            {/* Telefon */}
            <div style={{ display: 'flex', gap: '10px' }}>
              <div
                style={{
                  width: '80px',
                  height: '55px',
                  backgroundColor: 'var(--glass-bg)',
                  borderRadius: '16px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  border: '1px solid #E1E6F0',
                  color: 'var(--text-light)',
                  fontFamily: 'var(--font-inter)',
                  fontSize: '15px',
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
                  flex: 1,
                  height: '55px',
                  backgroundColor: 'var(--glass-bg)',
                  borderRadius: '16px',
                  paddingLeft: '16px',
                  fontSize: '15px',
                  fontFamily: 'var(--font-inter)',
                  color: 'var(--secondary)',
                  border: '1px solid #E1E6F0',
                  outline: 'none',
                }}
              />
            </div>

            {/* Şifre */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <input
                type={passwordVisible ? 'text' : 'password'}
                placeholder="Şifre"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  height: '55px',
                  backgroundColor: 'var(--glass-bg)',
                  borderRadius: '16px',
                  paddingLeft: '16px',
                  paddingRight: '45px',
                  fontSize: '15px',
                  fontFamily: 'var(--font-inter)',
                  color: 'var(--secondary)',
                  border: '1px solid #E1E6F0',
                  outline: 'none',
                }}
              />
              <button
                type="button"
                onClick={() => setPasswordVisible(!passwordVisible)}
                style={{
                  position: 'absolute',
                  right: '16px',
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  color: 'var(--secondary)',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {passwordVisible ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>

            {/* Şifre Yeniden */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <input
                type={rePasswordVisible ? 'text' : 'password'}
                placeholder="Şifre Yeniden"
                value={rePassword}
                onChange={(e) => setRePassword(e.target.value)}
                style={{
                  width: '100%',
                  height: '55px',
                  backgroundColor: 'var(--glass-bg)',
                  borderRadius: '16px',
                  paddingLeft: '16px',
                  paddingRight: '45px',
                  fontSize: '15px',
                  fontFamily: 'var(--font-inter)',
                  color: 'var(--secondary)',
                  border: '1px solid #E1E6F0',
                  outline: 'none',
                }}
              />
              <button
                type="button"
                onClick={() => setRePasswordVisible(!rePasswordVisible)}
                style={{
                  position: 'absolute',
                  right: '16px',
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  color: 'var(--secondary)',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {rePasswordVisible ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>

            {/* Checkboxes */}
            <div style={{ margin: '10px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  cursor: 'pointer',
                }}
                onClick={() => setKvkkChecked(!kvkkChecked)}
              >
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '6px',
                    border: kvkkChecked ? '1px solid var(--primary)' : '1px solid var(--text-light)',
                    backgroundColor: kvkkChecked ? 'var(--primary)' : 'var(--glass-bg)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: '2px',
                    flexShrink: 0
                  }}
                >
                  {kvkkChecked && <FaCheck size={10} color="white" />}
                </div>
                <div style={{ color: 'var(--text-light)', fontFamily: 'var(--font-inter)', fontSize: '13px', lineHeight: '18px' }}>
                  <span 
                    style={{ color: 'var(--secondary)', fontWeight: '600', textDecoration: 'underline' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('KVKK');
                    }}
                  >
                    Aydınlatma ve KVKK
                  </span> metnini okudum ve kabul ediyorum.
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  cursor: 'pointer',
                }}
                onClick={() => setAgreementChecked(!agreementChecked)}
              >
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '6px',
                    border: agreementChecked ? '1px solid var(--primary)' : '1px solid var(--text-light)',
                    backgroundColor: agreementChecked ? 'var(--primary)' : 'var(--glass-bg)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: '2px',
                    flexShrink: 0
                  }}
                >
                  {agreementChecked && <FaCheck size={10} color="white" />}
                </div>
                <div style={{ color: 'var(--text-light)', fontFamily: 'var(--font-inter)', fontSize: '13px', lineHeight: '18px' }}>
                  Kullanıcı Sözleşmesini kabul ediyorum.
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div style={{ paddingBottom: '80px', marginTop: '10px' }}>
              <button
                type="submit"
                disabled={!isFormValid}
                onMouseDown={() => isFormValid && setIsPressed(true)}
                onMouseUp={() => isFormValid && setIsPressed(false)}
                onMouseLeave={() => isFormValid && setIsPressed(false)}
                style={{
                  width: '100%',
                  height: '55px',
                  borderRadius: '16px',
                  border: 'none',
                  fontSize: '20px',
                  fontFamily: 'var(--font-inter)',
                  fontWeight: '400',
                  color: isFormValid ? '#FFFFFF' : '#8A94A6',
                  backgroundColor: !isFormValid 
                    ? '#E1E6F0' 
                    : isPressed 
                      ? 'var(--primary-hover)' 
                      : 'var(--primary)',
                  cursor: isFormValid ? 'pointer' : 'not-allowed',
                  transition: 'all 0.2s ease',
                  boxShadow: !isFormValid 
                    ? '0px 4px 4px rgba(0, 0, 0, 0.05)' 
                    : isPressed 
                      ? '0px 10px 24px rgba(60, 242, 210, 0.25)' 
                      : '0px 6px 16px rgba(91, 117, 225, 0.22)',
                }}
              >
                Üyelik oluştur
              </button>
            </div>

          </form>
        </ScrollContainer>
      </div>
    </div>
  );
}

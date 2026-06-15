import React, { useState } from 'react';
import { useDevice } from '../context/DeviceContext';
import { FaEye, FaEyeSlash, FaApple, FaGoogle } from 'react-icons/fa6';

export default function LoginScreen() {
  const { navigate, handleLogin } = useDevice();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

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
          left: '12px',
          width: '100%',
          height: '260px',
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
        }}
      >
        {/* Title */}
        <h1
          style={{
            marginTop: '100px',
            marginLeft: '32px',
            fontFamily: 'var(--font-inter)',
            fontSize: '30px',
            fontWeight: '400',
            color: 'var(--secondary)',
            lineHeight: '36px',
            alignSelf: 'flex-start',
          }}
        >
          Giriş Yap
        </h1>

        {/* Form Content */}
        <div
          style={{
            width: '100%',
            marginTop: '43px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Email Input */}
          <div
            style={{
              width: '300px',
              position: 'relative',
              marginBottom: '20px',
            }}
          >
            <input
              type="email"
              placeholder="E-posta"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: 'var(--glass-bg)',
                border: '1px solid #E1E6F0',
                borderRadius: '16px',
                paddingLeft: '16px',
                paddingRight: '16px',
                fontSize: '15px',
                fontFamily: 'var(--font-inter)',
                color: 'var(--secondary)',
                outline: 'none',
              }}
            />
          </div>

          {/* Password Input */}
          <div
            style={{
              width: '300px',
              position: 'relative',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <input
              type={passwordVisible ? 'text' : 'password'}
              placeholder="Şifre"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: 'var(--glass-bg)',
                border: '1px solid #E1E6F0',
                borderRadius: '16px',
                paddingLeft: '16px',
                paddingRight: '45px',
                fontSize: '15px',
                fontFamily: 'var(--font-inter)',
                color: 'var(--secondary)',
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

          {/* Log In Action Button */}
          <div style={{ marginTop: '20px', width: '300px' }}>
            <button
              type="button"
              onMouseDown={() => setIsPressed(true)}
              onMouseUp={() => setIsPressed(false)}
              onMouseLeave={() => setIsPressed(false)}
              onClick={handleLogin}
              style={{
                width: '100%',
                height: '55px',
                borderRadius: '16px',
                border: 'none',
                fontSize: '20px',
                fontFamily: 'var(--font-inter)',
                fontWeight: '400',
                color: '#FFFFFF',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                backgroundColor: isPressed ? 'var(--primary-hover)' : 'var(--primary)',
                boxShadow: isPressed 
                  ? '0px 10px 24px rgba(60, 242, 210, 0.25)' 
                  : '0px 6px 16px rgba(91, 117, 225, 0.22)',
              }}
            >
              Giriş Yap
            </button>
          </div>

          {/* Forgot password Link */}
          <button
            type="button"
            onClick={() => navigate('ForgotPassword')}
            style={{
              marginTop: '27px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-inter)',
              fontSize: '18px',
              fontWeight: '400',
              color: 'var(--primary)',
              lineHeight: '24px',
              textAlign: 'center',
            }}
          >
            Şifremi unuttum
          </button>

          {/* Social Logins */}
          <div style={{ width: '300px', marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              type="button"
              onClick={handleLogin}
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: 'var(--social-btn-bg)',
                border: 'none',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                fontFamily: 'var(--font-inter)',
                fontSize: '16px',
                fontWeight: '500',
                color: 'var(--secondary)',
                cursor: 'pointer',
              }}
            >
              <FaApple size={20} color="var(--secondary)" />
              <span>Apple ile Giriş</span>
            </button>

            <button
              type="button"
              onClick={handleLogin}
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: 'var(--social-btn-bg)',
                border: 'none',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                fontFamily: 'var(--font-inter)',
                fontSize: '16px',
                fontWeight: '500',
                color: 'var(--secondary)',
                cursor: 'pointer',
              }}
            >
              <FaGoogle size={18} color="var(--secondary)" />
              <span>Google ile Giriş</span>
            </button>
          </div>

          {/* Sign Up Link */}
          <button
            type="button"
            onClick={() => navigate('Register')}
            style={{
              marginTop: '25px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-inter)',
              fontSize: '16px',
              fontWeight: '500',
              color: 'var(--secondary)',
              marginBottom: '20px',
            }}
          >
            Kayıt Ol
          </button>

        </div>
      </div>
    </div>
  );
}

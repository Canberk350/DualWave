import React, { useState } from 'react';
import { useDevice } from '../context/DeviceContext';

export default function RegisterSuccessScreen() {
  const { navigate, firstName, lastName } = useDevice();
  const [isPressed, setIsPressed] = useState(false);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: 'var(--bg-darker)',
        padding: '80px 20px 40px 20px',
        justifyContent: 'space-between',
        position: 'relative',
        boxSizing: 'border-box'
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
        {/* Title */}
        <h1
          style={{
            marginTop: '40px',
            fontFamily: 'var(--font-inter)',
            fontSize: '30px',
            fontWeight: '400',
            color: 'var(--secondary)',
            lineHeight: '36px',
            textAlign: 'center',
            marginBottom: '10px',
          }}
        >
          Hesap Oluşturuldu
        </h1>

        {/* Description */}
        <p
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '18px',
            fontWeight: '400',
            color: '#667085',
            lineHeight: '24px',
            textAlign: 'center',
            padding: '0 20px',
            marginBottom: '30px',
          }}
        >
          {firstName} {lastName}
        </p>

        {/* Success Illustration */}
        <img
          src="/assets/register_success.png"
          alt="Success Illustration"
          style={{
            marginTop: '24px',
            width: '220px',
            height: '220px',
            objectFit: 'contain',
          }}
        />
      </div>

      {/* Action Button */}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center', paddingBottom: '40px' }}>
        <button
          type="button"
          onMouseDown={() => setIsPressed(true)}
          onMouseUp={() => setIsPressed(false)}
          onMouseLeave={() => setIsPressed(false)}
          onClick={() => navigate('Login')}
          style={{
            width: '300px',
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
          Devam Et
        </button>
      </div>
    </div>
  );
}

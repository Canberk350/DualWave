import React from 'react';

export default function CustomSwitch({ value, onValueChange }) {
  return (
    <button
      type="button"
      onClick={() => onValueChange && onValueChange(!value)}
      style={{
        width: '52px',
        height: '28px',
        borderRadius: '100px',
        padding: '2px',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer',
        transition: 'background-color 0.25s ease',
        backgroundColor: value ? 'var(--teal)' : 'var(--text-light)',
        outline: 'none',
        position: 'relative'
      }}
    >
      <div
        style={{
          width: '24px',
          height: '24px',
          backgroundColor: '#FFFFFF',
          borderRadius: '50%',
          boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.2)',
          transition: 'transform 0.25s ease',
          transform: value ? 'translateX(24px)' : 'translateX(0px)',
        }}
      />
    </button>
  );
}

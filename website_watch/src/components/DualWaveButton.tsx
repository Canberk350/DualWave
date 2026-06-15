import React, { useState } from 'react';
import { colors } from '../theme';

type DualWaveButtonProps = {
  title: string;
  subtitle: string;
  isSelected: boolean;
  iconSrc?: string;
  width?: string;
  height?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

export default function DualWaveButton({
  title,
  subtitle,
  isSelected,
  iconSrc,
  width = '248px',
  height = '68px',
  onClick
}: DualWaveButtonProps) {
  const [isPressed, setIsPressed] = useState(false);

  const bgColor = isPressed
    ? '#2fb0a0'
    : isSelected
      ? colors.selectedButtonColor
      : colors.normalButtonColor;

  const scale = isPressed ? 0.95 : isSelected ? 1.05 : 1.0;

  const iconFilter = isSelected
    ? 'brightness(0) saturate(100%) invert(6%) sepia(23%) saturate(3025%) hue-rotate(193deg) brightness(96%) contrast(98%)' // #0a1020
    : 'brightness(0) saturate(100%) invert(84%) sepia(35%) saturate(1478%) hue-rotate(113deg) brightness(101%) contrast(92%)'; // #3cf2d2

  return (
    <button
      onClick={onClick}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      onTouchStart={() => setIsPressed(true)}
      onTouchEnd={() => setIsPressed(false)}
      style={{
        width,
        height,
        margin: '4px 0',
        backgroundColor: bgColor,
        borderRadius: '8px',
        border: 'none',
        transform: `scale(${scale})`,
        transition: 'transform 0.1s ease, background-color 0.2s ease',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        padding: '0 12px',
        boxSizing: 'border-box',
        outline: 'none'
      }}
    >
      <div style={{ width: '28px', height: '28px', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
        {/* Make sure to pass a valid image path or SVG component to iconSrc */}
        {iconSrc && <img src={iconSrc} alt="" style={{ width: '100%', height: '100%', filter: iconFilter }} />}
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        marginLeft: '12px',
        overflow: 'hidden'
      }}>
        <span style={{
          fontFamily: 'sans-serif',
          fontSize: '17px',
          fontWeight: 400,
          color: isSelected ? '#0a1020' : colors.textColor,
          letterSpacing: '-0.01px',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          width: '100%',
          textAlign: 'left'
        }}>
          {title}
        </span>
        <span style={{
          fontSize: '10px',
          fontWeight: 400,
          color: isSelected ? 'rgba(10, 16, 32, 0.7)' : colors.subtitleColor,
          letterSpacing: '-0.01px',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          width: '100%',
          textAlign: 'left'
        }}>
          {subtitle}
        </span>
      </div>
    </button>
  );
}
import React from 'react';
import { radii, spacing, colors } from '../theme/tokens';

const fallbackBackgrounds = ['#FFC14D', '#FF8A65', '#F76E8E'];

const FallbackAvatar = ({ size }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      alignItems: 'center',
      justifyContent: 'center',
      background: fallbackBackgrounds[0],
      display: 'flex',
    }}
  >
    <span style={{ color: colors.white, fontWeight: '700', fontSize: 25 }}>A</span>
  </div>
);

export const Avatar = ({ uri, size = 64, ring = false }) => {
  const innerSize = ring ? size - 6 : size;
  const hasUri = Boolean(uri);

  const core = hasUri ? (
    <img
      src={uri}
      alt="Avatar"
      style={{
        width: innerSize,
        height: innerSize,
        borderRadius: '50%',
        border: '1px solid black',
        objectFit: 'cover',
      }}
    />
  ) : (
    <FallbackAvatar size={innerSize} />
  );

  if (!ring) {
    return (
      <div style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        display: 'inline-block'
      }}>
        {core}
      </div>
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        padding: spacing.xs,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #FFC14D, #FF8A65, #F76E8E)',
        alignItems: 'center',
        justifyContent: 'center',
        display: 'flex',
      }}
    >
      <div
        style={{
          width: innerSize,
          height: innerSize,
          borderRadius: '50%',
          overflow: 'hidden',
          backgroundColor: 'rgba(0,0,0,0.4)',
        }}
      >
        {core}
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { useAppTheme } from '../theme/ThemeProvider.jsx';
import { colors, radii, spacing } from '../theme/tokens';

const gradientMap = {
  primary: 'linear-gradient(135deg, #FFC14D, #FF8A65, #F76E8E)',
  subtle: 'linear-gradient(135deg, rgba(255, 138, 101, 0.7), rgba(247, 110, 142, 0.85))',
};

export const Button = ({
  title,
  onClick,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  accessory,
}) => {
  const theme = useAppTheme();
  const [pressed, setPressed] = useState(false);

  const content = (
    <div
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: spacing.lg,
        paddingBottom: spacing.lg,
        paddingLeft: spacing.xl,
        paddingRight: spacing.xl,
        borderRadius: radii.pill,
        gap: spacing.md,
        //display: 'flex',
        padding: spacing.lg,
      }}
    >
      {loading ? (
        <div style={{ color: colors.white }}>Loading...</div>
      ) : (
        <>
          <span
            style={{
              color: variant === 'ghost' ? theme.text : colors.white,
              fontWeight: '600',
              fontSize: 16,
            }}
          >
            {title}
          </span>
          {accessory}
        </>
      )}
    </div>
  );

  return (
    <button
      onClick={onPress}
      disabled={disabled || loading}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      style={{
        opacity: pressed ? 0.9 : 1,
        border: variant === 'ghost' ? `1px solid ${theme.border}` : 'none',
        outline: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        borderRadius: radii.pill,
        background: variant === 'primary' ? gradientMap.primary :
                   variant === 'subtle' ? gradientMap.subtle :
                   'transparent',
        ...style,
      }}
    >
      {content}
    </button>
  );
};
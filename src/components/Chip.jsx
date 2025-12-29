import React from 'react';
import { useAppTheme } from '../theme/ThemeProvider.jsx';
import { colors, radii, spacing } from '../theme/tokens';

export const Chip = ({ label, active = false, onPress, style }) => {
  const theme = useAppTheme();
  return (
    <button
      onClick={onPress}
      style={{
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.sm,
        borderRadius: radii.chip,
        backgroundColor: active ? colors.peach : theme.card,
        border: `1px solid ${active ? colors.blush : theme.border}`,
        outline: 'none',
        cursor: 'pointer',
        opacity: 1,
        ...style,
      }}
    >
      <span
        style={{
          color: active ? colors.white : theme.text,
          fontWeight: active ? '600' : '500',
          fontSize: 14,
        }}
      >
        {label}
      </span>
    </button>
  );
};
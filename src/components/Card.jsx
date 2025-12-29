import React from 'react';
import { useAppTheme } from '../theme/ThemeProvider.jsx';
import { radii, spacing } from '../theme/tokens';
import { shadowForPlatform } from '../theme/shadows';

export const Card = ({ children, style }) => {
  const theme = useAppTheme();
  return (
    <div
      style={{
        backgroundColor: theme.card,
        borderRadius: radii.card,
        padding: spacing.xl,
        border: `1px solid ${theme.border}`,
        ...shadowForPlatform,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
import React from 'react';
import { useAppTheme } from '../theme/ThemeProvider.jsx';
import { radii, spacing } from '../theme/tokens';

export const Input = React.forwardRef(({ label, error, style, ...props }, ref) => {
  const theme = useAppTheme();
  return (
    <div style={{ width: '100%' }}>
      {label && (
        <label style={{
          color: theme.subText,
          marginBottom: spacing.sm,
          fontWeight: '500',
          display: 'block',
          textAlign: 'left',
        }}>
          {label}
        </label>
      )}
      <input
        ref={ref}
        placeholderTextColor={theme.subText}
        style={{
          backgroundColor: theme.card,
          borderRadius: radii.input,
          padding: spacing.lg,
          borderWidth: 1,
          borderStyle: 'solid',
          borderColor: error ? '#FF5A5F' : theme.border,
          color: theme.text,
          fontSize: 16,
          outline: 'none',
          width: '100%',
          ...style,
        }}
        {...props}
      />
      {error && (
        <span style={{
          color: '#FF5A5F',
          marginTop: spacing.xs,
          fontSize: 12,
          display: 'block'
        }}>
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
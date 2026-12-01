import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { useAppTheme } from '../hooks/reduxHooks';
import { AppIcon } from './AppIcon';

interface FormInputProps extends TextInputProps {
  label: string;
  iconName: string;
  error?: string;
  isPassword?: boolean;
}

export function FormInput({
  label,
  iconName,
  error,
  isPassword = false,
  ...textInputProps
}: FormInputProps) {
  const theme = useAppTheme();
  const [hidePassword, setHidePassword] = useState(isPassword);

  return (
    <View style={styles.wrapper}>
      <Text
        style={[
          theme.typography.bodySmall,
          styles.label,
          { color: theme.colors.textPrimary },
        ]}
      >
        {label}
      </Text>

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.colors.surface,
            borderColor: error ? theme.colors.error : theme.colors.border,
            borderRadius: theme.borderRadius.md,
            minHeight: theme.touchTarget.minSize,
            paddingHorizontal: theme.spacing.md,
          },
        ]}
      >
        <AppIcon
          name={iconName}
          size={18}
          color={error ? theme.colors.error : theme.colors.textSecondary}
        />

        <TextInput
          {...textInputProps}
          secureTextEntry={hidePassword}
          placeholderTextColor={theme.colors.textSecondary}
          style={[
            theme.typography.body,
            styles.input,
            {
              color: theme.colors.textPrimary,
              marginLeft: theme.spacing.sm,
            },
          ]}
        />

        {isPassword ? (
          <Pressable
            onPress={() => setHidePassword(prev => !prev)}
            accessibilityLabel={hidePassword ? 'Show password' : 'Hide password'}
            style={[
              styles.eyeButton,
              {
                minWidth: theme.touchTarget.minSize,
                minHeight: theme.touchTarget.minSize,
              },
            ]}
          >
            <AppIcon
              name={hidePassword ? 'eye' : 'eye-off'}
              size={18}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>

      {error ? (
        <View style={[styles.errorRow, { marginTop: theme.spacing.xs }]}>
          <AppIcon name="alert-circle" size={14} color={theme.colors.error} />
          <Text
            style={[
              theme.typography.caption,
              { color: theme.colors.error, marginLeft: theme.spacing.xs },
            ]}
          >
            {error}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontWeight: '600',
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.25,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
  },
  eyeButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -12,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../app/navigation/types';
import { AppIcon } from '../../../shared/components/AppIcon';
import { FormInput } from '../../../shared/components/FormInput';
import {
  useAppDispatch,
  useAppSelector,
  useAppTheme,
} from '../../../shared/hooks/reduxHooks';
import { toggleAndPersistTheme } from '../../../shared/theme/themeSlice';
import { LoginFormValues, loginSchema } from '../authSchema';
import { clearAuthError, loginThunk } from '../authSlice';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const theme = useAppTheme();
  const dispatch = useAppDispatch();
  const { isLoading, error: authError } = useAppSelector(state => state.auth);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const onSubmit = (values: LoginFormValues) => {
    dispatch(loginThunk(values));
  };

  const fillDemoUser = () => {
    setValue('username', 'emilys', { shouldValidate: true });
    setValue('password', 'emilyspass', { shouldValidate: true });
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { padding: theme.spacing.lg },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topBar}>
          <Pressable
            onPress={() => dispatch(toggleAndPersistTheme(!theme.isDark))}
            accessibilityLabel="Toggle dark mode"
            style={[
              styles.iconButton,
              {
                minWidth: theme.touchTarget.minSize,
                minHeight: theme.touchTarget.minSize,
                backgroundColor: theme.colors.surface,
                borderRadius: theme.borderRadius.full,
              },
            ]}
          >
            <AppIcon
              name={theme.isDark ? 'sun' : 'moon'}
              size={20}
              color={theme.colors.textPrimary}
            />
          </Pressable>
        </View>

        <View style={styles.brandSection}>
          <View
            style={[
              styles.logoCircle,
              { backgroundColor: theme.colors.primary },
            ]}
          >
            <AppIcon
              name="activity"
              size={30}
              color={theme.colors.primaryContrast}
            />
          </View>
          <Text
            style={[
              theme.typography.h1,
              { color: theme.colors.textPrimary, marginTop: theme.spacing.md },
            ]}
          >
            Scoreline
          </Text>
          <Text
            style={[
              theme.typography.bodySmall,
              { color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
            ]}
          >
            Every team. Every league. One feed.
          </Text>
        </View>

        <View style={styles.headerText}>
          <Text
            style={[theme.typography.h2, { color: theme.colors.textPrimary }]}
          >
            Welcome back
          </Text>
          <Text
            style={[
              theme.typography.bodySmall,
              { color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
            ]}
          >
            Log in to follow your teams.
          </Text>
        </View>

        {authError ? (
          <View
            style={[
              styles.apiErrorBox,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.error,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.md,
                marginBottom: theme.spacing.md,
              },
            ]}
          >
            <AppIcon name="alert-triangle" size={18} color={theme.colors.error} />
            <Text
              style={[
                theme.typography.bodySmall,
                styles.flex,
                {
                  color: theme.colors.error,
                  marginLeft: theme.spacing.sm,
                },
              ]}
            >
              {authError}
            </Text>
          </View>
        ) : null}

        <Controller
          control={control}
          name="username"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormInput
              label="Username"
              iconName="user"
              placeholder="Enter your username"
              autoCapitalize="none"
              autoCorrect={false}
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={errors.username?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormInput
              label="Password"
              iconName="lock"
              placeholder="Enter your password"
              isPassword
              autoCapitalize="none"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={errors.password?.message}
            />
          )}
        />

        <Pressable
          onPress={() => handleSubmit(onSubmit)()}
          disabled={isLoading}
          style={[
            styles.primaryButton,
            isLoading && styles.buttonDisabled,
            {
              backgroundColor: theme.colors.primary,
              borderRadius: theme.borderRadius.md,
              minHeight: theme.touchTarget.minSize,
              marginTop: theme.spacing.sm,
            },
          ]}
        >
          {isLoading ? (
            <ActivityIndicator color={theme.colors.primaryContrast} />
          ) : (
            <Text
              style={[
                theme.typography.button,
                { color: theme.colors.primaryContrast },
              ]}
            >
              Log in
            </Text>
          )}
        </Pressable>

        <Pressable
          onPress={fillDemoUser}
          style={[
            styles.demoButton,
            {
              minHeight: theme.touchTarget.minSize,
              marginTop: theme.spacing.sm,
              borderColor: theme.colors.border,
              borderRadius: theme.borderRadius.md,
            },
          ]}
        >
          <Text
            style={[
              theme.typography.bodySmall,
              { color: theme.colors.textSecondary },
            ]}
          >
            Fill Demo Account (emilys)
          </Text>
        </Pressable>

        <View style={[styles.footerRow, { marginTop: theme.spacing.lg }]}>
          <Text
            style={[
              theme.typography.bodySmall,
              { color: theme.colors.textSecondary },
            ]}
          >
            Don&apos;t have an account?{' '}
          </Text>
          <Pressable
            onPress={() => navigation.navigate('Register')}
            style={[styles.linkTouch, { minHeight: theme.touchTarget.minSize }]}
          >
            <Text
              style={[
                theme.typography.bodySmall,
                styles.linkText,
                { color: theme.colors.primary },
              ]}
            >
              Sign up
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  iconButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandSection: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    marginBottom: 20,
  },
  apiErrorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  primaryButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  demoButton: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  linkTouch: {
    justifyContent: 'center',
  },
  linkText: {
    fontWeight: '600',
  },
});

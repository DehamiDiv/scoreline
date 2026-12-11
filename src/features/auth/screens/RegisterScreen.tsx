import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  Alert,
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
import { ScorelineLogo } from '../../../shared/components/ScorelineLogo';
import {
  useAppDispatch,
  useAppSelector,
  useAppTheme,
} from '../../../shared/hooks/reduxHooks';
import { RegisterFormValues, registerSchema } from '../authSchema';
import { clearAuthError, registerThunk } from '../authSlice';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const theme = useAppTheme();
  const dispatch = useAppDispatch();
  const { isLoading, error: authError } = useAppSelector(state => state.auth);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const onSubmit = async (values: RegisterFormValues) => {
    const result = await dispatch(registerThunk(values));
    if (registerThunk.fulfilled.match(result)) {
      navigation.navigate('Login');
      Alert.alert(
        'Account created',
        'Your account was registered. Please sign in with your credentials.',
      );
    }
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
        <View style={styles.brandSection}>
          <ScorelineLogo size="md" />
          <Text
            style={[
              theme.typography.h2,
              { color: theme.colors.textPrimary, marginTop: theme.spacing.md },
            ]}
          >
            Create your account
          </Text>
          <Text
            style={[
              theme.typography.bodySmall,
              { color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
            ]}
          >
            Join to save teams you love.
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
          name="firstName"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormInput
              label="First name"
              iconName="smile"
              placeholder="Alex"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={errors.firstName?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="lastName"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormInput
              label="Last name"
              iconName="user"
              placeholder="Morgan"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={errors.lastName?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="username"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormInput
              label="Username"
              iconName="at-sign"
              placeholder="alexm"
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
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <FormInput
              label="Email"
              iconName="mail"
              placeholder="alex@mail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={errors.email?.message}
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
              placeholder="Minimum 8 characters"
              isPassword
              autoCapitalize="none"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={errors.password?.message}
            />
          )}
        />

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
              Create Account
            </Text>
          )}
        </Pressable>

        <View style={[styles.footerRow, { marginTop: theme.spacing.lg }]}>
          <Text
            style={[
              theme.typography.bodySmall,
              { color: theme.colors.textSecondary },
            ]}
          >
            Already have an account?{' '}
          </Text>
          <Pressable
            onPress={() => navigation.navigate('Login')}
            style={[styles.linkTouch, { minHeight: theme.touchTarget.minSize }]}
          >
            <Text
              style={[
                theme.typography.bodySmall,
                styles.linkText,
                { color: theme.colors.primary },
              ]}
            >
              Log in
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
  brandSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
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

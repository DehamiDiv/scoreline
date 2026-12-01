import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../app/navigation/types';
import { useAppTheme } from '../../../shared/hooks/reduxHooks';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const theme = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background, padding: theme.spacing.lg },
      ]}
    >
      <Text style={[theme.typography.h1, { color: theme.colors.textPrimary }]}>
        Create Account
      </Text>
      <Text
        style={[
          theme.typography.body,
          { color: theme.colors.textSecondary, marginTop: theme.spacing.sm },
        ]}
      >
        Register Screen (Step 4 will add DummyJSON + Validation)
      </Text>

      <Pressable
        onPress={() => navigation.navigate('Login')}
        style={[
          styles.linkButton,
          { minHeight: theme.touchTarget.minSize, marginTop: theme.spacing.lg },
        ]}
      >
        <Text style={[theme.typography.button, { color: theme.colors.primary }]}>
          Back to Login
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  linkButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

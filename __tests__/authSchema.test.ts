import { loginSchema, registerSchema } from '../src/features/auth/authSchema';

describe('Auth validation schemas', () => {
  test('loginSchema accepts valid credentials', () => {
    const result = loginSchema.safeParse({
      username: 'emilys',
      password: 'emilyspass',
    });
    expect(result.success).toBe(true);
  });

  test('loginSchema rejects empty username and short password', () => {
    const result = loginSchema.safeParse({
      username: '',
      password: '123',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const messages = result.error.issues.map(issue => issue.message);
      expect(messages).toContain('Username is required');
      expect(messages).toContain('Password must be at least 6 characters');
    }
  });

  test('registerSchema rejects invalid email and accepts valid payload', () => {
    const invalid = registerSchema.safeParse({
      firstName: 'Alex',
      lastName: 'Morgan',
      username: 'alexm',
      email: 'not-an-email',
      password: 'password123',
    });
    expect(invalid.success).toBe(false);

    const valid = registerSchema.safeParse({
      firstName: 'Alex',
      lastName: 'Morgan',
      username: 'alexm',
      email: 'alex@mail.com',
      password: 'password123',
    });
    expect(valid.success).toBe(true);
  });
});

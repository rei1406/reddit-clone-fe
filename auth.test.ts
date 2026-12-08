import { expect, test } from 'bun:test';
import { passwordError, passwordStrength } from './src/lib/auth';

test('passwordStrength reports levels by length and variety', () => {
	expect(passwordStrength('')).toMatchObject({ score: 0, label: 'Use at least 8 characters' });
	expect(passwordStrength('short')).toMatchObject({ score: 0, label: 'Too weak' });
	expect(passwordStrength('abcdefgh')).toMatchObject({ score: 1, label: 'Weak' });
	expect(passwordStrength('Abcdefgh')).toMatchObject({ score: 2, label: 'Fair' });
	expect(passwordStrength('Abcdefgh1')).toMatchObject({ score: 3, label: 'Good' });
	expect(passwordStrength('Abcdefgh1!')).toMatchObject({ score: 4, label: 'Strong' });
});

test('passwordError only blocks an empty password', () => {
	expect(passwordError('Abcdefg1!')).toBeUndefined();
	expect(passwordError('weak')).toBeUndefined();
	expect(passwordError('')).toBe('Password is required.');
});
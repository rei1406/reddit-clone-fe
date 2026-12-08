export type PasswordStrength = {
	score: 0 | 1 | 2 | 3 | 4;
	label: string;
	percent: number;
};

export type PasswordCheck = { label: string; met: boolean };

const LABELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'] as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function passwordChecks(password: string): PasswordCheck[] {
	return [
		{ label: 'At least 8 characters', met: password.length >= 8 },
		{ label: 'One uppercase letter', met: /[A-Z]/.test(password) },
		{ label: 'One number', met: /\d/.test(password) },
		{ label: 'One special character', met: /[^A-Za-z0-9]/.test(password) }
	];
}

export function passwordStrength(password: string): PasswordStrength {
	if (password.length === 0) {
		return { score: 0, label: 'Use at least 8 characters', percent: 0 };
	}
	const score = passwordChecks(password).filter((check) => check.met)
		.length as PasswordStrength['score'];

	return { score, label: LABELS[score], percent: score * 25 };
}

export function emailError(value: string): string | undefined {
	const email = value.trim();
	if (!email) return 'Email is required.';
	if (!EMAIL.test(email)) return 'Enter a valid email address.';
}

// Strength rules live in the checklist/bar; the form only blocks an empty password.
export function passwordError(value: string): string | undefined {
	if (!value) return 'Password is required.';
}

export function usernameError(value: string): string | undefined {
	if (!value.trim()) return 'Username is required.';
	if (value.trim().length < 3) return 'Username must be at least 3 characters.';
}
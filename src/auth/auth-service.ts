import { tabStore } from "@/storage/browser-store";
import { useStoredValue } from "@/storage/use-stored-value";
import { DEMO_REPORTERS, userRepository, type User } from "@/storage/user-repository";
import { hashPassword } from "./password";

const SESSION_KEY = "newsroom.session";
const MINIMUM_PASSWORD_LENGTH = 8;

export type AuthResult = { error: string } | { user: User };

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function startSession(user: User): AuthResult {
  tabStore.write(SESSION_KEY, user.email);
  return { user };
}

export async function register(name: string, email: string, password: string): Promise<AuthResult> {
  const normalizedEmail = normalizeEmail(email);

  if (name.trim() === "") {
    return { error: "El nombre es obligatorio." };
  }
  if (password.length < MINIMUM_PASSWORD_LENGTH) {
    return { error: `La contraseña debe tener al menos ${MINIMUM_PASSWORD_LENGTH} caracteres.` };
  }
  if (userRepository.findByEmail(normalizedEmail)) {
    return { error: "Ya existe un reportero con ese correo." };
  }

  const user: User = {
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: await hashPassword(password),
  };
  userRepository.add(user);
  return startSession(user);
}

export async function login(email: string, password: string): Promise<AuthResult> {
  const user = userRepository.findByEmail(normalizeEmail(email));
  const passwordHash = await hashPassword(password);

  if (!user || user.passwordHash !== passwordHash) {
    return { error: "Correo o contraseña incorrectos." };
  }
  return startSession(user);
}

export function loginAsDemoReporter(email: string): AuthResult {
  const isDemoReporter = DEMO_REPORTERS.some((reporter) => reporter.email === email);
  const user = userRepository.findByEmail(email);

  if (!isDemoReporter || !user) {
    return { error: "Ese reportero de demostración no existe." };
  }
  return startSession(user);
}

export function logout(): void {
  tabStore.remove(SESSION_KEY);
}

export function useCurrentUser(): User | undefined {
  const email = useStoredValue<string | null>(tabStore, SESSION_KEY, null);
  return email === null ? undefined : userRepository.findByEmail(email);
}

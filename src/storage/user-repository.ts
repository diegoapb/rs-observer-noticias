import { persistentStore } from "./browser-store";

export type User = {
  name: string;
  email: string;
  passwordHash: string;
};

const USERS_KEY = "newsroom.users";
const DEMO_PASSWORD_HASH = "0c0080a0a251b0bbcc3eeb435f8846ede77723a007750c07ecce198284e90ef8";

export const DEMO_REPORTERS: User[] = [1, 2, 3, 4].map((number) => ({
  name: `Reportero ${number}`,
  email: `reportero${number}@noticias.dev`,
  passwordHash: DEMO_PASSWORD_HASH,
}));

export const userRepository = {
  findAll(): User[] {
    return persistentStore.read(USERS_KEY, DEMO_REPORTERS);
  },

  findByEmail(email: string): User | undefined {
    return userRepository.findAll().find((user) => user.email === email);
  },

  add(user: User): void {
    persistentStore.write(USERS_KEY, [...userRepository.findAll(), user]);
  },
};

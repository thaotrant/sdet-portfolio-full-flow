import { randomUUID } from 'node:crypto';

export function createRegistrationData(): {
  username: string;
  email: string;
  password: string;
} {
  const username = `test_${randomUUID().replace(/-/g, '')}`;

  return {
    username,
    email: `${username}@example.invalid`,
    password: `Test-${randomUUID()}-1a!`,
  };
}

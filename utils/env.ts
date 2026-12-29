export function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (value === undefined || value.trim() === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getLoginCredentials(): { email: string; password: string } {
  return {
    email: getRequiredEnv('CONDUIT_EMAIL'),
    password: getRequiredEnv('CONDUIT_PASSWORD'),
  };
}

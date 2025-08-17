export function isAuthorized(authHeader?: string | null) {
  const token = authHeader?.split("Bearer ")[1]?.trim();
  return token && process.env.ADMIN_PASSWORD && token === process.env.ADMIN_PASSWORD;
}

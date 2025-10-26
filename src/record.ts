// Record<K, T> створює об'єкт,
// де кожен ключ (K) має значення типу (T)

type Role = "admin" | "user" | "guest";

interface Permissions {
  canRead: boolean;
  canWrite: boolean;
}

const accessMap: Record<Role, Permissions> = {
  admin: { canRead: true, canWrite: true },
  user: { canRead: true, canWrite: false },
  guest: { canRead: false, canWrite: false },
};

interface User {
  id: number;
  username: string;
  email: string;
  isAdmin: boolean;
  isActive: boolean;
}

type UserPreview = Pick<User, "username" | "email">;

const preview: UserPreview = {
  username: "Romanna",
  email: "roma@mail.com",
};

type NewUser = Omit<User, "id" | "isActive">;

const newUser: NewUser = {
  username: "Anna",
  email: "anna@mail.com",
  isAdmin: false,
};

function updateUser(userId: number, updates: Partial<User>): void {
  console.log(`Updating user ${userId}:`, updates);
}
updateUser(1, { email: "new@mail.com" });
updateUser(2, { isActive: false, username: "Lili" });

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

function getUserSummary(user: User): Pick<User, "username" | "email"> {
  return {
    username: user.username,
    email: user.email,
  };
}

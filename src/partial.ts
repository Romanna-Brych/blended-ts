// Робить усі властивості необов’язковими

interface User {
  id: number;
  username: string;
  email: string;
  isAdmin: boolean;
}

function updateUser(id: number, updates: Partial<User>): void {
  console.log(`Updating user ${id}`, updates);
}

updateUser(1, { username: "Lili", isAdmin: false });

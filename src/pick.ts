// Pick < T, K > створює новий тип,
//     вибираючи лише певні властивості з іншого типу.

interface User {
  id: number;
  username: string;
  email: string;
  isAdmin: boolean;
}

type UserPreview = Pick<User, "username" | "email">;

const preview: UserPreview = {
  username: "Romanna",
  email: "roma@mail.com",
};

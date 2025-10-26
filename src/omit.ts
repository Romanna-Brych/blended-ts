// Omit<T, K> створює новий тип,
// виключаючи вказані властивості (K) із
//  початкового типу (T).

interface User {
  id: number;
  username: string;
  email: string;
  isAdmin: boolean;
}

type NewUser = Omit<User, "id">;

const newUser: NewUser = {
  username: "Anna",
  email: "anna@mail.com",
  isAdmin: false,
};

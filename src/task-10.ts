interface User {
  id: number;
  name: string;
}

const users: string[] = ["alice", "bob", "charlie"];

function toUserObjects(arr: string[]): User[] {
  return arr.map((user, index) => {
    return { id: index + 1, name: user };
  });
}
console.log(toUserObjects(users));

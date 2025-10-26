enum Role {
  Admin,
  User,
  Guest,
}

function getPermissions(role: Role): string[] {
  switch (role) {
    case Role.Admin:
      return ["create", "read", "update", "delete"];
    case Role.Guest:
      return ["read", "update"];
    case Role.User:
      return ["read"];
    default:
      return [];
  }
}

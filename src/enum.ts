// type UserRoles = "admin" | "Editor" | "viewer";

enum UserRoles  {
  Admin = "Admin",
  Editor = "Editor",
  Viewer = "Viewer"
}

const canEdit = (role: UserRoles) => {
  if(role === UserRoles.Admin || role === UserRoles.Editor ) {
    return true;
  }
   else return false;
}

const isEditPersmissable = canEdit(UserRoles.Admin);
console.log(isEditPersmissable)
// as const Assertiion

// enum UserRoles  {
//   Admin = "Admin",
//   Editor = "Editor",
//   Viewer = "Viewer"
// }


const UserRoles = {
  Admin: "ADMIN",
  Editor: "EDITOR",
  Viewer: "VIEWER"
} as const;

// UserRoles.Admin = "Mon chacche"



const canEdit = (role:    typeof UserRoles [keyof typeof UserRoles]) => {
  if(role === UserRoles.Admin || role === UserRoles.Editor ) {
    return true;
  }
   else return false;
}

const isEditPersmissable = canEdit(UserRoles.Admin);
console.log(isEditPersmissable)
// as const Assertiion
// enum UserRoles  {
//   Admin = "Admin",
//   Editor = "Editor",
//   Viewer = "Viewer"
// }
var UserRoles = {
    Admin: "Admin",
    Editor: "Editor",
    Viewer: "Viewer"
};
// UserRoles.Admin = "Mon chacche"
var canEdit = function (role) {
    if (role === UserRoles.Admin || role === UserRoles.Editor) {
        return true;
    }
    else
        return false;
};
var isEditPersmissable = canEdit(UserRoles.Admin);
console.log(isEditPersmissable);

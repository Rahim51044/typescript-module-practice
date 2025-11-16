const user = {
  id: 123,
  name: {
    firstName: 'md',
    middleName: 'Abdur',
    lastName: 'Rahim'
  },
  Gender: 'Male',
  FavouriteColor: 'Blue'
}


const {FavouriteColor: myFavouriteColor, name:{middleName: myMiddleName}} = user;

// console.log(myFavouriteColor, myMiddleName)

const friends = ['korim', 'rahim', 'momin'];

const [, , myBestFriend] = friends



console.log(myBestFriend)
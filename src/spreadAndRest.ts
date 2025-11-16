const friends = ["rahim", "Korim"];

const schollFriends = ['pintu', 'chintu', 'bulbul'];

const collegeFriends = ['Mr. Smart', 'mr very', 'very smart']


friends.push(...schollFriends);
friends.push(...collegeFriends)

// console.log(friends)


const user = {name: "Rahim", phoneNo: "0174052511"};

const otherinfo = {hoby: "outing", favouriteColor: "Blue"};

const userInfo = {...user, ...otherinfo};

// console.log(userInfo)

const sendInvite = (...friends: string[]) => {
  friends.forEach((friend: string) => {
    console.log(`send invitation to ${friend}`)
  })
}

sendInvite('chintu', 'mintu', 'bulbul', 'chulbul', 'rahim')
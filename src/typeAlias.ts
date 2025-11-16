type User = {
  id: number;
  name: {
    firstName: string;
    lastName: string;
  };
  gender: 'male' | 'female';
  contactNo: string;
  address: {
    division: string;
    city: string
  }
}


const user1: User 
= {
id: 123,
name: {
  firstName: 'Abdur',
  lastName: 'rahim'
},
gender: 'male',
contactNo: '01408343087',
address: {
  division: 'Mymensignho',
  city: 'Sherpur'
}
}


const user2: User 
= {
id: 124,
name: {
  firstName: 'Mst',
  lastName: 'Farzana'
},
gender: 'female',
contactNo: '019999',
address: {
  division: 'Dhaka',
  city: 'Gazipur'
}
}


type IsAdmin = true;

const isAdmin: IsAdmin = true;

type Name = string;

const name: Name = 'Mr. Rahim'

type AddFunc = (num1: number, num2: number) => number

const add: AddFunc = (num1, num2) => num1 + num2;
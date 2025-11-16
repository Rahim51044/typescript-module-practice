type UserRoll = 'admin' | 'user'

const getDashboard = (role: UserRoll) => {
  if(role === 'admin') {
    return 'Admin Dashboard'
  }
  else if( role === 'user') {
    return 'User Dashboard'
  }
  else{
    return 'guest dashboard'
  }
}

getDashboard('guest')


// Intersection

type Employee = {
  id: string;
  name: string;
  phoneNo: string;
}

type Manager = {
  designation: string;
  teamSize: number;
}


type EmployeeManager = Employee & Manager;

const chowdhuryShaheb: EmployeeManager = {
id: '123',
name: 'Chowdhury Shaheb',
phoneNo: '0198888',
designation: 'Manager',
teamSize: 20
}
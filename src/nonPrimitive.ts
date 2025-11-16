let bazarList = ["eggs", "Milk", "Sugar"]

// bazarList.push(true)

let mixedarr : (string | number) [] = ["eggs", 12, "Milk", 1, "Sugar"]

mixedarr.push(35)


let destination : [string, string, number] = ["Dhaka", "chottogrsm", 3]



const user: {
  readonly organization: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  isMarried: boolean
}= {
  organization: "programming hero",
  firstName: 'Md',
  middleName: 'Abdur',
  lastName: 'Rahim',
  isMarried: true
}

user.organization = "Next Level Web Development"

console.log(user)
// Keyof type operator

type RichPeoplesvehicle = {
  car: string;
  bike: string;
  cng: string
}

type MyVehicle1 = "car" | "bike" | "cng";

type MyVehicle2 = keyof RichPeoplesvehicle;


const myVehicle: MyVehicle1 = 'bike'

type User = {
  id: number;
  name: string;
  address: {
    city: string;
  }
}
const user:User = {
  id: 123,
  name: "Rahim",
  address: {
    city: "ctg"
  }
}

// const myName = user["name"];
// const myId = user["id"];
// const myAddress = user["address"];

// console.log({myName, myId, myAddress})

const getPropertyFromObj = <X> (obj: X, key: keyof X) => {
  return obj[key]
}

// const result1 = getPropertyFromObj(user, "name");
// console.log(result1)

const product = {
  brand: "HP"
}

const result2 = getPropertyFromObj(product, "brand")


interface Developer <T, X = null> {
  name: string;
  salary: number;
  device:{
    brand: string;
    model: string;
    releasedYear: string;
  };
  smartWatch:T;
  bike?: X
}


interface BrandCharaWatch {
  heartRate: string;
  stopWatch: boolean;
}

interface AppleWatch {
   heartRate: string;
  callSupport: boolean;
  calculator: boolean;
  Aifeature: boolean;
}

const poorDeveloper: Developer<BrandCharaWatch, {
  brand: 'Yamaha', engineCapacity: '200cc'
}> = {
  name: 'Mr Poor',
  salary: 20,
  device: {
    brand: 'Lenovo',
    model: 'A21',
    releasedYear: '2010'
  },
  smartWatch: {
    heartRate: '200',
    stopWatch: true
  }
}


const richDeveloper: Developer<AppleWatch> = {
  name: 'Mr Rich',
  salary: 100,
  device: {
    brand: 'hp',
    model: 'X35',
    releasedYear: '2050'
  },
  smartWatch: {
    heartRate: '200',
    callSupport: true,
    calculator: true,
    Aifeature: true
  },
  bike: null
}
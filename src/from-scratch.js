// Create callback functions for Higher-Order Functions:
const logEachValue = (values) => {
  values.forEach((value, index) => console.log(`Value: ${value}, index: ${index}.`))
};

const makePeopleHappy = (peoples) => {
  peoples.forEach((obj) => obj.isHappy = true);
}

const getEvenNumbers = (nums) => {
  return nums.filter((num) => num%2===0);
}

const doubleEveryNumber = (nums) => {
  return nums.map((num) => num*2);
}

const convertToBooleans = (arr) => {
  return arr.map((el) => {return Boolean(el);});
}

// Create your own Higher Order Functions:
const myForEach = (array, callback) => {
  for (const key of array) {
    callback(key);
  }
}

const myMap = (array, transform) => {
  const arr = [];
  for (const key of array) {
    arr.push(transform(key));
  }
  return arr;
}

const myFilter = (array, test) => {
  const arr = [];
  for (const key of array) {
    if (test(key)) {
      arr.push(key);
    }
  }
  return arr;
}

const myFind = (array, test) => {
  for (const key of array) {
    if (test(key)) {
      return key;
    }
  }
}

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};

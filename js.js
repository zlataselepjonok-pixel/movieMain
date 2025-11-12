const numberOfFilms = +prompt("How many films have you watched?", "");
const personalMovieDB = {
  count: numberOfFilms,
  movies: {},
  actors: {},
  genres: [],
  privat: false,
};

for (let i = 0; i < 2; i++) {
  const a = prompt("Name one of the last films you watched?", ""),
    b = prompt("How would you rate it?", "");
  if (a !== null && b !== null && a !== "" && a.length < 50) {
    personalMovieDB.movies[a] = b;
    console.log("done");
  } else {
    console.log("error");
    i--;
  }
}

if (personalMovieDB.count < 10) {
  console.log("You've watched quite a few films");
} else if (personalMovieDB.count >= 10 && personalMovieDB.count < 30) {
  console.log("You are a classic viewer");
} else if (personalMovieDB.count >= 30) {
  console.log("You are a movie buff");
} else {
  console.log("An error occurred");
}

console.log(personalMovieDB);

/*const numberOfFilms = +prompt("How many films have you watched?", "");

const personalMovieDB = {
  count: numberOfFilms,
  movies: {},
  actors: {},
  genres: [],
  privat: false,
};

for (let i = 0; i < 2; i++) {
  const a = prompt("Name one of the last films you watched?", ""),
    b = prompt("How would you rate it?", "");

  if (a !== null && b !== null && a !== "" && a.length < 50) {
    personalMovieDB.movies[a] = b;
    console.log("done");
  } else {
    console.log("error");
    i--;
  }
}

if (personalMovieDB.count < 10) {
  console.log("You've watched quite a few films");
} else if (personalMovieDB.count >= 10 && personalMovieDB.count < 30) {
  console.log("You are a classic viewer");
} else if (personalMovieDB.count >= 30) {
  console.log("You are a movie buff");
} else {
  console.log("An error occurred");
}

console.log(personalMovieDB); */

function sayHello(name) {
  return `Hello, ${name}!`;
}
sayHello("Anton");

function returnNeighboringNumbers(num) {
  return [num - 1, num, num + 1];
}

returnNeighboringNumbers(5);

function getMathResult(num, times) {
  if (typeof times !== "number" || times <= 0) {
    return num;
  }

  let src = "";

  for (let i = 1; i <= times; i++) {
    if (i === times) {
      src += `${num * i}`;
    } else {
      src += `${num * i}---`;
    }
  }
  return src;
}

getMathResult(10, 5);

function getGreeting(age) {
  if (age < 18) {
    console.log("You are a minor");
  } else if (age >= 18 && age <= 60) {
    console.log("You are an adult");
  } else if (age > 60) {
    console.log("You are a senior");
  }
}

getGreeting(45);

function getSquare(num) {
  if (typeof num !== "number" || num < 0 || !Number.isInteger(num)) {
    return [];
  }

  let result = [];
  for (let i = 1; i <= num; i++) {
    result.push(i * i);
  }
  return result;
}

getSquare(5);

function repeatString(str, times) {
  if (typeof times !== "number" || times < 1 || !Number.isInteger(times)) {
    return src;
  }
  let result = "";

  for (let i = 1; i <= times; i++) {
    result += str;
    if (i < times) {
      result += "*";
    }
  }
  return result;
}
repeatString("Hi", 3);

function isEven(num) {
  if (typeof num !== "number") {
    return "invalid input";
  }
  if (num % 2 === 0) {
    return "even";
  } else if (num % 2 !== 0) {
    return "odd";
  }
}
console.log(isEven(7));

function sumUpTo(n) {
  if (typeof n !== "number" || n < 1 || !Number.isInteger(n)) {
    return 0;
  }
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log(sumUpTo(5));

function repeatWithIndex(str, times) {
  if (typeof times !== "number" || times < 1) {
    return "";
  }
  let result = "";
  for (let i = 1; i <= times; i++) {
    result += `${i}: ${str}`;
    if (i < times) {
      result += " | ";
    }
  }
  return result;
}

console.log(repeatWithIndex("Hello", 3));

function getMultiplicationTable(num) {
  if (typeof num !== "number" || num < 1 || !Number.isInteger(num)) {
    return [];
  }
  let table = [];
  for (let i = 1; i <= 10; i++) {
    table.push(num * i);
  }
  return table;
}
console.log(getMultiplicationTable(5));

function power(base, exponent) {
  if (
    typeof exponent !== "number" ||
    !Number.isInteger(exponent) ||
    exponent < 0
  ) {
    return null;
  }
  if (typeof base !== "number") {
    return "invalid base";
  }
  let result = 1;
  for (let i = 1; i <= exponent; i++) {
    result *= base;
  }
  return result;
}

console.log(power(2, 3));

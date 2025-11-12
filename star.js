"use strict";
let = numberOfFilms;

function start() {
  numberOfFilms = +prompt("How many films have you watched?", "");
  while (numberOfFilms == "" || numberOfFilms == null || isNaN(numberOfFilms)) {
    numberOfFilms = +prompt("How many films have you watched?", "");
  }
}
start();

const personalMovieDB = {
  count: numberOfFilms,
  movies: {},
  actors: {},
  genres: [],
  privat: false,
};

function rememberMyFilms() {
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
}
rememberMyFilms();

function detectPersonalLevel() {
  if (personalMovieDB.count < 10) {
    console.log("You've watched quite a few films");
  } else if (personalMovieDB.count >= 10 && personalMovieDB.count < 30) {
    console.log("You are a classic viewer");
  } else if (personalMovieDB.count >= 30) {
    console.log("You are a movie buff");
  } else {
    console.log("An error occurred");
  }
}
detectPersonalLevel();

function showMyDB(hidden) {
  if (!hidden) {
    console.log(personalMovieDB);
  }
  return personalMovieDB;
}
showMyDB(personalMovieDB.privat);

function writeYourGenres() {
  for (let i = 1; i <= 3; i++) {
    const genere = prompt("Ваш любимий жанр под номером ${i}");
    personalMovieDB.genere[i - 1] = genre;
  }
}

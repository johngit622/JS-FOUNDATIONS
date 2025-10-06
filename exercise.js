function getGeneration(age) {
  let currentYear = new Date().getFullYear();
  let yearOfBirth = currentYear - age;
  if (yearOfBirth >= 1901 && yearOfBirth <= 1927) {
    return "Greatest Generation";
  } else if (yearOfBirth >= 1946 && yearOfBirth <= 1964) {
    return "Boomers";
  } else if (yearOfBirth >= 1965 && yearOfBirth <= 1980) {
    return "Generation X";
  } else if (yearOfBirth >= 1981 && yearOfBirth <= 1996) {
    return "millenials";
  } else if (yearOfBirth >= 1997 && yearOfBirth <= 2012) {
    return "Generation z";
  } else if (yearOfBirth >= 2013 && yearOfBirth <= 2024) {
    return "Generation Alpha";
  } else return "Generation Beta";
}
console.log(getGeneration(12));
console.log(getGeneration(24));
console.log(getGeneration(100));
console.log(getGeneration(70));
console.log(getGeneration(40));
console.log(getGeneration(60));

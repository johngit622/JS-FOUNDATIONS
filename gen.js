function getGeneration(age) {
  switch (age) {
    case age >= 77:
      return "Baby Boomer";
    case age > 45:
      return "Generation x";
    case age >= 29:
      return "Millenial";
    case age >= 13:
      return "Generation Z";
    case age <= 12:
      return "Generation Alpha";
    default:
      return "Generation Beta";
  }
}
console.log(getGeneration(11));
console.log(getGeneration());

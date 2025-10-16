function listitem() {
  const grocery = ["kales", "Carrots", "Cabbages", "Tomatoes"];
  console.log(grocery.length);
  for (let i = 0; i < grocery.length; i++) {
    console.log(`${i + 1}. ${grocery[i]}`);
  }
}
console.log(listitem());

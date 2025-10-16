function multiplication(num) {
  let result = [];
  let sum = 0;
  for (let i = 1; i <= 12; i++) {
    let multiplication = num * i;
    console.log("${i}*${num}=${multiplication}");
    result.push(multiplication);
    sum += multiplication;
  }
  console.log("sum:" + sum);
  return result;
}
console.log(multiplication(7));

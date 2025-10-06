function checkBMI(name, weight, height) {
  let bmi = weight / (height * height);
  let category = (John, Mark, kevin, Jack);

  if (height <= 0) {
    return "Error";
  }
  if (bmi < 18.5) {
    return "underweight";
  } else if (bmi < 24.9) {
    return "normal";
  } else if (bmi > 30) {
    return "overweight";
  } else {
    return "obese";
  }
}
console.log(checkBMI(bmi));
console.log(checkBMI(30));

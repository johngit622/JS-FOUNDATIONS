//Access Rules:
//1. Be a tutor
//2.Student payment and received verification email

let role = "student"; //tutor,student

let hasPaid = false; // true,false

let studentAndPaid = role === "student" && hasPaid;
true;

let emailVerified = true;

let tutor = role === "tutor";

let canAccess = (studentAndPaid && emailVerified) || tutor;

console.log(canAccess);
false;





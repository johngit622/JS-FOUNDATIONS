let adminstaff = ["tutor", "manager", "general manager"];

let role = "student";

let haspaid = true;

let studentAndPaid = role === "student" && hasPaid;

let isAdminstaff = adminstaff.includes(role);

let emailVerified = true;

let canAccess = (studentAndPaid && emailVerified) || isAdminstaff;

console.log(canAccess);
false;

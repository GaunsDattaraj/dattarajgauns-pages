// Show the current age on the birthday in Goa. The birth date is also readable without JavaScript.
const birth = document.getElementById("profile-birth");
const [birthYear, birthMonth, birthDay] = birth.dateTime.split("-").map(Number);
const today = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}).formatToParts(new Date());
const datePart = type => Number(today.find(part => part.type === type).value);
const month = datePart("month");
const beforeBirthday = month < birthMonth || (month === birthMonth && datePart("day") < birthDay);
const age = datePart("year") - birthYear - Number(beforeBirthday);
document.getElementById("profile-age").textContent = ` (age ${age})`;

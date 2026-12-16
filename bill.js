// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet =25;
// ტექსტის რცხვად გადაქცევა
const bill = Number(billText); // 87
// ნაშთის პოვნა
const leftover = bill % friends; // 87 % 4 = 3 
// თითო მეგობრის წილის დათვლა
const eachShare = (bill - leftover) / friends; 
// (87 - 3) / 4 = 21
const isEven = friends % 2 === 0; //true (ლუწია) 
//ორი პირობის შემომება
const canPay= wallet >= eachShare &&   bill> 0; //true
const invalidNumber = Number("ten");


console.log(" ნაშთი", leftover);
console.log("თითოს მთელი წილი:", eachShare);
console.log("მეგობრების რაოდენობა", isEven);
console.log("შეუძლია გადახდა", canPay);
console.log(` Number("ten");`, invalidNumber);

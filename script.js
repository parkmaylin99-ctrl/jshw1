var a = 1
console.log(typeof a)

var b = "lol"
console.log(typeof b)

var r 
console.log(r)

console.log(a * b)

console.log(a < 4)

var result = a === b
console.log(result)



var sum = Number(prompt("Enter the purchase amount"))
if (isNaN(sum)) {
    alert("invalid number")
} else {
    var discount = 0
if (sum < 500) {
    console.log("No discount")
}else if (sum >= 500 && sum < 1000) {
    discount = sum * 0.05
} else if (sum >= 1000 && sum < 5000) {
     discount = sum * 0.1
} else if (sum > 5000) {
     discount = sum * 0.15
    }

var finalSum = sum - discount
finalSum = Number(finalSum.toFixed(2))
console.log("Final amount: " + finalSum)
}

// var user = "name"
// var age = 18

// if (age > 18) {
//     console.log(user + " is an adult")
// } else if(age <18) {
//     console.log("access denied")
// } else {
//     console.log("age is 18")
// }

// var password = "qwerty123"
// console.log(password.length)
// if (password.length > 8 || password.length < 9) {
//     console.log("correct password")
// } else {
//     console.log("password is too short")
// }


// var a = Number(prompt("Number 1"))
// var b = Number(prompt("Number 2"))
// var action = prompt("action")
// if (isNaN(a) || isNaN(b)) {
//     alert("invalid number")
// } else {
// if (action === "+") {
//     console.log(a + b)
// } else if (action === "-") {
//     console.log(a - b)
// } else if (action === "*") {
//     console.log(a * b)
// } else if (action === "/") {
//     console.log(a / b)
// } else {
//     alert("unknown action")
// }
// }


// var a = Number(prompt("Number 1"))
// var b = Number(prompt("Number 2"))
// var action = prompt("action")
// if (isNaN(a) || isNaN(b)) {
//     alert("invalid number")
// } else { switch (action) {
//     case "*":
//         console.log(a * b)
//         break;
//     case "+":
//         console.log(a + b)
//         break;
//     case "-":
//         console.log(a - b)
//         break;
//     case "/":
//         console.log(a / b)
//         break;

//     default:
//     alert("unknown action")
//         break;
// }}


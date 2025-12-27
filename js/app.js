let text1 = "fhjgjhfgjh";
let text2 = "jhwklff";

if (text1 !== "" && text2 !== "") {
    console.log("filled");
} else {
    console.log("not filled");
}

let num1 = 4;
let num2 = 6;
let sum = num1 + num2;

if (sum > 10) {
    console.log("> 10");
} else {
    console.log("=< 10")
}

let text = "I love js";

if (text.includes("js")) {
    console.log("text have word js")
} else {
    console.log("text dont have word js")
}

let number = 15;

if (number > 10 && number < 20) {
    console.log("the number is between 10 and 20")
} else {
    console.log("number is not between 10 and 20")
}

let userName = "ivan"
let email = "hkfdshvs@gmail.com"
let password = "123456"

if (
    userName.length >= 3 && email.includes("@") && email.indexOf(".") > email.indexOf("@") && password.length >= 6
) {
    console.log("do to anoser page")
} else {
    console.log("error")
}
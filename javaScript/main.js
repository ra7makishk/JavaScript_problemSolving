var age = 20;
console.log("I am", age, "years old");

var price = "100";
console.log(Number(price) + 30);

var firstName = "Rahma";
var lastName = "Ahmed";
console.log(firstName, lastName);

var isStudent = true;
console.log(typeof isStudent);

var radius = 7;
console.log(Math.pow(radius, 2) * 3.14);

/////////////////////////////////////////////////////////////////////////

var x = 30;
var y = 4;
console.log(x % y);

var n = 5;
console.log(Math.pow(n, 2));

var length = 10;
var width = 5;
console.log((length + width) * 2);

var minutes = 120;
console.log(minutes / 60);

var a = 5;
var b = 10;
console.log("a=", b, "b=", a);

/////////////////////////////////////////////////////////////////////////

var check = 10 > 5;
console.log(check);

var num1 = 20;
var num2 = "20";
console.log(num1 == num2);
console.log(num1 === num2);

var check1 = 20 < 30 < 40;
console.log(check1);

var year = 2024;
console.log(year % 4 == 0);

var n = 5;
if (n > 0) {
  console.log("positive");
} else if (n > 0) {
  console.log("negative");
} else {
  console.log("zero");
}

/////////////////////////////////////////////////////////////////////////

var age = 5;
if (age >= 18) {
  console.log("You can vote");
} else {
  console.log("Too young");
}

var marks = 85;
switch (true) {
  case marks <= 100 && marks >= 90:
    console.log("A");
    break;
  case marks < 90 && marks >= 80:
    console.log("B");
    break;
  case marks < 80 && marks >= 70:
    console.log("C");
    break;
  default:
    console.log("F");
}

var day = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("unknown");
}

var number = 7;
if (number % 2 == 0) {
  console.log("Even");
} else {
  console.log("odd");
}

var language = "JS";
language === "JS" ? console.log("JavaScript") : console.log("Unknown");

//////////////////////////////////////////////////

var i =1;
while (i <=50){
    if (i%3==0) {
        if (i%5==0) {
        console.log("FizzBuzz");
    }
    else
     console.log("Fizz");
    }
    else if(i%5==0){
 console.log("Buzz");
    }
    else{
         console.log(i);
    }
    i++;
}
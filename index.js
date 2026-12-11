// Chapter 1

// Task 1 //

// alert("Welcome to our website!");



// Task 2 //

// alert("Error! Please enter a valid password.");



// Task 3 //

// alert("Welcome to JS Land...\nHappy Coding!");



// Task 4 //

// alert("Welcome to JS Land...");
// alert("Happy Coding!");



// Task 5 //

// console.log("Hello... I can run JS through my web browser's console");



//Task //

//



//Task 7(b) // 

// alert("Hello from Body");



//Task 7(c) // 

//alert("Hello from inside HTML");



//Task 7(d) //

// alert("Hello from the end of Body");





///////////Chapter 2: Variables for Strings ///////////


// Task 1 // 

//var username;



// Task 2 //

//var myName = "Amna Zahid";




// Task 3 //

//var message = "Hello World";
//alert(message);




// Task 4 //

//var studentName = "Amna Zahid";
//var age = "22 Years Old";
//var course = "JavaScript";

//alert(studentName);
//alert(age);
//alert(course);




// Task 5 //

//var pattern = "PIZZA\nPIZZ\nPIZ\nPI\nP";
//alert(pattern);




// Task 6 //

//var email = "amnazahid@gmail.com";
//alert("My email address is " + email);




// Task 7 //

//var book = "A smarter way to learn JavaScript";
//alert("I am trying to learn from the Book " + book);




// Task 8

//document.write("Yah! I can write HTML content through JavaScript");




// Task 9 //

//var design = "*** WELCOME ***";
//alert(design);
//document.write(design);




// CHAPTER 3: VARIABLES FOR NUMBERS

// TASK 1

// var age = 22;
// alert("I am " + age + " years old");



// TASK 2

// var visitCount = 14;
// alert("You have visited this site " + visitCount + " times");



// TASK 3

// var birthYear = 2004;
// document.write("My birth year is " + birthYear + "<br>");
// document.write("Data type of my declared variable is " + typeof birthYear);



// TASK 4

// var visitorName = "John Doe";
// var productTitle = "T-shirt";
// var quantity = 5;

// document.write("<b>" + visitorName + "</b> ordered " + quantity + " <b>" + productTitle + "(s)</b> on XYZ Clothing store");





////////// CHAPTER 4: VARIABLE NAMES: LEGAL & ILLEGAL /////////////////

// TASK 1 //

// Declare 3 variables in one statement.

//var studentName, courseName, instituteName;




// TASK 2 //

// 5 Legal Variable Names

//var firstName;
//var marks2026;
//var _student;
//var $amount;
//var courseTitle;


// 5 Illegal Variable Names

// var 2students;
// var first-name;
// var full name;
// var @email;
// var let;




// TASK 3 //

// Display rules for naming JS variables in browser.

//document.write("<h3>Rules for naming JS variables</h3>");

//document.write("Variable names can only contain letters, numbers, $ and _. For example: $my_1stVariable<br><br>");

//document.write("Variable names must begin with a letter, $ or _. For example: $name, _name or name<br><br>");

//document.write("Variable names are case sensitive<br><br>");

//document.write("Variable names should not be JS keywords");




// TASK 4 //

//var visitorName = "John Doe";
//var productTitle = "T-shirt";
//var quantity = 5;

//document.write("<b>" + visitorName + "</b> ordered " + quantity + " <b>" + productTitle + "(s)</b> on XYZ Clothing store");




// CHAPTER 5: MATH EXPRESSIONS // 

// TASK 1

// Addition of two numbers

// var num1 = 3;
// var num2 = 5;
// var sum = num1 + num2;

// document.write("Sum of " + num1 + " and " + num2 + " is " + sum);




// TASK 2  Subtraction, Multiplication, Division & Modulus // 

// Subtraction

// var num1 = 10;
// var num2 = 5;
// var subtraction = num1 - num2;

// document.write("Subtraction: " + subtraction + "<br>");


// Multiplication

// var num3 = 10;
// var num4 = 5;
// var multiplication = num3 * num4;

// document.write("Multiplication: " + multiplication + "<br>");


// Division

// var num5 = 10;
// var num6 = 5;
// var division = num5 / num6;

// document.write("Division: " + division + "<br>");


// Modulus

// var num7 = 10;
// var num8 = 3;
// var modulus = num7 % num8;

// document.write("Modulus: " + modulus);




// TASK 3  Increment, Decrement & Remainder // 

// var number;

// document.write("Value after variable declaration is: " + number + "<br>");

// number = 5;

// document.write("Initial value: " + number + "<br>");

// number++;

// document.write("Value after increment is: " + number + "<br>");

// number = number + 7;

// document.write("Value after addition is: " + number + "<br>");

// number--;

// document.write("Value after decrement is: " + number + "<br>");

// var remainder = number % 3;

// document.write("The remainder is: " + remainder);





// TASK 4 Movie Ticket Cost //

// var ticketPrice = 600;
// var totalTickets = 5;
// var totalCost = ticketPrice * totalTickets;

// document.write("Total cost to buy " + totalTickets + " tickets to a movie is " + totalCost + " PKR");




//  TASK 5 Multiplication Table using FOR LOOP // 

// var tableNumber = 4;

// document.write("<h3>Table of " + tableNumber + "</h3>");

// for (var i = 1; i <= 10; i++) {

//     document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");

// }





// TASK 6 Temperature Converter // 

// Celsius to Fahrenheit

// var celsius = 25;

// var fahrenheit = (celsius * 9 / 5) + 32;

// document.write(celsius + "°C is " + fahrenheit + "°F<br>");


// Fahrenheit to Celsius

// var fahrenheitTemp = 70;

// var celsiusTemp = (fahrenheitTemp - 32) * 5 / 9;

// document.write(fahrenheitTemp + "°F is " + celsiusTemp + "°C");





//  TASK 7 Shopping Cart // 

// var price1 = 650;
// var quantity1 = 3;

// var price2 = 100;
// var quantity2 = 7;

// var shippingCharges = 100;

// var totalCost = (price1 * quantity1) + (price2 * quantity2) + shippingCharges;

// document.write("<h2>Shopping Cart</h2>");

// document.write("Price of item 1 is " + price1 + "<br>");
// document.write("Quantity of item 1 is " + quantity1 + "<br>");

// document.write("Price of item 2 is " + price2 + "<br>");
// document.write("Quantity of item 2 is " + quantity2 + "<br>");

// document.write("Shipping Charges " + shippingCharges + "<br><br>");

// document.write("Total cost of your order is " + totalCost);




///// TASK 8  Marks Sheet/////

// var totalMarks = 980;
// var marksObtained = 804;

// var percentage = (marksObtained / totalMarks) * 100;

// document.write("<h2>Marks Sheet</h2>");

// document.write("Total marks: " + totalMarks + "<br>");
// document.write("Marks obtained: " + marksObtained + "<br>");
// document.write("Percentage: " + percentage + "%");




// TASK 9 Currency in PKR  // 

// var totalCurrency = (10 * 104.80) + (25 * 28);

// document.write("<h2>Currency in PKR</h2>");

// document.write("Total Currency in PKR: " + totalCurrency);




// TASK 10 Arithmetic Sequence //

// var number = 10;

// var result = ((number + 5) * 10) / 2;

// document.write("Result: " + result);




///// TASK 11  Age Calculator ////// 

// var currentYear = 2016;
// var birthYear = 1992;

// var age1 = currentYear - birthYear;
// var age2 = age1 - 1;

// document.write("<h2>Age Calculator</h2>");

// document.write("Current Year: " + currentYear + "<br>");
// document.write("Birth Year: " + birthYear + "<br>");

// document.write("They are either " + age2 + " or " + age1 + " years old");




//// TASK 12 The Geometrizer /////

// var radius = 20;
// var pi = 3.142;

// var circumference = 2 * pi * radius;
// var area = pi * radius * radius;

// document.write("<h2>The Geometrizer</h2>");

// document.write("Radius of a circle: " + radius + "<br>");
// document.write("The circumference is: " + circumference + "<br>");
// document.write("The area is: " + area);




/// TASK 13 Lifetime Supply Calculator ////

// var favoriteSnack = "chocolate chip";
// var currentAge = 15;
// var maxAge = 65;
// var amountPerDay = 3;

// var totalSnacks = (maxAge - currentAge) * 365 * amountPerDay;

// document.write("<h2>Lifetime Supply Calculator</h2>");

// document.write("Favourite Snack: " + favoriteSnack + "<br>");
// document.write("Current age: " + currentAge + "<br>");
// document.write("Estimated Maximum Age: " + maxAge + "<br>");
// document.write("Amount of snacks per day: " + amountPerDay + "<br>");

// document.write("You will need " + totalSnacks + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge);




////// CHAPTER 6–9: MATH EXPRESSIONS ////////

// TASK 1
// Increment and Decrement

// var a = 10;

// document.write("Result:<br>");
// document.write("The value of a is: " + a + "<br>");
// document.write("..................................<br><br>");

// document.write("The value of ++a is: " + (++a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a++ is: " + (a++) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of --a is: " + (--a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a-- is: " + (a--) + "<br>");
// document.write("Now the value of a is: " + a);





///// TASK 2 Explain the output of a, b and result ///// 

// var a = 2, b = 1;

// var result = --a - --b + ++b + b--;

// document.write("a is: " + a + "<br>");
// document.write("b is: " + b + "<br>");
// document.write("result is: " + result);




///// TASK 3  Take name from user and greet ////// 

// var userName = prompt("Enter your name:");

// alert("Hello " + userName + "! Welcome to JavaScript.");




////// TASK 5  Multiplication Table using FOR LOOP ////// 

// var tableNumber = prompt("Enter a number:");

// if (tableNumber === "" || tableNumber === null) {

//     tableNumber = 5;

// }

// tableNumber = Number(tableNumber);

// document.write("<h2>Multiplication Table of " + tableNumber + "</h2>");

// for (var i = 1; i <= 10; i++) {

//     document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");

// }




//// TASK 6 Marks Sheet //////

// var subject1 = prompt("Enter first subject name:");
// var subject2 = prompt("Enter second subject name:");
// var subject3 = prompt("Enter third subject name:");

// var totalMarks = 100;

// var marks1 = Number(prompt("Enter obtained marks in " + subject1 + ":"));
// var marks2 = Number(prompt("Enter obtained marks in " + subject2 + ":"));
// var marks3 = Number(prompt("Enter obtained marks in " + subject3 + ":"));

// var obtainedMarks = marks1 + marks2 + marks3;

// var total = totalMarks * 3;

// var percentage1 = (marks1 / totalMarks) * 100;
// var percentage2 = (marks2 / totalMarks) * 100;
// var percentage3 = (marks3 / totalMarks) * 100;

// var totalPercentage = (obtainedMarks / total) * 100;

// document.write("<h2>Marks Sheet</h2>");

// document.write("<table border='1' cellpadding='8'>");

// document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");

// document.write("<tr><td>" + subject1 + "</td><td>100</td><td>" + marks1 + "</td><td>" + percentage1 + "%</td></tr>");

// document.write("<tr><td>" + subject2 + "</td><td>100</td><td>" + marks2 + "</td><td>" + percentage2 + "%</td></tr>");

// document.write("<tr><td>" + subject3 + "</td><td>100</td><td>" + marks3 + "</td><td>" + percentage3 + "%</td></tr>");

// document.write("<tr><th>Total</th><th>" + total + "</th><th>" + obtainedMarks + "</th><th>" + totalPercentage + "%</th></tr>");

// document.write("</table>");





/// CHAPTER 9–11: USER INPUT & CONDITIONAL STATEMENT ///// 


//// TASK 1: CITY NAME ///// 

// var city = prompt("Enter your city name:");

// if (city === "Karachi") {

//     alert("Welcome to city of lights");

// }





// TASK 2: GENDER //// 

// var gender = prompt("Enter your gender:");

// if (gender === "Male") {

//     alert("Good Morning Sir.");

// }
// else if (gender === "Female") {

//     alert("Good Morning Ma'am.");

// }





///// TASK 3: TRAFFIC SIGNAL ////// 

// var signalColor = prompt("Enter traffic signal color:");

// if (signalColor === "Red") {

//     alert("Must Stop");

// }
// else if (signalColor === "Yellow") {

//     alert("Ready to move");

// }
// else if (signalColor === "Green") {

//     alert("Move now");

// }





///// TASK 4: FUEL CHECK /////

// var remainingFuel = Number(prompt("Enter remaining fuel in your car (in litres):"));

// if (remainingFuel < 0.25) {

//     alert("Please refill the fuel in your car");

// }




//////// TASK 5 (a) /////// 

// var a = 4;

// if (++a === 5) {

//     alert("given condition for variable a is true");

// }




///// TASK 5 (b) //////

// var b = 82;

// if (b++ === 83) {

//     alert("given condition for variable b is true");

// }




///// TASK 5 (c) ////////

// var c = 12;

// if (c++ === 13) {

//     alert("condition 1 is true");

// }

// if (c === 13) {

//     alert("condition 2 is true");

// }

// if (++c < 14) {

//     alert("condition 3 is true");

// }

// if (c === 14) {

//     alert("condition 4 is true");

// }





////// TASK 5 (d) ///// 

// var materialCost = 20000;
// var laborCost = 2000;

// var totalCost = materialCost + laborCost;

// if (totalCost === laborCost + materialCost) {

//     alert("The cost equals");

// }





////// TASK 5 (e) ////// 

// if (true) {

//     alert("True");

// }

// if (false) {

//     alert("False");

// }





//// TASK 5 (f) //// 

// if ("car" < "cat") {

//     alert("car is smaller than cat");

// }





// TASK 6: MARKS SHEET //// 

// var subject1 = prompt("Enter first subject name:");
// var subject2 = prompt("Enter second subject name:");
// var subject3 = prompt("Enter third subject name:");

// var totalMarks = 300;

// var marks1 = Number(prompt("Enter marks in " + subject1 + ":"));
// var marks2 = Number(prompt("Enter marks in " + subject2 + ":"));
// var marks3 = Number(prompt("Enter marks in " + subject3 + ":"));

// var obtainedMarks = marks1 + marks2 + marks3;

// var percentage = (obtainedMarks / totalMarks) * 100;

// var grade;
// var remarks;

// if (percentage >= 80) {

//     grade = "A-one";
//     remarks = "Excellent";

// }
// else if (percentage >= 70) {

//     grade = "A";
//     remarks = "Good";

// }
// else if (percentage >= 60) {

//     grade = "B";
//     remarks = "You need to improve";

// }
// else {

//     grade = "Fail";
//     remarks = "Sorry";

// }

// document.write("<h1>Marks Sheet</h1>");

// document.write("Total marks : " + totalMarks + "<br>");

// document.write("Marks obtained : " + obtainedMarks + "<br>");

// document.write("Percentage : " + Math.round(percentage) + "%<br>");

// document.write("Grade : " + grade + "<br>");

// document.write("Remarks : " + remarks);





//// TASK 7: GUESS GAME //// 

// var secretNumber = 7;

// var userGuess = Number(prompt("Guess the secret number (1 to 10):"));

// if (userGuess === secretNumber) {

//     alert("Bingo! Correct answer");

// }
// else if (userGuess + 1 === secretNumber) {

//     alert("Close enough to the correct answer");

// }




//// TASK 8: DIVISIBLE BY 3 //////
// var number = Number(prompt("Enter a number:"));

// if (number % 3 === 0) {

//     alert("The number is divisible by 3");

// }




//// TASK 9: EVEN OR ODD /////

// var number = Number(prompt("Enter a number:"));

// if (number % 2 === 0) {

//     alert("The number is Even");

// }
// else {

//     alert("The number is Odd");

// }





///// TASK 10: TEMPERATURE ////// 

// var temperature = Number(prompt("Enter current temperature:"));

// if (temperature > 40) {

//     alert("It is too hot outside.");

// }
// else if (temperature > 30) {

//     alert("The Weather today is Normal.");

// }
// else if (temperature > 20) {

//     alert("Today's Weather is cool.");

// }
// else if (temperature > 10) {

//     alert("OMG! Today's weather is so Cool.");

// }




//// TASK 11: SIMPLE CALCULATOR //////

// var firstNumber = Number(prompt("Enter first number:"));

// var secondNumber = Number(prompt("Enter second number:"));

// var operation = prompt("Enter operation (+, -, *, /, %):");

// var result;

// if (operation === "+") {

//     result = firstNumber + secondNumber;

// }
// else if (operation === "-") {

//     result = firstNumber - secondNumber;

// }
// else if (operation === "*") {

//     result = firstNumber * secondNumber;

// }
// else if (operation === "/") {

//     result = firstNumber / secondNumber;

// }
// else if (operation === "%") {

//     result = firstNumber % secondNumber;

// }

// document.write("<h2>Simple Calculator</h2>");

// document.write("First Number: " + firstNumber + "<br>");

// document.write("Second Number: " + secondNumber + "<br>");

// document.write("Operation: " + operation + "<br>");

// document.write("Result: " + result);






// CHAPTER 12–13
//IF...ELSE & ELSE IF STATEMENTS // 



//// TASK 1: CHARACTER IDENTIFICATION //// 

// var character = prompt("Enter a character:");

// var asciiCode = character.charCodeAt(0);

// if (asciiCode >= 48 && asciiCode <= 57) {

//     document.write("The input is a number.");

// }
// else if (asciiCode >= 65 && asciiCode <= 90) {

//     document.write("The input is an uppercase letter.");

// }
// else if (asciiCode >= 97 && asciiCode <= 122) {

//     document.write("The input is a lowercase letter.");

// }
// else {

//     document.write("The input is neither a number nor a letter.");

// }





//// TASK 2: LARGER INTEGER /////// 

// var number1 = Number(prompt("Enter first integer:"));

// var number2 = Number(prompt("Enter second integer:"));

// if (number1 > number2) {

//     document.write(number1 + " is larger.");

// }
// else if (number2 > number1) {

//     document.write(number2 + " is larger.");

// }
// else {

//     document.write("Both integers are equal.");

// }




//// TASK 3: POSITIVE, NEGATIVE OR ZERO ///// 

// var number = Number(prompt("Enter a number:"));

// if (number > 0) {

//     document.write("The number is Positive.");

// }
// else if (number < 0) {

//     document.write("The number is Negative.");

// }
// else {

//     document.write("The number is Zero.");

// }




///// TASK 4: VOWEL CHECK ///

// var character = prompt("Enter a character:");

// if (
//     character === "a" ||
//     character === "e" ||
//     character === "i" ||
//     character === "o" ||
//     character === "u" ||
//     character === "A" ||
//     character === "E" ||
//     character === "I" ||
//     character === "O" ||
//     character === "U"
// ) {

//     document.write("true");

// }
// else {

//     document.write("false");

// }




//// TASK 5: PASSWORD CHECK //// 

// var correctPassword = "12345";

// var userPassword = prompt("Enter your password:");

// if (userPassword === "" || userPassword === null) {

//     alert("Please enter your password");

// }
// else if (userPassword === correctPassword) {

//     alert("Correct! The password you entered matches the original password");

// }
// else {

//     alert("Incorrect password");

// }





////// TASK 6: GREETING //////

// var greeting;

// var hour = 13;

// if (hour < 18) {

//     greeting = "Good day";

// }
// else {

//     greeting = "Good evening";

// }

// document.write(greeting);





//// TASK 7: 24-HOUR CLOCK ///// 

// var time = Number(prompt("Enter time in 24-hour format (e.g. 1900):"));

// if (time >= 0 && time < 1200) {

//     document.write("Good morning!");

// }
// else if (time >= 1200 && time < 1700) {

//     document.write("Good afternoon!");

// }
// else if (time >= 1700 && time < 2100) {

//     document.write("Good evening!");

// }
// else if (time >= 2100 && time <= 2359) {

//     document.write("Good night!");

// }
// else {

//     document.write("Invalid time!");

// }





//////// Chapter 14–16: Arrays /////////


// Task 1//

// var studentNames = [];




// Task 2 //

// var studentNames = new Array();




// Task 3 //

// var studentNames = ["Amna", "Ahmar", "Fazila"];




// Task 4 //

// var numbers = [10, 20, 30, 40, 50];




// Task 5 //

// var booleanArray = [true, false, true, false];




// Task 6 //

// var mixedArray = ["Ali", 25, true, "Karachi"];




// Task 7 //

// var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

// document.write("<h2>Qualifications:</h2>");

// for (var i = 0; i < qualifications.length; i++) {
//     document.write((i + 1) + ") " + qualifications[i] + "<br>");
// }




// Task 8 //

// var studentNames = ["Michael", "John", "Tony"];
// var studentScores = [320, 230, 480];

// var totalMarks = 500;

// for (var i = 0; i < studentNames.length; i++) {
//     var percentage = (studentScores[i] / totalMarks) * 100;

//     document.write(
//         "Score of " + studentNames[i] +
//         " is " + studentScores[i] +
//         ". Percentage: " + percentage + "%<br>"
//     );
// }





// Task 9 (a) ///

// var colors = ["Red", "Green", "Blue"];

// document.write("Original Array: " + colors + "<br>");

// var colorBeginning = prompt("Which color do you want to add at the beginning?");

// colors.unshift(colorBeginning);

// document.write("Updated Array: " + colors);





// Task 9 (b) ////

// var colors = ["Red", "Green", "Blue"];

// document.write("Original Array: " + colors + "<br>");

// var colorEnd = prompt("Which color do you want to add at the end?");

// colors.push(colorEnd);

// document.write("Updated Array: " + colors);





// Task 9 (c)  /////////

// var colors = ["Red", "Green", "Blue"];

// document.write("Original Array: " + colors + "<br>");

// colors.unshift("Purple", "Yellow");

// document.write("Updated Array: " + colors);





// Task 9 (d) //

// var colors = ["Red", "Green", "Blue"];

// document.write("Original Array: " + colors + "<br>");

// colors.shift();

// document.write("Updated Array: " + colors);





// Task 9 (e) //

// var colors = ["Red", "Green", "Blue"];

// document.write("Original Array: " + colors + "<br>");

// colors.pop();

// document.write("Updated Array: " + colors);





// Task 9 (f) ///

// var colors = ["Red", "Green", "Blue"];

// document.write("Original Array: " + colors + "<br>");

// var index = Number(prompt("At which index do you want to add a color?"));

// var newColor = prompt("Enter the color name:");

// colors.splice(index, 0, newColor);

// document.write("Updated Array: " + colors);




// Task 9 (g) //

// var colors = ["Red", "Green", "Blue", "Yellow", "Purple"];

// document.write("Original Array: " + colors + "<br>");

// var index = Number(prompt("Enter the index number:"));

// var deleteCount = Number(prompt("How many colors do you want to delete?"));

// colors.splice(index, deleteCount);

// document.write("Updated Array: " + colors);





// Task 10 ///

// var scores = [320, 230, 480, 120];

// document.write("Original Scores: " + scores + "<br>");

// scores.sort(function(a, b) {
//     return a - b;
// });

// document.write("Sorted Scores: " + scores);





// Task 11 //

// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

// document.write("Cities Array: " + cities + "<br>");

// var selectedCities = cities.slice(2, 5);

// document.write("Selected Cities: " + selectedCities);




// Task 12 //

// var arr = ["This ", " is ", " my ", " cat"];

// document.write("Array: " + arr + "<br>");

// var singleString = arr.join("");

// document.write("String: " + singleString);





// Task 13 //

// var fifoArray = [];

// fifoArray.push("Keyboard");
// fifoArray.push("Mouse");
// fifoArray.push("Monitor");

// document.write("Array: " + fifoArray + "<br>");

// document.write("First Value: " + fifoArray.shift() + "<br>");
// document.write("Second Value: " + fifoArray.shift() + "<br>");
// document.write("Third Value: " + fifoArray.shift());





// Task 14 //

// var lifoArray = [];

// lifoArray.push("Keyboard");
// lifoArray.push("Mouse");
// lifoArray.push("Monitor");

// document.write("Array: " + lifoArray + "<br>");

// document.write("First Value: " + lifoArray.pop() + "<br>");
// document.write("Second Value: " + lifoArray.pop() + "<br>");
// document.write("Third Value: " + lifoArray.pop());





// Task 15 ///

// var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// document.write("<select>");

// for (var i = 0; i < manufacturers.length; i++) {
//     document.write("<option>" + manufacturers[i] + "</option>");
// }

// document.write("</select>");






// //// Assignment #17–20  ARRAYS AND LOOP ///////


// Task 1 //

// Declare and initialize an empty multidimensional array.

// var multiDimensionalArray = [[], [], []];




///// Task 2 Initialize the given matrix //////

// var matrix = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ];

// Optional: Display matrix using nested for loop

// for (var i = 0; i < matrix.length; i++) {
//     for (var j = 0; j < matrix[i].length; j++) {
//         document.write(matrix[i][j] + " ");
//     }
//     document.write("<br>");
// }





// Print counting from 1 to 10 // 

// for (var i = 1; i <= 10; i++) {
//     document.write(i + "<br>");
// }




////// Task 4 /////////
// Multiplication table using for loop
// Take number and length from user // 

// var tableNumber = Number(prompt("Enter a number to show its multiplication table:"));

// var tableLength = Number(prompt("Enter length of multiplication table:"));

// document.write("<h2>Multiplication table of " + tableNumber + "</h2>");
// document.write("<h3>Length " + tableLength + "</h3>");

// for (var i = 1; i <= tableLength; i++) {
//     document.write(
//         tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>"
//     );
// }





// Task 5 Print array items using for loop //

// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// for (var i = 0; i < fruits.length; i++) {
//     document.write(fruits[i] + "<br>");
// }

// for (var i = 0; i < fruits.length; i++) {
//     document.write(
//         "Element at index " + i + " is " + fruits[i] + "<br>"
//     );
// }





//// Task 6 Generate the following series // ///

// a. Counting: 1 to 15

// document.write("<h3>Counting:</h3>");

// for (var i = 1; i <= 15; i++) {
//     document.write(i + ", ");
// }


// b. Reverse counting: 10 to 1

// document.write("<h3>Reverse Counting:</h3>");

// for (var i = 10; i >= 1; i--) {
//     document.write(i + ", ");
// }


// c. Even numbers: 0 to 20

// document.write("<h3>Even:</h3>");

// for (var i = 0; i <= 20; i += 2) {
//     document.write(i + ", ");
// }


// d. Odd numbers: 1 to 19

// document.write("<h3>Odd:</h3>");

// for (var i = 1; i <= 19; i += 2) {
//     document.write(i + ", ");
// }


// e. Series: 2k to 20k

// document.write("<h3>Series:</h3>");

// for (var i = 2; i <= 20; i += 2) {
//     document.write(i + "k, ");
// }





///Task 7
///// Search an item in an array /////// 

// var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];

// var searchItem = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

// var found = false;
// var itemIndex = -1;

// for (var i = 0; i < bakeryItems.length; i++) {

//     if (bakeryItems[i] === searchItem) {
//         found = true;
//         itemIndex = i;
//         break;
//     }

// }

// if (found === true) {
//     document.write(
//         searchItem + " is available at index " + itemIndex + " in our bakery"
//     );
// } else {
//     document.write(
//         "We are sorry. " + searchItem + " is not available in our bakery"
//     );
// }




// Task 8
// Identify the largest number in an array

// var A = [24, 53, 78, 91, 12];

// var largestNumber = A[0];

// for (var i = 1; i < A.length; i++) {

//     if (A[i] > largestNumber) {
//         largestNumber = A[i];
//     }

// }

// document.write("Array items: " + A + "<br>");
// document.write("The largest number is " + largestNumber);




// Task 9
// Identify the smallest number in an array // 

// var A = [24, 53, 78, 91, 12];

// var smallestNumber = A[0];

// for (var i = 1; i < A.length; i++) {

//     if (A[i] < smallestNumber) {
//         smallestNumber = A[i];
//     }

// }

// document.write("Array items: " + A + "<br>");
// document.write("The smallest number is " + smallestNumber);






// Task 10
// Print multiples of 5 from 1 to 100

// for (var i = 5; i <= 100; i += 5) {
//     document.write(i + ", ");
// }



//**********Chapter no #05 ***********//
    //---------Question #01---------//
var num1 = 8;
var num2 = 4;
var add = num1 + num2;

document.write("Sum of " + num1 + " and " + num2 + " is " + add + "<br>");


     //---------Question #02---------//
var subtract = num1 - num2;
var multiply = num1 * num2;
var divide = num1 / num2;
var mod = num1 % num2;

document.write("Difference of " + num1 + " and " + num2 + " is " + subtract + "<br>");
document.write("Product of " + num1 + " and " + num2 + " is " + multiply + "<br>");
document.write("Division of " + num1 + " and " + num2 + " is " + divide + "<br>");
document.write("Modulus of " + num1 + " and " + num2 + " is " + mod + "<br><br>");


      //---------Question #02---------//
// a. 
var num;

// b. 
document.write("Value after variable declaration is: " + num + "<br>");

// c. 
num = 5;

// d. 
document.write("Initial value: " + num + "<br>");

// e. 
num++;

// f. 
document.write("Value after increment is: " + num + "<br>");

// g. 
num = num + 7;

// h. 
document.write("Value after addition is: " + num + "<br>");

// i. 
num--;

// j. 
document.write("Value after decrement is: " + num + "<br>");

// k. 
var remainder = num % 3;

// l. 
document.write("The remainder is: " + remainder);


       //---------Question #04---------//
var ticketPrice = 1000;
var totalCost = ticketPrice * 5;
document.write("Total cost to buy 5 tickets is: " + totalCost + " PKR");


    
       //---------Question #05---------//
var number = 2;

document.write("<hr><h2>Table of 4</h2><hr>");
document.write("<p>4 *1=4</p>");
document.write("<p>4 *2=8</p>");
document.write("<p>4 *3=12</p>");
document.write("<p>4 *4=16</p>");
document.write("<p>4 *5=20</p>");
document.write("<p>4 *6=24</p>");
document.write("<p>4 *7=28</p>");
document.write("<p>4 *8=32</p>");
document.write("<p>4 *9=36</p>");
document.write("<p>4 *10=40</p>");

document.write("<hr><h2>Table of 4</h2><hr>");


      //---------Question #06---------//
var celsius = 30;
var fahrenheit = (celsius * 9/5) + 32;
document.write(celsius + "°C is " + fahrenheit + "°F<br><br>");
var fahrenheit2 = 86;
var celsius2 = (fahrenheit2 - 32) * 5/9;
document.write(fahrenheit2 + "°F is " + celsius2 + "°C")


     //---------Question #07---------//
//Price of items
// Price of items
var priceItem1 = 500;
var priceItem2 = 300;

var qtyItem1 = 2;
var qtyItem2 = 2;
var shippingCharges = 100;
var totalItem1 = priceItem1 * qtyItem1;
var totalItem2 = priceItem2 * qtyItem2;
var totalCost = totalItem1 + totalItem2 + shippingCharges;
document.write("Shopping Cart Receipt<br><br>");
document.write("Price of item 1: " + priceItem1 + " PKR<br>");
document.write("Quantity of item 1: " + qtyItem1 + "<br>");
document.write("Price of item 2: " + priceItem2 + " PKR<br>");
document.write("Quantity of item 2: " + qtyItem2 + "<br>");
document.write("Shipping Charges: " + shippingCharges + " PKR<br><br>");
document.write("Total Cost: " + totalCost + " PKR");


       //---------Question #08---------//
let totalMarks = 500; 
let marksObtained = 420; 
let percentage = (marksObtained / totalMarks) * 100;
document.write("Total Marks: " + totalMarks+ 
    "\nMarks Obtained: " + marksObtained + 
     "\nPercentage: " + percentage + "%");

     
     //---------Question #09---------//
document.write("<hr><h2>CURRENCY IN PKR </h2><hr>");
var totalPKR = (10 * 104.80) + (25 * 28);
    document.write("Total Currency in PKR: " + totalPKR);


    //---------Question #10---------//    
document.write("Final Result: " + ((8 + 5) * 10 / 2));


       //---------Question #11---------//
document.write("<hr><h2>AGE CALCULATOR </h2><hr>");
var currentYear = 2025;  
var birthYear = 2000;   

document.write("They are either " + (currentYear - birthYear - 1) + " or " + (currentYear - birthYear) + " years old.")



       //---------Question 12---------//
var radius = 8;
var pi = 3.142;
var circumference = 2 * pi * radius;
document.write("The circumference is " + circumference + "<br>");
var area = pi * radius * radius;
document.write("The area is " + area);


    //---------Question #13---------//
var favoriteSnack = "Chocolate"; 
var currentAge = 14;              
var maxAge = 80;                 
var amountPerDay = 2;             
var totalNeeded = (maxAge - currentAge) * 365 * amountPerDay;
document.write("You will need " + totalNeeded + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge + ".");



//_------THE END---------_//



  //*****************Chapter no 6to9 ********************//

     
    //---------Question #1---------//
var a = 10;
document.write("VALUE OF A IS 10:<br> <hr>");
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

 document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><hr>");
          

         //---------Question #2---------//

 var a = +prompt("Enter your number");

 document.write("Result :"+ "<br>");
 document.write("The value of a is : " + a + "<br>" );
 document.write("........................." + "<br> <br>" );
 document.write("The value of ++a is :" + ++a + "<br>" );
 document.write("Now the value of a is :" + a + "<br> <br>" );
 document.write("The value of a++ is :" + a++ + "<br>" );
 document.write("Now the value of a is :" + a + "<br> <br>" );
 document.write("The value of --a is :" + --a + "<br>" );
 document.write("Now the value of a is :" + a + "<br> <br>" );
 document.write("The value of a-- is :" + a-- + "<br>" );
document.write("Now the value of a is :" + a + "<br>" );


        //---------Question #3---------//
var greeting = prompt("enter your name");
 document.write("Hi the best! "+ greeting);

  
       //---------Question #5---------//

 var table = +prompt("enter a number") ;

  if (table == ""){
       table = 5;
  }

 for (var i = 1; i <= 10; i++) {
     document.write(table + " x " + i + " = " + table * i + "<br>");
 } 



         //---------Question #6---------//
 
 var sub1 = prompt("Enter Subject 1");
 var marksObtain1 = +prompt("Enter marks obtained in subject 1 out of 100");
 var sub2 = prompt("Enter Subject 2");
 var marksObtain2 = +prompt("Enter marks obtained in subject 2 out of 100");
 var sub3 = prompt("Enter Subject 3");
 var marksObtain3 = +prompt("Enter marks obtained in subject 3 out of 100");
 var totalmarks = 100;
 var sub1Per = marksObtain1 / totalmarks * 100;
 var sub2Per = marksObtain2 / totalmarks * 100;
 var sub3Per = marksObtain3 / totalmarks * 100;
 var totalObtMarks = marksObtain1 + marksObtain2 + marksObtain3;

        
                           
 
 
 
 
 
                                //------THE END -------//
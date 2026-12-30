/**
    An assignment in my calculus textbook to make a program that finds the zeroes of a function using Newton's method. The textbook wanted me to do it on my calculator, but coding on a TI-84 is _so_ time-consuming. Javascript FTW.
    
    Currently, I have f(x) = sec(x) - 1.1, and the derivative as sec(x)tan(x). 
    
    IF YOU CHANGE THE FUNCTION, YOU MUST INPUT THE CORRECT DERIVATIVE OR YOUR ANSWER WILL BE INCORRECT. If I feel like it, I may make a function that estimates the derivative so that you don't have to calculate it.
    
    Wikipedia on the method: 
    https://en.wikipedia.org/wiki/Newton%27s_method
**/
var newX = 1;// Set this to a value of x you believe is close to the zero you want to find.

println("Press any key or click the canvas to generate a value of x closer to a zero.");
random();

// Define your function
function f (x){
    return (1/Math.cos(x)) - 1.1;
}

// Define the derivative of your function
function fPrime (x){
    return (1/Math.cos(x))*Math.tan(x);
}

// Newton's method. Poor Newton, he had to do this by hand, no easy Javascript
function newtonMethod (func, deriv, x0){
    var xn = x0,// x sub n
        yn = func(xn),// y sub n
        m = deriv(xn);// Slope of tangent line at x sub n.
    xn = xn - (yn/m);// This value of x will be between the zero and the former value of x.

    return xn;// Return the final value of x sub n.
}

// UI
function keyPressed (){
    newX = newtonMethod(f, fPrime, newX);
    println(newX);
}

function mouseClicked (){
    newX = newtonMethod(f, fPrime, newX);
    println(newX);
}

fill(0);
textSize(35);
textAlign(CENTER);
text("Newton's Method", width/2, 50);
textSize(25);
text("Calculate Zeroes of a Function", width/2, 80);


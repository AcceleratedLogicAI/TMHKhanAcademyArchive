/*
    If only given log x, a is given to be base ten so you have 10 to the b (or x) power.
    
*/


{
var vars = ["A", "B", "C"];

var known = function(letter, value) {
    if (letter === "A" || letter === "a") {
        letter = 0;
    } else if (letter === "B" || letter === "b") {
        letter = 1;
    } else if (letter === "C" || letter === "c") {
        letter = 2;
    }
    vars[letter] = value;
};
}

// you can fill in the values using [a, A, or 0], 
// you can use [b, B, or 1], and c is [c, C, or 2] so you use whichever makes sense to you.



known("a", 3); 
known("B", 27);

{
var twoChanged = function() {
    var count = 0;
    if (vars[0] !== "A") {
        count++;
    }
    if (vars[1] !== "B") {
        count++;
    }
    if (vars[2] !== "C") {
        count++;
    }
    return count >= 2;
};
var solve = function() {
    if (twoChanged()) {
        if (vars[0] === "A") {
            vars[0] = round(pow(vars[1], 1/vars[2]));
            println("A = " + vars[0]);
        } else if (vars[1] === "B") {
            vars[1] = round(pow(vars[0], vars[2]));
            println("B = " + vars[1]);
        } else if (vars[2] === "C") {
            var t = vars[0];
            
            for (var i = 2; i < 20; i++) {
                if (round(pow(t, i)) === vars[1]) {
                    vars[2] = i;
                    println("C = " + vars[2]);
                    return;
                }
            }
            println("I dunno");
        }
    } else {
        println("Not enough input.");
    }
};
}

solve();

draw = function() {
    background(255, 255, 255);
    textSize(30);
    fill(0, 0, 0);
    text("Log " + vars[0], 40, 60);
    text("Log " + "A", 251, 60);
    textSize(20);
    text("B", 329, 39);
    text(vars[1], 123, 37);
    textSize(30);
    text("=" + " C", 346, 60);
    text("= " + vars[2], 139, 60);
};






















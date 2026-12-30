

var mjc = false;
mouseClicked = function () {
mjc = true;
};

//A nice little shortcut to round(random(a, b));
var RR = function (mn, mx) {

return round(random(mn - 0.49, mx + 0.49));

};


//This stores the dots. The first is referenced by 0, and since the numbers on a die are 1-6, not 0-6, the first is a blank one that is not used.
var dieCircles = [
    {
    dots : function (x, y, s) {
    
    },
    },
    {
    dots : function (x, y, s) {
        pushMatrix();
        translate(x, y);
        scale(s);
    fill(255);
    stroke(0, 127);
    strokeWeight(0.2);
    ellipse(0, 0, 1, 1);
    strokeWeight(1);
    noStroke();
    popMatrix();
    },
    },
    {
    dots : function (x, y, s) {
        pushMatrix();
        translate(x, y);
        scale(s);
    fill(255);
    stroke(0, 127);
    strokeWeight(0.2);
    ellipse(-1.25, -1.25, 1, 1);
    ellipse(1.25, 1.25, 1, 1);
    strokeWeight(1);
    noStroke();
    popMatrix();
    },
    },
    {
    dots : function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
    fill(255);
    stroke(0, 127);
    strokeWeight(0.2);
    ellipse(-1.25, -1.25, 1, 1);
    ellipse(0, 0, 1, 1);
    ellipse(1.25, 1.25, 1, 1);
    strokeWeight(1);
    noStroke();
    popMatrix();
    },
    },
    {
    dots : function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
    fill(255);
    stroke(0, 127);
    strokeWeight(0.2);
    ellipse(-1.25, -1.25, 1, 1);
    ellipse(1.25, 1.25, 1, 1);
    ellipse(1.25, -1.25, 1, 1);
    ellipse(-1.25, 1.25, 1, 1);
    strokeWeight(1);
    noStroke();
    popMatrix();
    },
    },
    {
    dots : function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
    fill(255);
    stroke(0, 127);
    strokeWeight(0.2);
    ellipse(-1.25, -1.25, 1, 1);
    ellipse(0, 0, 1, 1);
    ellipse(1.25, 1.25, 1, 1);
    ellipse(1.25, -1.25, 1, 1);
    ellipse(-1.25, 1.25, 1, 1);
    strokeWeight(1);
    noStroke();
    popMatrix();
    },
    },
    {
    dots : function (x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
    fill(255);
    stroke(0, 127);
    strokeWeight(0.2);
    ellipse(-1.25, -1.25, 1, 1);
    ellipse(1.25, 1.25, 1, 1);
    ellipse(-1.25, 0, 1, 1);
    ellipse(1.25, 0, 1, 1);
    ellipse(1.25, -1.25, 1, 1);
    ellipse(-1.25, 1.25, 1, 1);
    strokeWeight(1);
    noStroke();
    popMatrix();
    },
    },
    
    
    ];
    
//And here is the die function
var die = function (x, y, s, colour, no) {
    
    //So it does not mess with other strokes
    noStroke();
    //Makes sure translate() and scale() only affect this code until it reaches popMatrix();
pushMatrix();

    //Easier than x+40, y+40 kinda thing
translate(x, y);

//Now your dice can be as big as you want. s/100 because the dice are 100px wide, so this just makes the scale by pixel, because 100/100 = 1.
scale(s/100);

stroke(0, 127);
strokeWeight(4);

//Fills the die with the colour (not color) parameter.
fill(colour);
rect(-50, -50, 100, 100, 10);

//Puts the dots on. no is the reference number.
dieCircles[no].dots(0, 0, 20);

//Repairs stroke. I always do this to make sure stroke doesn't leak into other things.
strokeWeight(1);
noStroke();

//Stops translate() and scale() from working on code after this.
popMatrix();
};

var redDice = [];
var blueDice = [];

var sorter = function () {
for (var j = 0; j < redDice.length-1; j ++) {
for (var i = redDice.length - 1; i >= 0; i -= 1) {
    if (i > 0) {
        if (redDice[i] > redDice[i - 1]) {
            var n1 = redDice[i];
            var n2 = redDice[i-1];
            
            redDice[i] = n2;
            redDice[i-1] = n1;
        }
    }
}
}
for (var j = 0; j < blueDice.length-1; j ++) {
for (var i = blueDice.length - 1; i >= 0; i -= 1) {
    if (i > 0) {
        if (blueDice[i] > blueDice[i - 1]) {
            var n1 = blueDice[i];
            var n2 = blueDice[i-1];
            
            blueDice[i] = n2;
            blueDice[i-1] = n1;
        }
    }
}
}
};

var roll = function (red, blue) {
redDice = [];
blueDice = [];

for (var i = 0; i < red; i ++) {
    redDice.push(RR(1, 6));
}
for (var i = 0; i < blue; i ++) {
    blueDice.push(RR(1, 6));
}

sorter();

};

var diceDisplayer = function (x, y) {
pushMatrix();
translate(x, y);
for (var i = 0; i < redDice.length; i ++) {
die(i * 50, 0, 50, color(255, 50, 50), redDice[i]);    
}
for (var i = 0; i < blueDice.length; i ++) {
die(i * 50, 75, 50, color(50, 50, 255), blueDice[i]);    
}
popMatrix();
};

draw = function() {
    
    
    background(255);
    if (mjc === true) {
        roll(3, 2);
    }
    diceDisplayer(25, 300);
    
    
    mjc = false;
};

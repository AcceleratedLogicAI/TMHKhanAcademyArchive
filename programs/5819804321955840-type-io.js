
 
var scene = "home";

var c = color(0, 0, 0);
var c2 = color(255, 255, 255);

var f = createFont("cursive");

var speed = 2;

var flip = false;

var answer = 0;
var answered = true;
var letter = "";

var time = 0;

var backObj = {
x1: random(20, 580),
y1: -40,
x2: random(20, 580),
y2: 70,
x3: random(20, 580),
y3: 140,
x4: random(20, 580),
y4: 170,
x5: random(20, 580),
y5: 380,
x6: random(20, 580),
y6: 100,
x7: random(20, 580),
y7: 240,
x8: random(20, 580),
y8: 260,
x9: random(20, 580),
y9: -200,
x10: random(20, 580),
y10: 100,
x11: random(20, 580),
y11: -150,
x12: random(20, 580),
y12: 240,
x13: random(20, 580),
y13: -200,
x14: random(20, 580),
y14: 100,
x15: random(20, 580),
y15: -150,
x16: random(20, 580),
y16: 240,
};

var total = 0;
var highscore = 0;

var letterObj = {
x: random(20, 580),
y: -10,
};

var score = 0;

var cross = "Off";

function inverse () {
    if (flip === false) {
        c = color(0, 0, 0); 
        c2 = color(255, 255, 255);
    } else if (flip === true) {
        c = color(255, 255, 255); 
        c2 = color(0, 0, 0);
    }
    
}

function back () {
    textFont(f);
    rotate(4);
    fill(c);
    backObj.y1++;
    backObj.y2++;
    backObj.y3++;
    backObj.y4++;
    backObj.y5++;
    backObj.y6++;
    backObj.y7++;
    backObj.y8++;
    backObj.y9++;
    backObj.y10++;
    backObj.y11++;
    backObj.y12++;
    backObj.y13++;
    backObj.y14++;
    backObj.y15++;
    backObj.y16++;
    textSize(10);
    text("R", backObj.x1, backObj.y1);
    text("T", backObj.x2, backObj.y2);
    text("Q", backObj.x3, backObj.y3);
    text("A", backObj.x4, backObj.y4);
    text("F", backObj.x5, backObj.y5);
    text("S", backObj.x6, backObj.y6);
    text("Z", backObj.x7, backObj.y7);
    text("4", backObj.x8, backObj.y8);
    textSize(15);
    text("Y", backObj.x9, backObj.y9);
    text("8", backObj.x10, backObj.y10);
    text("L", backObj.x11, backObj.y11);
    text("P", backObj.x12, backObj.y12);
    textSize(25);
    text("I", backObj.x13, backObj.y13);
    text("2", backObj.x14, backObj.y14);
    text("O", backObj.x15, backObj.y15);
    text("V", backObj.x16, backObj.y16);
    
    if (backObj.y1 > 600) {
        backObj.x1 = random(20, 580);
        backObj.y1 = -40;
    }
    if (backObj.y2 > 600) {
        backObj.x2 = random(20, 580);
        backObj.y2 = -40;
    }
    if (backObj.y3 > 600) {
        backObj.x3 = random(20, 580);
        backObj.y3 = -40;
    }
    if (backObj.y4 > 600) {
        backObj.x4 = random(20, 580);
        backObj.y4 = -40;
    }
    if (backObj.y5 > 600) {
        backObj.x5 = random(20, 580);
        backObj.y5 = -40;
    }
    if (backObj.y6 > 600) {
        backObj.x6 = random(20, 580);
        backObj.y6 = -40;
    }
    if (backObj.y7 > 600) {
        backObj.x7 = random(20, 580);
        backObj.y7 = -40;
    }
    if (backObj.y8 > 600) {
        backObj.x8 = random(20, 580);
        backObj.y8 = -40;
    }
    
    if (backObj.y9 > 600) {
        backObj.x9 = random(20, 580);
        backObj.y9 = -40;
    }
    if (backObj.y10 > 600) {
        backObj.x10 = random(20, 580);
        backObj.y10 = -40;
    }
    if (backObj.y11 > 600) {
        backObj.x11 = random(20, 580);
        backObj.y11 = -40;
    }
    if (backObj.y12 > 600) {
        backObj.x12 = random(20, 580);
        backObj.y12 = -40;
    }
    if (backObj.y13 > 600) {
        backObj.x13 = random(20, 580);
        backObj.y13 = -40;
    }
    if (backObj.y14 > 600) {
        backObj.x14 = random(20, 580);
        backObj.y14 = -40;
    }
    if (backObj.y15 > 600) {
        backObj.x15 = random(20, 580);
        backObj.y15 = -40;
    }
    if (backObj.y16 > 600) {
        backObj.x16 = random(20, 580);
        backObj.y16 = -40;
    }
}

var say = "Off";

function arrowChoose () {
    if (keyIsPressed&&keyCode === UP) {
        flip = false;
        say = "Off";
    } else if (keyIsPressed&&keyCode === DOWN) {
        flip = true;
        say = "On";
    }
    if (keyIsPressed&&keyCode === LEFT) {
        cross = "Off";
    } else if (keyIsPressed&&keyCode === RIGHT) {
        cross = "On";
    }
    
    
}

function button (x, y, change) {
    stroke(c);
    time++;
    if (mouseX > x && mouseY > y && mouseX < x+100 && mouseY < y + 100) {
        fill(184, 184, 184);
        if (cross === "Off") {
    cursor("Pointer");
        } else if (cross === "On") {
            cursor("crosshair");
        }
    } else {
        fill(c2);
    }
    if (mouseX > x && mouseY > y && mouseX < x+100 && mouseY < y + 100 && mouseIsPressed && time > 100) {
        scene = change;
        time = 0;
    }
    if (mouseX > x && mouseY > y && mouseX < x+100 && mouseY < y + 100 && mouseIsPressed && change === "game") {
        score = 0;
        speed = 2;
    }
    rect(x, y, 100, 100, 5);
    
}

var keyReleased = function() {
if (keyCode === 65) {
answer = "A";
}
if (keyCode === 66) {
answer = "B";
}
if (keyCode === 67) {
answer = "C";
}
if (keyCode === 68) {
answer = "D";
}
if (keyCode === 69) {
answer = "E";
}
if (keyCode === 70) {
answer = "F";
}
if (keyCode === 71) {
answer = "G";
}
if (keyCode === 72) {
answer = "H";
}
if (keyCode === 73) {
answer = "I";
}
if (keyCode === 74) {
answer = "J";
}
if (keyCode === 75) {
    answer = "K";
}
if (keyCode === 76) {
answer = "L";
}
if (keyCode === 77) {
answer = "M";
}
if (keyCode === 78) {
answer = "N";
}
if (keyCode === 79) {
answer = "O";
}
if (keyCode === 80) {
answer = "P";
}
if (keyCode === 81) {
answer = "Q";
}
if (keyCode === 82) {
answer = "R";
}
if (keyCode === 83) {
answer = "S";
}
if (keyCode === 84) {
answer = "T";
}
if (keyCode === 85) {
answer = "U";
}
if (keyCode === 86) {
answer = "V";
}
if (keyCode === 87) {
answer = "W";
}
if (keyCode === 88) {
answer = "X";
}
if (keyCode === 89) {
answer = "Y";
}
if (keyCode === 90) {
answer = "Z";
}
if (keyCode === 49) {
answer = "1";
}
if (keyCode === 50) {
answer = "2";
}
if (keyCode === 51) {
answer = "3";
}
if (keyCode === 52) {
answer = "4";
}
if (keyCode === 53) {
answer = "5";
}
if (keyCode === 54) {
answer = "6";
}
if (keyCode === 55) {
answer = "7";
}
if (keyCode === 56) {
answer = "8";
}
if (keyCode === 57) {
answer = "9";
}
if (keyCode === 48) {
answer = "0";
}
//println(keyCode);
answered = true;
};

var decideLive = function () {
    
if (answer === letter && answered === true) {
    score++;
    total ++;
} else if (time>100) {
    scene = "death";
}

};

var decideLive2 = function () {
if (letterObj.y > 600 && answered === false && time>100) {
    scene = "death";
}
};

function generateLetter () {
    
    if (answered === true || scene !== "game") {
    
    
    if (answered === true) {
        decideLive();
    letterObj.y = -10;
    letterObj.x = random(20, 380);
    }
    var nextLetter = random(-0.5, 35.49);
    // {
    if (nextLetter < 0.5) {
        letter = "A";
    } else if (nextLetter < 1.5) {
        letter = "B";
    } else if (nextLetter < 2.5) {
        letter = "C";
    } else if (nextLetter < 3.5) {
        letter = "D";
    } else if (nextLetter < 4.5) {
        letter = "E";
    } else if (nextLetter < 5.5) {
        letter = "F";
    } else if (nextLetter < 6.5) {
        letter = "G";
    } else if (nextLetter < 7.5) {
        letter = "H";
    } else if (nextLetter < 8.5) {
        letter = "I";
    } else if (nextLetter < 9.5) {
        letter = "J";
    } else if (nextLetter < 10.5) {
        letter = "K";
    } else if (nextLetter < 11.5) {
        letter = "L";
    } else if (nextLetter < 12.5) {
        letter = "M";
    } else if (nextLetter < 13.5) {
        letter = "N";
    } else if (nextLetter < 14.5) {
        letter = "O";
    } else if (nextLetter < 15.5) {
        letter = "P";
    } else if (nextLetter < 16.5) {
        letter = "Q";
    } else if (nextLetter < 17.5) {
        letter = "R";
    } else if (nextLetter < 18.5) {
        letter = "S";
    } else if (nextLetter < 19.5) {
        letter = "T";
    } else if (nextLetter < 20.5) {
        letter = "U";
    } else if (nextLetter < 21.5) {
        letter = "V";
    } else if (nextLetter < 22.5) {
        letter = "W";
    } else if (nextLetter < 23.5) {
        letter = "X";
    } else if (nextLetter < 24.5) {
        letter = "Y";
    } else if (nextLetter < 25.5) {
        letter = "Z";
    } else if (nextLetter < 26.5) {
        letter = "1";
    } else if (nextLetter < 27.5) {
        letter = "2";
    } else if (nextLetter < 28.5) {
        letter = "3";
    } else if (nextLetter < 29.5) {
        letter = "4";
    } else if (nextLetter < 30.5) {
        letter = "5";
    } else if (nextLetter < 31.5) {
        letter = "6";
    } else if (nextLetter < 32.5) {
        letter = "7";
    } else if (nextLetter < 33.5) {
        letter = "8";
    } else if (nextLetter < 34.5) {
        letter = "9";
    } else if (nextLetter < 35.5) {
        letter = "0";
    } 
    //}
    answered = false;
        
    }
}

function gravity() {
    letterObj.y += speed;
    
}

function drawLetter () {
    time++;
    gravity();
    fill(c);
    textFont(f, 30);
    rotate(4);
    text(letter, letterObj.x, letterObj.y);
}

function game () {
    if (score >= highscore) {highscore = score;}
    decideLive2();
    speed += 0.002;
    background(c2);
    generateLetter();
    drawLetter();
    textFont(f, 20);
    textAlign(CENTER);
    rotate(-4);
    fill(c);
    text("You scored "+score+" points!", 300, 50);
}

function death () {
    if (cross === "Off") {
    cursor();
    } else {
        cursor(CROSS);
    }
    background(c2);
    back();
    rotate(-4);
    button(250, 340, "game");
    
    button(250, 190, "home");
    fill(c);
    textFont(f, 30);
    text("You died with a score of " + score + "!", 300, 100);
    textSize(20);
    fill(c);
    text("Home", 300, 250);
    text("Retry", 300, 400);
}

function surpremeDeath () {
    if (cross === "Off") {
    cursor();
    } else {
        cursor(CROSS);
    }
    background(255, 255, 255);
    back();
    rotate(-4);
    button(250, 340, "game");
    
    button(250, 190, "home");
    fill(c);
    textFont(f, 25);
    text("Wow, you are a pro! You scored" + score + "!", 300, 100);
    textSize(20);
    fill(c);
    text("Home", 300, 250);
    text("Retry", 300, 400);
}

function home () {
    
    textAlign(CENTER);
    if (cross === "Off") {
    cursor();
    } else {
        cursor(CROSS);
    }
    
    background(c2);
    back();
    rotate(-4);
    textFont(createFont("monospace"), 50);
    fill(c);
    text("Type.io", 300, 140);
    textSize(25);
    text("Highscore : "+highscore, 300, 180);

    button(250, 200, "game");
    button(250, 350, "leaderboard");
    button(50, 450, "info");
    textFont(f, 30);
    fill(c);
    text("Play", 300, 260);
    text("Info", 100, 510);
    textSize(15);
    text("Leaderboard", 300, 405);
    
}

function leaderboard () {
    fill(0, 0, 0);
    background(c2);
   if (cross === "Off") {
    cursor();
    } else {
        cursor(CROSS);
    }
    rotate(-4);
    textFont(createFont("monospace"), 40);
    fill(c); 
    back();
    text("Leaderboard", 300, 80);
    textSize(20);
    fill(c);
    textAlign(CENTER, UP);    
   text("1. mr.aura - 157\n2. mr.aura - 93\n3. mattswi - 73\n4. mattswi - 67\nT5. SamM\nT5. Baseball\nT7. Baseball - 60\nT7. mattswi - 60\n9. Cyan Spirit - 56\n10. Baseball - 53", 300, 120);
    button(450, 450, "home");
    fill(c);
    text("Home", 500, 510);
}

function info () {
    arrowChoose();
    if (cross === "Off") {
    cursor();
    } else {
        cursor("crosshair");
    }
    background(c2);
    back();
    rotate(-4);
    button(450, 450, "home");
    fill(c);
    text("Back", 472, 510);
    textSize(40);
    textAlign(CENTER);
    text("Info", 300, 100);
    textAlign(LEFT);
    textSize(20);
    text("Total Points Scored : "+total+"\nHighscore : "+highscore+"\nDark Mode : "+say+"\nCrosshair : "+cross, 40, 140); 
    
    textSize(10);
    text("(Use Up and Down Arrow Keys to change.)\n\n(Use Left and Right Arrow Keys to change.)", 200, 185);
}

var draw = function() {
    inverse();
    if (scene === "game") { 
    game();
    } else if (scene === "death" && score < 75) {
        death();
    } else if (scene === "home") {
        home();
    } else if (scene === "leaderboard") {
        leaderboard();
    } else if (scene === "info") {
        info();
    }
    if (scene === "death" && score >= 75) {
        surpremeDeath();
    }
    
   
    //println(answered + " "+ letterObj.y);
    //println(scene + " " + letter + " " + answered);
};

// HE'S BACK!!!!!!

// If you don't remember who Bob is or never heard of him I highly recommend you check out my series starting here: https://www.khanacademy.org/computer-programming/really-funny-animation-thing/4968683152687104

// That's right guys. Bob is back and honestly this might be my favorite one and better than all the others I've done in the past. 

// So to make a long story short I'm taking a break from college and have been thinking about this for the past year but due to school I haven't been on ka much. But this series has been so popular I've decided to bring it back after leaving it for like... 8 months lol. 
// Hope you all enjoy!!

//PS: This was heavily inspired by Studio C's video on this so yeah huge credit to them for the idea :)

//Lol maybe the alexa one is still better...

var scene = 1;
var font = createFont('Trebuchet MS');
textAlign(CENTER, CENTER);
fill(0, 0, 0);
textFont(font, 30);
rectMode(CENTER);

var avatars = [getImage("creatures/Hopper-Happy"), getImage("creatures/Winston"), getImage("creatures/OhNoes-Happy"), getImage("creatures/Hopper-Cool"), getImage("avatars/piceratops-ultimate"), getImage("avatars/marcimus"), getImage("avatars/leaf-red"), getImage("avatars/mr-pants")];

var bob = function(x, y) {
    pushMatrix();
    translate(x, y);
    rect(200, 220, 75, 75, 3);
    fill(255, 255, 255);
    fill(0, 0, 0);
    ellipse(185, 210, 15, 15);
    ellipse(220, 210, 15, 15);
    line(172, 193, 191, 198);
    line(225, 193, 206, 198);
    noFill();
    arc(203, 230, 40, 20, 0, 180);  
    popMatrix();
};

var confusedBob = function(x, y) {
    pushMatrix();
    translate(x, y);
    rect(200, 220, 75, 75, 3);
    fill(255, 255, 255);
    fill(0, 0, 0);
    ellipse(185, 210, 15, 15);
    ellipse(220, 210, 15, 15);
    line(172, 198, 191, 192);
    noFill();
    arc(203, 240, 40, 20, 180, 360);  
    popMatrix();
};

var angryBob = function(x, y) {
    pushMatrix();
    translate(x, y);
    rect(200, 220, 75, 75, 3);
    fill(255, 255, 255);
    fill(0, 0, 0);
    ellipse(185, 210, 15, 15);
    ellipse(220, 210, 15, 15);
    line(172, 193, 191, 198);
    line(225, 193, 206, 198);
    noFill();
    arc(203, 240, 40, 20, 180, 360);  
    popMatrix();
};

var screamingBob = function(x, y) {
    pushMatrix();
    translate(x + random(-5, 5), y + random(-5, 5));
    rect(200, 220, 75, 75, 3);
    fill(255, 255, 255);
    fill(0, 0, 0);
    ellipse(185, 210, 15, 15);
    ellipse(220, 210, 15, 15);
    line(172, 193, 191, 198);
    line(225, 193, 206, 198);
    noFill();
    arc(203, 240, 40, 20, 180, 360);  
    popMatrix();
};

var mailBox = function(x, y, size) {
    pushMatrix();
    translate(x, y);
    scale(size);
    rect(242, 200, 71, 45);
    rect(199, 228, 15, 100);
    rect(229, 176, 8, 44);
    fill(255, 0, 0);
    rect(243, 161, 34, 14);
    fill(255, 255, 255);
    rect(299, 217, 45, 11);
    popMatrix();
};

var bobSittingInCar = function(x, y, size) {
    pushMatrix();
    translate(x, y);
    scale(size);
    fill(255, 255, 255);
    rect(150, 253, 200, 80, 3);
    fill(255, 255, 255);
    ellipse(90, 312, 58, 58);
    ellipse(211, 312, 60, 60);
    fill(255, 0, 0);
    rect(240, 224, 20, 20, 3);
    rect(240, 283, 20, 20, 3);
    fill(0, 0, 0);
    strokeWeight(5);
    line(210, 341, 210, 283);
    line(237, 299, 184, 322);
    line(237, 327, 184, 297);
    line(90, 341, 90, 283);
    line(113, 299, 64, 322);
    line(113, 327, 66, 297);
    popMatrix();
};

//Credit to Boazon for this sun
var sun = function(x, y, size) {
    noStroke();
    fill(252, 221, 47);
    ellipse(x,y + size / 2,size,size);
    for (var i = size;i > 20;i -= 33) {
        fill(255, 255, 255,60);
        ellipse(x,y+size/2,i,i);
    }
    fill(252, 221, 47);
    pushMatrix();
    translate(x, y + size / 2);
    rotate((frameCount)%360);
    for(var rot = 0; rot < 360; rot += 33){
        pushMatrix();
        rotate(rot);
        rect(0,size / 2.5,6,size/1,10);
        popMatrix();
    }
    popMatrix();
    ellipse(x,y + size / 2,size,size);
    for (var i = size;i > 20;i -= 33) {
        fill(255, 255, 255,60);
        ellipse(x,y+size/2,i,i);
    }
};

var field = function() {
    background(153, 250, 255);
    
    fill(15, 189, 26);
    noStroke();
    rect(200, 374, width, 50);
    sun(350, 30, 40);
    stroke(0, 0, 0);
    fill(255, 255, 255);
};

var pizzaGuy = function(x, y) {
    pushMatrix();
    translate(x, y);
    rect(200, 220, 75, 75, 3);
    fill(255, 255, 255);
    fill(0, 0, 0);
    ellipse(183, 210, 15, 15);
    ellipse(217, 210, 15, 15);
    noFill();
    arc(203, 230, 40, 20, 0, 180);  
    popMatrix();
};

var draw = function() {
    background(255, 255, 255);
    strokeWeight(3);
    noFill();
    rectMode(CENTER);
    
    switch(scene) {
        case 1:
            bob(0, 0);
            text("Hello everyone!", 200, 110);
            break;
        case 2:
            bob(0, 0);
            text("It's me! Bob!", 200, 110);
            break;
        case 3:
            bob(0, 35);
            text("If you don't remember me, then check me out in another program where I'm really happy!", 0, 0, width, 190);
            break;
        case 4:
            bob(0, 35);
            text("Anyways, I'm gonna be playing baseball with some folks in anger management class. Yay!", 0, 0, width, 190);
            break;
        case 5:
            bob(0, 0);
            text("The Last Picked", 0, -50, width, 300);
            break;
        case 6:
            field();
            image(avatars[0], 55, 250, 100, 100);
            image(avatars[1], 260, 250, 100, 100);
            fill(0, 0, 0);
            text("Such an\namazing day!", 105, 200);
            break;
        case 7:
            field();
            image(avatars[0], 55, 250, 100, 100);
            image(avatars[1], 260, 250, 100, 100);
            fill(0, 0, 0);
            text("Anger\nmanagement\nhelped me\nbe a better\nperson!!", 305, 165);
            break;
        case 8:
            field();
            image(avatars[0], 55, 250, 100, 100);
            image(avatars[1], 260, 250, 100, 100);
            fill(0, 0, 0);
            text("Let's see the\nteams for\nbaseball", 105, 195);
            break;
        case 9:
            field();
            image(avatars[2], 10, 250, 100, 100);
            image(avatars[3], 114, 250, 100, 100);
            bob(55, 90);
            image(avatars[5], 292, 264, 100, 100);
            break;
        case 10:
            field();
            image(avatars[0], 55, 250, 100, 100);
            image(avatars[1], 260, 250, 100, 100);
            fill(0, 0, 0);
            text("I choose the\ncool version\nof myself!", 105, 195);
            break;
        case 11:
            field();
            image(avatars[2], 10, 250, 100, 100);
            image(avatars[3], 114, 250, 100, 100);
            bob(55, 90);
            image(avatars[5], 292, 264, 100, 100);
            fill(0, 0, 0);
            text("Yay!", 160, 220);
            break;
        case 12:
            field();
            image(avatars[0], 55, 250, 100, 100);
            image(avatars[1], 260, 250, 100, 100);
            fill(0, 0, 0);
            text("I choose\nOh Noes!", 305, 205);
            break;
        case 13:
            field();
            image(avatars[2], 50, 250, 100, 100);
            bob(20, 90);
            image(avatars[5], 292, 264, 100, 100);
            fill(0, 0, 0);
            text("Yay!", 100, 220);
            break;
        case 14:
            field();
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 313, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("Come on\ndown\nMarcimus!", 110, 183);
            break;
        case 15:
            field();
            bob(-45, 90);
            image(avatars[5], 250, 264, 100, 100);
            fill(0, 0, 0);
            text("Yay!", 295, 240);
            break;
        case 16:
            field();
            image(avatars[5], -24, 267, 100, 100);
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 313, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("Well... that\nonly leaves\none person\nleft...", 309, 183);
            break;
        case 17: 
            field();
            bob(20, 90);
            fill(0, 0, 0);
            text("Yay!", 220, 240);
            break;
        case 18:
            field();
            image(avatars[5], -24, 267, 100, 100);
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 313, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("Come on\nPiceratops!", 309, 205);
            break;
        case 19:
            field();
            confusedBob(20, 90);
            fill(0, 0, 0);
            text("Wait what?", 220, 240);
            break;
        case 20:
            field();
            confusedBob(-85, 90);
            image(avatars[4], 245, 250, 100, 100);
            fill(0, 0, 0);
            text("Oh yeah!\nLet's play\nball!", 288, 190);
            break;
        case 21:
            field();
            confusedBob(-85, 90);
            image(avatars[4], 245, 250, 100, 100);
            fill(0, 0, 0);
            text("Where did\nhe even come\nfrom???", 114, 210);
            break;
        case 22:
            field();
            image(avatars[4], 277, 250, 100, 100);
            image(avatars[5], -24, 267, 100, 100);
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 331, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("Ok... I guess...", 115, 205);
            break;
        case 23:
            field();
            bob(20, 90);
            fill(0, 0, 0);
            text("Yay!\nNow it's me!", 220, 225);
            break;
        case 24:
            field();
            image(avatars[4], 277, 250, 100, 100);
            image(avatars[5], -24, 267, 100, 100);
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 331, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("Come on up\nred leaf!", 115, 193);
            break;
        case 25:
            field();
            angryBob(20, 90);
            fill(0, 0, 0);
            text("WHAT?!?!\nTHAT'S JUST A RED\nLEAF!!!", 220, 203);
            break;
        case 26:
            field();
            image(avatars[6], 69, 249, 100, 100);
            image(avatars[4], 277, 250, 100, 100);
            image(avatars[5], -24, 267, 100, 100);
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 331, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("Well I guess\nthat only leaves\none other\nperson...", 284, 157);
            break;
        case 27:
            field();
            bob(20, 90);
            fill(0, 0, 0);
            text("Finally!\nNow it's me!", 220, 225);
            break;
        case 28:
            field();
            image(avatars[6], 69, 249, 100, 100);
            image(avatars[4], 277, 250, 100, 100);
            image(avatars[5], -24, 267, 100, 100);
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 331, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("Come on over\nmailbox!!", 284, 203);
            break;
        case 29:
            pushMatrix();
            translate(random(-7, 7), random(-7, 7));
            field();
            screamingBob(15, 86);
            fill(0, 0, 0);
            text("WHAT?!?!\nTHAT'S NOT EVEN\nAN ANIMATE\nOJBECT!!!!!!", 220, 170);
            popMatrix();
            break;
        case 30:
            field();
            angryBob(20, 90);
            fill(0, 0, 0);
            text("Haha!\nTime to get\nlucky bat!", 105, 170);
            fill(255, 255, 255);
            mailBox(-90, 125, 0.8);
            break;
        case 31:
            field();
            mailBox(125, 125, 0.8);
            image(avatars[6], 69, 249, 100, 100);
            image(avatars[4], 277, 250, 100, 100);
            image(avatars[5], -24, 267, 100, 100);
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 331, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("Well if you get\nthe mailbox \nI'll get Mr. Pant's\nghost!", 122, 155);
            break;
        case 32:
            field();
            angryBob(20, 90);
            fill(0, 0, 0);
            text("Let's play\nball!!", 105, 195);
            noStroke();
            fill(153, 250, 255, 100);
            image(avatars[7], 55, 240, 100, 100);
            rect(106, 289, 104, 105);
            break;
        case 33:
            pushMatrix();
            translate(random(-10, 10), random(-10, 10));
            field();
            screamingBob(15, 86);
            fill(0, 0, 0);
            text("THIS ISN'T\nFAIR!!!!", 220, 210);
            noStroke();
            fill(153, 250, 255, 100);
            image(avatars[7], 55, 240, 100, 100);
            rect(106, 289, 104, 105);
            popMatrix();
            break;
        case 34:
            field();
            noStroke();
            fill(153, 250, 255, 100);
            image(avatars[7], 55, 240, 100, 100);
            rect(106, 289, 104, 105);
            mailBox(125, 125, 0.8);
            image(avatars[6], 69, 249, 100, 100);
            image(avatars[4], 277, 250, 100, 100);
            image(avatars[5], -24, 267, 100, 100);
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 331, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("I'll take the\nPapa Ron's\npizza guy :)", 305, 175);
            break;
        case 35:
            pushMatrix();
            translate(random(-15, 15), random(-15, 15));
            field();
            screamingBob(15, 86);
            fill(0, 0, 0);
            text("THAT GUY SCAMMED\nME!!!!!", 220, 218);
            popMatrix();
            break;
        case 36:
            field();
            pizzaGuy(-90, 90);
            fill(255, 255, 255);
            angryBob(70, 90);
            fill(0, 0, 0);
            text("Free pizza\non me\nguys! :)", 105, 200);
            break;
        case 37:
            field();
            pizzaGuy(78, 90);
            noStroke();
            fill(153, 250, 255, 100);
            image(avatars[7], 55, 240, 100, 100);
            rect(106, 289, 104, 105);
            mailBox(125, 125, 0.8);
            image(avatars[6], 69, 249, 100, 100);
            image(avatars[4], 277, 250, 100, 100);
            image(avatars[5], -24, 267, 100, 100);
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 331, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("Thanks\nPapa Ron :)", 305, 185);
            break;
        case 38:
            field();
            pizzaGuy(78, 90);
            noStroke();
            fill(153, 250, 255, 100);
            image(avatars[7], 55, 240, 100, 100);
            rect(106, 289, 104, 105);
            mailBox(125, 125, 0.8);
            image(avatars[6], 69, 249, 100, 100);
            image(avatars[4], 277, 250, 100, 100);
            image(avatars[5], -24, 267, 100, 100);
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 331, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("Well I want\na free car\nso...", 100, 175);
            break;
        case 39:
            field();
            angryBob(20, 90);
            fill(0, 0, 0);
            text("You better\nnot say it...", 213, 220);
            break;
        case 40:
            field();
            pizzaGuy(78, 90);
            noStroke();
            fill(153, 250, 255, 100);
            image(avatars[7], 55, 240, 100, 100);
            rect(106, 289, 104, 105);
            mailBox(125, 125, 0.8);
            image(avatars[6], 69, 249, 100, 100);
            image(avatars[4], 277, 250, 100, 100);
            image(avatars[5], -24, 267, 100, 100);
            image(avatars[0], 106, 250, 100, 100);
            image(avatars[1], 214, 250, 100, 100);
            image(avatars[2], 331, 250, 100, 100);
            image(avatars[3], 10, 250, 100, 100);
            fill(0, 0, 0);
            text("Come on down\nAlexa car!", 120, 185);
            break;
        case 41:
            pushMatrix();
            translate(random(-15, 15), random(-15, 15));
            field();
            screamingBob(15, 86);
            fill(0, 0, 0);
            text("THAT CAR SCAMMED\nME!!!!!", 220, 218);
            popMatrix();
            break;
        case 42:
            field();
            angryBob(95, 86);
            fill(0, 0, 0);
            text("Technically the\ntv scammed you...", 145, 185);
            bobSittingInCar(-10, 75, 0.8);
            break;
        case 43:
            field();
            angryBob(95, 86);
            fill(0, 0, 0);
            text("No it didn't!", 295, 235);
            bobSittingInCar(-10, 75, 0.8);
            break;
        case 44:
            field();
            angryBob(95, 86);
            fill(0, 0, 0);
            text("Yes it did", 110, 208);
            bobSittingInCar(-10, 75, 0.8);
            break;
        case 45:
            field();
            angryBob(95, 86);
            fill(0, 0, 0);
            text("No it didn't!", 295, 235);
            bobSittingInCar(-10, 75, 0.8);
            break;
        case 46:
            field();
            angryBob(95, 86);
            fill(0, 0, 0);
            text("Yes it did", 110, 208);
            bobSittingInCar(-10, 75, 0.8);
            break;
        case 47:
            field();
            angryBob(95, 86);
            fill(0, 0, 0);
            text("No it didn't!", 295, 235);
            bobSittingInCar(-10, 75, 0.8);
            break;
        case 48:
            field();
            angryBob(95, 86);
            fill(0, 0, 0);
            text("Yes it did", 110, 208);
            bobSittingInCar(-10, 75, 0.8);
            break;
        case 49:
            pushMatrix();
            translate(random(-20, 20), random(-20, 20));
            field();
            screamingBob(95, 86);
            fill(0, 0, 0);
            text("NO IT DIDN'T!!!!", 295, 235);
            bobSittingInCar(-10, 75, 0.8);
            break;
        case 50:
            field();
            angryBob(95, 86);
            fill(0, 0, 0);
            text("Yes it did", 110, 208);
            bobSittingInCar(-10, 75, 0.8);
            break;
        case 51:
            pushMatrix();
            translate(random(-25, 25), random(-25, 25));
            field();
            screamingBob(15, 86);
            fill(0, 0, 0);
            text("ARHGGHHGHGH!!!!!\nasdfasjkdflasjdf!!!", 220, 218);
            popMatrix();
            break;
        case 52:
            text("In the end, Bob became very angry... again... and accidently caused an earthquake so he was kicked out of the game and sent back to anger management... again...", 0, 20, width, 360);
    }
    
    if(scene >= 53) {
        text("Brought to you\nby Classic Kid!", 200, 140);
            image(getImage("avatars/leafers-seedling"), 140, 200);
    }
};

var mouseClicked = function () {
    scene++;
};



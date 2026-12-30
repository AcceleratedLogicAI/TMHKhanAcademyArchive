//Click to continue

var m = 0;

var s = 0;

var run = false;

var x = 490;

var winston = getImage("creatures/Winston"), hopper = getImage("creatures/Hopper-Happy"), ohNoes = getImage("creatures/OhNoes-Happy"), fred = getImage("cute/CharacterBoy");

function Particle(x, y, c) {
    this.x = x;
    this.y = y;
    this.s = random(10, 15);
    this.c = c;
    
    this.xVel = random(-6, 6);
    this.yVel = random(-6, 6);
}

Particle.prototype.draw = function() {
    noStroke();
    fill(this.c);
    ellipse(this.x, this.y, this.s, this.s);
    
    this.y += this.yVel;
    this.x += this.xVel;
};

var particles = [];

function runParticles() {
    if(frameCount % 2 === 0) {
        for(var i = 0; i < 5; i++) {
            particles.push(new Particle(125, 355, color(255, 255, 0)));
            particles.push(new Particle(127, 355, color(255, 255, 0)));
            particles.push(new Particle(115, 345, color(255, 255, 0)));
            particles.push(new Particle(137, 365, color(255, 255, 0)));
        }
    }
}

function drawParticles() {
    for(var i = 0; i < particles.length; i++) {
        particles[i].draw();
        if(particles[i].y > 400 || particles[i].y < 0 || particles[i].x < 0 || particles[i].x > 400) {
            particles.splice(i, 1);
        }
    }
}

var policeStation = function () {
    background(0, 179, 255);
    noStroke();
    fill(34, 0, 255);
    rect(75, 50, 250, 300);
    fill(232, 0, 0);
    rect(95, 75, 210, 60);
    fill(0);
    textSize(20);
    text("Police Station", 138, 96);
    textSize(10);
    text("We used to have a lot of old bats", 140, 111);
    text("We use guns now", 156, 126);
    fill(0);
    rect(135, 250, 130, 100);
};

var copCar = function () {
    noStroke();
    fill(30, 10, 255);
    rect(x, 315, 80, 20);
    rect(x+20, 300, 40, 15);
    fill(0, 0, 0);
    ellipse(x+20, 335, 20, 20);
    ellipse(x+60, 335, 20, 20);
};

var inCourt = function () {
    fill(105, 50, 5);
    rect(1, 267, 400, 40);
    stroke(12, 10, 20);
    strokeWeight(1);
    fill(28, 13, 1);
    rect(169, 307, 20, 20);
    rect(232, 307, 20, 20);
    rect(148, 307, 20, 20);
    rect(169, 327, 20, 61);
    rect(190, 307, 20, 89);
    rect(211, 307, 20, 55);
    rect(169, 388, 20, 20);
    rect(190, 396, 20, 5);
    rect(211, 362, 20, 70);
    noStroke();
    fill(71, 25, 5);
    rect(1, 218, 68, 50);
    rect(332, 218, 68, 50);
    fill(54, 28, 3);
    rect(150, 327, 30, 100);
    rect(220, 327, 30, 100);
    fill(66, 14, 6);
    rect(1, 248, 150, 158);
    rect(250, 248, 150, 158);
    fill(54, 17, 1);
    rect(181, 203, 40, 64);
};

function mouseClicked() {
    if(s === 0) {
        s = 1;
        m = 1;
        run = true;
    }
    if(s === 1 && run) {
        m ++;
    }
}

draw = function () {
    background(255, 234, 0);
    textSize(20);
    if(s === 0) {
            if (m>10) {
                fill(0, 255, 0);
                text("T", 20, 100);
            }
            if (m>20) {
                text("h", 38, 100);
            }
            if (m>30) {
                text("i", 55, 100);
            }
            if (m>40) {
                text("s", 66, 100);
            }
            if (m>50) {
                text("P", 102, 100);
            }
            if (m>60) {
                text("r", 120, 100);
            }
            if (m>70) {
                text("o", 135, 100);
            }
            if (m>80) {
                text("g", 154, 100);
            }
            if (m>90) {
                text("r", 173, 100);
            }
            if (m>100) {
                text("a", 188, 100);
            }
            if (m>110) {
                text("m", 209, 100);
            }
            if (m>120) {
                text("I", 256, 100);
            }
            if (m>130) {
                text("s", 269, 100);
            }
            if (m>140) {
                text("P", 20, 130);
            }
            if (m>150) {
                text("r", 39, 130);
            }
            if (m>160) {
                text("e", 55, 130);
            }
            if (m>170) {
                text("s", 75, 130);
            }
            if (m>180) {
                text("e", 95, 130);
            }
            if (m>190) {
                text("n", 113, 130);
            }
            if (m>210) {
                text("t", 132, 130);
            }
            if (m>220) {
                text("e", 147, 130);
            }
            if (m>240) {
                text("d", 165, 130);
            }
            if (m>250) {
                text("B", 204, 130);
            }
            if (m>255) {
                text("y", 221, 130);
            }
            if (m>260) {
                text(",", 232, 130);
            }
            if (m>350) {
                background(255, 234, 0);
                stroke(0, 255, 0);
                strokeWeight(20);
                line(50, 100, 50, 170);
                line(50, 100, 90, 170);
                line(90, 170, 130, 100);
                line(130, 100, 130, 170);
                textSize(25);
                text("arksman", 142, 159);
                text("1273\nand\nFork", 206, 180);
            }
        m++;    
    }   else if (s === 1) {     
            if (m>1 && m < 64) {
                policeStation();
                copCar();
                x -= 3;
                if (x < 170) {
                    x += 3;
                }
            }
            if (m > 2) {
                policeStation();
                copCar();
                textSize(20);
                text('"Get out you criminal!" - Cop 1', 75, 200);
            }
            if (m > 3) {
                policeStation();
                copCar();
                textSize(20);
                text('"I keep on telling you, I am not a criminal!" - Winston', 21, 200, 400, 400);
            }
            if (m > 4) {
                policeStation();
                copCar();
                textSize(20);
                text('"Stop! Just confess that you are guilty!" - cop 1', 34, 200, 384, 400);
            }
            if (m > 5) {
                policeStation();
                copCar();
                textSize(20);
                text('"But I am not guilty!" - Winston', 78, 200);
            }
            if (m > 6) {
                policeStation();
                copCar();
                textSize(20);
                text('"You are, you little salimander!" - cop 1', 35, 200);
            }
            if (m > 7) {
                policeStation();
                copCar();
                textSize(20);
                text('"Little? If I am little then you are a microscopic!" - Winston', 12, 200, 400, 400);
            }
            if (m > 8) {
                policeStation();
                copCar();
                textSize(20);
                text('"For once you are right! You ARE big..."', 35, 200);
            }
            if (m > 9) {
                policeStation();
                copCar();
                textSize(20);
                text('"...and fat..."', 163, 200);
            }
            if (m > 10) {
                policeStation();
                copCar();
                textSize(20);
                text('"...and a..." - cop 1', 139, 200);
            }
            if (m > 11) {
                policeStation();
                copCar();
                textSize(20);
                text('"What did you just call me?!?" - Winston', 18, 200);
            }
            if (m > 12) {
                policeStation();
                copCar();
                textSize(20);
                text('"Fat. I called you fat!" - cop 1', 78, 200);
            }
            if (m > 13) {
                policeStation();
                copCar();
                textSize(20);
                text('"OH YOU SNITCHER!!" - Winston', 60, 200);
            }
            if (m > 14) {
                policeStation();
                copCar();
                textSize(20);
                text('"WHAT DID YOU JUS..." - cop 1', 76, 200);
            }
            if (m > 15) {
                pushMatrix();
                translate(random(-5, 5), random(-5, 5));
                policeStation();
                copCar();
                textSize(20);
                text('"STOP!!!!!!!!!!!" - cop 2', 117, 200);
                popMatrix();
            }
            if (m > 16) {
                background(255, 234, 0);
                fill(0, 255, 0);
                text("About five hours later...", 101, 200);
            }
            if (m > 17) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                fill(0, 0, 0);
                text("The criminal can come up now", 97, 154);
                inCourt();
            }
            if (m > 18) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("I keep on telling you. I'm not a crim...", 97, 377);
            }
            if (m > 19) {
                background(194, 125, 14);
                pushMatrix();
                translate(random(-5, 5), random(-5, 5));
                image(getImage("creatures/OhNoes"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                popMatrix();
                textSize(49);
                fill(0, 0, 0);
                text("STOP!", 132, 121);
                inCourt();
            }
            if (m > 20) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("Well, ok. But no one has told me why I am being arrested!", 26, 377);
            }
            if (m > 21) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                fill(0, 0, 0);
                text("You know why. You did a very bad thing that you wont confess. Just please confess this terrible crime. Also, tell us what it was too, so that we know you are completly telling the truth.", 11, 102, 390, 480);
                inCourt();
            }
            if (m > 22) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("I don't know.", 165, 377);
            }
            if (m > 23) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                fill(0, 0, 0);
                text("What do you mean; I don't know?", 92, 154);
                inCourt();
            }
            if (m > 24) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("I don't know. Everything you asked me. I don't know", 30, 377);
            }
            if (m > 25) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes"), 176, 161, 52, 52);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                fill(0, 0, 0);
                text("Liar!", 189, 154);
                inCourt();
            }
            if (m > 26) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 52, 52);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                fill(0, 0, 0);
                text("Wait!", 15, 154);
                inCourt();
            }
            if (m > 27) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 52, 52);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                fill(0, 0, 0);
                text("Shoudn't he come up here?", 1, 154);
                inCourt();
            }
            if (m > 28) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes"), 176, 161, 52, 52);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                fill(0, 0, 0);
                text("Oh yes. Thank you for reminding me, Fred.", 78, 154);
                inCourt();
            }
            if (m > 29) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes"), 176, 161, 52, 52);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                fill(0, 0, 0);
                text("Come on up, Winston.", 136, 154);
                inCourt();
            }
            if (m > 30) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("OK.", 190, 377);
            }
            if (m > 31) {
                background(255, 234, 0);
                fill(0, 255, 0);
                text("A few seconds later...", 125, 200);
            }
            if (m > 32) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("Now I'm up here. What do we do know?", 290, 134, 118, 400);
            }
            if (m > 33) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("Um...", 187, 134);
            }
            if (m > 34) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("Um......", 187, 134);
            }
            if (m > 35) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("Um.......", 187, 134);
            }
            if (m > 36) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("I remember now!", 149, 134);
            }
            if (m > 37) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("We welcome up the Jury!", 119, 134);
            }
            if (m > 38) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("Wait!", 355, 134);
            }
            if (m > 39) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("Why are there so many exclamation points?!", 310, 104, 100, 400);
            }
            if (m > 40) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("Good Question", 148, 134);
            }
            if (m > 41) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("Ok. Now lets welcome up the Jury", 96, 134);
            }
            if (m > 42) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                inCourt();
                textSize(15);
                fill(0, 0, 0);
                text("Ok. I have no idea what to do here.", 96, 380);
            }
            if (m > 43) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("You don't need to do anything. Just \ncome up here.", 96, 125);
            }
            if (m > 44) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                inCourt();
                textSize(15);
                fill(0, 0, 0);
                text("Uh, Ok. This is going to be awkward.", 96, 380);
            }
            if (m > 45) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("avatars/spunky-sam"), 82, 190, 60, 60);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                textSize(15);
                inCourt();
                fill(0, 0, 0);
                text("Excellent! Now let's welcome up the defendant.", 44, 140);
            }
            if (m > 46) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("avatars/spunky-sam"), 82, 190, 60, 60);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                inCourt();
                textSize(15);
                fill(0, 0, 0);
                text("Uggh. I hate this stuff.", 130, 380);
            }
            if (m > 47) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("avatars/spunky-sam"), 82, 190, 60, 60);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                image(getImage("creatures/Hopper-Cool"), 260, 200, 50, 50);
                inCourt();
                textSize(15);
                fill(0, 0, 0);              
                text("", 130, 380);
            }
            if (m > 48) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("avatars/spunky-sam"), 82, 190, 60, 60);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                image(getImage("creatures/Hopper-Cool"), 260, 200, 50, 50);
                inCourt();
                textSize(15);
                fill(0, 0, 0);              
                text("HOPPER! No sunglasses in court!!!", 84, 150);
            }
            if (m > 49) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("avatars/spunky-sam"), 82, 190, 60, 60);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                image(getImage("creatures/Hopper-Happy"), 260, 200, 50, 50);
                inCourt();
                textSize(15);
                fill(0, 0, 0);              
                text("", 130, 380);
            }
            if (m > 50) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("avatars/spunky-sam"), 82, 190, 60, 60);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                image(getImage("creatures/Hopper-Happy"), 260, 200, 50, 50);
                inCourt();
                textSize(15);
                fill(0, 0, 0);              
                text("    Ok. Defendant, what do you have to say?", 54, 150);
            }
            if (m > 51) {
                background(194, 125, 14);
                pushMatrix();
                scale(1.7);
                translate(-182, -71);
                inCourt();
                popMatrix();
                pushMatrix();
                translate(-8, 131);
                rotate(14);
                image(getImage("creatures/OhNoes-Happy"), 0, 0, 100, 100);
                popMatrix();
                pushMatrix();
                translate(314, 214);
                scale(-1, 1);
                imageMode(CENTER);
                image(getImage("creatures/Winston"), 0, 0, 100, 100);
                popMatrix();
                imageMode(CORNER);
                image(getImage("creatures/Hopper-Happy"), 137, 200, 100, 100);
                textSize(15);
                fill(0, 0, 0);              
                text("Ok. So Winston here said that the Doughnut Shop Clerk\nwas weird. He is sorry for that. And the Clerk...", 21, 34);
            }
            if (m > 52) {
                background(194, 125, 14);
                pushMatrix();
                scale(1.7);
                translate(-182, -71);
                inCourt();
                popMatrix();
                pushMatrix();
                translate(-8+random(-5, 5), 131+random(-5, 5));
                rotate(14);
                image(getImage("creatures/OhNoes"), 0, 0, 100, 100);
                popMatrix();
                pushMatrix();
                translate(314, 214);
                scale(-1, 1);
                imageMode(CENTER);
                image(getImage("creatures/Winston"), 0, 0, 100, 100);
                popMatrix();
                imageMode(CORNER);
                image(getImage("creatures/Hopper-Happy"), 137, 200, 100, 100);
                textSize(35);
                fill(0, 0, 0);              
                text("STOP", 21, 114);
            }
            if (m > 53) {
                background(194, 125, 14);
                pushMatrix();
                scale(1.7);
                translate(-182, -71);
                inCourt();
                popMatrix();
                pushMatrix();
                translate(-8, 131);
                rotate(14);
                
                image(getImage("creatures/OhNoes"), 0, 0, 100, 100);
                popMatrix();
                pushMatrix();
                translate(314, 214);
                scale(-1, 1);
                imageMode(CENTER);
                image(getImage("creatures/Winston"), 0, 0, 100, 100);
                popMatrix();
                imageMode(CORNER);
                image(getImage("creatures/Hopper-Happy"), 137, 200, 100, 100);
                textSize(15);
                fill(0, 0, 0);              
                text("Hopper, why are you defending Winston\nfor something he said? He is here,  \nbecause he set the bomb.", 21, 34);
            }
            if (m > 54) {
                background(194, 125, 14);
                pushMatrix();
                scale(1.7);
                translate(-182, -71);
                inCourt();
                popMatrix();
                pushMatrix();
                imageMode(CENTER);
                translate(30, 187);
                scale(-1, 1);
                rotate(6);
                image(getImage("creatures/OhNoes"), 0, 0, 100, 100);
                imageMode(CORNER);
                popMatrix();
                pushMatrix();
                translate(314, 214);
                scale(-1, 1);
                imageMode(CENTER);
                image(getImage("creatures/Winston"), 0, 0, 100, 100);
                popMatrix();
                imageMode(CORNER);
                image(getImage("creatures/Hopper-Happy"), 137, 200, 100, 100);
                textSize(15);
                fill(0, 0, 0);              
                text("Fred, give a report on what you saw.", 21, 34);
            }
            if (m > 55) {
                background(194, 125, 14);
                pushMatrix();
                scale(1.6);
                pushMatrix();
                translate(199, 185);
                imageMode(CENTER);
                scale(-1, 1);
                rotate(15);
                image(getImage("creatures/OhNoes-Happy"), 0, 0, 50, 50);
                imageMode(CORNER);
                popMatrix();
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("avatars/spunky-sam"), 82, 190, 60, 60);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                image(getImage("creatures/Hopper-Happy"), 260, 200, 50, 50);
                inCourt();
                popMatrix();
                textSize(15);
                fill(0, 0, 0);              
                text('Certainly. I was walking down the sidewalk past the\nDoughnut shop, when it exploded. And then I see \nHopper and Winston. And Hopper says "You should not\nhave set that.". So then I came strait here, and reported.', 25, 150);
            }
            if (m > 56) {
                background(194, 125, 14);
                pushMatrix();
                scale(1.6);
                pushMatrix();
                translate(199, 185);
                imageMode(CENTER);
                scale(-1, 1);
                rotate(15);
                image(getImage("creatures/OhNoes-Happy"), 0, 0, 50, 50);
                imageMode(CORNER);
                popMatrix();
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("avatars/spunky-sam"), 82, 190, 60, 60);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                image(getImage("creatures/Hopper-Happy"), 260, 200, 50, 50);
                inCourt();
                popMatrix();
                textSize(15);
                fill(0, 0, 0);              
                text('Thank you, Fred.', 247, 240);
            }
            if (m > 57) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                image(getImage("cute/CharacterBoy"), -9, 139, 82, 101);
                image(getImage("avatars/spunky-sam"), 82, 190, 60, 60);
                image(getImage("creatures/Winston"), 346, 173, 50, 50);
                image(getImage("creatures/Hopper-Happy"), 260, 200, 50, 50);
                inCourt();
                textSize(15);
                fill(0, 0, 0);              
                text("    So you see, the facts are clear.", 81, 150);
            }
            if (m > 58) {
                background(194, 125, 14);
                pushMatrix();
                scale(1.7);
                translate(-182, -71);
                inCourt();
                popMatrix();
                pushMatrix();
                translate(-8, 131);
                rotate(14);
                
                image(getImage("creatures/OhNoes-Happy"), 0, 0, 100, 100);
                popMatrix();
                pushMatrix();
                translate(314, 214);
                scale(-1, 1);
                imageMode(CENTER);
                image(getImage("creatures/Winston"), 0, 0, 100, 100);
                popMatrix();
                imageMode(CORNER);
                image(getImage("creatures/Hopper-Happy"), 137, 200, 100, 100);
                textSize(15);
                fill(0, 0, 0);              
                text("Wait! I didn't say you should'nt have set that,\nI said you shouldn't have SAID that.", 66, 106);
                stroke(0);
                line(185, 190, 200, 132);
            }
            if (m > 59) {
                background(194, 125, 14);
                pushMatrix();
                scale(1.7);
                translate(-182, -71);
                inCourt();
                popMatrix();
                pushMatrix();
                translate(-8, 131);
                rotate(14);
                
                image(getImage("creatures/OhNoes"), 0, 0, 100, 100);
                popMatrix();
                pushMatrix();
                translate(314, 214);
                scale(-1, 1);
                imageMode(CENTER);
                image(getImage("creatures/Winston"), 0, 0, 100, 100);
                popMatrix();
                imageMode(CORNER);
                image(getImage("creatures/Hopper-Happy"), 137, 200, 100, 100);
                textSize(15);
                fill(0, 0, 0);              
                text("You're a bad liar, Hopper.", 37, 106);
                stroke(0);
                line(73, 155, 100, 113);
            }
            if (m > 60) {
                background(194, 125, 14);
                pushMatrix();
                scale(1.7);
                translate(-182, -71);
                inCourt();
                popMatrix();
                pushMatrix();
                translate(-8, 131);
                rotate(14);
                
                image(getImage("creatures/OhNoes-Happy"), 0, 0, 100, 100);
                popMatrix();
                pushMatrix();
                translate(314, 214);
                scale(-1, 1);
                imageMode(CENTER);
                image(getImage("creatures/Winston"), 0, 0, 100, 100);
                popMatrix();
                imageMode(CORNER);
                image(getImage("creatures/Hopper-Happy"), 137, 200, 100, 100);
                textSize(15);
                fill(0, 0, 0);              
                text("But it's true! I said it myself!", 66, 106);
                stroke(0);
                line(185, 190, 200, 132);
            }
            if (m > 61) {
                background(194, 125, 14);
                pushMatrix();
                scale(1.7);
                translate(-182, -71);
                inCourt();
                popMatrix();
                pushMatrix();
                translate(-8, 131);
                rotate(14);
                
                image(getImage("creatures/OhNoes"), 0, 0, 100, 100);
                popMatrix();
                pushMatrix();
                translate(314, 214);
                scale(-1, 1);
                imageMode(CENTER);
                image(getImage("creatures/Winston"), 0, 0, 100, 100);
                popMatrix();
                imageMode(CORNER);
                image(getImage("creatures/Hopper-Happy"), 137, 200, 100, 100);
                textSize(15);
                fill(0, 0, 0);              
                text("Stop. I sentence you, Hopper for lying, and you, \nWinston for setting the bomb. Fred and Sam, lead \nthem to their cell.", 37, 106);
                stroke(0);
                line(73, 169, 100, 144);
            }
            if (m > 62) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Hmm"), 176, 161, 50, 50);
                inCourt();
                image(getImage("cute/CharacterBoy"), 150, 280, 50, 80);
                image(getImage("avatars/spunky-sam"), 201, 280, 50, 50);
                image(getImage("creatures/Winston"), 201, 347, 50, 50);
                image(getImage("creatures/Hopper-Cool"), 150, 347, 50, 50);
                textSize(15);
                fill(0, 0, 0);              
                text("", 54, 150);
            }
            if (m > 63) {
                background(194, 125, 14);
                image(getImage("creatures/OhNoes-Happy"), 176, 161, 50, 50);
                inCourt();
                textSize(15);
                fill(0, 0, 0);              
                text("", 54, 150);
            }
            if (m > 64&&m<65) {
                background(255, 234, 0);
                fill(0, 255, 0);
                text("1 minute later...", 125, 200);
                x = 170;
            }
            if (m>65) {
                policeStation();
                copCar();
                x += 3;
            }
            if (m > 66) {
                background(255, 234, 0);
                fill(0, 255, 0);
                textSize(20);
                text("10 minutes later...", 125, 200);
            }
            if(m>67) {
                background(61, 32, 1);
                image(winston, 53, 300, 100, 100);
                image(hopper, 250, 300, 100, 100);
                for(var i = -50; i < 450; i+=44) {
                    strokeWeight(15);
                    stroke(0);
                    line(i, 0, i, 400);
                }
                fill(100);
                textSize(20);
                text("We need to get out of here", 147, 277);
            }
            if(m>68) {
                background(61, 32, 1);
                image(winston, 53, 300, 100, 100);
                image(hopper, 250, 300, 100, 100);
                for(var i = -50; i < 450; i+=44) {
                    strokeWeight(15);
                    stroke(0);
                    line(i, 0, i, 400);
                }
                fill(100);
                textSize(20);
                text("We're (cough) in (choke) luck...(gasp)", 50, 277);
            }
            if(m>69) {
                background(61, 32, 1);
                image(winston, 53, 300, 100, 100);
                image(hopper, 250, 300, 100, 100);
                for(var i = -50; i < 450; i+=44) {
                    strokeWeight(15);
                    stroke(0);
                    line(i, 0, i, 400);
                }
                fill(100);
                textSize(20);
                text("Ah...ah...ah", 50, 277);
            }
            if(m>70&&m<72) {
                background(61, 32, 1);
                image(winston, 53, 300, 100, 100);
                image(hopper, 250, 300, 100, 100);
                runParticles();
                drawParticles();
                fill(100);
                textSize(73);
                text("CHOOO", 50, 277);
            }
            if(m>71) {
                background(61, 32, 1);
                image(winston, 53, 300, 100, 100);
                image(hopper, 250, 300, 100, 100);
                //runParticles();
                drawParticles();
                fill(100);
                textSize(20);
                text("*Chough*...*Chough*...", 50, 277);
            }
            if(m>71) {
                background(61, 32, 1);
                image(winston, 53, 300, 100, 100);
                image(hopper, 250, 300, 100, 100);
                //runParticles();
                drawParticles();
                fill(100);
                textSize(20);
                text("See? I sneezed the bars down.", 50, 277);
            }
            if(m>72) {
                background(61, 32, 1);
                image(winston, 53, 300, 100, 100);
                image(hopper, 250, 300, 100, 100);
                //runParticles();
                drawParticles();
                fill(100);
                textSize(20);
                text("Let's go back to my house.", 50, 277);
            }
            if(m>73) {
                background(61, 32, 1);
                image(winston, 53, 300, 100, 100);
                image(hopper, 250, 300, 100, 100);
                //runParticles();
                //drawParticles();
                fill(100);
                textSize(20);
                text("Ok.", 284, 277);
            }
            if(m>74) {
                background(61, 32, 1);
                //image(winston, 53, 300, 100, 100);
               // image(hopper, 250, 300, 100, 100);
                //runParticles();
                //drawParticles();
                fill(100);
                textSize(20);
                //text("Ok.", 284, 277);
            }
            if (m > 75) {
                background(255, 234, 0);
                fill(0, 255, 0);
                textSize(20);
                text("Several minutes later...", 125, 200);
            }
            if(m>76) {
                background(61, 32, 1);
                //image(winston, 53, 300, 100, 100);
               // image(hopper, 250, 300, 100, 100);
                //runParticles();
                //drawParticles();
                fill(100, 50);
                textSize(20);
                text("Winston?", 74, 251);
                strokeWeight(1);
                line(65, 251, 0, 270);
            }
            if(m>77) {
                background(61, 32, 1);
                //image(winston, 53, 300, 100, 100);
               // image(hopper, 250, 300, 100, 100);
                //runParticles();
                //drawParticles();
                fill(100, 100);
                textSize(20);
                text("Hopper?", 74, 251);
                strokeWeight(1);
                line(65, 251, 0, 290);
            }
            if(m>78) {
                background(61, 32, 1);
                //image(winston, 53, 300, 100, 100);
               // image(hopper, 250, 300, 100, 100);
                //runParticles();
                //drawParticles();
                fill(100, 250);
                textSize(20);
                text("Guys?", 74, 251);
                strokeWeight(1);
                line(65, 251, 0, 309);
            }
            if(m>79) {
                background(61, 32, 1);
                image(getImage("creatures/OhNoes"), 53, 300, 100, 100);
               // image(hopper, 250, 300, 100, 100);
                //runParticles();
                //drawParticles();
                fill(100, 250);
                textSize(20);
                text("Where are they?", 74, 251);
                //strokeWeight(1);
                //line(65, 251, 0, 309);
            }
            if(m>80) {
                background(61, 32, 1);
                image(getImage("creatures/OhNoes"), 53, 300, 100, 100);
                image(getImage("avatars/spunky-sam"), 250, 286, 100, 100);
                //runParticles();
                //drawParticles();
                fill(100, 250);
                textSize(20);
                text("They don't appear to be here.", 129, 251);
                //strokeWeight(1);
                //line(65, 251, 0, 309);
            }
            if(m>81) {
                background(61, 32, 1);
                image(getImage("creatures/OhNoes"), 53, 300, 100, 100);
                image(getImage("avatars/spunky-sam"), 250, 286, 100, 100);
                //runParticles();
                //drawParticles();
                fill(100, 250);
                textSize(20);
                text("The bars are broken to bits on the ground.", 14, 251);
                //strokeWeight(1);
                //line(65, 251, 0, 309);
            }
            if(m>82) {
                background(61, 32, 1);
                image(getImage("creatures/OhNoes"), 53, 300, 100, 100);
                image(getImage("avatars/spunky-sam"), 250, 286, 100, 100);
                //runParticles();
                //drawParticles();
                fill(100, 250);
                textSize(20);
                text("And there's donut vomit everywhere.", 14, 251);
                //strokeWeight(1);
                //line(65, 251, 0, 309);
            }
            if(m>83) {
                background(61, 32, 1);
                image(getImage("creatures/OhNoes"), 53, 300, 100, 100);
                image(getImage("avatars/spunky-sam"), 250, 286, 100, 100);
                //runParticles();
                //drawParticles();
                fill(100, 250);
                textSize(20);
                text("They must have escaped!", 14, 251);
                //strokeWeight(1);
                //line(65, 251, 0, 309);
            }
            if(m>84) {
                background(61, 32, 1);
                image(getImage("creatures/OhNoes"), 53, 300, 100, 100);
                image(getImage("avatars/spunky-sam"), 250, 286, 100, 100);
                //runParticles();
                //drawParticles();
                fill(100, 250);
                textSize(20);
                text("Let's go find them.", 14, 251);
                //strokeWeight(1);
                //line(65, 251, 0, 309);
            }
            if (m > 85) {
                background(255, 234, 0);
                fill(0, 255, 0);
                textSize(20);
                text("What happened next? Subscribe \nfor the next episode. Bye.", 93, 136);
            }
    }
};


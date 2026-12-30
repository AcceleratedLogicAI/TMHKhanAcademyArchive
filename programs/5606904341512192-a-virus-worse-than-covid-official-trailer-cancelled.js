/**

IMPORTANT: A Virus Worse than Covid has been cancelled. You can find out more here:
https://www.khanacademy.org/computer-programming/important-announcement/5875586267987968

    JJJJJJJJJJJJJJJ KKKKK   KKKKK
    J             J K   K  K   K
    JJJJJJ   JJJJJJ K   K K   K
         J   J      K    K   K
         J   J      K       K
 JJJJ    J   J      K       K
 J  J    J   J      K    K   K
 J   JJJJ   J       K   K K   K
  J        J        K   K  K   K
   JJJJJJJJ         KKKKK   KKKKK
   
 A N I M A T I O N  S T U D I O S
 
 @Log {
     Wed, 2/9/22 8:30 CST: Started
     Wed, 2/9/22 12:00 CST: Released
     Wed, 2/9/22 5:30 CST: 5 votes and 40th on the HL!
     Wed, 2/9/22 7:30 CST: 15 votes and 17th on the HL!
     Thu, 2/9/23 6:00 AM CST: 33 votes and 6th on the HL!
     Thu, 2/9/23 10:45 CST: 53 votes and 5th on the HL!
     Thu, 2/9/23 2:00 CST: 57 votes and 5th on the HL! Thank you everybody!
 }
 
 TO TMH:
 BTW, of course, TMH! I can use all the help I can get! Can you also maybe update my subpage? I have a problem with chatting so I cant. (It would also be really nice if you could put a comment on this program that says in bold,
 "NOW HIRING. Just fill out this form:
 Level: [Beginner, Intermediate, Advanced]
 Best program: [link]
 Percentage of "Intro to JS" completed: [__%]
 Desired Rank: [Animator, Graphic Designer, etc.]
**/

// Setup {
    textAlign(CENTER, CENTER);
    smooth();
    var program;
    var imageIndex = 0;
    var scene = 0;
    var t = 0;
//}

// Loading {
var khan_2018 = function(x, y, s, clr){
    var r2018 = 0;
    pushMatrix();
        translate(x-245, y-145);
        scale(s/100);
        
        noFill();
        strokeWeight(8);
        for(var i = 0; i < 300; i += 2){
            stroke(clr, i/5);
            arc(300, 200, 100, 100, r2018+i, r2018+i+2);
        }
        
        r2018 += 6;
    popMatrix();
};
var font = {
    light: createFont("Aviner Next"),
    bold: createFont("Trechebut MS Bold"),
    italic: createFont("Trechebut MS Italic")
};
var transition = {
    active: false,
    out: false,
    t: 0,
    next: '',
    run: function(){
        if (this.actve) {
        }
    }
};
var imgs = {
    bk: function() {
        background(255, 0, 0);
        return get(0, 0, 600, 600);
    },
};
var curLoad = 0;
var loaded = false;
var load = function(){
    var obj = Object.keys(imgs);
    background(0, 0, 0, 0);
    imgs[obj[curLoad]] = imgs[obj[curLoad]]();
    curLoad++;

    background(0, 0, 0);
    if(curLoad<obj.length){
        textSize(50);
        khan_2018(300, 300, 40, color(255, 255, 255));
        loaded = false;
    }
    else{
        loaded = true;
        scene = 2;
    }
};
//}

var ratingt = 0;
var rating = function() {
    ratingt++;
    textFont(font.bold);
    background(16, 87, 23);
    stroke(255, 255, 255);
    noFill();
    strokeWeight(5);
    rect(300, 400, 500, 200);
    strokeCap(SQUARE);
    line(50, 465, 550, 465);
    line(215, 465, 215, 300);
    noStroke();
    fill(255, 255, 255);
    textSize(20);
    text("THE FOLLOWING PREVIEW HAS BEEN APPROVED FOR", 300, 105);
    textSize(50);
    text("ALL AUDIENCES", 300, 150);
    textSize(20);
    text("BY THE ME ASSOCIATION", 300, 195);
    textSize(70);
    text("PG", 130, 380);
    textSize(20);
    text("PARENTAL GUIDENCE SUGGESTED", 300, 482);
    textSize(25);
    text("SOME FLASHING LIGHTS\nMAY BE HARMFUL TO\nPHOTOSENSITIVE\nVIEWERS", 380, 385);
    if (ratingt >= 600) {
        scene = 1;
    }
};
var shadow1 = color(0, 0, 0, 50);
var turnedAround = false;
var winstonSmile = false;
var winnifer = false;
var drawWinston = function(faceX, faceY, faceSize) {
        noStroke();
        fill(shadow1, 25);
        if (turnedAround === false) {
            ellipse(faceX - faceSize/40, faceY + faceSize/50, faceSize, faceSize);//shadow
            fill(246, 235, 21);
            ellipse(faceX, faceY, faceSize, faceSize); // face
            fill(0, 0, 0);
            ellipse(faceX - faceSize/7, faceY - faceSize/5.65, faceSize/8, faceSize/8); // eyes
            ellipse(faceX + faceSize/3, faceY - faceSize/4.5, faceSize/8, faceSize/8);
            fill(237, 33, 36);
            if (winstonSmile === false) {
                ellipse(faceX + faceSize/6, faceY + faceSize/8.8, faceSize/2.5, faceSize/2.2); // mouth
            }
            if (winnifer === true) {
                stroke(143, 87, 31);
                noFill();
                strokeWeight(faceSize/10);
                arc(faceX, faceY, faceSize + faceSize/10, faceSize + faceSize/10, 180, 360);
                line(faceX - faceSize/1.8, faceY, faceX - faceSize/1.8, faceY + faceSize/4);
                line(faceX + faceSize/1.8, faceY, faceX + faceSize/1.8, faceY + faceSize/4);
            }
        }
        if (turnedAround === true) {
            ellipse(faceX + faceSize/40, faceY + faceSize/50, faceSize, faceSize);//shadow
            fill(255, 255, 0);
            ellipse(faceX, faceY, faceSize, faceSize); // face
            fill(0, 0, 0);
            ellipse(faceX + faceSize/7, faceY - faceSize/5.65, faceSize/8, faceSize/8); // eyes
            ellipse(faceX - faceSize/3, faceY - faceSize/4.5, faceSize/8, faceSize/8);
            fill(255, 0, 0);
            ellipse(faceX - faceSize/6, faceY + faceSize/8.8, faceSize/2.5, faceSize/2.2); // mouth
            if (winnifer === true) {
                stroke(143, 87, 31);
                noFill();
                strokeWeight(faceSize/10);
                arc(faceX, faceY, faceSize + faceSize/10, faceSize + faceSize/10, 180, 360);
                line(faceX - faceSize/1.8, faceY, faceX - faceSize/1.8, faceY + faceSize/4);
                line(faceX + faceSize/1.8, faceY, faceX + faceSize/1.8, faceY + faceSize/4);
            }
        }
    };
var shadow = color(255, 255, 255);
var drawWinstonVirus = function(faceX, faceY, faceSize) {
    if (!turnedAround) {
    noStroke();
    fill(shadow, 50);
    ellipse(faceX - faceSize/40, faceY + faceSize/50, faceSize, faceSize);//shadow
    fill(8, 20, 234);
    ellipse(faceX, faceY, faceSize, faceSize);
    fill(255, 255, 255);
    ellipse(faceX - faceSize/7, faceY - faceSize/5.65, faceSize/8, faceSize/8);//eyes
    ellipse(faceX + faceSize/3, faceY - faceSize/4.5, faceSize/8, faceSize/8);
    fill(18, 221, 219);
    ellipse(faceX + faceSize/6, faceY + faceSize/8.8, faceSize/2.5, faceSize/2.2);
    }
    if (turnedAround) {
        ellipse(faceX + faceSize/40, faceY + faceSize/50, faceSize, faceSize);//shadow
        fill(8, 20, 234);
        ellipse(faceX, faceY, faceSize, faceSize); // face
        fill(255, 255, 255);
        ellipse(faceX + faceSize/7, faceY - faceSize/5.65, faceSize/8, faceSize/8); // eyes
        ellipse(faceX - faceSize/3, faceY - faceSize/4.5, faceSize/8, faceSize/8);
        fill(18, 221, 219);
            ellipse(faceX - faceSize/6, faceY + faceSize/8.8, faceSize/2.5, faceSize/2.2); // mouth
    }
};
var supaCoolDonut = function (xx, yy, scl) {
    ellipse(xx, yy, 30, 30);
    pushMatrix();
    translate(xx, yy);
    scale(scl);
    translate(-xx, -yy);
    fill(245, 195, 108);
    ellipse(xx, yy, 150, 150);
    fill(237, 0, 229);
    noStroke();
    ellipse(xx, yy - 15, 140, 120);
    arc(xx, yy + 40, 30, 50, 0, 180);
    arc(xx - 35, yy + 28, 30, 40, 0, 180);
    arc(xx + 30, yy + 30, 30, 40, 0, 180);
    arc(xx + 65, yy, 15, 40, -50, 180);
    arc(xx - 60, yy + 5, 15, 40, -50, 180);
    arc(xx + 55, yy + 15, 10, 40, -50, 180);
    strokeWeight(1);
    stroke(0, 0, 0);
    fill(0, 85, 255);
    ellipse(xx - 50, yy - 20, 10, 10);
    ellipse(xx, yy - 20, 10, 10);
    ellipse(xx + 40, yy + 10, 10, 10);
    fill(0, 255, 140);
    ellipse(xx, yy + 40, 10, 10);
    ellipse(xx + 50, yy - 40, 10, 10);
    fill(255, 255, 255);
    ellipse(xx + 60, yy + 10, 10, 10);
    ellipse(xx, yy - 70, 10, 10);
    fill(255, 255, 0);
    ellipse(xx - 40, yy - 50, 10, 10);
    ellipse(xx + 50, yy - 20, 10, 10);
    popMatrix();
};
var drawCar = function(carX, carY, carSize, carColor) {
        rectMode(CORNER);
        fill(carColor);
        rect(carX, carY, carSize, carSize/2);
        strokeWeight(carSize * 0.0538461538);
        stroke(carColor);
        fill(0, 255, 255, 200);
        rect(carX + carSize/6, carY - carSize/2.75, carSize/1.5, carSize/2.5);
        strokeWeight(carSize * 0.05);
        fill(100, 100, 100);
        stroke(0, 0, 0);
        ellipse(carX + carSize/6, carY + carSize/2.1, carSize/4, carSize/4);
        ellipse(carX + carSize/1.25, carY + carSize/2.1, carSize/4, carSize/4);
        strokeWeight(1);
        noStroke();
    };
var a = 0;
var w = 500;
var h = 150;
var y = 175;
var jspeed = 5;
var x = 150;
var y2 = 300;
var xOfPicture = 0, fallSpeed = 0;
var a2 = 0;
var All = function() {
    if (t >= 0 && t <= 200) {
    noStroke();
    background(0, 0, 0);
    fill(255, 255, 255, a);
    textFont(font.bold);
    textSize(50);
    text("They're coming...", 300, 300);
    }
    if (t >= 200 && t <= 400) {
        noStroke();
        background(40, 40, 40);
        fill(0, 0, 0, 100);
        ellipse(300, 425, w, h);
        fill(8, 20, 234);
        ellipse(300, y, 500, 500);
    }
    if (t >= 400 && t <= 600) {
        noStroke();
        background(0, 0, 0);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(50);
        text("Trouble is arising...", 300, 300);
    }
    if (t >= 600 && t <= 850) {
        rectMode(CORNER);
        noStroke();
        background(100, 50, 0);
        stroke(255, 255, 255);
        strokeWeight(55);
        fill(255, 0, 0);
        imageMode(CORNER);
        rect(-45, -100, 700, 550);
        drawWinston(100, 450, 175);
        image(getImage("creatures/Hopper-Happy"), 375, 325, 200, 200);
        fill(255, 0, 0);
        ellipse(275, 525, 100, 50);
        ellipse(300, 550, 50, 25);
        rectMode(CENTER);
        fill(0, 0, 0, 100);
        rect(300, 525, 400, 100);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(25);
        text("Winston: I have no idea where my wife and one-week old daughter are!", 105, 470, 390, 100);
    }
    if (t >= 850 && t <= 1000) {
        noStroke();
        background(0, 0, 0);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(50);
        text("The time has come...", 300, 300);
    }
    if (t >= 1000 && t <= 1100) {
        noStroke();
            noStroke();
            background(200, 200, 200);
            imageMode(CORNER);
            image(getImage("creatures/Hopper-Happy"), 350, 75, 200, 200);
            drawWinston(175, 160, 200);
            textSize(30);
            fill(0, 0, 0);
            stroke(0, 0, 0);
                drawCar(125, 410, 350, color(0, 0, 30));
                fill(255, 0, 0, 245);
                rect(300, 224, 75, 50, 14, 14, 0, 0);
                fill(255, 255, 255);
                textSize(55);
                textFont(createFont("sans-serif"));
                text("POLICE", 300, 475);
        fill(255, 255, 255);
        rectMode(CENTER);
        fill(0, 0, 0, 100);
        rect(300, 525, 400, 100);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(25);
        text("Hopper: Get in.", 105, 470, 390, 100);
        textSize(25);
    }
    if (t >= 1100 && t <= 1200) {
        noStroke();
        background(0, 0, 0);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(50);
        text("To fight...", 300, 300);
    }
    if (t >= 1200 && t <= 1400) {
        noStroke();
        rectMode(CORNER);
        background(50, 50, 50);
        fill(25, 25, 25);
        rect(145, 375, 500, 500);
        fill(8, 20, 234);
        pushMatrix();
        ellipse(x, y2, 150, 150);
        popMatrix();
        turnedAround = true;
        drawWinston(310, 300, 150, 150);
        fill(255, 255, 255);
        rectMode(CENTER);
        fill(0, 0, 0, 100);
        rect(300, 525, 400, 100);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(25);
        text("*punch*", 105, 470, 390, 100);
    }
    if (t >= 1400 && t <= 1550) {
        noStroke();
        background(0, 0, 0);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(50);
        text("To face fears...", 300, 300);
    }
    if (t >= 1600 && t <= 1750) {
        noStroke();
        background(25, 25, 25);
        fill(246, 235, 21);
        ellipse(300, 300, 550, 550);
        fill(0, 0, 0);
        ellipse(180, 180, 550/8, 550/8);
        ellipse(420, 180, 550/8, 550/8);
        fill(246, 235, 21);
        pushMatrix();
        translate(220, 150);
        rotate(45);
        rect(0, 0, 150, 50);
        popMatrix();
        pushMatrix();
        translate(380, 150);
        rotate(-45);
        rect(0, 0, 150, 50);
        popMatrix();
        fill(237, 33, 36);
        ellipse(300, 400, 550/2.5, 550/2.2);
        fill(255, 255, 255);
        rectMode(CENTER);
        fill(0, 0, 0, 100);
        rect(300, 525, 400, 100);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(25);
        text("Winston: I'm not afraid of you ANYMORE!", 105, 470, 390, 100);
    }
    if (t >= 1750 && t <= 1950) {
        noStroke();
        background(0, 0, 0);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(50);
        text("And overcome.", 300, 300);
    }
    if (t >= 1900 && t <= 2100) {
        rectMode(CORNER);
        background(100, 50, 0);
        fill(0, 100, 0);
        stroke(255, 255, 255);
        strokeWeight(55);
        rect(-200, -200, 900, 700);
        stroke(214, 178, 124);
        strokeWeight(20);
        fill(0, 200, 255);
        pushMatrix();
        translate(0, xOfPicture);
        rect(225, 225, 175, 150);
        supaCoolDonut(310, 320, 0.5);
        popMatrix();
        noStroke();
        if (xOfPicture >= 150) {
        fill(0, 0, 0, 100);
        rect(300, 525, 400, 100);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(25);
        text("*crash*", 105, 470, 390, 100);
        fill(200, 200, 200, 240);
        ellipse(300, 400, 50, 50);
        ellipse(230, 400, 50, 50);
        ellipse(260, 370, 50, 50);
        ellipse(260, 400, 50, 50);
        ellipse(230, 370, 50, 50);
        ellipse(230, 430, 50, 50);
        ellipse(220, 440, 50, 50);
        ellipse(220, 510, 50, 50);
        ellipse(230, 520, 50, 50);
        ellipse(400, 520, 50, 50);
        ellipse(400, 480, 50, 50);
        ellipse(390, 450, 50, 50);
        ellipse(400, 410, 50, 50);
        ellipse(370, 415, 50, 50);
        ellipse(330, 405, 50, 50);
        ellipse(390, 530, 50, 50);
        ellipse(300, 380, 50, 50);
        ellipse(340, 370, 50, 50);
        ellipse(370, 370, 50, 50);
        ellipse(390, 370, 50, 50);
        ellipse(365, 390, 50, 50);
        }
        fill(246, 235, 21);
        ellipse(300, 490, 175, 175);
        if (xOfPicture >= 150) {
        rectMode(CENTER);
        fill(0, 0, 0, 100);
        rect(300, 525, 400, 100);
        fill(255, 255, 255);
        textFont(font.bold, 25);
        text("*crash*", 105, 470, 390, 100);
        }
    }
    if (t >= 2100 && t <= 2250) {
        noStroke();
        background(0, 0, 0);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(50);
        text("A\nBattle\nof\nLife\nor\nDeath", 300, 300);
    }
    if (t >= 2250 && t <= 2400) {
        rectMode(CORNER);
        background(0, 0, 0);
        fill(255, 255, 255);
        rect(0, 0, 600, 300);
        textFont(font.bold);
        textSize(100);
        fill(255, 0, 0);
        text("A Virus", 300, 100);
        text("Worse Than", 300, 210);
        textSize(200);
        fill(floor(random(0, 255)), floor(random(0, 255)), floor(random(0, 255)));
        text("C  vid", 300, 450);
        turnedAround = false;
        drawWinstonVirus(230, 460, 120);
    }
    if (t >= 2400 && t <= 2700) {
        imageMode(CENTER);
        background(0, 0, 0);
        fill(255, 0, 0);
        triangle(270, 300, 150, 300, 150, 250);
        triangle(330, 300, 450, 300, 450, 250);
        fill(0, 0, 0);
        ellipse(200, 280, 10, 25);
        ellipse(400, 280, 10, 25);
        fill(0, 0, 0, 100);
        rect(300, 525, 400, 100);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(25);
        text("???: I'll get them... IF IT'S THE LAST THING I DO.", 105, 470, 390, 100);
        fill(0, 0, 0, a2);
        rect(0, 0, 2000, 2000);
    }
    if (t >= 2700 & t < 3000) {
        background(0, 0, 0);
        fill(255, 255, 255);
        textFont(font.bold);
        textSize(50);
        text("Coming Winter 2023", 300, 300);
    }
};
var resetTimer = function(n){
    var setInf = "KAInfiniteLoopSetTimeout";
    if(setInf in this) {
        if(typeof this[setInf] === "function"){
            this[setInf](n);
        }
    }
};
program = function() {
    try{
        if (scene === 0) {
            load();
        }
        if (scene === 2) {
            rating();
        }
        if (scene === 1) {
            All();
        }
    }
    catch(e){
        debug(e);
    }
    finally{
        if (scene === 2) {
            ratingt++;
        }
        if (scene === 1) {
        if (t <= 400) {
            a+=3;
            if (t >= 195 && y <= 176) {
                y-=jspeed;
                jspeed-=0.1;
                w-=jspeed;
            }
            if (t === 299) {
                jspeed = 5;
            }
            if (t >= 300 && y > 176) {
                y-=jspeed;
                jspeed-=0.1;
                w-=jspeed;
            }
        }
        if (t >= 1200) {
            x-=2;
            if (x <= 100) {
                y2+=5;
            }
        }
        if (t >= 1900 && xOfPicture < 150) {
            xOfPicture+=fallSpeed;
            fallSpeed+=0.1;
        }
        if (t >= 2550) {
            a2+=2.5;
        }
        t++;
        }
        rectMode(CENTER);
        textAlign(CENTER, CENTER);
        imageMode(CENTER);
        fill(255);
        textFont(font.italic, 7);
        resetTimer(Infinity);
    }
};
draw = function() {
    if (t < 3000) {
        // Run the program
        program();
    } else {
        throw {message: 'It looks like this program is done! Go here to subscribe so you will be notified when it comes out. "https://www.khanacademy.org/computer-programming/jk-animation-studios-subpage/5023073566670848"'};
    }
};

//The red swirly thing, including the weird black things it the back, form the universal evil threat, nay, the embodiment of evil itself. He is the one and only almighty idiot himself,

//Giygas

//And Ness(Striped shirt), Paula(Girl), Jeff(The kid in green) and Poo(Yes, Poo.) are just another meal to him.

//I know there is no shading. It's a "style" XD
//Well, it's actually just more of me being lazy and unskilled.
//But we'll just say it's a style!


//To any of you EarthBound fans out there, I know that Ness and his friends are robots when they go to fight Giygas, but drawings of the robots, especially from the back, would look rather boring. So that's why they're in human form. 


smooth();//this does something ig

//...
var baby = function(x, y, scal, scalY){
    pushMatrix();//we push da matrix
        translate(x, y);//DOING!
        scale(scal, scalY);
            
        noStroke();//stroke is not required for this mission.
        
        fill(0, 0, 0);//black.
        
        beginShape();//ah, the beginning of a beatiful shape. 
            vertex(-6, 15);
            vertex(0, 5);
            vertex(0, -12);
            bezierVertex(30, -33, 87, -29, 54, 40);
            vertex(45, 50);
            vertex(35, 53);
            vertex(35, 60);
            vertex(45, 60);
            vertex(45, 80);
            bezierVertex(30, 100, 0, 100, -50, 100);
            bezierVertex(-81, 80, -77, 60, -50, 50);
            vertex(6, 50);
            vertex(0, 45);
        endShape();//and the end thereof. 
        
        pushMatrix();
        rotate(35);
        translate(6, -19);
        fill(201, 0, 0, 100);
        ellipse(28, 14, 40, 50);
        fill(0, 0, 0);
        ellipse(21, 10, 5, 10);
        ellipse(35, 9, 5, 10);
        ellipse(28, 25, 20, 10);
        popMatrix();
    
    popMatrix();//we pop da matrix
};

//ahahahhahaahaahahahaaaaaaaaaaaaaaaoof
var giyHead = function(x, y, scal, scalY){
    stroke(0, 0, 0);
    strokeWeight(3);
    pushMatrix();
        translate(x, y);
        scale(scal, scalY);
        
        fill(120, 4, 4);//The guy is very gassy but scary
        beginShape();//the begining of a terrible shape
            vertex(0, 0);
            bezierVertex(71, -13, 150, -30, 100, 129);
            bezierVertex(70, 150, 10, 150, 25, 74);
            bezierVertex(30, 60, 30, 40, 61, 45);
            bezierVertex(65, 55, 65, 70, 81, 92);
            vertex(81, 111);
            bezierVertex(119, 3, 30, 10, 0, 0);
        endShape(CLOSE);//and the end thereof
        
        noStroke();
        fill(0, 0, 0);
        ellipse(41, 80, 10, 20);
        ellipse(56, 80, 10, 20);
        rect(38, 100, 22, 32, 20);
    popMatrix();
};


//Now, to find a good way to do this, randomly... hmmm...

randomSeed(3798301823);//we just put random numbers in here. No need to be Picky.

background(0, 0, 0);//can't not have a black background, wouldn't work otherwise.

//let's see what we can dooooo
noStroke();
for(var i = 0; i < 3000; i ++){
    switch(i % 3){
        case 0:
            fill(207, 29, 29);
        break;
        case 1:
            fill(150, 0, 0);
        break;
        case 2:
            fill(181, 2, 2);
    }
    ellipse(random(0, 600), random(0, 600), random(5, 10), random(5, 10));
}

//Does the job, for now.
for(var i = 0; i < 700; i += 150){
    for(var j = 0; j < 700; j += 150){
        baby(j, i, 1, 1);
    }
}

//we draw the beast
giyHead(50,40, 4, 4);

//needed
filter(BLUR, 2);

//phew... now for our heroic heroes! We'll start with the random kid with a baseball bat and a low IQ.
var superBoy = function(x, y, scal, scalY){
    pushMatrix();
        translate(x, y);
        scale(scal, scalY);
        noStroke();//stroke is much yuck
        
        fill(227, 0, 0);//shoes are red, just like Giygas...
        rect(0, 95, 20, 10, 5);
        rect(30, 95, 20, 10, 5);
        
        fill(255, 255, 255);//bottom of shoes and socks
        rect(0, 103, 20, 2, 5);
        rect(30, 103, 20, 2, 5);
        rect(8, 90, 10, 5);
        rect(31, 90, 10, 5);
        
        //blue part of hat
        fill(64, 0, 255);
        rect(29, 2, 15, 5, 5);
        
        //all important baseball bat
        pushMatrix();
            translate(71, 53);
            rotate(230);
            
            fill(163, 106, 0);
            rect(0, 0, 10, 40, 5);
            rect(0, -21, 10, 5, 5);
            
            fill(255, 255, 255);
            rect(3, -19, 5, 20);
        
        popMatrix();
        
        //legs, hands, etc
        fill(255, 208, 120);
        rect(8, 80, 10, 10);
        rect(31, 80, 10, 10);
        
        ellipse(24, 13, 30, 30);
        ellipse(10, 14, 10, 10);
        ellipse(37, 14, 10, 10);
        
        //left arm
        beginShape();
            vertex(0, 40);
            vertex(-10, 40);
            vertex(-15, 37);
            vertex(-20, 37);
            vertex(-25, 40);
            vertex(-25, 47);
            vertex(6, 45);
        endShape();
        
        //right arm
        beginShape();
            vertex(47, 40);
            vertex(60, 50);
            vertex(65, 55);
            vertex(65, 60);
            vertex(60, 64);
            vertex(55, 57);
            vertex(42, 45);
        endShape();
        
        //shorts
        fill(2, 47, 209);
        beginShape();
            vertex(9, 55);
            vertex(36, 55);
            vertex(44, 83);
            vertex(30, 85);
            vertex(28, 70);
            vertex(20, 70);
            vertex(20, 85);
            vertex(5, 83);
        endShape(CLOSE);
        
        //shirt
        fill(49, 38, 255);
        rect(10, 45, 27, 5);
        rect(10, 35, 27, 5);
        rect(15, 25, 17, 5);
        fill(255, 238, 0);
        rect(10, 50, 27, 5);
        rect(10, 40, 27, 5);
        rect(10, 30, 27, 5);
        
        //hair
        fill(0, 0, 0);
        arc(24, 13, 31, 30, 180, 360);
        ellipse(24, 13, 21, 7);
        
        //red part of hat
        fill(255, 38, 38);
        arc(24, 7, 28, 20, 180, 360);
        
        //sleeves, I'm lazy so I won't make it striped XD
        fill(49, 38, 255);
        //I technically could've used quads for this but whatever
        
        //left arm sleeve
        beginShape();
            vertex(10, 30);
            vertex(0, 40);
            vertex(5, 45);
            vertex(10, 40);
        endShape();
        
        //right arm sleeve
        beginShape();
            vertex(37, 30);
            vertex(47, 40);
            vertex(42, 45);
            vertex(37, 40);
        endShape();
        
        //PSI square things idk
        fill(149, 0, 255, 0);
        strokeWeight(2);
        stroke(187, 0, 255);
        pushMatrix();
            translate(-27, 22);
            rotate(50);
            rect(0, 0, 5, 5);
            stroke(255, 238, 0);
            rect(7, -5, 5, 5);
            stroke(255, 255, 255);
            rect(2, -10, 5, 5);
        popMatrix();
        
        //backpack
        noStroke();
        fill(135, 95, 0);
        rect(14, 32, 19, 19);
        rect(10, 30, 4, 12);
        rect(33, 30, 4, 12);
    
    popMatrix();
};

//hopefully she'll be easier to make...
var superGirl = function(x, y, scal, scalY){
    pushMatrix();
        translate(x, y);
        scale(scal, scalY);
        
        fill(250, 0, 104);//hot pink shoes
        rect(0, 95, 20, 10, 5);
        rect(30, 95, 20, 10, 5);
        rect(0, 102, 20, 3);
        rect(30, 102, 20, 3);
        
        fill(255, 255, 255);//socks
        rect(8, 90, 10, 5);
        rect(31, 90, 10, 5);
        
        //legs, arms, etc
        fill(255, 208, 120);
        rect(8, 80, 10, 10);
        rect(31, 80, 10, 10);
        
        ellipse(25, 21, 30, 30);
        ellipse(12, 20, 10, 12);
        ellipse(38, 20, 10, 12);
        
        //left arm
        beginShape();
            vertex(5, 45);
            vertex(-10, 30);
            vertex(-25, 30);
            vertex(-23, 34);
            vertex(-15, 34);
            vertex(2, 50);
            vertex(9, 49);
        endShape(CLOSE);
        
        //right arm
        beginShape();   
            vertex(45, 45);
            vertex(60, 30);
            vertex(70, 30);
            vertex(68, 34);
            vertex(60, 34);
            vertex(50, 50);
            vertex(44, 49);
        endShape();
        
        //dress
        fill(252, 83, 213);
        beginShape();
            vertex(13, 60);
            vertex(0, 83);
            bezierVertex(15, 86, 30, 86, 50, 83);
            vertex(37, 60);
            vertex(37, 45);
            vertex(45, 50);
            vertex(46, 43);
            vertex(35, 35);
            vertex(13, 35);
            vertex(2, 43);
            vertex(8, 49);
            vertex(13, 43);
        endShape();
        
        //white stripes on dress
        fill(255, 255, 255);
        rect(13, 58, 24, 3);
        rect(17, 33, 15, 3);
        
        //hair
        fill(255, 238, 0);
        arc(25, 19, 30, 30, 180, 360);
        arc(25, 35, 37, 50, 180, 360);
        
        //bow
        fill(255, 0, 128);
        ellipse(22, 14, 10, 10);
        ellipse(17, 14, 5, 15);
        ellipse(27, 14, 5, 15);
        
        //PSI Fire!
        noFill();
        stroke(255, 0, 0);
        strokeWeight(2);
        beginShape();
            vertex(-18, 30);
            vertex(-10, 20);
            vertex(-7, 9);
            vertex(0, 6);
            vertex(10, 0);
            vertex(15, -10);
            vertex(27, -4);
            vertex(34, -14);
            vertex(40, 0);
            vertex(45, -5);
            vertex(50, 10);
            vertex(60, 15);
            vertex(63, 30);
        endShape();
        
        //a lazy copy and paste.
        stroke(255, 98, 0);
        pushMatrix();
            translate(0, -3);
            beginShape();
                vertex(-18, 30);
                vertex(-10, 20);
                vertex(-7, 9);
                vertex(0, 6);
                vertex(10, 0);
                vertex(15, -10);
                vertex(27, -4);
                vertex(34, -14);
                vertex(40, 0);
                vertex(45, -5);
                vertex(50, 10);
                vertex(60, 15);
                vertex(63, 30);
            endShape();
        popMatrix();
        
        //a lazy copy and paste.
        stroke(255, 179, 0);
        pushMatrix();
            translate(0, -6);
            beginShape();
                vertex(-18, 30);
                vertex(-10, 20);
                vertex(-7, 9);
                vertex(0, 6);
                vertex(10, 0);
                vertex(15, -10);
                vertex(27, -4);
                vertex(34, -14);
                vertex(40, 0);
                vertex(45, -5);
                vertex(50, 10);
                vertex(60, 15);
                vertex(63, 30);
            endShape();
        popMatrix();
        
        noStroke();
        
    popMatrix();
};

//basically everyone on KA CP falls into this kid's catagory. 
//He likes to make things go boom.
//Fun fact: he's the most normal of the kids, having no PSI powers
var nerdBoy = function(x, y, scal, scalY){
    pushMatrix();  
        translate(x, y);
        scale(scal, scalY);
        
        fill(145, 79, 3);//shoes
        rect(0, 95, 20, 10, 5);
        rect(30, 95, 20, 10, 5);
        
        //bottom of shoes
        fill(107, 66, 0);
        rect(0, 103, 20, 2);
        rect(30, 103, 20, 2);
        
        //bomb
        fill(89, 89, 89);
        ellipse(-21, 55, 20, 20);
        fill(252, 223, 156);
        rect(-22, 37, 3, 10, 3);
        
        //projectile launching implement, the name of which may or may not start with a "g"
        fill(161, 161, 161);
        rect(48, 5, 20, 5, 3);
        ellipse(51, 7, 15, 15);
        rect(48, -16, 6, 22, 3);
        ellipse(51, -16, 10, 10);
        rect(45, -10, 12, 3, 3);
        rect(41, -5, 20, 3, 3);
        
        //hands/head
        fill(255, 188, 120);
        ellipse(24, 15, 30, 30);
        ellipse(10, 14, 10, 10);
        ellipse(37, 14, 10, 10);
        
        //right hand
        beginShape();
            vertex(55, 12);
            vertex(65, 12);
            vertex(65, 4);
            vertex(60, 2);
            vertex(55, 4);
            vertex(53, 7);
        endShape();
        
        //left hand
        beginShape();
            vertex(-14, 47);
            vertex(-20, 50);
            vertex(-22, 54);
            vertex(-20, 58);
            vertex(-10, 57);
        endShape();
        
        //hair
        fill(255, 238, 0);
        arc(24, 10, 35, 30, 180, 360);
    
        //Clothes. He wears a suit, but it's green for some reason
        fill(63, 143, 87);
        //pants to start.
        rect(10, 70, 10, 27);
        rect(30, 70, 10, 27);
        rect(10, 60, 30, 13);
        
        //main jacket
        fill(65, 156, 93);
        beginShape();
            vertex(5, 60);
            vertex(45, 60);
            vertex(40, 30);
            vertex(10, 30);
        endShape();
        
        //right sleeve
        beginShape();
            vertex(40, 30);
            vertex(50, 30);
            vertex(55, 15);
            vertex(65, 15);
            vertex(54, 39);
            vertex(40, 40);
        endShape();
        
        //left sleeve
        beginShape();
            vertex(11, 30);
            vertex(-10, 45);
            vertex(-9, 55);
            vertex(9, 43);
        endShape();
        
        //white details
        fill(255, 255, 255);
        rect(16, 25, 17, 5);
        rect(13, 27, 23, 3);
        rect(55, 12, 10, 3);
        quad(-10, 45, -14, 47, -12, 58, -9, 55);
    
    popMatrix();
};

//Yes, that is his real name... *sigh*
var poo = function(x, y, scal, scalY){
    pushMatrix();
        translate(x, y);
        scale(scal, scalY);
        
        //shoes
        fill(23, 23, 23);
        rect(0, 95, 20, 10, 5);
        rect(30, 95, 20, 10, 5);
        
        //arms
        //left
        fill(255, 226, 148);
        beginShape();
            vertex(5, 35);
            vertex(5, 25);
            vertex(0, 20);
            vertex(-5, 25);
        endShape();
        beginShape();
            vertex(-5, 25);
            vertex(-5, 15);
            vertex(-7, 10);
            vertex(-7, 5);
            vertex(-5, 0);
            vertex(0, 0);
            vertex(2, 5);
            vertex(2, 10);
            vertex(0, 22);
        endShape();
        
        //right, a copy and paste because lazy
        pushMatrix();
        scale(-1, 1);
        translate(-49, 8);
        beginShape();
            vertex(5, 35);
            vertex(5, 25);
            vertex(0, 20);
            vertex(-5, 25);
        endShape();
        beginShape();
            vertex(-5, 25);
            vertex(-5, 15);
            vertex(-7, 10);
            vertex(-7, 5);
            vertex(-5, 0);
            vertex(0, 0);
            vertex(2, 5);
            vertex(2, 10);
            vertex(0, 22);
        endShape();
        popMatrix();
        
        //head and neck
        rect(17, 25, 15, 5);
        ellipse(24, 13, 30, 30);
        
        //clothing
        fill(255, 255, 255);
        rect(10, 80, 10, 15);
        rect(30, 80, 10, 15);
        
        //this kid's pants are so weird... they like bag out or something at the thighs...Here we go, I guess.
        beginShape();
            vertex(10, 80);
            bezierVertex(0, 70, 0, 60, 10, 50);
            vertex(40, 50);
            bezierVertex(50, 60, 50, 70, 40, 80);
            vertex(30, 80);
            vertex(25, 65);
            vertex(19, 80);
        endShape();
        //well that looks kinda weird
        
        //shirt
        rect(11, 30, 27, 20);
        
        //sleeves
        quad(11, 30, 11, 40, 5, 35, 5, 25);
        quad(38, 30, 38, 40, 44, 43, 44, 33);
        
        //hair
        fill(0, 0, 0);
        ellipse(24, 5, 15, 15);
        ellipse(37, 14, 7, 7);
        noFill();
        stroke(0, 0, 0);
        strokeWeight(3);
        bezier(24, 5, 24, -17, 37, -8, 37, 14);
        noStroke();
        
        //yep, a function in a function. Why? Because why not?
        var star = function(x, y, scal, rot){
            rectMode(CENTER);
            pushMatrix();
                translate(x, y);
                rotate(rot);
                scale(scal);
                
                noFill();
                strokeWeight(3);
                stroke(255, 255, 255);
                rect(0, 0, 30, 30);
                stroke(0, 200, 255);
                rotate(26);
                rect(0, 0, 25, 25);
                stroke(0, 26, 255);
                rotate(50);
                rect(0, 0, 30, 30);
                noStroke();
                
            popMatrix();
            rectMode(CORNER);
        };
        
        star(-13, -30, 0.8, 50);
        star(20, -50, 0.7, 100);
        star(50, -30, 0.8, 150);
        star(-30, 0, 0.5, 0);
        star(70, 0, 0.5, 0);
        
        //sword time
        //handle
        fill(122, 90, 2);
        rect(19, 23, 6, 15);
        fill(94, 94, 94);
        rect(15, 35, 13, 3);
        rect(17, 22, 8, 3);
        
        //blade
        quad(19, 38, 25, 38, 25, 69, 19, 84);
        
        //belt
        fill(0, 0, 0);
        rect(11, 46, 27, 5);
        
    popMatrix();
};


superBoy(285, 365, 1, 1);
superGirl(170, 430, 1, 1);
nerdBoy(400, 430, 1, 1);
poo(285, 477, 1, 1);



//Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness Ness...
//It hurts, Ness...
//I feel g...o...o..d...
//I'm so sad, Ness...
//Arg, Yaghh!
//Go b...a...c...k
//...friends...



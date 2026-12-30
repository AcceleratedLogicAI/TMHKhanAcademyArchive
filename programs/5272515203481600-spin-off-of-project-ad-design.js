background(255, 246, 191);
var c = createFont("monospace");

//title
textFont(c);
fill(0, 0, 0);
textSize(36);
text("Fluffy Puppy!", 70, 50);

//reason
textSize(19);
text("Super loyal and will never give you", 22, 90);
text("time to yourself. It will also keep", 22, 120);
text("you safe 24/7. It is also a man's", 22, 150);
text("best that will give you kiss and", 22, 180);
text("cuddles if you give it food.", 95, 210);

                            //DOG//
//shadow
noStroke();
fill(64, 64);
ellipse(172, 351, 328, 50);

//tail
noFill();
strokeWeight(27);
stroke(0, 0, 0);
arc(223, 246, 130, 146, 392, 415);

strokeWeight(25);
stroke(255, 240, 201);
arc(223, 246, 130, 146, 392, 415);

//left ear
rotate(-38);
stroke(0, 0, 0);
strokeWeight(1);
fill(255, 240, 201);
ellipse(-107, 215, 34, 20);


//behind legs
rotate(40);
stroke(0, 0, 0);
strokeWeight(1);
fill(240, 225, 187);
ellipse(99, 326, 92, 37);

ellipse(273, 326, 92, 37);

//behind paws
ellipse(314, 326, 43, 31);
noStroke();

ellipse(300, 325, 20, 25);

stroke(0, 0, 0);
ellipse(51, 327, 43, 31);
noStroke();
ellipse(64, 326, 20, 22);

rotate(-1);

//body
stroke(0, 0, 0);
fill(255, 240, 201);
ellipse(180, 303, 190, 64);
noStroke();
fill(255, 233, 173);
ellipse(180, 313, 151, 40);
fill(255, 222, 130);
ellipse(180, 321, 129, 26);

//head
stroke(0, 0, 0);
fill(255, 240, 201);
ellipse(89, 264, 92, 92);
stroke(255, 218, 97);
fill(255, 222, 130);
ellipse(64, 257, 28, 33);

//snout
fill(255, 226, 153);
ellipse(83, 281, 60, 43);
stroke(255, 218, 150);
fill(255, 248, 229);
ellipse(82, 284, 60, 43);

//nose
fill(0, 0, 0);
ellipse(75, 279, 22, 13);

//eyes
noStroke();
rotate(30);
fill(255, 222, 130);
ellipse(210, 153, 52, 28);

rotate(-30);
fill(0, 0, 0);
ellipse(62, 256, 12, 12);

noFill();
stroke(0, 0, 0);
strokeWeight(2);
arc(101, 286, 29, 69, 245, 297);

//right ear
noFill();
strokeWeight(29);
stroke(0, 0, 0);
arc(41, 260, 185, 96, 327, 343);
strokeWeight(27);
stroke(255, 222, 130);
arc(41, 260, 185, 96, 327, 343);

// front legs
rotate(-9);
stroke(0, 0, 0);
strokeWeight(1);
fill(255, 240, 201);
ellipse(53, 348, 92, 37);


rotate(15);
ellipse(283, 303, 92, 37);

//front paws
ellipse(327, 305, 43, 31);
noStroke();

ellipse(314, 304, 20, 25);

rotate(-15);
stroke(0, 0, 0);
ellipse(8, 347, 43, 31);
noStroke();

ellipse(22, 348, 20, 25);

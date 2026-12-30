/* Funics #1 (by me)

    Sometimes dads are so annoying, aren't they...
    
    Subscribe to ViperStrike here: https://www.khanacademy.org/computer-programming/viperstrikes-subpage/4514777940017152
    
    #BringBackFunics
    
    SECOND ON THE HOTLIST??!?!?!? Wow.... thanks guys.
    30 VOTES??!?!?!? Wow.... thanks guys.
    40 VOTES??!?!?!?!?!? Wow.... thanks guys.
    50 VOTES??!?!?!?!?!?!? Wow.... thanks guys.
    60 VOTES??!?!?!?!?!?!?!? WOW.... thanks guys.


*/

//{
background(255, 255, 255);
strokeWeight(4);
stroke(0, 0, 0);
fill(0, 255, 255);
rect(15, 15, 175, 175, 20);
rect(210, 15, 175, 175, 20);
rect(15, 210, 175, 175, 20);
rect(210, 210, 175, 175, 20);
fill(100, 50, 0);
rect(15, 140, 175, 50, 20);
rect(210, 140, 175, 50, 20);
rect(15, 335, 175, 50, 20);
rect(210, 335, 175, 50, 20);
//} Background

//{
fill(255, 200, 0);
rect(113, 97, 40, 40, 15);
rect(313, 97, 40, 40, 15);
rect(113, 297, 40, 40, 15);
rect(313, 297, 40, 40, 15);
fill(0, 0, 0);
ellipse(125, 115, 5, 5);
ellipse(138, 115, 5, 5);
ellipse(325, 115, 5, 5);
ellipse(340, 115, 5, 5);
noStroke();
arc(125, 310, 10, 10, -20, 160);
arc(138, 310, 10, 10, 20, 200);
arc(325, 315, 10, 10, -180, 0);
arc(340, 315, 10, 10, -180, 0);
stroke(0, 0, 0);
//} Dad who tells dad jokes 🙄

//{
fill(0, 0, 255);
rect(110, 135, 50, 20, 20);
rect(150, 95, 20, 60, 20);
rect(310, 135, 50, 20, 20);
rect(350, 95, 20, 60, 20);
rect(110, 330, 50, 20, 20);
rect(150, 290, 20, 60, 20);
rect(310, 330, 50, 20, 20);
rect(350, 290, 20, 60, 20);
//} Chair(s)

//{
fill(255, 200, 0);
rect(30, 130, 35, 35, 15);
rect(230, 130, 35, 35, 15);
rect(30, 325, 35, 35, 15);
rect(230, 325, 35, 35, 15);
fill(0, 0, 0);
ellipse(55, 145, 3, 3);
ellipse(45, 145, 3, 3);
ellipse(255, 145, 3, 3);
ellipse(245, 145, 3, 3);
ellipse(55, 340, 6, 6);
ellipse(45, 340, 6, 6);
noStroke();
arc(243, 340, 10, 10, 0, 180);
arc(255, 340, 10, 10, 0, 180);
noFill();
stroke(0, 0, 0);
arc(80, 140, 50, 50, 80, 130);
arc(70, 148, 50, 50, 80, 130);
arc(280, 140, 50, 50, 80, 130);
arc(270, 148, 50, 50, 80, 130);
arc(80, 335, 50, 50, 80, 130);
arc(70, 343, 50, 50, 80, 130);
arc(280, 335, 50, 50, 80, 130);
arc(270, 343, 50, 50, 80, 130);
//} Story-seeking kid

//{
textFont(createFont('Impact'), 14);
fill(255, 255, 255);
rect(25, 50, 80, 50, 10);
rect(225, 30, 100, 60, 10);
rect(40, 235, 80, 50, 10);
rect(225, 235, 120, 50, 10);
fill(0, 0, 0);
text("Daddy, tell me a story!", 35, 60, 80, 100);
text("Well, I used to work in a juice factory...", 230, 35, 110, 100);
text("But I got canned...", 55, 245, 80, 100);
text("Because I couldn't concentrate!", 230, 245, 120, 100);
line(85, 102, 70, 135);
line(285, 92, 305, 110);
line(95, 287, 107, 305);


line(295, 287, 305, 307);
//} Text boxes / Text

//{
var VSL = function(x, y, s, r) {
    pushMatrix();
        translate(x, y);
        scale(s);
        rotate(r);
        noStroke();
        quad(197, 200, 175, 120, 125, 50, 197, 100);
        quad(203, 200, 225, 120, 275, 50, 203, 100);
        triangle(200, 90, 125, 35, 275, 35);
        fill(255, 255, 255);
        arc(215, 60, 15, 15, -45, 125);
        arc(185, 60, 15, 15, -300, -125);
    popMatrix();
};
fill(0, 0, 0);
VSL(160, 185, 0.2, 0);
//} Center Logo

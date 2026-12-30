// Created 7/22/24
// Sub to my YouTube channel caleld Multzinity pls
// sub to me:https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
// Variables
// Setup
background(255, 0, 0);
    background(0, 200, 255);
    fill(0, 115, 0);
rect(0,250,400,150);
// 
var deadAmeliaBot = function(x,y,s){
    pushMatrix();
    translate(x,y);
    rotate(s);
    noStroke();
pushStyle();
image(getImage("avatars/robot_female_1"), 0, 229);
fill(43, 43, 43, 100);
rect(30, 234, 66, 121);
popStyle();
stroke(255, 0, 0);
strokeWeight(5);
line(47, 260, 57, 272);
line(59, 260, 44, 272);
line(81, 260, 71, 272);
line(71, 260, 82, 272);
noStroke();
popMatrix();
};
deadAmeliaBot(352, 114, 60);
deadAmeliaBot(91, 114, -391);
deadAmeliaBot(387, -8, -318);

deadAmeliaBot(-85, -22, -379);
fill(255, 247, 0);
fill(0, 0, 0);
textSize(20);
text("🎵All the Ameliabots have faded away🎵",21,25);
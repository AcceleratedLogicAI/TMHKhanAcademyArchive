/**
    Once upon a time, in the village of Ptari, on a corner of the Earth, something was about to happen that had never happened before. The villagers were peacefully going on with their lives, nothing was different, at least for now. The guards, protecting as always. Suddenly, though, a rumble shook the ground. The villagers thought it was an earthquake and rushed to the safety of their homes. The ground kept rumbling, but instead of stopping, an ear-splitting sound roared through the land. The villagers risked peaks out of their windows, and they saw a piece of there planet start to float away. Awestruck, they scanned their memories for people living in that part of the land, but found no-one. Now they open the doors of their homes, watching as the dot in the sky got farther and farther away, until even the sharpest couldn't see it anymore.
    
    Another rumble shook the ground. The villagers ran back to their houses, but one brave child named Ady stayed out. He was curious about what was happening, and instead of running with fright, he approached the noise. He walked and walked, day and night, for 3 days, eating shrubs and building fires as louder rumbles awakened his senses. On the third day, Ady reached where the bit of forest that had broken. He realized that it wasn't very big. Only 30 trees must've been there. He looked up, then he looked down. A pit of dirt and rock sat, shaking. Ady sat down so that he wasn't thrust into the hole. A voice emerged.
"Thank you, small boy. Nobody has ever come here for me before," the ground said. 
    Any ordinary child would have ran away with fright, but Ady just sat there. 
"A chunk of land has never floated off before," he said after a long pause. 
    It seemed as if the two were friends. They each talked about there homes. Ady's village, the ground's expance. Finally, Ady asked the only question that had been on his mind since they started talking.
"Who are you?" he asked.
"I am The Ground and the water, the trees and the gravel, the gold and the lead, the pencils in your desk, your home, the village, and I am even you."
    The boy nodded. He understood. This must be the Guardian Of Everything. The Guardian Of Everything was just a rumor, but, suffice to say, it controlled everything. Nothing went on without it's overlooking. But the boy now had another question.
"Why did you send that piece of land off?" the boy asked.
"It was naughty," said the Guardian.
    The boy didn't understand, but he didn't question the Guardian, as not to show disrespect. "I apologize, but I must leave now. The villagers will begin to be worried, and even if it does sound childish, I do miss my parents."
"Of course. But before you go, I must ask your name," the Guardian said.
"Ady," Ady said.
"Okay, Ady, you must now be on your way. Please come back," the Guardian said.
    Ady waved, then without a look back, started back to the village.
    
 */
enableContextMenu();
//{
background(201, 236, 255);
pushMatrix();
noStroke();
fill(117, 181, 255, 50);
bezier(0, 50, 100, 100, 20, 50, 400, 0);
bezier(0, 250, 200, 200, 120, 150, 400, 200);
popMatrix();
//} background
//{
var color1 = color(156, 86, 0);
var color2 = color(143, 79, 0);
var color3 = color(3, 130, 11);
var color4 = color(3, 130, 11);
//} vars
//{
fill(212, 126, 7);
beginShape();
strokeWeight(2);
stroke(212, 126, 7);
vertex(75, 180);
vertex(115, 250);
vertex(130, 230);
vertex(160, 290);
vertex(175, 270);
vertex(205, 330);
vertex(225, 270);
vertex(240, 288);
vertex(260, 220);
vertex(280, 250);
vertex(300, 170);
endShape();
pushMatrix();
rotate(50);
rect(400, -50, 10, 5);
rect(300, 75, 10, 5);
popMatrix();
    beginShape();
    vertex(60, 250);
    vertex(70, 260);
    vertex(80, 255);
endShape();
    beginShape();
    vertex(170, 350);
    vertex(190, 360);
    vertex(190, 350);
endShape();
    beginShape();
    vertex(30, 360);
    vertex(40, 350);
    vertex(50, 365);
    vertex(45, 370);
endShape();
    beginShape();
    vertex(345, 350);
    vertex(335, 330);
    vertex(347, 340);
endShape();
//} the chunk of earth and pieces of earth
var pine = function(x, y, color1, color2, height_tri) {
pushMatrix();
rotate(-1);
//{
noStroke();
fill(color1);
rect(x, y, 20, 50);
fill(0, 153, 18);
triangle(x-20, y+30, x + 40, y + 30, x + 10, y);
triangle(x-10, y+10, x + 30, y+10, x + 10, y - 10);
triangle(x-5, y-3, x + 25, y - 3, x + 10, height_tri);
popMatrix();
};
//} the first tree
var maple = function(x, y, width, height) {
    pushMatrix();
    noStroke();
    rotate(-1);
    fill(150, 118, 99);
    rect(x, y, 20, 40);
    fill(4, 255, 0);
    ellipse(x - 10, y, 30, 30);
    ellipse(x, y-20, width, height);
    ellipse(x + 20, y-20, width, height);
    ellipse(x + 30, y, 30, 30);
    ellipse(x + 10, y + 10, 30, 30);
    ellipse(x + 3, y, 30, 30);
    popMatrix();
};
//{
pine(275, 130, color2, color3);
maple(70, 142, 40, 40);
pine(175, 130, color2, color2);
maple(190, 140, 30, 30);
maple(250, 140, 50, 50);
maple(125, 140, 30, 40);
pine(150, 130, color1, color4, 100);
pine(100, 130, color1, color4, 105);
pine(220, 130, color2, color2, 110);
//} trees
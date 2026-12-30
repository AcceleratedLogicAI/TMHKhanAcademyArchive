
/*

hello, i'm ra21!
i hope you enjoy the graphic :)
as an explanation, i just got two vaccines today and i'm not feeling great ;_; so i made a lil kirby picture because yes

note: if you're feeling stressed out, i recommend breathing to kirby's moving hehehhehehe
(but only on like, a pc because the animation is wayyy slowed down on other devices and i don't want you dying)

subpage: https://www.khanacademy.org/computer-programming/interactive-subpage/5287563625447424

poke-series (* means animated):
1. pika in rain*
   https://www.khanacademy.org/computer-programming/pika-in-rain/4908593394434048
2. kirby & ditto
   https://www.khanacademy.org/computer-programming/kirby-ditto/5980220433580032
3. pika nest [simple animation]*
   https://www.khanacademy.org/computer-programming/pika-nest-simple-animation/6172396681641984
4. this program lol*

aye 90 votes? what the bean?!

*/

var y = 0;

var floatie = function() {

    noStroke();
    fill(134, 190, 222);
    ellipse(145, 185, 115, 95); // float shadow - y doesn't change

    stroke(77, 73, 100);
    strokeWeight(3);
    fill(148, 108, 170);
    
    ellipse(150, sin(y) * 3 + 177, 115, 95); // float base [shadow]
    
    fill(235, 146, 178);
    noStroke();
    ellipse(152, sin(y) * 3 + 175, 105, 85); // float light part
    
    stroke(255, 255, 255);
    noFill();
    arc(151, sin(y) * 3 + 165, 85, 70, 0, 76); // float highlight pt 1sin(y) * 3 + 
    arc(151, sin(y) * 3 + 165, 85, 70, 84, 86); // float highlight pt 2

};
var tree = function(x, y, sx, sy, r, fc, sc, sw) {

    pushMatrix();
    pushStyle();
    translate(x, y);
    
    scale(sx, sy);
    rotate(r);
    fill(fc);
    stroke(sc);
    strokeWeight(sw);
    
    // tree base
    ellipse(160, 200, 190, 190);
    ellipse(232, 107, 170, 170);
    ellipse(139, 112, 40, 30);
    
    // cover up
    noStroke();
    ellipse(165, 199, 190, 190);
    ellipse(232, 112, 170, 170);
    
    popStyle();
    popMatrix();

};
var dock = function() {
    
    pushMatrix();
    noStroke();
    rotate(-15);
    
    fill(134, 190, 222);
    rect(182, 585, 285, 160, 15); // dock shadow
    
    stroke(77, 73, 100);
    strokeWeight(3);
    fill(224, 172, 105);
    rect(190, 580, 285, 160, 15); // dock body
    
    noStroke();
    fill(236, 188, 139);
    rect(193, 620, 275, 40); // dock stripe 1
    rect(193, 700, 275, 40); // dock stripe 2
    popMatrix();

};

draw = function() {
    
    background(154, 235, 246);
    y += 1;
    
    floatie();
    
    stroke(77, 73, 100);
    strokeWeight(3);
    
    fill(234, 168, 194);
    arc(175, sin(y) * 3 + 176, 30, 30, 24, 125); // right arm pt 1
    arc(166, sin(y) * 3 + 172, 50, 50, -49, 23); // right arm pt 2
    
    ellipse(150, sin(y) * 3 + 150, 80, 80); // kirby's body shadow
    
    arc(139, sin(y) * 3 + 191, 30, 30, 0, 91); // left arm pt 1
    arc(139, sin(y) * 3 + 181, 50, 50, 90, 204); // left arm pt 2
    
    noStroke();
    arc(138, sin(y) * 3 + 186, 30, 30, -105, 91); // covering up some left arm
    
    fill(245, 213, 226);
    ellipse(152, sin(y) * 3 + 148, 70, 70); // kirby's body - light
    
    fill(247, 107, 180);
    ellipse(142, sin(y) * 3 + 174, 20, 15); // left blush
    
    pushMatrix();
    rotate(-25);
    ellipse(92, sin(y) * 3 + 225, 17, 13); // right blush
    popMatrix();
    
    stroke(77, 73, 100);
    strokeWeight(8);
    noFill();
    
    arc(51, sin(y) * 3 + 174, 200, 200, -10, 0); // left eye
    arc(71, sin(y) * 3 + 178, 200, 200, -15, -5); // right eye
    
    stroke(255, 255, 255);
    strokeWeight(4);
    
    arc(51, sin(y) * 3 + 174, 200, 200, -10, -7); // left eye highlight
    arc(71, sin(y) * 3 + 178, 200, 200, -15, -12); // right eye highlight
    
    strokeWeight(3); // commence the watery highlights!
    arc(150, sin(y) * 3 + 177, 130, 110, 23, 55);
    arc(150, sin(y) * 3 + 177, 130, 110, -4, 9);
    arc(150, sin(y) * 3 + 177, 130, 110, 98, 144);
    arc(150, sin(y) * 3 + 177, 140, 120, 67, 103);
    arc(150, sin(y) * 3 + 177, 140, 120, -19, 16);
    arc(150, sin(y) * 3 + 177, 140, 120, 121, 163);
    
    dock();
    tree(299 + sin(y - 10) * 5, 370, 1.55, 1.55, 0, color(0, 0, 0, 30), color(0, 0, 0, 10), 2);
    tree(307 + sin(y - 10) * 5, 367, 1.55, 1.55, 0, color(158, 241, 196), color(77, 73, 100), 2);
    
};

// if you saw this, feel free to end your comment with your summer plansss :DD yes summerrr
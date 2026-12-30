/**
 
Smiles are contagious
May 2021

- Something to keep y'all positive during corona :D

- I'll be making more graphics from now on :)

- Credit to Wawawiwa for his amazing work.
    
+ Like this? Subscribe here:
+ https://www.khanacademy.org/cs/i/4646317380288512

**/





























translate(0, -17);

//[
background(130, 196, 240);
//] Background

//[

    pushMatrix();
    strokeCap(SQUARE);
    stroke(89, 186, 107);
    strokeWeight(14);
    noFill();
    arc(292, 263, 202, 89, 184, 283);
    stroke(255, 239, 122);
    arc(292, 277, 191, 89, 195, 283);
    stroke(252, 143, 116);
    arc(292, 290, 191, 89, 195, 282);
    stroke(255, 66, 107);
    arc(292, 303, 191, 89, 195, 281);
    popMatrix();

    pushMatrix();
    translate(0, 180);
    strokeCap(SQUARE);
    stroke(89, 186, 107);
    strokeWeight(14);
    noFill();
    arc(292, 263, 202, 89, 184, 365);
    stroke(255, 239, 122);
    arc(292, 277, 191, 89, 195, 342);
    stroke(252, 143, 116);
    arc(292, 290, 191, 89, 195, 328);
    stroke(255, 66, 107);
    arc(292, 303, 191, 89, 195, 318);
    popMatrix();

//] All rainbows

//[
var c = function(cx, cy) {
    
    pushMatrix();
    translate(cx, cy);
    
    fill(255);
    noStroke();
    ellipse(308, 334, 133, 84);
    ellipse(308, 346, 125, 84);
    ellipse(292, 314, 114, 52);
    ellipse(305, 334, 133, 84);
    strokeWeight(3);
    stroke(0);
    fill(255);
    arc(327, 322, 69, 83, 234, 348);
    arc(281, 319, 74, 78, 224, 314);
    arc(346, 334, 65, 52, 297, 403);
    arc(333, 354, 78, 60, 354, 442);
    arc(311, 376, 56, 39, 379, 509);
    arc(279, 361, 68, 58, 436, 543);
    arc(244, 342, 32, 33, 436, 615);
    arc(249, 311, 30, 35, 125, 282);
    
    popMatrix();
    
};
var dc = function(dx, dy) {
    
    pushMatrix();
    translate(dx, dy);
    
    noStroke();
    ellipse(308, 334, 133, 84);
    ellipse(308, 346, 125, 84);
    ellipse(292, 314, 114, 52);
    ellipse(305, 334, 133, 84);
    strokeWeight(3);
    stroke(0);
    fill(117);
    arc(327, 317, 69, 68, 234, 348);
    arc(281, 319, 74, 78, 224, 314);
    arc(346, 334, 65, 52, 297, 403);
    arc(333, 354, 78, 58, 354, 442);
    arc(311, 376, 56, 32, 379, 509);
    arc(279, 361, 68, 58, 426, 543);
    arc(244, 342, 32, 34, 436, 615);
    arc(249, 311, 29, 35, 118, 289);
    
    popMatrix();
    
};
//] Functions

//[
    
    // 1st Top one
    c(-121, -227);
    
    pushMatrix();
    translate(-120, -224);
    // Eyes
    strokeWeight(3);
    fill(0);
    ellipse(354, 337, 8, 8);
    ellipse(303, 337, 8, 8);
    
    // Mouth
    line(336, 340, 324, 340);
    
    // Cheeks
    noStroke();
    fill(255, 112, 153);
    ellipse(354, 348, 14, 7);
    ellipse(303, 348, 14, 7);
    popMatrix();

    
    // 2nd Middle one
    fill(255);
    c(-121, -34);
    
    pushMatrix();
    translate(-120, -31);
    // Eyes
    strokeWeight(3);
    noFill();
    arc(301, 341, 17, 14, 249, 350);
    line(300, 341, 309, 340);
    arc(357, 341, 19, 14, 197, 282);
    line(348, 341, 358, 340);
    
    // Mouth
    fill(0);
    arc(329, 341, 14, 14, 3, 181);
    line(322, 340, 336, 340);
    
    // Cheeks
    noStroke();
    fill(255, 112, 153);
    ellipse(354, 348, 14, 7);
    ellipse(303, 348, 14, 7);
    popMatrix();

    // 3rd Bottom one
    fill(255);
    c(-121, 151);

    pushMatrix();
    translate(-120, 152);
    // Eyes
    strokeWeight(3);
    fill(0);
    ellipse(354, 337, 8, 8);
    ellipse(303, 337, 8, 8);
    
    // Mouth
    noFill();
    arc(330, 336, 17, 14, 387, 516);
    
    // Cheeks
    noStroke();
    fill(255, 112, 153);
    ellipse(354, 348, 14, 7);
    ellipse(303, 348, 14, 7);
    popMatrix();


//] All white clouds + eyes and stuff

//[

    // 1st Top one
    fill(117);
    dc(115, -227);
    
    pushMatrix();
    translate(86, -224);
    // Eyes
    strokeWeight(3);
    fill(0);
    ellipse(354, 337, 8, 8);
    ellipse(303, 337, 8, 8);
    
    // Frown
    line(361, 328, 298, 328);
    
    // Mouth
    line(336, 340, 324, 340);
    
    // Cheeks
    noStroke();
    fill(255, 112, 153);
    ellipse(354, 348, 14, 7);
    ellipse(303, 348, 14, 7);
    popMatrix();
    
    // 2nd Middle one
    fill(117);
    dc(115, -32);
    
    pushMatrix();
    translate(79, -33);
    // Eyes
    strokeWeight(3);
    fill(0);
    ellipse(354, 337, 8, 8);
    ellipse(303, 337, 8, 8);
    
    // Mouth
    line(335, 340, 324, 340);
    
    // Cheeks
    noStroke();
    fill(255, 112, 153);
    ellipse(354, 348, 14, 7);
    ellipse(303, 348, 14, 7);
    popMatrix();
    
    // 3rd Last one
    fill(255);
    c(115, 153);
    
    pushMatrix();
    translate(70, 151);
    // Eyes
    strokeWeight(3);
    noFill();
    arc(302, 341, 12, 12, 195, 349);
    arc(354, 341, 12, 12, 195, 349);
    
    // Mouth
    fill(0);
    arc(329, 341, 14, 14, 3, 181);
    line(335, 340, 322, 340);
    
    // Cheeks
    noStroke();
    fill(255, 112, 153);
    ellipse(354, 348, 14, 7);
    ellipse(303, 348, 14, 7);
    popMatrix();

//] All dark clouds + eyes and stuff

//[
textSize(25);
var f = createFont("Trebuchet MS Bold");
textFont(f);
fill(0);
text("SMILES ARE CONTAGIOUS", 161, 596);
//] Text

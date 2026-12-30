
/**
VVhiteTiger
8/9/2024

2nd on the HL only to a meme?! <- that being said in surprise not me mad that it's not 1st
no offence intended to Ace Rogers & InsaniSpark(SparkyGreen)
(refering to thumbnail [click])
**/

//Broadway, showcard gothic, Snap ITC
textFont(createFont("Snap ITC"));
textAlign(CENTER, CENTER);
var bgMessage = "Program\nPenguins";

var flip = 0;
var flipY = 0;
var footR = 0;

//{
var from = color(255);
var to = color(255, 169, 10);

background(0, 0);
for(var i = 0; i < width; i++) {
    stroke(lerpColor(from, to, i/height));
    line(0, i-100, 220, i-100);
}//gradient
var grad = get();

//body
background(0, 0);
stroke(0);
strokeWeight(4);
fill(255);
beginShape();
curveVertex(41,187); 
curveVertex(43,105); 
curveVertex(55,54); 
curveVertex(73,19); 
curveVertex(104,26); 
curveVertex(150,64);
curveVertex(167,95);
curveVertex(185,139); 
curveVertex(192,230); 
curveVertex(175,308); 
curveVertex(177,346); 
curveVertex(193,371); 
curveVertex(168,368);
curveVertex(140,353); 
curveVertex(121,370); 
curveVertex(101,365);
curveVertex(86,348); 
curveVertex(71,295); 
curveVertex(41,187); 
curveVertex(43,105); 
curveVertex(55,54);  
endShape();
var whtBody = get();
if(grad) {
    grad.mask(whtBody); 
}
//}masking for penguin
var Penguin = function(x, y, sx, sy, r) {

/**
 * This was made using troy cook's curve vertex tool
 * 
 * I used the same blue and orange colors that Peregrine used on the homepage
 *
 * reference img
 * https://upload.wikimedia.org/wikipedia/commons/2/25/Penguin.svg
**/
    
    pushMatrix();
    translate(x, y);
    scale(sx, sy);
    rotate(r);
    
    //body
    stroke(0);
    strokeWeight(4);
    fill(255);
    beginShape();
    curveVertex(41,87); 
    curveVertex(43,5); 
    curveVertex(55,-46); 
    curveVertex(73,-81); 
    curveVertex(104,-74); 
    curveVertex(150,-36);
    curveVertex(167,-5);
    curveVertex(185,39); 
    curveVertex(192,130); 
    curveVertex(175,208); 
    curveVertex(177,246); 
    curveVertex(193,271); 
    curveVertex(168,268);
    curveVertex(140,253); 
    curveVertex(121,270); 
    curveVertex(101,265);
    curveVertex(86,248); 
    curveVertex(71,195); 
    curveVertex(41,87); 
    curveVertex(43,5); 
    curveVertex(55,-46);  
    endShape();
    
    //grad
    image(grad, 0, -100);
    
    //navy body
    strokeWeight(1);
    fill(24, 25, 37);
    beginShape();
    curveVertex(116,242); 
    curveVertex(123,219);
    curveVertex(117,187); 
    curveVertex(118,152); 
    curveVertex(120,132); 
    curveVertex(129,109);
    curveVertex(126,81); 
    
    //flipper/wing
    curveVertex(flip+119,flipY+98); 
    curveVertex(flip+111,flipY+111);
    curveVertex(flip+105,flipY+141); 
    curveVertex(flip+113,flipY+181);
    curveVertex(flip+104,flipY+190);
    curveVertex(flip+92,flipY+171); 
    curveVertex(flip+84,flipY+148); 
    curveVertex(flip+85,flipY+110); 
    curveVertex(flip+93,flipY+76); 
    
    curveVertex(90,53);
    curveVertex(84,27); 
    curveVertex(96,6);
    curveVertex(93,-11);
    curveVertex(89,-43);
    curveVertex(116,-53);
    curveVertex(101,-64); 
    curveVertex(78,-66);
    curveVertex(80,-50); 
    curveVertex(57,-51);
    curveVertex(45,-71);
    curveVertex(29,-85); 
    curveVertex(5,-85); 
    curveVertex(21,-95); 
    curveVertex(44,-92);
    curveVertex(95,-86);
    curveVertex(147,-45);
    curveVertex(175,-2); 
    curveVertex(190,56); 
    curveVertex(194,129); 
    curveVertex(183,195); 
    curveVertex(178,241); 
    curveVertex(197,271); 
    curveVertex(174,271); 
    curveVertex(141,257); 
    curveVertex(119,270); 
    curveVertex(116,242); 
    curveVertex(123,219); 
    curveVertex(117,187);
    endShape();
    
    //mouth
    noFill();
    stroke(255);
    strokeWeight(1);
    arc(39, -67, 28, 23, -90, -31);
    
    //eye
    strokeWeight(0.4);
    fill(0, 102, 143);
    ellipse(66, -80, 4, 4);
    
    //foot
    pushMatrix();
    rotate(footR);
    strokeWeight(2);
    stroke(0, 0, 0);
    fill(207, 173, 135);
    beginShape();
    curveVertex(61,283); 
    curveVertex(69,274); 
    curveVertex(86,270); 
    curveVertex(99,265); 
    curveVertex(114,273);
    curveVertex(106,284); 
    curveVertex(102,297);
    curveVertex(100,301); 
    curveVertex(91,291);
    curveVertex(73,298); 
    curveVertex(80,282);
    curveVertex(61,283); 
    curveVertex(69,274);
    curveVertex(86,270);
    endShape();
    
    strokeWeight(1);
    stroke(0);
    line(81, 280, 101, 270);
    line(74, 276, 96, 269);
    line(85, 282, 104, 270);
    line(85, 282, 82, 286);
    line(108, 278, 103, 282);
    line(101, 292, 103, 282);
    popMatrix();
    
    popMatrix();

};

draw = function() {
    background(24, 25, 37);
    
    noStroke();
    fill(255, 169, 10);//orange
    rect(50, 50, 500, 500);
    
    textSize(90);
    
    fill(24, 25, 37);//blue
    for (var i = 0; i < 75; i++) {
        text(bgMessage, 300 + cos(i * 5) * 7, 300 + sin(i * 5) * 7);
    }
    
    fill(255, 169, 10);//orange
    for (var i = 0; i < 75; i++) {
        text(bgMessage, 300 + cos(i * 5) * 2, 300 + sin(i * 5) * 2);
    }
    
    fill(24, 25, 37);//blue
    text(bgMessage, 300, 300);
    
    //background(255, 255, 255);
    fill(0, 200);
    rect(-5, -5, 610, 610);
    
    Penguin(200, 200, 1, 1, 0);
    
    //flip += sin(frameCount*18);
    //flipY += sin(frameCount*19);
    //footR += sin(frameCount*50);
    
    if (mouseIsPressed) {
        fill(0, 200);
        rect(-5, -5, 610, 610);
        textFont(createFont("arial black"));
        
        fill(18, 0, 133);
        textSize(250);
        rotate(30);
        text("XD\nwut", 425, 85);
        rotate(-30);
        
        textSize(60);
        fill(0, 255, 4);
        text("top 3 on hl:\n1. a meme\n2. a penguin\n3. a rerelease of\na graphic +\nrecreation of\na badge", 300, 300);
        
    }
    
};

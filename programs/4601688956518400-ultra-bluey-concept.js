/**
A new reveal for BTC2, something cool, epic, EXTREME..

ULTRA-BLUEY!

How he works{

This is a form of Bluey whenever he collects all 8 of those Rubies in BTC2, this form is invincible, (not to bottomless pits or crushing objects) can super jump, super-dash, (wipes enemies on screen) and sometimes fly! You also play the super-secret final boss with this form! You collect special orbs that replace all the coins once you transfer, the replenish your time by 5 seconds but running out un-transforms Bluey back to his normal self and you have to find a interdimensional-portal cube to transform again (where you find the special stages)

}

I was messing around with the polygon drawing tool and came up with this, think this is a cool concept..


**/
var mcx = 37;
var mcy = 6;
var mcr = 0;
background(0);
stroke(255, 255, 0,random(0,355));

for (var i = 0; i < height; i += 1) {
        strokeWeight(random(1,4));
        point(random(0,600),random(0,600));
    }
var spacebg = get();
var mainruby = function(x, y, s, clr1, clr2, clr3, clr4, clr5){
pushMatrix();
translate(x, y);
scale(s);

var hexagon = function(x, y, s, clr, sclr) {
    pushMatrix();
    translate(x, y);
    noStroke();
    fill(clr);
    beginShape();
    vertex(-s, -sqrt(3) * s);
    vertex(s, -sqrt(3) * s);
    vertex(s * 2, 0);
    vertex(s, sqrt(3) * s);
    vertex(-s, sqrt(3) * s);
    vertex(-s * 2, 0);
    endShape();
    
    strokeWeight(s);
    stroke(clr);
    line(-s, -sqrt(3) * s, s, -sqrt(3) * s);
    line(s, -sqrt(3) * s, s * 2, 0);
    line(s * 2, 0, s, sqrt(3) * s);
    stroke(sclr ? sclr : clr);
    line(s, sqrt(3) * s, -s, sqrt(3) * s);
    line(-s, sqrt(3) * s, -s * 2, 0);
    line(-s * 2, 0, -s, -sqrt(3) * s);
    popMatrix();
};



hexagon(0, 0, 48, clr2, clr4);

noStroke();
fill(clr2);
quad(-60, -103, -53, -106, -30, -107, 0, 0);
quad(60, 103, 67, 97, 81, 72, 0, 0);

hexagon(0, 0, 44, clr1);

noStroke();
fill(clr4);
quad(-111, 5, -59, 95, -31, 48, -61, 2);
fill(clr5);
quad(-50, 98, 50, 98, 32, 53, -25, 53);
fill(clr5);
quad(-59, -95, -111, -5, -60, 4, -33, -49);
fill(255, 170);
quad(59, -95, 111, -5, 60, 4, 33, -49);
fill(255, 50);
quad(-50, -98, 50, -98, 32, -53, -25, -53);
quad(111, 5, 59, 93, 31, 48, 61, 2);

hexagon(0, 0, 32, clr2, clr4);

strokeWeight(10);
stroke(clr2);
line(0, 0, -53, -93);
line(0, 0, 54, -93);
line(0, 0, 108, 0);
line(0, 0, 53, 93);
stroke(clr4);
line(0, 0, -53, 93);
line(0, 0, -108, 0);

noStroke();
fill(clr4);
quad(-60, -93, -57, -98, -36, -60, -37, -55);
quad(57, 98, 50, 98, 26, 60, 31, 55);
fill(clr2);
quad(-35, -71, 0, -71, 0, -62, -30, -62);
quad(44, 67, 57, 43, 45, 32, 38, 58);

hexagon(0, 0, 28, clr3);

noStroke();
fill(0, 20);
quad(-62.5, -107.5, -125, 0, -62.5, 107.5, 62.5, 107.5);

popMatrix();
}; // The Rubies

var UltraBluey = function(x, y, s, rot){

this.f = 0;
this.noiseV = random(12, 1);

pushMatrix();
translate(x, y);
scale(s);
rotate(rot);
noStroke();
fill(65, 10, 255, 30);
for (var i = 0; i <30; i+=1) {
    ellipse(200,200, 200+i*9, 200+i*9);
} // Aura thingy

fill(0, 0, 100);
ellipse(130, 100, 150, 150);
fill(0, 100, 255);
ellipse(270, 100, 150, 150);
fill(0, 0, 255);
ellipse(130, 260, 150, 150);
fill(80, 0, 255);
ellipse(270, 260, 150, 150);

strokeWeight(sin(frameCount*9)+6);
stroke(1+noise((abs(sin(this.f))) + this.noiseV)*255, 255, 255);
fill(1+noise((abs(sin(this.f))), this.noiseV)*120, 1+noise((abs(sin(this.f))), this.noiseV)*219, 255);
beginShape();
vertex(220, 298);
vertex(180, 298);
vertex(144, 283);
vertex(117, 256);
vertex(102, 220);
vertex(38, 158);
vertex(117, 144);
vertex(109, 81);
vertex(180, 102);
vertex(199, 9);
vertex(256, 117);
vertex(353, 102);
vertex(298, 180);
vertex(380, 186);
vertex(283, 256);
vertex(256, 283);
endShape(CLOSE); // Spike-haired body (with colors)
noStroke();

// Facial Features --- {
fill(255);
ellipse(160, 210, 50, 50);
ellipse(240, 210, 50, 50);
fill(0);
ellipse(160, 210, 30, 30);
ellipse(240, 210, 30, 30);

stroke(1+noise((abs(sin(this.f))), this.noiseV)*120, 1+noise((abs(sin(this.f))), this.noiseV)*219, 255);
fill(1+noise((abs(sin(this.f))), this.noiseV)*120, 1+noise((abs(sin(this.f))), this.noiseV)*219, 255);
arc(160, 210, 50, 50, 210, 380);
arc(240, 210, 50, 50, 160, 330);

noStroke();

fill(0, 221, 255);
ellipse(200, 240, 20, 20);

noFill();
strokeWeight(3);
stroke(0);
arc(230, 260, 40, 40, -10, 150);

//}

noStroke();



popMatrix();

}; // Function for him

draw = function() {
background(0);
image(spacebg, 0, 0);


UltraBluey(100, 100, 1, 0);

pushMatrix();
scale(6.5);
mainruby(mcx+10, mcy, 0.09, color(255, 97, 97), color(245, 49, 49), color(255, 71, 71), color(222, 71, 71), color(227, 29, 29));
mainruby(mcx+36, mcy+10, 0.09, color(99, 107, 255), color(56, 49, 245), color(71, 71, 255), color(71, 71, 222), color(29, 29, 227));
mainruby(mcx-15, mcy+10, 0.09, color(99, 255, 151), color(49, 245, 91), color(71, 255, 138), color(71, 222, 104), color(29, 227, 72));
mainruby(mcx-25, mcy+40, 0.09, color(250, 255, 99), color(245, 229, 49), color(234, 255, 71), color(209, 222, 71), color(227, 227, 29));
mainruby(mcx+45, mcy+41, 0.09, color(255, 99, 229), color(238, 49, 245), color(252, 71, 255), color(219, 71, 222), color(224, 29, 227));
mainruby(mcx-5, mcy+70, 0.09, color(99, 226, 255), color(49, 199, 245), color(71, 234, 255), color(71, 187, 222), color(29, 181, 227));
mainruby(mcx+26, mcy+70, 0.09, color(255, 198, 99), color(245, 150, 49), color(255, 203, 71), color(222, 149, 71), color(227, 148, 29));
mainruby(mcx+46, mcy+70, 0.06, color(245, 245, 245), color(191, 189, 187), color(227, 227, 227), color(199, 199, 199), color(209, 208, 207));
popMatrix();

};// draw him
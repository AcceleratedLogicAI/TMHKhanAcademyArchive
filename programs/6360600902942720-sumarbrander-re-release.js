
/**
    UPDATE LOG:
    March 22 2021 - Created the blade template
    March 23 2021 - Created runes and rune color vars
    March 24 2021 - Finished the markings on the blade and added more detail to the hilt
    March 26 2021 - Failed to make disco mode
**/

//Badge by @CedricMCA


var rune1start = color(79, 47, 0);
var rune2start = color(79, 47, 0);
var rune3start = color(79, 47, 0);
var rune4start = color(79, 47, 0);
var rune5start = color(79, 47, 0);

var rune1disco = color(252, 28, 192);
var rune2disco = color(0, 122, 252);
var rune3disco = color(21, 255, 0);
var rune4disco = color(255, 242, 0);
var rune5disco = color(255, 0, 0);



background(10, 90, 170);

var badge_text_copper = "Amazing";
var badge_text_copper_size = 22;

var Badge_of_Copper = function(x,y,s){
pushMatrix();
scale(s);

//Copper badge
{
noStroke();
fill(105, 75, 30);
ellipse(x +145, y -10, 95, 95);
fill(125, 90, 35);
ellipse(x +140, y -12, 95, 95);
fill(105, 75, 30);
quad(x +85, y -2.5, x +93, y -2.5, x +94.5, y +1, x +88, y +1);
quad(x +190, y -2.5, x +195, y -2.5, x +198, y +1, x +190, y +1);
fill(105, 75, 30);
quad(x +195, y-32, x +198, y -25, x +198, y +1, x +195, y -2);
fill(125, 90, 35);
rect(x +85, y +-32, 110, 30);
}
//shading and lighting
{
//lighting
{
noFill();
stroke(255, 255, 255,30);
strokeWeight(7);
arc(x +140, y -12, 85, 85, 207, 279);
arc(x +140, y -12, 85, 85, 131, 164);
line(x +97, y +-28, x+88, y+-28);
line(x +88, y +-11, x+88, y+-21);
line(x +190, y -27.6, x+182, y -27.8);
}
//shading
{
noFill();
stroke(0, 0, 0,30);
strokeWeight(7);
arc(x +140, y -12, 85, 85, 293, 333);
arc(x +140, y -12, 85, 85, 20, 117);
line(x +190, y -5.3, x+182, y -5.0);
line(x +191, y -12.0, x+191, y -22.0);
line(x +87, y -6.4, x+97, y -6.4);
}
}
//text
{
var f = createFont("monospace Bold");
textAlign(CENTER);
textFont(f,30);
fill(50, 50, 50);
textFont(f,badge_text_copper_size);
fill(50, 50, 50);
text(badge_text_copper, x +139, y -10);
textFont(f,15);
text("CedricMCA", x +140, y +13);
textAlign(LEFT);
}


popMatrix();

};

var jack = function(x, y, s) {
    pushMatrix();
    
    translate(x, y);
    scale(s);
    noStroke();
    
    //white-ish part of blade
    fill(252, 227, 189);
    beginShape();
    
    vertex(143, 345);
    vertex(218, 345);
    vertex(218, -140);
    vertex(182, -294);
    vertex(143, -140);

    endShape();
    
    //gold part of blade
    fill(255, 218, 84);
    noStroke();
    beginShape();
    
    vertex(153, 345);
    vertex(208, 345);
    vertex(208, -130);
    vertex(181, -275);
    vertex(153, -130);

    endShape();

    
    //hilt
    fill(150, 122, 75);
    quad(140, 365, 222, 365, 222, 500, 140, 500);
    fill(191, 149, 105);
    rect(120, 340, 120, 26, 25);
    ellipse(180, 364, 111, 10);
    fill(140, 125, 102);
    rect(131, 500, 100, 35);
    ellipse(181, 535, 100, 30);
    fill(153, 118, 61);
    triangle(135, 340, 225, 340, 180, 301);
    fill(128, 116, 107);
    ellipse(181, 538, 100, 27);
    noFill();
    stroke(99, 99, 99);
    strokeWeight(2);
    arc(180, 353, 120, 11, 0, 180);
    
    //markings
    stroke(255, 239, 156);
    strokeWeight(2);
    noFill();
    ellipse(180, -100, 30, 80);
    ellipse(170, -75, 30, 50);
    ellipse(191, -75, 30, 50);
    ellipse(180, 139, 45, 300);
    arc(233, -257, 104, 201, 132, 190);
    arc(129, -257, 104, 201, 350, 410);
    arc(233, -257, 104, 355, 119, 190);
    arc(129, -257, 104, 355, 350, 422);
    line(180, 280, 154, 300);
    line(180, 280, 207, 300);
    
    //runes
    stroke(125, 108, 73);
    strokeWeight(2);
    line(221, 390, 141, 375);
    line(221, 410, 141, 385);    
    line(221, 425, 141, 415);       
    line(221, 433, 141, 439);
    line(221, 489, 141, 475);
    line(221, 465, 141, 460);
    
    stroke(rune1start);
    strokeWeight(3);
    line(175, 15, 175, 50);
    line(175, 15, 190, 25);
    line(175, 22, 187, 30);
    
    stroke(rune2start);
    line(180, 70, 180, 105);
    line(180, 70, 175, 75);
    line(180, 70, 185, 75);
    line(190, 70, 185, 75);
    line(170, 70, 175, 75);
    
    stroke(rune3start);
    line(170, 120, 170, 155);
    line(170, 120, 180, 130);
    line(190, 120, 180, 130);
    line(190, 120, 190, 155);
    
    stroke(rune4start);
    line(180, 170, 180, 210);
    line(180, 170, 190, 180);
    line(170, 200, 180, 210);
    
    stroke(rune5start);
    line(175, 230, 175, 265);
    line(190, 232, 175, 245);
    line(188, 245, 175, 255);
    
    popMatrix();
    
};

jack(80, 210, 0.7);
Badge_of_Copper(185,550,1.0);
rotate(90);
fill(255, 255, 255);
textSize(100);
textFont(createFont(""));
text("JACK", 120, -233);

rotate(180);
textSize(17);
text("Yeah, that's right! I've got a talking disco sword and you don't! - Magnus", -570, 79);

// Variables
var scene = 1;
var x = 0;
var rot = 0;
var not = 0;
var subX = 0;
var theColorOfTheText = 0;
var swordX = 0;
var btn = function(btn1x, btn1y, btn1w, btn1h, sceno, texto, sizeText){
    noStroke();
    fill(0, 204, 255);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
scene = sceno;   
}
// Text
textSize(sizeText);
fill(0, 0, 0);
text(texto, btn1x, btn1y + 50);
};
draw = function() {
    // Background
    background(0, 0, 0);
    for (var i = 0; i <= 400; i += 50){
    fill(255, 255, 255);
    ellipse(i, 1, 1, 1);
for (var x = 0; x <= 400; x += 50){
ellipse(i, x, 1, 1);
}
}
pushMatrix();
translate(not, 10);
rotate(rot);
// The Head
fill(0, 136, 255);
noStroke();
ellipse(0, 0, 50, 50);
rect(-25, 0, 50, 50);
// Legs
rect(-25, 30, 20, 45, 20);
rect(5, 30, 20, 45, 20);
// Visor
fill(0, 217, 255);
rect(-20, 0, 40, 15, 20);
textSize(15);
fill(255, 255, 255);
popMatrix();
rot++;
not++;

    // Color ifs
    if (not >= 400){
        theColorOfTheText = 255;
    }
    // Restart ifs
    if (not >= 600){
        pushMatrix();
scale(2, 2);
translate(-196, -203);
// The Hilt
fill(128, 0, 0);
noStroke();
rect(190, 190, 15, 30);
rect(170, 197.5, 20, 15);
// The Sword
fill(161, 161, 161);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
// The Hilt
fill(128, 0, 0);
pushMatrix();
translate(swordX, 0);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
popMatrix();
swordX++;
popMatrix();
    }
    // Text
    fill(theColorOfTheText);
    textSize(20);
    text("THE MULTIVERSE PROGRAMMERS".substring(0, subX), 20, 20);
    subX = subX + 0.1;
/**Buttons**/
// Join
btn(20, 50, 120, 70, 2, "JOIN", 50);
// About
btn(160, 50, 180, 70, 3, "ABOUT", 50);
// Programs
btn(350, 50, 180, 70, 4, "PROGRAMS", 30);
if (scene === 2){
    fill(0, 0, 0);
    rect(0, 110, width, height);
    fill(255, 255, 255);
    textSize(30);
    text("Just answer the println questions and\nsubmit them in the join thread", 20, 150);
    println("1.How long have you been programming?\n2.Which programming languages do you know?\n3.Which Job do you want?(Tester, Gameplay, Graphics)note:you can pick multiple\n4.Optional: Give me the link to your best program [DONE]");
}
if (scene === 3){
    fill(0, 0, 0);
    rect(0, 110, width, height);
    fill(255, 255, 255);
    textSize(30);
    text("  The Multiverse Programmers were a huge\nteam including 1001programmer1001, \nCoyote Programming, Winter, and more.\nSadly, a month after it was created, most\nmembers left or went inactive. Only a few\nare left. This is my attempt to recreate it.", 20, 150);
    
}
if (scene === 4){
    fill(0, 0, 0);
    rect(0, 110, width, height);
    fill(255, 255, 255);
    textSize(30);
    text("COMING SOON", 20, 150);
    
}
};
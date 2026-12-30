// Variables
var scene = 1;
var x = 0;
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
    background(0, 221, 255);
    // Text
    fill(0, 0, 0);
    textSize(20);
    text("THE MULTIVERSE PROGRAMMERS".substring(0, x), 20, 20);
    x = x + 0.1;
/**Buttons**/
// Join
btn(20, 50, 120, 70, 2, "JOIN", 50);
// About
btn(160, 50, 180, 70, 3, "ABOUT", 50);
// Programs
btn(350, 50, 180, 70, 4, "PROGRAMS", 30);
if (scene === 2){
    fill(0, 181, 209);
    rect(0, 110, width, height);
    fill(0, 0, 0);
    textSize(30);
    text("Just answer the println questions and\nsubmit them in the join thread", 20, 150);
    println("1.How long have you been programming?\n2.Which programming languages do you know?\n3.Which Job do you want?(Tester, Gameplay, Graohics)note:you can pick multiple\n4.Optional: Give me the link to your best program [DONE]");
}
if (scene === 3){
    fill(0, 181, 209);
    rect(0, 110, width, height);
    fill(0, 0, 0);
    textSize(30);
    text("  The Multiverse Programmers were a huge\nteam including 1001programmer1001, \nCoyote Programming, Winter, and more.\nSadly, a month after it was created, most\nmembers left or went inactive. Only a few\nare left. This is my attempt to recreate it.", 20, 150);
    
}
if (scene === 4){
    fill(0, 181, 209);
    rect(0, 110, width, height);
    fill(0, 0, 0);
    textSize(30);
    text("COMING SOON", 20, 150);
    
}
};


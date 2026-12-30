// Variables
var scene = 1;
var x = 0;
var rot = 0;
var not = 0;
var subX = 0;
var bR = 49;
var bG = 0;
var bB = 0;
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
    background(bR, bG, bB);
    for (var i = 0; i <= 400; i += 50){
    fill(255, 255, 255);
    ellipse(i, 1, 1, 1);
for (var x = 0; x <= 400; x += 50){
ellipse(i, x, 1, 1);
}
}
    // Text
    fill(255);
    textSize(20);
    text("Team ZombsRoyale.io".substring(0, subX), 20, 20);
    subX = subX + 0.1;
/**Buttons**/
// Join
btn(20, 50, 120, 70, 2, "JOIN", 50);
// About
btn(160, 50, 180, 70, 3, "ABOUT", 50);
// Programs
btn(350, 50, 180, 70, 4, "PROGRAMS", 30);
if (scene === 2){
    fill(bR, bG, bB);
    rect(0, 110, width, height);
    fill(255, 255, 255);
    textSize(30);
    text("Just answer the println questions and\nsubmit them in the join thread", 20, 150);
    println("1.How long have you been programming?\n2.Which programming languages do you know?\n3.Which Job do you want?(Tester, Gameplay, Graphics)note:you can pick multiple\n4.Optional: Give me the link to your best program [DONE]");
}
if (scene === 3){
    fill(bR, bG, bB);
    rect(0, 110, width, height);
    fill(255, 255, 255);
    textSize(30);
    text("          We are a team of programmers to \nrecreate ZombsRoyale so everyone can \nplay it without advertisements and toxic\n players", 20, 150);
    
}
if (scene === 4){
    fill(bR, bG, bB);
    rect(0, 110, width, height);
    fill(255, 255, 255);
    textSize(30);
    text("COMING SOON", 20, 150);
    
}
};
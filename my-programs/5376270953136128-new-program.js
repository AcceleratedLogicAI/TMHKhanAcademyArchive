// Variables
var scene = "Game";
var kills = 0;
var Nbtn = function(btn1x, btn1y, btn1w, btn1h, sceno, texto, sizeText, r, g, b){
    noStroke();
    fill(r, g, b);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
scene = sceno;   
}
// Text
textSize(sizeText);
fill(0, 0, 0);
text(texto, btn1x, btn1y + 50);
};
var Kbtn = function(btn1x, btn1y, btn1w, btn1h, r, g, b){
    noStroke();
    fill(r, g, b);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
kills = kills + 1;   
}

};
// Draw Function
draw = function() {
// Background();
background(0, 196, 255);
Kbtn(20, 20, 20, 20, 0, 0, 0);
// 
};

// Variables
var scene = 1;
var Nbtn = function(btn1x, btn1y, btn1w, btn1h, sceno, texto, sizeText, r, g, b, tr, tg, tb){
    noStroke();
    fill(r, g, b);
    rect(btn1x, btn1y, btn1w, btn1h);
    
    if (mouseIsPressed && mouseX >= btn1x && mouseX <= btn1x + btn1w && mouseY <= btn1y + btn1h && mouseY >= btn1y){
scene = sceno;   
}
// Text
textSize(sizeText);
fill(tr, tg, tb);
text(texto, btn1x, btn1y + 50);
};
// Draw
draw = function() {
    background(255, 0, 0);
    Nbtn(20, 8, 20, 20, 2, "a", 20, 1, 100, 1, 20, 20, 20);
};
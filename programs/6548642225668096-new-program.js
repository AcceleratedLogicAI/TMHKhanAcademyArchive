// The Variables
var scene = "home";
var name = "Max";// Add your name here

var char = function(x, y, s){};
var btnH = {
    x: 4,
    y: 17,
    width: 150,
    height: 50,
     text: "Home"
};
var btnM = {
    x: 184,
    y: 17,
    width: 154,
    height: 50,
    text: "Movies"
};
var btnU = {
    x: 364,
    y: 17,
    width: 154,
    height: 50,
    text: "Upcoming"
};
// The Background
background(255, 255, 255);
var drawButton = function(btn) {

      noStroke();
    fill(0, 34, 171);
    rect(btn.x, btn.y, btn.width, btn.height, 5);
    fill(255, 255, 255);
    textSize(19);
    textAlign(LEFT, TOP);
    text(btn.text, btn.x + 35, btn.y + btn.height/4);
};


var isMouseInside = function(btn) {
    return (mouseX >= btn.x &&
            mouseX <= (btn.x + btn.width) &&
            mouseY >= btn.y && 
            mouseY <= (btn.y + btn.height));
};
draw = function() {

mouseClicked = function() {
    if (isMouseInside(btnH))     {
        scene = "home";    
    } else if (isMouseInside(btnM))     {
        scene = "movies";    
    } else if (isMouseInside(btnU))     {
        scene = "upcoming";    
    }
};
if (scene === "home"){
background(255, 255, 255);
mouseClicked = function() {
   
    if (isMouseInside(btnH))     {
        scene = "home";    
    } else if (isMouseInside(btnM))     {
        scene = "movies";    
    } else if (isMouseInside(btnU))     {
        scene = "upcoming";    
    }
};
if (keyPressed && keyCode === 66){
   

 drawButton(btnH);
drawButton(btnM);
drawButton(btnU);

}
}
drawButton(btnH);
drawButton(btnM);
drawButton(btnU);};
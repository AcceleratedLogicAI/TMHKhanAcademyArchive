//This is my old subpage! go sub here: https://www.khanacademy.org/computer-programming/cookies-subpage/6052727394516992

//Credit to Gray Wolf for his pixel art tutorial

var a = 43;
var b = -44;
var scene = 1;
var c = [255, 255, 255, 255];

var drawBackground = function() {
background(201, 255, 254);

for(var i = 0; i < 5; i++){
    for(var j = 0; j < 6; j ++){

var x = i*87;
var y = j*87 + 8;

var data = [
    "      aaaabb      ",
    "    aabbaaaaaa    ",
    "   aaaaaaaaaaab   ",
    "  aaabaabbabaaaa  ",
    "  bbaaaabbabaaaa  ",
    "  aaaabaaaaaaaba  ",
    "  aaaabaaaaaaaaa  ",
    "  aaaaaabbaabaaa  ",
    "  baabaaaaaaaaab  ",
    "   baaaaaabaaab   ",
    "    bbaaaaaabb    ",
    "      bbbbbb      ",
    "                  "
    
];

var pixelSize = 3;
var colors = {
    "a": color(250, 135, 5),     //Light brown
    "b": color(87, 54, 1)  //Dark brown
    
};

for(var row = 0; row < data.length; row++) {
    
    //loop through the string to get each character
    for(var col = 0; col < data[row].length; col++) {
        
        //get the character from the string
        var character = data[row][col];
        
        //only draw a rectangle if the character is NOT a space
        if(character !== " ") {
        
            //remove the outline from each rectangle
            noStroke();
            
            //set the fill color for the character
            fill(colors[character]);
            
            //draw the rectangle
            rect(x + col * pixelSize, y + row * pixelSize, pixelSize, pixelSize);
            
        }
    }
}

}
} //background
};

var drawScene1 = function(){
scene = 1;
drawBackground();
//buttons
strokeWeight(3);
stroke(0, 0, 0);
fill(c[0], c[0], c[0]);
rect(50, 251, 90, 55, 10);
fill(c[1], c[1], c[1]);
rect(260, 251, 90, 55, 10);
fill(c[2], c[2], c[2]);
rect(156, 315, 90, 55, 10);
textSize(25);
fill(0, 0, 0);
text("Sub?", 68, 288);
text("Why?", 274, 287);
text("About", 166, 352);


{


//Cookie
strokeWeight(5);
fill(245, 131, 17);
ellipse(a + 154, b + 261, 104, 103);
fill(255, 255, 255);
noStroke();
ellipse(a + 131, b + 252, 16, 21);
ellipse(a + 168, b + 252, 16, 21);
fill(0);
ellipse(a + 130, b + 252, 12, 15);
ellipse(a + 167, b + 252, 12, 15);
noFill();
stroke(0);
arc(a + 151, b + 258, 29, 44, 41, 141);
stroke(255, 255, 255);
strokeWeight(3);
fill(65, 35, 5);
noStroke();
ellipse(a + 189, b + 269, 14, 14);
ellipse(a + 121, b + 282, 16, 15);
ellipse(a + 185, b + 239, 14, 14);
ellipse(a + 152, b + 232, 18, 14);
ellipse(a + 168, b + 295, 15, 15);
ellipse(a + 112, b + 256, 12, 14);
ellipse(a + 142, b + 302, 10, 10);
//hat
fill(255, 255, 255);
noStroke();
rect(a + 116, b + 197, 77, 28);
ellipse(a + 193, b + 160, 61, 51);
ellipse(a + 147, b + 125, 59, 57);
ellipse(a + 112, b + 157, 51, 56);
rect(a + 118, b + 139, 78, 59);
stroke(0, 0, 0);
strokeWeight(5);
arc(a + 121, b + 150, 75, 70, 88, 291);
arc(a + 154, b + 117, 62, 55, 191, 405);
arc(a + 199, b + 155, 57, 63, 213, 453);
line(a + 194, b + 224, a + 194, b + 187);
line(a + 115, b + 224, a + 115, b + 187);
line(a + 115, b + 226, a + 191, b + 226);

fill(0);
textFont(createFont("Comic sans MS"), 22);
text("Cookie", a + 122, b + 216);
}//Logo
};

var drawButton = function(){
strokeWeight(3);
stroke(0, 0, 0);
fill(c[3], c[3], c[3]);
rect(50, 315, 90, 55, 10);
};

var drawScene2 = function(){
scene = 2;
background(201, 255, 254);
drawButton();
};

var drawScene3 = function(){
scene = 3;
background(201, 255, 254);
drawButton();
};

var drawScene4 = function(){
scene = 4;
background(201, 255, 254);
drawButton();
};

draw = function() {

if(scene === 1){
drawScene1();
}

if(mouseX > 50 && mouseX < 140 && mouseY > 251 && mouseY < 306){
    c[0] = 200;
}else{
    c[0] = 255;
}

if(mouseX > 260 && mouseX < 350 && mouseY > 251 && mouseY < 306){
    c[1] = 200;
}else{
    c[1] = 255;
}

if(mouseX > 156 && mouseX < 246 && mouseY > 315 && mouseY < 370){
    c[2] = 200;
}else{
    c[2] = 255;
}

if(mouseX > 90 && mouseX < 140 && mouseY > 315 && mouseY < 370){
c[3] = 200;
}else{
    c[3] = 255;
}

if(mouseIsPressed && scene === 1 && mouseX > 50 && mouseX < 140 && mouseY > 251 && mouseY < 306){
    drawScene2();    

textSize(30);
fill(0, 0, 0);
text("Post a dot, or anything under three characters in the subscription thread below.", 49, 70, 350, 350);
text("Back", 62, 352);

}

if(mouseIsPressed && scene === 1 && mouseX > 260 && mouseX < 350 && mouseY > 251 && mouseY < 306){
    drawScene3();

fill(0);
textSize(30);
text("So you can be notified when I release a new program. And also it would make me happy.", 58, 74, 350, 350); 
text("Back", 62, 352);

}

if(mouseIsPressed && scene === 1 && mouseX > 156 && mouseX < 246 && mouseY > 315 && mouseY < 370){
    drawScene4();

fill(0);
textSize(30);
text("I make graphics and pixel art sometimes.", 61, 122, 300, 300);
text("Back", 62, 352);
}

if(mouseIsPressed && scene > 1 && mouseX > 50 && mouseX < 140 && mouseY > 315 && mouseY < 370){
    drawScene1();
}

};

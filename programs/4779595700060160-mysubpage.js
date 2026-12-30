
// A big thanks for Rainbow Lava for teaching me this!
var color1 = color(255, 0, 0); //creating a color, it can be any color. 
var color2 = color(242, 0, 255); //creating a second color, it can be any color.
colorMode(HSB); //changing the colorMode so that the color will start at our color1, which is red, and go through any color until it comes to the other color, purple.
for(var y = 0; y < 500; y ++){
stroke(lerpColor(color1, color2, y/500)); //lerpColor makes a gradient.
line(0, y, 500, y);

}
textSize(19);
fill(0, 0, 0);
text("SUBSCRIBE BY TYPING IN THE TIPS AND \n            THANKS SOMETHING NICE", 9, 55);

draw = function() {
    fill(0, 255, 255);
    rect(0, 200, 455, 200);
    if (mouseIsPressed) {
        fill(255, 0, 0);
        background(234, 0, 255);
        text("SUBSCRIBE BY TYPING IN THE TIPS AND \n            THANKS SOMETHING NICE", 9, 55);
        }
};
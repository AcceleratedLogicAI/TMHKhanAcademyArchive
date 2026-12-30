var lineF = 0;
var programmerPlus = 0;
draw = function() {
    

// Background
background(255, 255, 255);
// Line
stroke(0, 0, 0);
strokeWeight(4);
line(0, 600, lineF, -lineF + 600);
lineF += 3;
// Text
textSize(20);
fill(0, 0, 0);
textFont(createFont("cursive"));
text("1001programmer1001", -250 + programmerPlus, 200);
text("The Multiverse Hero", 650 - programmerPlus, 400);
if (lineF >= 600 && lineF <= 1000){
    programmerPlus += 3;
}
};

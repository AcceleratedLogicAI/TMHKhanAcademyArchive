/**Subscribe?
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Variables
var answer = floor(random(1, 5));
var fade = 0;
var eZ = 0;
// The Draw Function
draw = function() {
fill(0, 0, 0);
ellipse(200, 200, 375, 375);
fill(60, 0, 255);
triangle(200, 104, 280, 280, 120, 280);
fill(255, 255, 255);
if (answer === 1){
    textSize(20);
    fill(255, 0, 0, fade);
    fade++;
    text("It seem\ns you ha\nve run out\nof luck", 167, 200);
    fill(255, 0, 0);
    ellipse(0, 0, eZ, eZ);
    eZ += 1;
}
if (answer === 2){
    
    fill(255, 0, 255, fade);
    fade++;
    text("Better\nnot tell \nyou now", 167, 200);
    
}
if (answer === 3){
    
    fill(0, 0, 0, fade);
    fade++;
    text("Cannot\n predict now", 167, 200);
    
}
if (answer === 4){
    
    fill(0, 0, 0, fade);
    fade++;
    text("It is certain", 167, 200);
    
}

// The Back
fill(143, 0, 0);
noStroke();
ellipse(200, 350, 100, 50);
// The Eyeball(Time Stone) 
fill(0, 184, 58);
ellipse(200, 350, 50, 50);};
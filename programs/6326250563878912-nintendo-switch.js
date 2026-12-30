/**
  
  
       ~Nintendo Switch~
    
      (Click to interact)
      
      
  This is me doing what I can to fix the HL :D
  
  
   I came out with this the same day that
 they revealed Nintendo Switch 2... (1/16/25)
  
  -Press the power button to turn on/off
  
  -E to turn on, R to pause, T to reset rainbow screen
  
  -Ctrl for no Joycons
  -Alt for green & purple Joycons
  -Shift for red and blue Joycons
  -Up arrow for white Joycons
  -Left arrow for slime (green) Joycons
  -Down arrow for pastel pink Joycons
  -Right arrow for blue & yellow Joycons
  
@CREDIT: Huge thanks to Bob Lyon for his thumbnail function!
I tweaked it slightly, but the overall code was Bob Lyon's work.
        (P for thumbnail)

@SORRY: Messy~ish code :P. I did work hard to comment and indent and other shtuff.

@ILLUSION: Hit the RIGHT arrow, stare at the 'a' in 'download', after 20 seconds hit the UP arrow without moving your eyes. It will appear to be a ghost blue/yellow. Cool ig :P
  
  Sub?
  
  https://www.khanacademy.org/computer-programming/firebrands-subpage-new/5926288140189696
  
  Post your favorite style in the T&T!
  
*/
{var joycon = true;//Whether or not there are Joycons
var rb = true;//Red & blue (beautiful. Chef's kiss.)
var gp = false;//Green and purple (Hulk... but weird?)
var white = false;//White (sleek and simple)
var slime = false;//Slime (or whatever that is)
var pink = false;//Pink (requested by my little sister)
var by = false;//Blue and yellow (one of the more popular ones)
var currentScene;//What you're looking at
var colorA = 255;//Red scale
var colorB = 59;//Green scale
var colorC = 59;//Blue scale
var bumR = 5;//How quickly the red changes color
var bumG = 5;//How quickly the green changes color
var bumB = 5;//How quickly the blue changes color
var notStatic = false;//Multicolor screen
var pulse = 10;//The news dot
var pulseS = 1;//Speed of the dot pulse
var move = 0;//The moving screen
var ex = 220;//Another one for the moving screen
var exB = 255;//Yet another one for the moving screen
var battery = 43;//The battery
var probe = 430;//The battery text
var y = 215;//The profile icon
var p = 4;//The profile icon speed
var thumbnail = null;//The thumbnail
}//Variables
var clock = function(number) {
    //Get the numbers
    var tick = number.toString();
    
    //Format the numbers
    return tick.length < 2 ? "0" + tick : tick;};//Clock
var star = function(){
    
    //The star properties
    pushMatrix();
    scale(0.08);
    translate(2503,1822);
    fill(255, 196, 0);
    
    //The star
    beginShape();
    curveVertex(-58,20);
    curveVertex(-110,-42);
    curveVertex(-43,-59);
    curveVertex(-1,-121);
    curveVertex(38,-59);
    curveVertex(110,-37);
    curveVertex(63,31);
    curveVertex(73,113);
    curveVertex(-1,73);
    curveVertex(-78,105);
    curveVertex(-58,20);
    curveVertex(-110,-42);
    curveVertex(-43,-59);
    endShape();
    popMatrix();
    
};//Star(for news)
var drawScene0 = function() {
    currentScene = 0;//Make sure this is scene 0
    
    //The background
    background(255, 255, 255);
    
    //The shadow
    if(joycon && rb | gp | white | slime | pink | by | pink | by){
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(-57,322,500,257,20);
        popMatrix();
    }else{
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(2,342,377,257);
        popMatrix();
    }
    
    //The arrow
    strokeWeight(4);
    stroke(140, 0, 0);
    line(165,28,141,84);
    line(165,73,140,84);
    line(132,62,140,84);
    stroke(255, 0, 0);
    line(163,28,139,84);
    line(163,73,138,84);
    line(130,62,138,84);
    textSize(20);
    fill(0, 0, 0);
    text("ON/OFF",129,25);
    fill(74, 74, 74);
    text("ON/OFF",128,24);
    
    if(joycon && rb){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(191, 38, 38);
    rect(47,95,124,231,33);
    fill(255, 107, 107);
    rect(47,95,124,186,33);
    fill(255, 51, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(65, 153, 201);
    rect(452,95,124,231,33);
    fill(97, 200, 255);
    rect(452,95,124,139,33);
    fill(72, 177, 242);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(92, 24, 24);
    line(111,100,111,319);
    stroke(143, 57, 57);
    line(111,95,111,99);
    stroke(69, 19, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(31, 66, 84);
    line(510,100,510,319);
    stroke(58, 116, 145);
    line(510,95,510,99);
    stroke(19, 38, 48);
    line(510,320,510,325);
    }else if(joycon && gp){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(43, 189, 38);
    rect(47,95,124,231,33);
    fill(144, 255, 107);
    rect(47,95,124,186,33);
    fill(54, 255, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(188, 66, 199);
    rect(452,95,124,231,33);
    fill(255, 99, 237);
    rect(452,95,124,139,33);
    fill(240, 72, 232);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(33, 92, 25);
    line(111,100,111,319);
    stroke(57, 143, 57);
    line(111,95,111,99);
    stroke(20, 69, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(82, 30, 80);
    line(510,100,510,319);
    stroke(143, 57, 139);
    line(510,95,510,99);
    stroke(46, 18, 44);
    line(510,320,510,325);
    }else if(joycon && white){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(189, 189, 189);
    rect(47,95,124,231,33);
    fill(250, 250, 250);
    rect(47,95,124,186,33);
    fill(219, 219, 219);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(189, 189, 189);
    rect(452,95,124,231,33);
    fill(250, 250, 250);
    rect(452,95,124,139,33);
    fill(219, 219, 219);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(87, 87, 87);
    line(111,100,111,319);
    stroke(138, 138, 138);
    line(111,95,111,99);
    stroke(61, 61, 61);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(87, 87, 87);
    line(510,100,510,319);
    stroke(138, 138, 138);
    line(510,95,510,99);
    stroke(61, 61, 61);
    line(510,320,510,325);
    }else if(joycon && slime){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(12, 59, 0);
    rect(47,95,124,231,33);
    fill(0, 194, 13);
    rect(47,95,124,186,33);
    fill(0, 138, 7);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(12, 59, 0);
    rect(452,95,124,231,33);
    fill(0, 194, 13);
    rect(452,95,124,139,33);
    fill(0, 138, 7);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(0, 92, 2);
    line(111,100,111,319);
    stroke(9, 138, 0);
    line(111,95,111,99);
    stroke(5, 41, 0);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(0, 92, 2);
    line(510,100,510,319);
    stroke(9, 138, 0);
    line(510,95,510,99);
    stroke(5, 41, 0);
    line(510,320,510,325);
    
    //The slime details on left
    noFill();
    stroke(7, 209, 0);
    strokeWeight(3);
    ellipse(66,200,30,30);
    ellipse(87,184,40,40);
    ellipse(75,278,25,25);
    ellipse(75,109,10,10);
    strokeWeight(8);
    point(91,290);
    point(61,178);
    
    //The slime details on right
    strokeWeight(3);
    ellipse(554,182,30,30);
    ellipse(535,253,40,40);
    ellipse(555,298,25,25);
    ellipse(533,303,10,10);
    strokeWeight(11);
    point(564,124);
    strokeWeight(7);
    point(549,118);
    }else if(joycon && pink){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(153, 89, 134);
    rect(47,95,124,231,33);
    fill(255, 194, 237);
    rect(47,95,124,186,33);
    fill(255, 143, 221);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(153, 89, 134);
    rect(452,95,124,231,33);
    fill(255, 194, 237);
    rect(452,95,124,139,33);
    fill(255, 143, 221);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(166, 94, 145);
    line(111,100,111,319);
    stroke(219, 140, 198);
    line(111,95,111,99);
    stroke(125, 70, 109);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(166, 94, 145);
    line(510,100,510,319);
    stroke(219, 140, 198);
    line(510,95,510,99);
    stroke(125, 70, 109);
    line(510,320,510,325);
    }else if(joycon && by){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(36, 24, 122);
    rect(47,95,124,231,33);
    fill(90, 75, 207);
    rect(47,95,124,186,33);
    fill(53, 36, 168);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(207, 192, 31);
    rect(452,95,124,231,33);
    fill(255, 246, 127);
    rect(452,95,124,139,33);
    fill(250, 240, 55);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(39, 28, 122);
    line(111,100,111,319);
    stroke(75, 61, 179);
    line(111,95,111,99);
    stroke(28, 24, 79);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(189, 178, 27);
    line(510,100,510,319);
    stroke(230, 215, 53);
    line(510,95,510,99);
    stroke(143, 132, 8);
    line(510,320,510,325);
    }
    
    //The main shape
    noStroke();
    fill(31, 31, 31);
    rect(113,95,396,231);
    fill(71, 71, 71);
    rect(113,95,396,7);
    fill(0, 0, 0);
    rect(113,318,396,7);
    
    //The power button
    fill(0, 0, 0);
    rect(130,94,12,1,136);
    
    //The volume button
    fill(0, 0, 0);
    rect(151,93,14,2,136);
    rect(175,93,14,2,136);
    rect(163,94,14,1,136);
    
    //The screen rim
    strokeWeight(1);
    stroke(89, 89, 89);
    fill(33, 33, 33);
    rect(126,109,369,203,13);
    
    //The screen
    noStroke();
    fill(53, 55, 59);
    rect(148,123,328,176);
    
    //The screen reflection
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(62, 65, 66);
    arc(180,212,1,193,-66,64);
    strokeWeight(3);
    arc(202,212,1,193,-66,64);
    strokeWeight(2);
    arc(264,212,1,193,-66,64);
    
    if(joycon && rb | gp | white | slime | pink | by){
    
    //The minus button
    strokeCap(SQUARE);
    strokeWeight(3);
    stroke(0, 0, 0);
    line(92,111,100,111);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(92,111,100,111);
    
    //The plus button
    strokeWeight(3);
    stroke(0, 0, 0);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    
    //The X button
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    textSize(8);
    text("X",541.5,139);
    
    //The A button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("A",541.5,139);
    popMatrix();
    
    //The Y button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("Y",541.5,139);
    popMatrix();
    
    //The B button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("B",541.5,139);
    popMatrix();
    
    //The right joystick
    fill(17, 31, 41);
    ellipse(543,221,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(26, 26, 26);
    arc(546,222,26,26,352,485);
    
    //The left joystick
    pushMatrix();
    translate(-469,-72);
    fill(17, 31, 41);
    ellipse(549,224,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(15, 15, 15);
    arc(546,222,26,26,352,485);
    popMatrix();
    
    //The ↑ button
    pushMatrix();
    translate(-464,74);
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(544,132,540,138,547,138);
    
    
    //The → button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(547,136,541,133,541,139);
    popMatrix();
    
    //The ← button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(546,132,541,136,546,139);
    popMatrix();
    
    //The ↓ button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(543,139,540,133,547,133);
    popMatrix();
    popMatrix();
    
    //The snapshot button
    stroke(43, 43, 43);
    strokeWeight(1);
    fill(61, 61, 61);
    rect(80,263,13,13,1);
    stroke(31, 31, 31);
    ellipse(87,270,9,9);
    stroke(48, 48, 48);
    noFill();
    strokeWeight(2);
    arc(87,270,6,6,140,340);
    
    //The home button
    strokeWeight(2);
    stroke(120, 120, 120);
    fill(54, 54, 54);
    ellipse(530,270,14,14);
    noStroke();
    fill(8, 8, 8);
    rect(527.5,270,5,5);
    triangle(530,265,535,271,525,271);
    }
    
};//Off(arrow)
var drawScene1 = function() {
    currentScene = 1;//Make sure this is scene 1
    
    //The background
    background(255, 255, 255);
    
    //The shadow
    if(joycon && rb | gp | white | slime | pink | by | pink | by){
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(-57,322,500,257,20);
        popMatrix();
    }
    else{
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(2,342,377,257);
        popMatrix();
    }
    
    if(joycon && rb){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(191, 38, 38);
    rect(47,95,124,231,33);
    fill(255, 107, 107);
    rect(47,95,124,186,33);
    fill(255, 51, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(65, 153, 201);
    rect(452,95,124,231,33);
    fill(97, 200, 255);
    rect(452,95,124,139,33);
    fill(72, 177, 242);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(92, 24, 24);
    line(111,100,111,319);
    stroke(143, 57, 57);
    line(111,95,111,99);
    stroke(69, 19, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(31, 66, 84);
    line(510,100,510,319);
    stroke(58, 116, 145);
    line(510,95,510,99);
    stroke(19, 38, 48);
    line(510,320,510,325);
    }
    
    else if(joycon && gp){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(43, 189, 38);
    rect(47,95,124,231,33);
    fill(144, 255, 107);
    rect(47,95,124,186,33);
    fill(54, 255, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(188, 66, 199);
    rect(452,95,124,231,33);
    fill(255, 99, 237);
    rect(452,95,124,139,33);
    fill(240, 72, 232);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(33, 92, 25);
    line(111,100,111,319);
    stroke(57, 143, 57);
    line(111,95,111,99);
    stroke(20, 69, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(82, 30, 80);
    line(510,100,510,319);
    stroke(143, 57, 139);
    line(510,95,510,99);
    stroke(46, 18, 44);
    line(510,320,510,325);
    }
    
    else if(joycon && white){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(189, 189, 189);
    rect(47,95,124,231,33);
    fill(250, 250, 250);
    rect(47,95,124,186,33);
    fill(219, 219, 219);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(189, 189, 189);
    rect(452,95,124,231,33);
    fill(250, 250, 250);
    rect(452,95,124,139,33);
    fill(219, 219, 219);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(87, 87, 87);
    line(111,100,111,319);
    stroke(138, 138, 138);
    line(111,95,111,99);
    stroke(61, 61, 61);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(87, 87, 87);
    line(510,100,510,319);
    stroke(138, 138, 138);
    line(510,95,510,99);
    stroke(61, 61, 61);
    line(510,320,510,325);
    }
    else if(joycon && slime){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(12, 59, 0);
    rect(47,95,124,231,33);
    fill(0, 194, 13);
    rect(47,95,124,186,33);
    fill(0, 138, 7);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(12, 59, 0);
    rect(452,95,124,231,33);
    fill(0, 194, 13);
    rect(452,95,124,139,33);
    fill(0, 138, 7);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(0, 92, 2);
    line(111,100,111,319);
    stroke(9, 138, 0);
    line(111,95,111,99);
    stroke(5, 41, 0);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(0, 92, 2);
    line(510,100,510,319);
    stroke(9, 138, 0);
    line(510,95,510,99);
    stroke(5, 41, 0);
    line(510,320,510,325);
    
    //The slime details on left
    noFill();
    stroke(7, 209, 0);
    strokeWeight(3);
    ellipse(66,200,30,30);
    ellipse(87,184,40,40);
    ellipse(75,278,25,25);
    ellipse(75,109,10,10);
    strokeWeight(8);
    point(91,290);
    point(61,178);
    
    //The slime details on right
    strokeWeight(3);
    ellipse(554,182,30,30);
    ellipse(535,253,40,40);
    ellipse(555,298,25,25);
    ellipse(533,303,10,10);
    strokeWeight(11);
    point(564,124);
    strokeWeight(7);
    point(549,118);
    }
    
    else if(joycon && pink){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(153, 89, 134);
    rect(47,95,124,231,33);
    fill(255, 194, 237);
    rect(47,95,124,186,33);
    fill(255, 143, 221);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(153, 89, 134);
    rect(452,95,124,231,33);
    fill(255, 194, 237);
    rect(452,95,124,139,33);
    fill(255, 143, 221);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(166, 94, 145);
    line(111,100,111,319);
    stroke(219, 140, 198);
    line(111,95,111,99);
    stroke(125, 70, 109);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(166, 94, 145);
    line(510,100,510,319);
    stroke(219, 140, 198);
    line(510,95,510,99);
    stroke(125, 70, 109);
    line(510,320,510,325);
    }
    
    else if(joycon && by){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(36, 24, 122);
    rect(47,95,124,231,33);
    fill(90, 75, 207);
    rect(47,95,124,186,33);
    fill(53, 36, 168);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(207, 192, 31);
    rect(452,95,124,231,33);
    fill(255, 246, 127);
    rect(452,95,124,139,33);
    fill(250, 240, 55);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(39, 28, 122);
    line(111,100,111,319);
    stroke(75, 61, 179);
    line(111,95,111,99);
    stroke(28, 24, 79);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(189, 178, 27);
    line(510,100,510,319);
    stroke(230, 215, 53);
    line(510,95,510,99);
    stroke(143, 132, 8);
    line(510,320,510,325);
    }
    
    //The main shape
    noStroke();
    fill(31, 31, 31);
    rect(113,95,396,231);
    fill(71, 71, 71);
    rect(113,95,396,7);
    fill(0, 0, 0);
    rect(113,318,396,7);
    
    //The power button
    fill(0, 0, 0);
    rect(130,94,12,1,136);
    
    //The volume button
    fill(0, 0, 0);
    rect(151,93,14,2,136);
    rect(175,93,14,2,136);
    rect(163,94,14,1,136);
    
    //The screen rim
    strokeWeight(1);
    stroke(89, 89, 89);
    fill(33, 33, 33);
    rect(126,109,369,203,13);
    
    //The screen
    noStroke();
    fill(53, 55, 59);
    rect(148,123,328,176);
    
    //The screen reflection
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(62, 65, 66);
    arc(180,212,1,193,-66,64);
    strokeWeight(3);
    arc(202,212,1,193,-66,64);
    strokeWeight(2);
    arc(264,212,1,193,-66,64);
    
    if(joycon && rb | gp | white | slime | pink | by){
    
    //The minus button
    strokeCap(SQUARE);
    strokeWeight(3);
    stroke(0, 0, 0);
    line(92,111,100,111);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(92,111,100,111);
    
    //The plus button
    strokeWeight(3);
    stroke(0, 0, 0);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    
    //The X button
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    textSize(8);
    text("X",541.5,139);
    
    //The A button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("A",541.5,139);
    popMatrix();
    
    //The Y button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("Y",541.5,139);
    popMatrix();
    
    //The B button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("B",541.5,139);
    popMatrix();
    
    //The right joystick
    fill(17, 31, 41);
    ellipse(543,221,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(26, 26, 26);
    arc(546,222,26,26,352,485);
    
    //The left joystick
    pushMatrix();
    translate(-469,-72);
    fill(17, 31, 41);
    ellipse(549,224,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(15, 15, 15);
    arc(546,222,26,26,352,485);
    popMatrix();
    
    //The ↑ button
    pushMatrix();
    translate(-464,74);
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(544,132,540,138,547,138);
    
    
    //The → button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(547,136,541,133,541,139);
    popMatrix();
    
    //The ← button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(546,132,541,136,546,139);
    popMatrix();
    
    //The ↓ button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(543,139,540,133,547,133);
    popMatrix();
    popMatrix();
    
    //The snapshot button
    stroke(43, 43, 43);
    strokeWeight(1);
    fill(61, 61, 61);
    rect(80,263,13,13,1);
    stroke(31, 31, 31);
    ellipse(87,270,9,9);
    stroke(48, 48, 48);
    noFill();
    strokeWeight(2);
    arc(87,270,6,6,140,340);
    
    //The home button
    strokeWeight(2);
    stroke(120, 120, 120);
    fill(54, 54, 54);
    ellipse(530,270,14,14);
    noStroke();
    fill(8, 8, 8);
    rect(527.5,270,5,5);
    triangle(530,265,535,271,525,271);
    }
    
};//Off(normal)
var drawScene2 = function() {
    currentScene = 2;//Make sure this is scene 2
    
    //The background
    background(255, 255, 255);
    
    //The shadow
    if(joycon && rb | gp | white | slime | pink | by){
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(-57,322,500,257,20);
        popMatrix();
    }
    else{
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(2,342,377,257);
        popMatrix();
    }
    
    if(joycon && rb){
        
    //The left trigger
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    
    //The left joycon shape
    noStroke();
    fill(191, 38, 38);
    rect(47,95,124,231,33);
    fill(255, 107, 107);
    rect(47,95,124,186,33);
    fill(255, 51, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(65, 153, 201);
    rect(452,95,124,231,33);
    fill(97, 200, 255);
    rect(452,95,124,139,33);
    fill(72, 177, 242);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(92, 24, 24);
    line(111,100,111,319);
    stroke(143, 57, 57);
    line(111,95,111,99);
    stroke(69, 19, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(31, 66, 84);
    line(510,100,510,319);
    stroke(58, 116, 145);
    line(510,95,510,99);
    stroke(19, 38, 48);
    line(510,320,510,325);
    }
    
    else if(joycon && gp){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(43, 189, 38);
    rect(47,95,124,231,33);
    fill(144, 255, 107);
    rect(47,95,124,186,33);
    fill(54, 255, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(188, 66, 199);
    rect(452,95,124,231,33);
    fill(255, 99, 237);
    rect(452,95,124,139,33);
    fill(240, 72, 232);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(33, 92, 25);
    line(111,100,111,319);
    stroke(57, 143, 57);
    line(111,95,111,99);
    stroke(20, 69, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(82, 30, 80);
    line(510,100,510,319);
    stroke(143, 57, 139);
    line(510,95,510,99);
    stroke(46, 18, 44);
    line(510,320,510,325);
    }
    
    else if(joycon && white){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(189, 189, 189);
    rect(47,95,124,231,33);
    fill(250, 250, 250);
    rect(47,95,124,186,33);
    fill(219, 219, 219);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(189, 189, 189);
    rect(452,95,124,231,33);
    fill(250, 250, 250);
    rect(452,95,124,139,33);
    fill(219, 219, 219);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(87, 87, 87);
    line(111,100,111,319);
    stroke(138, 138, 138);
    line(111,95,111,99);
    stroke(61, 61, 61);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(87, 87, 87);
    line(510,100,510,319);
    stroke(138, 138, 138);
    line(510,95,510,99);
    stroke(61, 61, 61);
    line(510,320,510,325);
    }
    
    else if(joycon && slime){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(12, 59, 0);
    rect(47,95,124,231,33);
    fill(0, 194, 13);
    rect(47,95,124,186,33);
    fill(0, 138, 7);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(12, 59, 0);
    rect(452,95,124,231,33);
    fill(0, 194, 13);
    rect(452,95,124,139,33);
    fill(0, 138, 7);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(0, 92, 2);
    line(111,100,111,319);
    stroke(9, 138, 0);
    line(111,95,111,99);
    stroke(5, 41, 0);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(0, 92, 2);
    line(510,100,510,319);
    stroke(9, 138, 0);
    line(510,95,510,99);
    stroke(5, 41, 0);
    line(510,320,510,325);
    
    //The slime details on left
    noFill();
    stroke(7, 209, 0);
    strokeWeight(3);
    ellipse(66,200,30,30);
    ellipse(87,184,40,40);
    ellipse(75,278,25,25);
    ellipse(75,109,10,10);
    strokeWeight(8);
    point(91,290);
    point(61,178);
    
    //The slime details on right
    strokeWeight(3);
    ellipse(554,182,30,30);
    ellipse(535,253,40,40);
    ellipse(555,298,25,25);
    ellipse(533,303,10,10);
    strokeWeight(11);
    point(564,124);
    strokeWeight(7);
    point(549,118);
    }
    
    else if(joycon && pink){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(153, 89, 134);
    rect(47,95,124,231,33);
    fill(255, 194, 237);
    rect(47,95,124,186,33);
    fill(255, 143, 221);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(153, 89, 134);
    rect(452,95,124,231,33);
    fill(255, 194, 237);
    rect(452,95,124,139,33);
    fill(255, 143, 221);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(166, 94, 145);
    line(111,100,111,319);
    stroke(219, 140, 198);
    line(111,95,111,99);
    stroke(125, 70, 109);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(166, 94, 145);
    line(510,100,510,319);
    stroke(219, 140, 198);
    line(510,95,510,99);
    stroke(125, 70, 109);
    line(510,320,510,325);
    }
    
    else if(joycon && by){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(36, 24, 122);
    rect(47,95,124,231,33);
    fill(90, 75, 207);
    rect(47,95,124,186,33);
    fill(53, 36, 168);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(207, 192, 31);
    rect(452,95,124,231,33);
    fill(255, 246, 127);
    rect(452,95,124,139,33);
    fill(250, 240, 55);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(39, 28, 122);
    line(111,100,111,319);
    stroke(75, 61, 179);
    line(111,95,111,99);
    stroke(28, 24, 79);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(189, 178, 27);
    line(510,100,510,319);
    stroke(230, 215, 53);
    line(510,95,510,99);
    stroke(143, 132, 8);
    line(510,320,510,325);
    }
    
    //The main shape
    noStroke();
    fill(31, 31, 31);
    rect(113,95,396,231);
    fill(71, 71, 71);
    rect(113,95,396,7);
    fill(0, 0, 0);
    rect(113,318,396,7);
    
    //The power button
    fill(0, 0, 0);
    rect(130,94,12,1,136);
    
    //The volume button
    fill(0, 0, 0);
    rect(151,93,14,2,136);
    rect(175,93,14,2,136);
    rect(163,94,14,1,136);
    
    //The screen rim
    strokeWeight(1);
    stroke(89, 89, 89);
    fill(33, 33, 33);
    rect(126,109,369,203,13);
    
    //The screen
    noStroke();
    fill(colorA, colorB, colorC);
    rect(148,123,328,176);
    
    //The screen reflection
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(colorA, colorB+17, colorC+17);
    arc(180,212,1,193,-66,64);
    strokeWeight(3);
    arc(202,212,1,193,-66,64);
    strokeWeight(2);
    arc(264,212,1,193,-66,64);
    
    //The switch logo
    noFill();
    stroke(232, 232, 232);
    strokeWeight(6);
    rect(259,139,74,86,20);
    fill(232, 232, 232);
    rect(295,140,48,85,20);
    noStroke();
    fill(colorA, colorB, colorC);
    rect(291,127,22,110);
    strokeCap(SQUARE);
    stroke(232, 232, 232);
    line(293,136,293,227);
    strokeWeight(20);
    point(276,166);
    stroke(colorA, colorB, colorC);
    point(328,189);
    fill(232, 232, 232);
    textFont(createFont("lucida console"),19);
    text("NINTENDO",256,249);
    text("NINTENDO",256,249);
    textFont(createFont("lucida console"),26);
    text("SWITCH",255,274);
    text("SWITCH",255,274);
    
    if(joycon && rb | gp | white | slime | pink | by){
    
    //The minus button
    strokeCap(SQUARE);
    strokeWeight(3);
    stroke(0, 0, 0);
    line(92,111,100,111);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(92,111,100,111);
    
    //The plus button
    strokeWeight(3);
    stroke(0, 0, 0);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    
    //The X button
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    textSize(8);
    text("X",541.5,139);
    
    //The A button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("A",541.5,139);
    popMatrix();
    
    //The Y button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("Y",541.5,139);
    popMatrix();
    
    //The B button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("B",541.5,139);
    popMatrix();
    
    //The right joystick
    fill(17, 31, 41);
    ellipse(543,221,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(26, 26, 26);
    arc(546,222,26,26,352,485);
    
    //The left joystick
    pushMatrix();
    translate(-469,-72);
    fill(17, 31, 41);
    ellipse(549,224,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(15, 15, 15);
    arc(546,222,26,26,352,485);
    popMatrix();
    
    //The ↑ button
    pushMatrix();
    translate(-464,74);
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(544,132,540,138,547,138);
    
    
    //The → button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(547,136,541,133,541,139);
    popMatrix();
    
    //The ← button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(546,132,541,136,546,139);
    popMatrix();
    
    //The ↓ button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(543,139,540,133,547,133);
    popMatrix();
    popMatrix();
    
    //The snapshot button
    stroke(43, 43, 43);
    strokeWeight(1);
    fill(61, 61, 61);
    rect(80,263,13,13,1);
    stroke(31, 31, 31);
    ellipse(87,270,9,9);
    stroke(48, 48, 48);
    noFill();
    strokeWeight(2);
    arc(87,270,6,6,140,340);
    
    //The home button
    strokeWeight(2);
    stroke(120, 120, 120);
    fill(54, 54, 54);
    ellipse(530,270,14,14);
    noStroke();
    fill(8, 8, 8);
    rect(527.5,270,5,5);
    triangle(530,265,535,271,525,271);
    }
    
    //Rainbow screen
    if(notStatic){
    {
    if (colorA > 270) {
        bumR = -1;
    }
    if (colorA < 10) {
        bumR = 1;
    }
    
    colorA = colorA + bumR;
    }//Change the redscale
    
    {
    if (colorB > 250) {
        bumG = -2;
    }
    if (colorB < 10) {
        bumG = 1;
    }
    
    colorB = colorB + bumG;
    }//Change the greenscale
    
    {
    if (colorA > 260) {
        bumB = -1;
    }
    if (colorA < 10) {
        bumB = 4;
    }
    
    colorC = colorC + bumB;
    }//Change the bluescale
    }
    
};//On(logo)
var drawScene3 = function() {
    currentScene = 3;//Make sure this is scene 3
    
    //The draining battery
    if(battery>0){
    battery-=0.006;
    }
    var newbat = round(battery);
    if(newbat<10){
        probe = 435;
    }
    
    //The background
    background(255, 255, 255);
    
    //The shadow
    if(joycon && rb | gp | white | slime | pink | by){
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(-57,322,500,257,20);
        popMatrix();
    }
    else{
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(2,342,377,257);
        popMatrix();
    }
    
    if(joycon && rb){
        
    //The left trigger
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    
    //The left joycon shape
    noStroke();
    fill(191, 38, 38);
    rect(47,95,124,231,33);
    fill(255, 107, 107);
    rect(47,95,124,186,33);
    fill(255, 51, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(65, 153, 201);
    rect(452,95,124,231,33);
    fill(97, 200, 255);
    rect(452,95,124,139,33);
    fill(72, 177, 242);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(92, 24, 24);
    line(111,100,111,319);
    stroke(143, 57, 57);
    line(111,95,111,99);
    stroke(69, 19, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(31, 66, 84);
    line(510,100,510,319);
    stroke(58, 116, 145);
    line(510,95,510,99);
    stroke(19, 38, 48);
    line(510,320,510,325);
    }
    
    else if(joycon && gp){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(43, 189, 38);
    rect(47,95,124,231,33);
    fill(144, 255, 107);
    rect(47,95,124,186,33);
    fill(54, 255, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(188, 66, 199);
    rect(452,95,124,231,33);
    fill(255, 99, 237);
    rect(452,95,124,139,33);
    fill(240, 72, 232);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(33, 92, 25);
    line(111,100,111,319);
    stroke(57, 143, 57);
    line(111,95,111,99);
    stroke(20, 69, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(82, 30, 80);
    line(510,100,510,319);
    stroke(143, 57, 139);
    line(510,95,510,99);
    stroke(46, 18, 44);
    line(510,320,510,325);
    }
    
    else if(joycon && white){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(189, 189, 189);
    rect(47,95,124,231,33);
    fill(250, 250, 250);
    rect(47,95,124,186,33);
    fill(219, 219, 219);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(189, 189, 189);
    rect(452,95,124,231,33);
    fill(250, 250, 250);
    rect(452,95,124,139,33);
    fill(219, 219, 219);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(87, 87, 87);
    line(111,100,111,319);
    stroke(138, 138, 138);
    line(111,95,111,99);
    stroke(61, 61, 61);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(87, 87, 87);
    line(510,100,510,319);
    stroke(138, 138, 138);
    line(510,95,510,99);
    stroke(61, 61, 61);
    line(510,320,510,325);
    }
    
    else if(joycon && slime){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(12, 59, 0);
    rect(47,95,124,231,33);
    fill(0, 194, 13);
    rect(47,95,124,186,33);
    fill(0, 138, 7);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(12, 59, 0);
    rect(452,95,124,231,33);
    fill(0, 194, 13);
    rect(452,95,124,139,33);
    fill(0, 138, 7);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(0, 92, 2);
    line(111,100,111,319);
    stroke(9, 138, 0);
    line(111,95,111,99);
    stroke(5, 41, 0);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(0, 92, 2);
    line(510,100,510,319);
    stroke(9, 138, 0);
    line(510,95,510,99);
    stroke(5, 41, 0);
    line(510,320,510,325);
    
    //The slime details on left
    noFill();
    stroke(7, 209, 0);
    strokeWeight(3);
    ellipse(66,200,30,30);
    ellipse(87,184,40,40);
    ellipse(75,278,25,25);
    ellipse(75,109,10,10);
    strokeWeight(8);
    point(91,290);
    point(61,178);
    
    //The slime details on right
    strokeWeight(3);
    ellipse(554,182,30,30);
    ellipse(535,253,40,40);
    ellipse(555,298,25,25);
    ellipse(533,303,10,10);
    strokeWeight(11);
    point(564,124);
    strokeWeight(7);
    point(549,118);
    }
    
    else if(joycon && pink){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(153, 89, 134);
    rect(47,95,124,231,33);
    fill(255, 194, 237);
    rect(47,95,124,186,33);
    fill(255, 143, 221);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(153, 89, 134);
    rect(452,95,124,231,33);
    fill(255, 194, 237);
    rect(452,95,124,139,33);
    fill(255, 143, 221);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(166, 94, 145);
    line(111,100,111,319);
    stroke(219, 140, 198);
    line(111,95,111,99);
    stroke(125, 70, 109);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(166, 94, 145);
    line(510,100,510,319);
    stroke(219, 140, 198);
    line(510,95,510,99);
    stroke(125, 70, 109);
    line(510,320,510,325);
    }
    
    else if(joycon && by){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(36, 24, 122);
    rect(47,95,124,231,33);
    fill(90, 75, 207);
    rect(47,95,124,186,33);
    fill(53, 36, 168);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(207, 192, 31);
    rect(452,95,124,231,33);
    fill(255, 246, 127);
    rect(452,95,124,139,33);
    fill(250, 240, 55);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(39, 28, 122);
    line(111,100,111,319);
    stroke(75, 61, 179);
    line(111,95,111,99);
    stroke(28, 24, 79);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(189, 178, 27);
    line(510,100,510,319);
    stroke(230, 215, 53);
    line(510,95,510,99);
    stroke(143, 132, 8);
    line(510,320,510,325);
    }
    
    //The main shape
    noStroke();
    fill(31, 31, 31);
    rect(113,95,396,231);
    fill(71, 71, 71);
    rect(113,95,396,7);
    fill(0, 0, 0);
    rect(113,318,396,7);
    
    //The power button
    fill(0, 0, 0);
    rect(130,94,12,1,136);
    
    //The volume button
    fill(0, 0, 0);
    rect(151,93,14,2,136);
    rect(175,93,14,2,136);
    rect(163,94,14,1,136);
    
    //The screen rim
    strokeWeight(1);
    stroke(89, 89, 89);
    fill(33, 33, 33);
    rect(126,109,369,203,13);
    
    //The screen
    noStroke();
    fill(36, 36, 36);
    rect(148,123,328,176);
    
    //The open page
    noStroke();
    fill(66, 66, 66);
    rect(255,123,220,176);
    
    //The screen reflection
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(41, 41, 41);
    arc(180,212,1,193,-66,64);
    strokeWeight(3);
    arc(202,212,1,193,-66,64);
    stroke(74, 74, 74);
    strokeWeight(2);
    arc(264,212,1,193,-66,64);
    
    //The battery life / WiFI / time
    pushMatrix();
    translate(99,20);
    scale(0.8);
    noFill();
    strokeWeight(1);
    stroke(255, 255, 255);
    rect(450,133,12,8);
    rect(462,135,1,4);
    if(battery > 35){
    stroke(194, 158, 0);
    fill(194, 158, 0);
    rect(452,135,3,5);
    }else{
    stroke(196, 36, 0);
    rect(452,135,1,5);
    }
    fill(255, 255, 255);
    textSize(10);
    text(newbat,probe,141);
    textSize(7);
    text("%",441,141);
    stroke(255, 255, 255);
    arc(419,142,6,6,217,322);
    noFill();
    strokeWeight(1);
    arc(419,140,10,6,224,318);
    stroke(128, 128, 128);
    arc(419,137,12,6,211,330);
    popMatrix();
    
    //The home icon
    noFill();
    stroke(255, 255, 255);
    strokeWeight(3);
    ellipse(367,208,50,50);
    strokeWeight(5);
    rect(359.5,203,13,13);
    fill(255, 255, 255);
    noStroke();
    triangle(366.5,192,353,205,380,205);
    ellipse(339.5,277,15,15);
    textFont(createFont("sans-serif"),11);
    fill(66, 66, 66);
    text("A",336,280);
    text("A",336,281);
    fill(255, 255, 255);
    text("Continue",352,281);
    
    //News tab
    fill(255, 255, 255);
    ellipse(160,277,15,15);
    fill(36, 36, 36);
    text("Y",156.5,281);
    text("Y",156.5,282);
    fill(255, 255, 255);
    text("Featured News",172,281);
    fill(245, 224, 255);
    rect(161,125,80,44);
    fill(255, 213, 0);
    rect(161,171,80,44);
    fill(125, 186, 161);
    rect(161,217,80,44);
    fill(0, 92, 72);
    ellipse(248,148,pulse,pulse);
    fill(0, 204, 173);
    ellipse(248,148,5,5);
    
    //Super Star news
    star();
    pushMatrix();
    translate(98,88);
    scale(0.4);
    star();
    translate(113,0);
    star();
    popMatrix();
    noStroke();
    fill(92, 63, 0);
    ellipse(198,145,2,6);
    ellipse(202,145,2,6);
    fill(255, 255, 255);
    ellipse(198.2,144,2,2);
    ellipse(201.8,144,2,2);
    textSize(6);
    fill(112, 67, 0);
    text("All about the",185,134);
    text("-Super Star-",186,164);
    
    //The 50% Off news
    pushMatrix();
    rotate(-4);
    translate(-12,11);
    fill(219, 44, 0);
    rect(190,179,28,20);
    quad(190,179,185,185,185,194,190,199);
    fill(255, 213, 0);
    ellipse(189,189,6,6);
    textFont(createFont("fantasy"),9);
    fill(255, 255, 255);
    text("50%\n OFF",199,188);
    popMatrix();
    textFont(createFont("sans-serif"),7);
    fill(102, 0, 0);
    text("Save up to 50%!",177,208);
    text("Save up to 50%!",177,208);
    textSize(5);
    text("LIMITED TIME",186,214);
    
    //The Gift Bundle news
    pushMatrix();
    translate(-1,10);
    fill(0, 110, 44);
    rect(193,229,20,20);
    fill(163, 24, 0);
    rect(200,229,6,20);
    strokeWeight(2);
    noFill();
    stroke(163, 24, 0);
    ellipse(200,226,5,4);
    ellipse(206,226,5,4);
    popMatrix();
    textFont(createFont("cursive"),7);
    fill(0, 38, 8);
    text("●Gift Bundle●",180,229);
    
    if(joycon && rb | gp | white | slime | pink | by){
    
    //The minus button
    strokeCap(SQUARE);
    strokeWeight(3);
    stroke(0, 0, 0);
    line(92,111,100,111);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(92,111,100,111);
    
    //The plus button
    strokeWeight(3);
    stroke(0, 0, 0);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    
    //The X button
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    textSize(8);
    text("X",541.5,139);
    
    //The A button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("A",541.5,139);
    popMatrix();
    
    //The Y button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("Y",541.5,139);
    popMatrix();
    
    //The B button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("B",541.5,139);
    popMatrix();
    
    //The right joystick
    fill(17, 31, 41);
    ellipse(543,221,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(26, 26, 26);
    arc(546,222,26,26,352,485);
    
    //The left joystick
    pushMatrix();
    translate(-469,-72);
    fill(17, 31, 41);
    ellipse(549,224,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(15, 15, 15);
    arc(546,222,26,26,352,485);
    popMatrix();
    
    //The ↑ button
    pushMatrix();
    translate(-464,74);
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(544,132,540,138,547,138);
    
    
    //The → button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(547,136,541,133,541,139);
    popMatrix();
    
    //The ← button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(546,132,541,136,546,139);
    popMatrix();
    
    //The ↓ button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(543,139,540,133,547,133);
    popMatrix();
    popMatrix();
    
    //The snapshot button
    stroke(43, 43, 43);
    strokeWeight(1);
    fill(61, 61, 61);
    rect(80,263,13,13,1);
    stroke(31, 31, 31);
    ellipse(87,270,9,9);
    stroke(48, 48, 48);
    noFill();
    strokeWeight(2);
    arc(87,270,6,6,140,340);
    
    //The home button
    strokeWeight(2);
    stroke(120, 120, 120);
    fill(54, 54, 54);
    ellipse(530,270,14,14);
    noStroke();
    fill(8, 8, 8);
    rect(527.5,270,5,5);
    triangle(530,265,535,271,525,271);
    }
    
    //Animate the news dot
    if (pulse > 11) {
        pulseS = -0.1;
    }
    if (pulse < 1) {
        pulseS = 0.1;
    }
    pulse = pulse + pulseS;
    
    //The lowering battery
    
    
};//On(open)
var drawScene4 = function() {
    currentScene = 4;//Make sure this is scene 4
    
    //The background
    background(255, 255, 255);
    
    //The shadow
    if(joycon && rb | gp | white | slime | pink | by){
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(-57,322,500,257,20);
        popMatrix();
    }
    else{
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(2,342,377,257);
        popMatrix();
    }
    
    if(joycon && rb){
        
    //The left trigger
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    
    //The left joycon shape
    noStroke();
    fill(191, 38, 38);
    rect(47,95,124,231,33);
    fill(255, 107, 107);
    rect(47,95,124,186,33);
    fill(255, 51, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(65, 153, 201);
    rect(452,95,124,231,33);
    fill(97, 200, 255);
    rect(452,95,124,139,33);
    fill(72, 177, 242);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(92, 24, 24);
    line(111,100,111,319);
    stroke(143, 57, 57);
    line(111,95,111,99);
    stroke(69, 19, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(31, 66, 84);
    line(510,100,510,319);
    stroke(58, 116, 145);
    line(510,95,510,99);
    stroke(19, 38, 48);
    line(510,320,510,325);
    }
    
    else if(joycon && gp){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(43, 189, 38);
    rect(47,95,124,231,33);
    fill(144, 255, 107);
    rect(47,95,124,186,33);
    fill(54, 255, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(188, 66, 199);
    rect(452,95,124,231,33);
    fill(255, 99, 237);
    rect(452,95,124,139,33);
    fill(240, 72, 232);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(33, 92, 25);
    line(111,100,111,319);
    stroke(57, 143, 57);
    line(111,95,111,99);
    stroke(20, 69, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(82, 30, 80);
    line(510,100,510,319);
    stroke(143, 57, 139);
    line(510,95,510,99);
    stroke(46, 18, 44);
    line(510,320,510,325);
    }
    
    else if(joycon && white){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(189, 189, 189);
    rect(47,95,124,231,33);
    fill(250, 250, 250);
    rect(47,95,124,186,33);
    fill(219, 219, 219);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(189, 189, 189);
    rect(452,95,124,231,33);
    fill(250, 250, 250);
    rect(452,95,124,139,33);
    fill(219, 219, 219);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(87, 87, 87);
    line(111,100,111,319);
    stroke(138, 138, 138);
    line(111,95,111,99);
    stroke(61, 61, 61);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(87, 87, 87);
    line(510,100,510,319);
    stroke(138, 138, 138);
    line(510,95,510,99);
    stroke(61, 61, 61);
    line(510,320,510,325);
    }
    
    else if(joycon && slime){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(12, 59, 0);
    rect(47,95,124,231,33);
    fill(0, 194, 13);
    rect(47,95,124,186,33);
    fill(0, 138, 7);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(12, 59, 0);
    rect(452,95,124,231,33);
    fill(0, 194, 13);
    rect(452,95,124,139,33);
    fill(0, 138, 7);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(0, 92, 2);
    line(111,100,111,319);
    stroke(9, 138, 0);
    line(111,95,111,99);
    stroke(5, 41, 0);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(0, 92, 2);
    line(510,100,510,319);
    stroke(9, 138, 0);
    line(510,95,510,99);
    stroke(5, 41, 0);
    line(510,320,510,325);
    
    //The slime details on left
    noFill();
    stroke(7, 209, 0);
    strokeWeight(3);
    ellipse(66,200,30,30);
    ellipse(87,184,40,40);
    ellipse(75,278,25,25);
    ellipse(75,109,10,10);
    strokeWeight(8);
    point(91,290);
    point(61,178);
    
    //The slime details on right
    strokeWeight(3);
    ellipse(554,182,30,30);
    ellipse(535,253,40,40);
    ellipse(555,298,25,25);
    ellipse(533,303,10,10);
    strokeWeight(11);
    point(564,124);
    strokeWeight(7);
    point(549,118);
    }
    
    else if(joycon && pink){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(153, 89, 134);
    rect(47,95,124,231,33);
    fill(255, 194, 237);
    rect(47,95,124,186,33);
    fill(255, 143, 221);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(153, 89, 134);
    rect(452,95,124,231,33);
    fill(255, 194, 237);
    rect(452,95,124,139,33);
    fill(255, 143, 221);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(166, 94, 145);
    line(111,100,111,319);
    stroke(219, 140, 198);
    line(111,95,111,99);
    stroke(125, 70, 109);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(166, 94, 145);
    line(510,100,510,319);
    stroke(219, 140, 198);
    line(510,95,510,99);
    stroke(125, 70, 109);
    line(510,320,510,325);
    }
    
    else if(joycon && by){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(36, 24, 122);
    rect(47,95,124,231,33);
    fill(90, 75, 207);
    rect(47,95,124,186,33);
    fill(53, 36, 168);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(207, 192, 31);
    rect(452,95,124,231,33);
    fill(255, 246, 127);
    rect(452,95,124,139,33);
    fill(250, 240, 55);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(39, 28, 122);
    line(111,100,111,319);
    stroke(75, 61, 179);
    line(111,95,111,99);
    stroke(28, 24, 79);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(189, 178, 27);
    line(510,100,510,319);
    stroke(230, 215, 53);
    line(510,95,510,99);
    stroke(143, 132, 8);
    line(510,320,510,325);
    }
    
    //The main shape
    noStroke();
    fill(31, 31, 31);
    rect(113,95,396,231);
    fill(71, 71, 71);
    rect(113,95,396,7);
    fill(0, 0, 0);
    rect(113,318,396,7);
    
    //The power button
    fill(0, 0, 0);
    rect(130,94,12,1,136);
    
    //The volume button
    fill(0, 0, 0);
    rect(151,93,14,2,136);
    rect(175,93,14,2,136);
    rect(163,94,14,1,136);
    
    //The screen rim
    strokeWeight(1);
    stroke(89, 89, 89);
    fill(33, 33, 33);
    rect(126,109,369,203,13);
    
    //The screen
    noStroke();
    fill(36, 36, 36);
    rect(148,123,328,176);
    
    //The open page
    noStroke();
    fill(66, 66, 66);
    rect(exB,123,ex,176);
    
    //The screen reflection
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(74, 74, 74);
    arc(180,212,1,193,-66,64);
    strokeWeight(3);
    arc(202,212,1,193,-66,64);
    stroke(74, 74, 74);
    strokeWeight(2);
    arc(264,212,1,193,-66,64);
    
    //The home icon
    pushMatrix();
    translate(move,0);
    noFill();
    stroke(255, 255, 255);
    strokeWeight(3);
    ellipse(367,208,50,50);
    strokeWeight(5);
    rect(359.5,203,13,13);
    fill(255, 255, 255);
    noStroke();
    triangle(366.5,192,353,205,380,205);
    ellipse(348,277,8,8);
    noFill();
    stroke(255, 255, 255);
    strokeWeight(1);
    ellipse(364,277,6,6);
    ellipse(380,277,6,6);
    textFont(createFont("sans-serif"),11);
    fill(255, 255, 255);
    text("Press the same button three times.",287,267);
    popMatrix();
    
    //News tab
    pushMatrix();
    scale(0.9);
    translate(14,38);
    noStroke();
    fill(255, 255, 255);
    ellipse(160,277,15,15);
    fill(66, 66, 66);
    text("B",156.5,281);
    text("B",156.5,282);
    fill(255, 255, 255);
    text("Back",172,281);
    popMatrix();
    
    if(joycon && rb | gp | white | slime | pink | by){
    
    //The minus button
    strokeCap(SQUARE);
    strokeWeight(3);
    stroke(0, 0, 0);
    line(92,111,100,111);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(92,111,100,111);
    
    //The plus button
    strokeWeight(3);
    stroke(0, 0, 0);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    
    //The X button
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    textSize(8);
    text("X",541.5,139);
    
    //The A button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("A",541.5,139);
    popMatrix();
    
    //The Y button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("Y",541.5,139);
    popMatrix();
    
    //The B button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("B",541.5,139);
    popMatrix();
    
    //The right joystick
    fill(17, 31, 41);
    ellipse(543,221,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(26, 26, 26);
    arc(546,222,26,26,352,485);
    
    //The left joystick
    pushMatrix();
    translate(-469,-72);
    fill(17, 31, 41);
    ellipse(549,224,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(15, 15, 15);
    arc(546,222,26,26,352,485);
    popMatrix();
    
    //The ↑ button
    pushMatrix();
    translate(-464,74);
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(544,132,540,138,547,138);
    
    
    //The → button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(547,136,541,133,541,139);
    popMatrix();
    
    //The ← button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(546,132,541,136,546,139);
    popMatrix();
    
    //The ↓ button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(543,139,540,133,547,133);
    popMatrix();
    popMatrix();
    
    //The snapshot button
    stroke(43, 43, 43);
    strokeWeight(1);
    fill(61, 61, 61);
    rect(80,263,13,13,1);
    stroke(31, 31, 31);
    ellipse(87,270,9,9);
    stroke(48, 48, 48);
    noFill();
    strokeWeight(2);
    arc(87,270,6,6,140,340);
    
    //The home button
    strokeWeight(2);
    stroke(120, 120, 120);
    fill(54, 54, 54);
    ellipse(530,270,14,14);
    noStroke();
    fill(8, 8, 8);
    rect(527.5,270,5,5);
    triangle(530,265,535,271,525,271);
    }
    
    if(exB > 145){exB-=4;}if(ex < 330){ex+=4;}if(move > -60){move-=2;}
    
};//On(click = 1)
var drawScene5 = function() {
    currentScene = 5;//Make sure this is scene 5
    
    //The background
    background(255, 255, 255);
    
    //The shadow
    if(joycon && rb | gp | white | slime | pink | by){
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(-57,322,500,257,20);
        popMatrix();
    }else{
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(2,342,377,257);
        popMatrix();
    }
    
    if(joycon && rb){
        
    //The left trigger
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    
    //The left joycon shape
    noStroke();
    fill(191, 38, 38);
    rect(47,95,124,231,33);
    fill(255, 107, 107);
    rect(47,95,124,186,33);
    fill(255, 51, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(65, 153, 201);
    rect(452,95,124,231,33);
    fill(97, 200, 255);
    rect(452,95,124,139,33);
    fill(72, 177, 242);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(92, 24, 24);
    line(111,100,111,319);
    stroke(143, 57, 57);
    line(111,95,111,99);
    stroke(69, 19, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(31, 66, 84);
    line(510,100,510,319);
    stroke(58, 116, 145);
    line(510,95,510,99);
    stroke(19, 38, 48);
    line(510,320,510,325);
    }else if(joycon && gp){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(43, 189, 38);
    rect(47,95,124,231,33);
    fill(144, 255, 107);
    rect(47,95,124,186,33);
    fill(54, 255, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(188, 66, 199);
    rect(452,95,124,231,33);
    fill(255, 99, 237);
    rect(452,95,124,139,33);
    fill(240, 72, 232);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(33, 92, 25);
    line(111,100,111,319);
    stroke(57, 143, 57);
    line(111,95,111,99);
    stroke(20, 69, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(82, 30, 80);
    line(510,100,510,319);
    stroke(143, 57, 139);
    line(510,95,510,99);
    stroke(46, 18, 44);
    line(510,320,510,325);
    }else if(joycon && white){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(189, 189, 189);
    rect(47,95,124,231,33);
    fill(250, 250, 250);
    rect(47,95,124,186,33);
    fill(219, 219, 219);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(189, 189, 189);
    rect(452,95,124,231,33);
    fill(250, 250, 250);
    rect(452,95,124,139,33);
    fill(219, 219, 219);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(87, 87, 87);
    line(111,100,111,319);
    stroke(138, 138, 138);
    line(111,95,111,99);
    stroke(61, 61, 61);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(87, 87, 87);
    line(510,100,510,319);
    stroke(138, 138, 138);
    line(510,95,510,99);
    stroke(61, 61, 61);
    line(510,320,510,325);
    }else if(joycon && slime){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(12, 59, 0);
    rect(47,95,124,231,33);
    fill(0, 194, 13);
    rect(47,95,124,186,33);
    fill(0, 138, 7);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(12, 59, 0);
    rect(452,95,124,231,33);
    fill(0, 194, 13);
    rect(452,95,124,139,33);
    fill(0, 138, 7);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(0, 92, 2);
    line(111,100,111,319);
    stroke(9, 138, 0);
    line(111,95,111,99);
    stroke(5, 41, 0);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(0, 92, 2);
    line(510,100,510,319);
    stroke(9, 138, 0);
    line(510,95,510,99);
    stroke(5, 41, 0);
    line(510,320,510,325);
    
    //The slime details on left
    noFill();
    stroke(7, 209, 0);
    strokeWeight(3);
    ellipse(66,200,30,30);
    ellipse(87,184,40,40);
    ellipse(75,278,25,25);
    ellipse(75,109,10,10);
    strokeWeight(8);
    point(91,290);
    point(61,178);
    
    //The slime details on right
    strokeWeight(3);
    ellipse(554,182,30,30);
    ellipse(535,253,40,40);
    ellipse(555,298,25,25);
    ellipse(533,303,10,10);
    strokeWeight(11);
    point(564,124);
    strokeWeight(7);
    point(549,118);
    }else if(joycon && pink){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(153, 89, 134);
    rect(47,95,124,231,33);
    fill(255, 194, 237);
    rect(47,95,124,186,33);
    fill(255, 143, 221);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(153, 89, 134);
    rect(452,95,124,231,33);
    fill(255, 194, 237);
    rect(452,95,124,139,33);
    fill(255, 143, 221);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(166, 94, 145);
    line(111,100,111,319);
    stroke(219, 140, 198);
    line(111,95,111,99);
    stroke(125, 70, 109);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(166, 94, 145);
    line(510,100,510,319);
    stroke(219, 140, 198);
    line(510,95,510,99);
    stroke(125, 70, 109);
    line(510,320,510,325);
    }else if(joycon && by){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(36, 24, 122);
    rect(47,95,124,231,33);
    fill(90, 75, 207);
    rect(47,95,124,186,33);
    fill(53, 36, 168);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(207, 192, 31);
    rect(452,95,124,231,33);
    fill(255, 246, 127);
    rect(452,95,124,139,33);
    fill(250, 240, 55);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(39, 28, 122);
    line(111,100,111,319);
    stroke(75, 61, 179);
    line(111,95,111,99);
    stroke(28, 24, 79);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(189, 178, 27);
    line(510,100,510,319);
    stroke(230, 215, 53);
    line(510,95,510,99);
    stroke(143, 132, 8);
    line(510,320,510,325);
    }
    
    //The main shape
    noStroke();
    fill(31, 31, 31);
    rect(113,95,396,231);
    fill(71, 71, 71);
    rect(113,95,396,7);
    fill(0, 0, 0);
    rect(113,318,396,7);
    
    //The power button
    fill(0, 0, 0);
    rect(130,94,12,1,136);
    
    //The volume button
    fill(0, 0, 0);
    rect(151,93,14,2,136);
    rect(175,93,14,2,136);
    rect(163,94,14,1,136);
    
    //The screen rim
    strokeWeight(1);
    stroke(89, 89, 89);
    fill(33, 33, 33);
    rect(126,109,369,203,13);
    
    //The screen
    noStroke();
    fill(36, 36, 36);
    rect(148,123,328,176);
    
    //The open page
    noStroke();
    fill(66, 66, 66);
    rect(exB,123,ex,176);
    
    //The screen reflection
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(74, 74, 74);
    arc(180,212,1,193,-66,64);
    strokeWeight(3);
    arc(202,212,1,193,-66,64);
    stroke(74, 74, 74);
    strokeWeight(2);
    arc(264,212,1,193,-66,64);
    
    //The home icon
    pushMatrix();
    translate(move,0);
    noFill();
    stroke(255, 255, 255);
    strokeWeight(3);
    ellipse(367,208,50,50);
    strokeWeight(5);
    rect(359.5,203,13,13);
    fill(255, 255, 255);
    noStroke();
    triangle(366.5,192,353,205,380,205);
    ellipse(348,277,8,8);
    ellipse(364,277,8,8);
    noFill();
    stroke(255, 255, 255);
    strokeWeight(1);
    ellipse(380,277,6,6);
    textFont(createFont("sans-serif"),11);
    fill(255, 255, 255);
    text("Press the same button three times.",287,267);
    popMatrix();
    
    //News tab
    pushMatrix();
    scale(0.9);
    translate(14,38);
    noStroke();
    fill(255, 255, 255);
    ellipse(160,277,15,15);
    fill(66, 66, 66);
    text("B",156.5,281);
    text("B",156.5,282);
    fill(255, 255, 255);
    text("Back",172,281);
    popMatrix();
    
    if(joycon && rb | gp | white | slime | pink | by){
    
    //The minus button
    strokeCap(SQUARE);
    strokeWeight(3);
    stroke(0, 0, 0);
    line(92,111,100,111);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(92,111,100,111);
    
    //The plus button
    strokeWeight(3);
    stroke(0, 0, 0);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    
    //The X button
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    textSize(8);
    text("X",541.5,139);
    
    //The A button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("A",541.5,139);
    popMatrix();
    
    //The Y button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("Y",541.5,139);
    popMatrix();
    
    //The B button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("B",541.5,139);
    popMatrix();
    
    //The right joystick
    fill(17, 31, 41);
    ellipse(543,221,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(26, 26, 26);
    arc(546,222,26,26,352,485);
    
    //The left joystick
    pushMatrix();
    translate(-469,-72);
    fill(17, 31, 41);
    ellipse(549,224,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(15, 15, 15);
    arc(546,222,26,26,352,485);
    popMatrix();
    
    //The ↑ button
    pushMatrix();
    translate(-464,74);
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(544,132,540,138,547,138);
    
    
    //The → button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(547,136,541,133,541,139);
    popMatrix();
    
    //The ← button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(546,132,541,136,546,139);
    popMatrix();
    
    //The ↓ button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(543,139,540,133,547,133);
    popMatrix();
    popMatrix();
    
    //The snapshot button
    stroke(43, 43, 43);
    strokeWeight(1);
    fill(61, 61, 61);
    rect(80,263,13,13,1);
    stroke(31, 31, 31);
    ellipse(87,270,9,9);
    stroke(48, 48, 48);
    noFill();
    strokeWeight(2);
    arc(87,270,6,6,140,340);
    
    //The home button
    strokeWeight(2);
    stroke(120, 120, 120);
    fill(54, 54, 54);
    ellipse(530,270,14,14);
    noStroke();
    fill(8, 8, 8);
    rect(527.5,270,5,5);
    triangle(530,265,535,271,525,271);
    }
    
    if(exB > 145){exB-=4;}if(ex < 330){ex+=4;}if(move > -60){move-=2;}};//On(click = 2)
var drawScene6 = function() {
    currentScene = 6;//Make sure this is scene 6
    
    //The background
    background(255, 255, 255);
    
    //The shadow
    if(joycon && rb | gp | white | slime | pink | by){
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(-57,322,500,257,20);
        popMatrix();
    }else{
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(2,342,377,257);
        popMatrix();
    }if(joycon && rb){
        
    //The left trigger
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    
    //The left joycon shape
    noStroke();
    fill(191, 38, 38);
    rect(47,95,124,231,33);
    fill(255, 107, 107);
    rect(47,95,124,186,33);
    fill(255, 51, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(65, 153, 201);
    rect(452,95,124,231,33);
    fill(97, 200, 255);
    rect(452,95,124,139,33);
    fill(72, 177, 242);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(92, 24, 24);
    line(111,100,111,319);
    stroke(143, 57, 57);
    line(111,95,111,99);
    stroke(69, 19, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(31, 66, 84);
    line(510,100,510,319);
    stroke(58, 116, 145);
    line(510,95,510,99);
    stroke(19, 38, 48);
    line(510,320,510,325);
    }else if(joycon && gp){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(43, 189, 38);
    rect(47,95,124,231,33);
    fill(144, 255, 107);
    rect(47,95,124,186,33);
    fill(54, 255, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(188, 66, 199);
    rect(452,95,124,231,33);
    fill(255, 99, 237);
    rect(452,95,124,139,33);
    fill(240, 72, 232);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(33, 92, 25);
    line(111,100,111,319);
    stroke(57, 143, 57);
    line(111,95,111,99);
    stroke(20, 69, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(82, 30, 80);
    line(510,100,510,319);
    stroke(143, 57, 139);
    line(510,95,510,99);
    stroke(46, 18, 44);
    line(510,320,510,325);
    }else if(joycon && white){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(189, 189, 189);
    rect(47,95,124,231,33);
    fill(250, 250, 250);
    rect(47,95,124,186,33);
    fill(219, 219, 219);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(189, 189, 189);
    rect(452,95,124,231,33);
    fill(250, 250, 250);
    rect(452,95,124,139,33);
    fill(219, 219, 219);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(87, 87, 87);
    line(111,100,111,319);
    stroke(138, 138, 138);
    line(111,95,111,99);
    stroke(61, 61, 61);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(87, 87, 87);
    line(510,100,510,319);
    stroke(138, 138, 138);
    line(510,95,510,99);
    stroke(61, 61, 61);
    line(510,320,510,325);
    }else if(joycon && slime){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(12, 59, 0);
    rect(47,95,124,231,33);
    fill(0, 194, 13);
    rect(47,95,124,186,33);
    fill(0, 138, 7);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(12, 59, 0);
    rect(452,95,124,231,33);
    fill(0, 194, 13);
    rect(452,95,124,139,33);
    fill(0, 138, 7);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(0, 92, 2);
    line(111,100,111,319);
    stroke(9, 138, 0);
    line(111,95,111,99);
    stroke(5, 41, 0);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(0, 92, 2);
    line(510,100,510,319);
    stroke(9, 138, 0);
    line(510,95,510,99);
    stroke(5, 41, 0);
    line(510,320,510,325);
    
    //The slime details on left
    noFill();
    stroke(7, 209, 0);
    strokeWeight(3);
    ellipse(66,200,30,30);
    ellipse(87,184,40,40);
    ellipse(75,278,25,25);
    ellipse(75,109,10,10);
    strokeWeight(8);
    point(91,290);
    point(61,178);
    
    //The slime details on right
    strokeWeight(3);
    ellipse(554,182,30,30);
    ellipse(535,253,40,40);
    ellipse(555,298,25,25);
    ellipse(533,303,10,10);
    strokeWeight(11);
    point(564,124);
    strokeWeight(7);
    point(549,118);
    }else if(joycon && pink){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(153, 89, 134);
    rect(47,95,124,231,33);
    fill(255, 194, 237);
    rect(47,95,124,186,33);
    fill(255, 143, 221);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(153, 89, 134);
    rect(452,95,124,231,33);
    fill(255, 194, 237);
    rect(452,95,124,139,33);
    fill(255, 143, 221);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(166, 94, 145);
    line(111,100,111,319);
    stroke(219, 140, 198);
    line(111,95,111,99);
    stroke(125, 70, 109);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(166, 94, 145);
    line(510,100,510,319);
    stroke(219, 140, 198);
    line(510,95,510,99);
    stroke(125, 70, 109);
    line(510,320,510,325);
    }else if(joycon && by){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(36, 24, 122);
    rect(47,95,124,231,33);
    fill(90, 75, 207);
    rect(47,95,124,186,33);
    fill(53, 36, 168);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(207, 192, 31);
    rect(452,95,124,231,33);
    fill(255, 246, 127);
    rect(452,95,124,139,33);
    fill(250, 240, 55);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(39, 28, 122);
    line(111,100,111,319);
    stroke(75, 61, 179);
    line(111,95,111,99);
    stroke(28, 24, 79);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(189, 178, 27);
    line(510,100,510,319);
    stroke(230, 215, 53);
    line(510,95,510,99);
    stroke(143, 132, 8);
    line(510,320,510,325);
    }
    
    //The main shape
    noStroke();
    fill(31, 31, 31);
    rect(113,95,396,231);
    fill(71, 71, 71);
    rect(113,95,396,7);
    fill(0, 0, 0);
    rect(113,318,396,7);
    
    //The power button
    fill(0, 0, 0);
    rect(130,94,12,1,136);
    
    //The volume button
    fill(0, 0, 0);
    rect(151,93,14,2,136);
    rect(175,93,14,2,136);
    rect(163,94,14,1,136);
    
    //The screen rim
    strokeWeight(1);
    stroke(89, 89, 89);
    fill(33, 33, 33);
    rect(126,109,369,203,13);
    
    //The screen
    noStroke();
    fill(36, 36, 36);
    rect(148,123,328,176);
    
    //The open page
    noStroke();
    fill(66, 66, 66);
    rect(exB,123,ex,176);
    
    //The screen reflection
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(74, 74, 74);
    arc(180,212,1,193,-66,64);
    strokeWeight(3);
    arc(202,212,1,193,-66,64);
    stroke(74, 74, 74);
    strokeWeight(2);
    arc(264,212,1,193,-66,64);
    
    //The home icon
    pushMatrix();
    translate(move,0);
    noFill();
    stroke(255, 255, 255);
    strokeWeight(3);
    ellipse(367,208,50,50);
    strokeWeight(5);
    rect(359.5,203,13,13);
    fill(255, 255, 255);
    noStroke();
    triangle(366.5,192,353,205,380,205);
    ellipse(348,277,8,8);
    ellipse(364,277,8,8);
    ellipse(380,277,8,8);
    textFont(createFont("sans-serif"),11);
    fill(255, 255, 255);
    text("Press the same button three times.",287,267);
    popMatrix();
    
    //News tab
    pushMatrix();
    scale(0.9);
    translate(14,38);
    noStroke();
    fill(255, 255, 255);
    ellipse(160,277,15,15);
    fill(66, 66, 66);
    text("B",156.5,281);
    text("B",156.5,282);
    fill(255, 255, 255);
    text("Back",172,281);
    popMatrix();
    
    if(joycon && rb | gp | white | slime | pink | by){
    
    //The minus button
    strokeCap(SQUARE);
    strokeWeight(3);
    stroke(0, 0, 0);
    line(92,111,100,111);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(92,111,100,111);
    
    //The plus button
    strokeWeight(3);
    stroke(0, 0, 0);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    
    //The X button
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    textSize(8);
    text("X",541.5,139);
    
    //The A button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("A",541.5,139);
    popMatrix();
    
    //The Y button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("Y",541.5,139);
    popMatrix();
    
    //The B button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("B",541.5,139);
    popMatrix();
    
    //The right joystick
    fill(17, 31, 41);
    ellipse(543,221,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(26, 26, 26);
    arc(546,222,26,26,352,485);
    
    //The left joystick
    pushMatrix();
    translate(-469,-72);
    fill(17, 31, 41);
    ellipse(549,224,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(15, 15, 15);
    arc(546,222,26,26,352,485);
    popMatrix();
    
    //The ↑ button
    pushMatrix();
    translate(-464,74);
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(544,132,540,138,547,138);
    
    
    //The → button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(547,136,541,133,541,139);
    popMatrix();
    
    //The ← button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(546,132,541,136,546,139);
    popMatrix();
    
    //The ↓ button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(543,139,540,133,547,133);
    popMatrix();
    popMatrix();
    
    //The snapshot button
    stroke(43, 43, 43);
    strokeWeight(1);
    fill(61, 61, 61);
    rect(80,263,13,13,1);
    stroke(31, 31, 31);
    ellipse(87,270,9,9);
    stroke(48, 48, 48);
    noFill();
    strokeWeight(2);
    arc(87,270,6,6,140,340);
    
    //The home button
    strokeWeight(2);
    stroke(120, 120, 120);
    fill(54, 54, 54);
    ellipse(530,270,14,14);
    noStroke();
    fill(8, 8, 8);
    rect(527.5,270,5,5);
    triangle(530,265,535,271,525,271);
    }
    
    if(exB > 145){exB-=4;}if(ex < 330){ex+=4;}if(move > -60){move-=2;}
};//On(click = 3)
var drawScene7 = function() {
    currentScene = 7;//Make sure this is scene 7
    
    //The draining battery
    if(battery>0){
    battery-=0.006;
    }
    var newbat = round(battery);
    if(newbat<10){
        probe = 435;
    }
    
    //The background
    background(255, 255, 255);
    
    //The shadow
    if(joycon && rb | gp | white | slime | pink | by){
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(-57,322,500,257,20);
        popMatrix();
    }else{
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(2,342,377,257);
        popMatrix();
    }if(joycon && rb){
        
    //The left trigger
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    
    //The left joycon shape
    noStroke();
    fill(191, 38, 38);
    rect(47,95,124,231,33);
    fill(255, 107, 107);
    rect(47,95,124,186,33);
    fill(255, 51, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(65, 153, 201);
    rect(452,95,124,231,33);
    fill(97, 200, 255);
    rect(452,95,124,139,33);
    fill(72, 177, 242);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(92, 24, 24);
    line(111,100,111,319);
    stroke(143, 57, 57);
    line(111,95,111,99);
    stroke(69, 19, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(31, 66, 84);
    line(510,100,510,319);
    stroke(58, 116, 145);
    line(510,95,510,99);
    stroke(19, 38, 48);
    line(510,320,510,325);
    }
    
    else if(joycon && gp){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(43, 189, 38);
    rect(47,95,124,231,33);
    fill(144, 255, 107);
    rect(47,95,124,186,33);
    fill(54, 255, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(188, 66, 199);
    rect(452,95,124,231,33);
    fill(255, 99, 237);
    rect(452,95,124,139,33);
    fill(240, 72, 232);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(33, 92, 25);
    line(111,100,111,319);
    stroke(57, 143, 57);
    line(111,95,111,99);
    stroke(20, 69, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(82, 30, 80);
    line(510,100,510,319);
    stroke(143, 57, 139);
    line(510,95,510,99);
    stroke(46, 18, 44);
    line(510,320,510,325);
    }
    
    else if(joycon && white){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(189, 189, 189);
    rect(47,95,124,231,33);
    fill(250, 250, 250);
    rect(47,95,124,186,33);
    fill(219, 219, 219);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(189, 189, 189);
    rect(452,95,124,231,33);
    fill(250, 250, 250);
    rect(452,95,124,139,33);
    fill(219, 219, 219);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(87, 87, 87);
    line(111,100,111,319);
    stroke(138, 138, 138);
    line(111,95,111,99);
    stroke(61, 61, 61);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(87, 87, 87);
    line(510,100,510,319);
    stroke(138, 138, 138);
    line(510,95,510,99);
    stroke(61, 61, 61);
    line(510,320,510,325);
    }
    
    else if(joycon && slime){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(12, 59, 0);
    rect(47,95,124,231,33);
    fill(0, 194, 13);
    rect(47,95,124,186,33);
    fill(0, 138, 7);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(12, 59, 0);
    rect(452,95,124,231,33);
    fill(0, 194, 13);
    rect(452,95,124,139,33);
    fill(0, 138, 7);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(0, 92, 2);
    line(111,100,111,319);
    stroke(9, 138, 0);
    line(111,95,111,99);
    stroke(5, 41, 0);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(0, 92, 2);
    line(510,100,510,319);
    stroke(9, 138, 0);
    line(510,95,510,99);
    stroke(5, 41, 0);
    line(510,320,510,325);
    
    //The slime details on left
    noFill();
    stroke(7, 209, 0);
    strokeWeight(3);
    ellipse(66,200,30,30);
    ellipse(87,184,40,40);
    ellipse(75,278,25,25);
    ellipse(75,109,10,10);
    strokeWeight(8);
    point(91,290);
    point(61,178);
    
    //The slime details on right
    strokeWeight(3);
    ellipse(554,182,30,30);
    ellipse(535,253,40,40);
    ellipse(555,298,25,25);
    ellipse(533,303,10,10);
    strokeWeight(11);
    point(564,124);
    strokeWeight(7);
    point(549,118);
    }
    
    else if(joycon && pink){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(153, 89, 134);
    rect(47,95,124,231,33);
    fill(255, 194, 237);
    rect(47,95,124,186,33);
    fill(255, 143, 221);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(153, 89, 134);
    rect(452,95,124,231,33);
    fill(255, 194, 237);
    rect(452,95,124,139,33);
    fill(255, 143, 221);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(166, 94, 145);
    line(111,100,111,319);
    stroke(219, 140, 198);
    line(111,95,111,99);
    stroke(125, 70, 109);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(166, 94, 145);
    line(510,100,510,319);
    stroke(219, 140, 198);
    line(510,95,510,99);
    stroke(125, 70, 109);
    line(510,320,510,325);
    }
    
    else if(joycon && by){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(36, 24, 122);
    rect(47,95,124,231,33);
    fill(90, 75, 207);
    rect(47,95,124,186,33);
    fill(53, 36, 168);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(207, 192, 31);
    rect(452,95,124,231,33);
    fill(255, 246, 127);
    rect(452,95,124,139,33);
    fill(250, 240, 55);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(39, 28, 122);
    line(111,100,111,319);
    stroke(75, 61, 179);
    line(111,95,111,99);
    stroke(28, 24, 79);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(189, 178, 27);
    line(510,100,510,319);
    stroke(230, 215, 53);
    line(510,95,510,99);
    stroke(143, 132, 8);
    line(510,320,510,325);
    }
    
    //The main shape
    noStroke();
    fill(31, 31, 31);
    rect(113,95,396,231);
    fill(71, 71, 71);
    rect(113,95,396,7);
    fill(0, 0, 0);
    rect(113,318,396,7);
    
    //The power button
    fill(0, 0, 0);
    rect(130,94,12,1,136);
    
    //The volume button
    fill(0, 0, 0);
    rect(151,93,14,2,136);
    rect(175,93,14,2,136);
    rect(163,94,14,1,136);
    
    //The screen rim
    strokeWeight(1);
    stroke(89, 89, 89);
    fill(33, 33, 33);
    rect(126,109,369,203,13);
    
    //The screen
    noStroke();
    fill(59, 59, 61);
    rect(148,123,328,176);
    
    //The screen reflection
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(62, 65, 66);
    arc(180,212,1,193,-66,64);
    strokeWeight(3);
    arc(202,212,1,193,-66,64);
    strokeWeight(2);
    arc(264,212,1,193,-66,64);
    
    //The screen reflection
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(62, 63, 66);
    arc(180,212,1,193,-66,64);
    strokeWeight(3);
    arc(202,212,1,193,-66,64);
    strokeWeight(2);
    arc(264,212,1,193,-66,64);
    
    //The battery life / WiFI / time
    pushMatrix();
    translate(55,9);
    scale(0.9);
    noFill();
    strokeWeight(1);
    stroke(255, 255, 255);
    rect(450,133,12,8);
    rect(462,135,1,4);
    if(battery > 35){
    stroke(194, 158, 0);
    fill(194, 158, 0);
    rect(452,135,3,5);
    }else{
    stroke(196, 36, 0);
    rect(452,135,1,5);
    }
    fill(255, 255, 255);
    textSize(10);
    text(newbat,probe,141);
    textSize(7);
    text("%",441,141);
    stroke(255, 255, 255);
    arc(419,142,6,6,217,322);
    noFill();
    strokeWeight(1);
    arc(419,140,10,6,224,318);
    stroke(128, 128, 128);
    arc(419,137,12,6,211,330);
    popMatrix();
    
    //The software text
    fill(255, 255, 255);
    textSize(15);
    text("No downloaded software",235,212);
    textSize(7.5);
    text("Visit the e-shop or insert a game card to continue",235,223);
    
    //The profile icon
    noFill();
    strokeWeight(2);
    stroke(63, y, 215);
    ellipse(180,135,17,17);
    noStroke();
    fill(255, 204, 204);
    ellipse(180,135,13,13);
    image(getImage("avatars/piceratops-ultimate"),174,129,12,12);
    fill(63, y, 215);
    textSize(7);
    text("FB's Page",163,152);
    
    //The bottom section
    strokeWeight(1);
    stroke(255, 255, 255);
    line(158,282,464,282);
    noStroke();
    fill(255, 255, 255);
    rect(164,285,18,11,3);
    fill(59, 59, 61);
    rect(168,286,10,9);
    ellipse(166,289,2,2);
    ellipse(179.8,292,2,2);
    ellipse(179.8,288,1,1);
    ellipse(166,293,1,1);
    pushMatrix();
    translate(10,0);
    fill(255, 255, 255);
    ellipse(431,291,10,10);
    textFont(createFont("sans-serif"),7);
    fill(66, 66, 66);
    text("A",428.5,293);
    text("A",428.5,294);
    fill(255, 255, 255);
    text("Ok",439,294);
    popMatrix();
    
    //The bottom icons (e-Shop, album, etc.)
    noStroke();
    for(var i = 234; i < 413; i+=28){
        fill(92, 92, 92);
        ellipse(i,267,20,20);
    }
    
    //The Online
    fill(255, 0, 0);
    ellipse(234,267,20,20);
    pushMatrix();
    scale(0.1);
    translate(2030,2461);
    noFill();
    stroke(232, 232, 232);
    strokeWeight(12);
    rect(259,139,74,86,20);
    fill(232, 232, 232);
    rect(295,140,48,85,20);
    noStroke();
    fill(255, 0, 0);
    rect(291,127,22,110);
    strokeCap(SQUARE);
    stroke(232, 232, 232);
    line(293,136,293,227);
    strokeWeight(20);
    point(276,166);
    stroke(255, 0, 0);
    point(328,189);
    fill(232, 232, 232);
    textFont(createFont("lucida console"),26);
    text("ONLINE",256,267);
    popMatrix();
    textFont(createFont("sans-serif"),26);
    
    //The News
    noFill();
    stroke(247, 96, 54);
    strokeWeight(2);
    rect(258,262,9,8);
    strokeWeight(1);
    rect(258,266,9,1);
    strokeWeight(2);
    triangle(261,269,263,269,262,272);
    
    //The e-Shop
    stroke(255, 157, 0);
    rect(286,264,9,8);
    arc(290.5,265,5,10,-174,-6);
    
    //The Album
    strokeWeight(2);
    stroke(0, 136, 255);
    rect(313,263,9,8);
    strokeWeight(1);
    arc(317,270,5,10,-174,-6);
    
    //The Controller
    pushMatrix();
    scale(0.05);
    translate(6733,5146);
    pushMatrix();
    rotate(39);
    translate(94,-176);
    stroke(255, 255, 255);
    strokeWeight(20);
    rect(106,60,149,294,229);
    line(138,64,138,348);
    noStroke();
    fill(92, 92, 92);
    rect(85,55,47,305);
    fill(255, 255, 255);
    ellipse(195,115,20,20);
    ellipse(195,155,20,20);
    ellipse(215,135,20,20);
    ellipse(175,135,20,20);
    ellipse(196,265,50,50);
    popMatrix();
    popMatrix();
    
    //The Settings
    pushMatrix();
    translate(366,259);
    scale(0.04);
    stroke(255, 255, 255);
    fill(92, 92, 92);
    strokeWeight(29);
    line(200,50,200,350);
    line(50,200,350,200);
    line(90,90,310,310);
    line(310,90,90,310);
    ellipse(200,200,200,200);
    popMatrix();
    
    //The Power
    pushMatrix();
    translate(392,256);
    scale(0.05);
    strokeWeight(32);
    noFill();
    stroke(255, 255, 255);
    arc(200,228,200,200,-59,239);
    line(200,198,200,110);
    popMatrix();
    
    if(joycon && rb | gp | white | slime | pink | by){
    
    //The minus button
    strokeCap(SQUARE);
    strokeWeight(3);
    stroke(0, 0, 0);
    line(92,111,100,111);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(92,111,100,111);
    
    //The plus button
    strokeWeight(3);
    stroke(0, 0, 0);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    
    //The X button
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    textSize(8);
    text("X",541.5,139);
    
    //The A button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("A",541.5,139);
    popMatrix();
    
    //The Y button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("Y",541.5,139);
    popMatrix();
    
    //The B button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("B",541.5,139);
    popMatrix();
    
    //The right joystick
    fill(17, 31, 41);
    ellipse(543,221,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(26, 26, 26);
    arc(546,222,26,26,352,485);
    
    //The left joystick
    pushMatrix();
    translate(-469,-72);
    fill(17, 31, 41);
    ellipse(549,224,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(15, 15, 15);
    arc(546,222,26,26,352,485);
    popMatrix();
    
    //The ↑ button
    pushMatrix();
    translate(-464,74);
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(544,132,540,138,547,138);
    
    
    //The → button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(547,136,541,133,541,139);
    popMatrix();
    
    //The ← button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(546,132,541,136,546,139);
    popMatrix();
    
    //The ↓ button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(543,139,540,133,547,133);
    popMatrix();
    popMatrix();
    
    //The snapshot button
    stroke(43, 43, 43);
    strokeWeight(1);
    fill(61, 61, 61);
    rect(80,263,13,13,1);
    stroke(31, 31, 31);
    ellipse(87,270,9,9);
    stroke(48, 48, 48);
    noFill();
    strokeWeight(2);
    arc(87,270,6,6,140,340);
    
    //The home button
    strokeWeight(2);
    stroke(120, 120, 120);
    fill(54, 54, 54);
    ellipse(530,270,14,14);
    noStroke();
    fill(8, 8, 8);
    rect(527.5,270,5,5);
    triangle(530,265,535,271,525,271);
    }
    
    //Animate the profile icon
    if (y > 355) {
        p = -3;
    }if (y < 140) {
        p = 3;
    }y = y + p;
    
};//On(home)
var drawScene8 = function() {
    currentScene = 8;//Make sure this is scene 8
    
    //The background
    background(255, 255, 255);
    
    //The shadow
    if(joycon && rb | gp | white | slime | pink | by | pink | by){
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(-57,322,500,257,20);
        popMatrix();
    }
    else{
        pushMatrix();
        noStroke();
        rotate(-19);
        fill(171, 171, 171);
        rect(2,342,377,257);
        popMatrix();
    }
    
    if(joycon && rb){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(191, 38, 38);
    rect(47,95,124,231,33);
    fill(255, 107, 107);
    rect(47,95,124,186,33);
    fill(255, 51, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(65, 153, 201);
    rect(452,95,124,231,33);
    fill(97, 200, 255);
    rect(452,95,124,139,33);
    fill(72, 177, 242);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(92, 24, 24);
    line(111,100,111,319);
    stroke(143, 57, 57);
    line(111,95,111,99);
    stroke(69, 19, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(31, 66, 84);
    line(510,100,510,319);
    stroke(58, 116, 145);
    line(510,95,510,99);
    stroke(19, 38, 48);
    line(510,320,510,325);
    }
    
    else if(joycon && gp){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(43, 189, 38);
    rect(47,95,124,231,33);
    fill(144, 255, 107);
    rect(47,95,124,186,33);
    fill(54, 255, 51);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(188, 66, 199);
    rect(452,95,124,231,33);
    fill(255, 99, 237);
    rect(452,95,124,139,33);
    fill(240, 72, 232);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(33, 92, 25);
    line(111,100,111,319);
    stroke(57, 143, 57);
    line(111,95,111,99);
    stroke(20, 69, 19);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(82, 30, 80);
    line(510,100,510,319);
    stroke(143, 57, 139);
    line(510,95,510,99);
    stroke(46, 18, 44);
    line(510,320,510,325);
    }
    
    else if(joycon && white){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(189, 189, 189);
    rect(47,95,124,231,33);
    fill(250, 250, 250);
    rect(47,95,124,186,33);
    fill(219, 219, 219);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(189, 189, 189);
    rect(452,95,124,231,33);
    fill(250, 250, 250);
    rect(452,95,124,139,33);
    fill(219, 219, 219);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(87, 87, 87);
    line(111,100,111,319);
    stroke(138, 138, 138);
    line(111,95,111,99);
    stroke(61, 61, 61);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(87, 87, 87);
    line(510,100,510,319);
    stroke(138, 138, 138);
    line(510,95,510,99);
    stroke(61, 61, 61);
    line(510,320,510,325);
    }
    else if(joycon && slime){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(12, 59, 0);
    rect(47,95,124,231,33);
    fill(0, 194, 13);
    rect(47,95,124,186,33);
    fill(0, 138, 7);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(12, 59, 0);
    rect(452,95,124,231,33);
    fill(0, 194, 13);
    rect(452,95,124,139,33);
    fill(0, 138, 7);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(0, 92, 2);
    line(111,100,111,319);
    stroke(9, 138, 0);
    line(111,95,111,99);
    stroke(5, 41, 0);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(0, 92, 2);
    line(510,100,510,319);
    stroke(9, 138, 0);
    line(510,95,510,99);
    stroke(5, 41, 0);
    line(510,320,510,325);
    
    //The slime details on left
    noFill();
    stroke(7, 209, 0);
    strokeWeight(3);
    ellipse(66,200,30,30);
    ellipse(87,184,40,40);
    ellipse(75,278,25,25);
    ellipse(75,109,10,10);
    strokeWeight(8);
    point(91,290);
    point(61,178);
    
    //The slime details on right
    strokeWeight(3);
    ellipse(554,182,30,30);
    ellipse(535,253,40,40);
    ellipse(555,298,25,25);
    ellipse(533,303,10,10);
    strokeWeight(11);
    point(564,124);
    strokeWeight(7);
    point(549,118);
    }else if(joycon && pink){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(153, 89, 134);
    rect(47,95,124,231,33);
    fill(255, 194, 237);
    rect(47,95,124,186,33);
    fill(255, 143, 221);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(153, 89, 134);
    rect(452,95,124,231,33);
    fill(255, 194, 237);
    rect(452,95,124,139,33);
    fill(255, 143, 221);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(166, 94, 145);
    line(111,100,111,319);
    stroke(219, 140, 198);
    line(111,95,111,99);
    stroke(125, 70, 109);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(166, 94, 145);
    line(510,100,510,319);
    stroke(219, 140, 198);
    line(510,95,510,99);
    stroke(125, 70, 109);
    line(510,320,510,325);
    }else if(joycon && by){
        
    //The left trigger
    pushMatrix();
    strokeWeight(3);
    noFill();
    stroke(0, 0, 0);
    arc(82,109,60,31,-171,-67);
    stroke(97, 97, 97);
    arc(84,109,60,31,-109,-67);
    
    //The right trigger
    stroke(0, 0, 0);
    arc(540,109,60,31,-119,42);
    stroke(97, 97, 97);
    arc(538,109,60,31,-119,-62);
    popMatrix();
    
    //The left joycon shape
    noStroke();
    fill(36, 24, 122);
    rect(47,95,124,231,33);
    fill(90, 75, 207);
    rect(47,95,124,186,33);
    fill(53, 36, 168);
    rect(47,100,124,220,33);
    
    //The right joycon shape
    fill(207, 192, 31);
    rect(452,95,124,231,33);
    fill(255, 246, 127);
    rect(452,95,124,139,33);
    fill(250, 240, 55);
    rect(452,100,124,220,33);
    
    //The left joycon divider
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(39, 28, 122);
    line(111,100,111,319);
    stroke(75, 61, 179);
    line(111,95,111,99);
    stroke(28, 24, 79);
    line(111,320,111,325);
    
    //The right joycon divider
    stroke(189, 178, 27);
    line(510,100,510,319);
    stroke(230, 215, 53);
    line(510,95,510,99);
    stroke(143, 132, 8);
    line(510,320,510,325);
    }
    
    //The main shape
    noStroke();
    fill(31, 31, 31);
    rect(113,95,396,231);
    fill(71, 71, 71);
    rect(113,95,396,7);
    fill(0, 0, 0);
    rect(113,318,396,7);
    
    //The power button
    fill(0, 0, 0);
    rect(130,94,12,1,136);
    
    //The volume button
    fill(0, 0, 0);
    rect(151,93,14,2,136);
    rect(175,93,14,2,136);
    rect(163,94,14,1,136);
    
    //The screen rim
    strokeWeight(1);
    stroke(89, 89, 89);
    fill(33, 33, 33);
    rect(126,109,369,203,13);
    
    //The screen
    noStroke();
    fill(53, 55, 59);
    rect(148,123,328,176);
    
    //The screen reflection
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(62, 65, 66);
    arc(180,212,1,193,-66,64);
    strokeWeight(3);
    arc(202,212,1,193,-66,64);
    strokeWeight(2);
    arc(264,212,1,193,-66,64);
    
    //The battery icon
    noFill();
    stroke(209, 209, 209);
    strokeWeight(8);
    rect(243,173,126,78);
    rect(369,184,8,56);
    stroke(133, 24, 0);
    rect(254,184,-1,56);
    
    if(joycon && rb | gp | white | slime | pink | by){
    
    //The minus button
    strokeCap(SQUARE);
    strokeWeight(3);
    stroke(0, 0, 0);
    line(92,111,100,111);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(92,111,100,111);
    
    //The plus button
    strokeWeight(3);
    stroke(0, 0, 0);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    strokeWeight(2);
    stroke(59, 59, 59);
    line(521,111,531,111);
    line(525.5,107,525.5,116);
    
    //The X button
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    textSize(8);
    text("X",541.5,139);
    
    //The A button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("A",541.5,139);
    popMatrix();
    
    //The Y button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("Y",541.5,139);
    popMatrix();
    
    //The B button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(230, 230, 230);
    text("B",541.5,139);
    popMatrix();
    
    //The right joystick
    fill(17, 31, 41);
    ellipse(543,221,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(26, 26, 26);
    arc(546,222,26,26,352,485);
    
    //The left joystick
    pushMatrix();
    translate(-469,-72);
    fill(17, 31, 41);
    ellipse(549,224,33,33);
    fill(43, 43, 43);
    ellipse(546,223,30,30);
    stroke(33, 33, 33);
    fill(43, 43, 43);
    ellipse(546,223,20,20);
    noFill();
    strokeWeight(3);
    stroke(66, 66, 66);
    arc(547,224,27,27,162,330);
    stroke(15, 15, 15);
    arc(546,222,26,26,352,485);
    popMatrix();
    
    //The ↑ button
    pushMatrix();
    translate(-464,74);
    noStroke();
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(544,132,540,138,547,138);
    
    
    //The → button
    pushMatrix();
    translate(15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(547,136,541,133,541,139);
    popMatrix();
    
    //The ← button
    pushMatrix();
    translate(-15,15);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(546,132,541,136,546,139);
    popMatrix();
    
    //The ↓ button
    pushMatrix();
    translate(0,30);
    fill(115, 115, 115);
    ellipse(543,135,14,14);
    fill(41, 41, 41);
    ellipse(544,136,13,13);
    fill(0, 0, 0);
    triangle(543,139,540,133,547,133);
    popMatrix();
    popMatrix();
    
    //The snapshot button
    stroke(43, 43, 43);
    strokeWeight(1);
    fill(61, 61, 61);
    rect(80,263,13,13,1);
    stroke(31, 31, 31);
    ellipse(87,270,9,9);
    stroke(48, 48, 48);
    noFill();
    strokeWeight(2);
    arc(87,270,6,6,140,340);
    
    //The home button
    strokeWeight(2);
    stroke(120, 120, 120);
    fill(54, 54, 54);
    ellipse(530,270,14,14);
    noStroke();
    fill(8, 8, 8);
    rect(527.5,270,5,5);
    triangle(530,265,535,271,525,271);
    }
    
};//Off(dead)
mouseClicked = function() {
    if (currentScene === 0 && mouseX > 120 && mouseX < 150 && mouseY > 80 && mouseY < 100) {
        drawScene1();
    }else if (currentScene === 1 && mouseX > 120 && mouseX < 150 && mouseY > 80 && mouseY < 100) {
        drawScene2();
    }else if (currentScene === 2) {
        drawScene3();
    }else if (currentScene === 3) {
        drawScene4();
    }else if (currentScene === 4) {
        drawScene5();
    }else if (currentScene === 5) {
        drawScene6();
    }else if (currentScene === 6) {
        drawScene7();
    }else if (currentScene === 7 && mouseX > 120 && mouseX < 150 && mouseY > 80 && mouseY < 100) {
        drawScene1();
    }
};//On/off
draw= function() {if(currentScene === 0){
        drawScene0();
    }if(currentScene === 1){
        drawScene1();
    }if(currentScene === 2){
        drawScene2();
    }if(currentScene === 3){
    drawScene3();
    
    //Clock position
    pushMatrix();
    translate(369,133);
    
    //Get the time
    var first = hour();
    var sec = clock(minute());
    
    //Whether it's AM or PM
    var define = first < 12 ? "AM" : "PM";
    
    //Formatting the clock
    var pos = (first.toString().length - 2) * -26;
    
    //More formatting
    first %= 12;
    first = first === 0 ? 12 : first;
    
    //The clock numbers
    fill(255, 255, 255);
    textFont(createFont("sans-serif"),8);
    text(first + ":" + sec, 30, 0);
    
    //The am/pm
    textSize(6);
    text(define, 47,0);
    popMatrix();
        
    }if(currentScene === 7){
    drawScene7();
    
    //Clock position
    pushMatrix();
    translate(359,136);
    
    //Get the time
    var first = hour();
    var sec = clock(minute());
    
    //Whether it's AM or PM
    var define = first < 12 ? "AM" : "PM";
    
    //Formatting the clock
    var pos = (first.toString().length - 2) * -26;
    
    //More formatting
    first %= 12;
    first = first === 0 ? 12 : first;
    
    //The clock numbers
    fill(255, 255, 255);
    textFont(createFont("sans-serif"),10);
    text(first + ":" + sec, 30, 0);
    
    //The am/pm
    textSize(7);
    text(define, 53,0);
    popMatrix();
        
    }if(currentScene === 4){
        
        drawScene4();
        
    }if(currentScene === 5){
        
        drawScene5();
        
    }if(currentScene === 6){
        
        drawScene6();
        
    }if(battery < 0.002){
        
        drawScene8();
        
    }
    
    
};//Animate the Switch
keyPressed = function() {

   if(keyCode===CONTROL){
   joycon = false;
   }if(keyCode===ALT){
   gp = true;
   joycon = true;
   rb = false;
   white = false;
   slime = false;
   pink = false;
   by = false;
   }if(keyCode===SHIFT){
   gp = false;
   joycon = true;
   rb = true;
   white = false;
   slime = false;
   pink = false;
   by = false;
   }if(keyCode===UP){
   gp = false;
   joycon = true;
   rb = false;
   white = true;
   slime = false;
   pink = false;
   by = false;
   }if(keyCode===LEFT){
   gp = false;
   joycon = true;
   rb = false;
   white = false;
   slime = true;
   pink = false;
   by = false;
   }if(keyCode===DOWN){
   gp = false;
   joycon = true;
   rb = false;
   white = false;
   slime = false;
   pink = true;
   by = false;
   }if(keyCode===RIGHT){
   gp = false;
   joycon = true;
   rb = false;
   white = false;
   slime = false;
   pink = false;
   by = true;
   }if (key.toString() === 'e') {
        notStatic = true;
   }else if (key.toString() === 'r') {
        notStatic = false;
   }else if (key.toString() === 't') {
        notStatic = false;
        colorA = 255;
        colorB = 59;
        colorC = 59;
   }if (key.toString() === 'b' && currentScene === 4 || currentScene === 5 || currentScene === 6) {
        drawScene3();
   }
   
   
};//Joycon switching
keyTyped = function() {
if (!thumbnail && key.toString() === "p") {noLoop();thumbnail = get();pushMatrix();resetMatrix();translate(thumbnail.width/2, thumbnail.height/2); scale((thumbnail.height > thumbnail.width) ? (thumbnail.width / thumbnail.height) : 1,(thumbnail.width > thumbnail.height) ? (thumbnail.height / thumbnail.width) : 1);pushStyle();imageMode(CENTER);image(thumbnail, 0, 0);noStroke();fill(255, 255, 255);rect(-300,-300,400,110);rect(-300,200,800,110);}else {resetMatrix();translate(thumbnail.width/2, thumbnail.height/2); image(thumbnail, 0, 0);popStyle();popMatrix();thumbnail = null;loop();}};
drawScene0();//Make sure you see the arrow first

//Ah, a beautiful 6000 lines.
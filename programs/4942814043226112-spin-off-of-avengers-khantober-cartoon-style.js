/** Generated using Art Maker by Timothy Smit5555h:

 * https://www.khanacademy.org/cs/art-maker/1643518190

 */

// Speed of drawing
frameRate(20);
var speed = 25;
//frameRZ2);
// The data for the drawing
strokeWeight(8);
var drawing =[0, 0, 30, 0,60, -70, 30, 0,60, -70, 100, -70,100, -45, 100, -70,100, -45, 130, -80,100, -110, 130, -80,100, -110, 100, -90,70, -90, 100, -90,70, -90, 100, -150,100, -115, 100, -150,0, 0, 100, -200,100, -200, 130, -200,130, -90, 130, -200,
130, -40, 130, -70,130, -40, 110, -40];
// Generated using Art Maker by Timothy Smith

// https://www.khanacademy.org/cs/art-maker/1643518190

// This is the code that reads the data.

var strknum = 0;

var strknum = 0;

var strkpos = 0;
background(255, 252, 247);

strokeWeight(5);

//noFill();
stroke(13, 0, 13);

var draw = function() {
//   println("draw"+drawing.length);
pushMatrix();
 translate(96,268);       

        if(strkpos < drawing.length-4) {
//println("strknum"+strknum);
         line(drawing[0+strkpos],drawing[1+strkpos],drawing[2+strkpos],drawing[3+strkpos]);
            strkpos+=4;
            strknum++;


        }
        popMatrix();
//println(strkpos);
        

};

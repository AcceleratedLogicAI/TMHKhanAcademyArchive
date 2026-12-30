/**
 * Started 5/10/2021
 * Finished 5/11/2021
Thanks to Timothy Kostenko Productions for most of the graphics
Here's his account:
https://www.khanacademy.org/profile/kaid_89762729095028357607883/
Sub?
https://www.khanacademy.org/computer-programming/the-multiverse-heros-subpage/5155294108663808
Votes Log
Just released and 2 votes!
Now 3!
1 spin-off by a child account
5 votes and bottom of the second row of the Hotlist
17 votes and on the first page of the hot list 
5/12/2021
44 votes! 1:12
Going down the Hotlist Highest place: 19
Why is this so overvoted?!
6/16/2021
69 votes, also 616 is the marvel comic universe
11/26/2021
77 votes? How did this happen?
12/15/21
80 Votes!!!
10/21/22
83 votes
11/15/22
84 COME ON!
4/6/23
88 votes, now this is just crazy
8/17/23
91 votes, how is this STILL going up?
7/3/24
95 votes, if I reposted this on the HL right now, It would literally be twice as high as the top.
7/10/24
I released My Life Story, and the votes have gone up to 98 on this. ALmost to 100!
7/12/24
99 votes.
7/21/24
101 VOTES
9/26/24
106 votes, man this is crazy.
10/6/25
89 votes?? What happened??
**/

// The Code
{
// The Variable
var cx = 0;
// The Boxes
fill(102, 102, 102);
strokeWeight(10);
rect(20, 20, 243, 250, 20);
rect(326, 20, 243, 250, 20);
rect(20, 330, 243, 250, 20);
rect(326, 330, 243, 250, 20);
// The Function
var gus = function(r, g, b, x, y){
// The Body
noStroke();
fill(r, g, b);
rect(x + 116, y + 311, 38, 57, 20);
// The Feet
rect(x + 120, y + 359, 15, 30, 20);
rect(x + 137, y + 359, 15, 30, 20);
// The glass thing
fill(0, 255, 255);
rect(x + 127, y + 324, 20, 10);
};
/** The Among us people **/
// First Frame
gus(0, 0, 0, -27, -121);
gus(255, 255, 255, 92, -119);
// The Text
text("Our tasks are close together...", 82, 157);
strokeWeight(10);
stroke(255, 0, 0);
line(147, 166, 117, 186);
// Second Frame
gus(-1, 0, 20, 228, -121);
gus(255, 255, 255, 277, -119);
// The Text
text("Well, I'm not an impostor", 339, 144);
strokeWeight(10);
stroke(255, 0, 0);
line(410, 190, 383, 151);
// Third Frame
gus(0, 0, 0, -23, 189);
gus(255, 255, 255, 82, 189);
// The Text
text("Psych", 220, 428);
strokeWeight(10);
stroke(255, 0, 0);
line(216, 496, 227, 447);
// Fourth Frame
// The Text
text("I hope no one saw that", 436, 474);
// The Dead Body
pushMatrix();
translate(231, 275);
noStroke();
fill(0, 0, 0);
rect(191, 252, 27, 28, 21);
rect(194, 277, 9, 15, 10);
rect(208, 277, 9, 15, 10);
fill(255, 255, 255);
rect(200, 241, 9, 12, 10);
ellipse( 201, 242, 6, 6);
ellipse(209, 242, 6, 6);
popMatrix();
// The Title Text
textSize(40);
text("Task Trouble", 175, 316);
fill(0, 0, 0);
// The Impostor
gus(255, 255, 255, cx + 376, 189);
}

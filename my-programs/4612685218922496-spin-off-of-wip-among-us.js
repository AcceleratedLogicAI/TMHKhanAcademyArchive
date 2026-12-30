/** Bad graphics lol
    change error to false
 Working on map click freeplay to walk around the map
 (FINISHED RIGHT SIDE)
 CAN SOMEONE DO COLLISIONS FOR ME?
 NOTE: You cannot play yet
    ⠀        ⣠⣴⣶⣿⣿⣷⣶⣄⣀⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⣰⣾⣿⣿⡿⢿⣿⣿⣿⣿⣿⣿⣿⣷⣦⡀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⢀⣾⣿⣿⡟⠁⣰⣿⣿⣿⡿⠿⠻⠿⣿⣿⣿⣿⣧⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⣾⣿⣿⠏⠀⣴⣿⣿⣿⠉⠀⠀⠀⠀⠀⠈⢻⣿⣿⣇⠀⠀⠀
⠀⠀⠀⠀⢀⣠⣼⣿⣿⡏⠀⢠⣿⣿⣿⠇⠀⠀⠀⠀⠀⠀⠀⠈⣿⣿⣿⡀⠀⠀
⠀⠀⠀⣰⣿⣿⣿⣿⣿⡇⠀⢸⣿⣿⣿⡀⠀⠀⠀⠀⠀⠀⠀⠀⣿⣿⣿⡇⠀⠀
⠀⠀⢰⣿⣿⡿⣿⣿⣿⡇⠀⠘⣿⣿⣿⣧⠀⠀⠀⠀⠀⠀⢀⣸⣿⣿⣿⠁⠀⠀
⠀⠀⣿⣿⣿⠁⣿⣿⣿⡇⠀⠀⠻⣿⣿⣿⣷⣶⣶⣶⣶⣶⣿⣿⣿⣿⠃⠀⠀⠀
⠀⢰⣿⣿⡇⠀⣿⣿⣿⠀⠀⠀⠀⠈⠻⣿⣿⣿⣿⣿⣿⣿⣿⣿⠟⠁⠀⠀⠀⠀
⠀⢸⣿⣿⡇⠀⣿⣿⣿⠀⠀⠀⠀⠀⠀⠀⠉⠛⠛⠛⠉⢉⣿⣿⠀⠀⠀⠀⠀⠀
⠀⢸⣿⣿⣇⠀⣿⣿⣿⠀⠀⠀⠀⠀⢀⣤⣤⣤⡀⠀⠀⢸⣿⣿⣿⣷⣦⠀⠀⠀
⠀⠀⢻⣿⣿⣶⣿⣿⣿⠀⠀⠀⠀⠀⠈⠻⣿⣿⣿⣦⡀⠀⠉⠉⠻⣿⣿⡇⠀⠀
⠀⠀⠀⠛⠿⣿⣿⣿⣿⣷⣤⡀⠀⠀⠀⠀⠈⠹⣿⣿⣇⣀⠀⣠⣾⣿⣿⡇⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠹⣿⣿⣿⣿⣦⣤⣤⣤⣤⣾⣿⣿⣿⣿⣿⣿⣿⣿⡟⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⠻⢿⣿⣿⣿⣿⣿⣿⠿⠋⠉⠛⠋⠉⠉⠁⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠉⠉⠉⠁⠀⠀⠀⠀⠀⠀


**/
//<----- Click me{
/*get rickrolled lol lol lol lol lol
We're no strangers to love
You know the rules and so do I
A full commitment's what I'm thinking of
You wouldn't get this from any other guy
I just wanna tell you how I'm feeling
Gotta make you understand
Never gonna give you up
Never gonna let you down
Never gonna run around and desert you
Never gonna make you cry
Never gonna say goodbye
Never gonna tell a lie and hurt you
We've known each other for so long
Your heart's been aching but you're too shy to say it
Inside we both know what's been going on
We know the game and we're gonna play it
And if you ask me how I'm feeling
Don't tell me you're too blind to see
Never gonna give you up
Never gonna let you down
Never gonna run around and desert you
Never gonna make you cry
Never gonna say goodbye
Never gonna tell a lie and hurt you
Never gonna give you up
Never gonna let you down
Never gonna run around and desert you
Never gonna make you cry
Never gonna say goodbye
Never gonna tell a lie and hurt you
Never gonna give, never gonna give
(Give you up)
We've known each other for so long
Your heart's been aching but you're too shy to say it
Inside we both know what's been going on
We know the game and we're gonna play it
I just wanna tell you how I'm feeling
Gotta make you understand
Never gonna give you up
Never gonna let you down
Never gonna run around and desert you
Never gonna make you cry
Never gonna say goodbye
Never gonna tell a lie and hurt you
Never gonna give you up
Never gonna let you down
Never gonna run around and desert you
Never gonna make you cry
Never gonna say goodbye
Never gonna tell a lie and hurt you
Never gonna give you up
Never gonna let you down
Never gonna run around and desert you
Never gonna make you cry
Never gonna say goodbye
*/
//}
//variables{
var keys = [];
var timer = 0;
var scene = "home";
var role;
var sx = 0;
var sy = -150;
var killCooldown = 15*60;
var canKill = false;
var canCallMeeting = false;
var players = 10;
var tasksHave = [];
var tasks = ["downloading","trash","wires","asteroids","gas","medbay scan"];
var pos = "right";
var moving = false;
var randomizer ;
var b = "use";
var inVent = false;
var canVent = false;
var onCams = false;
//Spawn Points (need help with this)
var spawnPointX = ["0","120","160","140","15","-105","-155","-100"];
var spawnPointY = ["-145","-120","10","145","185","135","20","-100"];
var error = false; //Oh noes!
//}
//functions{
//Game functions{
var AmongUsGuy = function(x,y,p){
fill(255, 0, 0);
rect(x,y,38,50, 20);
rect(x,y+30,15,40, 20);
rect(x+23,y+30,15,40, 20);
bezier(211, 20, 20, 20, 20, 20, 20, 20);
if(p==="right"){
fill(0, 115, 255);
rect(x+20,y+10,20,13);
}
if(p==="left"){
fill(0,115,255);
rect(x-3,y+10,22,13);
}
};
var detect = function(){};//wall detection
var EmergencyMeeting = function(){
fill(255,0,0);
rect(0,145,1000,110);
fill(214, 214, 214);
rect(0,150,1000,100);
fill(255, 200, 0);
rect(205,220,30,10);
fill(255, 0, 0);
strokeWeight(2);
stroke(0, 0, 0);
ellipse(220,220,20,10);
fill(0, 0, 0);
noStroke();
textSize(20);
text("EMERGENCY MEETING",100,170);
fill(255, 0, 0);
rect(140,190,50,60);
fill(0, 140, 255);
rect(165,200,30,13);
fill(3, 0, 153);
rect(197,225,50,25);
fill(255, 0, 0);
rect(205,200,25,15);
};
var use = function(c){
noStroke();
if(c==="use"){
fill(255, 0, 0);
triangle(315,330,375,330,345,385);
fill(156, 156, 156);
triangle(320,330,370,330,345,380);
fill(0, 0, 0);
textSize(15);
text("USE",330,350);
}
else{
if(c==="vent"){
fill(148);
rect(330,320,50,30);
fill(0);
rect(330,350,50,30);
fill(255, 0, 0);
rect(340,340,30,25);
fill(0, 75, 255);
rect(338,345,15,10);
fill(0);
textSize(15);
text("VENT",335,395);
}
else{
if(c==="sabotage"){

}
}
}
};
var sabotage = function(s){
if(s==="lights"&&role==="crew"){
stroke(0, 0, 0);
strokeWeight(225);
noFill();
ellipse(200,200,400,400);
}
};
//}
//Maps{
var TheSkeld = function(x,y){
//Just making the basic layout then adding more details
noStroke();
//Cafeteria{
fill(204, 171, 129);
rect(x-200,y-200,800,800);
//Emergency Meeting Table
fill(0, 32, 158);
rect(x+115,y+115,150,150);
rect(x+70,y+128,40,125);
rect(x+270,y+128,40,125);
rect(x+125,y+270,125,40);
rect(x+125,y+70,125,40);
fill(255, 200, 0);
rect(x+170,y+170,40,40);
fill(255, 0, 0);
ellipse(x+190,y+190,25,25);
//}
//Admin{
fill(161, 0, 0);
rect(x+350,y+750,380,300);
fill(148, 148, 148);
rect(x+420,y+820,250,150);
fill(0,255,0);
rect(x+470,y+835,175,120);
//}
//Storage{
fill(107, 107, 107);
rect(x-75,y+1100,500,500);
//Storage Boxes
fill(168, 0, 0);
stroke(0, 0, 0);
rect(x+170,y+1300,75,75);
rect(x+100,y+1300,75,75);
rect(x+135,y+1350,75,75);
//}
//Comms{
fill(64, 143, 123);
rect(x+500,y+1397,450,300);
//}
//Sheilds{
strokeWeight(1);
fill(199, 172, 99);
rect(x+1048,y+1050,400,500);
stroke(199, 0, 0);
strokeWeight(10);
line(x+1055,y+1400,x+1200,y+1450);
//}
//Navigation{
fill(90,90,90);
noStroke();
rect(x+1550,y+375,350,400);
//}
//O2{
fill(14, 138, 0);
rect(x+790,y+250,400,300);
//}
//Weapons{
fill(194, 144, 58);
rect(x+1200,y-250,400,400);
//}
//Halls{
noStroke();
fill(117, 117, 117);
rect(x+100,y+600,150,500);
rect(x+200,y+750,150,100);
rect(x+425,y+1200,500,150);
rect(x+650,y+1250,150,150);
rect(x+900,y+1200,150,150);
rect(x+1175,y+650,150,400);
rect(x+1175,y+600,300,150);
rect(x+1325,y+450,150,300);
rect(x+1400,y+500,150,150);
rect(x+1185,y+300,290,150);
rect(x+1325,y+150,150,250);
rect(x+600,y-100,600,150);
//}
};
var MiraHQ = function(x,y){};
var Polus = function(x,y){};
var Airship = function(x,y){};
//}
//Menu Functions{
var spaceBackground = function(){
noStroke();
var c1 = color(0, 0, 0);
var c2 = color(45, 57, 112);
noStroke();
rect(81, 0, 200, 400);
var topPadShape = get();
for(var i = 0; i < 306; i++) {
noStroke();
fill(lerpColor(c1, c2, i/400));
rect(0, i, 400, 400);
}
};
var button = function(x,y,t){
if(t==="ONLINE"){
stroke(112, 112, 112);
fill(112,112,112);
}
else{
if(t==="PUBLIC"){
stroke(112,112,112);
fill(112,112,112);
}
else{
stroke(255,255,255);
fill(255,255,255);
}
}
noFill();
strokeWeight(4);
rect(x,y,200,50);
textSize(30);
text(t,x+35,y+33);
};
//}
//}
//loops{
mouseClicked = function(){
if(scene==="home"){
//cordinates of the 'FREEPLAY' button
if(mouseY>221&&mouseX>98&&mouseY<273&&mouseX<305){
scene="freeplay";
}
}
};
keyPressed = function(){
keys[keyCode]=true;
moving=true;
};
keyReleased = function(){
keys[keyCode]=false;
moving=false;
};
draw= function() {
if(scene==="home"){
moving=false;
spaceBackground();
fill(255, 255, 255);
textSize(10);
text(mouseX+","+mouseY,5,10);
textFont(createFont("Arial Bold"),50);
text("Among Us",75,75);
button(0,150,"ONLINE");
button(210,150,"PUBLIC");
button(100,220,"FREEPLAY");
}
else{
if(scene==="freeplay"){
moving=false;
background(0);
TheSkeld(sx,sy);
AmongUsGuy(175,175,pos);
fill(255, 255, 255);
textSize(10);
text(sx+","+sy,0,8);
use(b);
b="use";
if(role==="imposter"){
if(inVent===false || canVent===false){
b="sabotage";
}
if(inVent===true){
b="vent";
}
if(canVent===true){
b="vent";
}
if(canCallMeeting===true){
b="use";
}
}
if(keys[RIGHT]||keys[68]){
sx-=2;
pos="right";
moving="true";
}
if(keys[LEFT]||keys[65]){
sx+=2;
pos="left";
moving="true";
}
if(keys[UP]||keys[87]){
sy+=2;
moving="true";
}
if(keys[DOWN]||keys[83]){
sy-=2;
moving="true";
}
}
}
if(error===true){
throw {
    message: "Change 'error' to false to try freeplay",
    };
}
};
//}

/**
* ===============================================================================
* 
*    |██  |██  |███  |██  |█  |████  |████    |█    |████  |█████ 
*    |█|█ █|█   |█   |█|█ |█  |█___  |█      |█|█   |█       |█    _____
*    |█ |█ |█   |█   |█ |█|█  |█     |█     |█---█  |███     |█
*    |█    |█  |███  |█  |██  |████  |████  |█  |█  |█       |█
* 
*  
*                    |████  |█  |█  |████   |███  |█████
*                    |█     |█__|█  |█___  |█__     |█
*                    |█     |█  |█  |█        |█    |█
*                    |████  |█  |█  |████  |███     |█
* 
* ================================================================================
*                                about author
* ================================================================================
* This is my 1th game!!!     
* By:Jaice (XinYue)  Day:2024/8/5
* 
* ================================================================================
*                                How to play
* ================================================================================
* Try to press chest and ender chest :) 
* and press the sun,but press the moon con't to back,
* I wouldn't do this problem  :(     
* 
* 
* ================================================================================
**/


var Mode="P1", Score1=0,Score2=0,

draw= function() {
    cursor();
    if(Mode==="P1"){
    var leftX = 58;
draw= function() {
leftX -= 0.1;
background(216, 233, 252);
//{
    noStroke();
    fill(255, 255, 255,150);
    rect(leftX-10,74,102,10);
    rect(leftX+80,80,101,12);
    rect(leftX+221,89,48,12);
    rect(leftX+-68,94,78,12);
    rect(leftX+160,103,85,12);
    rect(leftX+237,83,85,12);
    
    fill(255, 255, 255,150);
    rect(leftX+10+400,74,102,10);
    rect(leftX+77+400,80,101,12);
    rect(leftX+225+400,89,48,12);
    rect(leftX+-73+400,94,78,12);
    rect(leftX+164+400,103,85,12);
    rect(leftX+240+400,83,85,12);
    
    fill(255, 255, 255,150);
    rect(leftX-20+800,74,102,10);
    rect(leftX+81+800,80,101,12);
    rect(leftX+219+800,89,48,12);
    rect(leftX+-65+800,94,78,12);
    rect(leftX+157+800,103,85,12);
    rect(leftX+239+800,83,85,12);
    
    fill(255, 255, 255,150);
    rect(leftX+4+800,74,102,10);
    rect(leftX+78+800+400,80,101,12);
    rect(leftX+219+800+400,89,48,12);
    rect(leftX+-67+800+400,94,78,12);
    rect(leftX+156+800+400,103,85,12);
    rect(leftX+235+800+400,83,85,12);
    
    fill(255, 255, 255,150);
    rect(leftX+8+800,74,102,10);
    rect(leftX+74+800+800,80,101,12);
    rect(leftX+225+800+800,89,48,12);
    rect(leftX+-71+800+800,94,78,12);
    rect(leftX+163+800+800,103,85,12);
    rect(leftX+231+800+800,83,85,12);
    
    fill(255, 255, 255,150);
    rect(leftX+800,74,102,10);
    rect(leftX+87+800+800+400,80,101,12);
    rect(leftX+217+800+800+400,89,48,12);
    rect(leftX+-64+800+800+400,94,78,12);
    rect(leftX+166+800+800+400,103,85,12);
    rect(leftX+237+800+800+400,83,85,12);
//}
    
    strokeWeight(1);
    stroke(0);
// Chest1{

var ChestX = 44;
var ChestY = 135;

// the 00{
stroke(0, 0, 0);
fill(255, 255, 255);
strokeWeight(10);
rect(ChestX,ChestY-5,130,130);
rect(ChestX,ChestY+35,130,1);
//}
// the 01{
noStroke();
fill(179, 139, 65);
rect(ChestX+5,ChestY,10,10);
rect(ChestX+45,ChestY,10,10);
rect(ChestX+75,ChestY,20,10);
rect(ChestX+115,ChestY,10,10);

fill(156, 129, 83);
rect(ChestX+15,ChestY,30,10);

fill(143, 113, 77);
rect(ChestX+65,ChestY,10,10);

fill(135, 104, 65);
rect(ChestX+55,ChestY,10,10);

fill(176, 137, 58);
rect(ChestX+95,ChestY,10,10);

fill(184, 131, 66);
rect(ChestX+105,ChestY,10,10);
//}
// the 02{
fill(184, 131, 66);
rect(ChestX+5,ChestY+10,40,10);
rect(ChestX+85,ChestY+10,40,10);

fill(138, 100, 52);
rect(ChestX+45,ChestY+10,10,10);
rect(ChestX+75,ChestY+10,10,10);

fill(94, 72, 44);
rect(ChestX+55,ChestY+10,20,10);


//}
// the 03{
fill(135, 110, 59);
rect(ChestX+5,ChestY+20,30,10);

fill(161, 127, 63);
rect(ChestX+35,ChestY+20,10,10);

fill(143, 106, 60);
rect(ChestX+45,ChestY+20,10,10);

fill(148, 117, 78);
rect(ChestX+85,ChestY+20,10,10);

fill(219, 219, 219);
rect(ChestX+55,ChestY+20,10,10);

fill(168, 168, 168);
rect(ChestX+65,ChestY+20,10,10);

fill(94, 72, 44);
rect(ChestX+75,ChestY+20,10,10);


fill(168, 124, 59);
rect(ChestX+95,ChestY+20,30,10);
//}
// the 04{
fill(189, 189, 189);
rect(ChestX+55,ChestY+30,10,10);

fill(153, 153, 153);
rect(ChestX+65,ChestY+30,10,10);

//}
// the 05{
fill(130, 114, 88);
rect(ChestX+5,ChestY+40,10,10);
rect(ChestX+25,ChestY+40,20,10);
rect(ChestX+95,ChestY+40,30,10);

fill(122, 104, 78);
rect(ChestX+15,ChestY+40,10,10);
rect(ChestX+85,ChestY+40,10,10);

fill(112, 91, 58);
rect(ChestX+45,ChestY+40,10,10);

fill(168, 168, 168);
rect(ChestX+55,ChestY+40,10,10);

fill(133, 133, 133);
rect(ChestX+65,ChestY+40,10,10);

fill(94, 72, 44);
rect(ChestX+75,ChestY+40,10,10);

//}
// the 06{
fill(150, 117, 68);
rect(ChestX+5,ChestY+50,10,10);
rect(ChestX+25,ChestY+50,20,10);
rect(ChestX+85,ChestY+50,30,10);

fill(140, 111, 67);
rect(ChestX+15,ChestY+50,10,10);
rect(ChestX+115,ChestY+50,10,10);

fill(130, 100, 55);
rect(ChestX+45,ChestY+50,10,10);
rect(ChestX+75,ChestY+50,10,10);

fill(161, 161, 161);
rect(ChestX+55,ChestY+50,10,10);

fill(133, 133, 133);
rect(ChestX+65,ChestY+50,10,10);
//}
// the 07{
fill(191, 145, 65);
rect(ChestX+5,ChestY+60,30,10);
rect(ChestX+55,ChestY+60,20,10);
rect(ChestX+105,ChestY+60,10,10);

fill(184, 131, 66);
rect(ChestX+35,ChestY+60,10,10);

fill(153, 134, 97);
rect(ChestX+45,ChestY+60,10,10);

fill(176, 139, 93);
rect(ChestX+75,ChestY+60,30,10);

fill(161, 136, 106);
rect(ChestX+115,ChestY+60,10,10);
//}
// the 08{
fill(156, 129, 83);
rect(ChestX+5,ChestY+70,30,10);
rect(ChestX+65,ChestY+70,30,10);

fill(191, 145, 65);
rect(ChestX+35,ChestY+70,10,10);
rect(ChestX+105,ChestY+70,10,10);

fill(176, 139, 93);
rect(ChestX+45,ChestY+70,20,10);

fill(184, 131, 66);
rect(ChestX+95,ChestY+70,10,10);

fill(148, 126, 86);
rect(ChestX+115,ChestY+70,10,10);
//}
// the 09{
fill(176, 143, 97);
rect(ChestX+5,ChestY+80,20,10);
rect(ChestX+85,ChestY+80,30,10);

fill(191, 145, 65);
rect(ChestX+25,ChestY+80,20,10);

fill(156, 129, 83);
rect(ChestX+45,ChestY+80,40,10);

fill(161, 128, 84);
rect(ChestX+115,ChestY+80,10,10);

//}
// the 10{
fill(166, 129, 66);
rect(ChestX+5,ChestY+90,10,10);
rect(ChestX+25,ChestY+90,30,10);
rect(ChestX+105,ChestY+90,10,10);

fill(176, 128, 57);
rect(ChestX+15,ChestY+90,10,10);
rect(ChestX+55,ChestY+90,50,10);

fill(153, 114, 52);
rect(ChestX+115,ChestY+90,10,10);

//}
// the 11{
fill(191, 145, 65);
rect(ChestX+5,ChestY+100,30,10);
rect(ChestX+45,ChestY+100,10,10);
rect(ChestX+105,ChestY+100,10,10);

fill(156, 129, 83);
rect(ChestX+35,ChestY+100,10,10);
rect(ChestX+55,ChestY+100,50,10);

fill(153, 130, 90);
rect(ChestX+115,ChestY+100,10,10);
//}
// the 12{
fill(156, 129, 83);
rect(ChestX+5,ChestY+110,10,10);
rect(ChestX+35,ChestY+110,20,10);
rect(ChestX+65,ChestY+110,20,10);
rect(ChestX+105,ChestY+110,10,10);

fill(140, 115, 73);
rect(ChestX+15,ChestY+110,20,10);
rect(ChestX+55,ChestY+110,10,10);
rect(ChestX+85,ChestY+110,10,10);

fill(176, 128, 57);
rect(ChestX+95,ChestY+110,10,10);

fill(161, 128, 84);
rect(ChestX+115,ChestY+110,10,10);
//}


//}
// Chest2{

var Chest2X = 130;
var Chest2Y = 220;

// the 00{
stroke(0, 0, 0);
fill(255, 255, 255);
strokeWeight(10);
rect(Chest2X+90,Chest2Y-90,130,130);
rect(Chest2X+90,Chest2Y-50,130,1);
noStroke();
fill(46, 56, 45);
rect(Chest2X+85,Chest2Y-95,10,10);
fill(32, 38, 31);
rect(Chest2X+95,Chest2Y-95,130,10);
rect(Chest2X+85,Chest2Y-85,10,30);
rect(Chest2X+215,Chest2Y-85,10,30);
//}
// the 01{
fill(46, 56, 45);
rect(Chest2X+95,Chest2Y-85,10,10);
rect(Chest2X+115,Chest2Y-85,10,10);
rect(Chest2X+155,Chest2Y-85,10,10);
rect(Chest2X+175,Chest2Y-85,10,10);

fill(57, 69, 57);
rect(Chest2X+125,Chest2Y-85,10,10);
rect(Chest2X+145,Chest2Y-85,10,10);
rect(Chest2X+185,Chest2Y-85,10,10);
rect(Chest2X+205,Chest2Y-85,10,10);

fill(173, 181, 170);
rect(Chest2X+105,Chest2Y-85,10,10);

fill(117, 138, 110);
rect(Chest2X+135,Chest2Y-85,10,10);
rect(Chest2X+165,Chest2Y-85,10,10);
rect(Chest2X+195,Chest2Y-85,10,10);
//}
// the 02{
fill(41, 48, 40);
rect(Chest2X+95,Chest2Y-75,10,10);
rect(Chest2X+115,Chest2Y-75,20,10);

fill(40, 48, 38);
rect(Chest2X+155,Chest2Y-75,10,10);
rect(Chest2X+175,Chest2Y-75,20,10);
rect(Chest2X+205,Chest2Y-75,10,10);

fill(46, 56, 45);
rect(Chest2X+145,Chest2Y-75,10,10);

fill(57, 69, 57);
rect(Chest2X+195,Chest2Y-75,10,10);

fill(109, 120, 107);
rect(Chest2X+105,Chest2Y-75,10,10);

fill(127, 133, 125);
rect(Chest2X+135,Chest2Y-75,10,10);
rect(Chest2X+165,Chest2Y-75,10,10);
//}
// the 03{
fill(41, 48, 40);
rect(Chest2X+95,Chest2Y-65,10,10);
rect(Chest2X+115,Chest2Y-65,10,10);
rect(Chest2X+195,Chest2Y-65,10,10);
rect(Chest2X+175,Chest2Y-65,10,10);

fill(32, 38, 31);
rect(Chest2X+125,Chest2Y-65,20,10);
rect(Chest2X+185,Chest2Y-65,10,10);
rect(Chest2X+205,Chest2Y-65,10,10);

fill(217, 217, 171);
rect(Chest2X+145,Chest2Y-65,10,10);

fill(196, 196, 102);
rect(Chest2X+155,Chest2Y-65,10,10);

fill(75, 94, 72);
rect(Chest2X+105,Chest2Y-65,10,10);
rect(Chest2X+165,Chest2Y-65,10,10);
//}
// the 04{
fill(199, 199, 147);
rect(Chest2X+145,Chest2Y-55,10,10);

fill(186, 179, 80);
rect(Chest2X+155,Chest2Y-55,10,10);
//}
// the 05{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y-45,10,10);
rect(Chest2X+125,Chest2Y-45,20,10);
rect(Chest2X+165,Chest2Y-45,20,10);
rect(Chest2X+205,Chest2Y-45,10,10);

fill(0, 0, 0);
rect(Chest2X+105,Chest2Y-45,20,10);
rect(Chest2X+185,Chest2Y-45,20,10);

fill(196, 196, 102);
rect(Chest2X+145,Chest2Y-45,10,10);

fill(168, 149, 43);
rect(Chest2X+155,Chest2Y-45,10,10);

//}
// the 06{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y-35,10,10);
rect(Chest2X+115,Chest2Y-35,20,10);
rect(Chest2X+175,Chest2Y-35,20,10);

fill(13, 15, 18);
rect(Chest2X+105,Chest2Y-35,10,10);
rect(Chest2X+205,Chest2Y-35,10,10);

fill(0, 0, 0);
rect(Chest2X+195,Chest2Y-35,10,10);

fill(168, 149, 43);
rect(Chest2X+155,Chest2Y-35,10,10);

fill(186, 179, 80);
rect(Chest2X+145,Chest2Y-35,10,10);

fill(60, 83, 89);
rect(Chest2X+135,Chest2Y-35,10,10);
rect(Chest2X+165,Chest2Y-35,10,10);

//}
// the 07{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y-25,30,10);
rect(Chest2X+185,Chest2Y-25,10,10);

fill(20, 23, 28);
rect(Chest2X+195,Chest2Y-25,10,10);

fill(13, 15, 18);
rect(Chest2X+205,Chest2Y-25,10,10);

fill(204, 227, 195);
rect(Chest2X+135,Chest2Y-25,10,10);

fill(86, 107, 82);
rect(Chest2X+145,Chest2Y-25,10,10);

fill(40, 54, 38);
rect(Chest2X+155,Chest2Y-25,10,10);

fill(31, 49, 54);
rect(Chest2X+125,Chest2Y-25,10,10);
rect(Chest2X+175,Chest2Y-25,10,10);

fill(110, 143, 120);
rect(Chest2X+165,Chest2Y-25,10,10);
//}
// the 08{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y-15,10,10);

fill(0, 0, 0);
rect(Chest2X+105,Chest2Y-15,10,10);

fill(31, 49, 54);
rect(Chest2X+115,Chest2Y-15,10,10);
rect(Chest2X+185,Chest2Y-15,10,10);

fill(20, 23, 28);
rect(Chest2X+195,Chest2Y-15,10,10);

fill(13, 15, 18);
rect(Chest2X+205,Chest2Y-15,10,10);

fill(50, 74, 53);
rect(Chest2X+125,Chest2Y-15,10,10);
rect(Chest2X+175,Chest2Y-15,10,10);

fill(159, 201, 143);
rect(Chest2X+135,Chest2Y-15,10,10);

fill(0, 0, 0);
rect(Chest2X+155,Chest2Y-15,10,10);
rect(Chest2X+145,Chest2Y-15,10,10);

fill(109, 173, 116);
rect(Chest2X+165,Chest2Y-15,10,10);
//}
// the 09{
fill(0, 0, 0);
rect(Chest2X+95,Chest2Y-5,20,10);

fill(31, 49, 54);
rect(Chest2X+115,Chest2Y-5,10,10);
rect(Chest2X+185,Chest2Y-5,10,10);

fill(34, 39, 48);
rect(Chest2X+195,Chest2Y-5,10,10);

fill(13, 15, 18);
rect(Chest2X+205,Chest2Y-5,10,10);

fill(50, 74, 53);
rect(Chest2X+125,Chest2Y-5,10,10);
rect(Chest2X+175,Chest2Y-5,10,10);

fill(109, 173, 116);
rect(Chest2X+135,Chest2Y-5,10,10);

fill(0, 0, 0);
rect(Chest2X+155,Chest2Y-5,10,10);
rect(Chest2X+145,Chest2Y-5,10,10);

fill(109, 173, 116);
rect(Chest2X+165,Chest2Y-5,10,10);
//}
// the 10{
fill(0, 0, 0);
rect(Chest2X+95,Chest2Y+5,10,10);

fill(22, 31, 19);
rect(Chest2X+105,Chest2Y+5,10,10);

fill(24, 26, 38);
rect(Chest2X+115,Chest2Y+5,10,10);
rect(Chest2X+185,Chest2Y+5,10,10);
rect(Chest2X+205,Chest2Y+5,10,10);

fill(34, 39, 48);
rect(Chest2X+195,Chest2Y+5,10,10);

fill(31, 49, 54);
rect(Chest2X+125,Chest2Y+5,10,10);
rect(Chest2X+175,Chest2Y+5,10,10);

fill(0, 0, 0);
rect(Chest2X+155,Chest2Y+5,10,10);
rect(Chest2X+145,Chest2Y+5,10,10);

fill(110, 143, 120);
rect(Chest2X+135,Chest2Y+5,10,10);
rect(Chest2X+165,Chest2Y+5,10,10);

//}
// the 11{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y+15,10,10);
rect(Chest2X+115,Chest2Y+15,20,10);
rect(Chest2X+175,Chest2Y+15,20,10);
rect(Chest2X+205,Chest2Y+15,10,10);

fill(22, 31, 19);
rect(Chest2X+195,Chest2Y+15,10,10);

fill(85, 99, 98);
rect(Chest2X+105,Chest2Y+15,10,10);

fill(71, 96, 102);
rect(Chest2X+135,Chest2Y+15,10,10);
rect(Chest2X+165,Chest2Y+15,10,10);

fill(41, 66, 44);
rect(Chest2X+145,Chest2Y+15,20,10);

//}
// the 12{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y+25,10,10);
rect(Chest2X+125,Chest2Y+25,10,10);
rect(Chest2X+175,Chest2Y+25,10,10);

fill(64, 85, 87);
rect(Chest2X+105,Chest2Y+25,10,10);

fill(0, 0, 0);
rect(Chest2X+115,Chest2Y+25,10,10);
rect(Chest2X+185,Chest2Y+25,10,10);
rect(Chest2X+205,Chest2Y+25,10,10);

fill(90, 107, 84);
rect(Chest2X+135,Chest2Y+25,10,10);
rect(Chest2X+165,Chest2Y+25,10,10);

fill(34, 39, 48);
rect(Chest2X+145,Chest2Y+25,20,10);

fill(85, 99, 98);
rect(Chest2X+195,Chest2Y+25,10,10);
//}
//{
var enderX1 = 205;
var enderY1 = 142;
noStroke();
fill(186, 49, 232);
rect(enderX1+4,enderY1,4,4);
rect(enderX1+4,enderY1+4,8,4);
rect(enderX1+8,enderY1+8,8,4);
rect(enderX1+4,enderY1+12,16,4);
rect(enderX1+12,enderY1,4,4);
rect(enderX1+16,enderY1+4,4,4);
rect(enderX1,enderY1+8,4,4);
rect(enderX1,enderY1+16,4,4);
rect(enderX1+8,enderY1+16,4,4);

var enderX2 = 368;
var enderY2 = 199;
rect(enderX2+3,enderY2,3,3);
rect(enderX2+6,enderY2+3,3,3);

var enderX3 = 336;
var enderY3 = 222;
rect(enderX3+4,enderY3+4,4,4);
rect(enderX3+8,enderY3+8,12,4);
rect(enderX3-4,enderY3+8,4,4);
rect(enderX3,enderY3+12,8,4);
rect(enderX3+12,enderY3+12,4,4);
rect(enderX3+4,enderY3+16,8,4);
rect(enderX3+16,enderY3+16,8,4);
rect(enderX3-8,enderY3+16,4,4);
rect(enderX3-4,enderY3+20,8,4);
rect(enderX3+8,enderY3+20,8,4);
rect(enderX3-4,enderY3+24,4,4);
rect(enderX3+4,enderY3+24,16,4);
rect(enderX3,enderY3+28,4,4);
rect(enderX3+8,enderY3+28,4,4);
rect(enderX3+16,enderY3+28,8,4);
rect(enderX3,enderY3+32,8,4);
rect(enderX3+12,enderY3+32,4,4);

//}



//}


    textSize(20);
    var aFont = createFont("bauhaus 93", 20);
    var bFont = createFont("Caveat",10);
    var cFont = createFont("Comic Sans MS",20);
    var dFont = createFont("cooper black",10);
    var eFont = createFont("Forte",10);
    var fFont = createFont("Viner Hand ITC",10);
    var gFont = createFont("Montserrat ExtraBold",10);
    var hFont = createFont("Harlow Solid Italic",10);
    var iFont = createFont("Algerian",10);
    var jFont = createFont("华文彩云",10);
    textFont(hFont, 30);

    textSize(20);
    fill(0, 0, 0);
    text('Try To Press Chest  :)',52,310);
    textSize(12);
    text('By: Janice Chen    Day: 24/8/5',212,355);
    text('The Chest And the And Ender Chest',185,376);
    textSize(45);
    text('Minecraft-Chest',49,80);


var btuhX = 27;
var bruhY = 361;
fill(242, 234, 145);
rect(btuhX,bruhY-10,24,24);
fill(253, 255, 235);
rect(btuhX+3,bruhY-7,18,18);


// CHICKED MOON 
if(mouseX>=btuhX+0&&mouseX<=btuhX+24&&mouseY>=bruhY-11&&mouseY<=bruhY+13&&mouseIsPressed){Mode="P4";}
if(Mode==="P4"){
    var X = 688;
draw= function() {
    X+= 0.5;
    //{
    background(3, 1, 28);
    translate(189,61); 
    noStroke();
    pushMatrix();
    scale(2);
    fill(240, 240, 240,90);
    rect(-61,-5,2,2);
    fill(240, 240, 240,90);
    rect(-26,37,2,2);
    fill(240, 240, 240,90);
    rect(59,10,2,2);
    fill(240, 240, 240,90);
    rect(-76,58,2,2);
    fill(240, 240, 240,90);
    rect(-42,80,2,2);
    fill(240, 240, 240,90);
    rect(12,75,2,2);
    fill(240, 240, 240,90);
    rect(-42,80,2,2);
    fill(240, 240, 240,90);
    rect(74,67,2,2);
    fill(240, 240, 240,90);
    rect(-27,123,2,2);
    fill(240, 240, 240,90);
    rect(-72,149,2,2);
    fill(240, 240, 240,90);
    rect(20,145,2,2);
    fill(240, 240, 240,90);
    rect(57,133,2,2);
    popMatrix();
    //}
    //{
    pushMatrix();
    rotate(X);
    scale(1.7);
    fill(240, 240, 240,90);
    rect(-2, -2, 4, 4);
    popMatrix();


    translate(-18,124); 
    pushMatrix();
    rotate(X);
    scale(1.7);
    fill(240, 240, 240,90);
    rect(-2, -2, 4, 4);
    popMatrix();
    
    translate(92,15); 
    pushMatrix();
    rotate(X);
    scale(1.7);
    fill(240, 240, 240,90);
    rect(-2, -2, 4, 4);
    popMatrix();
    
    translate(-13,-74); 
    pushMatrix();
    rotate(X);
    scale(1.7);
    fill(240, 240, 240,90);
    rect(-2, -2, 4, 4);
    popMatrix();
    
    translate(109,-17); 
    pushMatrix();
    rotate(X);
    scale(1.7);
    fill(240, 240, 240,90);
    rect(-2, -2, 4, 4);
    popMatrix();
    
    translate(-281,27); 
    pushMatrix();
    rotate(X);
    scale(1.7);
    fill(240, 240, 240,90);
    rect(-2, -2, 4, 4);
    popMatrix();
    
    translate(-15,133); 
    pushMatrix();
    rotate(X);
    scale(1.7);
    fill(240, 240, 240,90);
    rect(-2, -2, 4, 4);
    popMatrix();
    

    translate(122,21); 
    pushMatrix();
    rotate(X);
    scale(1.7);
    fill(240, 240, 240,90);
    rect(-2, -2, 4, 4);
    popMatrix();
    
    translate(72,14); 
    pushMatrix();
    rotate(X);
    scale(1.7);
    fill(240, 240, 240,90);
    rect(-2, -2, 4, 4);
    popMatrix();
    
    translate(82,-7); 
    pushMatrix();
    rotate(X);
    scale(1.7);
    fill(240, 240, 240,90);
    rect(-2, -2, 4, 4);
    popMatrix();
    
    translate(-223,44); 
    pushMatrix();
    rotate(X);
    scale(1.7);
    fill(240, 240, 240,90);
    rect(-2, -2, 4, 4);
    popMatrix();
    //}

    translate(-116,-341); 
    fill(251, 255, 189,20);
    rect(182,92,208,208);
    fill(248, 255, 168,20);
    rect(198,110,172,170);
    fill(243, 255, 82,10);
    rect(190,102,190,188);
        
        
    //{
    fill(237, 251, 255);
    rect(btuhX,bruhY-10,24,24);
    fill(166, 166, 166);
    rect(btuhX+12,bruhY-10,3,3);
    rect(btuhX+18,bruhY-10,3,3);
    rect(btuhX+3,bruhY-7,3,6);
    rect(btuhX+18,bruhY+-1,6,3);
    rect(btuhX+9,bruhY+-1,3,6);
    rect(btuhX+0,bruhY+2,3,3);
    rect(btuhX+18,bruhY+8,3,3);
    rect(btuhX+3,bruhY+8,3,3);
    rect(btuhX+9,bruhY+11,3,3);
    fill(199, 199, 199);
    rect(btuhX+6,bruhY-7,3,9);
    rect(btuhX+3,bruhY-1,3,3);
    rect(btuhX+21,bruhY-10,3,9);
    rect(btuhX+18,bruhY-7,3,3);
    rect(btuhX+21,bruhY+2,3,12);
    rect(btuhX+12,bruhY+-4,3,15);
    rect(btuhX+15,bruhY+2,6,3);
    rect(btuhX,bruhY+11,9,3);
    rect(btuhX+12,bruhY+11,9,3);
    rect(btuhX+3,bruhY+5,9,3);
    rect(btuhX+6,bruhY+8,6,3);
    fill(29, 48, 82,60);
    rect(btuhX+18,bruhY-10,6,24);
    rect(btuhX+0,bruhY+8,18,6);
//}
        
    // Chest1{

var ChestX = 44;
var ChestY = 135;

// the 00{
stroke(0, 0, 0);
fill(255, 255, 255);
strokeWeight(10);
rect(ChestX,ChestY-5,130,130);
rect(ChestX,ChestY+35,130,1);
//}
// the 01{
noStroke();
fill(179, 139, 65);
rect(ChestX+5,ChestY,10,10);
rect(ChestX+45,ChestY,10,10);
rect(ChestX+75,ChestY,20,10);
rect(ChestX+115,ChestY,10,10);

fill(156, 129, 83);
rect(ChestX+15,ChestY,30,10);

fill(143, 113, 77);
rect(ChestX+65,ChestY,10,10);

fill(135, 104, 65);
rect(ChestX+55,ChestY,10,10);

fill(176, 137, 58);
rect(ChestX+95,ChestY,10,10);

fill(184, 131, 66);
rect(ChestX+105,ChestY,10,10);
//}
// the 02{
fill(184, 131, 66);
rect(ChestX+5,ChestY+10,40,10);
rect(ChestX+85,ChestY+10,40,10);

fill(138, 100, 52);
rect(ChestX+45,ChestY+10,10,10);
rect(ChestX+75,ChestY+10,10,10);

fill(94, 72, 44);
rect(ChestX+55,ChestY+10,20,10);


//}
// the 03{
fill(135, 110, 59);
rect(ChestX+5,ChestY+20,30,10);

fill(161, 127, 63);
rect(ChestX+35,ChestY+20,10,10);

fill(143, 106, 60);
rect(ChestX+45,ChestY+20,10,10);

fill(148, 117, 78);
rect(ChestX+85,ChestY+20,10,10);

fill(219, 219, 219);
rect(ChestX+55,ChestY+20,10,10);

fill(168, 168, 168);
rect(ChestX+65,ChestY+20,10,10);

fill(94, 72, 44);
rect(ChestX+75,ChestY+20,10,10);


fill(168, 124, 59);
rect(ChestX+95,ChestY+20,30,10);
//}
// the 04{
fill(189, 189, 189);
rect(ChestX+55,ChestY+30,10,10);

fill(153, 153, 153);
rect(ChestX+65,ChestY+30,10,10);

//}
// the 05{
fill(130, 114, 88);
rect(ChestX+5,ChestY+40,10,10);
rect(ChestX+25,ChestY+40,20,10);
rect(ChestX+95,ChestY+40,30,10);

fill(122, 104, 78);
rect(ChestX+15,ChestY+40,10,10);
rect(ChestX+85,ChestY+40,10,10);

fill(112, 91, 58);
rect(ChestX+45,ChestY+40,10,10);

fill(168, 168, 168);
rect(ChestX+55,ChestY+40,10,10);

fill(133, 133, 133);
rect(ChestX+65,ChestY+40,10,10);

fill(94, 72, 44);
rect(ChestX+75,ChestY+40,10,10);

//}
// the 06{
fill(150, 117, 68);
rect(ChestX+5,ChestY+50,10,10);
rect(ChestX+25,ChestY+50,20,10);
rect(ChestX+85,ChestY+50,30,10);

fill(140, 111, 67);
rect(ChestX+15,ChestY+50,10,10);
rect(ChestX+115,ChestY+50,10,10);

fill(130, 100, 55);
rect(ChestX+45,ChestY+50,10,10);
rect(ChestX+75,ChestY+50,10,10);

fill(161, 161, 161);
rect(ChestX+55,ChestY+50,10,10);

fill(133, 133, 133);
rect(ChestX+65,ChestY+50,10,10);
//}
// the 07{
fill(191, 145, 65);
rect(ChestX+5,ChestY+60,30,10);
rect(ChestX+55,ChestY+60,20,10);
rect(ChestX+105,ChestY+60,10,10);

fill(184, 131, 66);
rect(ChestX+35,ChestY+60,10,10);

fill(153, 134, 97);
rect(ChestX+45,ChestY+60,10,10);

fill(176, 139, 93);
rect(ChestX+75,ChestY+60,30,10);

fill(161, 136, 106);
rect(ChestX+115,ChestY+60,10,10);
//}
// the 08{
fill(156, 129, 83);
rect(ChestX+5,ChestY+70,30,10);
rect(ChestX+65,ChestY+70,30,10);

fill(191, 145, 65);
rect(ChestX+35,ChestY+70,10,10);
rect(ChestX+105,ChestY+70,10,10);

fill(176, 139, 93);
rect(ChestX+45,ChestY+70,20,10);

fill(184, 131, 66);
rect(ChestX+95,ChestY+70,10,10);

fill(148, 126, 86);
rect(ChestX+115,ChestY+70,10,10);
//}
// the 09{
fill(176, 143, 97);
rect(ChestX+5,ChestY+80,20,10);
rect(ChestX+85,ChestY+80,30,10);

fill(191, 145, 65);
rect(ChestX+25,ChestY+80,20,10);

fill(156, 129, 83);
rect(ChestX+45,ChestY+80,40,10);

fill(161, 128, 84);
rect(ChestX+115,ChestY+80,10,10);

//}
// the 10{
fill(166, 129, 66);
rect(ChestX+5,ChestY+90,10,10);
rect(ChestX+25,ChestY+90,30,10);
rect(ChestX+105,ChestY+90,10,10);

fill(176, 128, 57);
rect(ChestX+15,ChestY+90,10,10);
rect(ChestX+55,ChestY+90,50,10);

fill(153, 114, 52);
rect(ChestX+115,ChestY+90,10,10);

//}
// the 11{
fill(191, 145, 65);
rect(ChestX+5,ChestY+100,30,10);
rect(ChestX+45,ChestY+100,10,10);
rect(ChestX+105,ChestY+100,10,10);

fill(156, 129, 83);
rect(ChestX+35,ChestY+100,10,10);
rect(ChestX+55,ChestY+100,50,10);

fill(153, 130, 90);
rect(ChestX+115,ChestY+100,10,10);
//}
// the 12{
fill(156, 129, 83);
rect(ChestX+5,ChestY+110,10,10);
rect(ChestX+35,ChestY+110,20,10);
rect(ChestX+65,ChestY+110,20,10);
rect(ChestX+105,ChestY+110,10,10);

fill(140, 115, 73);
rect(ChestX+15,ChestY+110,20,10);
rect(ChestX+55,ChestY+110,10,10);
rect(ChestX+85,ChestY+110,10,10);

fill(176, 128, 57);
rect(ChestX+95,ChestY+110,10,10);

fill(161, 128, 84);
rect(ChestX+115,ChestY+110,10,10);

fill(0, 0, 0,200);
rect(ChestX,ChestY-5,130,130);

//}

//}
    // Chest2{

var Chest2X = 130;
var Chest2Y = 220;

// the 00{
stroke(0, 0, 0);
fill(255, 255, 255);
strokeWeight(10);
rect(Chest2X+90,Chest2Y-90,130,130);
rect(Chest2X+90,Chest2Y-50,130,1);
noStroke();
fill(46, 56, 45);
rect(Chest2X+85,Chest2Y-95,10,10);
fill(32, 38, 31);
rect(Chest2X+95,Chest2Y-95,130,10);
rect(Chest2X+85,Chest2Y-85,10,30);
rect(Chest2X+215,Chest2Y-85,10,30);
//}
// the 01{
fill(46, 56, 45);
rect(Chest2X+95,Chest2Y-85,10,10);
rect(Chest2X+115,Chest2Y-85,10,10);
rect(Chest2X+155,Chest2Y-85,10,10);
rect(Chest2X+175,Chest2Y-85,10,10);

fill(57, 69, 57);
rect(Chest2X+125,Chest2Y-85,10,10);
rect(Chest2X+145,Chest2Y-85,10,10);
rect(Chest2X+185,Chest2Y-85,10,10);
rect(Chest2X+205,Chest2Y-85,10,10);

fill(173, 181, 170);
rect(Chest2X+105,Chest2Y-85,10,10);

fill(117, 138, 110);
rect(Chest2X+135,Chest2Y-85,10,10);
rect(Chest2X+165,Chest2Y-85,10,10);
rect(Chest2X+195,Chest2Y-85,10,10);
//}
// the 02{
fill(41, 48, 40);
rect(Chest2X+95,Chest2Y-75,10,10);
rect(Chest2X+115,Chest2Y-75,20,10);

fill(40, 48, 38);
rect(Chest2X+155,Chest2Y-75,10,10);
rect(Chest2X+175,Chest2Y-75,20,10);
rect(Chest2X+205,Chest2Y-75,10,10);

fill(46, 56, 45);
rect(Chest2X+145,Chest2Y-75,10,10);

fill(57, 69, 57);
rect(Chest2X+195,Chest2Y-75,10,10);

fill(109, 120, 107);
rect(Chest2X+105,Chest2Y-75,10,10);

fill(127, 133, 125);
rect(Chest2X+135,Chest2Y-75,10,10);
rect(Chest2X+165,Chest2Y-75,10,10);
//}
// the 03{
fill(41, 48, 40);
rect(Chest2X+95,Chest2Y-65,10,10);
rect(Chest2X+115,Chest2Y-65,10,10);
rect(Chest2X+195,Chest2Y-65,10,10);
rect(Chest2X+175,Chest2Y-65,10,10);

fill(32, 38, 31);
rect(Chest2X+125,Chest2Y-65,20,10);
rect(Chest2X+185,Chest2Y-65,10,10);
rect(Chest2X+205,Chest2Y-65,10,10);

fill(217, 217, 171);
rect(Chest2X+145,Chest2Y-65,10,10);

fill(196, 196, 102);
rect(Chest2X+155,Chest2Y-65,10,10);

fill(75, 94, 72);
rect(Chest2X+105,Chest2Y-65,10,10);
rect(Chest2X+165,Chest2Y-65,10,10);
//}
// the 04{
fill(199, 199, 147);
rect(Chest2X+145,Chest2Y-55,10,10);

fill(186, 179, 80);
rect(Chest2X+155,Chest2Y-55,10,10);
//}
// the 05{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y-45,10,10);
rect(Chest2X+125,Chest2Y-45,20,10);
rect(Chest2X+165,Chest2Y-45,20,10);
rect(Chest2X+205,Chest2Y-45,10,10);

fill(0, 0, 0);
rect(Chest2X+105,Chest2Y-45,20,10);
rect(Chest2X+185,Chest2Y-45,20,10);

fill(196, 196, 102);
rect(Chest2X+145,Chest2Y-45,10,10);

fill(168, 149, 43);
rect(Chest2X+155,Chest2Y-45,10,10);

//}
// the 06{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y-35,10,10);
rect(Chest2X+115,Chest2Y-35,20,10);
rect(Chest2X+175,Chest2Y-35,20,10);

fill(13, 15, 18);
rect(Chest2X+105,Chest2Y-35,10,10);
rect(Chest2X+205,Chest2Y-35,10,10);

fill(0, 0, 0);
rect(Chest2X+195,Chest2Y-35,10,10);

fill(168, 149, 43);
rect(Chest2X+155,Chest2Y-35,10,10);

fill(186, 179, 80);
rect(Chest2X+145,Chest2Y-35,10,10);

fill(60, 83, 89);
rect(Chest2X+135,Chest2Y-35,10,10);
rect(Chest2X+165,Chest2Y-35,10,10);

//}
// the 07{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y-25,30,10);
rect(Chest2X+185,Chest2Y-25,10,10);

fill(20, 23, 28);
rect(Chest2X+195,Chest2Y-25,10,10);

fill(13, 15, 18);
rect(Chest2X+205,Chest2Y-25,10,10);

fill(204, 227, 195);
rect(Chest2X+135,Chest2Y-25,10,10);

fill(86, 107, 82);
rect(Chest2X+145,Chest2Y-25,10,10);

fill(40, 54, 38);
rect(Chest2X+155,Chest2Y-25,10,10);

fill(31, 49, 54);
rect(Chest2X+125,Chest2Y-25,10,10);
rect(Chest2X+175,Chest2Y-25,10,10);

fill(110, 143, 120);
rect(Chest2X+165,Chest2Y-25,10,10);
//}
// the 08{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y-15,10,10);

fill(0, 0, 0);
rect(Chest2X+105,Chest2Y-15,10,10);

fill(31, 49, 54);
rect(Chest2X+115,Chest2Y-15,10,10);
rect(Chest2X+185,Chest2Y-15,10,10);

fill(20, 23, 28);
rect(Chest2X+195,Chest2Y-15,10,10);

fill(13, 15, 18);
rect(Chest2X+205,Chest2Y-15,10,10);

fill(50, 74, 53);
rect(Chest2X+125,Chest2Y-15,10,10);
rect(Chest2X+175,Chest2Y-15,10,10);

fill(159, 201, 143);
rect(Chest2X+135,Chest2Y-15,10,10);

fill(0, 0, 0);
rect(Chest2X+155,Chest2Y-15,10,10);
rect(Chest2X+145,Chest2Y-15,10,10);

fill(109, 173, 116);
rect(Chest2X+165,Chest2Y-15,10,10);
//}
// the 09{
fill(0, 0, 0);
rect(Chest2X+95,Chest2Y-5,20,10);

fill(31, 49, 54);
rect(Chest2X+115,Chest2Y-5,10,10);
rect(Chest2X+185,Chest2Y-5,10,10);

fill(34, 39, 48);
rect(Chest2X+195,Chest2Y-5,10,10);

fill(13, 15, 18);
rect(Chest2X+205,Chest2Y-5,10,10);

fill(50, 74, 53);
rect(Chest2X+125,Chest2Y-5,10,10);
rect(Chest2X+175,Chest2Y-5,10,10);

fill(109, 173, 116);
rect(Chest2X+135,Chest2Y-5,10,10);

fill(0, 0, 0);
rect(Chest2X+155,Chest2Y-5,10,10);
rect(Chest2X+145,Chest2Y-5,10,10);

fill(109, 173, 116);
rect(Chest2X+165,Chest2Y-5,10,10);
//}
// the 10{
fill(0, 0, 0);
rect(Chest2X+95,Chest2Y+5,10,10);

fill(22, 31, 19);
rect(Chest2X+105,Chest2Y+5,10,10);

fill(24, 26, 38);
rect(Chest2X+115,Chest2Y+5,10,10);
rect(Chest2X+185,Chest2Y+5,10,10);
rect(Chest2X+205,Chest2Y+5,10,10);

fill(34, 39, 48);
rect(Chest2X+195,Chest2Y+5,10,10);

fill(31, 49, 54);
rect(Chest2X+125,Chest2Y+5,10,10);
rect(Chest2X+175,Chest2Y+5,10,10);

fill(0, 0, 0);
rect(Chest2X+155,Chest2Y+5,10,10);
rect(Chest2X+145,Chest2Y+5,10,10);

fill(110, 143, 120);
rect(Chest2X+135,Chest2Y+5,10,10);
rect(Chest2X+165,Chest2Y+5,10,10);

//}
// the 11{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y+15,10,10);
rect(Chest2X+115,Chest2Y+15,20,10);
rect(Chest2X+175,Chest2Y+15,20,10);
rect(Chest2X+205,Chest2Y+15,10,10);

fill(22, 31, 19);
rect(Chest2X+195,Chest2Y+15,10,10);

fill(85, 99, 98);
rect(Chest2X+105,Chest2Y+15,10,10);

fill(71, 96, 102);
rect(Chest2X+135,Chest2Y+15,10,10);
rect(Chest2X+165,Chest2Y+15,10,10);

fill(41, 66, 44);
rect(Chest2X+145,Chest2Y+15,20,10);

//}
// the 12{
fill(24, 26, 38);
rect(Chest2X+95,Chest2Y+25,10,10);
rect(Chest2X+125,Chest2Y+25,10,10);
rect(Chest2X+175,Chest2Y+25,10,10);

fill(64, 85, 87);
rect(Chest2X+105,Chest2Y+25,10,10);

fill(0, 0, 0);
rect(Chest2X+115,Chest2Y+25,10,10);
rect(Chest2X+185,Chest2Y+25,10,10);
rect(Chest2X+205,Chest2Y+25,10,10);

fill(90, 107, 84);
rect(Chest2X+135,Chest2Y+25,10,10);
rect(Chest2X+165,Chest2Y+25,10,10);

fill(34, 39, 48);
rect(Chest2X+145,Chest2Y+25,20,10);

fill(85, 99, 98);
rect(Chest2X+195,Chest2Y+25,10,10);
//}
//{
var enderX4 = 395;
var enderY4 = 120;

noStroke();
fill(186, 49, 232);
rect(enderX4+-56,enderY4,4,4);
rect(enderX4+-48,enderY4-4,4,4);
rect(enderX4+-52,enderY4+4,8,4);
rect(enderX4+-56,enderY4+8,12,4);
rect(enderX4+-52,enderY4+12,4,4);

var enderX5 = 169;
var enderY5 = 205;
fill(186, 49, 232,200);
rect(enderX5+40,enderY5,4,4);
rect(enderX5+48,enderY5,4,4);
rect(enderX5+40,enderY5+4,8,4);
rect(enderX5+44,enderY5+8,8,4);
rect(enderX5+40,enderY5+12,16,4);
rect(enderX5+44,enderY5+16,4,4);

var enderX6 = 243;
var enderY6 = 238;
fill(186, 49, 232);
rect(enderX6+30,enderY6,4,4);
rect(enderX6+34,enderY6+12,4,4);
rect(enderX6+34,enderY6+4,8,4);


//}

//}

textSize(20);
fill(255, 255, 255);
text('Try To Press Chest  :)',52,310);
textSize(12);
text('By: Janice Chen    Day: 24/8/5',212,355);
text('The Chest And the And Ender Chest',185,376);
textSize(45);
text('Minecraft-Chest',49,80);

if(mouseX>=39&&mouseX<=179&&mouseY>=125&&mouseY<=264&&mouseIsPressed){Mode="P5";}
if(Mode==="P5"){
noStroke();
fill(0, 0, 0,150);
rect(0,0,400,400);
draw= function() {
    // thebigrect{
    var BigRectX = 38;
    var BigRectY = 60;
    noStroke();
    fill(209, 209, 209);
    rect(BigRectX+1,BigRectY-2,323,304);
    fill(94, 94, 94);
    rect(BigRectX+3,BigRectY+1,324,304);
    fill(255, 255, 255);
    rect(BigRectX-1,BigRectY-4,323,304);
    fill(209, 209, 209);
    rect(BigRectX+4,BigRectY+1,318,299);
    //}
    // thetext{
    var textX = -19;
    var textY = 69;
    var text1X = -19;
    var text1Y = 192;
    // var 1{
    stroke(33, 33, 33);
    rect(textX+74,textY,1,9);
    rect(textX+2+74,textY-2,5,1);
    rect(textX+2+74,textY+10,5,1);
    rect(textX+8+74,textY+8,1,1);
    rect(textX+8+74,textY,1,1);
    
    rect(textX+86,textY-2,1,13);
    rect(textX+8+80,textY+4,1,1);
    rect(textX+90,textY+2,3,1);
    rect(textX+63+31,textY+4,1,7);
    
    rect(textX+98,textY+4,1,5);
    rect(textX+100,textY+2,5,1);
    rect(textX+106,textY+4,1,1);
    rect(textX+100,textY+6,7,1);
    rect(textX+100,textY+10,7,1);
    
    rect(textX+24+86,textY+4,1,1);
    rect(textX+26+86,textY+2,6,1);
    rect(textX+26+86,textY+6,4,1);
    rect(textX+31+86,textY+8,1,1);
    rect(textX+24+86,textY+10,6,1);
    
    rect(textX+37+86,textY-2,1,11);
    rect(textX+35+86,textY+2,5,1);
    rect(textX+39+86,textY+10,1,1);
    
    //}
    // var 1{
    rect(text1X+75,text1Y,1,9);
    rect(text1X+2+71,text1Y-1,5,1);
    rect(text1X+2+71,text1Y+10,5,1);
    
    rect(text1X+89,text1Y+4,1,7);
    rect(text1X+83,text1Y+2,5,1);
    rect(text1X+81,text1Y+2,1,9);
    
    rect(text1X+93,text1Y+2,1,5);
    rect(text1X+101,text1Y+2,1,5);
    rect(text1X+95,text1Y+8,1,1);
    rect(text1X+97,text1Y+10,1,1);
    rect(text1X+99,text1Y+8,1,1);
    
    rect(text1X+98+7,text1Y+4,1,5);
    rect(text1X+100+7,text1Y+2,5,1);
    rect(text1X+106+7,text1Y+4,1,1);
    rect(text1X+100+7,text1Y+6,7,1);
    rect(text1X+100+7,text1Y+10,7,1);
    
    rect(text1X+89+36,text1Y+4,1,7);
    rect(text1X+83+36,text1Y+2,5,1);
    rect(text1X+81+36,text1Y+2,1,9);
    
    rect(text1X+37+94,text1Y-2,1,11);
    rect(text1X+35+94,text1Y+2,5,1);
    rect(text1X+39+94,text1Y+10,1,1);
    
    rect(text1X+139,text1Y+10,5,1);
    rect(text1X+137,text1Y+4,1,5);
    rect(text1X+139,text1Y+2,5,1);
    rect(text1X+145,text1Y+4,1,5);
    
    rect(text1X+152,text1Y+4,1,1);
    rect(text1X+150,text1Y+2,1,9);
    rect(text1X+154,text1Y+2,3,1);
    rect(text1X+158,text1Y+4,1,1);
    
    rect(text1X+164,text1Y+8,5,1);
    rect(text1X+162,text1Y+2,1,5);
    rect(text1X+170,text1Y+2,1,9);
    rect(text1X+163,text1Y+12,6,1);
    //}
    //}
    
    var rectX = 54;
    var rectY = 88;
    // the 1{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1,33,33);
    rect(rectX+31,rectY+-1,33,33);
    rect(rectX+64,rectY+-1,33,33);
    rect(rectX+97,rectY+-1,33,33);
    rect(rectX+130,rectY+-1,33,33);
    rect(rectX+163,rectY+-1,33,33);
    rect(rectX+196,rectY+-1,33,33);
    rect(rectX+229,rectY-+1,33,33);
    rect(rectX+262,rectY-+1,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1,31,31);
    rect(rectX+31,rectY-1,31,31);
    rect(rectX+64,rectY-1,31,31);
    rect(rectX+97,rectY-1,31,31);
    rect(rectX+130,rectY-1,31,31);
    rect(rectX+163,rectY-1,31,31);
    rect(rectX+196,rectY-1,31,31);
    rect(rectX+229,rectY-1,31,31);
    rect(rectX+262,rectY-1,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1,31,31);
    rect(rectX+33,rectY+1,31,31);
    rect(rectX+66,rectY+1,31,31);
    rect(rectX+99,rectY+1,31,31);
    rect(rectX+132,rectY+1,31,31);
    rect(rectX+165,rectY+1,31,31);
    rect(rectX+198,rectY+1,31,31);
    rect(rectX+231,rectY+1,31,31);
    rect(rectX+264,rectY+1,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1,29,29);
    //}
    //}
    // the 2{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+33,33,33);
    rect(rectX+31,rectY+-1+33,33,33);
    rect(rectX+64,rectY+-1+33,33,33);
    rect(rectX+97,rectY+-1+33,33,33);
    rect(rectX+130,rectY+-1+33,33,33);
    rect(rectX+163,rectY+-1+33,33,33);
    rect(rectX+196,rectY+-1+33,33,33);
    rect(rectX+229,rectY-+1+33,33,33);
    rect(rectX+262,rectY-+1+33,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+33,31,31);
    rect(rectX+31,rectY-1+33,31,31);
    rect(rectX+64,rectY-1+33,31,31);
    rect(rectX+97,rectY-1+33,31,31);
    rect(rectX+130,rectY-1+33,31,31);
    rect(rectX+163,rectY-1+33,31,31);
    rect(rectX+196,rectY-1+33,31,31);
    rect(rectX+229,rectY-1+33,31,31);
    rect(rectX+262,rectY-1+33,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+33,31,31);
    rect(rectX+33,rectY+1+33,31,31);
    rect(rectX+66,rectY+1+33,31,31);
    rect(rectX+99,rectY+1+33,31,31);
    rect(rectX+132,rectY+1+33,31,31);
    rect(rectX+165,rectY+1+33,31,31);
    rect(rectX+198,rectY+1+33,31,31);
    rect(rectX+231,rectY+1+33,31,31);
    rect(rectX+264,rectY+1+33,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+33,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+33,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+33,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+33,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+33,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+33,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+33,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+33,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+33,29,29);
    //}
    //}
    // the 3{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+66,33,33);
    rect(rectX+31,rectY+-1+66,33,33);
    rect(rectX+64,rectY+-1+66,33,33);
    rect(rectX+97,rectY+-1+66,33,33);
    rect(rectX+130,rectY+-1+66,33,33);
    rect(rectX+163,rectY+-1+66,33,33);
    rect(rectX+196,rectY+-1+66,33,33);
    rect(rectX+229,rectY-+1+66,33,33);
    rect(rectX+262,rectY-+1+66,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+66,31,31);
    rect(rectX+31,rectY-1+66,31,31);
    rect(rectX+64,rectY-1+66,31,31);
    rect(rectX+97,rectY-1+66,31,31);
    rect(rectX+130,rectY-1+66,31,31);
    rect(rectX+163,rectY-1+66,31,31);
    rect(rectX+196,rectY-1+66,31,31);
    rect(rectX+229,rectY-1+66,31,31);
    rect(rectX+262,rectY-1+66,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+66,31,31);
    rect(rectX+33,rectY+1+66,31,31);
    rect(rectX+66,rectY+1+66,31,31);
    rect(rectX+99,rectY+1+66,31,31);
    rect(rectX+132,rectY+1+66,31,31);
    rect(rectX+165,rectY+1+66,31,31);
    rect(rectX+198,rectY+1+66,31,31);
    rect(rectX+231,rectY+1+66,31,31);
    rect(rectX+264,rectY+1+66,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+66,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+66,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+66,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+66,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+66,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+66,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+66,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+66,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+66,29,29);
    //}
    //}
    
    // the 1{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+122,33,33);
    rect(rectX+31,rectY+-1+122,33,33);
    rect(rectX+64,rectY+-1+122,33,33);
    rect(rectX+97,rectY+-1+122,33,33);
    rect(rectX+130,rectY+-1+122,33,33);
    rect(rectX+163,rectY+-1+122,33,33);
    rect(rectX+196,rectY+-1+122,33,33);
    rect(rectX+229,rectY-+1+122,33,33);
    rect(rectX+262,rectY-+1+122,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+122,31,31);
    rect(rectX+31,rectY-1+122,31,31);
    rect(rectX+64,rectY-1+122,31,31);
    rect(rectX+97,rectY-1+122,31,31);
    rect(rectX+130,rectY-1+122,31,31);
    rect(rectX+163,rectY-1+122,31,31);
    rect(rectX+196,rectY-1+122,31,31);
    rect(rectX+229,rectY-1+122,31,31);
    rect(rectX+262,rectY-1+122,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+122,31,31);
    rect(rectX+33,rectY+1+122,31,31);
    rect(rectX+66,rectY+1+122,31,31);
    rect(rectX+99,rectY+1+122,31,31);
    rect(rectX+132,rectY+1+122,31,31);
    rect(rectX+165,rectY+1+122,31,31);
    rect(rectX+198,rectY+1+122,31,31);
    rect(rectX+231,rectY+1+122,31,31);
    rect(rectX+264,rectY+1+122,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+122,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+122,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+122,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+122,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+122,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+122,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+122,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+122,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+122,29,29);
    //}
    //}
    // the 2{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+155,33,33);
    rect(rectX+31,rectY+-1+155,33,33);
    rect(rectX+64,rectY+-1+155,33,33);
    rect(rectX+97,rectY+-1+155,33,33);
    rect(rectX+130,rectY+-1+155,33,33);
    rect(rectX+163,rectY+-1+155,33,33);
    rect(rectX+196,rectY+-1+155,33,33);
    rect(rectX+229,rectY-+1+155,33,33);
    rect(rectX+262,rectY-+1+155,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+155,31,31);
    rect(rectX+31,rectY-1+155,31,31);
    rect(rectX+64,rectY-1+155,31,31);
    rect(rectX+97,rectY-1+155,31,31);
    rect(rectX+130,rectY-1+155,31,31);
    rect(rectX+163,rectY-1+155,31,31);
    rect(rectX+196,rectY-1+155,31,31);
    rect(rectX+229,rectY-1+155,31,31);
    rect(rectX+262,rectY-1+155,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+155,31,31);
    rect(rectX+33,rectY+1+155,31,31);
    rect(rectX+66,rectY+1+155,31,31);
    rect(rectX+99,rectY+1+155,31,31);
    rect(rectX+132,rectY+1+155,31,31);
    rect(rectX+165,rectY+1+155,31,31);
    rect(rectX+198,rectY+1+155,31,31);
    rect(rectX+231,rectY+1+155,31,31);
    rect(rectX+264,rectY+1+155,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+155,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+155,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+155,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+155,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+155,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+155,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+155,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+155,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+155,29,29);
    //}
    //}
    // the 3{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+188,33,33);
    rect(rectX+31,rectY+-1+188,33,33);
    rect(rectX+64,rectY+-1+188,33,33);
    rect(rectX+97,rectY+-1+188,33,33);
    rect(rectX+130,rectY+-1+188,33,33);
    rect(rectX+163,rectY+-1+188,33,33);
    rect(rectX+196,rectY+-1+188,33,33);
    rect(rectX+229,rectY-+1+188,33,33);
    rect(rectX+262,rectY-+1+188,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+188,31,31);
    rect(rectX+31,rectY-1+188,31,31);
    rect(rectX+64,rectY-1+188,31,31);
    rect(rectX+97,rectY-1+188,31,31);
    rect(rectX+130,rectY-1+188,31,31);
    rect(rectX+163,rectY-1+188,31,31);
    rect(rectX+196,rectY-1+188,31,31);
    rect(rectX+229,rectY-1+188,31,31);
    rect(rectX+262,rectY-1+188,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+188,31,31);
    rect(rectX+33,rectY+1+188,31,31);
    rect(rectX+66,rectY+1+188,31,31);
    rect(rectX+99,rectY+1+188,31,31);
    rect(rectX+132,rectY+1+188,31,31);
    rect(rectX+165,rectY+1+188,31,31);
    rect(rectX+198,rectY+1+188,31,31);
    rect(rectX+231,rectY+1+188,31,31);
    rect(rectX+264,rectY+1+188,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+188,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+188,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+188,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+188,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+188,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+188,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+188,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+188,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+188,29,29);
    //}
    //}
    // the 4{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+229,33,33);
    rect(rectX+31,rectY+-1+229,33,33);
    rect(rectX+64,rectY+-1+229,33,33);
    rect(rectX+97,rectY+-1+229,33,33);
    rect(rectX+130,rectY+-1+229,33,33);
    rect(rectX+163,rectY+-1+229,33,33);
    rect(rectX+196,rectY+-1+229,33,33);
    rect(rectX+229,rectY-+1+229,33,33);
    rect(rectX+262,rectY-+1+229,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+229,31,31);
    rect(rectX+31,rectY-1+229,31,31);
    rect(rectX+64,rectY-1+229,31,31);
    rect(rectX+97,rectY-1+229,31,31);
    rect(rectX+130,rectY-1+229,31,31);
    rect(rectX+163,rectY-1+229,31,31);
    rect(rectX+196,rectY-1+229,31,31);
    rect(rectX+229,rectY-1+229,31,31);
    rect(rectX+262,rectY-1+229,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+229,31,31);
    rect(rectX+33,rectY+1+229,31,31);
    rect(rectX+66,rectY+1+229,31,31);
    rect(rectX+99,rectY+1+229,31,31);
    rect(rectX+132,rectY+1+229,31,31);
    rect(rectX+165,rectY+1+229,31,31);
    rect(rectX+198,rectY+1+229,31,31);
    rect(rectX+231,rectY+1+229,31,31);
    rect(rectX+264,rectY+1+229,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+229,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+229,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+229,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+229,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+229,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+229,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+229,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+229,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+229,29,29);
    //}
    //}



};
}
    
if(mouseX>=215&&mouseX<=355&&mouseY>=125&&mouseY<=264&&mouseIsPressed){Mode="P6";}
if(Mode==="P6"){
fill(0, 0, 0,150);
rect(0,0,400,400);

draw= function() {
    // thebigrect{
    var BigRectX = 38;
    var BigRectY = 60;
    noStroke();
    fill(209, 209, 209);
    rect(BigRectX+1,BigRectY-2,323,304);
    fill(94, 94, 94);
    rect(BigRectX+3,BigRectY+1,324,304);
    fill(255, 255, 255);
    rect(BigRectX-1,BigRectY-4,323,304);
    fill(209, 209, 209);
    rect(BigRectX+4,BigRectY+1,318,299);
    //}
    // thetext{
    var textX = 44;
    var textY = 69;
    var text3X = -100;
    var text3Y = 69;
    var text1X = -18;
    var text1Y = 192;
    // var 1{
    stroke(33, 33, 33);
    rect(textX+74,textY,1,9);
    rect(textX+2+74,textY-2,5,1);
    rect(textX+2+74,textY+10,5,1);
    rect(textX+8+74,textY+8,1,1);
    rect(textX+8+74,textY,1,1);
    
    rect(textX+86,textY-2,1,13);
    rect(textX+8+80,textY+4,1,1);
    rect(textX+90,textY+2,3,1);
    rect(textX+63+31,textY+4,1,7);
    
    rect(textX+98,textY+4,1,5);
    rect(textX+100,textY+2,5,1);
    rect(textX+106,textY+4,1,1);
    rect(textX+100,textY+6,7,1);
    rect(textX+100,textY+10,7,1);
    
    rect(textX+24+86,textY+4,1,1);
    rect(textX+26+86,textY+2,6,1);
    rect(textX+26+86,textY+6,4,1);
    rect(textX+31+86,textY+8,1,1);
    rect(textX+24+86,textY+10,6,1);
    
    rect(textX+37+86,textY-2,1,11);
    rect(textX+35+86,textY+2,5,1);
    rect(textX+39+86,textY+10,1,1);
    
    //}
    // var 2{
    rect(text1X+75,text1Y,1,9);
    rect(text1X+2+71,text1Y-1,5,1);
    rect(text1X+2+71,text1Y+10,5,1);
    
    rect(text1X+89,text1Y+4,1,7);
    rect(text1X+83,text1Y+2,5,1);
    rect(text1X+81,text1Y+2,1,9);
    
    rect(text1X+93,text1Y+2,1,5);
    rect(text1X+101,text1Y+2,1,5);
    rect(text1X+95,text1Y+8,1,1);
    rect(text1X+97,text1Y+10,1,1);
    rect(text1X+99,text1Y+8,1,1);
    
    rect(text1X+98+7,text1Y+4,1,5);
    rect(text1X+100+7,text1Y+2,5,1);
    rect(text1X+106+7,text1Y+4,1,1);
    rect(text1X+100+7,text1Y+6,7,1);
    rect(text1X+100+7,text1Y+10,7,1);
    
    rect(text1X+89+36,text1Y+4,1,7);
    rect(text1X+83+36,text1Y+2,5,1);
    rect(text1X+81+36,text1Y+2,1,9);
    
    rect(text1X+37+94,text1Y-2,1,11);
    rect(text1X+35+94,text1Y+2,5,1);
    rect(text1X+39+94,text1Y+10,1,1);
    
    rect(text1X+139,text1Y+10,5,1);
    rect(text1X+137,text1Y+4,1,5);
    rect(text1X+139,text1Y+2,5,1);
    rect(text1X+145,text1Y+4,1,5);
    
    rect(text1X+152,text1Y+4,1,1);
    rect(text1X+150,text1Y+2,1,9);
    rect(text1X+154,text1Y+2,3,1);
    rect(text1X+158,text1Y+4,1,1);
    
    rect(text1X+164,text1Y+8,5,1);
    rect(text1X+162,text1Y+2,1,5);
    rect(text1X+170,text1Y+2,1,9);
    rect(text1X+163,text1Y+12,6,1);
    //}
    // var 3{
    rect(text3X+154,text3Y-2,1,13);
    rect(text3X+82+74,text3Y-2,6,1);
    rect(text3X+82+74,text3Y+10,6,1);
    rect(text3X+82+74,text3Y+2,3,1);
    
    rect(text3X+173,text3Y+4,1,7);
    rect(text3X+167,text3Y+2,5,1);
    rect(text3X+165,text3Y+2,1,9);
    
    rect(text3X+177,text3Y+4,1,5);
    rect(text3X+179,text3Y+2,3,1);
    rect(text3X+183,text3Y+4,1,1);
    rect(text3X+179,text3Y+10,5,1);
    rect(text3X+185,text3Y-2,1,13);
    
    rect(text3X+189,text3Y+4,1,5);
    rect(text3X+191,text3Y+2,5,1);
    rect(text3X+197,text3Y+4,1,1);
    rect(text3X+191,text3Y+6,7,1);
    rect(text3X+191,text3Y+10,7,1);
    
    rect(text3X+152+51,text3Y+4,1,1);
    rect(text3X+150+51,text3Y+2,1,9);
    rect(text3X+154+51,text3Y+2,3,1);
    rect(text3X+158+51,text3Y+4,1,1);
    //}
    //}
    
    var rectX = 54;
    var rectY = 88;
    // the 1{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1,33,33);
    rect(rectX+31,rectY+-1,33,33);
    rect(rectX+64,rectY+-1,33,33);
    rect(rectX+97,rectY+-1,33,33);
    rect(rectX+130,rectY+-1,33,33);
    rect(rectX+163,rectY+-1,33,33);
    rect(rectX+196,rectY+-1,33,33);
    rect(rectX+229,rectY-+1,33,33);
    rect(rectX+262,rectY-+1,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1,31,31);
    rect(rectX+31,rectY-1,31,31);
    rect(rectX+64,rectY-1,31,31);
    rect(rectX+97,rectY-1,31,31);
    rect(rectX+130,rectY-1,31,31);
    rect(rectX+163,rectY-1,31,31);
    rect(rectX+196,rectY-1,31,31);
    rect(rectX+229,rectY-1,31,31);
    rect(rectX+262,rectY-1,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1,31,31);
    rect(rectX+33,rectY+1,31,31);
    rect(rectX+66,rectY+1,31,31);
    rect(rectX+99,rectY+1,31,31);
    rect(rectX+132,rectY+1,31,31);
    rect(rectX+165,rectY+1,31,31);
    rect(rectX+198,rectY+1,31,31);
    rect(rectX+231,rectY+1,31,31);
    rect(rectX+264,rectY+1,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1,29,29);
    //}
    //}
    // the 2{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+33,33,33);
    rect(rectX+31,rectY+-1+33,33,33);
    rect(rectX+64,rectY+-1+33,33,33);
    rect(rectX+97,rectY+-1+33,33,33);
    rect(rectX+130,rectY+-1+33,33,33);
    rect(rectX+163,rectY+-1+33,33,33);
    rect(rectX+196,rectY+-1+33,33,33);
    rect(rectX+229,rectY-+1+33,33,33);
    rect(rectX+262,rectY-+1+33,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+33,31,31);
    rect(rectX+31,rectY-1+33,31,31);
    rect(rectX+64,rectY-1+33,31,31);
    rect(rectX+97,rectY-1+33,31,31);
    rect(rectX+130,rectY-1+33,31,31);
    rect(rectX+163,rectY-1+33,31,31);
    rect(rectX+196,rectY-1+33,31,31);
    rect(rectX+229,rectY-1+33,31,31);
    rect(rectX+262,rectY-1+33,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+33,31,31);
    rect(rectX+33,rectY+1+33,31,31);
    rect(rectX+66,rectY+1+33,31,31);
    rect(rectX+99,rectY+1+33,31,31);
    rect(rectX+132,rectY+1+33,31,31);
    rect(rectX+165,rectY+1+33,31,31);
    rect(rectX+198,rectY+1+33,31,31);
    rect(rectX+231,rectY+1+33,31,31);
    rect(rectX+264,rectY+1+33,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+33,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+33,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+33,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+33,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+33,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+33,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+33,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+33,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+33,29,29);
    //}
    //}
    // the 3{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+66,33,33);
    rect(rectX+31,rectY+-1+66,33,33);
    rect(rectX+64,rectY+-1+66,33,33);
    rect(rectX+97,rectY+-1+66,33,33);
    rect(rectX+130,rectY+-1+66,33,33);
    rect(rectX+163,rectY+-1+66,33,33);
    rect(rectX+196,rectY+-1+66,33,33);
    rect(rectX+229,rectY-+1+66,33,33);
    rect(rectX+262,rectY-+1+66,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+66,31,31);
    rect(rectX+31,rectY-1+66,31,31);
    rect(rectX+64,rectY-1+66,31,31);
    rect(rectX+97,rectY-1+66,31,31);
    rect(rectX+130,rectY-1+66,31,31);
    rect(rectX+163,rectY-1+66,31,31);
    rect(rectX+196,rectY-1+66,31,31);
    rect(rectX+229,rectY-1+66,31,31);
    rect(rectX+262,rectY-1+66,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+66,31,31);
    rect(rectX+33,rectY+1+66,31,31);
    rect(rectX+66,rectY+1+66,31,31);
    rect(rectX+99,rectY+1+66,31,31);
    rect(rectX+132,rectY+1+66,31,31);
    rect(rectX+165,rectY+1+66,31,31);
    rect(rectX+198,rectY+1+66,31,31);
    rect(rectX+231,rectY+1+66,31,31);
    rect(rectX+264,rectY+1+66,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+66,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+66,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+66,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+66,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+66,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+66,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+66,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+66,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+66,29,29);
    //}
    //}
    
    // the 1{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+122,33,33);
    rect(rectX+31,rectY+-1+122,33,33);
    rect(rectX+64,rectY+-1+122,33,33);
    rect(rectX+97,rectY+-1+122,33,33);
    rect(rectX+130,rectY+-1+122,33,33);
    rect(rectX+163,rectY+-1+122,33,33);
    rect(rectX+196,rectY+-1+122,33,33);
    rect(rectX+229,rectY-+1+122,33,33);
    rect(rectX+262,rectY-+1+122,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+122,31,31);
    rect(rectX+31,rectY-1+122,31,31);
    rect(rectX+64,rectY-1+122,31,31);
    rect(rectX+97,rectY-1+122,31,31);
    rect(rectX+130,rectY-1+122,31,31);
    rect(rectX+163,rectY-1+122,31,31);
    rect(rectX+196,rectY-1+122,31,31);
    rect(rectX+229,rectY-1+122,31,31);
    rect(rectX+262,rectY-1+122,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+122,31,31);
    rect(rectX+33,rectY+1+122,31,31);
    rect(rectX+66,rectY+1+122,31,31);
    rect(rectX+99,rectY+1+122,31,31);
    rect(rectX+132,rectY+1+122,31,31);
    rect(rectX+165,rectY+1+122,31,31);
    rect(rectX+198,rectY+1+122,31,31);
    rect(rectX+231,rectY+1+122,31,31);
    rect(rectX+264,rectY+1+122,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+122,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+122,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+122,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+122,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+122,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+122,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+122,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+122,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+122,29,29);
    //}
    //}
    // the 2{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+155,33,33);
    rect(rectX+31,rectY+-1+155,33,33);
    rect(rectX+64,rectY+-1+155,33,33);
    rect(rectX+97,rectY+-1+155,33,33);
    rect(rectX+130,rectY+-1+155,33,33);
    rect(rectX+163,rectY+-1+155,33,33);
    rect(rectX+196,rectY+-1+155,33,33);
    rect(rectX+229,rectY-+1+155,33,33);
    rect(rectX+262,rectY-+1+155,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+155,31,31);
    rect(rectX+31,rectY-1+155,31,31);
    rect(rectX+64,rectY-1+155,31,31);
    rect(rectX+97,rectY-1+155,31,31);
    rect(rectX+130,rectY-1+155,31,31);
    rect(rectX+163,rectY-1+155,31,31);
    rect(rectX+196,rectY-1+155,31,31);
    rect(rectX+229,rectY-1+155,31,31);
    rect(rectX+262,rectY-1+155,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+155,31,31);
    rect(rectX+33,rectY+1+155,31,31);
    rect(rectX+66,rectY+1+155,31,31);
    rect(rectX+99,rectY+1+155,31,31);
    rect(rectX+132,rectY+1+155,31,31);
    rect(rectX+165,rectY+1+155,31,31);
    rect(rectX+198,rectY+1+155,31,31);
    rect(rectX+231,rectY+1+155,31,31);
    rect(rectX+264,rectY+1+155,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+155,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+155,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+155,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+155,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+155,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+155,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+155,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+155,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+155,29,29);
    //}
    //}
    // the 3{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+188,33,33);
    rect(rectX+31,rectY+-1+188,33,33);
    rect(rectX+64,rectY+-1+188,33,33);
    rect(rectX+97,rectY+-1+188,33,33);
    rect(rectX+130,rectY+-1+188,33,33);
    rect(rectX+163,rectY+-1+188,33,33);
    rect(rectX+196,rectY+-1+188,33,33);
    rect(rectX+229,rectY-+1+188,33,33);
    rect(rectX+262,rectY-+1+188,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+188,31,31);
    rect(rectX+31,rectY-1+188,31,31);
    rect(rectX+64,rectY-1+188,31,31);
    rect(rectX+97,rectY-1+188,31,31);
    rect(rectX+130,rectY-1+188,31,31);
    rect(rectX+163,rectY-1+188,31,31);
    rect(rectX+196,rectY-1+188,31,31);
    rect(rectX+229,rectY-1+188,31,31);
    rect(rectX+262,rectY-1+188,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+188,31,31);
    rect(rectX+33,rectY+1+188,31,31);
    rect(rectX+66,rectY+1+188,31,31);
    rect(rectX+99,rectY+1+188,31,31);
    rect(rectX+132,rectY+1+188,31,31);
    rect(rectX+165,rectY+1+188,31,31);
    rect(rectX+198,rectY+1+188,31,31);
    rect(rectX+231,rectY+1+188,31,31);
    rect(rectX+264,rectY+1+188,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+188,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+188,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+188,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+188,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+188,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+188,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+188,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+188,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+188,29,29);
    //}
    //}
    // the 4{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+229,33,33);
    rect(rectX+31,rectY+-1+229,33,33);
    rect(rectX+64,rectY+-1+229,33,33);
    rect(rectX+97,rectY+-1+229,33,33);
    rect(rectX+130,rectY+-1+229,33,33);
    rect(rectX+163,rectY+-1+229,33,33);
    rect(rectX+196,rectY+-1+229,33,33);
    rect(rectX+229,rectY-+1+229,33,33);
    rect(rectX+262,rectY-+1+229,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+229,31,31);
    rect(rectX+31,rectY-1+229,31,31);
    rect(rectX+64,rectY-1+229,31,31);
    rect(rectX+97,rectY-1+229,31,31);
    rect(rectX+130,rectY-1+229,31,31);
    rect(rectX+163,rectY-1+229,31,31);
    rect(rectX+196,rectY-1+229,31,31);
    rect(rectX+229,rectY-1+229,31,31);
    rect(rectX+262,rectY-1+229,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+229,31,31);
    rect(rectX+33,rectY+1+229,31,31);
    rect(rectX+66,rectY+1+229,31,31);
    rect(rectX+99,rectY+1+229,31,31);
    rect(rectX+132,rectY+1+229,31,31);
    rect(rectX+165,rectY+1+229,31,31);
    rect(rectX+198,rectY+1+229,31,31);
    rect(rectX+231,rectY+1+229,31,31);
    rect(rectX+264,rectY+1+229,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+229,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+229,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+229,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+229,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+229,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+229,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+229,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+229,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+229,29,29);
    //}
    //}

};
}

if(mouseX>=btuhX+24&&mouseX<=btuhX+48&&mouseY>=bruhY-11&&mouseY<=bruhY+13&&mouseIsPressed){Mode="P7";}
if(Mode==="P7"){
    
}

strokeWeight(1);
stroke(255, 255, 255);
line(mouseX-6, mouseY, mouseX+6,mouseY);
line(mouseX, mouseY-6, mouseX,mouseY+6);


};
}

strokeWeight(1);
stroke(255, 255, 255);
line(mouseX-6, mouseY, mouseX+6,mouseY);
line(mouseX, mouseY-6, mouseX,mouseY+6);


if(mouseX>=39&&mouseX<=179&&mouseY>=125&&mouseY<=264&&mouseIsPressed){Mode="P2";}
if(Mode==="P2"){
noStroke();
fill(0, 0, 0,190);
rect(0,0,400,400);
draw= function() {
    // thebigrect{
    var BigRectX = 38;
    var BigRectY = 60;
    noStroke();
    fill(209, 209, 209);
    rect(BigRectX+1,BigRectY-2,323,304);
    fill(94, 94, 94);
    rect(BigRectX+3,BigRectY+1,324,304);
    fill(255, 255, 255);
    rect(BigRectX-1,BigRectY-4,323,304);
    fill(209, 209, 209);
    rect(BigRectX+4,BigRectY+1,318,299);
    //}
    // thetext{
    var textX = -19;
    var textY = 69;
    var text1X = -19;
    var text1Y = 192;
    // var 1{
    stroke(33, 33, 33);
    rect(textX+74,textY,1,9);
    rect(textX+2+74,textY-2,5,1);
    rect(textX+2+74,textY+10,5,1);
    rect(textX+8+74,textY+8,1,1);
    rect(textX+8+74,textY,1,1);
    
    rect(textX+86,textY-2,1,13);
    rect(textX+8+80,textY+4,1,1);
    rect(textX+90,textY+2,3,1);
    rect(textX+63+31,textY+4,1,7);
    
    rect(textX+98,textY+4,1,5);
    rect(textX+100,textY+2,5,1);
    rect(textX+106,textY+4,1,1);
    rect(textX+100,textY+6,7,1);
    rect(textX+100,textY+10,7,1);
    
    rect(textX+24+86,textY+4,1,1);
    rect(textX+26+86,textY+2,6,1);
    rect(textX+26+86,textY+6,4,1);
    rect(textX+31+86,textY+8,1,1);
    rect(textX+24+86,textY+10,6,1);
    
    rect(textX+37+86,textY-2,1,11);
    rect(textX+35+86,textY+2,5,1);
    rect(textX+39+86,textY+10,1,1);
    
    //}
    // var 1{
    rect(text1X+75,text1Y,1,9);
    rect(text1X+2+71,text1Y-1,5,1);
    rect(text1X+2+71,text1Y+10,5,1);
    
    rect(text1X+89,text1Y+4,1,7);
    rect(text1X+83,text1Y+2,5,1);
    rect(text1X+81,text1Y+2,1,9);
    
    rect(text1X+93,text1Y+2,1,5);
    rect(text1X+101,text1Y+2,1,5);
    rect(text1X+95,text1Y+8,1,1);
    rect(text1X+97,text1Y+10,1,1);
    rect(text1X+99,text1Y+8,1,1);
    
    rect(text1X+98+7,text1Y+4,1,5);
    rect(text1X+100+7,text1Y+2,5,1);
    rect(text1X+106+7,text1Y+4,1,1);
    rect(text1X+100+7,text1Y+6,7,1);
    rect(text1X+100+7,text1Y+10,7,1);
    
    rect(text1X+89+36,text1Y+4,1,7);
    rect(text1X+83+36,text1Y+2,5,1);
    rect(text1X+81+36,text1Y+2,1,9);
    
    rect(text1X+37+94,text1Y-2,1,11);
    rect(text1X+35+94,text1Y+2,5,1);
    rect(text1X+39+94,text1Y+10,1,1);
    
    rect(text1X+139,text1Y+10,5,1);
    rect(text1X+137,text1Y+4,1,5);
    rect(text1X+139,text1Y+2,5,1);
    rect(text1X+145,text1Y+4,1,5);
    
    rect(text1X+152,text1Y+4,1,1);
    rect(text1X+150,text1Y+2,1,9);
    rect(text1X+154,text1Y+2,3,1);
    rect(text1X+158,text1Y+4,1,1);
    
    rect(text1X+164,text1Y+8,5,1);
    rect(text1X+162,text1Y+2,1,5);
    rect(text1X+170,text1Y+2,1,9);
    rect(text1X+163,text1Y+12,6,1);
    //}
    //}
    
    var rectX = 54;
    var rectY = 88;
    // the 1{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1,33,33);
    rect(rectX+31,rectY+-1,33,33);
    rect(rectX+64,rectY+-1,33,33);
    rect(rectX+97,rectY+-1,33,33);
    rect(rectX+130,rectY+-1,33,33);
    rect(rectX+163,rectY+-1,33,33);
    rect(rectX+196,rectY+-1,33,33);
    rect(rectX+229,rectY-+1,33,33);
    rect(rectX+262,rectY-+1,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1,31,31);
    rect(rectX+31,rectY-1,31,31);
    rect(rectX+64,rectY-1,31,31);
    rect(rectX+97,rectY-1,31,31);
    rect(rectX+130,rectY-1,31,31);
    rect(rectX+163,rectY-1,31,31);
    rect(rectX+196,rectY-1,31,31);
    rect(rectX+229,rectY-1,31,31);
    rect(rectX+262,rectY-1,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1,31,31);
    rect(rectX+33,rectY+1,31,31);
    rect(rectX+66,rectY+1,31,31);
    rect(rectX+99,rectY+1,31,31);
    rect(rectX+132,rectY+1,31,31);
    rect(rectX+165,rectY+1,31,31);
    rect(rectX+198,rectY+1,31,31);
    rect(rectX+231,rectY+1,31,31);
    rect(rectX+264,rectY+1,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1,29,29);
    //}
    //}
    // the 2{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+33,33,33);
    rect(rectX+31,rectY+-1+33,33,33);
    rect(rectX+64,rectY+-1+33,33,33);
    rect(rectX+97,rectY+-1+33,33,33);
    rect(rectX+130,rectY+-1+33,33,33);
    rect(rectX+163,rectY+-1+33,33,33);
    rect(rectX+196,rectY+-1+33,33,33);
    rect(rectX+229,rectY-+1+33,33,33);
    rect(rectX+262,rectY-+1+33,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+33,31,31);
    rect(rectX+31,rectY-1+33,31,31);
    rect(rectX+64,rectY-1+33,31,31);
    rect(rectX+97,rectY-1+33,31,31);
    rect(rectX+130,rectY-1+33,31,31);
    rect(rectX+163,rectY-1+33,31,31);
    rect(rectX+196,rectY-1+33,31,31);
    rect(rectX+229,rectY-1+33,31,31);
    rect(rectX+262,rectY-1+33,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+33,31,31);
    rect(rectX+33,rectY+1+33,31,31);
    rect(rectX+66,rectY+1+33,31,31);
    rect(rectX+99,rectY+1+33,31,31);
    rect(rectX+132,rectY+1+33,31,31);
    rect(rectX+165,rectY+1+33,31,31);
    rect(rectX+198,rectY+1+33,31,31);
    rect(rectX+231,rectY+1+33,31,31);
    rect(rectX+264,rectY+1+33,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+33,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+33,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+33,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+33,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+33,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+33,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+33,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+33,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+33,29,29);
    //}
    //}
    // the 3{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+66,33,33);
    rect(rectX+31,rectY+-1+66,33,33);
    rect(rectX+64,rectY+-1+66,33,33);
    rect(rectX+97,rectY+-1+66,33,33);
    rect(rectX+130,rectY+-1+66,33,33);
    rect(rectX+163,rectY+-1+66,33,33);
    rect(rectX+196,rectY+-1+66,33,33);
    rect(rectX+229,rectY-+1+66,33,33);
    rect(rectX+262,rectY-+1+66,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+66,31,31);
    rect(rectX+31,rectY-1+66,31,31);
    rect(rectX+64,rectY-1+66,31,31);
    rect(rectX+97,rectY-1+66,31,31);
    rect(rectX+130,rectY-1+66,31,31);
    rect(rectX+163,rectY-1+66,31,31);
    rect(rectX+196,rectY-1+66,31,31);
    rect(rectX+229,rectY-1+66,31,31);
    rect(rectX+262,rectY-1+66,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+66,31,31);
    rect(rectX+33,rectY+1+66,31,31);
    rect(rectX+66,rectY+1+66,31,31);
    rect(rectX+99,rectY+1+66,31,31);
    rect(rectX+132,rectY+1+66,31,31);
    rect(rectX+165,rectY+1+66,31,31);
    rect(rectX+198,rectY+1+66,31,31);
    rect(rectX+231,rectY+1+66,31,31);
    rect(rectX+264,rectY+1+66,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+66,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+66,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+66,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+66,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+66,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+66,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+66,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+66,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+66,29,29);
    //}
    //}
    
    // the 1{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+122,33,33);
    rect(rectX+31,rectY+-1+122,33,33);
    rect(rectX+64,rectY+-1+122,33,33);
    rect(rectX+97,rectY+-1+122,33,33);
    rect(rectX+130,rectY+-1+122,33,33);
    rect(rectX+163,rectY+-1+122,33,33);
    rect(rectX+196,rectY+-1+122,33,33);
    rect(rectX+229,rectY-+1+122,33,33);
    rect(rectX+262,rectY-+1+122,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+122,31,31);
    rect(rectX+31,rectY-1+122,31,31);
    rect(rectX+64,rectY-1+122,31,31);
    rect(rectX+97,rectY-1+122,31,31);
    rect(rectX+130,rectY-1+122,31,31);
    rect(rectX+163,rectY-1+122,31,31);
    rect(rectX+196,rectY-1+122,31,31);
    rect(rectX+229,rectY-1+122,31,31);
    rect(rectX+262,rectY-1+122,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+122,31,31);
    rect(rectX+33,rectY+1+122,31,31);
    rect(rectX+66,rectY+1+122,31,31);
    rect(rectX+99,rectY+1+122,31,31);
    rect(rectX+132,rectY+1+122,31,31);
    rect(rectX+165,rectY+1+122,31,31);
    rect(rectX+198,rectY+1+122,31,31);
    rect(rectX+231,rectY+1+122,31,31);
    rect(rectX+264,rectY+1+122,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+122,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+122,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+122,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+122,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+122,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+122,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+122,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+122,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+122,29,29);
    //}
    //}
    // the 2{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+155,33,33);
    rect(rectX+31,rectY+-1+155,33,33);
    rect(rectX+64,rectY+-1+155,33,33);
    rect(rectX+97,rectY+-1+155,33,33);
    rect(rectX+130,rectY+-1+155,33,33);
    rect(rectX+163,rectY+-1+155,33,33);
    rect(rectX+196,rectY+-1+155,33,33);
    rect(rectX+229,rectY-+1+155,33,33);
    rect(rectX+262,rectY-+1+155,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+155,31,31);
    rect(rectX+31,rectY-1+155,31,31);
    rect(rectX+64,rectY-1+155,31,31);
    rect(rectX+97,rectY-1+155,31,31);
    rect(rectX+130,rectY-1+155,31,31);
    rect(rectX+163,rectY-1+155,31,31);
    rect(rectX+196,rectY-1+155,31,31);
    rect(rectX+229,rectY-1+155,31,31);
    rect(rectX+262,rectY-1+155,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+155,31,31);
    rect(rectX+33,rectY+1+155,31,31);
    rect(rectX+66,rectY+1+155,31,31);
    rect(rectX+99,rectY+1+155,31,31);
    rect(rectX+132,rectY+1+155,31,31);
    rect(rectX+165,rectY+1+155,31,31);
    rect(rectX+198,rectY+1+155,31,31);
    rect(rectX+231,rectY+1+155,31,31);
    rect(rectX+264,rectY+1+155,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+155,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+155,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+155,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+155,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+155,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+155,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+155,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+155,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+155,29,29);
    //}
    //}
    // the 3{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+188,33,33);
    rect(rectX+31,rectY+-1+188,33,33);
    rect(rectX+64,rectY+-1+188,33,33);
    rect(rectX+97,rectY+-1+188,33,33);
    rect(rectX+130,rectY+-1+188,33,33);
    rect(rectX+163,rectY+-1+188,33,33);
    rect(rectX+196,rectY+-1+188,33,33);
    rect(rectX+229,rectY-+1+188,33,33);
    rect(rectX+262,rectY-+1+188,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+188,31,31);
    rect(rectX+31,rectY-1+188,31,31);
    rect(rectX+64,rectY-1+188,31,31);
    rect(rectX+97,rectY-1+188,31,31);
    rect(rectX+130,rectY-1+188,31,31);
    rect(rectX+163,rectY-1+188,31,31);
    rect(rectX+196,rectY-1+188,31,31);
    rect(rectX+229,rectY-1+188,31,31);
    rect(rectX+262,rectY-1+188,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+188,31,31);
    rect(rectX+33,rectY+1+188,31,31);
    rect(rectX+66,rectY+1+188,31,31);
    rect(rectX+99,rectY+1+188,31,31);
    rect(rectX+132,rectY+1+188,31,31);
    rect(rectX+165,rectY+1+188,31,31);
    rect(rectX+198,rectY+1+188,31,31);
    rect(rectX+231,rectY+1+188,31,31);
    rect(rectX+264,rectY+1+188,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+188,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+188,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+188,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+188,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+188,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+188,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+188,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+188,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+188,29,29);
    //}
    //}
    // the 4{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+229,33,33);
    rect(rectX+31,rectY+-1+229,33,33);
    rect(rectX+64,rectY+-1+229,33,33);
    rect(rectX+97,rectY+-1+229,33,33);
    rect(rectX+130,rectY+-1+229,33,33);
    rect(rectX+163,rectY+-1+229,33,33);
    rect(rectX+196,rectY+-1+229,33,33);
    rect(rectX+229,rectY-+1+229,33,33);
    rect(rectX+262,rectY-+1+229,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+229,31,31);
    rect(rectX+31,rectY-1+229,31,31);
    rect(rectX+64,rectY-1+229,31,31);
    rect(rectX+97,rectY-1+229,31,31);
    rect(rectX+130,rectY-1+229,31,31);
    rect(rectX+163,rectY-1+229,31,31);
    rect(rectX+196,rectY-1+229,31,31);
    rect(rectX+229,rectY-1+229,31,31);
    rect(rectX+262,rectY-1+229,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+229,31,31);
    rect(rectX+33,rectY+1+229,31,31);
    rect(rectX+66,rectY+1+229,31,31);
    rect(rectX+99,rectY+1+229,31,31);
    rect(rectX+132,rectY+1+229,31,31);
    rect(rectX+165,rectY+1+229,31,31);
    rect(rectX+198,rectY+1+229,31,31);
    rect(rectX+231,rectY+1+229,31,31);
    rect(rectX+264,rectY+1+229,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+229,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+229,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+229,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+229,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+229,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+229,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+229,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+229,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+229,29,29);
    //}
    //}



};
}

if(mouseX>=215&&mouseX<=355&&mouseY>=125&&mouseY<=264&&mouseIsPressed){Mode="P3";}
if(Mode==="P3"){
noStroke();
fill(0, 0, 0,190);
rect(0,0,400,400);
draw= function() {
    // thebigrect{
    var BigRectX = 38;
    var BigRectY = 60;
    noStroke();
    fill(209, 209, 209);
    rect(BigRectX+1,BigRectY-2,323,304);
    fill(94, 94, 94);
    rect(BigRectX+3,BigRectY+1,324,304);
    fill(255, 255, 255);
    rect(BigRectX-1,BigRectY-4,323,304);
    fill(209, 209, 209);
    rect(BigRectX+4,BigRectY+1,318,299);
    //}
    // thetext{
    var textX = 44;
    var textY = 69;
    var text3X = -100;
    var text3Y = 69;
    var text1X = -18;
    var text1Y = 192;
    // var 1{
    stroke(33, 33, 33);
    rect(textX+74,textY,1,9);
    rect(textX+2+74,textY-2,5,1);
    rect(textX+2+74,textY+10,5,1);
    rect(textX+8+74,textY+8,1,1);
    rect(textX+8+74,textY,1,1);
    
    rect(textX+86,textY-2,1,13);
    rect(textX+8+80,textY+4,1,1);
    rect(textX+90,textY+2,3,1);
    rect(textX+63+31,textY+4,1,7);
    
    rect(textX+98,textY+4,1,5);
    rect(textX+100,textY+2,5,1);
    rect(textX+106,textY+4,1,1);
    rect(textX+100,textY+6,7,1);
    rect(textX+100,textY+10,7,1);
    
    rect(textX+24+86,textY+4,1,1);
    rect(textX+26+86,textY+2,6,1);
    rect(textX+26+86,textY+6,4,1);
    rect(textX+31+86,textY+8,1,1);
    rect(textX+24+86,textY+10,6,1);
    
    rect(textX+37+86,textY-2,1,11);
    rect(textX+35+86,textY+2,5,1);
    rect(textX+39+86,textY+10,1,1);
    
    //}
    // var 2{
    rect(text1X+75,text1Y,1,9);
    rect(text1X+2+71,text1Y-1,5,1);
    rect(text1X+2+71,text1Y+10,5,1);
    
    rect(text1X+89,text1Y+4,1,7);
    rect(text1X+83,text1Y+2,5,1);
    rect(text1X+81,text1Y+2,1,9);
    
    rect(text1X+93,text1Y+2,1,5);
    rect(text1X+101,text1Y+2,1,5);
    rect(text1X+95,text1Y+8,1,1);
    rect(text1X+97,text1Y+10,1,1);
    rect(text1X+99,text1Y+8,1,1);
    
    rect(text1X+98+7,text1Y+4,1,5);
    rect(text1X+100+7,text1Y+2,5,1);
    rect(text1X+106+7,text1Y+4,1,1);
    rect(text1X+100+7,text1Y+6,7,1);
    rect(text1X+100+7,text1Y+10,7,1);
    
    rect(text1X+89+36,text1Y+4,1,7);
    rect(text1X+83+36,text1Y+2,5,1);
    rect(text1X+81+36,text1Y+2,1,9);
    
    rect(text1X+37+94,text1Y-2,1,11);
    rect(text1X+35+94,text1Y+2,5,1);
    rect(text1X+39+94,text1Y+10,1,1);
    
    rect(text1X+139,text1Y+10,5,1);
    rect(text1X+137,text1Y+4,1,5);
    rect(text1X+139,text1Y+2,5,1);
    rect(text1X+145,text1Y+4,1,5);
    
    rect(text1X+152,text1Y+4,1,1);
    rect(text1X+150,text1Y+2,1,9);
    rect(text1X+154,text1Y+2,3,1);
    rect(text1X+158,text1Y+4,1,1);
    
    rect(text1X+164,text1Y+8,5,1);
    rect(text1X+162,text1Y+2,1,5);
    rect(text1X+170,text1Y+2,1,9);
    rect(text1X+163,text1Y+12,6,1);
    //}
    // var 3{
    rect(text3X+154,text3Y-2,1,13);
    rect(text3X+82+74,text3Y-2,6,1);
    rect(text3X+82+74,text3Y+10,6,1);
    rect(text3X+82+74,text3Y+2,3,1);
    
    rect(text3X+173,text3Y+4,1,7);
    rect(text3X+167,text3Y+2,5,1);
    rect(text3X+165,text3Y+2,1,9);
    
    rect(text3X+177,text3Y+4,1,5);
    rect(text3X+179,text3Y+2,3,1);
    rect(text3X+183,text3Y+4,1,1);
    rect(text3X+179,text3Y+10,5,1);
    rect(text3X+185,text3Y-2,1,13);
    
    rect(text3X+189,text3Y+4,1,5);
    rect(text3X+191,text3Y+2,5,1);
    rect(text3X+197,text3Y+4,1,1);
    rect(text3X+191,text3Y+6,7,1);
    rect(text3X+191,text3Y+10,7,1);
    
    rect(text3X+152+51,text3Y+4,1,1);
    rect(text3X+150+51,text3Y+2,1,9);
    rect(text3X+154+51,text3Y+2,3,1);
    rect(text3X+158+51,text3Y+4,1,1);
    //}
    //}
    
    var rectX = 54;
    var rectY = 88;
    // the 1{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1,33,33);
    rect(rectX+31,rectY+-1,33,33);
    rect(rectX+64,rectY+-1,33,33);
    rect(rectX+97,rectY+-1,33,33);
    rect(rectX+130,rectY+-1,33,33);
    rect(rectX+163,rectY+-1,33,33);
    rect(rectX+196,rectY+-1,33,33);
    rect(rectX+229,rectY-+1,33,33);
    rect(rectX+262,rectY-+1,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1,31,31);
    rect(rectX+31,rectY-1,31,31);
    rect(rectX+64,rectY-1,31,31);
    rect(rectX+97,rectY-1,31,31);
    rect(rectX+130,rectY-1,31,31);
    rect(rectX+163,rectY-1,31,31);
    rect(rectX+196,rectY-1,31,31);
    rect(rectX+229,rectY-1,31,31);
    rect(rectX+262,rectY-1,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1,31,31);
    rect(rectX+33,rectY+1,31,31);
    rect(rectX+66,rectY+1,31,31);
    rect(rectX+99,rectY+1,31,31);
    rect(rectX+132,rectY+1,31,31);
    rect(rectX+165,rectY+1,31,31);
    rect(rectX+198,rectY+1,31,31);
    rect(rectX+231,rectY+1,31,31);
    rect(rectX+264,rectY+1,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87 && mouseY < 120){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1,29,29);
    //}
    //}
    // the 2{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+33,33,33);
    rect(rectX+31,rectY+-1+33,33,33);
    rect(rectX+64,rectY+-1+33,33,33);
    rect(rectX+97,rectY+-1+33,33,33);
    rect(rectX+130,rectY+-1+33,33,33);
    rect(rectX+163,rectY+-1+33,33,33);
    rect(rectX+196,rectY+-1+33,33,33);
    rect(rectX+229,rectY-+1+33,33,33);
    rect(rectX+262,rectY-+1+33,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+33,31,31);
    rect(rectX+31,rectY-1+33,31,31);
    rect(rectX+64,rectY-1+33,31,31);
    rect(rectX+97,rectY-1+33,31,31);
    rect(rectX+130,rectY-1+33,31,31);
    rect(rectX+163,rectY-1+33,31,31);
    rect(rectX+196,rectY-1+33,31,31);
    rect(rectX+229,rectY-1+33,31,31);
    rect(rectX+262,rectY-1+33,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+33,31,31);
    rect(rectX+33,rectY+1+33,31,31);
    rect(rectX+66,rectY+1+33,31,31);
    rect(rectX+99,rectY+1+33,31,31);
    rect(rectX+132,rectY+1+33,31,31);
    rect(rectX+165,rectY+1+33,31,31);
    rect(rectX+198,rectY+1+33,31,31);
    rect(rectX+231,rectY+1+33,31,31);
    rect(rectX+264,rectY+1+33,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+33,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+33,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+33,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+33,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+33,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+33,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+33,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+33,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+33 && mouseY < 120+33){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+33,29,29);
    //}
    //}
    // the 3{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+66,33,33);
    rect(rectX+31,rectY+-1+66,33,33);
    rect(rectX+64,rectY+-1+66,33,33);
    rect(rectX+97,rectY+-1+66,33,33);
    rect(rectX+130,rectY+-1+66,33,33);
    rect(rectX+163,rectY+-1+66,33,33);
    rect(rectX+196,rectY+-1+66,33,33);
    rect(rectX+229,rectY-+1+66,33,33);
    rect(rectX+262,rectY-+1+66,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+66,31,31);
    rect(rectX+31,rectY-1+66,31,31);
    rect(rectX+64,rectY-1+66,31,31);
    rect(rectX+97,rectY-1+66,31,31);
    rect(rectX+130,rectY-1+66,31,31);
    rect(rectX+163,rectY-1+66,31,31);
    rect(rectX+196,rectY-1+66,31,31);
    rect(rectX+229,rectY-1+66,31,31);
    rect(rectX+262,rectY-1+66,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+66,31,31);
    rect(rectX+33,rectY+1+66,31,31);
    rect(rectX+66,rectY+1+66,31,31);
    rect(rectX+99,rectY+1+66,31,31);
    rect(rectX+132,rectY+1+66,31,31);
    rect(rectX+165,rectY+1+66,31,31);
    rect(rectX+198,rectY+1+66,31,31);
    rect(rectX+231,rectY+1+66,31,31);
    rect(rectX+264,rectY+1+66,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+66,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+66,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+66,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+66,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+66,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+66,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+66,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+66,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+66 && mouseY < 120+66){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+66,29,29);
    //}
    //}
    
    // the 1{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+122,33,33);
    rect(rectX+31,rectY+-1+122,33,33);
    rect(rectX+64,rectY+-1+122,33,33);
    rect(rectX+97,rectY+-1+122,33,33);
    rect(rectX+130,rectY+-1+122,33,33);
    rect(rectX+163,rectY+-1+122,33,33);
    rect(rectX+196,rectY+-1+122,33,33);
    rect(rectX+229,rectY-+1+122,33,33);
    rect(rectX+262,rectY-+1+122,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+122,31,31);
    rect(rectX+31,rectY-1+122,31,31);
    rect(rectX+64,rectY-1+122,31,31);
    rect(rectX+97,rectY-1+122,31,31);
    rect(rectX+130,rectY-1+122,31,31);
    rect(rectX+163,rectY-1+122,31,31);
    rect(rectX+196,rectY-1+122,31,31);
    rect(rectX+229,rectY-1+122,31,31);
    rect(rectX+262,rectY-1+122,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+122,31,31);
    rect(rectX+33,rectY+1+122,31,31);
    rect(rectX+66,rectY+1+122,31,31);
    rect(rectX+99,rectY+1+122,31,31);
    rect(rectX+132,rectY+1+122,31,31);
    rect(rectX+165,rectY+1+122,31,31);
    rect(rectX+198,rectY+1+122,31,31);
    rect(rectX+231,rectY+1+122,31,31);
    rect(rectX+264,rectY+1+122,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+122,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+122,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+122,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+122,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+122,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+122,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+122,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+122,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+122 && mouseY < 120+122){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+122,29,29);
    //}
    //}
    // the 2{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+155,33,33);
    rect(rectX+31,rectY+-1+155,33,33);
    rect(rectX+64,rectY+-1+155,33,33);
    rect(rectX+97,rectY+-1+155,33,33);
    rect(rectX+130,rectY+-1+155,33,33);
    rect(rectX+163,rectY+-1+155,33,33);
    rect(rectX+196,rectY+-1+155,33,33);
    rect(rectX+229,rectY-+1+155,33,33);
    rect(rectX+262,rectY-+1+155,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+155,31,31);
    rect(rectX+31,rectY-1+155,31,31);
    rect(rectX+64,rectY-1+155,31,31);
    rect(rectX+97,rectY-1+155,31,31);
    rect(rectX+130,rectY-1+155,31,31);
    rect(rectX+163,rectY-1+155,31,31);
    rect(rectX+196,rectY-1+155,31,31);
    rect(rectX+229,rectY-1+155,31,31);
    rect(rectX+262,rectY-1+155,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+155,31,31);
    rect(rectX+33,rectY+1+155,31,31);
    rect(rectX+66,rectY+1+155,31,31);
    rect(rectX+99,rectY+1+155,31,31);
    rect(rectX+132,rectY+1+155,31,31);
    rect(rectX+165,rectY+1+155,31,31);
    rect(rectX+198,rectY+1+155,31,31);
    rect(rectX+231,rectY+1+155,31,31);
    rect(rectX+264,rectY+1+155,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+155,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+155,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+155,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+155,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+155,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+155,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+155,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+155,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+155 && mouseY < 120+155){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+155,29,29);
    //}
    //}
    // the 3{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+188,33,33);
    rect(rectX+31,rectY+-1+188,33,33);
    rect(rectX+64,rectY+-1+188,33,33);
    rect(rectX+97,rectY+-1+188,33,33);
    rect(rectX+130,rectY+-1+188,33,33);
    rect(rectX+163,rectY+-1+188,33,33);
    rect(rectX+196,rectY+-1+188,33,33);
    rect(rectX+229,rectY-+1+188,33,33);
    rect(rectX+262,rectY-+1+188,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+188,31,31);
    rect(rectX+31,rectY-1+188,31,31);
    rect(rectX+64,rectY-1+188,31,31);
    rect(rectX+97,rectY-1+188,31,31);
    rect(rectX+130,rectY-1+188,31,31);
    rect(rectX+163,rectY-1+188,31,31);
    rect(rectX+196,rectY-1+188,31,31);
    rect(rectX+229,rectY-1+188,31,31);
    rect(rectX+262,rectY-1+188,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+188,31,31);
    rect(rectX+33,rectY+1+188,31,31);
    rect(rectX+66,rectY+1+188,31,31);
    rect(rectX+99,rectY+1+188,31,31);
    rect(rectX+132,rectY+1+188,31,31);
    rect(rectX+165,rectY+1+188,31,31);
    rect(rectX+198,rectY+1+188,31,31);
    rect(rectX+231,rectY+1+188,31,31);
    rect(rectX+264,rectY+1+188,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+188,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+188,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+188,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+188,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+188,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+188,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+188,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+188,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+188 && mouseY < 120+188){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+188,29,29);
    //}
    //}
    // the 4{
    //{
    noStroke();
    fill(117, 117, 117);
    rect(rectX-2,rectY+-1+229,33,33);
    rect(rectX+31,rectY+-1+229,33,33);
    rect(rectX+64,rectY+-1+229,33,33);
    rect(rectX+97,rectY+-1+229,33,33);
    rect(rectX+130,rectY+-1+229,33,33);
    rect(rectX+163,rectY+-1+229,33,33);
    rect(rectX+196,rectY+-1+229,33,33);
    rect(rectX+229,rectY-+1+229,33,33);
    rect(rectX+262,rectY-+1+229,33,33);
    
    fill(51, 51, 51);
    rect(rectX-2,rectY-1+229,31,31);
    rect(rectX+31,rectY-1+229,31,31);
    rect(rectX+64,rectY-1+229,31,31);
    rect(rectX+97,rectY-1+229,31,31);
    rect(rectX+130,rectY-1+229,31,31);
    rect(rectX+163,rectY-1+229,31,31);
    rect(rectX+196,rectY-1+229,31,31);
    rect(rectX+229,rectY-1+229,31,31);
    rect(rectX+262,rectY-1+229,31,31);
    
    fill(255, 255, 255);
    rect(rectX,rectY+1+229,31,31);
    rect(rectX+33,rectY+1+229,31,31);
    rect(rectX+66,rectY+1+229,31,31);
    rect(rectX+99,rectY+1+229,31,31);
    rect(rectX+132,rectY+1+229,31,31);
    rect(rectX+165,rectY+1+229,31,31);
    rect(rectX+198,rectY+1+229,31,31);
    rect(rectX+231,rectY+1+229,31,31);
    rect(rectX+264,rectY+1+229,31,31);
    //}
    // 1{
    if(mouseX>52 && mouseX < 85 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX,rectY+1+229,29,29);
    //}
    // 2{
    if(mouseX>52+33 && mouseX < 85+33 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+33,rectY+1+229,29,29);
    //}
    // 3{
    if(mouseX>52+66 && mouseX < 85+66 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+66,rectY+1+229,29,29);
    //}
    // 4{
    if(mouseX>52+99 && mouseX < 85+99&& mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+99,rectY+1+229,29,29);
    //}
    // 5{
    if(mouseX>52+132 && mouseX < 85+132 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+132,rectY+1+229,29,29);
    //}
    // 6{
    if(mouseX>52+163 && mouseX < 85+163 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+165,rectY+1+229,29,29);
    //}
    // 7{
    if(mouseX>52+194 && mouseX < 85+194 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+198,rectY+1+229,29,29);
    //}
    // 8{
    if(mouseX>52+225 && mouseX < 85+225 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+231,rectY+1+229,29,29);
    //}
    // 9{
    if(mouseX>52+266 && mouseX < 85+266 && mouseY > 87+229 && mouseY < 120+229){
    fill(143, 143, 143);
    noStroke();
    } else{
    fill(117, 117, 117);
    }
    rect(rectX+264,rectY+1+229,29,29);
    //}
    //}

};
}
};
}
};

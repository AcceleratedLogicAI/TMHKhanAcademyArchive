/*
Description:
    This is for a school book project, decided to do this since it seemed fun
Question:
    WHO IS A SPY SCHOOL FAN OUT THERE?
Log:
    9/10: 4 votes, 1 comment #14 on HL
    9/10: 5 votes, 1 comment #11 on HL
    9/10: 8 votes, 1 comment #6 on HL
    9/10 10 votes, 2 comments #6 on HL
    9/11 12 votes, 2 comments #8 on HL
    9/11 13 votes, 2 comments #8 on HL
    9/11 15 votes, 3 comments #11 on HL
to-do(for creator):{
    finish creating spy school font
    arrows
}
Other:
    211 lines.
*/
//Change this to true if it is a spin-off, if you do not, you will be FLAGGED!!!
var spinoff = false;
//Do not change this or you will be FLAGGED
var creator = "kiaantolia";
//no code here{










//nothing here...











//ok you found it, good job. I guess.
var i = 0;
draw= function() {
    i++;
    //fix-code{
    fill(0, 0, 0);
    textSize(50);
    text("Your program died\nunexpectedly", 10, 100);
    textSize(20);
    text("Report this in Tips & Thanks.", 100, 300);
    //}
    //background{
    strokeWeight(3);
    background(255, 174, 0);
    fill(5, 122, 255);
    noStroke();
    rect(0, 0, 4000, 100);
    stroke(0, 0, 0);
    ellipse(254, 218, 707, 680);
    ellipse(254, 218, 603, 540);
    fill(255, 0, 0);
    ellipse(255, 208, 450, 450);
    ellipse(255, 208, 315, 315);
    fill(255, 225, 0);
    ellipse(255, 208, 200, 200);
    //}

    //hat{
    beginShape();
    fill(0, 0, 0);
    vertex(200, 136);
    vertex(297, 136);
    vertex(310, 203);
    vertex(187, 203);
    endShape();
    rect(200, 128, 8, 25, 10);
    rect(287, 128, 10, 25, 10);
    rect(158, 202, 191, 10, 10);
    //}
    //head{
    rect(192, 210, 115 ,26, 10);
    //}
    //tuxedo-t{
    beginShape();
    fill(0, 0, 0);
    vertex(167, 230);
    vertex(336, 230);
    vertex(309, 289);
    vertex(309, 289);
    vertex(196, 289);
    endShape();
    //}
    //arm-l{
    beginShape();
    vertex(369, 307);
    vertex(311, 280);
    vertex(313, 378);
    vertex(371, 453);
    endShape();
    rect(311, 330, 55, 139);
    ellipse(339, 473, 32, 56);
    //}
    //waist-d{
    beginShape();
    vertex(177, 370);
    vertex(298, 372);
    vertex(320, 571);
    vertex(140, 571);
    endShape();
    //}
    //waist-u{
    rect(177, 289, 115, 129);
    //}
    //waist-u-preciser{
    beginShape();
    vertex(327, 290);
    vertex(293, 290);  
    vertex(293, 433);    
    endShape();
    rect(208, 281, 100, 100);
    //}
    //arm-r{
    beginShape();
    var x1 = 394-143;
    vertex(x1, 222);
    vertex(311-203, 322);
    vertex(313-210, 456);
    vertex(371-210, 403);
    endShape();
    rect(104, 410, 53, 54);
    ellipse(130, 473, 32, 56);
    //}
    //pant-l{
    rect(164, 533, 63, 86);
    rect(237, 533, 63, 86);
    //}
    //text{
    pushMatrix();
    fill(255, 255, 255);
    textFont(createFont("Arial"));
    textSize(15);
    text("NEW YORK TIMES BEST SELLING AUTHOR", 97, 42);
    popMatrix();
    pushMatrix();
    fill(255, 255, 255);
    textFont(createFont("Chalkboard"));
    textSize(40);
    text("S T U A R T  G I B B S"/*.allCaps.value=FOnt= BreakVAL*/, 31, 100);
    popMatrix();
    pushMatrix();
    textFont(createFont("LatoLatin Bold"));
    textSize(80);
    text("spy school"/*.noneCaps.value=FOnt= BreakVAL*/, 51, 301);
    noStroke();
    rect(54, 301, 10, -16);
    rect(83, 272, 10, -16);
    rect(96, 311, 21, 10);
    rect(94, 255, 18, 8);
    rect(63+150, 301, 10, -16);
    rect(93+150, 272, 10, -16);
    rect(171, 255, 18, 8);
    rect(142, 255, 18, 8);
    rect(153, 309, 21, 10);
    rect(290, 274, 10, -16);

    popMatrix();
    textFont(createFont("Chalkboard"));
    textSize(40);
    fill(255, 0, 0);
    text("PROJECT"/*.noneCaps.value=FOnt_=_BreakVAL*/, 162, 378);
    pushMatrix();
    popMatrix();
    pushMatrix();
    textFont(createFont("Chalkduster"));
    textSize(70);
    fill(255, 0, 0);
    text("X", 206, 457);
    popMatrix();
    if(i>60){
        fill(255, 255, 255);
        textSize(20);
        textFont(createFont("Arial"));
        text("a spy school novel", 152, 585);
    }
    fill(255, 255, 255);
    textSize(20);
    textFont(createFont("Arial"));
    text("Now out!", i, 500);
    //}
    if(creator!=="kiaantolia"){
    background(255, 0, 0);
    fill(255, 255, 255);
    text("RED ALERT! Check below, if it is not made by kiaantolia FLAG THIS PROGRAM and go to https://www.khanacademy.org/computer-programming/spy-school-project-x/6462208949665792", 13, 79, 500, 500);
}
    if(spinoff===true){
        textSize(10);
        text("This is a spin-off of the original code https://www.khanacademy.org/computer-programming/spy-school-project-x/6462208949665792 by kiaantolia.", 10,10, 500, 43);
    }
};
if(width!==500&&height!==600||width!==500||height!==600)
{
    println("Oh noes! Add ?width=600&&height=600 to the end of your link!");
}

//}this is not important

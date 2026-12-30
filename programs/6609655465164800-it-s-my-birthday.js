/**
This is a birthday present to me...I'm so happy.
I'm turning 15!
If you said happy birthday and i did not respond just imagen i said "Thanks!"

I made the confetti completely from scratch, i did not copy anyone's code.
You can use it just give credit =)

SUBBY SUB SUB!
https://www.khanacademy.org/computer-programming/avengers-sub-page/5088508691267584
*/
//{
function confetti(x, y, speed, w, turn, rot,rotsp,col){
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.w = w;
    this.turn = turn;
    this.rot = rot;
    this.rotsp = rotsp;
    this.col = col;
}
confetti.prototype.display = function(){
    pushMatrix();
    translate(this.x,this.y);
    switch(this.col){
        case 1:
            fill(12, 12, 201);
        break;
        case 2:
            fill(9, 136, 153);
        break;
        case 3:
            fill(3, 24, 92);
        break;
    }
    rectMode(CENTER);
    rotate(this.rot);
    rect(0,0,this.w,20);
    popMatrix();
    //rotating
    this.rot=this.rot+this.rotsp;
    //falling
    this.y=this.y+this.speed;
    //{
    this.w=this.w+this.turn;
    if(this.w>9){
        this.turn=-1;    
    }
    if(this.w<-10){
        this.turn=+1;    
    }
    //}twisting
    
};
var Confetti = [];
var Hex = function(x, y, s, s1, coler){
    pushMatrix();
    translate(x, y);
    scale(s, s1);
    stroke(coler);
    noFill();
    strokeWeight(5);
    beginShape();
    vertex(-50, -50);
    vertex(50, -50);
    vertex(100, 0);
    vertex(50, 50);
    vertex(-50, 50);
    vertex(-100, 0);
    vertex(-50, -50);
    endShape();
    popMatrix();
};//Hexes for background
var logo = function(x,y,size){
    pushMatrix();
    translate(x,y);
    scale(size);
    strokeCap(SQUARE);
    rectMode(CORNER);
    noFill();
    stroke(1, 5, 41);
    strokeWeight(10);
    arc(290,320,320,320,-213,112);
    fill(22, 57, 115);
    stroke(0, 0, 0);
    strokeWeight(3);
    beginShape();
    vertex(150,470);
    vertex(290,180);
    vertex(340,180);
    vertex(360,390);
    vertex(310,392);
    vertex(310,240);
    vertex(300,240);
    vertex(200,470);
    vertex(150,470);
    endShape();
    line(275,299,309,299);
    line(256,341,309,341);
    line(310,290,354,320);
    line(310,350,354,320);
    noStroke();
    rect(250,300,70,40);
    popMatrix();
    strokeWeight(1); 
};
var word = "ITS MY BIRTHDAY!";
draw= function() {
    background(6, 80, 110);
    //{
    for (var j = 0; j < 13; j++) {
        for (var i = 0; i < 7; i++) {
        Hex(i*100, j*50, 0.3, 0.5, color(0,  0,  0));
    }
}
    for (var j = 0.5; j < 13; j++) {
        for (var i = 0.5; i < 6; i++) {
        Hex(i*100, j*50, 0.3, 0.5, color(0,  0,  0));
    }
}
    //}probly my fav background =)
    //{
    pushMatrix();
    translate(300, 100);
    textSize(40+cos(frameCount * 4) * 10);
    fill(12, 0, 92);
    textFont(createFont("Arial Black"));
    textAlign(CENTER);
    rotate(cos(frameCount * 7) * 20);
    for(var i = 0; i < 360; i+= 30) {
        text(word, sin(i)*2, cos(i)*2);
    }
    fill(255, 255, 255);
    text(word, 0, 0);
    popMatrix();
    //}text
    logo(5,-30);//logo...
    if (frameCount % 2 === 1){
        Confetti.push(new confetti(random(0,width), random(-50, -10),random(2,5),10,0,0,random(1,4),round(random(0.5,3.4))));
    }//make confetti!
    for (var i = Confetti.length-1; i >= 0; i--) {
        Confetti[i].display();
        if(Confetti[i].y>height+10){
            Confetti.splice(i, 1);
        }//gets rid of Confetti when you cant see it
    }
};
//}code

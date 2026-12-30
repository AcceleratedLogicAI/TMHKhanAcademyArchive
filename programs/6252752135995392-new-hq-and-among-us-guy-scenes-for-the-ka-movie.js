var duskpin=getImage("avatars/duskpin-ultimate");
var piceratops=getImage("avatars/piceratops-ultimate");
var johnny=getImage("avatars/robot_male_1");
var winston=getImage("creatures/Winston");
var pi = getImage("avatars/piceratops-ultimate");
var prime = getImage("avatars/primosaur-ultimate");
var aqualine=getImage("avatars/aqualine-ultimate");
var leafers=getImage("avatars/leafers-ultimate");
var starky=getImage("avatars/starky-ultimate");
var sam = getImage("avatars/spunky-sam");
var hopper = getImage("creatures/Hopper-Happy");



var drawamongGuy=function(amongguyX,amongguyY){
strokeWeight(3);
fill(209, 0, 0);
arc(amongguyX,amongguyY+2,37,33,-180,0);
rect(amongguyX-19,amongguyY,37,42,5);
rect(amongguyX-18,amongguyY+41,13,20,5);
rect(amongguyX+6,amongguyY+40,13,20,5);
arc(amongguyX-20,amongguyY+19,21,45,-270,-83);
fill(18, 219, 255);
ellipse(amongguyX+16,amongguyY+2,24,16);
noStroke();
fill(209,0,0);
rect(amongguyX-16,amongguyY-6,18,38);
rect(amongguyX-16,amongguyY+20,10,38);
rect(amongguyX+8,amongguyY+11,10,38);
};



textAlign(CENTER);
var scene=1;

var scene71=function(){
    background(0, 0, 0);
    fill(255, 255, 255);
    textSize(50);
    text("Back at\n the base...",200,170);
};

var scene72=function(){
    background(0, 115, 255);


//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);

image(sam,200,200);

fill(0, 85, 255);
rect(130,140,100,100);

strokeWeight(5);
stroke(0, 247, 255);
line(350,100,300,200);
fill(0, 247, 255);
textSize(15);
text("Hmm, what's this?",320,90);
};

var scene73=function(){
    background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
image(sam,200,200);

pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
image(prime,-120,250);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);
fill(0, 85, 255);
rect(130,140,100,100);

image(sam,200,200);
image(pi,290,290);


//text
fill(56, 56, 56);
stroke(56,56,56);
text("Hi sam!",100,100);
line(95,115,51,173);

stroke(0,247,255);
line(350,100,300,200);
fill(0, 247, 255);
textSize(15);
text("Hey there Starky. There\n is this strange blue \n paper on the meeting\n desk here.",320,30);
};

var scene74=function(){
    background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
image(sam,200,200);

pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
image(prime,-120,250);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);
fill(0, 85, 255);
rect(130,140,100,100);

image(sam,200,200);
image(pi,290,290);
image(hopper,100,250);


//text
fill(56, 56, 56);
stroke(56,56,56);
text("But wait!",100,100);
line(90,115,51,173);

stroke(255,187,0);
line(200,150,180,240);
fill(255, 187, 0);
textSize(15);
text("Hey Guys! I'm going to\n go try and stop Winston!",200,120);
};

var scene75=function(){
    background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 210, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
image(sam,200,200);

pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
image(prime,-120,250);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);
fill(0, 85, 255);
rect(130,140,100,100);

image(sam,200,200);
image(pi,290,290);


//text
fill(56, 56, 56);
stroke(56,56,56);
text("Ugh. This must be the \nblueprint Oh Noes sent us.",100,75);
line(95,100,51,173);

stroke(234, 0, 255);
line(250,190,300,200);
fill(234, 0, 255);
textSize(15);
text("But it's blank!",200,190);
};

var scene76=function(){
    background(0, 115, 255);
image(getImage("avatars/aqualine-ultimate"), 280, 3);
image(getImage("avatars/leafers-ultimate"), 253, 100);
image(getImage("avatars/duskpin-ultimate"), 268, 189);
image(sam,200,200);

pushMatrix();
scale(-1,1);
image(getImage("avatars/starky-ultimate"), -83, 120);
image(prime,-120,250);
popMatrix();

//table
noStroke();
fill(51, 19, 19);
quad(37,220,50,164,239,68,274,327);
fill(0, 85, 255);
rect(130,140,100,100);

image(sam,200,200);
image(pi,290,290);


//text
fill(245, 237, 17);
stroke(245,237,17);
text("I'm on it!",100,150);
line(95,155,51,280);

stroke(0, 255, 26);
line(250,100,280,120);
fill(0, 255, 26);
textSize(15);
text("Flip it over Primosaur!",250,90);
};

var scene77=function(){
    background(0, 0, 0);
    fill(255, 255, 255);
    textSize(50);
    text("Meanwhile... \n(again)",200,170);
};

var scene78=function(){
    background(0, 255, 255);
    stroke(0, 0, 0);
    drawamongGuy(200,200);
    textSize(15);
    text("Welp, looks like this is the end.",220,150);
    stroke(255, 0, 0);
    line(200,180,220,160);
};

var scene79=function(){
    background(0, 255, 255);
    stroke(0, 0, 0);
    pushMatrix();
    translate(100,-50);
    rotate(22);
    drawamongGuy(200,200);
    textSize(15);
    text("Man, I had a good run too.",220,150);
    stroke(255, 0, 0);
    line(200,180,220,160);
    popMatrix();
};

var scene80=function(){
    background(0, 255, 255);
    stroke(0, 0, 0);
    translate(200,-100);
    rotate(45);
    drawamongGuy(200,200);
    textSize(15);
    text("They even took my knife away! The nerve of them!",220,150);
    stroke(255, 0, 0);
    line(200,180,220,160);
};

var scene81=function(){
        background(0, 0, 0);
    fill(255, 255, 255);
    textSize(40);
    text(" THE END... \nfor now...",200,170);
};
mouseClicked=function(){
    scene++;
};

draw= function() {
    

if (scene===1){
    scene71();
}
if (scene===2){
    scene72();

}
if (scene===3){
    scene73();
}
if (scene===4){
    scene74();
}
if (scene===5){
    scene75();
}
if (scene===6){
    scene76();
}
if (scene===7){
    scene77();
}
if (scene===8){
    scene78();
}
if (scene===9){
    scene79();
}
if(scene===10){
    scene80();
}
if(scene===11){
    scene81();
}

};
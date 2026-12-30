/**
hello there this is my first show with some help. Hope
you like it!
Thanks to The Multiverse Hero#KARevolution and  Ⓐⓓⓐⓜ Ⓖ ツ
they helped me make this project. Anyways, this is wip.
https://www.khanacademy.org/computer-programming/sub-to-adam/4881667519365120

https://www.khanacademy.org/computer-programming/the-multiverse-programmers-homepage/5594913592262656
link to both of the subpages
*/
var scene = 3;
var scene1 = function() {
    background(255, 255, 255);
    image(getImage("avatars/avatar-team"), 80, 110);
    fill(5, 250, 13);
    textSize(30);
    text("avatar fun!", 80, 28);
};
var scene2 = function() {
   background(255, 255, 255);
   //code here
   text("the avatars where in a car",30,200);
    
noStroke();

// position of the car
var x = 10;
    
draw = function() {
    
    // draw the car body
    fill(255, 0, 115);
    rect(x, 200, 100, 20);
    rect(x + 15, 178, 70, 40);
    
    // draw the wheels
    fill(77, 66, 66);
    ellipse(x + 25, 221, 24, 24);
    ellipse(x + 75, 221, 24, 24);
};
};
var t = 0;
var scene3 = function() {
t++;
background(255, 255, 255);
//phone
fill(0, 213, 255);
rect(100,50,200,300,20);
fill(255, 255, 255);
rect(112,60,175,250,20);
fill(0, 0, 0);
ellipse(198,333,30,30);
textSize(12);
if(t < 400) {
fill(255, 0, 0);
text("Don't click",170,370);
}
if(t > 200) {
image(getImage("avatars/old-spice-man"), 116, 110,40,40);
noStroke();
fill(186, 186, 186);
triangle(150,125,160,110,165,135);
rect(160,76,125,83,20);
stroke(0, 0, 0);
strokeWeight(1);
fill(0, 0, 0);
text("Congrats!\nYou have been\naccepted for the\nshow! The show is\n at  3:00 pm on Thurs.",166,88);
}
if(t > 400) {
image(getImage("avatars/avatar-team"), 244, 226,40,40);
noStroke();
fill(4, 0, 255);
triangle(251,228,230,197,220,229);
rect(117,186,125,51,20);
stroke(0, 0, 0);
strokeWeight(1);
fill(255, 255, 255);
text("We will be there!",138,214);
}
if(t > 400) {
fill(255, 0, 0);
text("Click",185,370);
}
};
var scene4 = function (){
    background(247, 242, 242);
text("the avatars were about to go when;",20,150);
    fill(0, 255, 68);
    rect(-1, 230, 450, 500, 30);
noStroke();
    var x = 10;
    // draw the car body
    fill(255, 0, 115);
    rect(x, 200, 100, 20);
    rect(x + 15, 178, 70, 40);
    
    // draw the wheels
    fill(77, 66, 66);
    ellipse(x + 25, 221, 24, 24);
    ellipse(x + 75, 221, 24, 24);
    image(getImage("avatars/aqualine-sapling"),50,200,60,60);
    fill(41, 186, 184);
    text("Wait for Me!!!",90,200,90,90);
};

//keep adding scenes here :)
draw = function() {
    if(scene === 1) {
        scene1();
    }
    if(scene === 2) {
        scene2();
    }
   if(scene === 3) {
scene3();
}
};
mouseClicked = function() {
     if(mouseIsPressed) {
            scene++;
     }
};
scene4();
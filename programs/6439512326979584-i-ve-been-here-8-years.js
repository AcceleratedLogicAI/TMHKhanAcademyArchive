background(217, 217, 217);

pushMatrix();
translate(0, 100);
strokeWeight(3);
noFill();
fill(255, 0, 0);
rect(160,239,70,100,10);
fill(235, 206, 162);
ellipse(194,205,72,73);
fill(0, 0, 0);
ellipse(180,207,10,30);
ellipse(209,207,10,30);
popMatrix();

var elf = function(x, y) {
    pushMatrix();
    translate(x,y);
    scale(2);
    stroke(161, 110, 55);
    strokeWeight(1);
    fill(245, 219, 115);
    ellipse(100,345,20,20);
    noStroke();
    fill(47, 107, 30);
    quad(100,335,120,340,100,315,80,340);
    quad(90,350,110,350,115,365,85,365);
    stroke(0, 0, 0);
    strokeWeight(2);
    line(97,340,97,345);
    line(103,340,103,345);
    noFill();
    stroke(255, 255, 255,70);
    arc(102,345,20,17,199,245);
    popMatrix();
};
elf(145, -316);

var player = function(x,y) {
    var tile = 20;
    pushMatrix();
    translate(x, y);
    scale(3);
    fill(255, 0, 0);
    rect(0,0,tile,tile,4);
    fill(0);
    ellipse(tile/4/2,tile/4/2,tile/4/2,tile/4/2);
    ellipse(tile-tile/4/2,tile/4/2,tile/4/2,tile/4/2);
    
    popMatrix();
};

player(60, 351);

var img = get();

fill(0, 0, 0);

textSize(20);
textAlign(CENTER);


var msg = [
    "I released my second program 8\nyears ago.\n(Click)", "That's 8 years of coding.", "I've seen programs rise and fall\nfrom the hotlist.", "Coders became famous and then forgotten.", "When I talked to people for here for\nthe first time 4 years ago, I made friends.", "And then,", "They all left.", "I was lonely for a long time.", "I entered contests, hoping to win...", "and only won when there were 3 entries.", "I thought of leaving.", "Then,\na flame burned inside me.", "A spark, if you will.", "And I suddenly found myself\ntalking to a friend.", "I made myself a subpage again.", "Now...", "I'm back.", "I've been here for more than half of my life.", "About six tenths, I think.", "That's a lot to me.", "I've invested a lot of\ntime and energy into this site.", "And honestly?", "In the end...", "It was worth it.", "Thank you @SparkyGreen for inspiring me\nto make this program and being my friend.", "And thank you @NearlyEveryone for\nsupporting me during my time here.", "And a fun fact:", "I can't find it right now,\nbut my first program had three lines\nof code.", "We all have to start somewhere.", "And if you want to be great,", "You need to work for it.", "I didn't get 160 votes by being\nlazy,", "I got it by writing 44 lines of code.", "Wait, that's not right.", "#Don'tVoteMemes", "Also, if you're wondering who\nthe characters under me are,", "They're all from my programs.", "Some are from good programs,", "some are from trash.", "But they're all mine.\nAnd I love them all.","Except Squardey the Square (Not shown)","He's just a square.", "He sucked.", "", "@Harry Potter If by any chance you're\nreading this, thanks for being my first ever\nsubber.", "Yeah bye", "", "", "", "", "Oh wait I forgot to give you\nan easter egg.", "Here 🥚", "", "", ""];

var num = 0;

function mouseClicked() {
    image(img, 0, 0);
    text(msg[num], 200, 200);
    num ++;
}

mouseClicked();

random();


/**
 * 
 * ARROW KEYS TO SCROLL
 
 Hi there!
 
 I had a long list of game ideas (about 20+ ideas). 
 I started coding the games, but because I tried to work on multiple games, 
 I couldn't finish even ONE of my game ideas.
 So I decided to only work on 1 game at a time.
 
 Please vote down below at T&T! Thanks!
 
 
-> Visit PLANET's monument food! Dinner Dash is similar to this:
https://www.khanacademy.org/cs/-/4594682733592576
 
 
 **ALL of these ideas were planned by me since 2015.
 **VOTES (POLL votes AND votes) are appreciated! :)
 
 - MinyoungSong
 
*/


var upDown = 0;
var velocity = 0;

var games = ["Island Survival", "Hogwarts: A History", "Dinner Dash" , "Icecream Blast", "Fishing Frenzy"];
var explanation = [ "Craft, Hunt, Farm, Gather and use your wits to survive 1 year in an Island! You will have to survive the intense heat, sunburn, disease and hunger!", "A Harry Potter RPG. Brew Potions, Play Quidditch, Duel, Choose your wand and pet, Take various lessons and defeat the Dark Lord once and for all!", "Prepare dinner! Run around the mountains, lakes and forests to catch salmon, pick apples, gather mushrooms. Return home in time to cook the ingredients.", "Quickly and Correctly make icecreams that your customers ordered. Be quick or the icecream will melt! Earn money to customerize your shop.", "Catch fish to Eat (eat raw, cook soups, etc.) and Sell. Sell fish to earn money. Buy new fishing rods and buy better lures."];

var votes = ["9", "3", "1", "2", "2"];

var drawCloud = function(x, y, size){
    pushMatrix();
    scale(size);
    
    fill(224, 224, 224);
    ellipse(x + 7, y - 3, size + 1.5, size + 1.5);
    
    fill(224, 224, 224);
    ellipse(x - 1, y - 5, size + 5.7, size + 5.7);
    fill(255, 255, 255);
    ellipse(x - 2, y - 6, size + 5.7, size + 5.7);
    
    fill(224, 224, 224);
    ellipse(x - 6.6, y - 3, size + 1.8, size + 1.5);
    fill(255, 255, 255);
    ellipse(x - 6.6, y - 4, size + 1.8, size + 1.5);
    
    fill(224, 224, 224);
    ellipse(x + 4, y - 5, size + 4.5, size + 4.5);
    fill(255, 255, 255);
    ellipse(x + 3, y - 5.7, size + 4.5, size + 4.5);
    
    /*
    fill(224, 224, 224);
    ellipse(x + 7, y - 3, size + 1.5, size + 1.5);
    fill(255, 255, 255);
    //ellipse(x + 3, y - 5.7, size + 4.5, size + 4.5);
    
    fill(224, 224, 224);
    ellipse(x - 1, y - 5, size + 5.7, size + 5.7);
    fill(255, 255, 255);
    ellipse(x - 2, y - 6, size + 5.7, size + 5.7);
    
    fill(224, 224, 224);
    ellipse(x - 6.6, y - 3, size + 1.8, size + 1.5);
    fill(255, 255, 255);
    ellipse(x - 6.6, y - 4, size + 1.8, size + 1.5);
    
    fill(224, 224, 224);
    ellipse(x + 4, y - 5, size + 4.5, size + 4.5);
    fill(255, 255, 255);
    ellipse(x + 3, y - 5.7, size + 4.5, size + 4.5);
    
    */
    
    popMatrix();
};

draw = function() {
    
    noStroke();
    
    background(145, 209, 255);
    pushMatrix();
    translate(0, upDown);
    
    textFont(createFont("Trebuchet MS Bold"));
    
    fill(255, 183, 0, 70);
    ellipse(340, 100, 140, 140);
    
    fill(255, 183, 0, 50);
    ellipse(340, 100, 180, 180);
    
    fill(255, 183, 0, 20);
    ellipse(340, 100, 220, 220);
    
    fill(255, 183, 0);
    ellipse(340, 100, 100, 100);
    
    drawCloud(60, 60, 5);
    drawCloud(60, 90, 3.6);
    drawCloud(5, 30, 4);
    
    fill(92, 92, 92, 50);
    rect(20, 20, 355, 80);
    
    fill(38, 38, 38, 50);
    rect(40, 25, 315, 70);
    
    textSize(46);
    fill(0, 0, 0);
    text("What Game", 70, 64);
    
    fill(255, 255, 255);
    textSize(33);
    text("Should I Make?", 83, 90);
    
    pushMatrix();
    translate(-90, 310);
    scale(1.5);
    
    beginShape();
    fill(64, 135, 64);
    vertex(39,397);
    bezierVertex(85,18,183,32,310,397);
    bezierVertex(275,395,96,397,39,397);
    endShape();
    
    popMatrix();
    
    pushMatrix();
    translate(100, 510);
    
    fill(81, 166, 83);
    beginShape();
    vertex(39,397);
    bezierVertex(181,23,264,73,310,397);
    bezierVertex(275,395,96,397,39,397);
    endShape();
    
    popMatrix();
    
    
    fill(71, 71, 71, 50);
    rect(20, 120, 355, 760);

    for (var i = 0; i < games.length; i ++) {
        textFont(createFont("Trebuchet MS"));
        textSize(30);
        
        fill(0, 0, 0);
        text(games[i], 40, 160 + i * 150);
        
        textSize(17);
        fill(38, 38, 38);
        text(explanation[i], 40, 172 + i * 150, 340, 100);
        
        fill(82, 82, 82, 60);
        rect(320, 130 + i * 150, 40, 30);
        
        textSize(20);
        fill(82, 82, 82);
        text(votes[i], 323, 153 + i * 150);
    
    }
    
    upDown += velocity;
    
    if (keyIsPressed && keyCode === UP) {
        velocity += 0.2;
    } else if (keyIsPressed && keyCode === DOWN) {
        velocity -= 0.2;
    } else {
        velocity = 0;
    }
    
    if (upDown > 0) {
        upDown = 0;   
    }
    
    if (upDown < -367) {
        upDown = -367;   
    }
    
    
    popMatrix();
    
};

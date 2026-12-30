// Oh Noes brought you here? Good. This is an update on The KA Movie. We have still been hard at work, but the actors have been panicking about the fans for a while and we can't figure out what to do! 

// We are still hiring help and you can let me know if you want to help in the Tips & Thanks! Maybe you guys can help talk some sense into these people!

// At this rate, the movie will be finished by this summer, so hold on!

// Oh, and one last thing. If you'd like to help, please have a personal reference ready and tell us what you're good at! Thank you!





















background(160, 184, 222);
var Err = getImage("creatures/OhNoes");
var Leaf = getImage("avatars/leafers-ultimate");
var Winston = getImage("creatures/Winston");
var Dusk = getImage("avatars/duskpin-ultimate");

// Floor
fill(120, 89, 89);
noStroke();
rect(0,150,400,500);

// Conversation
image(Winston,250,90,80,80);
image(Dusk,325,90,80,80);
stroke(230, 255, 0);
strokeWeight(5);
line(300,40,290,80);
textSize(20);
fill(230, 255, 0);
text("Blah Blah!",250,30);
stroke(208, 0, 255);
strokeWeight(5);
line(360,60,365,90);
textSize(15);
fill(208, 0, 255);
text("Blah Blah?",320,50);

// Oh Noes
strokeWeight(1);
image(Err,135,200);
stroke(255, 255, 255);
fill(255, 255, 255);
triangle(210,180,190,180,200,200);
rect(125,80,150,100,10);
fill(0, 0, 0);
textAlign(CENTER,CENTER);
textSize(9);
text("OH NOES! \n \nPardon me folks, but \n we are having serious \n technical difficulties! \n Please read the code \n until we can sort out this \nmess! Thank you!", 200,130);
textAlign(LEFT);

// Studio
fill(235, 218, 218);
ellipse(200,0,80,80);
fill(251, 255, 0);
ellipse(200,2,60,50);
strokeWeight(5);
stroke(255, 106, 0);
fill(255, 5, 5);
rect(0,325,400,75);
fill(0, 179, 255);
noStroke();
ellipse(365,365,50,50);
fill(5, 120, 112);
ellipse(365,365,40,40);
fill(255, 208, 0);
textSize(40);
text("5",355,380);
fill(128, 255, 0);
textSize(30);
text("BREAKING NEWS!",5,355);
textSize(13);
fill(221, 255, 0);
text("Chaos everywhere in filming studio for The KA Movie!",5,375);

// Leafers
pushMatrix();
scale(-1,1);
translate(-120,80);
image(Leaf,20,3,80,80);
popMatrix();
stroke(4, 224, 8);
line(80,80,100,50);
fill(4, 224, 8);
textSize(20);
text("PANIC!",80,45);

// More Text
fill(255, 0, 0);
textSize(20);
stroke(255, 0, 0);
line(-20,200,50,220);
text("AHHHH!",55,230);
fill(255, 255, 255);
textSize(30);
text("CRASH!",275,250);



// You found me... congratulations... the next teaser you get won't be so kind in terms of hints... so listen carefully... ticks... change... code... 927348... backwards... 4 step equation...

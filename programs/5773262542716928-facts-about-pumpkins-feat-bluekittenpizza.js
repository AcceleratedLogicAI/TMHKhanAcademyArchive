/**
    Just to clarify, this is my little sister's entry to bluelionpizza's pumpkin contest, and I haven't changed or corrected anything about it :)
    
    ~Pinkcatsoda <3 ~**/


/**
 * Here is my third contest: A Halloween pumpkin contest! :D Hope you enjoy it! It's been a while since my last contest...
 * 
 * Keep this at the top of your entry:
 * I would like my entry to be in the [Advanced, Intermediate, Beginner] skill level!
 * 
 * Deadline: October 22nd 2026!
 * 
 * 
 * Participants:
 * No one yet, be the first to join!
 * 
 * Judges:
 * bluelionpizza
 * Pinkcatsoda
 * 
**/
//I hope you like this project wich is like "Chocolate: an interesting history" but i still hope you like it Thanks to all the people who have voted and commented on my projects!!!, THANK YOU!!!.
//NOTES TO JUDGES:                                                       1: Can i be in Intermediate?                                            2: I am sorry i could'nt make a backstory, but it would be hard to do one when it's an informative click-through and not a story :C            3:Sorry my code quality is so bad :P

/**CODE**/
/**Vars**/
var scene = 0;
var y = 177;
var speed = 20;

textAlign(CENTER, CENTER);
/**Pages**/
draw = function() {/**Mouse clicked function**/
mouseClicked = function () {
if (mouseButton === LEFT) {
loop();
scene ++;
}
if (mouseButton === RIGHT) {
loop();
if (scene > 1) {
scene--;
}
}
};
//Scene 0  
if (scene === 0) {
background(0, 0, 0);
/**Text**/
fill(234, 255, 0);//Back colour of text
textSize(56);
text("Facts About\nPumpkins", 244, 72);//Back stroke text
fill(255, 115, 0);//Front colour of text
textSize(55);
text("Facts About\nPumpkins", 244, 70);//Front text
noStroke();
ellipse(293, 48, 19, 28);//O fill in aBout
ellipse(328, 44, 35, 34);//O fill in AbOut
fill(161, 72, 0);
rect(277, 23, 10, 10, 4);//Stalk on pumpkin in HistOry
rect(378, 14, 12, 12, 5);//Stalk on pumpkin in Of
noFill();
/**Text marker**/
stroke(81, 255, 0);//Acid green colour
strokeWeight(10);
arc(63, 92, 85, 85, 47, 190);//Left marker text curve
arc(239, 127, 286, 112, 1, 184);//Middle marker text curve
arc(415, 99, 85, 85, -13, 139);//Right marker text curve
/**Orange pumpkin**/
stroke(125, 71, 0);
fill(179, 101, 0);
rect(219, 245, 26, 52, 7);//Orange pumpkin stalk
stroke(250, 108, 0);
fill(245, 159, 0);
ellipse(308, 340, 40, 115);//Farthest right orange pumpkin piece
ellipse(282, 340, 47, 130);//Right orange pumpkin piece
ellipse(167, 340, 40, 115);//Farthest left orange pumpkin piece 
ellipse(193, 340, 47, 130);//Left orange pumpkin piece 
ellipse(238, 340, 60, 141);//Middle orange pumpkin piece
/**White and green pumpkin**/
stroke(125, 71, 0);
fill(179, 101, 0);
rect(291, 324, 20, 30, 13);//Green and white pumpkin stalk
stroke(0, 138, 7);
fill(255, 255, 255);
ellipse(345, 389, 29, 68);//Farthest right white pumpkin piece
ellipse(327, 388, 28, 83);//Right white pumpkin piece
ellipse(260, 390, 29, 68);//Farthest left white  pumpkin piece 
ellipse(280, 389, 28, 83);//Left white pumpkin piece 
ellipse(305, 389, 37, 95);//Middle white pumpkin piece
/**White pumpkin**/
stroke(166, 86, 0);
fill(227, 125, 0);
rect(188, 355, 18, 31, 4);//White pumpkin stalk
stroke(217, 217, 217);
fill(247, 247, 247);
ellipse(160, 401, 19, 39);//Furthest left pumpkin piece
ellipse(229, 401, 19, 39);//Furthest right pumpkin piece
ellipse(175, 401, 19, 50);//Left pumpkin piece
ellipse(214, 401, 19, 50);//Right pumpkin piece
ellipse(196, 401, 29, 61);//Middle pumpkin piece
/**Stars**/
image(getImage("space/star"), 5, y+110);
image(getImage("space/star"), 384, y+110);
if (y > 265) {
  speed = -3;
}
if (y < 57) {
  speed = 3;
}
y = y + speed;
}
//Scene 1
if (scene === 1) {
background(255, 217, 120);
/**Text**/
fill(255, 132, 0);
textSize(41);
text("What is a pumpkin?", 250, 22);//Text
stroke(186, 74, 0);
line(27, 56, 469, 56);//Text marker
noStroke();
fill(255, 123, 0);
ellipse(287, 29, 18, 27);//Pumpkin in "pUmpkin"
fill(181, 84, 0);
rect(284, 11, 6, 7);//Pumpkin stalk in "pUmpkin"
/**Text paragraph**/
fill(156, 52, 0);
textSize(20);
text("Well, a pumpkin is a winter squash, (wich sounds sort\nof weird, i know) it generally comes in the classic\norange colour but pumpkins can come in green, white,\nyellow, and even blue!. Pumpkin pulp and seeds are\nedible, with the pulp being used in the yummy, classic,\npumpkin pie!, and pumpkin seeds can be used in\nsalads and curries for an added crunch, but can also\nbe fried for a healthy snack!. But pumpkins are best\nknown for being used as jack-o-lanterns on halloween.\nPumpkins are actually very old domesticated plants,\nwith evidence dating their cultivation back to \nbetween 7000BCE and 5500BCE!. But why the culture\nof carving pumpkins?.", 248, 232);//Paragraph
stroke(196, 0, 0);
line(6, 418, 494, 418);//Divider line
/**Orange pumpkin**/
stroke(166, 86, 0);
fill(227, 125, 0);
rect(241, 413, 18, 31, 4);//Orange pumpkin stalk
stroke(230, 115, 0);
fill(255, 128, 0);
ellipse(197, 462, 35, 48);//Furthest left pumpkin piece
ellipse(300, 462, 35, 48);//Furthest right pumpkin piece
ellipse(219, 462, 40, 59);//Left pumpkin piece
ellipse(278, 462, 40, 59);//Right pumpkin piece
ellipse(249, 462, 53, 64);//Middle pumpkin piece
/**Question marks**/
image(getImage("avatars/questionmark"), 45, 426, 70, 70);//Left QM
image(getImage("avatars/questionmark"), 364, 426, 70, 70);//Right QM
}
//Scene 2
if (scene === 2) {
background(255, 217, 120);//Background
/**Text**/
textSize(30);
fill(245, 90, 0);
text("Why do people carve pumpkins?", 245, 17);//Headline
stroke(168, 104, 0);
line(10, 45, 485, 45);//Text marker
/**Text paragraph**/
fill(186, 0, 28);
textSize(18);
text("We didn't originally carve pumpkins!, in the 1800's people \ncarved things like rutabagas and turnips!, this tradition \noriginated from Britain and/or Ireland to ward of evil spirits \nfrom your home. It was brought to North America were it \nwas more associated with autumn or Thanksgiving until \nfinally being used in Halloween traditions. Originally people \ncarved 'scary'faces into pumpkins (or jack-o-lanterns) but \nnow you can carve anything from halloween scenes, to\n day of the dead pumpkins, to cute cat and dog pumpkins!.\nMany legends have surfaced about jack-o-lanterns where a \nboy (Jack) tricks Satan, and never gets to go to heaven \nand wanders the world with a lighted pumpkin for a head. \nThus 'Jack of the lantern' or Jack o' lantern!.", 253, 216);//Big paragraph
line(5, 385, 491, 385);//Image-text, seperator
/**Blue scared pumpkin**/
//Pumpkin
stroke(166, 86, 0);
fill(227, 125, 0);
rect(371, 396, 18, 31, 4);//Blue pumpkin stalk
stroke(76, 140, 150);
fill(98, 160, 168);
ellipse(328, 456, 41, 54);//Furthest left pumpkin piece
ellipse(430, 456, 35, 54);//Furthest right pumpkin piece
ellipse(352, 458, 40, 72);//Left pumpkin piece
ellipse(409, 458, 40, 72);//Right pumpkin piece
ellipse(382, 455, 53, 87);//Middle pumpkin piece
//Face
noStroke();
fill(0, 0, 0);
arc(373, 478, 63, 41, -162, 13);//Scared mouth
rect(354, 429, 13, 18, 7);//Left eye
rect(388, 433, 13, 18, 7);//Right eye
noFill();
stroke(0, 0, 0);
arc(359, 426, 24, 20, -153, -73);//Left eye-brow
arc(397, 432, 24, 20, -98, -19);//Right eye-brow
/**Knife**/
stroke(133, 82, 0);
fill(196, 100, 4);
pushMatrix();
rotate(-15);
rect(-70, 435, 72, 34, 44);//Knife handle
popMatrix();
stroke(140, 140, 140);
fill(191, 191, 191);
triangle(126, 485, 100, 424, 253, 396);//Knife blade
}
//Scene 3
if (scene === 3) {
background(255, 217, 120);
/**Text headline**/
fill(179, 131, 0);
textSize(35);
text("Pumpkins around the world", 250, 19);//Headline
stroke(201, 0, 17);
line(8, 48, 489, 48);//Seperator
/**Text paragraph**/
fill(212, 95, 0);
textSize(16);
text("The pumpkin has cultural significace all over the planet, being\nused in 6 out of 7 continents! (not in Antarctica, obviously). Though\nin some countries (such as new Zealand) it is more used in recipes \nthan for Halloween or Jack-o'-lanterns :C. In recent years carving\nPumpkins and Halloween are getting more popular!, such as in\nAustralia, where trick-or-treating and Pumpkins are getting more\n popular!. But sadly, in some countries Pumpkins are barely \nexistant, such as in Scotland, where it's: 'Wow!, a pumpkin!,'. But\nthere are differences in the way Pumpkins are treated, such as in\nthe UK where the stalks on Pumpkins are cut of, more or less; But\nin the US the stalks are kept on (Wich is so much more cooler!);\nThis is due to different shipping regulations, and that the stalk is \nused as a 'Handle' in the US. But of course, in most countries the \nclassic pumpkin is used as a cooking staple (and for other things as well), being \nused in pies, ice-cream, scented-candles, curries, and salads!.", 250, 215);//Paragraph
stroke(77, 32, 0);
line(11, 387, 490, 387);//Text-image, seperator
/**Pumpkin world**/
stroke(166, 86, 0);
fill(227, 125, 0);
rect(237, 396, 18, 31, 4);//World pumpkin stalk
fill(0, 240, 228);
stroke(0, 212, 201);
ellipse(182, 452, 41, 62);//Furthest left pumpkin piece
ellipse(304, 452, 35, 62);//Furthest right pumpkin piece
ellipse(207, 452, 40, 76);//Left pumpkin piece
ellipse(282, 451, 40, 76);//Right pumpkin piece
ellipse(246, 450, 56, 92);//Middle pumpkin piece
fill(0, 230, 8);
stroke(26, 224, 4);
ellipse(193, 440, 36, 33);//USA
ellipse(275, 443, 14, 27);//UK
ellipse(249, 443, 10, 11);//IRELAND
ellipse(205, 465, 20, 29);//MEXICO
ellipse(302, 465, 20, 29);//FRANCE
ellipse(282, 479, 15, 19);//SPAIN
/**Stars**/
image(getImage("cute/Star"), 31, 340);//Left star
image(getImage("cute/Star"), 353, 340);//Right star
}
//Scene 4
if (scene === 4) {
background(255, 217, 120);
/**Text headline**/
fill(80, 0, 184);
textSize(40);
text("Pumpkin records", 240, 12);//Headline
stroke(163, 82, 0);
line(8, 45, 493, 45);//Text seperator
/**Text paragraph**/
fill(148, 0, 0);
textSize(20);
text("Firstly, i am going to say i'm sorry if some of the text\n is wrong :C. Now let's  get into it!, the heaviest pumpkin\n ever weighed 1,431.5 kg!, wich is nearly the same \nweight as one CAR!. On the other hand, the smallest \npumpkin EVER, only measured 0.23 inches in\n diameter!, wich is a bit smaller than a average adult \nfingernail!. The biggest pumpkin pie weighed 1,678 \nkg!, wich is nearly the weight of two full sized pick-up \ntrucks!; they then cut up the collosal pie into 5,000 \npieces and fed it to the crowd!, yummy!. Of course, \nafter a few years these records will probably be out of \ndate, by the amount of pumpkins made, in the USA 2 \nbillion pumpkins are grown per year!.", 252, 220);//Paragraph
stroke(166, 130, 0);
line(10, 402, 483, 402);//Text-images seperator
/**Brown pumpkin**/
stroke(166, 86, 0);
fill(227, 125, 0);
rect(239, 403, 18, 31, 4);//Brown pumpkin stalk
stroke(186, 90, 26);
fill(245, 113, 32);
ellipse(201, 455, 32, 44);//Furthest left pumpkin piece
ellipse(297, 456, 32, 44);//Furthest right pumpkin piece
ellipse(217, 453, 37, 58);//Left pumpkin piece
ellipse(281, 453, 37, 58);//Right pumpkin piece
ellipse(249, 453, 56, 71);//Middle pumpkin piece
/**Awards**/
stroke(168, 134, 0);
fill(204, 194, 0);
ellipse(96, 447, 64, 60);//Gold award
fill(0, 0, 0);
textSize(30);
text("1st", 97, 442);//"1st" text
stroke(115, 115, 115);
fill(158, 158, 158);
ellipse(412, 452, 64, 64);//Silver award
fill(0, 0, 0);
text("2nd", 412, 448);//"2nd" award
}
//Scene 5
if (scene === 5) {
background(255, 217, 120);
/**Text**/
fill(0, 150, 55);
textSize(40);
text("Are pumpkins healthy?", 249, 12);//Text headline
stroke(150, 80, 0);
line(13, 45, 482, 45);//Text seperator
/**Text seperator**/
fill(0, 18, 117);
textSize(20);
text("Well, it depends on  the quantity of what you eat. For \nexample the seeds of the pumpkin have a lot of zinc, \nmagnesium and protein!; which can improve sleep and \nmight reduce risk of cancer! Also 245 grams of cooked\npumpkin has three vitamins, containing 75% RDI* \n of Vitamin A!, it also contains Copper, Potassium and \nIron!; which can reduce risk of chronic diseases, boost\nimmunity, and (maybe) protect your eyesight!. Even\npumpkin skin is healthy! (if you wash it and cook it.)\n as it has 3 vitamins: B6, E, and C; it also has Iron and\n Magnesium, wich can help heart health AND boost \nyour immune system. You can even make it into chips!.\n Sadly pumpkin pie has no nutritional value :C.", 255, 220);//Paragraph
stroke(255, 255, 255);
line(6, 400, 487, 400);//Image-text seperator
/**Question mark pumpkin**/
stroke(125, 71, 0);
fill(179, 101, 0);
rect(225, 390, 26, 52, 7);//Orange pumpkin stalk
stroke(250, 108, 0);
fill(245, 159, 0);
ellipse(313, 454, 43, 68);//Farthest right orange pumpkin piece
ellipse(281, 451, 47, 80);//Right orange pumpkin piece
ellipse(176, 454, 43, 68);//Farthest left orange pumpkin piece 
ellipse(205, 453, 47, 80);//Left orange pumpkin piece 
ellipse(242, 453, 50, 88);//Middle orange pumpkin piece
image(getImage("avatars/questionmark"), 191, 397, 100, 100);//Question
/**Medicine signs**/
fill(255, 255, 255);
noStroke();
ellipse(83, 452, 78, 78);//Left sign
ellipse(409, 452, 78, 78);//Right sign
fill(9, 255, 0);
rect(76, 419, 14, 67);//Left vertical line
rect(403, 419, 14, 67);//Right Vertical line
rect(49, 444, 67, 14);//Left horizontal line
rect(376, 444, 67, 14);//Right horizontal line
fill(0, 0, 0);
textSize(20);
text("* RDI = Reference Daily Intake", 158, 486);//Footnote
}
//Scene 6
if (scene === 6) {
background(255, 217, 120);
/**Text headline**/
fill(194, 81, 0);
textSize(40);
text("Pumpkin pie recipe", 241, 10);//Headline
fill(120, 0, 0);
rect(17, 37, 453, 8);//Seperator
/**Text paragraphs**/
fill(148, 150, 0);
textSize(16);
text("INGREDIENTS:\nPumpkin: use canned\n pumpkin and fresh\n pumpkin puree.\nEggs.\nEvaporated milk.\nSugar.\nSpices: Cinnamon, \nNutmg,Ginger, Cloves.\nFlour.\nSalt.", 88, 174);//Ingredients
fill(0, 6, 184);
text("DIRECTIONS:\nStep 1: Preheat the oven to 450°F, and set\nthe rack to the bottom third of the oven.\nIn a small bowl mix the flour, sugar and salt\nUsing a fork, cut in the shortening until \nthe dough is crumbly. Gradually add water, \ntossing with a fork, until the dough holds \ntogether and forms a ball. Divide the dough \nin half, and reserve. Step 2: On a floured \nsurface, roll out each portion of dough\n to fit a 9-inch pie plate. Place each crust in a", 334, 172);//Paragraph part 1
textSize(15);
text("plate, and trim to 1/2 inch beyond the edge of the plate. Crimp or flute \nthe pastry edges as desired. Step 3: In a large bowl, beat the eggs. Add \nthe pumpkin, brown sugar, cinnamon, salt, cloves, nutmeg and ginger, \nand beat until just combined. Gradually stir in the evaporated milk. \nOnce the filling is smooth, pour the mixture equally into your unbaked \npie crusts. Step 4: Bake the pies for 10 minutes. Reduce oven setting \nto 350°, and continue baking the pies until a knife inserted in the \ncenter comes out clean. This should take about 40 to 45 mins. The \ninternal temperature of pumpkin pie should be around 150°. Cool\n pies on wire racks for 1 hour, and then refrigerate for at least 3 hours \nbefore serving.", 253, 394);//Paragraph part 2
}
//Scene 7
if (scene === 7) {
background(255, 217, 120);
/**Text**/
fill(171, 17, 17);
textSize(40);
text("Thank you to everyone!.", 253, 12);//Thank U text
textSize(20);
fill(219, 73, 0);
text("But especially to Pinkcatsoda for posting it, Thank U!.\nTo Bluelionpizza for hosting the contest, Thank you!.\nAnd to everyone who has voted and/or commented\non one of my projects, Thank you!, and have a", 252, 85);//Detailed thank you
/**Halloween**/
fill(mouseX, mouseY, mouseX);
textSize(25);
text("Happy halloween!", 238, 158);//English HH
fill(mouseY, mouseY, mouseX);
text("¡Feliz Noche de Brujas!", 136, 198);//Spanish HH
fill(mouseX, mouseX, mouseY);
text("Joyeux Halloween!", 392, 195);//French HH
fill(mouseX, mouseX, mouseX);
text("Buon Halloween!", 150, 239);//Italian HH
fill(mouseY, mouseY, mouseY);
text(" Frohes Halloween!", 375, 238);//German HH
fill(mouseY, mouseX, mouseX);
text("عيد هالوين سعيد!", 121, 276);//Arabic HH
fill(mouseX, mouseY, mouseY);
text("해피 할로윈!", 395, 277);//Korean HH
fill(mouseX, mouseY, mouseX, mouseY);
text("万圣节快乐!", 248, 311);//Chinese HH
/**Pumpkin**/
stroke(250, 108, 0);
fill(245, 159, 0);
ellipse(313, 420, 40, 94);//Farthest right orange pumpkin piece
ellipse(282, 423, 47, 114);//Right orange pumpkin piece
ellipse(167, 423, 40, 94);//Farthest left orange pumpkin piece 
ellipse(193, 424, 47, 114);//Left orange pumpkin piece 
ellipse(238, 428, 60, 120);//Middle orange pumpkin piece
/**Hat**/
fill(0, 0, 0);
noStroke();
ellipse(232, 376, 113, 31);//Brim
triangle(234, 324, 202, 370, 270, 380);//Cone
fill(157, 0, 255);
rect(205, 358, 57, 15, 7);//Ribbon
/**Face**/
stroke(0, 0, 0);
noFill();
arc(235, 439, 68, 38, 3, 182);//Smile
arc(268, 429, 19, 19, 3, 182);//Right crease
arc(202, 429, 19, 19, 3, 182);//Left crease
arc(214, 404, 19, 19, 3, 182);//Left eye
arc(261, 404, 19, 19, 3, 182);//Right eye
fill(255, 0, 247);
noStroke();
ellipse(167, 437, 23, 23);//Left blush
ellipse(300, 437, 23, 23);//Right blush
/**Left hearts**/
fill(181, 0, 0);
triangle(70, 479, 17, 409, 129, 408);//Left stroke heart triangle
ellipse(45, 395, 60, 60);//Left left stroke heart circle
ellipse(104, 395, 60, 60);//Left right stroke heart circle
fill(255, 0, 0);
triangle(71, 469, 17, 400, 129, 400);//Left fill triangle
ellipse(48, 395, 54, 50);//Left left fill heart circle
ellipse(103, 395, 54, 50);//Left right fill heart circle
stroke(212, 212, 212);
line(110, 412, 118, 398);//Left shine
/**Right heart**/
noStroke();
fill(181, 0, 0);
triangle(418, 478, 474, 400, 354, 400);//Right stroke heart triangle
ellipse(385, 395, 60, 60);//Right left stroke heart circle
ellipse(443, 395, 60, 60);//Right right stroke heart circle
fill(255, 0, 0);
triangle(419, 469, 468, 400, 362, 400);//Right fill triangle
ellipse(388, 395, 54, 50);//Right left fill heart circle
ellipse(441, 395, 54, 50);//Right right fill heart circle
stroke(212, 212, 212);
line(447, 412, 455, 398);//Right shine
}
};

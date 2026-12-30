

  var currentScene;
var drawScene1 = function () {
    currentScene = 1; background(255, 255, 255);
    textFont(createFont("Blackadder ITC"));
  fill(0, 0, 0);
  textSize(44);
  text("Hurricane Times",173,117);

    textSize(13);
      textFont(createFont("arial"));
text("                      Presents of the following:\n\nTMH: A challenger that is competing Bennimus' Minecraft.\n\nTimothy Kostenko Productions: A Virus Worse Then Covid.",148,200);
text("Click to Continue",252,411);
  rect(178,121,243,1);
};
var drawScene2=function(){
    background(255, 255, 255);
        currentScene = 2;
              textFont(createFont("Blackadder ITC"));
  fill(0, 0, 0);
  textSize(44);
  text("Hurricane Times",173,50);
  rect(178,56,243,1);
      textSize(13);
      textFont(createFont("arial"));
    text("                            Person:\n                   Anonymous person",383,44);
    text(" Writer:\n TMH",87,33);
  rect(178,56,243,1);
  textSize(20);
  text("ANONYMOUS PERSON TAKES A CHALLENGE!",100,82);
  textSize(15);
text("                         Before we begin, let me tell you a few things:\n\nBennimus' Minecraft is the second most voted game on Khan Academy.\n It is still considered one of the greatest games made by a Khan Academy member.\n But now, it's days are limited.\n\nAn anonymous programmer is making a cool new version of minecraft.\n He started a week ago, but he is now already made 50 lines of it.\n It is set to release in late spring 2022, but at this pace, he can be finished by January.\n He plans on having 2D graphics, slash commands, and a mystery function.\n Also, if you have any additional questions ask me,\n\n TMH\n\n\n\n Click to continue.",20,163);
};
var drawScene3=function(){
    currentScene = 3;
    background(255, 255, 255);
      textFont(createFont("Blackadder ITC"));
  fill(0, 0, 0);
  textSize(44);
  text("Hurricane Times",173,50);
    textSize(13);
      textFont(createFont("arial"));
    text("                   JK Animations Clicker",383,53);
    text("                   Writer:\n Timothy Kostenko Productions",-1,33);
  rect(178,56,243,1);
  textSize(20);
  text("A VIRUS WORSE THEN COVID!",153,82);
  textSize(18);
  text("A lost family, a formula that looks\nlike blood that duplicate themselves\nevery 3.75 secconds... AND 80,000\nDONUT'S were stolen, in the middle\nof the night when Winston was asleep.\nThis is a real mystery that Winston &\nHopper are ready to investgate, but\nwhat are the blue winstons about?\nWho made them, and why? And\nwhat is the formula for? Where is\nWinstons Family? And Mostly\nImportant, WHERE ARE THE\n80,000 DONUTS that were under\n50 character password? Find out at \nlate November.\n\n\n(Top Picture shows the formula being\nexamined. bottom show the blue guy while\nwinston is sleeping)\n\n Thank you for reading this\n weeks newspaper,\n and see you next week",10,104); 
fill(255, 0, 0);
rect(350,131,239,152);
fill(255, 255, 255);
rect(350,283,239,33);
fill(102, 66, 0);
rect(350,307,239,49);
image(getImage("creatures/Winston"),386,284,44,44);
image(getImage("creatures/Hopper-Happy"),520,283,44,44);
fill(255, 0, 0);
textSize(10);
text("REC",550,347);

noStroke();
ellipse(474,329,23,10);
ellipse(477,333,14,5);
fill(176, 14, 14);
rect(350,376,239,152);
fill(209, 201, 209);
rect(350,504,239,33);
fill(74, 47, 1);
rect(350,534,239,49);
fill(217, 217, 4);
ellipse(408,514,43,44);
fill(255, 255, 255);
ellipse(526,515,43,44);
fill(0, 30, 255);
ellipse(524,514,43,44);
fill(204, 204, 6);
ellipse(408,507,42,16);
fill(255, 0, 0);
ellipse(415,520,15,18);
ellipse(519,520,15,18);
text("REC",550,569);
ellipse(576,566,8,8);
ellipse(576,344,8,8);
fill(0, 0, 0);
rect(404,506,5,1);
rect(418,506,5,1);
ellipse(528,506,7,7);
ellipse(511,506,7,7);
fill(255, 0, 0);
noStroke();
rect(392,536,35,10);
fill(125, 70, 2);
rect(369,541,60,12);
rect(369,511,9,41);
fill(230, 230, 230);
rect(376,506,16,37,20);

};
drawScene1();
mouseClicked = function() {
    if (currentScene === 1) {
        drawScene2();
    } else if (currentScene === 2) {
        drawScene3();
    } else if (currentScene === 3) {
        drawScene1();
    }
};
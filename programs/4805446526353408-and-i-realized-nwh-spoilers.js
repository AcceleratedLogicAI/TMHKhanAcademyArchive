//{
/*
    Made by - Addison
    
    I just watched Spiderman: No Way Home 2 days ago (Sunday) for the FIRST TIME and I LOVED     IT! IT WAS AMAZINGG! I'M STILL FREAKING OUT ABOUT IT!!
    
    I LOVED the Spidey trio with Tom, Andrew, Tobey's Peters, that was awesome and so           adorable!
    
    But WHYY did we have to make the whole world forget who Peter was?? I enjoying my           Spideychelle so much!!
    
    And Aunt May... (whimpers)
    
    Why does Marvel do this to our boy? He's so traumatized..
    
    But overall, I loved the movie!! I had to make a program, you know I had to.
    
    This program rings so much truth for me xD - Addison
    
    "I keep yelling at you, Peter 2!"
    xD
*/
//}

//{
fill(0, 0, 0);
textSize(20);
textAlign(CENTER, CENTER);
textFont(createFont("Bahnschrift Bold"));

var currentScene;

var drawScene1 =function(){    currentScene = 1;
    background(255, 71, 71);
    textSize(38);
    fill(0, 0, 0);
    text("When you thought\nJohn F. Walker\nwas the MCU \ncharacter you\nhated the most",200,200);
    fill(194, 0, 0);
    text("When you thought\nJohn F. Walker\nwas the MCU \ncharacter you\nhated the most",202,199);
};

var drawScene2 =function() {
    currentScene = 2;
    background(247, 72, 72);
    textSize(38);
    fill(0, 0, 0);
    text("Then you watch\nNo Way Home..",200,200);
    fill(194, 0, 0);
    text("Then you watch\nNo Way Home..",202,199);
};

var drawScene3 =function() {
    currentScene = 3;
    background(255, 71, 71);
    textSize(38);
    fill(0, 0, 0);
    text("And you realize..",200,200);
    fill(194, 0, 0);
    text("And you realize..",202,199);
};

var drawScene4 =function() {
    currentScene = 4;
    background(247, 72, 72);
    textSize(21);
    fill(0, 0, 0);
    text("That if Mysterio hadn't revealed Peter's\nidentity, MIT would've accepted him, MJ\nand Ned, Peter would never have gone to\nStephen for the spell, they wouldn't have\nmessed it up, Doc Ock, Green Goblin,\nElectro, Lizard, Sandman would've\nnever have come through, Aunt May\nwouldn't have died, Peter wouldn't have\nhad to make the entire world forget\nhe exists and wouldn't have had to live\nall alone with nobody to talk to about\nANYTHING and EVERYTHING",200,200);
    fill(194, 0, 0);
    text("That if Mysterio hadn't revealed Peter's\nidentity, MIT would've accepted him, MJ\nand Ned, Peter would never have gone to\nStephen for the spell, they wouldn't have\nmessed it up, Doc Ock, Green Goblin,\nElectro, Lizard, Sandman would've\nnever have come through, Aunt May\nwouldn't have died, Peter wouldn't have\nhad to make the entire world forget\nhe exists and wouldn't have had to live\nall alone with nobody to talk to about\nANYTHING and EVERYTHING",202,199);
};

var drawScene5 =function(){
    currentScene = 5;
    background(255, 71, 71);
    textSize(38);
    fill(0, 0, 0);
    text("2022 Update:\nMysterio is now\nthe most hated\nMCU character",200,200);
    fill(194, 0, 0);
    text("2022 Update:\nMysterio is now\nthe most hated\nMCU character",202,199);
};

drawScene1();

mouseClicked=function(){
    if (currentScene === 1) {
        drawScene2();
    }
    
    else if(currentScene === 2) {
        drawScene3();
    }
    
    else if(currentScene === 3) {
        drawScene4();
    }
    
    else if(currentScene === 4) {
        drawScene5();
    }
};
//} CODE

//I am currently working on the 1000 facts program.
//This is a step.
//As said in the program, you don't have to post.

var color1 = color(179, 140, 0);

var color2 = color(255, 254, 201);

var scene = 0;

var clicked = false;

var Background = function(){
    
    for (var i = 0; i < height; i++) {
    noStroke(); 
    fill(lerpColor(color2, color1, i / height)); 
    rect(0, i, width, -82); 
}

    fill(82, 14, 82);
    
};


mouseClicked = function(){
    clicked = true;
};


draw = function() {
    switch(scene){
        
        case 0:
        Background();
        textSize(104);
        text("GUYS!", 53, 233);
        textSize(37);
        text("Listen up", 133, 307);
        text("all coders!", 131, 353);
        text("(Click)", 157, 43);
        textSize(58);
        break;
        
        case 1:
        Background();
        textAlign(CENTER);
        text("I'm trying to get facts about 100 coders!", 44, 68, 324, 327);
        break;    
        
        case 2:
        Background();
        text("Random or popular, it doesn't matter!", 57, 63, 324, 327);
        break;
        
        case 3:
        Background();
        text("Honey Ghost? Green Ghost?", 57, 63, 324, 327);
        break;
        
        case 4:
        Background();
        text("It would be crazy to get Green Ghost.", 57, 68, 324, 327);
        break;
        
        case 5:
        Background();
        text("But still! Anyone who is reading this,", 57, 76, 324, 327);
        break;
        
        case 6:
        Background();
        text("Please tell us 1 - 10 facts about yourself!", 57, 72, 324, 327);
        break;
        
        case 7:
        Background();
        text("Why?", 57, 181, 324, 327);
        break;
        
        case 8:
        Background();
        text("I am making a program with 1000", 57, 62, 324, 327);
        break;
        
        case 9:
        Background();
        text("facts about me and other coders.", 57, 79, 324, 327);
        break;
        
        case 10:
        Background();
        text("It would be helpful if you lend a hand.", 57, 80, 324, 327);
        break;
        
        case 11:
        Background();
        text("Any person, any fact.", 57, 101, 324, 327);
        break;
        
        case 12:
        Background();
        text("You DO NOT have to, though.", 57, 102, 324, 327);
        break;
        
        case 13:
        Background();
        text("And no personal information.", 57, 106, 324, 327);
        break;
        
        case 14:
        Background();
        text("Age, name, school, etc, none of that.", 57, 102, 324, 327);
        break;
        
        case 15:
        Background();
        text("Do it if you like, after all,", 57, 102, 324, 327);
        break;
        
        case 16:
        Background();
        text("it's just a fun project I'm working on.", 57, 58, 324, 327);
        break;
        
        case 17:
        Background();
        text("Thank you for reading!", 57, 125, 324, 327);
        break;
        
        case 18:
        Background();
        text("", 57, 125, 324, 327);
        break;
        
        case 19:
        Background();
        text("", 57, 125, 324, 327);
        break;
        
        case 20:
        Background();
        text("", 57, 125, 324, 327);
        break;
        
        case 21:
        Background();
        text("", 57, 125, 324, 327);
        break;
        
        case 22:
        Background();
        text("Did you look at the code?", 57, 101, 324, 327);
        break;
        
        case 23:
        Background();
        text("Or did you keep clicking?", 57, 101, 324, 327);
        break;
        
        case 24:
        Background();
        text("Post @h if you found this.", 57, 125, 324, 327);
        break;
        
    }
        if(clicked === true){
            scene ++;
            clicked = false;
    }
    
};

/** Credits: RedSteve | Original Design **/

var color1 = color(237, 147, 237);
var color2 = color(0, 255, 217);
var scene = 0;
var clicked = false;
var Background = function(){
    for (var i = 0; i < height; i++) {
    noStroke(); 
    fill(lerpColor(color2, color1, i / height)); 
    rect(0, i, width, -82); 
}
    fill(0, 0, 0);
};

mouseClicked = function(){
    clicked = true;
};

draw = function() {
    switch(scene){
        case 0:
        Background();
        textSize(48);
        text("Khan Outfitters", 50, 174);
        text("Clickable", 110, 300);
        break;
        
        case 1:
        Background();
        textAlign(CENTER);
        text("Whats to come?", 44, 77, 324, 327);
        break;    
        
        case 2:
        Background();
        text("What could the game be?", 57, 121, 324, 327);
        break;
        
        case 3: 
        Background();
        textSize(45);
        text("What is Khan Outfitters?", 41, 106, 324, 372);
        break;
        
        case 5:
        Background();   
        text("What is Blackout Developments?", 19, 106, 361, 293);
        break;
        
        case 6:
        Background();
        text("What will the Khan Community Get?", 45, 134, 324, 327);
        break;
        
        case 7:
        Background();
        text("Who needs 15 developers for a game?", 45, 108, 324, 327);
        break;
        
        case 8:
        Background();
        text("Why so many.", 45, 112, 324, 327);
        break;
        
        case 9:
        Background();
        text("What will this game even possibly be about?", 57, 134, 324, 327);
        break;
        
        case 10:
        Background();
        text("Hmmmmmmmm..........", 46, 113, 324, 327);
        break;
        
        case 11:
        Background();
        text("HMMMM......", 57, 117, 324, 327);
        break;
        
        case 12:
        Background();
        textSize(36);
        text("*Strokes Chin Thinking*", 45, 99, 324, 327);
        break;
        
        case 13:
        Background();
        text("*Raises a eyebrow doing it*", 51, 132, 324, 327);
        break;
        
        case 14:
        Background();
        text("Hi, im Vixz!", 45, 147, 324, 327);
        break;
        
        case 15:
        Background();
        text("Khan outfitters is a game that is going to be released in 2025", 47, 107, 324, 327        );
        break; 
        
        case 16:
        Background();
        text("The game will be more better than any game on Khan combined.", 57, 144, 324, 327);
        break;  
        
        case 17:
        Background();
        text("Our team Blackout Developments is spending hours a day to work on the game.", 57, 144, 324, 327);
        break;
        
        case 18:
        Background();
        text("Who knows whats to come, heres a few words to describe it.", 42, 154, 324, 327);
        break;
        
        case 19:
        Background();
        text("Cartoony", 57, 132, 324, 327);
        break;
        
        case 20:
        Background();
        text("Simulator", 40, 172, 324, 327);
        break;
        
        case 21:
        Background();
        text("Brightish", 29, 170, 324, 327);
        break;
        
        case 22:
        Background();
        text("Fun", 41, 175, 324, 327);
        break;
        
        case 23:
        Background();
        text("Great player functions and mobility", 57, 135, 324, 327);
        break;
        
        case 24:
        Background();
        text("Level up and gain more money", 42, 171, 324, 327);
        break;
        
        case 25:
        Background();
        text("This has been brought to you by: Blackout Developments.", 34, 160, 324, 327);
        break;
        
    
    }
        if(clicked === true){
            scene ++;
            clicked = false;
            
    }
};

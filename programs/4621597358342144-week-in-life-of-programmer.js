
//Why did I make this?
//I dunno.


var color1 = color(240, 160, 0);

var color2 = color(174, 0, 255);

var scene = 0;

var clicked = false;


var Background = function(){
    for (var i = 0; i < height; i++) {
    noStroke(); 
    fill(lerpColor(color2, color1, i / height)); 
    rect(0, i, width, -82); 
}

    fill(55, 0, 143);
    
};


mouseClicked = function(){
    clicked = true;
};


draw = function() {
    switch(scene){
        case 0:
        Background();
        textSize(58);
        text("A Week", 117, 103);
        text("in the", 137, 174);
        text("Life of a", 113, 247);
        text("Programmer", 59, 328);
        textSize(31);
        break;
        
        case 1:
        Background();
        textAlign(CENTER);
        text("Monday: Debugging Day", 44, 162, 324, 327);
        break;    
        
        case 2:
        Background();
        text("Morning: Wakes up with a pounding headache. Realizes it's because he left his debugger running all night.", 57, 85, 324, 327);
        break;
        
        case 3:
        Background();
        text("Afternoon: Spends hours staring at a blank screen, convinced the bug is hiding in plain sight.", 51, 105, 324, 408);
        break;
        
        case 4: 
        Background();
        textSize(31);
        text("Evening: Accidentally deletes the entire project. Cries.", 41, 154, 324, 372);
        break;
        
        case 5:
        Background();   
        text("Tuesday: Feature Friday on a Tuesday", 19, 177, 361, 293);
        break;
        
        case 6:
        Background();
        text("Morning: Boss announces a new feature that requires rewriting the entire codebase.", 53, 95, 324, 327);
        break;
        
        case 7:
        Background();
        text("Afternoon: Attempts to explain the absurdity of the request to the boss. Fails miserably.", 45, 133, 324, 327);
        break;
        
        case 8:
        Background();
        text("Evening: Starts rewriting the codebase. Cries again.", 45, 140, 324, 327);
        break;
        
        case 9:
        Background();
        text("Wednesday: Code Review Chaos", 48, 170, 324, 327);
        break;
        
        case 10:
        Background();
        text("Morning: Submits code for review. Gets a comment saying, 'This code is so bad, it's beautiful.'", 46, 114, 324, 327);
        break;
        
        case 11:
        Background();
        text("Afternoon: Argues with the reviewer about the merits of their code.", 47, 158, 324, 327);
        break;
        
        case 12:
        Background();
        textSize(31);
        text("Evening: Realizes the reviewer is right. Cries again.", 58, 138, 324, 327);
        break;
        
        case 13:
        Background();
        text("Thursday: Tech Talk Thursday", 51, 132, 324, 327);
        break;
        
        case 14:
        Background();
        text("Morning: Gives a tech talk on the history of programming languages. Audience falls asleep halfway through.", 45, 70, 324, 327);
        break;
        
        case 15:
        Background();
        text("Afternoon: Attends a tech talk on the latest JavaScript framework. Doesn't understand a word.", 47, 107, 324, 327        );
        break; 
        
        case 16:
        Background();
        text("Evening: Spends the rest of the day trying to figure out why he chose a career in tech.", 57, 118, 324, 327);
        break;  
        
        case 17:
        Background();
        text("Friday: Casual Friday", 57, 192, 324, 327);
        break;
        
        case 18:
        Background();
        text("Morning: Comes to work wearing a ninja costume. Gets fired.", 42, 132, 324, 327);
        break;
        
        case 19:
        Background();
        text("Afternoon: Sits at home, unemployed. Cries again.", 57, 132, 324, 327);
        break;
        
        case 20:
        Background();
        text("Evening: Starts planning a career change. Considers becoming a ninja.", 40, 133, 324, 327);
        break;
        
        case 21:
        Background();
        text("Saturday: Hackathon", 47, 195, 324, 327);
        break;
        
        case 22:
        Background();
        text("Morning: Attends a hackathon. Teams up with a group of people who can't code.", 41, 124, 324, 327);
        break;
        
        case 23:
        Background();
        text("Afternoon: Spends the entire day trying to explain basic programming concepts.", 51, 135, 324, 327);
        break;
        
        case 24:
        Background();
        text("Evening: Gives up and goes home to watch Netflix.", 51, 150, 324, 327);
        break;
        
        case 25:
        Background();
        text("Sunday: Relax and Recharge", 46, 170, 324, 327);
        break;
        
        case 26:
        Background();
        textSize(28);
        textAlign(CENTER);
        text("Morning: Sleeps in until noon.", 203, 232);
        break;
        
        case 27:
        Background();
        textSize(36);
        text("Afternoon: Figures out ninjas get pretty high pay.", 44, 126, 324, 327);
        break;
        
        case 28:
        Background();
        text("Evening: Starts planning his escape from the tech industry.", 57, 121, 324, 327);
        break;
        
        case 29:
        Background();
        text("Thank you for reading!", 51, 157, 324, 408);     
        break;
        
        case 30:
        Background();
        text("Post 'BadWeek' if you read the whole thing!", 51, 147, 324, 408);
        break;
        
    }
        if(clicked === true){
            scene ++;
            clicked = false;
    }
    
};

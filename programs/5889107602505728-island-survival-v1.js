//credits to: https://www.khanacademy.org/cs/-/6337380728700928

//I'm sorry, this is such a dark program :| xD

/**
12/10/2016 || MinyoungSong

*/

var scene = "start";



draw = function() {

    if(scene === "start"){

        background(156, 243, 255);
        
        var f = createFont("chalkboard");
        
        textFont(f);
        
        textSize(50);
        fill(0, 68, 255);
        text("Island Survival!", 25, 106);
        
        textSize(30);
        fill(43, 160, 255);
        text("Click to start", 100, 156);
        
        textSize(20);
        fill(99, 185, 255);
        text("''You wake up. You are lying on wet sand. \nThen, you suddenly remember: Your ship \nmet a storm and you're the only survivor \nleft. You realize that...''", 20, 230);
        
        textSize(25);
        fill(255, 0, 0);
        text("You're on your OWN.", 80, 350);
        
        if (mouseIsPressed){
            scene = "level 1";
        }

}

    if(scene === "level 1"){
    
        background(171, 255, 251);
    
        textSize(30);
    
        fill(0, 0, 0);
    
        text("A bear is in front of you! But it doesn't know that you're there. You have 4 choices:\npress a to black out\npress b to run away into a cave\npress c to expose yourself\npress d to stay where you are",5,6,width,height);
    
        
    
        
    
     }
    
     if(scene==="level 2"){
    
         background(255, 255, 255);
    
       text("You're dead, what else?",5,6,width,height);
    
     }
    
     if(scene==="level 2a"){
    
              background(255, 255, 255);
    
       text("There is a steep cliff-like hole gaping at you in the cave. Now you have 2 choices:\npress e to jump all the way down (you don't know if the hold is bottomless)\npress f to stay where you are",5,6,width,height);
    
       
    
     }
    
      if(scene==="level 2b"){
    
          background(252, 252, 252);
    
           text("Now you have 3 choices:\npress g to battle the bear\npress h to stay where you are\npress i to run away",5,6,width,height);
    
      }
    
        if(scene==="level 2c"){
    
                 background(252, 252, 252);
    
           text("The bear ate you in one gulp. The island you were stranded was named BearLand. Your cracked skeleton was found by an expedition team 100 years later.",5,6,width,height);
    
        }
     if(scene==="level 3"){
         background(255, 255, 255);
         text("You died",155,200);
     }
     if(scene==="level 3a"){
            background(255, 255, 255);
             text("The bear found you! It chomped you in half.",12,141,width,height);
     }
      if(scene==="level 3b"){
           background(255, 255, 255);
             text("You killed the bear with your hammer. Wait. Is that a phone in the bear's fur? Now you have 3 choices:\npress j to die\npress k to eat the bear\npress l to get the phone",12,14,width,height);
      }
        if(scene==="level 3c"){
           background(255, 255, 255);
             text("Ummm... The bear was hungry, and eventually found you. The bear \nate you.",12,14,width,height);
      }
          if(scene==="level 3d"){
           background(255, 255, 255);
             text("Animals tend to rush at things that move fast. It's their natural instinct. You could have lived if you moved slowly. The bear rushed at you and swiped its massive paw. You died. At least without pain.",12,14,width,height);
      }
      
       if(scene==="level 4"){
         background(255, 255, 255);
         text("You died. Duh",11,38);
     }
      if(scene==="level 4a"){
         background(255, 255, 255);
         text("You died from a severe \nstomachache.",5,200);
     }
      if(scene==="level 4b"){
         background(255, 255, 255);
         fill(255, 0, 0);
         text("It's a phone! You are saved! Now you have 3 choices:\npress m to sail away\npress n to turn on the phone\npress o to take the battery out of the phone",2,3,width,height);
     }
       if(scene==="level 5"){
           background(255, 255, 255);
             text("Good choice. With your phone as a GPS, you sail peacefully. Click to find out what will happen.",12,141,width,height);
             if (mouseIsPressed) {
                 background(255, 255, 255);
                 fill(0, 0, 0);
             text("Everything was good until... YOU MET A STORM! You can see land ahead, you were so close, but you fell into the sea and drowned. Still, you were so close, sooo close...",12,141,width,height);
             
             scene = "fdsafds";
             }
             
       }
        if(scene==="level 5a"){
             background(255, 255, 255);
             text("Now you have 4 choices:\npress p to play a game\npress q to call somebody\npress r to Take a selfi\npress s to smash the phone",12,68,width,height);
        }
            if(scene==="level 5b"){
             background(255, 255, 255);
             text("The phone explodes",12,141,width,height);
        }
                if(scene==="level 6"){
             background(255, 255, 255);
             text("you got addicted and played the game all week without eating or sleeping, so you died. (at least you were happy)",12,141,width,height);
        }
                if(scene==="level 6a"){
             background(255, 255, 255);
             text("A rescue expedition team answers. They say they will be able to come after a day. Now you have 2 choices:\npress t to explore the island\npress u to sit and wait",12,141,width,height);
        }
                if(scene==="level 6b"){
             background(255, 255, 255);
             text("Seeing your reflection and realizing how ugly you are, you become so shocked, you die from a heart attack.",12,141,width,height);
        }
                if(scene==="level 6c"){
             background(255, 255, 255);
             text("By smashing the phone, it fizzes and creates fire!\n now you have  choices:\npress v to grill the bear meat and eat it\npress w to make a torch",12,141,width,height);
        }
               if(scene==="level 7"){
             background(255, 255, 255);
             text("You find a raspberry shrub. But the expedition team finds you and tells you to come quickly.\nNow you have 3 choices:\npress x to destroy the bush (sour grapes)\npress y to drool\npress z to collect berries and then go",11,11,width,height);
        }
               if(scene==="level 7a"){
             background(255, 255, 255);
             text("The wife of the bear you just killed found you and ate you. Later, the expedition team searched the island, but only found a shattered phone.",12,141,width,height);
        }
                   if(scene==="level 7b"){
             background(255, 255, 255);
             text("Bear meat is poisonous, so if you ate it raw, you would have died. But grilling it did the job. You enjoy mouthfuls of bear meat, but you die because you ate too much and your stomach bursted.",12,11,width,height);
        }
                   if(scene==="level 7c"){
             background(255, 255, 255);
             text("You find making the torch a lot harder than you thought. You get blisters on your palm, and it hurt so much you couldn't do anything with your hand, so you starved to death.",12,11,width,height);
        }
                       if(scene==="level 8"){
             background(255, 255, 255);
             text("Why would you do that?!",12,141,width,height);
        }
                       if(scene==="level 8a"){
             background(255, 255, 255);
             text("Awkward...",12,141,width,height);
        }
                       if(scene==="level 8b"){
             background(255, 255, 255);
             text("Best choice yet!",12,141,width,height);
        }
        keyPressed = function() {
    
            if (key.toString() === "a" && scene === "level 1") {     
    
           scene= "level 2";
    
    
    
        }
    
          if (key.toString() === "b" && scene === "level 1") {
    
                 scene= "level 2a";
    
             
    
        }
    
          if (key.toString() === "c" && scene === "level 1") {
    
                 scene= "level 2b";
    
          }
    
            if (key.toString() === "d" && scene === "level 1") {
    
                   scene= "level 2c";
    
        }
    
        
    
        };   
    
        if (keyIsPressed && key.toString() === "e" && scene === "level 2a") {
    scene= "level 3";
     }
      if (keyIsPressed && key.toString() === "f" && scene === "level 2a") {
          scene = "level 3a";
      }
       if (keyIsPressed && key.toString() === "g" && scene === "level 2b") {
           scene= "level 3b";
       }
        if (keyIsPressed && key.toString() === "h" && scene === "level 2b") {
            scene= "level 3c";
       }
        if (keyIsPressed && key.toString() === "i" && scene === "level 2b") {
            scene= "level 3d";
       }
       
        if (keyIsPressed && key.toString() === "j" && scene === "level 3b") {
    scene= "level 4";
     }
     
        if (keyIsPressed && key.toString() === "k" && scene === "level 3b") {
     scene= "level 4a";
     }
     
        if (keyIsPressed && key.toString() === "l" && scene === "level 3b") {
    scene= "level 4b";
     }
      if (keyIsPressed && key.toString() === "m" && scene === "level 4b") {
     scene= "level 5";
     }
       if (keyIsPressed && key.toString() === "n" && scene === "level 4b") {
     scene= "level 5a";
     }
       if (keyIsPressed && key.toString() === "o" && scene === "level 4b") {
     scene= "level 5b";
     }
    
     
        if (keyIsPressed && key.toString() === "p" && scene === "level 5a") {
     scene= "level 6";
     }
        if (keyIsPressed && key.toString() === "q" && scene === "level 5a") {
     scene= "level 6a";
     }
        if (keyIsPressed && key.toString() === "r" && scene === "level 5a") {
     scene= "level 6b";
     }
        if (keyIsPressed && key.toString() === "s" && scene === "level 5a") {
     scene= "level 6c";
     }
      if (keyIsPressed && key.toString() === "t" && scene === "level 6a") {
     scene= "level 7";
     }
       if (keyIsPressed && key.toString() === "u" && scene === "level 6a") {
     scene= "level 7a";
     }
       if (keyIsPressed && key.toString() === "v" && scene === "level 6c") {
     scene= "level 7b";
     }
        if (keyIsPressed && key.toString() === "w" && scene === "level 6c") {
     scene= "level 7c";
     }
        if (keyIsPressed && key.toString() === "x" && scene === "level 7") {
     scene= "level 8";
     }
        if (keyIsPressed && key.toString() === "y" && scene === "level 7") {
     scene= "level 8a";
     }
        if (keyIsPressed && key.toString() === "z" && scene === "level 7") {
     scene= "level 8b";
     }
};

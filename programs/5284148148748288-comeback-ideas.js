/*
By ApolloDragon
Ocotber 2022

Comeback Ideas (to teachers, friends, and bullies)

- NOTE THAT I GOT SOME OF THESE OFF TIKTOK AND INSTAGRAM

Sub for a McRib
https://www.khanacademy.org/computer-programming/apollodragon/4701178029359104
*/

//setup
smooth();
noStroke();
var sceneNumber = 1;

//timeout function credit goes to Green Ghost and KWC =)
var setTimeout = function(time) {
    this[["KAInfiniteLoopCount"]] = time;
};
setTimeout(-Infinity);
textAlign(CENTER, CENTER);

//scenes +)
//{
    var scene1 = function() {
        background(255, 255, 255);
        for(var i = 0; i < 326; i++) {
            noStroke();
            fill(lerpColor(
                color(255, 175, 84), 
                color(104, 38, 235), i / 500));
            rect(0, i, 500, 259);
        }
        noStroke();
        fill(30, 133, 140);
        rect(0, 17, width, 162);
        textFont(createFont('TREBUCHET MS'), 63);
        textAlign(CENTER);
        fill(255, 255, 255);
        text("COMEBACK IDEAS", 250, 121);
        textFont(createFont('ROCKWELL'));
        textSize(18);
        fill(255, 255, 255);
        text("Disclaimer: these are mostly just supposed\nto be for laughs, but some of these can get\nyou into trouble. Please use at your own risk.", 289, 237);
        text("By ApolloDragon", 250, 159);
        pushStyle();
            fill(255, 255, 255);
            stroke(0);
            strokeWeight(4);
            ellipse(154, 375, 130, 130);
            line(121,433, 41, 607);
            line(191,507, 112, 454);
            line(10,499, 111, 453);
            stroke(255, 255, 255);
            line(349,316, 271, 376);
            noStroke();
            fill(0, 0, 0);
            ellipse(156,377, 13, 75);
            ellipse(177,377, 13, 75);
        popStyle();
    };
    var scene2 = function() {
        background(199, 91, 199);
        text("Teacher: you shouldve gone to the bathroom before\nclass.\n\nYou: Are you trying to say I can control my bladder?\nI didn't need to go then, but I need to go now.", 250, 209);
    };
    var scene3 = function() {
        background(199, 91, 199);
        text("Other kid: I didn't ask for your opinion.\n\nYou: then why are you listening?", 250, 209);
    };
    var scene4 = function() {
        background(199, 91, 199);
        text("Teacher: you can't fall asleep in my class.\n\nYou: maybe if you were a little quieter, I could.", 250, 209);
    };
    var scene5 = function() {
        background(199, 91, 199);
        text("Teacher: You're now in trouble cuz you didn't do your\nhomework.\n\nYou: why am I getting in trouble for something I didn't\ndo?", 250, 209);
    };
    var scene6 = function() {
        background(199, 91, 199);
        text("Teacher: The bell doesn't dismiss you.\n\nYou: then why is it here in the first place?", 250, 209);
    };
    var scene7 = function() {
        background(199, 108, 199);
        text("Teacher: School is not the place to sleep.\n\nYou: then home isn't the place for\nstudying.", 250, 209);
    };
    var scene8 = function() {
       background(199, 108, 199);
        text("Teacher: You think this is funny?!\n\nYou: yes that's why I laughed.", 250, 209);
    };
    var scene9 = function() {
       background(199, 108, 199);
       text("Other kid: you never smile.\n\nYou: around you? you're right, I don't", 250, 209);
    };
    var scene10 = function() {
       background(199, 108, 199);
       text("Other kid: you're such a nerd.\n\nYou: gee thanks for calling me smart.", 250, 209);
    };
    var scene11 = function() {
       background(199, 108, 199);
       text("Other kid: You're trash.\n\nYou: Trash day's tomorrow. Looks like you're\ngetting a free ride to the dump.", 250, 209);
    };
    var scene12 = function() {
       background(199, 108, 199);
       text("Parent: Clean your room\n\nYou: But ain't this YOUR house?", 250, 209);
    };
    var scene13 = function() {
       background(199, 108, 199);
       text("Other kid: You're ugly.\n\nYou: Sorry I ain't yo mirror", 250, 209);
    };
    var scene14 = function() {
       background(199, 108, 199);
       text("Teacher: would you like to repeat that to the rest\nof the class?\n\nYou: no that's why I whispered it.", 250, 209);
    };
//}

//playing all scenes
draw = function() {
    background(255, 255, 255);
    cursor('cell');
    
    if(sceneNumber === 1) {
        scene1();
    }else if(sceneNumber === 2) {
        scene2();
    }else if(sceneNumber === 3) {
        scene3();
    }else if(sceneNumber === 4) {
        scene4();
    }else if(sceneNumber === 5) {
        scene5();
    }else if(sceneNumber === 6) {
        scene6();
    }else if(sceneNumber === 7) {
        scene7();
    }else if(sceneNumber === 8) {
        scene8();
    }else if(sceneNumber === 9) {
        scene9();
    }else if(sceneNumber === 10) {
        scene10();
    }else if(sceneNumber === 11) {
        scene11();
    }else if(sceneNumber === 12) {
        scene12();
    }else if(sceneNumber === 13) {
        scene13();
    }else if(sceneNumber === 14) {
        scene14();
    }
};

//mouseClicked function
mouseClicked = function () {
    sceneNumber++;
};

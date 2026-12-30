//Yay new subpage!

//Also, credit to SP for the gradient function.







 
//code 👇





//variable
var currentscene;

//scenes
var drawScene1 = function() {
    currentscene = 1;
    //background
    background(random(255), random(255), random(255));
    noStroke();
    for (var i = 0; i < 400; i += 10) {
        fill(0, 4);
        rect(0, 0, width, i);
}
fill(255, 255, 255);
textAlign(CENTER, CENTER);
textSize(50);
textFont(createFont("Cursive"));
text("MearvuRae343's\nSubpage!", 200, 80);
textSize(25);
text("Click to continue", 200, 350);
};
var drawScene2 = function() {
    currentscene = 2;
    //background
    background(random(255), random(255), random(255));
    noStroke();
    for (var i = 0; i < 400; i += 10) {
        fill(0, 4);
        rect(0, 0, width, i);
}
fill(255, 255, 255);
textSize(50);
textFont(createFont("Monospace"));
text("About Me", 200, 80);
textSize(15);
text(" I am a programmer of a certain gender\nthat is a certain age old. I live somewhere\nin the Solar System either on Mars or on\nPluto. (Or I might live on Jupiter. We'll\nnever know.) I am somewhere between\nbeginner and intermediate. I like to make\nclickthroughs as well as graphics\nand pixel art.", 200, 250);
};
var drawScene3 = function() {
    currentscene = 3;
    //background
    background(random(255), random(255), random(255));
    noStroke();
    for (var i = 0; i < 400; i += 10) {
        fill(0, 4);
        rect(0, 0, width, i);
}
fill(255, 255, 255);
textSize(50);
textFont(createFont("Monospace"));
text("How to sub", 200, 80);
textSize(15);
text(" To sub to me (•Ravenclaw💙•) all you\nneed to do is post anything under three\ncharacters in the sub thread in the T&T.\nMost people type a simple period.", 200, 250);
};
var drawScene4 = function() {
    currentscene = 4;
    //background
    background(random(255), random(255), random(255));
    noStroke();
    for (var i = 0; i < 400; i += 10) {
        fill(0, 4);
        rect(0, 0, width, i);
}
fill(255, 255, 255);
textSize(50);
textFont(createFont("Monospace"));
text("Why to sub", 200, 80);
textSize(15);
text(" Subbing allows you to recive my\nprograms before others do. Obviously you\ndon't need to sub. But if you have any\nintention of view one of my programs again\n I suggest you do so. :)", 200, 250);
};
var drawScene5 = function() {
    currentscene = 5;
    //background
    background(random(255), random(255), random(255));
    noStroke();
    for (var i = 0; i < 400; i += 10) {
        fill(0, 4);
        rect(0, 0, width, i);
}
fill(255, 255, 255);
textSize(50);
textFont(createFont("Monospace"));
text("Other stuff", 200, 80);
textSize(15);
text(" - If you have any ideas for programs\nyou can post them in the T&T. I am running\nout of ideas...", 200, 250);
};

//draws the first scene
drawScene1();

//changes the scene
mouseClicked = function() {
    if (currentscene === 1) {
        drawScene2();
    }
    else if (currentscene === 2) {
        drawScene3();
    }
    else if (currentscene === 3) {
        drawScene4();
    }
    else if (currentscene === 4) {
        drawScene5();
    }
    else if (currentscene === 5) {
        drawScene1();
    }
};




//hi, you've reached the bottom!

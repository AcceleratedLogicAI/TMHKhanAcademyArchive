var click = 0;
var age = 1;
var aging = false;
var canClick = true;

//button
var bSize = 150;
var bPosX = 200;
var bPosY = 200;
var bSize2 = 150;
var bPosX2 = 200;
var bPosY2 = 200;
var b2 = false;

//text
var mSize = 22;
var message = "Click on the button";
var posX = 200;
var posY = 320;
var buttonText = "Next";
var bmPosX = 200;
var bmPosY = 200;
var bMSize = 40;
var buttonText2 = "Next";
var bmPosX2 = 200;
var bmPosY2 = 200;
var bMSize2 = 40;

//colors
var backColor = color(186, 219, 255);
var buttonColor = color(255, 89, 89);
var buttonColor2 = color(255, 89, 89);
var buttonNormalColor = color(255, 89, 89);
var buttonNormalColor2 = color(255, 89, 89);
var bmColor = color(0, 0, 0);
var mColor = color(54, 64, 255);

draw = function() {
    background(backColor);
    
    //buttons
    fill(buttonColor);
    ellipse(bPosX, bPosY, bSize, bSize);
    if (b2) {
        fill(buttonColor2);
        ellipse(bPosX2, bPosY2, bSize2, bSize2);
    }
    //button text
    stroke(0, 0, 0);
    fill(bmColor);
    textAlign(CENTER, CENTER);
    textSize(bSize / 4);
    text(buttonText, bPosX, bPosY);
    if (b2) {
        textSize(bSize2 / 4);
        text(buttonText2, bPosX2, bPosY2);
    }
    //message
    fill(mColor);
    textSize(mSize);
    text(message, posX, posY);
    //age
    if (aging) {
        fill(82, 82, 82);
        textSize(25);
        text("Age: " + age, 45, 18);
    }
};

mousePressed = function() {
    if (dist(mouseX, mouseY, bPosX, bPosY) < bSize/2) {
        buttonColor = color(199, 73, 73);
    }
    if (dist(mouseX, mouseY, bPosX2, bPosY2) < bSize2/2 && b2) {
        buttonColor2 = color(199, 73, 73);
    }
    //text(mouseX + "," + mouseY, 200, 100);
};
mouseClicked = function() {
    if (dist(mouseX, mouseY, bPosX, bPosY) < bSize/2 && canClick) {
        click++;
    }
    if (dist(mouseX, mouseY, bPosX2, bPosY2) < bSize2/2 && b2) {
        click++;
    }
    
    if (click === 35 && dist(mouseX, mouseY, 205, 332) < 10) {
        click++;
    }
    
    if (dist(mouseX, mouseY, bPosX, bPosY) < bSize/2 || (dist(mouseX, mouseY, bPosX2, bPosY2) < bSize2/2 && b2) || click === 36) {
        //clicks
        if (click === 1) {
            message = "Wow";
        }
        if (click === 2) {
            message = "You pressed the button";
        }
        if (click === 3) {
            message = "I didn't expect you\nto be so skilled";
        }
        if (click === 4) {
            message = "...";
        }
        if (click === 5) {
            message = "What's that you say?";
        }
        if (click === 6) {
            message = "It's your birthday??";
            buttonText = "Yes";
        }
        if (click === 7) {
            message = "I don't believe you";
            buttonText = "No,\nreally";
        }
        if (click === 8) {
            message = "Hmm, let me test you...";
            buttonText = "Okay";
        }
        if (click === 9) {
            message = "What day is your b-day on?";
            buttonText = "Sep. 1";
            b2 = true;
            buttonText2 = "Sep. 3";
            bPosX = 120;
            bPosX2 = 280;
            bmPosX = 120;
            bmPosX2 = 280;
        }
        if (click === 10) {
            message = "WRONG!";
            buttonText = "Next";
            b2 = false;
            bPosX = 200;
            bmPosX = 200;
        }
        if (click === 11) {
            message = "If you don't even know that,\nit must not be your b-day!";
            buttonText = "...";
        }
        if (click === 12) {
            message = "...Ok, don't look at me like that.";
            buttonText = "Cheater";
        }
        if (click === 13) {
            message = "Well, maybe I did maybe it\nimpossible to win.";
            buttonText = "Yes";
        }
        if (click === 14) {
            message = "So this time, I'll play fair.";
            buttonText = "Alright";
        }
        if (click === 15) {
            aging = true;
            message = "See that number in the top left?";
            buttonText = "Yeah";
        }
        if (click === 16) {
            message = "That's your current age.";
            buttonText = "Next";
        }
        if (click === 17) {
            message = "Get it to 16 and you win!\nGot it?";
            buttonText = "Yessir!";
        }
        if (click === 18) {
            message = "Go for it!";
            buttonText = "+1";
        }
        if (click === 19) {
            age++;
            message = "You're an Infant";
            buttonText = "+1";
        }
        if (click === 20) {
            age++;
            message = "Press it!";
            buttonText = "+1";
        }
        if (click === 21) {
            age++;
            message = "You're a fast ager (and clicker)";
            buttonText = "+1";
        }
        if (click === 22) {
            age++;
            message = "Too EZ";
            buttonText = "+1";
        }
        if (click === 23) {
            age++;
            message = "Actually stop";
            buttonText = "+1";
        }
        if (click === 24) {
            age++;
            message = "Don't press it again";
            buttonText = "+1";
        }
        if (click === 25) {
            age++;
            message = "YOU DARE INSULT MY POWER?!";
            buttonText = "Yes\n+1";
        }
        if (click === 26) {
            age++;
            message = "FOOL!!!";
            buttonText = "+1";
            mSize = 50;
        }
        if (click === 27) {
            age++;
            message = "Take that!";
            buttonText = "+1";
            mSize = 30;
            bSize = 150;
            bPosX = 100;
            bPosY = 100;
        }
        if (click === 28) {
            age++;
            message = "I triple dog dare you\nNOT to touch it";
            buttonText = "+1";
            mSize = 30;
            bSize = 50;
            bPosX = 300;
            bPosY = 100;
        }
        if (click === 29) {
            age++;
            message = "You'll never find it...";
            buttonText = "+1";
            mSize = 20;
            bSize = 8;
            bPosX = 25;
            bPosY = 20;
        }
        if (click === 30) {
            age++;
            message = "YOU DID IT AGAIN!!!\nTry finding it now ( •̀ᴗ•́ )";
            buttonText = "+1";
            mSize = 30;
            bSize = 3;
            bPosX = 399;
            bPosY = 399;
        }
        if (click === 31) {
            age++;
            message = "NOOOO!!!\nYou are almost there!";
            buttonText = "+1";
            mSize = 30;
            bSize = 100;
            bPosX = 200;
            bPosY = 200;
        }
        if (click === 32) {
            age++;
            message = "PSYCHE!!\nMWA HA HA!";
            buttonText = "";
            mSize = 60;
        }
        if (click === 33) {
            message = "Checkmate.";
            buttonText = "How?!";
            mSize = 30;
        }
        if (click === 34) {
            buttonText = "";
            message = "Well, by using a transferral clickometer I was able to hack into the mainframe\n and steal all your data using sophisticated AI. I then sold it\n to an underground black market trader who was able to wipe\n the text of the button... But, I'll spare you the details.";
            mSize = 10;
            //posY = 350;
        }
        if (click === 35) {
            message = "The point is:\nNo more +1 for you.";
            buttonText = "";
            mSize = 22;
            canClick = false;
        }
        if (click === 36) {
            age++;
            message = "WHAAAT?!";
            buttonText = "Oh yeah";
            mSize = 30;
            canClick = true;
        }
        if (click === 37) {
            message = "This is so embarrassing ノ(ー_ー)";
            buttonText = "Woot!";
            mSize = 20;
        }
        if (click === 38) {
            message = "Well, if I must admit defeat...";
            buttonText = "?";
            mSize = 20;
        }
        if (click === 39) {
            message = "HAPPY BIRTHDAY\nAVERY!!!";
            buttonText = "Next";
            mSize = 40;
        }
        if (click === 40) {
            message = "I hope that you enjoyed my litte quest\nand I will do all your chores for the next week\nand I'll make your lunch for Friday!";
            buttonText = "Bye!";
            mSize = 20;
        }
        if (click === 41) {
            message = "";
            buttonText = "";
            mSize = 20;
        }
    }
};

mouseReleased = function() {
    buttonColor = buttonNormalColor;
    buttonColor2 = buttonNormalColor2;
};

//Replace the question marks with the correct info
var loginUsername = "?";
var loginPassword = "?";

draw = function() {
    var username = "J";
    var password = "password";
    if(loginUsername === username && loginPassword === password) {
        textAlign(CENTER, CENTER);
        background(255, 0, 0, 50);
        fill(0, 0, 0);
        textSize(45);
        text("Attempt Succesful!", 200, 150);
        textSize(30);
        fill(255, 0, 255);
        text("Click to play a game", 200, 250);
        var x = 0;
        var y = 160;
        mousePressed = function (){
            draw = function() {
                textAlign(LEFT, BASELINE);
                background(0, 123, 255);
                fill(150, 250, 100);
                noStroke();
                rect(0, 300, 100, 100);
                rect(260, 300, 200, 100);
                image(getImage("avatars/aqualine-sapling"), x, y, 150, 150);
                x+=1;
                //Jumping!
                if(mouseIsPressed === false && x >= 50 && x <= 180) {
                    y += 10;
                }
                if (y > 300) {
                    textSize(50);
                    text("You Lose", 80, 100);
                    textSize(20);
                    fill(255, 255, 255);
                    text("Press RESTART to try again.", 60, 130);
                    y += 30;
                }
                else if(mouseIsPressed && x >= 5) {
                    y = 80;
                }
                else if(mouseIsPressed === false && x > 180) {
                    y = 160;
                } 
                //When finished
                if (x >= 380 && y < 300) {
                    textSize(50);
                    text("YOU WIN!", 80, 100);
                    textSize(20);
                    fill(255, 255, 255);
                    text("Press RESTART to begin again.", 60, 130);
                }
            };
    };
    }
    else {
        background(255, 0, 0, 50);
        fill(0, 0, 0);
        textSize(40);
        textAlign(CENTER, CENTER);
        text("Type the CORRECT username and password in the first two lines of code to login.", 50, -60, 300, 500);
        mousePressed = function() {
            background(255, 0, 0, 50);
            fill(0, 0, 0);
            textSize(40);
            textAlign(CENTER, CENTER);
            text("Type the CORRECT username and password in the first two lines of code to login.", 50, -20, 300, 400);
        };
    }
};//Do NOT Open This Code!

var x = [], y = [], colors = [];
//add xspeed and yspeed arrays
var xspeed = [], yspeed = [];
var n = 2;

var addBall = function(xx, yy)
{
    x.push(xx);
    y.push(yy);
    //push to xspeed and yspeed arrays too.
    xspeed.push(random(2,7));
    yspeed.push(random(2,7));
    colors.push(color(random(255), random(255), random(255)));
};

//start off with fixed # of balls.
for(var i=0; i<n; i++) 
{
    addBall(100, 100);
}

textSize(32);
var score = 0, lives = 5;
rectMode(CENTER);
imageMode(CENTER);




draw = function() {
    background(255);
    fill(0);
    text("Score: " + score, 10, 30);
    for(var i=0; i<lives; i++) 
    {
        image(getImage("cute/Heart"), 375 - 35 * i, 20, 30, 50);
    }
    
    //paddle placement
    fill(133, 46, 46);
    rect(mouseX, 390, 150, 20);
    
    
    // balls placement
    for(var i=0; i<x.length; i++) 
    {
        fill(colors[i]);
        ellipse(x[i], y[i], 25, 25);
        
        //bouncing ball logic
        //x speed
        x[i] += xspeed[i];
        
        //check for right edge
        if (x[i] >= 375) 
        {
            xspeed[i] = -random(2,7);
        }
        //check for left edge
        if (x[i] <= 25) 
        {
            xspeed[i] = random(2,7);
        }
        //y speed
        y[i] += yspeed[i];
        
        //check for top edge
        if (y[i] <= 12) {
            yspeed[i] = random(2,7);
        }
        
        //check for bottom edge
        if (y[i] >= 375) 
        {
            // if (mouseX-75 < x[i] && x[i] < mouseX+75) 
            if (abs(x[i]-mouseX) < 75)
            {
                yspeed[i] = -random(2,7);
                score++;
            }
            
        }
        if (y[i] > 380) {
            lives--;
            y[i] = 100;
            if (lives === 0) {
                noLoop();
                fill(17, 0, 255);
                text("YOU LOST!", 136, 200);
            }
        }
    }
    
};
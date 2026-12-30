/**
 * my sub-page
 * https://www.khanacademy.org/computer-programming/my-sub-page/4594638639546368
**/

//checks if game is in progress
var gamePlay = false;
//checks if player has lost yet
var loss = false;

//Really? you can figure this out for yourself
var score = 0;
//high score
var high = score;

//countdown till new fireball is created
var newFall = 0;
//stores fireballs
var falls = [];

//fire ball prototypes
var Fall = function(x, y) {
    //x and y position
    this.x = x;
    this.y = y;
    
    //velocity
    this.v = random(3, 10);
    
    //art work
    this.draw = function() {
        //preset
        fill(212, 169, 12);
        noStroke();
        //body
        ellipse(this.x, this.y, 20, 20);
        //flames
        triangle(this.x - 10, this.y, this.x + 10, this.y, this.x, this.y - 20);
        triangle(this.x - 10, this.y, this.x + 10, this.y, this.x -8, this.y - 15);
        triangle(this.x - 10, this.y, this.x + 10, this.y, this.x + 8, this.y - 15);
    };
    //falling action
    this.fall = function() {
        this.y += this.v;
    };
    //move back to the top
    this.reset = function() {
        //check position
        if(this.y > 420) {
            //reset everything
            this.y = random(0, -800);
            this.x = random(0, 400);
            this.v = random(3, 10);
            //add to countdown
            newFall ++;
            //add to score
            score ++;
            
            //update high score
            if(score >= high) {
                high = score;
            }
        }
    };
    //all functions
    this.todo = function() {
        this.draw();
        this.fall();
        this.reset();
    };
};

//player prototypes
var Guy = function(x, y) {
    //position
    this.x = x;
    this.y = y;
    
    //rotation
    this.r = 0;
    
    //life
    this.l = 100;
    
    //art work
    this.draw = function() {
        //set new center
        translate(this.x, this.y);
        //rotate center
        rotate(this.r);
        
        //presets
        fill(176, 227, 73);
        noStroke();
        
        //body
        ellipse(0, 0, 40, 40);
        
        //eyes
        stroke(0, 0, 0);
        strokeWeight(2);
        point(-7, -5);
        point(7, -5);
        
        //mouth
        fill(199, 28, 28);
        ellipse(0, 10, 10, 5);
        //reset center
        resetMatrix();
        
        //text presets
        textSize(20);
        fill(255, 255, 255);
        textAlign(LEFT, CENTER);
        
        //text score and high score
        text("Score:" + score + "\n High: " + high, 50, 50);
        
        //show life
        fill(168, 3, 3);
        rect(150, 30, this.l * 2, 25);
    };
    //movement
    this.move = function() {
        //move right
        if(mouseX - 3 > this.x) {
            //increase x
            this.x += (mouseX - this.x)/10;
            //increase rotation
            this.r += (mouseX - this.x)/5;
        }
        //move left
        else if(mouseX + 3 < this.x) {
            //decrease x
            this.x -= (this.x - mouseX)/10;
            //decrease rotation
            this.r -= (this.x - mouseX)/5;   
        }
    };
    //lose life
    this.loseLife = function(cae) {
        //check fireball positions
        if(dist(this.x, this.y, cae.x, cae.y) < 30) {
            //subtract life
            this.l --;
        }
    };
    //lose game
    this.lose = function() {
        //check life
        if(this.l <= 0) {
            //set booleans
            gamePlay = false;
            loss = true;
            //make sur life is not negative
            this.l = 0;
        }
    };
    //all guy functions (except for lose life)
    this.todo = function() {
        this.draw();
        this.move();
        this.lose();
    };
};
//literal
var guy = new Guy(200, 380);

//code compilation
draw = function() {
    //background
    background(0, 0, 0);
    
    //player
    guy.todo();
    
    //fireballs
    for(var i = 0; i < falls.length; i ++) {
        falls[i].todo();
        //loseLife function
        guy.loseLife(falls[i]);
    }
    
    //increase fireballs
    if(newFall > 20) {
        //add to array
        falls.push(new Fall(random(0, 400), random(0, -800)));
        //reset countdown
        newFall = 0;
    }
    
    //check if game is in play
    if(!gamePlay) {
        //presets
        textAlign(CENTER, CENTER);
        textSize(30);
        fill(255, 255, 255);
        //check if player has lost
        if(loss) {
            //reset fireballs and score
            falls = [];
            score = 0;
            
            //text death note
            text("Game Over!\n\nClick to go again!", 200, 200);
        }
        //check if player has not lost
        else{
            //how to play note
            text("Use mouse to role.\nDodge fire balls\n\nClick to begin!", 200, 200);
        }
        
        //check if mouse is pressed
        if(mouseIsPressed) {
            //create fireball literals
            for(var i = 0; i < 10; i ++) {
                falls.push(new Fall(random(0, 400), random(0, -800)));
            }
            //turn to playing mode
            gamePlay = true;
            //reset life
            guy.l = 100;
        }
    }
};
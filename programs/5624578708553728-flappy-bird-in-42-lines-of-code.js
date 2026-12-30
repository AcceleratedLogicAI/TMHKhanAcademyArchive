var y = 200, velY = 0, gravity = 0.2, score = 0, dead = false, rumble = 10;
var blocks = [[450, random(40, 360) | 0], [600, random(40, 360) | 0], [750, random(40, 360) | 0]];// We only ever use 3 block sets, so I'll go ahead and put them in, instead of `push`ing them later.

textAlign(CENTER, CENTER);
noStroke();
fill(0, 0, 0);

draw = function() {
    pushMatrix();
    void(dead && rumble-- > 0 && translate(random(-5, 5), random(-5, 5)));// Void, I think it's basically a simple `if` statement, if this, do this small thing. In this case, if we just died, shake the screen.
    
    background(224);
    
    rect(20, y, 20, 20);
    
    for(var i = 0; i < blocks.length; i += 1){
        rect(blocks[i][0], blocks[i][1] - 50, 20, -350);
        rect(blocks[i][0], blocks[i][1] + 50, 20, 350);
        
        blocks[i][0] -= 2;// I could acctually remove this line, and replace `blocks[i][0]` with `blocks[i][0]--` in the rect just above, and `--blocks[i][0]` in the `if` just below.
        
        if(blocks[i][0] + 20 > 20 && blocks[i][0] < 40 && (blocks[i][1] - 50 > y || blocks[i][1] + 50 < y + 20)){
            dead = true;
        }
        
        if(blocks[i][0] < -20 && !dead){
            blocks[i][0] = 430;
            blocks[i][1] = random(40, 360) | 0;
            
            score += 1;
        }
    }
    
    textSize(15);
    text("Score: " + score, 40, 20);
    
    popMatrix();
    
    
    if(y < -20 || y > 400){
        dead = true;
    }
    
    if(dead && y > 400){
        fill(224, 150);
        rect(0, 0, 400, 400);
        
        textSize(40);
        fill(0, 0, 0);
        text("You Died\nWith A Score Of: " + score, 200, 200);
        noLoop();
    }
    
    
    y += velY += gravity;// Somehow this works.
};

mouseClicked = function(){
    void(dead ? (y > 400 && Program.restart()) : velY = -5);// In short, this is an `if/else` statement, its saying `if(dead === true){ if(y > 400){ Program.restart(); } else{ velY = -5; }`
};// 60 lines of code, with spacing (42 without spacing), rumble effect, lose scene, etc.

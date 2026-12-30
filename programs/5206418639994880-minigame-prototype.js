// hi guys, should I make this into a full game

random();
textAlign(CENTER, CENTER);
textFont(createFont("Century Gothic"), 24);

var GRAVITY = 0.5;
var WORLD_BOUNDS = {
    left: 50,
    top: 50,
    right: 50,
    bottom: 50
};

var progression = [10, 15, 20, 25, 30, 40, 55, 70, 90, 120, 160, 210, 300, 400];

var colors = [color(254, 200, 154),color(205, 180, 219),

 color(255, 175, 204),color(184, 224, 210),color(255, 200, 221), color(255, 181, 167),
 color(162, 210, 255),

 

 color(149, 184, 209),];


var score = 0;
var scoreScale = 1;
var scoreBounce = 0;
var clicked = false;
var highest = 0;
var dead = false;
var shake = 0;
var multiplierCooldown = 10;
var multi = 0;

var confeti = {
    squares: [],
    run: function(){
        noStroke();
        for(var i = this.squares.length-1; i >= 0; --i){
            fill(this.squares[i].clr);
            pushMatrix();
            translate(this.squares[i].x, this.squares[i].y);
            rotate(this.squares[i].r + this.squares[i].y);
            rect(-this.squares[i].s/2, -this.squares[i].s/2, this.squares[i].s, this.squares[i].s);
            popMatrix();
            
            this.squares[i].x += this.squares[i].xVel;
            this.squares[i].y += this.squares[i].yVel;
            this.squares[i].yVel += 0.5;
            
            if(this.squares[i].y > height+20){
                this.squares.splice(i, 1);
                continue;
            }
        }
    },
    burst: function(x, y){
        for(var i = 0; i < 40; i++){
            this.squares.push({
                x: x + random(-25, 25),
                y: y + random(-25, 25),
                r: random(360),
                xVel: random(-3, 3),
                yVel: random(-10, -5),
                s: random(8, 15),
                clr: colors[~~(random() * colors.length)],
            });
        }
    },
};

function drawCircle(x, y, stage, angle){
    pushMatrix();
    translate(x, y);
    rotate(angle);
    
    stroke(lerpColor(colors[stage], 100, 0.15));
    fill(colors[stage%colors.length]);
    ellipse(0, 0, 30, 30);
    
    scale(0.7);
    fill(255);
    text(stage, 0, 0);
    popMatrix();    
}

function circle(x, y, radius){
    this.x = x;
    this.y = y;
    this.xVel = 0;
    this.yVel = 0;
    
    this.gravity = 0.5;
    this.radius = radius;
    this.dampening = 0.3;
    this.friction = 0.2;
    this.velocity = 0;
    
    this.stage = progression.indexOf(this.radius);
    
    this.radiusBounce = 30;
    this.displayRadius = 0;
    this.angle = 0;
}
circle.prototype = {
    draw: function(){
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.angle);
        
        stroke(lerpColor(colors[this.stage], 100, 0.15));
        fill(colors[this.stage%colors.length]);
        ellipse(0, 0, this.displayRadius * 2, this.displayRadius * 2);
        
        scale(this.displayRadius / 20);
        fill(255);
        text(this.stage, 0, 0);
        popMatrix();
    },
    update: function(circles){
        if(this.y < 90){
            dead = true;
        }
        this.radiusBounce = lerp(this.radiusBounce, 0, 0.1);
        this.displayRadius = lerp(this.displayRadius, this.radius + sin(frameCount * 20) * this.radiusBounce, 0.5);
        
        this.velocity = map(sqrt( (this.xVel * this.xVel) + (this.yVel * this.yVel) ), 0, 60, 0, 15);
        
        this.x += this.xVel;
        this.yVel += GRAVITY;
        this.y += this.yVel;
        
        this.xVel *= 0.95;
        this.angle += this.xVel * 3;
        
        for(var i = circles.length - 1; i >= 0; --i){
            if(circles[i] !== this && dist(this.x, this.y, circles[i].x, circles[i].y) < this.radius + circles[i].radius){
                
                if(circles[i].radius === this.radius){
                    circles[i].dead = true;
                    this.stage += 1;
                    this.radius = progression[this.stage];
                    this.radiusBounce = this.radius/2;
                    score += this.stage * this.stage;
                    scoreBounce = 1;
                    shake += 5;
                    if(this.stage > highest){
                        highest = this.stage;   
                    }
                    multiplierCooldown = 30;
                    multi += 1;
                    
                    if(multi > 3){
                        confeti.burst(this.x, this.y);
                        score += 100;
                    }
                    
                    continue;
                }
                
                var angle = atan2(this.y - circles[i].y, this.x - circles[i].x);
                this.x = circles[i].x + cos(angle) * (this.radius + circles[i].radius);
                this.y = circles[i].y + sin(angle) * (this.radius + circles[i].radius);
                this.xVel *= 0.8;
                this.yVel *= 0.8;
                circles[i].yVel *= 0.8;
                circles[i].xVel *= 0.8;
                
                this.xVel += cos(angle) * this.velocity;
                this.yVel += cos(angle) * this.velocity;
                circles[i].xVel -= cos(angle) * this.velocity;
                circles[i].yVel -= cos(angle) * this.velocity;
                
            }
        }
        
        if (this.y + this.radius >= height - WORLD_BOUNDS.bottom) {
            this.y = height - WORLD_BOUNDS.bottom - this.radius;
            this.yVel *= -1 * this.dampening;
            
        }
        if(this.x - this.radius <= WORLD_BOUNDS.left) {
            this.x = WORLD_BOUNDS.left + this.radius;  
            this.xVel = 0;
        }else if(this.x + this.radius >= width - WORLD_BOUNDS.right) {
            this.x = width - WORLD_BOUNDS.right - this.radius;   
            this.xVel = 0;
        }
    }
};


var particles = [];
var circles = [];

var nextCircle = 0;
var currentCircle = 0;

var lines = [];
for(var i = 0; i < 15; i++){
    lines.push(width/2);   
}
var fade = 0;
var cooldown = 0;


function draw(){
    background(255);
    pushMatrix();
    translate(random(-shake, shake), random(-shake, shake));

    
    stroke(220);
    for(var i = 1; i < lines.length; i++){
        var x = lines[i];
        
        line(x, 100 + i * 31, x, 100 + i*31 + 5);
        lines[i] = lerp(lines[i], constrain(mouseX, 50, width - 50), 0.6 - (i/40));
    }
    
    textSize(24);
    strokeWeight(3);
    for(var i = circles.length-1; i >= 0; --i){
        if(circles[i].dead){
            circles.splice(i, 1);   
            continue;
        }
        circles[i].draw();
        circles[i].update(circles);
        
    }   
    
    textSize(36);
    fill(100);
    pushMatrix();
    translate(width/2, 50);
    scale(scoreScale);
    text(score, 0, 0);
    popMatrix();
    scoreBounce = lerp(scoreBounce, 0, 0.08);
    scoreScale = lerp(scoreScale, 1 + sin(frameCount * 30) * scoreBounce, 0.5);
    
    stroke(200);
    line(WORLD_BOUNDS.left - 10, WORLD_BOUNDS.top + 10, WORLD_BOUNDS.left - 10, height - WORLD_BOUNDS.bottom);
    line(width - WORLD_BOUNDS.right + 10, WORLD_BOUNDS.top + 10, width - WORLD_BOUNDS.right + 10, height - WORLD_BOUNDS.bottom);
    
    
    drawCircle(lines[2], 100, currentCircle, mouseX - lines[2]);
    
    textSize(16);
    fill(200);
    text("NEXT ", width-64, 25);
    textSize(24);
    text(max(multi, 1)+"x", 40, 40);
    drawCircle(width-25, 25, nextCircle, 0);
    
    confeti.run();
    
    if(clicked && cooldown < 0 && !dead){
        circles.push(new circle(lines[1], 100, progression[currentCircle]));
        currentCircle = nextCircle;
        nextCircle = ~~random(min(highest+1, 5));
        cooldown = 15;
    }
    cooldown --;
    
    multiplierCooldown --;
    if(multiplierCooldown < 0){
        multi = 0;   
    }
    
    
    popMatrix();
    shake = constrain(shake - 0.5, 0, 10);
    
    
    if(dead){
        fade = min(255, fade+3);
        noStroke();
        fill(255, fade);
        rect(0, 0, width, height);
        fill(200, fade);
        textSize(48);
        text("Game Over", width/2, height/2 - 50);
        textSize(62);
        fill(91+sin(frameCount*5)*50, 166, frameCount%255);
        text(score, width/2, height/2 + 25);
        
        stroke(200);
        strokeWeight(2);
        line(150, 380, 350, 380);
    }
    
    clicked = false;
    
    if(keyIsPressed && keyCode === UP){
        var img = get();
        
        background(255);
        image(img, 30, 0, width-60, height);
        noLoop();
    }   
}

function mouseReleased(){
    clicked = true;
}

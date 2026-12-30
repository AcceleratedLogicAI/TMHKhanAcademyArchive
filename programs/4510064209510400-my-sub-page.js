/** Coded by SuperNova for Anish **/

var delag = true; // turn on if needed

var username = "Pingu007";
var avatar = getImage("avatars/aqualine-tree");

var aboutContent = "Not made yet";
var whyContent = "To get notified when my new programs get released!";
var howContent = "Post anything under 3 characters in the sub thread.";


// Stuff {
var scene = "home";
textAlign(CENTER, CENTER);
smooth();
// }

// The transition {
var Transition = function() {
    this.on = false; 
    this.transTo = null;
    this.vel = 0.2;
    this.left = null;
    this.right = null;
    this.lX = 0;
    this.rX = width/2;
    
    this.start = function(whereTo) {
        this.on = true;
        this.transTo = whereTo;
        this.scenePc1 = get(0, 0, width/2, height);
        this.scenePc2 = get(width/2, 0, width, height);
        scene = this.transTo;
        this.vel = 0;
        this.lX = 0;
        this.rX = width/2;
    };
    this.display = function() {
        image(this.scenePc1, this.lX, 0);
        image(this.scenePc2, this.rX, 0);
    };
    this.update = function() {
        if (this.on) {
            this.vel += 0.1;
            this.lX -= this.vel;
            this.rX += this.vel;
            if (this.lX <= -width/2) {
                this.on = false;
                this.vel = 0;
                this.lX = 0;
                this.rX = width/2;
            }
               
        }
    };
    this.run = function() {
        this.update();
        if (this.on) {
            this.display();   
        }
    };
};
var transition = new Transition();
// }

// Buttons {
var defC = {
    x: 0,
    y: 0,
    w: 200,
    h: 80,
    shape: "rect",
    txt: "",
    init: color(100, 0, 0, 150),
    hover: color(120, 20, 20, 150),
    click: color(50, 0, 0, 150),
    border: color(255, 255, 255, 0),
    borderT: 3,
    borderR: 10,
    textColor: color(255, 255, 255, 200),
    txtSize: 30,
    action: function() {}
};

var Button = function(config) {
    this.x = config.x || defC.x;
    this.y = config.y || defC.y;
    this.w = config.w || defC.w;
    this.h = config.h || defC.h;
    this.shape = config.shape || defC.shape;
    this.txt = config.txt || defC.txt;
    this.init = config.init || defC.init;
    this.hover = config.hover || defC.hover;
    this.click = config.click || defC.click;
    this.border = config.border || defC.border;
    this.borderT = config.borderT || defC.borderT;
    this.borderR = config.borderR || defC.borderR;
    this.textColor = config.textColor || defC.textColor;
    this.txtSize = config.txtSize || defC.txtSize;
    this.hoverCursor = config.hoverCursor || defC.hoverCursor;
    this.action = config.action || defC.action;
    
    this.draw = function() {
        if (this.shape === "circle") {
            if (dist(mouseX, mouseY, this.x, this.y) < this.w/2) {
                
                cursor(HAND);
                
                fill(this.hover);
                stroke(this.border);
                strokeWeight(this.borderT);
                ellipse(this.x, this.y, this.w, this.w);
                
                fill(this.textColor);
                textSize(this.txtSize);
                text(this.txt, this.x, this.y);
                
                if (mouseIsPressed) {
                    fill(this.click);
                    ellipse(this.x, this.y, this.w, this.w);
                    
                    fill(this.textColor);
                    textSize(this.txtSize);
                    text(this.txt, this.x, this.y);
                    this.action();
                }
            }
            
            else {
                fill(this.init);
                stroke(this.border);
                strokeWeight(this.borderT);
                ellipse(this.x, this.y, this.w, this.w);
                
                fill(this.textColor);
                textSize(this.txtSize);
                text(this.txt, this.x, this.y);
            }
        }
        else {
            if (mouseX > this.x && mouseX < this.x + this.w &&
                mouseY > this.y && mouseY < this.y + this.h) {
                
                cursor(HAND);
                
                fill(this.hover);
                stroke(this.border);
                strokeWeight(this.borderT);
                rect(this.x, this.y, this.w, this.h, this.borderR);
                
                fill(this.textColor);
                textSize(this.txtSize);
                text(this.txt, this.x+this.w/2, this.y+this.h/2);
                
                if (mouseIsPressed) {
                    fill(this.click);
                    rect(this.x, this.y, this.w, this.h, this.borderR);
                    
                    fill(this.textColor);
                    text(this.txt, this.x+this.w/2, this.y+this.h/2);
                    this.action();
                }
            }
            
            else {
                fill(this.init);
                stroke(this.border);
                strokeWeight(this.borderT);
                rect(this.x, this.y, this.w, this.h, this.borderR);
                
                fill(this.textColor);
                textSize(this.txtSize);
                text(this.txt, this.x+this.w/2, this.y+this.h/2);
            }
        }
    };
};

var homeButtons = [
    new Button({
        x: 50,
        y: 280,
        txt: "About",
        action: function() { transition.start("about"); }
        }),
    new Button({
        x: 200,
        y: 400,
        txt: "Why",
        action: function() { transition.start("why"); }
        }),
    new Button({
        x: 350,
        y: 280,
        txt: "How",
        action: function() { transition.start("how"); }
        }),
    ];
var backButton = new Button({
        x: 200,
        y: 480,
        txt: "Back",
        action: function() { transition.start("home"); }
        });
// }

// Cool particles {
var Particle = function(config) {
    this.x = config.x || 0;
    this.y = config.y || 0;
    this.xVel = config.xVel || 0;
    this.yVel = config.yVel || 0;
    this.xAccel = config.xAccel || 0;
    this.yAccel = config.yAccel || 0;
    this.model = config.model || "square";
    this.size = config.size || 0;
    this.color = config.color || color(0);
    this.delay = config.delay || 0;
    
    this.draw = function() {
        noStroke();
        if (this.model === "square") {
            fill(this.color);
            pushStyle();
            rectMode(CENTER);
            rect(this.x, this.y, this.size, this.size);
            popStyle();
        }
        else if (this.model === "circle") {
            fill(this.color);
            ellipse(this.x, this.y, this.size, this.size);
        }
    };
    
    this.update = function() {
        this.x += this.xVel;
        this.y += this.yVel;
        this.xVel += this.xAccel;
        this.yVel += this.yAccel;
    };
    
    this.reset = function() {
        this.x = config.x || 0;
        this.y = config.y || 0;
        this.xVel = config.xVel || 0;
        this.yVel = config.yVel || 0;
        this.xAccel = config.xAccel || 0;
        this.yAccel = config.yAccel || 0;
        this.model = config.model || "square";
        this.size = config.size || 0;
        this.color = config.color || color(0);
    };
};
// }

// Background {

var particles = [];

var a = 10;
var b = 20;

for (var i = 0; i < a+1; i++) {
    for (var j = 0; j < b; j++) {
        particles.push(new Particle({
            x: i * width / a,
            y: height,
            xVel: random(-1, 1),
            yVel: -1,
            xAccel: 0,
            yAccel: -0.1,
            size: 10,
            color: color(random(200, 255), random(100, 128), 0),
            delay: random(200)
            }));
    }
}

var drawBackground = function() {
    background(0);
    for (var i = 0; i < particles.length; i++) {
        if (particles[i].delay >= 0) {
            particles[i].delay--;
        }
        else {
            particles[i].draw();
            particles[i].update();
        }
        
        if (particles[i].y <= 0) {
            particles[i].reset();
        }
    }
    fill(0, 150);
    rect(0, 0, width, height);
};

// }

// Main scenes {

var home = function() {
    textSize(50);
    fill(255, 255, 255);
    text("Sub To\n\n\n" + username, width/2, height/5);
    pushStyle();
    imageMode(CENTER);
    image(avatar, width/2, height/5);
    popStyle();
    for (var i = 0; i < homeButtons.length; i++) {
        homeButtons[i].draw();
    }
};

var about = function() {
    fill(255, 255, 255);
    textSize(20);
    text(aboutContent, width/2, height/2);
    backButton.draw();
};

var why = function() {
    fill(255, 255, 255);
    textSize(20);
    text(whyContent, width/2, height/2);
    backButton.draw();
};

var how = function() {
    fill(255, 255, 255);
    textSize(20);
    text(howContent, width/2, height/2);
    backButton.draw();
};

// }

draw = function() {
    cursor(ARROW);
    if (!delag) { drawBackground(); }
    else { background(0); }
    
    switch(scene) {
        case "home":
            home();
            break;
        case "about":
            about();
            break;
        case "why":
            why();
            break;
        case "how":
            how();
            break;
    }
    
    imageMode(CORNER);
    transition.run();
};

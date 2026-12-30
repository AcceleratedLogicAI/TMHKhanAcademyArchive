/**
 * Homepage by SuperNova
 * Created for The Hero Association
 * All credit to him!
**/

// Stuff {
size(600, 600, 1);
smooth();
textAlign(CENTER, CENTER);
imageMode(CENTER);
var clicked = false;
var scene = "home";
var fonts = {
    normal: createFont("Tahoma"),
    bold: createFont("Tahoma Bold"),
    italic: createFont("Tahoma Italic")
};
var keys = {};
var truncate = function(txt, length) {
    var rtxt = [];
    for (var i = 0; i < min(length, txt.length); i++) {
        rtxt[i] = txt[i];
    }
    rtxt = rtxt.join("");
    return rtxt;
};
// }

var team = [
    {
        name: "Ender my dear sir",
        kaid: "2551374668998316968030309",
        c: "S",
        rank: 1,
        img: function() {
           fill(0, 0, 0);

    ellipse(200, 200, 300, 300);

    pushMatrix();
    
    translate(0, -9);
    
    fill(0, 199, 255);

    arc(202, 158, 120, 82, 0, 180);
    
    fill(0, 0, 0);
    
    arc(202, 158, 108, 69, 0, 180);

    popMatrix();
    
    pushMatrix();
    
    translate(404, 307);
    
    rotate(-180);
   
    fill(0, 199, 255);
    
    arc(202, 158, 120, 84, 0, 180);

    fill(0, 0, 0);
    
    arc(202, 158, 108, 70, 0, 180);
    
    popMatrix();

    pushMatrix();
    
    translate(0, -7);
    
    fill(0, 199, 255);

    ellipse(202, 154, 35, 35);

    fill(0, 0, 0);
    
    ellipse(202, 155, 15, 15);

    popMatrix();
    
    fill(255, 149, 0);

    ellipse(175, 147, 10, 10);
    
    ellipse(230, 147, 10, 10);
    
    pushMatrix();
    
    translate(55, 74);
    
    rotate(-28);
    
    triangle(51, 79, 70, 53, 87, 78);

    popMatrix();

    pushMatrix();
    
    translate(244, 8);
    
    rotate(38);
    
    triangle(51, 79, 70, 53, 87, 78);

    popMatrix();

    pushMatrix();
    
    translate(133, 24);
    
    triangle(51, 79, 70, 53, 87, 78);

    popMatrix();

    pushMatrix();
    
    noStroke();
    
    fill(0, 199, 255);
    
    arc(133, 127, 40, 40, 25, 228);
    
    arc(271, 127, 40, 40, -38, 159);
    
    fill(0, 0, 0);
    
    ellipse(132, 127, 31, 27);
    
    ellipse(272, 127, 31, 27);
    
    popMatrix();

    fill(0, 199, 255);
    
    ellipse(201, 246, 69, 123);
    
    
    pushMatrix();
    
    rotate(-5);
    
    fill(0, 0, 0);
    
    ellipse(125, 239, 100, 100);
    
    popMatrix();
    
    pushMatrix();
    
    rotate(-5);
    
    fill(0, 0, 0);
    
    ellipse(240, 250, 100, 100);
    
    popMatrix();
    
    fill(0, 0, 0);

    ellipse(173, 217, 40, 60);
    
    ellipse(234, 215, 40, 60);
    
    ellipse(185, 288, 182, 65);
    
    fill(0, 199, 255);
    
    ellipse(202, 278, 59, 53);

        }
    },
    {
        name: "Sry guys I will add ur names",
        kaid: "unknown",
        c: "A",
        rank: 1,
        img: function() {
               
    {
pushMatrix();
translate(23, 89);
scale(0.22);
image(getImage("cute/Star"),22,-37,296,388);
textSize(250);
text("🎧", 13, 262);
image(getImage("avatars/aqualine-seed"),-28,-18,400,400);
            pushMatrix();
                                translate(305, 245);
                                rotate(0);
                                translate(-452, -264);
                                
                            
                                fill(0, 0, 0);
                                noStroke();
                                
                                //top frame
                                rect(235, 240, 145, 7);
                                
                                //left
                                rect(240, 246, 60, 10);
                                rect(245, 255, 50, 10);
                                rect(250, 261, 40, 10);
                                rect(255, 268, 30, 10);
                                //right
                                rect(315, 246, 60, 10);
                                rect(322, 255, 50, 10);
                                rect(327, 261, 40, 10);
                                rect(332, 268, 30, 10);
                                
                                fill(225);
                                //left
                                rect(248, 246, 8, 8);
                                rect(253, 254, 8, 8);
                                rect(258, 262, 8, 8);
                                //right
                                rect(325, 246, 8, 8);
                                rect(330, 254, 8, 8);
                                rect(335, 262, 8, 8);
                            popMatrix();

    }

        }
    },
    
    
    
    ];
var news = [
    {
        author: "SuperNova",
        title: "Homepage Created!",
        date: "6-24-2022",
        content: "I created this homepage lol"
    },
        {
        author: "Ender my dear sir",
        title: "Announcement",
        date: "6-28-2022",
        content: "I will not be that active because of TCO."
    },
    ];
var contests = [
    {
        author: "?",
        title: "?",
        date: "6-24-2022",
        due: "6-30-2022",
        content: "Code something that......"
    },
    ];
var projects = [
    {
        author: "SuperNova",
        name: "Homepage (not this program)",
        code: "5134695432503296"
    },
    ];

var aboutContent = "We are a team of coding heroes that try to restore glory to the hotlist!";
var joinContent = "Submit an application in the\njoin thread (inside the T&T).";

var colors = {
    main: color(0, 0, 150),       // text
};

// Transitions {
var Transition = function() {
    this.on = false;
    this.opacity = 0;
    this.fade = 1;
    this.accel = 1;
    this.color = color(255);
    this.stage = 0;
    
    this.start = function(whereTo) {
        this.on = true;
        this.opacity = 0;
        this.fade = 1;
        this.stage = 0;
        this.to = whereTo;
    };
    this.display = function() {
        fill(red(this.color), blue(this.color), green(this.color), this.opacity);
        rect(0, 0, width, height);
    };
    this.update = function() {
        if (this.on) {
            if (this.stage === 0) { this.opacity += this.fade; }
            else { this.opacity -= this.fade; }
            this.fade += this.accel;
            if (this.opacity >= 255 && this.stage === 0) {
                this.stage = 1;
                this.fade = 1;
                scene = this.to;
            }
            else if (this.opacity <= 0 && this.stage === 1) {
                this.on = false;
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
var t = new Transition();
// }

// Particles {
var createParticle = function(config) {
    
    // Yeah... 'new' creates a memory leak here on KA, and with things such as particles, which might be made hundreds of times, I need to avoid 'new' unless I want a lagstorm.
    
    return {
        x: config.x || 0,
        y: config.y || 0,
        xVel: config.xVel || 0,
        yVel: config.yVel || 0,
        xAccel: config.xAccel || 0,
        yAccel: config.yAccel || 0,
        shape: config.shape || "rect",
        size: config.size || 50,
        text: config.text || "",
        color: config.color || color(255),
        opacity: config.opacity || 200,
        fade: config.fade || 2,
        fadeAccel: config.fadeAccel || 0,
        draw: function() {
            noStroke();
            fill(red(this.color), green(this.color), blue(this.color), this.opacity);
            switch (this.shape) {
                case "circle":
                    ellipse(this.x, this.y, this.size, this.size);
                    break;
                case "rect":
                    pushStyle();
                    rectMode(CENTER);
                    rect(this.x, this.y, this.size, this.size);
                    popStyle();
                    break;
                case "text":
                    pushStyle();
                    textAlign(CENTER, CENTER);
                    textSize(this.size);
                    text(this.text, this.x, this.y);
                    popStyle();
                    break;
            }
            },
        update: function() {
            this.x += this.xVel;
            this.y += this.yVel;
            this.xVel += this.xAccel;
            this.yVel += this.yAccel;
            this.opacity -= this.fade;
            this.fade += this.fadeAccel;
        },
        display: function() {
            this.draw();
            this.update();
        }
        };
};

var bgParticles = [];

// }

//// GUI elements {

// Buttons {
var Button = function(config) {
    this.x = config.x || 0;
    this.y = config.y || 0;
    this.w = config.w || 160;
    this.h = config.h || 75;
    this.d = config.d || 80;
    this.text = config.text || "";
    this.shape = config.shape || "rect";
    this.anim = config.anim || "slide";
    this.init = config.init || color(0,0,100,100);
    this.hover = config.hover || color(0,0,100,80);
    this.click = config.click || color(0,0,100,60);
    this.borderT = config.borderT || 1;
    this.borderR = config.borderR || 0;
    this.border = config.border || color(0, 0, 150);
    this.textSize = config.textSize || 25;
    this.textColor = config.textColor || color(0, 200, 255);
    this.hovering = false;
    this.action = config.action || function() {};
    
    // some other variables for the animations
    this.ccolor = this.init;
    this.arc = 0;
    this.line = 0;
    this.exp = 0;
    this.xs = 0;
    this.ys = 0;
    this.pFract = 10;
};
Button.prototype.draw = function() {
    textAlign(CENTER, CENTER);
    if (this.shape === "circle") {
        if (dist(this.x+this.xs, this.y+this.ys, mouseX, mouseY) <= this.d/2 + this.exp/2) { this.hovering = true; }
        else { this.hovering = false; }
        
        this.ccolor = this.hovering ? (mouseIsPressed ? this.click : this.hover) : this.init;
        switch (this.anim) {
            case "basic":
                break;
            case "slide":
                this.arc = this.hovering ? lerp(this.arc, 180, 0.05) : lerp(this.arc, 0, 0.05);
                this.arc = this.arc < 2 ? 0 : this.arc;
                stroke(this.textColor);
                strokeWeight(2);
                noFill();
                if (this.arc !== 0) {
                    arc(this.x, this.y, this.d+10, this.d+10, 0, this.arc);
                    arc(this.x, this.y, this.d+10, this.d+10, 180, 180 + this.arc);
                }
                break;
            case "expand":
                this.exp = this.hovering ? lerp(this.exp, this.d/5, 0.05) : lerp(this.exp, 0, 0.05);
                break;
            case "press":
                this.xs = this.hovering ? lerp(this.xs, this.d/this.pFract, 0.05) : lerp(this.xs, 0, 0.05);
                this.ys = this.hovering ? lerp(this.ys, this.d/this.pFract, 0.05) : lerp(this.ys, 0, 0.05);
                fill(0, 100);
                noStroke();
                ellipse(this.x+this.d/this.pFract, this.y+this.d/this.pFract, this.d, this.d);
                break;
        }
        
        stroke(this.border);
        strokeWeight(this.borderT);
        fill(this.ccolor);
        ellipse(this.x+this.xs, this.y+this.ys, this.d+this.exp, this.d+this.exp);
        
        fill(this.textColor);
        textSize(this.textSize*(1+this.exp/this.d));
        text(this.text, this.x+this.xs, this.y+this.ys);
    }
    else {
        if (mouseX >= this.x+this.xs-this.exp/2 && mouseX <= this.x+this.xs-this.exp/2 + this.w+this.exp &&
            mouseY >= this.y+this.ys-this.exp/2 && mouseY <= this.y+this.ys-this.exp/2 + this.h+this.exp) { this.hovering = true; }
        else { this.hovering = false; }
        
        this.ccolor = this.hovering ? (mouseIsPressed ? this.click : this.hover) : this.init;
        switch (this.anim) {
            case "basic":
                break;
            case "slide":
                this.line = this.hovering ? lerp(this.line, this.w, 0.05) : lerp(this.line, 0, 0.05);
                if (this.line < 1) { this.line = 0; }
                stroke(this.textColor);
                strokeWeight(2);
                noFill();
                if (this.line !== 0) {
                    line(this.x+this.w, this.y-4, this.x+this.w-this.line, this.y-4);
                    line(this.x, this.y+this.h+4, this.x+this.line, this.y+this.h+4);
                }
                break;
            case "expand":
                this.exp = this.hovering ? lerp(this.exp, min(this.w, this.h)/5, 0.05) : lerp(this.exp, 0, 0.05);
                break;
            case "press":
                this.xs = this.hovering ? lerp(this.xs, min(this.w, this.h)/this.pFract, 0.05) : lerp(this.xs, 0, 0.05);
                this.ys = this.hovering ? lerp(this.ys, min(this.w, this.h)/this.pFract, 0.05) : lerp(this.ys, 0, 0.05);
                fill(0, 100);
                noStroke();
                rect(this.x+min(this.w, this.h)/this.pFract, this.y+min(this.w, this.h)/this.pFract, this.w, this.h);
                break;
        }
        
        stroke(this.border);
        strokeWeight(this.borderT);
        fill(this.ccolor);
        rect(this.x+this.xs-this.exp/2, this.y+this.ys-this.exp/2, this.w+this.exp, this.h+this.exp);
        
        fill(this.textColor);
        textSize(this.textSize*(1+this.exp/this.d));
        text(this.text, this.x+this.w/2+this.xs, this.y+this.h/2+this.ys);
    }
    if (this.hovering && clicked) { this.action(); }
    if (this.hovering) { cursor(HAND); }
};
// }

// On-off switches {

var Toggle = function(config) {
    this.x = config.x || 0;
    this.y = config.y || 0;
    this.w = config.w || 50;
    this.h = config.h || 25;
    this.beadSize = config.beadSize || 20;
    this.beadX = config.beadX || 0;
    this.init = config.init || color(1, 0);
    this.hover = config.hover || color(0, 80, 255, 50);
    this.click = config.click || color(0, 80, 255, 100);
    this.fillColor = this.init;
    this.border = config.border || color(colors.main);
    this.borderT = config.borderT || 1;
    this.borderR = max(this.w, this.h)/3.14159;
    this.on = false;
    
    this.draw = function() {
        rectMode(CORNER);
        stroke(this.border);
        strokeWeight(this.borderT);
        fill(this.init);
        rect(this.x, this.y, this.w, this.h, this.borderR);
        
        if (this.on) { this.beadX = this.w - this.h/2; }
        else if (!this.on) { this.beadX = this.h/2; }
        
        if (dist(mouseX, mouseY, this.x + this.beadX, this.y + this.h/2) <= this.beadSize/2) {
            this.fillColor = this.hover;
            if (clicked) {
                this.fillColor = this.click;
                this.on = !this.on;
                clicked = false;
            }
        }
        else {
            this.fillColor = this.init;
        }
        
        fill(this.fillColor);
        ellipse(this.x + this.beadX, this.y + this.h/2, this.beadSize, this.beadSize);
    };
};

var delagToggle = new Toggle({ x: 100, y: 560 });

// }

// Popups {
var Popup = function(config) {
    this.x = config.x || 0;
    this.y = config.y || 0;
    this.w = config.w || 100;
    this.h = config.h || 100;
    this.c1 = config.c1 || color(138, 206, 255, 150);
    this.c2 = config.c2 || color(0, 0, 150);
    this.title = config.title || "";
    this.text = config.text || "";
    this.textSize = config.textSize || 12;
    
    this.isOpen = false;
    this.toolbarH = 30;
};
Popup.prototype.display = function() {
    if (this.isOpen) {
        strokeWeight(1);
        fill(this.c1);
        stroke(this.c2);
        rect(this.x, this.y+this.toolbarH, this.w, this.h); // main
        textAlign(LEFT, TOP);
        textSize(this.textSize);
        fill(this.c2);
        text(this.text, this.x+5, this.y+this.toolbarH+3, this.w, this.h);
        
        fill(this.c1);
        stroke(this.c2);
        rect(this.x, this.y, this.w, this.toolbarH); // toolbar
        textAlign(LEFT, CENTER);
        textSize(this.toolbarH-15);
        fill(this.c2);
        text(this.title, this.x+8, this.y+this.toolbarH/2);
        
        if (pmouseX >= this.x && pmouseX <= this.x + this.w &&
            pmouseY >= this.y && pmouseY <= this.y + this.h) {
            this.hoverT = true;
        }
        else {
            this.hoverT = false;
        }
        
        if (this.hoverT && mouseX >= this.x + this.w - this.toolbarH) {
            this.hoverC = true;
        }
        else {
            this.hoverC = false;
        }
        
        fill(this.hoverC ? color(255, 100, 100) : color(255, 0, 0));
        noStroke();
        rect(this.x+this.w-this.toolbarH, this.y+1, this.toolbarH, this.toolbarH-1);
        textAlign(CENTER, CENTER);
        fill(255);
        text("X", this.x+this.w-this.toolbarH/2, this.y+this.toolbarH/2);
        if (this.hoverC && clicked) {
            this.close();
        }
        if (mouseIsPressed && this.hoverT && !this.hoverC) {
            this.x += mouseX - pmouseX;
            this.y += mouseY - pmouseY;
        }
    }
};
Popup.prototype.open = function() {
    this.isOpen = true;
};
Popup.prototype.close = function() {
    this.isOpen = false;
};

var newsPopup = new Popup({ x: 100, y: 100, w: 400, h: 400 });
var contestsPopup = new Popup({ x: 100, y: 100, w: 400, h: 400 });

// }

//// }

// Button instances {

var aboutButton = new Button({ x: 130, y: 220, text: "About", action: function() { t.start("about"); } });
var membersButton = new Button({ x: 310, y: 220, text: "Members", action: function() { t.start("members"); } });
var newsButton = new Button({ x: 130, y: 310, text: "News", action: function() { t.start("news"); } });
var joinButton = new Button({ x: 310, y: 310, text: "Joining", action: function() { t.start("join"); } });
var contestsButton = new Button({ x: 130, y: 400, text: "Contests", action: function() { t.start("contests"); } });
var programsButton = new Button({ x: 310, y: 400, text: "Programs", action: function() { t.start("programs"); } });


var backButton = new Button({ x: 40, y: 40, d: 50, textSize: 15, shape: "circle", text: "Back", action: function() { t.start("home"); } });

// }

// Background and particle management {
var bg = (function(){
    var c1 = color(74, 128, 255);
    var c2 = color(115, 255, 241);
    strokeWeight(1);
    for (var i = 0; i < height; i++) {
        stroke(lerpColor(c1, c2, i/height));
        line(0, i, 599, i);
    }
    return get();
    })();
var drawBG = function() {
    image(bg, 300, 300);
};
var manageBGParticles = function() {
    if (!delagToggle.on && frameCount % 5 === 0) {
        bgParticles.push(createParticle({ x: random(width), y: -100, xVel: random(-0.8, 0.8), yVel: 10, yAccel: 0 }));
    }
    
    for (var i = 0; i < bgParticles.length; i++) {
        bgParticles[i].display();
        if (bgParticles[i].opacity < 0) {
            bgParticles.splice(i, i-1);
        }
    }
};
// }

// Main scenes {
    
var home = function() {
    textFont(fonts.normal, 60);
    fill(colors.main);
    text("The Hero Association", width/2, height/6);
    
    aboutButton.draw();
    membersButton.draw();
    newsButton.draw();
    joinButton.draw();
    contestsButton.draw();
    programsButton.draw();
};

var about = function() {
    textSize(25);
    fill(colors.main);
    text(aboutContent, width/2, height/2);
    backButton.draw();
};

var scroll = 0;
var members = function() {
    if (keys[UP]) { scroll -= 3; }
    else if (keys[DOWN]) { scroll += 3; }
    
    pushMatrix();
    translate(0, -scroll);
    imageMode(CENTER);
    scroll = constrain(scroll, 0, max(60*team.length-500, 0));
    for (var i = 0; i < team.length; i++) {
        if (mouseX > 150 && mouseX < 560 && mouseY+scroll > 100 + 60*i && mouseY+scroll < 150 + 60*i) {
            fill(200, 150);
            cursor(HAND);
            if (clicked) {
                println("khanacademy.org/profile/kaid_" + team[i].kaid);
            }
        }
        else {
            fill(200, 100);
        }
        stroke(colors.main);
        rect(150, 100 + 60*i, 410, 50);
        fill(colors.main);
        textSize(20);
        text(team[i].name, 290, 100+60*i+25);
        text("Class " + team[i].c + " Rank " + team[i].rank, 460, 100+60*i+25);
        
        pushMatrix();
        translate(155, 80+60*i+25);
        scale(0.1, 0.1);
        team[i].img();
        popMatrix();
    }
    popMatrix();
    
    fill(colors.main);
    text("Use arrow keys to scroll", 20, 220, 110, 200);
    
    backButton.draw();
};

var scroll2 = 0;
var viewNews = function() {
    if (keys[UP]) { scroll2 -= 3; }
    else if (keys[DOWN]) { scroll2 += 3; }
    
    pushMatrix();
    translate(0, -scroll2);
    imageMode(CENTER);
    scroll2 = constrain(scroll2, 0, max(60*news.length-450, 0));
    for (var i = 0; i < news.length; i++) {
        if (mouseX > 150 && mouseX < 560 && mouseY+scroll2 > 100 + 60*i && mouseY+scroll2 < 150 + 60*i) {
            fill(200, 150);
            cursor(HAND);
            if (clicked) {
                newsPopup.text = news[i].content;
                newsPopup.title = news[i].title;
                newsPopup.open();
            }
        }
        else {
            fill(200, 100);
        }
        stroke(colors.main);
        rect(150, 100 + 60*i, 410, 50);
        fill(colors.main);
        textSize(16);
        text("By " + news[i].author, 475, 100+60*i+25);
        text(news[i].date, 360, 100+60*i+25);
        text(truncate(news[i].title, 12) + "...", 230, 100+60*i+25);
    }
    popMatrix();
    
    fill(colors.main);
    text("Use arrow keys to scroll", 20, 220, 110, 200);
    
    newsPopup.display();
    
    backButton.draw();
};

var scroll3 = 0;
var programs = function() {
    if (keys[UP]) { scroll3 -= 3; }
    else if (keys[DOWN]) { scroll3 += 3; }
    
    pushMatrix();
    translate(0, -scroll3);
    imageMode(CENTER);
    scroll3 = constrain(scroll3, 0, max(60*projects.length-450, 0));
    for (var i = 0; i < projects.length; i++) {
        if (mouseX > 150 && mouseX < 560 && mouseY+scroll3 > 100 + 60*i && mouseY+scroll3 < 150 + 60*i) {
            fill(200, 150);
            cursor(HAND);
            if (clicked) {
                println("khanacademy.org/cs/-/" + projects[i].code);
            }
        }
        else {
            fill(200, 100);
        }
        stroke(colors.main);
        rect(150, 100 + 60*i, 410, 50);
        fill(colors.main);
        textSize(16);
        text("By " + projects[i].author, 475, 100+60*i+25);
        text(projects[i].name, 280, 100+60*i+25);
    }
    popMatrix();
    
    fill(colors.main);
    text("Use arrow keys to scroll", 20, 220, 110, 200);
    
    backButton.draw();
};

var scroll4 = 0;
var contestsPage = function() {
    if (keys[UP]) { scroll4 -= 3; }
    else if (keys[DOWN]) { scroll4 += 3; }
    
    pushMatrix();
    translate(0, -scroll4);
    imageMode(CENTER);
    scroll4 = constrain(scroll4, 0, max(60*contests.length-450, 0));
    for (var i = 0; i < contests.length; i++) {
        if (mouseX > 150 && mouseX < 560 && mouseY+scroll4 > 100 + 60*i && mouseY+scroll4 < 150 + 60*i) {
            fill(200, 150);
            cursor(HAND);
            if (clicked) {
                contestsPopup.text = "Start: " +
                contests[i].date + "\nDue: " +
                contests[i].due + "\n" +
                contests[i].content;
                contestsPopup.title = contests[i].title;
                contestsPopup.open();
            }
        }
        else {
            fill(200, 100);
        }
        stroke(colors.main);
        rect(150, 100 + 60*i, 410, 50);
        fill(colors.main);
        textSize(16);
        text("By " + contests[i].author, 475, 100+60*i+25);
        text(contests[i].due, 360, 100+60*i+25);
        text(truncate(contests[i].title, 12) + "...", 230, 100+60*i+25);
    }
    popMatrix();
    
    fill(colors.main);
    text("Use arrow keys to scroll", 20, 220, 110, 200);
    
    contestsPopup.display();
    
    backButton.draw();
};

var joining = function() {
    textSize(25);
    fill(colors.main);
    text(joinContent, width/2, height/2);
    backButton.draw();
};

// }

// Draw {

draw = function() {
    cursor(ARROW);
    drawBG();
    
    manageBGParticles();
    
    switch (scene) {
        case "home":
            home();
            break;
        case "about":
            about();
            break;
        case "members":
            members();
            break;
        case "news":
            viewNews();
            break;
        case "programs":
            programs();
            break;
        case "join":
            joining();
            break;
        case "contests":
            contestsPage();
            break;
        default:
            home();
            break;
    }
    
    delagToggle.draw();
    textAlign(LEFT, CENTER);
    fill(colors.main);
    textSize(15);
    text("Delag " + (delagToggle.on ? "ON" : "OFF"), delagToggle.x + delagToggle.w + 5, delagToggle.y + delagToggle.h/2);
    textAlign(CENTER, CENTER);
    
    clicked = false;
    t.run();
};

// }

// Other functions {
mouseClicked = function() { clicked = true; };
keyPressed = function() { keys[keyCode] = true; };
keyReleased = function() { keys[keyCode] = false; };
// }


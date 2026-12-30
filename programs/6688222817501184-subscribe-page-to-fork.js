/**@CREDITS
 * Green Ghost: For rainbow text
 * @WHAT_IS_THIS?
 * My Sub Page!
**/

//{
    var scene = "home";
    
    var mouseInside = false;
//}--Global Variables

//{
    function rText (txt, x, y, w, h, size, Fill, Font) {
        textFont(createFont(Font));
        textAlign(CENTER, CENTER);
        fill(Fill);
        
        pushMatrix();
        translate(-100, 0);
        for(var i = 0; i < txt.length; i++) {
            if(Fill === "r") {
                colorMode(HSB);
                fill((frameCount + i * 10) % 255, 150, 255);
                colorMode(RGB);
            }
            textSize(size);
            text(txt.toUpperCase().charAt(i), x+5, y+5, 400, 400);
            fill(0, 20);
            text(txt.toUpperCase().charAt(i), x+9, y+9, 400, 400);
            translate(size/1.6, 0);
            
        }
        popMatrix();
        
    }
    
    var isMouseInside = function(x, y, w, h) {
        if (mouseX >= x && mouseX <= (x+w) && mouseY >= y && mouseY <= (y+h)) {
            return true;
        }
    };
    
    function Smooth(p, d, t) {
        return (d-p) / t;
    }
//}--Global Functions

//{
    var Button = function(x, y, w, h, sx, sy, s, text, nScene) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.sx = sx;
        this.sy = sy;
        this.s = s;
        this.text = text;
        this.nScene = nScene;
        this.x2 = x;
        this.y2 = y;
        
        this.stroke = null;
    };
    
    Button.prototype.draw = function() {
        this.inside = isMouseInside(this.x, this.y, this.w, this.h);
        mouseInside = this.inside?true: mouseInside;
        
        this.x += Smooth(this.x, this.inside?this.x2+5:this.x2, 10);
        this.y += Smooth(this.y, this.inside?this.y2+5:this.y2, 10);
        this.stroke = this.inside?color(0):color(255, 0, 0);
        
        stroke(this.stroke);
        fill(255, 100);
        beginShape();
        vertex(this.x+this.w, this.y);
        vertex(this.x2+this.w+5, this.y2+5);
        vertex(this.x2+this.w+5, this.y2+this.h+5);
        vertex(this.x2+5, this.y2+this.h+5);
        vertex(this.x, this.y+this.h);
        endShape();
        
        beginShape(LINES);
        vertex(this.x2+this.w+5, this.y2+this.h+5);
        vertex(this.x+this.w, this.y+this.h);
        endShape();
        
        fill(255);
        rect(this.x, this.y, this.w, this.h);
        fill(0);
        textSize(this.s);
        text(this.text, this.x+this.sx, this.y+this.sy);
    };
    
    var sb = new Button(150, 250, 100, 50, 7, 32, 20, "Subscribe", "sub");
    
    var ab = new Button(270, 300, 100, 50, 25, 31, 20, "About", "about");
    
    var pb = new Button(30, 300, 100, 50, 7, 32, 20, "Programs", "programs");
    
    var hb = new Button(150, 336, 100, 50, 24, 32, 20, "Home", "home");
    
    //var sbb = new Button(150, 339, 100, 50, 11, 32, 20, "Subbers", "subbers");
    
    var pro = {
        p1: new Button(50, 12, 300, 41, 63, 30, 25, "Geometry Dash", "print1"),
        p2: new Button(50, 175, 300, 41, 80, 30, 25, "The Journey", "not"),
        p3: new Button(50, 229, 300, 41, 125, 30, 25, "Ping", "not"),
        p4: new Button(50, 121, 300, 41, 45, 30, 25, "Winston's Escape 2", "n"),
        p5: new Button(50, 66, 300, 41, 81, 30, 25, "Painting Pro", null),
        p6: new Button(50, 283, 300, 41, 73, 30, 25, "Global Tutorials", null),
    };
    
    var BS = [
        sb, 
        ab, 
        pb, 
        hb,
        //sbb,
    ];
    var BP = [
        pro.p1,
        pro.p2,
        pro.p3,
        pro.p4,
        pro.p5,
        pro.p6,
    ];
//}--Button Functions

//{
    var Confetti = function() {
        this.x = random(170, 230);
        this.y = 0;
        this.ySpeed = 3;
        this.xSpeed = random(-3, 3);
        this.rSpeed = random(-4, 4);
        
        this.r = random(0, 90);
        this.c = random(0, 255);
        this.c2 = random(0, 255);
        this.c3 = random(0, 255);
    
    };
    
    Confetti.prototype.draw = function() {
        noStroke();
        fill(this.c, this.c2, this.c3);
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        translate(-this.x, -this.y);
        rect(this.x, this.y, 15, 15);
        popMatrix();
        this.y += this.ySpeed;
        this.x += this.xSpeed;
        this.r += this.rSpeed;
    };
    
    var confetti = [];
    
    function bg () {
        background(163+100*cos(frameCount), 106, 0);
    
        noStroke();
        if(frameCount%5===0) {
            confetti.push(new Confetti());
        }
        
        for(var i = 0; i < confetti.length-1; i++) {
            confetti[i].draw();
            if(confetti[i].y > 415) {
                confetti.splice(i, 1);
            }
        }
        fill(255, 10);
        
        for(var i = 100; i < 481; i+=13) {
            ellipse(200, 200, i, i); 
        }
    }
//}--Fancy Background

//{
    var nTransition = {
    f: 0,
    s: 400,
    r: 0,
    x: -200,
    speed: 10,
    tAllow: false,
    sAllow: false,
    nScene: null,
    transfer: function() {
        if(this.tAllow) {
            if(this.sAllow) {
                cursor("progress");
            } else if (!this.sAllow) {
                cursor("wait");
            } 
            noStroke();
    
            fill(255, 183, 0, 20);
            
            for(var i = 100; i < this.f; i+=13) {
                ellipse(200, 200, i, i); 
            }
            if(this.f>1120.9) {
                
                scene = this.nScene;
                for(var i in BS) {
                    BS[i].inside = false;
                }
                this.sAllow = true;
            }
            this.f += Smooth(this.f, this.sAllow?0:1155, this.speed);
            if(this.f<1) {
                this.f = 0;
                //this.x = -200;
                this.sAllow = false;
                this.tAllow = false;
            }
        }
    }
};
//}--Transition

//{
    function home () {
        bg();
        sb.draw();
        ab.draw();
        pb.draw();
        //sbb.draw();
        
        rText("Subscribe to", -52, -170, 400, 400, 45, "r", "cursive");
        
        rText("Fork", 28, -70, 400, 400, 72, 'r', 'cursive');
        
        textAlign(LEFT, BASELINE);
    }
    
    function subbers () {
        bg();
        pushMatrix();
        translate(0, -40);
        rText("chloe148", 17, -150, 400, 400, 36, "r", "cursive");
        rText("challenge", 4, -109, 400, 400, 36, "r", "cursive");
        rText("da master coder", -64, -68, 400, 400, 36, "r", "cursive");
        rText("the multiverse hero", -81, -29, 400, 400, 31, "r", "cursive");
        rText("leaf", 62, 4, 400, 400, 36, "r", "cursive");
        rText("emaan", 49, 43, 400, 400, 36, "r", "cursive");
        rText("Diamond darkheart", -84, 78, 400, 400, 36, "r", "cursive");
        rText("Starky Seed/Tristan", -84, 118, 400, 400, 32, "r", "cursive");
        popMatrix();
        textAlign(LEFT, BASELINE);
        hb.draw();
    }
    
    function sub () {
        bg();
        pushMatrix();
        translate(18, -7);
        scale(0.9);
        rText("Post a dot in the", -84, -166, 400, 400, 36, 'r', 'cursive');
        rText("Subscribe thread", -74, -126, 400, 400, 36, 'r', 'cursive');
        rText("in the T&T and I", -74, -89, 400, 400, 36, 'r', 'cursive');
        rText("will alert you ", -48, -53, 400, 400, 36, 'r', 'cursive');
        rText("when i release a", -73, -17, 400, 400, 36, 'r', 'cursive');
        rText("new game or other", -84, 22, 400, 400, 36, 'r', 'cursive');
        rText("program.", 31, 58, 400, 400, 36, 'r', 'cursive');
        rText("(You have to tell me that", -73, 91, 400, 400, 22, 'r', 'cursive');
        rText("you subbed in a different", -73, 120, 400, 400, 22, 'r', 'cursive');
        rText("Tips & Thanks thread)", -38, 145, 400, 400, 22, 'r', 'cursive');
        textAlign(LEFT, BASELINE);
        popMatrix();
        hb.draw();
    }
    
    function programs () {
        bg();
        pro.p1.draw();
        pro.p2.draw();
        pro.p3.draw();
        pro.p4.draw();
        pro.p5.draw();
        pro.p6.draw();
        
        hb.draw();
    }
    
    function about () {
        bg();
        pushMatrix();
        translate(18, -7);
        scale(0.9);
        rText("I am a coder who", -74, -166, 400, 400, 36, 'r', 'cursive');
        rText("  likes coding.", -74, -126, 400, 400, 36, 'r', 'cursive');
        rText("I am better at pjs", -95, -53, 400, 400, 36, 'r', 'cursive');
        rText("than HTML.", 2, -15, 400, 400, 36, 'r', 'cursive');
        //rText("", -73, -17, 400, 400, 36, 'r', 'cursive');
        //rText("new game or other", -84, 22, 400, 400, 36, 'r', 'cursive');
        //rText("program.", 31, 58, 400, 400, 36, 'r', 'cursive');
        rText("My favorite School subject", -73, 91, 400, 400, 22, 'r', 'cursive');
        rText("        is algebra.", -73, 120, 400, 400, 22, 'r', 'cursive');
        //rText("Tips & Thanks thread)", -38, 145, 400, 400, 22, 'r', 'cursive');
        textAlign(LEFT, BASELINE);
        popMatrix();
        hb.draw();
    }
//}--Scenes

//{
    draw = function() {
        switch(scene) {
            case "home":
                home();
            break;    
            case "sub":
                sub();
            break;
            case 'programs':
                programs();
            break;    
            case 'about':
                about();
            break;    
            case "subbers":
                subbers();
    }
        
        cursor(mouseInside?HAND:ARROW);
        mouseInside = false;
        nTransition.transfer();
    };
    
    function mouseClicked () {
        for(var i in BS) {
            for(var j in BP) {
                if(BS[i].inside) {
                    nTransition.nScene = BS[i].nScene;
                    nTransition.tAllow = true;
                } 
                if(BP[j].inside) {
                    if(BP[j] === pro.p1) {
                        println("-----------------------------------https://www.khanacademy.org/computer-programming/geometry-dash-v01/4876997834620928");
                    } else if (BP[j] === pro.p2) {
                        println("-----------------------------------https://www.khanacademy.org/computer-programming/the-journey-game/6671961194184704");
                    } else if (BP[j] === pro.p3) {
                        println("-----------------------------------https://www.khanacademy.org/computer-programming/ping-game/5968237202194432");
                    } else if (BP[j] === pro.p4) {
                        println("-----------------------------------https://www.khanacademy.org/computer-programming/winstons-escape-2-game/6626154129080320");
                    } else if (BP[j] === pro.p5) {
                        println("-----------------------------------https://www.khanacademy.org/computer-programming/painting-pro-v27/5411574644686848");
                    } else if (BP[j] === pro.p6) {
                        println("-----------------------------------https://www.khanacademy.org/computer-programming/global-tutorials/4808696602247168");
                    }
                }
            }    
        }
    }
//}--Scene Management


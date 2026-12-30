/** Bariol pronounced bah-riol with an emphasis on the B
 * 
 * Remake of an old game of mine (which sucked) :p
 * Check it out here:
 * https://www.khanacademy.org/cs/-/5589723392720896
 * 
 * Pro tip: If a bariol suddenly spawns under you mouse, you gotta move out of the way quickly, otherwise you risk touching the wrong color.
 * 
 * I'll keep updating leaderboard til 9/16
 * 
 * @Credit =D
 *  Doctor137 - simplifying my mouse collision code and suggestions
 *  S.M.V - polishing suggestions
**/

smooth();
enableContextMenu();
var scene = "Menu";
var score = 0;
var timer = 0;
var lost = false;
var clicked = false;
var colors = [
    color(39,174,96),//green
    color(221,163,52),//orange
    color(206,81,68),//red
    color(41,128,185)//blue
];
var pcolor = floor(random(colors.length));
var highscores = [
    "Cataclysmic C... - 48",
    "TheDoughSmith - 41",
    "Eli Petra - 35",
    "3DA Games - 34",
    "ctvruggink - 34",
    "Swanky man - 31",
    "Akbaba© - 31",
    "Doctor137 - 28",
    "riveraj28 - 28",
    "Raven - 22",
];

//To replace the `new` function
/**@created_by MKaelin368 (KWC) (c) 2017**/
var construct = (0, function () {
    var result = Object.create(this.prototype);
    this.apply(result, arguments);
    return result;
});

var Bariol = (function() {
    
    Bariol = function(x,y) {
        this.x = x;
        this.y = y;
        this.r = random(360);//rotation
        this.rs = random(-3,3);//rotate speed
        this.ss = random(80,130);//size max
        this.s = 0;//size
        this.sss = 0;//expand speed
        this.speed = {x: random(-5,5), y: random(-5,5)};
        this.touched = false;//sus
        this.d = 0;//expanding
        this.die = false;
        this.pop = false;
        this.p = 255;
    };
    
    Bariol.prototype = {
        
        draw: function() {
            pushMatrix();
            translate(this.x,this.y);
            rotate(this.r);
            noStroke();
            fill(colors[0], 255-this.d*25.5-this.p);
            arc(this.d,this.d,this.s,this.s,0,90);//green bottom right
            fill(colors[1], 255-this.d*25.5-this.p);
            arc(this.d,-this.d,this.s,this.s,270,360);//orange
            fill(colors[2], 255-this.d*25.5-this.p);
            arc(-this.d,-this.d,this.s,this.s,180,270);//red
            fill(colors[3], 255-this.d*25.5-this.p);
            arc(-this.d,this.d,this.s,this.s,90,180);//blue
            fill(0, 30-this.d*3);
            pushMatrix();
            for (var i = 0; i < 4; i ++) {
                rotate(90);
                arc(this.d,this.d,this.s,this.s,45,90);
            }
            popMatrix();
            stroke(0, 0, 0, 255-this.d*25.5);
            strokeWeight(1);
            line(0,-this.s/2,0,this.s/2);
            line(-this.s/2,0,this.s/2,0);
            popMatrix();
        },
        
        move: function() {
            this.r += this.rs;
            this.x += this.speed.x;
            this.y += this.speed.y;
            
            if (this.s < this.ss) {
                this.s += this.sss;
                this.sss += 0.1;
                if (this.rs > 0 && this.rs < 1) {
                   this.rs = random(1,3);
                } else if (this.rs < 0 && this.rs > -1) {
                    this.rs = random(-3,-1);
                }
            } else if (!this.pop) {
                this.pop = true;
            }
            if (this.p > 0) {
                this.p-=(255-this.ss);
            }
            
            if (this.r < 0) {
                this.r = 360;
            }
            if (this.r > 360) {
                this.r = 0;
            }
            
            if (this.x-this.s/2<0) {
                if (this.pop) {
                    if (this.speed.y > 0) {
                        this.rs = random(1,3);
                    } else {
                        this.rs = random(-3,-1);
                    }
                }
                this.speed.x = random(1,5);
            } else if (this.x+this.s/2>width) {
                if (this.pop) {
                    if (this.speed.y > 0) {
                        this.rs = random(-3,-1);
                    } else {
                        this.rs = random(1,3);
                    }
                }
                this.speed.x = random(-5,-1);
            }
            if (this.y-this.s/2<0) {
                if (this.pop) {
                    if (this.speed.x > 0) {
                        this.rs = random(-3,-1);
                    } else {
                        this.rs = random(1,3);
                    }
                }
                this.speed.y = random(1,5);
            } else if (this.y+this.s/2>height) {
                if (this.pop) {
                    if (this.speed.x > 0) {
                        this.rs = random(1,3);
                    } else {
                        this.rs = random(-3,-1);
                    }
                }
                this.speed.y = random(-5,-1);
            }
            
            if (this.touched) {
                this.speed.x = 0;
                this.speed.y = 0;
                this.d++;
                
                if (this.d >= 10) {
                    this.die = true;
                }
            }
        }
        
    };
    
    return Bariol;
})();
var bariols = [];

var Button = (function() {
    
    Button = function(x,y,t,c,to) {
        this.x = x;
        this.y = y;
        this.t = t;
        this.c = c;
        this.expand = 0;
        this.to = to;
    };
    
    Button.prototype = {
    
        draw: function() {
            pushMatrix();
            translate(this.x,this.y);
            textSize(44);
            fill(this.c, this.expand*1.28);
            noStroke();
            rect(-this.expand*2+200,-30,this.expand*2,60);
            fill(this.c);
            stroke(255);
            strokeWeight(5);
            arc(200,0,60,60,-90,90);
            //arc(-200,0,60,60,90,270);
            line(-200,-30,200,-30);
            line(-200,30,200,30);
            fill(255, 255, 255);
            textAlign(RIGHT,CENTER);
            textFont(createFont("Segoe UI"));
            text(this.t,185,0);
            popMatrix();
        },
        
        move: function() {
            if (mouseX>this.x-230&&mouseX<this.x+230 && mouseY>this.y-30 && mouseY<this.y+30) {
                cursor(HAND);
                this.expand = lerp(this.expand, 200, 0.09);
                
                if (clicked) {
                    scene = this.to;
                }
            } else {
                this.expand = lerp(this.expand, 0, 0.09);
            }
        }
    
    };
    
    return Button;
})();
var buttons = [];
{
buttons.push(construct.call(Button,200,322,"Start",colors[0],"Game"));
buttons.push(construct.call(Button,200,422,"Instructions",colors[2],"Instructions"));
buttons.push(construct.call(Button,200,522,"Leaderboard",colors[3],"Leaderboard"));
var backButton = construct.call(Button,200,522,"Back",colors[1],"Menu");
}//buttons

var circleGraphic = function(x,y,s,r) {
    pushMatrix();
    translate(x,y);
    rotate(r);
    noStroke();
    fill(colors[0], 255);
    arc(0,0,s,s,0,90);//green bottom right
    fill(colors[1], 255);
    arc(0,0,s,s,270,360);//orange
    fill(colors[2], 255);
    arc(0,0,s,s,180,270);//red
    fill(colors[3], 255);
    arc(0,0,s,s,90,180);//blue
    fill(0, 30);
    pushMatrix();
    for (var i = 0; i < 4; i ++) {
        rotate(90);
        arc(0,0,s,s,45,90);
    }
    popMatrix();
    stroke(0, 0, 0, 255);
    strokeWeight(1);
    line(0,-s/2,0,s/2);
    line(-s/2,0,s/2,0);
    popMatrix();
};
var bariol = function(x,y,s) {
    noFill();
    stroke(colors[1]);
    strokeWeight(s);
    pushMatrix();
    translate(x,y);
    
    //B
    line(0,0,0,85);
    line(0,0,36,0);
    line(0,40,36,40);
    line(0,85,36,85);
    arc(36,20,30,40,-90,90);
    arc(36,62.5,39,45,-90,90);
    
    //A
    bezier(82,38,91,25,125,27,123,49);
    line(123,49,123,88);
    strokeWeight(s-4);
    line(92,58,123,58);
    bezier(92,58,71,58,70,89,92,90);
    bezier(92,59,76,62,78,85,92,88);
    bezier(92,90,99,90,116,91,120,75);
    bezier(92,88,99,88,107,90,115,83);
    strokeWeight(s);
    
    //R
    line(150,32,150,88);
    point(175,31);
    strokeWeight(s-4);
    bezier(152,57,152,39,165,33,176,33);
    bezier(158,40,167,34,165,30,175,29);
    strokeWeight(s);
    
    //I
    line(197,32,197,88);
    strokeWeight(s+4);
    point(197,5);
    strokeWeight(s);
    
    //O
    strokeWeight(s-2);
    var n = [[1,1],[-1,1],[-1,-1],[1,-1]];
    for (var i = 0; i < 4; i ++) {
        pushMatrix();
        translate(247,60);
        scale(n[i][0],n[i][1]);
        bezier(0,-30,24,-29,24,-6,24,0);
        bezier(0,-30,27,-30,27,-6,27,0);
        popMatrix();
    }
    strokeWeight(s);
    
    //L
    line(297,-6,297,77);
    bezier(297,77,297,89,308,88,308,88);
    
    popMatrix();
};
var button = function(x,y,t,c) {
    pushMatrix();
    translate(x,y);
    textSize(44);
    var txt = t;
    var tx = textWidth(txt);
    fill(c);
    if (mouseX>x-230&&mouseX<x+230 && mouseY>y-30 && mouseY<y+30) {
        cursor(HAND);
        noStroke();
        rect(-200,-30,400,60);
    }
    fill(c);
    stroke(255);
    strokeWeight(5);
    arc(200,0,60,60,-90,90);
    //arc(-200,0,60,60,90,270);
    line(-200,-30,200,-30);
    line(-200,30,200,30);
    fill(255, 255, 255);
    text(txt,0,0);
    popMatrix();
};

var menu = function() {
    cursor(ARROW);
    bariol(30,150,16);
    circleGraphic(415,192,100,90);
    // circleGraphic(415,192,100,45);
    // circleGraphic(277,210,75,0);
    // circleGraphic(510,516,100,83);
    // circleGraphic(540,411,85,120);
    // circleGraphic(497,307,120,-23);
    // circleGraphic(544,193,90,188);
    for (var i in buttons) {
        buttons[i].draw();
        buttons[i].move();
    }
    score = 0;
};
var instructions = function() {
    cursor(ARROW);
    textFont(createFont("Segoe UI Bold"));
    fill(colors[1]);
    textAlign(LEFT,CENTER);
    textSize(45);
    text("Instructions",30,75);
    stroke(colors[1]);
    line(0,100,400,100);
    textFont(createFont("Segoe UI"));
    textSize(25);
    text("Pop all the bariols by hitting the same colored\nside as your mouse. Be careful not to hit the\nwrong color or else you lose! The game will start\nout a bit slow, but rest assured that it will get\nvery hard the more bariols you pop. Note that\nyou can't pop the bariols while they're spawning.\n\nIn order to be added to the leaderboard, make\nsure to save a spin-off while on the loss screen,\notherwise your highscore will NOT be added.",30,300);
    backButton.draw();
    backButton.move();
};
var leaderboard = function() {
    cursor(ARROW);
    textFont(createFont("Segoe UI Bold"));
    fill(colors[1]);
    textAlign(LEFT,CENTER);
    textSize(45);
    text("Leaderboard",30,75);
    stroke(colors[1]);
    line(0,100,400,100);
    textFont(createFont("Segoe UI"));
    textSize(25);
    for (var i in highscores) {
        text((i*1+1) + ". " + highscores[i],i<5?30:300,175+(i%5)*60);
    }
    backButton.draw();
    backButton.move();
};
var game = function() {
    timer ++;
    fill(255);
    textFont(createFont("Segoe UI Bold"));
    textAlign(CENTER,CENTER);
    textSize(80);
    text(score,300,300);
    for (var i = bariols.length-1; i >= 0; i --) {
        var b = bariols[i];
        b.draw();
        b.move();
        for (var e = i-1; e >= 0; e --) {
            var ba = bariols[e];
            if (dist(b.x,b.y,ba.x,ba.y) < b.s/2+ba.s/2 && !(b.touched || ba.touched)) {
                
                var col= construct.call(PVector,b.x-ba.x,b.y-ba.y);
                constrain(col.x,-1,1);
                b.speed.x = col.x/130*random(1,4);
                ba.speed.x =-col.x/130*random(1,4);
                b.speed.y = col.y/130*random(1,4);
                ba.speed.y =-col.y/130*random(1,4);
            }
        }
        
        if (dist(mouseX,mouseY,b.x,b.y) <b.s/2+10 && !b.touched && b.pop) {
            var a = atan2(b.x-mouseX,b.y-mouseY)+180;
            var r = -b.r+360;
            
            
            //BIG THANKS TO DOCTOR137 FOR SIMPLIFYING THIS
            if(((a - r >= 0 ? a - r : a - r + 360) / 90 | 0) === pcolor) {
                b.touched = true;
                pcolor = floor(random(colors.length));
                score ++;
            } else { lost = true; }
        }
        
        if (b.die) {
            bariols.splice(i,1);
        }
    }
    
    if (score<3) {
        if (timer%200 === 1) {
            bariols.push(construct.call(Bariol,random(width),random(height)));
        }
    } else if (score<7) {
        if (timer%150 === 1) {
            bariols.push(construct.call(Bariol,random(width),random(height)));
        }
    } else if (score<15) {
        if (timer%100 === 1) {
            bariols.push(construct.call(Bariol,random(width),random(height)));
        }
    } else if (score<20) {
        if (timer%75 === 1) {
            bariols.push(construct.call(Bariol,random(width),random(height)));
        }
    } else if (score<25) {
        if (timer%150 === 1) {
            bariols.push(construct.call(Bariol,random(width),random(height)),construct.call(Bariol,random(width),random(height)));
        }
    } else {
        if (timer%100 === 1) {
            bariols.push(construct.call(Bariol,random(width),random(height)),construct.call(Bariol,random(width),random(height)));
        }
    }
    
    noStroke();
    fill(colors[pcolor]);
    ellipse(mouseX,mouseY,20,20);
    fill(0, 30);
    arc(mouseX,mouseY,20,20,-45,135);
    cursor("none");
    
    if (lost) {
        scene = "Lose";
    }
};
var lose = function() {
    cursor(ARROW);
    textFont(createFont("Segoe UI Bold"));
    fill(colors[1]);
    textAlign(LEFT,CENTER);
    textSize(45);
    text("Tsk tsk",30,75);
    stroke(colors[1]);
    line(0,100,400,100);
    textFont(createFont("Segoe UI"));
    textSize(25);
    text("Looks like someone couldn't keep up with all the\nbariols...\n\nYou only popped "+score+" bariols, which is honestly\nsuper bad :P\n\nDon't give up though, maybe if you try a bit\nharder next time you can reach the average score!\n:)",30,300);
    backButton.draw();
    backButton.move();
    
    lost = false;
    bariols.splice(0,bariols.length);
};

draw = function() {
    background(51);
    fill(255, 2);
    noStroke();
    for (var i = 0; i < 13; i++) {
        ellipse(0,height/2,i*100,i*100);
    }
    switch(scene) {
        case "Menu":
            menu();
        break;
        case "Instructions":
            instructions();
        break;
        case "Leaderboard":
            leaderboard();
        break;
        case "Game":
            game();
        break;
        case "Lose":
            lose();
        break;
    }
    clicked = false;
};

var mouseClicked = function() {
    clicked = true;
};

/** Crashy Carz!
 * 
 * Survive as long as you can without crashing into the other cars!
 * 
 * If you feel this is too easy, it gets harder as you progress.
 * There are three variables that change to increase hardness:
 * 1. Speed of cars increases
 * 2. Time that cars take to disappear after crashing increases
 * 3. Danger signs will not show incoming cars after ~100 seconds
 * 
 * Grabbing those little stop watches will add 5 seconds to your time!
 * 
 * I'll be finishing up more WIPs/updating old games in the near future so subbing is defo worth it =D
 * https://www.khanacademy.org/cs/-/5778863486599168
 * 
 * LOGS
 *  - Game released on 11/10/2020
 *  - Game update started on 4/23/2024
 *  - Took one month break
 *  - Game update restarted on 5/26/2024
 *  - Game update released on 5/30/2024
 * 
 * UPDATES LIST
 * - Added WASD controls
 * - Complete revamp to the menu
 * - Updated color scheme
 * - New cars
 * - Explosion particles
 * - Clock power up
 * 
 * @HIGHSCORES
 * If you want your highscore to be added to the list,please make a spin-off of this program while you are on the 'YOU LOST' scene. Otherwise your highscore will not be counted.
**/

smooth();//Smoothing it out
textFont(createFont("Trebuchet MS Bold"));//Neat font, huh?

var keys = [];//Keys pressed
var score = 0;//Score
var scene = "Menu";//Scene
var rColor = random(255);//Random menu car color
var clicked = false;//Clicked
var highscores = "Spunky Sam - ∞\nDoctor137 - 115\nXatnys - 103\nWhitney Vaughn - 86\nWater Winston - 85\nCaleb Vaca - 84\nProgrammer - 82\nAidan Faulkner - 75\nMyNameIsMiles - 74";
var transitionVar = [
    0, ""
];//Transitioning vars

//Taken from Bob Lyon's "Handbook of Collisions and Interiors"
//Modified by Daniel
// [
var coords2Points = function (x1, y1) {
    var i, j, points = [];
    for (i = j = 0; i < arguments.length; j++) {
        points[j] = {
            x: arguments[i++],
            y: arguments[i++]
        };
    }
    return points;
};
var rotatePoint = function (x, y, theta, sine) {
    var cosine = theta;
    if (sine === undefined) {
        cosine = cos(theta);
        sine = sin(theta);
    }
    return {
        x: cosine * x + sine * y,
        y: -sine * x + cosine * y
    };
};
var rectangleMode = function (mode) {
    if (mode !== undefined) {
        rectangleMode.mode = mode;
    }
    return rectangleMode.mode;
};
rectangleMode(CENTER);
var rect2Points = function (x, y, w, h, theta) {
    var p;
    if (rectangleMode.mode === CORNERS) {
        w -= x;
        h -= y;
    }
    if (theta) {
        var cosine = cos(-theta);
        var sine = sin(-theta);
        if (rectangleMode.mode === CENTER) {
            w /= 2;
            h /= 2;
            p = [
                rotatePoint(-w, -h, cosine, sine),
                rotatePoint(+w, -h, cosine, sine),
                rotatePoint(+w, +h, cosine, sine),
                rotatePoint(-w, +h, cosine, sine)
            ];
        } else {
            p = [
                {
                    x: 0,
                    y: 0
                },
                rotatePoint(w, 0, cosine, sine),
                rotatePoint(w, h, cosine, sine),
                rotatePoint(0, h, cosine, sine)
            ];
        }
        for (var i = 0; i < p.length; i++) {
            p[i].x += x;
            p[i].y += y;
        }
    } else if (rectangleMode.mode === CENTER) {
        w /= 2;
        h /= 2;
        p = coords2Points(x - w, y - h, x + w, y - h, x + w, y + h, x - w, y + h);
    } else {
        p = coords2Points(x, y, x + w, y, x + w, y + h, x, y + h);
    }
    return p;
};
var isBetween = function (c, a, b) {
    return (a - c) * (b - c) <= 0;
};
var isInRect = function (x, y, rx, ry, w, h, theta) {
    if (theta) {
        var p = rotatePoint(x - rx, y - ry, theta);
        x = p.x + rx;
        y = p.y + ry;
    }
    if (rectangleMode.mode === CORNERS) {
        w -= rx;
        h -= ry;
    } else if (rectangleMode.mode === CENTER) {
        rx -= w / 2;
        ry -= h / 2;
    }
    return isBetween(x, rx, rx + w) && isBetween(y, ry, ry + h);
};
var overlap = function (a, b, c, d) {
    return isBetween(c < d ? c : d, a, b) || isBetween(a < b ? a : b, c, d);
};
var polygonPolygonCollide = function (poly1, poly2) {
    var polys = [
            poly1,
            poly2
        ];
    var project = function (poly, axis) {
        var mn = Infinity;
        var mx = -Infinity;
        for (var i = 0; i < poly.length; i++) {
            var dot = poly[i].x * axis.x + poly[i].y * axis.y;
            mx = max(mx, dot);
            mn = min(mn, dot);
        }
        return {
            min: mn,
            max: mx
        };
    };
    var getAxes = function (poly) {
        var axes = [];
        for (var i = 0; i < poly.length; i++) {
            var n = (i + 1) % poly.length;
            
            var axisY = +(poly[i].x - poly[n].x);
            var axisX = -(poly[i].y - poly[n].y);
            var magnitude = Math.sqrt(axisX * axisX + axisY * axisY);
            if (magnitude === 0) { continue; }
            
            axes[i] = {
                y: axisY / magnitude,
                x: axisX / magnitude,
            };
        }
        return axes;
    };
    
    var bestOverlap = Infinity, bestAxis;
    
    for (var p = 0; p < polys.length; p++) {
        var axes = getAxes(polys[p]);
        for (var i = 0; i < axes.length; i++) {
            var axis = axes[i];
            var p1 = project(poly1, axis);
            var p2 = project(poly2, axis);
            if (!overlap(p1.min, p1.max, p2.min, p2.max)) {
                return false;
            }
            
            var amountOfOverlap = min(p1.max, p2.max) - max(p1.min, p2.min);
            
            if (amountOfOverlap < bestOverlap) {
                bestAxis = axis;
                bestOverlap = amountOfOverlap;
            }
        }
    }
    
    return { overlap: bestOverlap, axis: bestAxis };
};
var rectRectCollide = function (x1,y1,w1,h1,theta1,x2,y2,w2,h2,theta2) {
    return polygonPolygonCollide(rect2Points(x1, y1, w1, h1, theta1), rect2Points(x2, y2, w2, h2, theta2));
};
// ] <-- Collision stuff (Don't open for your own safety)

//To replace the `new` function
/**@created_by MKaelin368 (KWC) (c) 2017**/
var construct = (0, function () {
    var result = Object.create(this.prototype);
    this.apply(result, arguments);
    return result;
});

var carGraphic = function(x,y,r,c) {
    pushMatrix();
    translate(x,y);
    rotate(r+90);
    noStroke();
    fill(10,24,40);
    rect(-15,-15,30,2);//axle
    fill(54,73,88);
    rect(-20,-20,10,12,2);//wheel
    rect(10,-20,10,12,2);//wheel
    fill(38,49,67);
    rect(-20,-16,10,2);
    rect(10,-16,10,2);
    fill(13,31,38);
    rect(-20,-20,10,4,2,2,0,0);
    rect(10,-20,10,4,2,2,0,0);
    fill(c);
    rect(-15,-27,30,5);//forward tail
    fill(0, 0, 0, 50);
    rect(-15,-27,30,5);//forward tail
    fill(c);
    rect(-15,0,30,30,5);//body
    triangle(-7,0,-3,-30,0,0);//front
    triangle(7,0,3,-30,0,0);//front
    rect(-3,-30,6,30,5);//front
    fill(0, 0, 0, 20);
    rect(-15,20,30,10,5);//shadow at tail
    fill(83, 110, 121);
    triangle(-15,3,-15,30,0,30);//grey outline
    triangle(15,3,15,30,0,30);//grey outline
    fill(61, 37, 33);
    rect(-4,10,8,3,0,0,10,10);//window
    rect(-4,0,8,8);//window
    arc(0,0,8,8,180,360);//window
    fill(38, 49, 55);
    quad(-15,20,-15,22,-4.5,22,-5.5,20);//axles
    quad(15,20,15,22,4.5,22,5.5,20);//axles
    fill(54,73,88);
    rect(-23,15,10,12,2);//wheel
    rect(13,15,10,12,2);//wheel
    fill(38,49,67);
    rect(-23,19,10,2);
    rect(13,19,10,2);
    fill(13,31,38);
    rect(-23,15,10,4,2,2,0,0);
    rect(13,15,10,4,2,2,0,0);
    fill(c);
    rect(-18,23,36,10);//tail
    popMatrix();
};//Car graphic
var carGraphics = [
    [
        function(x,y,r,c) {
            pushMatrix();
            translate(x,y);
            rotate(r+90);
            noStroke();
            fill(10,24,40);
            rect(-15,-15,30,2);//axle
            fill(54,73,88);
            rect(-20,-20,10,12,2);//wheel
            rect(10,-20,10,12,2);//wheel
            fill(38,49,67);
            rect(-20,-16,10,2);
            rect(10,-16,10,2);
            fill(13,31,38);
            rect(-20,-20,10,4,2,2,0,0);
            rect(10,-20,10,4,2,2,0,0);
            fill(c);
            rect(-15,-27,30,5);//forward tail
            fill(0, 0, 0, 50);
            rect(-15,-27,30,5);//forward tail
            fill(c);
            rect(-15,0,30,30,5);//body
            triangle(-7,0,-3,-30,0,0);//front
            triangle(7,0,3,-30,0,0);//front
            rect(-3,-30,6,30,5);//front
            fill(0, 0, 0, 20);
            rect(-15,20,30,10,5);//shadow at tail
            fill(83, 110, 121);
            triangle(-15,3,-15,30,0,30);//grey outline
            triangle(15,3,15,30,0,30);//grey outline
            fill(61, 37, 33);
            rect(-4,10,8,3,0,0,10,10);//window
            rect(-4,0,8,8);//window
            arc(0,0,8,8,180,360);//window
            fill(38, 49, 55);
            quad(-15,20,-15,22,-4.5,22,-5.5,20);//axles
            quad(15,20,15,22,4.5,22,5.5,20);//axles
            fill(54,73,88);
            rect(-23,15,10,12,2);//wheel
            rect(13,15,10,12,2);//wheel
            fill(38,49,67);
            rect(-23,19,10,2);
            rect(13,19,10,2);
            fill(13,31,38);
            rect(-23,15,10,4,2,2,0,0);
            rect(13,15,10,4,2,2,0,0);
            fill(c);
            rect(-18,23,36,10);//tail
            popMatrix();
    },40,54
    ],
    [
        function(x,y,r,c) {
            pushMatrix();
            translate(x,y);
            rotate(r+90);
            noStroke();
            fill(54,73,88);
            rect(-18,-37,8,17,1);//wheel
            rect(10,-37,8,17,1);//wheel
            fill(39,47,66);
            rect(-14,-37,4,17,0,1,1,0);//left shade
            rect(14,-37,4,17,0,1,1,0);//right shade
            fill(0, 0, 0, 65);
            rect(-18,-28,8,8,0,0,1,1);//bottom shade
            rect(10,-28,8,8,0,0,1,1);//bottom shade
            
            fill(c);
            rect(-10,-32,20,10);//body
            rect(-8,-23,16,8);
            rect(-18,-16,36,35);
            rect(-10,18,20,15);
            
            fill(0, 40);
            rect(-10,-32,2,10);//shading
            rect(-10,22,2,10);
            rect(-10,32,20,1);
            triangle(-10,22,-10,20,-8,22);
            quad(0,-32,8,-24,8,24,0,29);
            triangle(8,-24,10,-22,8,-22);
            fill(0, 30);
            beginShape();
            vertex(8,-10);
            vertex(12,-6);
            vertex(12,19);
            vertex(10,19);
            vertex(10,21);
            vertex(8,21);
            endShape();
            fill(0, 30);
            rect(16,-16,2,35);
            
            fill(54,73,88);
            rect(-4,-10,8,17);//window
            ellipse(0,-10,8,8);
            ellipse(0,7,8,8);
            fill(23,36,52);
            rect(0,-10,4,17);
            arc(0,-10,8,8,270,360);
            arc(0,7,8,8,0,90);
            stroke(255, 80);
            strokeWeight(1);
            noFill();
            arc(0,-10,5,5,180,240);
            noStroke();
            
            fill(54,73,88);
            rect(-18,20,8,17,1);//wheel
            rect(10,20,8,17,1);//wheel
            fill(39,47,66);
            rect(-14,20,4,17,0,1,1,0);//left shade
            rect(14,20,4,17,0,1,1,0);//right shade
            fill(0, 0, 0, 65);
            rect(-18,29,8,8,0,0,1,1);//bottom shade
            rect(10,29,8,8,0,0,1,1);//bottom shade
            popMatrix();
    },36,74
    ],
    [
        function(x,y,r,c) {
            pushMatrix();
            translate(x,y);
            rotate(r+90);
            noStroke();
            fill(54,73,88);
            rect(-18,-27,36,12,2);//wheels
            rect(-18,17,36,12,2);//wheels
            
            colorMode(HSB);
            fill(c);
            rect(-16, -39, 32, 78, 6, 6, 4, 4);//main
            fill(0, 40);
            rect(-16, -39, 32, 78, 6, 6, 4, 4);//shadow
            fill(c);
            rect(-14, -37, 28, 19, 5, 5, 0, 0);//hood
            fill(0, 40);
            triangle(8,-32,9,-19,8,-19);
            triangle(-8,-32,-9,-19,-8,-19);
            colorMode(RGB);
            
            fill(83,77,77);
            beginShape();//front windshield dark
            vertex(-14,-18);
            bezierVertex(-7,-21,7,-21,14,-18);
            vertex(10,-10);
            bezierVertex(5,-11,-5,-11,-10,-10);
            endShape();
            
            fill(98,92,92);
            beginShape();//front windshield light
            vertex(-12,-14);
            bezierVertex(-6,-16,6,-16,12,-14);
            vertex(10,-10);
            bezierVertex(5,-11,-5,-11,-10,-10);
            endShape();
            
            fill(255, 40);//windsheild shine
            quad(-3,-20,0,-20,-3,-10,-6,-10);
            quad(3,-20,8,-20,5,-10,0,-10);
            
            fill(83,77,77);//dark side windows
            triangle(14,2,14,-15,7,2);
            triangle(-14,2,-14,-15,-7,2);
            
            fill(98,92,92);//light side windows
            triangle(12,2,12,-10,7,2);
            triangle(-12,2,-12,-10,-7,2);
            
            colorMode(HSB);
            fill(c);
            rect(-11,-10,22,17);
            arc(0,-7,28,10,220,320);
            rect(-14,7,28,30,0,0,2,2);
            colorMode(RGB);
            
            fill(115,109,109);
            rect(-13,7,26,29,0,0,1,1);//trunk
            colorMode(HSB);
            fill(c);
            rect(-13,15,5,15);
            rect(8,15,5,15);
            fill(0, 40);
            rect(-13,15,5,15);
            rect(8,15,5,15);
            colorMode(RGB);
            fill(0, 40);
            rect(-13,7,26,4);//shadows
            rect(-13,27,5,4);
            rect(8,27,5,4);
            
            fill(224,30,39);//tail lights
            rect(7,38,6,1,3);
            rect(-13,38,6,1,3);
            
            fill(255, 255, 255);//head lights
            rect(7,-39,5,1);
            rect(-12,-39,5,1);
            fill(233,127,29);
            quad(12,-39,14,-37,14,-36,12,-38);
            quad(-12,-39,-14,-37,-14,-36,-12,-38);
            
            /*
            fill(112, 111, 112);
            rect(-15, 7, 30, 29, 0, 0, 5, 5);
            fill(102, 101, 102);
            rect(-12, 7, 6, 25, 0, 0, 5, 5);
            rect(-3, 7, 6, 25, 0, 0, 5, 5);
            rect(6, 7, 6, 25, 0, 0, 5, 5);
            fill(178, 236, 240);
            quad(-14, -18, 14, -18, 8, -9, -8, -9);//windshield
            quad(-15, -17, -8, -7, -8, 4, -15, 5);//left window
            quad(15, -17, 8, -7, 8, 4, 15, 5);//right window
            */
            popMatrix();
        },32,78
    ],
    [
        function(x,y,r,c) {
            pushMatrix();
            translate(x,y);
            rotate(r+90);
            scale(0.8);
            noStroke();
            colorMode(RGB);
            fill(88, 76, 81);
            rect(-26,-27,52,15,2);
            rect(-26,17,52,15,2);
            fill(238, 176, 2);
            rect(-23,-40,46,80,10);//outline
            fill(255, 211, 2);
            rect(-20,-36,40,72,10);//inside
            
            fill(238, 176, 2);
            rect(-27,-10,54,5,10);
            
            fill(83, 77, 77);
            beginShape();
            vertex(-20,-10);
            bezierVertex(-10,-15,10,-15,20,-10);//dark window
            vertex(20,20);
            bezierVertex(10,23,-10,23,-20,20);
            endShape();
            
            fill(98, 92, 92);
            beginShape();
            vertex(-15,-7);
            bezierVertex(-10,-12,10,-12,15,-7);//light window
            vertex(15,17);
            bezierVertex(10,20,-10,20,-15,17);
            endShape();
            
            fill(238, 176, 2);
            rect(-23,3,46,2);//window outline
            quad(-23,20,-23,22,0,10,0,8);//window outline
            quad(23,20,23,22,0,10,0,8);//window outline
            quad(-23,-10,-23,-12,0,-2,0,0);//window outline
            quad(23,-10,23,-12,0,-2,0,0);//window outline
            
            fill(255, 211, 2);
            beginShape();
            vertex(-10,-4);
            bezierVertex(-10,-8,10,-8,10,-4);//roof cover
            vertex(10,14);
            bezierVertex(10,17,-10,17,-10,14);
            endShape();
            
            fill(255, 236, 156);
            rect(-6,-2,12,7);
            fill(253, 248, 215);
            rect(-4,-1,8,5);
            fill(0, 0, 0);
            textAlign(CENTER,CENTER);
            textSize(5);
            text("TAXI",0,2);//nameplate
            
            fill(88, 76, 81);
            for (var i = 0; i < 5; i ++) {
                rect(-10+i*4,30-(i%2)*4,4,4);//checkers
            }
            for (var i = 0; i < 7; i ++) {
                rect(-14+i*4,-24-(i%2)*4,4,4);//checkers
            }
            
            fill(222, 32, 34);
            rect(3,37,10,2);//tail lights
            rect(-13,37,10,2);
            
            fill(254, 252, 255);
            rect(3,-39,10,2);//headl lights
            rect(-13,-39,10,2);
            
            colorMode(HSB);
            popMatrix();
        },36,64
    ]
];
var alarm = function(x,y) {
    pushMatrix();
    translate(x,y);
    for (var i = 0; i < 15; i ++) {
        noStroke();
        fill(0, 5);
        triangle(i,-30+i,-25+i,15+i,25+i,15+i);
    }
    
    fill(255);
    noStroke();
    triangle(0,-30,-25,15,25,15);
    strokeWeight(4);
    stroke(254, 101, 43);
    beginShape();
    vertex(2,-28);
    bezierVertex(1,-30,-1,-30,-2,-28);
    vertex(-24,11);
    bezierVertex(-27,16,-20,15,-22,15);
    endShape();
    beginShape();
    vertex(-22,15);
    vertex(22,15);
    endShape();
    beginShape();
    vertex(22,15);
    bezierVertex(19,15,27,16,24,11);
    vertex(2,-28);
    endShape();
    
    fill(12,0,40);
    textSize(30);
    text("!",0,-3);
    popMatrix();
};//Warning sign
var transition = function() {
    pushMatrix();
    translate(width/2,height-transitionVar[0]*20+50);
    scale(transitionVar[0]);
    alarm(0,0);
    popMatrix();
    if (scene !== transitionVar[1] && transitionVar[1] !== "") {
        transitionVar[0] = lerp(transitionVar[0],20,0.08);
        if (transitionVar[0] >= 19) {
            scene = transitionVar[1];
            rColor = random(255);
        }
    } else {
        transitionVar[0] = lerp(transitionVar[0],0,0.08);
    }
};//Transition
var button = function(x,y,txt,to) {
    pushMatrix();
    translate(x,y);
    var w = 275;
    var h = 75;
    noStroke();
    for (var i = 0; i < 10; i ++) {
        fill(0, 7);
        rect(-w/2+i*2,-h/2+i*2,w,h, 30);
    }
    fill(209, 82, 35);
    rect(-w/2,-h/2+3,w,h, 30);
    fill(254, 101, 43);
    if (mouseX>x-w/2 && mouseX<x+w/2 && mouseY>y-h/2 && mouseY<y+h/2) {
        cursor(HAND);
        fill(209, 82, 35);
        if (clicked && transitionVar[0] < 1) {
            transitionVar[1] = to;
        }
    }
    stroke(255, 255, 255);
    strokeWeight(5);
    noStroke();
    rect(-w/2,-h/2,w,h, 30);
    textSize(30);
    fill(0, 20);
    text(txt,3,3);
    fill(255, 255, 255);
    text(txt,0,0);
    popMatrix();
};//Button

var Explosion = (function() {
    
    Explosion = function(x,y) {
        this.x = x;
        this.y = y;
        this.s = 50;
        this.move = [random(-2,2),random(-2,2)];
        this.die = false;
        this.colors = [color(255, 0, 0), color(255, 120, 0), color(100)];
        this.c = floor(random(this.colors.length));
    };
    
    Explosion.prototype = {
        
        draw: function() {
            pushMatrix();
            translate(this.x, this.y);
            fill(this.colors[this.c]);
            noStroke();
            ellipse(0, 0, this.s, this.s);
            popMatrix();
            
            this.x += this.move[0];
            this.y += this.move[1];
            this.s --;
            
            if (this.s <= 0) {
                this.die = true;
            }
        }
        
    };
    
    return Explosion;
})();
var explosions = [];

var Player = (function() {
    
    Player = function() {
        this.x = width/2;//x
        this.y = width/2;//y
        this.r = -90;//Rotation
        this.s = 0;//Speed
        this.c = random(255);//Color
        this.cg = floor(random(carGraphics.length));
        this.w = carGraphics[this.cg][2];
        this.h = carGraphics[this.cg][1];
        this.crash = false;//Crash
        this.t = 0;//Timer
    };
    
    Player.prototype = {
        
        draw: function() {
            colorMode(HSB);
        carGraphics[this.cg][0](this.x,this.y,this.r,color(this.c, 255, 255));
            colorMode(RGB);
        },
        
        move: function() {
            if (keys[UP] || keys[87]) {
                this.s = lerp(this.s,7,0.07);
            } else if (keys[DOWN] || keys[83]) {
                this.s = lerp(this.s,-4,0.05);
            } else {
                this.s = lerp(this.s,0,0.05);
            }
            if (keys[RIGHT] || keys[68]) {
                this.r += this.s/1.5;
            } else if (keys[LEFT] || keys[65]) {
                this.r -= this.s/1.5;
            }
            
            if (!this.crash) {
                this.x += cos(this.r) * this.s;
                this.y += sin(this.r) * this.s;
            } else {
                this.t++;
            }
            
            if (this.x < -50) {
                this.x = width+50;
            }
            if (this.x > width+50) {
                this.x = -50;
            }
            if (this.y < -50) {
                this.y = height+50;
            }
            if (this.y > height+50) {
                this.y = -50;
            }
        },
    };
    
    return Player;
})();
var player = construct.call(Player);//Player

var Clock = (function() {
    
    Clock = function(x,y) {
        this.x = x;
        this.y = y;
        this.timer = 0;
        this.die = false;
        this.s = 0;
    };
    
    Clock.prototype = {
        
        draw: function() {
            pushMatrix();
            translate(this.x,this.y);
            scale(this.s);
            strokeWeight(2);
            noFill();
            stroke(73,123,254);
            ellipse(0,-31,8,8);//handle
            stroke(87,179,254);
            ellipse(0,-30,8,8);
            noStroke();
            fill(76,92,117);
            rect(-2,-29,4,10,10);
            fill(87,179,254);
            ellipse(0,0,50,50);//light blue
            fill(73,123,254);
            ellipse(0,0,37,37);//dark blue
            pushMatrix();
            rotate(137);
            beginShape();
            vertex(25,0);
            bezierVertex(24,-33.5,-24,-33.5,-25,0);//white shadow
            bezierVertex(-21,-30,21,-30,25,0);
            endShape();
            popMatrix();
            fill(255);
            ellipse(0,0,32,32);//white
            fill(222,223,251);
            beginShape();
            vertex(16,0);
            bezierVertex(15,-21.5,-15,-21.5,-16,0);//white shadow
            bezierVertex(-15,-19,15,-19,16,0);
            endShape();
            fill(244,81,112);
            pushMatrix();
            for (var i = 0; i < 12; i ++) {
                rotate(360/12);
                rect(-1,-14,2,3,15);
            }//ticks
            popMatrix();
            fill(76,92,117);
            beginShape();
            vertex(1,-2);
            bezierVertex(1,5,2,5,1,5);//hand
            vertex(-1,5);
            bezierVertex(-2,5,-1,5,-1,-2);
            bezierVertex(-1,-6,-1,-9,0,-9);
            bezierVertex(1,-9,1,-6,1,-2);
            endShape();
            fill(243,161,80);
            ellipse(0,0,4,4);//yellow circle
            fill(255,212,117);
            ellipse(-0.5,-0.5,3,3);
            fill(250,234,200);
            ellipse(-0.7,-0.7,2,2);
            stroke(30,41,67);
            strokeWeight(0.5);
            noFill();
            ellipse(0,0,4,4);//black outline
            noStroke();
            popMatrix();
            
            this.timer ++;
            
            if (dist(this.x,this.y,player.x,player.y) <= 50) {
                this.die = true;
                score += 5;
            }
            
            if (this.timer < 150) {
                this.s = lerp(this.s, 1, 0.05);
            } else if (this.timer < 200) {
                this.s = lerp(this.s, 0, 0.05);
            } else {
                this.die = true;
            }
            
        }
        
    };
    
    return Clock;
})();
var clocks = [];

var Car = (function() {
    
    Car = function() {
        this.spawn = round(random(3));
        switch(this.spawn) {
            case 0:
                this.x = -100;
                this.y = random(height);
                this.r = random(-20,20);
            break;
            case 1:
                this.x = random(width);
                this.y = -100;
                this.r = random(70,110);
            break;
            case 2:
                this.x = width+100;
                this.y = random(height);
                this.r = random(160,200);
            break;
            case 3:
                this.x = random(width);
                this.y = height+100;
                this.r = random(250,290);
            break;
        }
        this.d = false;
        this.s = random((2+score/25),(4+score/25));//Speed
        this.c = random(255);//Color
        this.cg = floor(random(carGraphics.length));
        this.w = carGraphics[this.cg][2];
        this.h = carGraphics[this.cg][1];
        this.crash = false;//Crash
        this.t = 0;//Timer
    };
    
    Car.prototype = {
        
        draw: function() {
            if (abs(player.c-this.c) < 50) {
                this.c = random(255);//Color
            }
            colorMode(HSB);
        carGraphics[this.cg][0](this.x,this.y,this.r,color(this.c, 255, 255));
            colorMode(RGB);
        },
        
        move: function() {
            if (!this.crash) {
                this.x += cos(this.r) * this.s;
                this.y += sin(this.r) * this.s;
            } else {
                this.t++;
                if (this.t >= (100+score)) {
                    this.d = true;
                }
            }
            
            switch(this.spawn) {
                case 0:
                    if (this.x < 0 && score < 100) {
                        alarm(50,this.y);
                    }
                    if (this.x > width+100) {
                        this.d = true;
                    }
                break;
                case 1:
                    if (this.y < 0 && score < 100) {
                        alarm(this.x,50);
                    }
                    if (this.y > height+100) {
                        this.d = true;
                    }
                break;
                case 2:
                    if (this.x > width && score < 100) {
                        alarm(width-50,this.y);
                    }
                    if (this.x < -100) {
                        this.d = true;
                    }
                break;
                case 3:
                    if (this.y > height && score < 100) {
                        alarm(this.x,height-50);
                    }
                    if (this.y < -100) {
                        this.d = true;
                    }
                break;
            }
            
            if (rectRectCollide(this.x,this.y,this.w,this.h,this.r,player.x,player.y,player.w,player.h,this.r)) {
                this.crash = true;
                player.crash = true;
                explosions.push(construct.call(Explosion, (this.x+player.x)/2, (this.y+player.y)/2));
            }
        },
    };
    
    return Car;
})();
var cars = [];//Other cars

draw = function() {
    background(0, 202, 142);
    cursor(ARROW);
    textAlign(CENTER,CENTER);
    switch(scene) {
        case "Menu":
            score = 0;
            player.crash = false;
            player.x = width/2;
            player.y = height/2;
            player.r = -90;
            player.s = 0;
            player.t = 0;
            cars.splice(0,cars.length-1);
            
            textSize(80);
            fill(0, 20);
            text("Crashy Carz",width/2+5,105);
            fill(255, 255, 255);
            text("Crashy Carz",width/2,100);
            
            button(width/3.5,260,"PLAY","Game");
            button(width/3.5,360,"HOW TO PLAY","How");
            button(width/3.5,460,"HIGHSCORES","High");
            
            for (var i = 0; i < 15; i ++) {
                fill(0, 8);
                rect(385+i,220+i,150,340,15);
            }
            fill(76,98,111);
            noStroke();
            rect(385,220,150,340,15);
            fill(255);
            rect(455,240,10,260);
            rect(415,240,5,50);
            rect(500,240,5,50);
            rect(415,495,5,50);
            rect(500,495,5,30);
            textSize(20);
            text("L",505,539);
            text("60X",460,525);
            colorMode(HSB);
            pushMatrix();
            translate(460,390);
            scale(2.8);
            carGraphics[player.cg][0](0,0,-90,color(rColor, 255, 255));
            popMatrix();
            colorMode(RGB);
            alarm(75,550);
            alarm(175,550);
            alarm(275,550);
            
            player.c = rColor;
        break;
        case "How":
            textSize(70);
            fill(0, 20);
            text("How to play",width/2+5,95);
            fill(255, 255, 255);
            text("How to play",width/2,90);
            textSize(30);
            text("There is only one objective:\nDon't crash into the other cars.\n\nMove using arrow keys",width/2,height/2);
            button(width/2,height/7*6,"BACK","Menu");
        break;
        case "High":
            textSize(70);
            fill(0, 20);
            text("Highscores",width/2+5,95);
            fill(255, 255, 255);
            text("Highscores",width/2,90);
            textSize(25);
            text(highscores,width/2,height/2);
            button(width/2,530,"BACK","Menu");
        break;
        case "Game":
            textSize(150);
            fill(0, 20);
            text(round(score),width/2+5,height/2+5);
            fill(255, 255, 255);
            text(round(score),width/2,height/2);
            if (!player.crash) {
                score+=0.02;
            } else {
                player.s = 0;
                textSize(100);
                text("YOU\n\n\nCRASHED",width/2,height/2);
            }
            
            for (var i = cars.length-1; i > 0; i --) {
                cars[i].draw();
                cars[i].move();
                for (var e = i-1; e > 0; e --) {
                    if (dist(cars[i].x,cars[i].y,cars[e].x,cars[e].y) > 100) {
                        continue;
                    }
                    if (rectRectCollide(cars[i].x,cars[i].y,cars[i].w,cars[i].h,cars[i].r,cars[e].x,cars[e].y,cars[e].w,cars[e].h,cars[e].r)) {
                        cars[i].crash = true;
                        cars[e].crash = true;
                        explosions.push(construct.call(Explosion, (cars[i].x+cars[e].x)/2, (cars[i].y+cars[e].y)/2));
                    }
                }
                if (cars[i].d) {
                    cars.splice(i,1);
                }
            }
            if (frameCount%50 === 1) {
                cars.push(construct.call(Car));
            }
            
            for (var i = explosions.length-1; i > 0; i --) {
                explosions[i].draw();
                
                if (explosions[i].die) {
                    explosions.splice(i,1);
                }
            }
            
            if (frameCount%500 === 1) {
                clocks.push(construct.call(Clock,random(width),random(height)));
            }
            
            for (var i = clocks.length-1; i > 0; i --) {
                clocks[i].draw();
                
                if (clocks[i].die) {
                    clocks.splice(i,1);
                }
            }
            
            player.draw();
            player.move();
            
            if (player.crash && player.t >=100) {
                transitionVar[1] = "Lose";
            }
        break;
        case "Lose":
            textSize(70);
            fill(0, 20);
            text("You Lost",width/2+5,95);
            fill(255, 255, 255);
            text("You Lost",width/2,90);
            textSize(30);
            text("You crashed into the other cars\nand were a reason for a\nmulti-car pile-up crash.\nAt least you lived for "+round(score)+" seconds.",width/2,height/2);
            button(width/2,height/7*6,"MENU","Menu");
        break;
    }
    transition();
    clicked = false;
};

mousePressed = function() {
    clicked = true;
};
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};



/*
Credit to Liam K's Platformer Tutorial:
https://www.khanacademy.org/computer-programming/platformer-tutorial-20/4529175911120896
*/

/* Credit to this program to special text gradient:
https://www.khanacademy.org/computer-programming/i/6452736695074816
*/


//{
var scene = "load";
var keys = {};
var click = false;
var startLevel = 1;
var bgColor = color(102, 111, 176);
var shakeTime = 0;
var freezeFrame = get();
//} Small, unimportant things

//{
var colors = {
    lava: color(148, 37, 37),
    spike1: color(150),
    spike2: color(110),
    ground: color(115, 104, 0),
    forest: [
    color(25, 55, 40),
    color(35, 65, 85),
    color(110, 128, 74),
    color(135, 150, 100),
    color(155, 170, 130),
    ],
};
var imgs = {
	ground: {
		w: 50,
		h: 50,
		d: function() {
			background(colors.ground);
			fill(153, 153, 153);
			ellipse(10, 8, 9, 5);
			ellipse(35, 5, 10, 7);
		}
	},
	ground2: {
	    w: 50,
		h: 50,
		d: function() {
			background(colors.ground);
			fill(153, 153, 153);
			ellipse(20, 18, 15, 8);
		}
	},
	ground3: {
	    w: 50,
		h: 50,
		d: function() {
			background(colors.ground);
		}
	},
	stone: {
	    w: 50,
		h: 50,
		d: function() {
			background(171, 171, 171);
			fill(99, 99, 99);
			rect(0, 0, 50, 1.5);
			rect(0, 50 / 3 - 1.5, 50, 3);
			rect(0, 50 / 3 * 2 - 1.5, 50, 3);
			rect(0, 50 - 1.5, 50, 1.5);
			rect(25 - 1.5, 0, 3, 50 / 3 - 1.5);
			rect(15 - 1.5, 50 / 3 * 2 + 1.5, 3, 50 / 3 - 1.5);
			rect(35 - 1.5, 50 / 3 * 2 + 1.5, 3, 50 / 3 - 1.5);
			rect(0, 50 / 3, 1.5, 50 / 3);
			rect(50 - 1.5, 50 / 3, 1.5, 50 / 3);
		}
	},
	stone_bg: {
	    w: 50,
		h: 50,
		d: function() {
			background(171, 171, 171);
			fill(99, 99, 99);
			rect(0, 0, 50, 1.5);
			rect(0, 50 / 3 - 1.5, 50, 3);
			rect(0, 50 / 3 * 2 - 1.5, 50, 3);
			rect(0, 50 - 1.5, 50, 1.5);
			rect(25 - 1.5, 0, 3, 50 / 3 - 1.5);
			rect(15 - 1.5, 50 / 3 * 2 + 1.5, 3, 50 / 3 - 1.5);
			rect(35 - 1.5, 50 / 3 * 2 + 1.5, 3, 50 / 3 - 1.5);
			rect(0, 50 / 3, 1.5, 50 / 3);
			rect(50 - 1.5, 50 / 3, 1.5, 50 / 3);
			fill(0, 0, 0, 90);
			rect(0, 0, 50, 50);
		}
	},
	grass: {
	    w: 50,
	    h: 50,
	    d: function() {
	        background(colors.ground);
	        fill(70, 95, 70);
			rect(0, 0, 50, 10);
			for (var i = 0;i < 50;i += 10) {
			    triangle(i, 10, i + 5, 17, i + 10, 10);
			}
	    },
	},
	air: {
		w: 50,
		h: 50,
		d: function() {
			background(255, 255, 255, 0);
		}
	},
	lava_bottom: {
	    w: 50,
	    h: 50,
	    d: function() {
	        background(colors.lava);
	    }
	},
	lava1: {
		w: 50,
		h: 50,
		d: function() {
			background(0, 0);
			fill(colors.lava);
			beginShape();
			vertex(0, 0);
			vertex(25, 2);
			vertex(50, 0);
			vertex(50, 50);
			vertex(0, 50);
			endShape();
		}
	},
	lava2: {
	    w: 50,
	    h: 50,
	    d: function() {
	        background(0, 0);
	        fill(colors.lava);
	        beginShape();
			vertex(0, 0);
			vertex(25, 4);
			vertex(50, 0);
			vertex(50, 50);
			vertex(0, 50);
			endShape();
	    }
	},
    lava3: {
	    w: 50,
	    h: 50,
	    d: function() {
	        background(0, 0);
	        fill(colors.lava);
	        beginShape();
			vertex(0, 0);
			vertex(25, 6);
			vertex(50, 0);
			vertex(50, 50);
			vertex(0, 50);
			endShape();
	    }
	},
	lava4: {
	    w: 50,
	    h: 50,
	    d: function() {
	        background(0, 0);
	        fill(colors.lava);
	        beginShape();
			vertex(0, 0);
			vertex(25, 8);
			vertex(50, 0);
			vertex(50, 50);
			vertex(0, 50);
			endShape();
	    }
	},
	lava5: {
	    w: 50,
	    h: 50,
	    d: function() {
	        background(0, 0);
	        fill(colors.lava);
	        beginShape();
			vertex(0, 0);
			vertex(25, 10);
			vertex(50, 0);
			vertex(50, 50);
			vertex(0, 50);
			endShape();
	    }
	},
	player: {
		w: 50,
		h: 50,
		d: function() {
			background(138, 138, 212);
		}
	},
	portal: {
	    w:180,
	    h:180,
	    d:function(){
	        fill(174, 86, 237);
	        strokeWeight(4);
	        stroke(207, 186, 48);
	        beginShape();
            for (var i = 0;i < 360 * 5;i ++) {
                vertex(sin(i + 360 / 5) * i / 20 + 90, cos(i + 360 / 5) * i / 20 + 90);
            }
            endShape();
	    }
	},
	portal2: {
	    w:180,
	    h:180,
	    d:function(){
	        fill(174, 86, 237);
	        strokeWeight(4);
	        stroke(207, 186, 48);
	        beginShape();
            for (var i = 0;i < 360 * 5;i ++) {
                vertex(sin(i + 360 / 5 * 2) * i / 20 + 90, cos(i + 360 / 5 * 2) * i / 20 + 90);
            }
            endShape();
	    }
	},
	portal3: {
	    w:180,
	    h:180,
	    d:function(){
	        fill(174, 86, 237);
	        strokeWeight(4);
	        stroke(207, 186, 48);
	        beginShape();
            for (var i = 0;i < 360 * 5;i ++) {
                vertex(sin(i + 360 / 5 * 3) * i / 20 + 90, cos(i + 360 / 5 * 3) * i / 20 + 90);
            }
            endShape();
	    }
	},
	portal4: {
	    w:180,
	    h:180,
	    d:function(){
	        fill(174, 86, 237);
	        strokeWeight(4);
	        stroke(207, 186, 48);
	        beginShape();
            for (var i = 0;i < 360 * 5;i ++) {
                vertex(sin(i + 360 / 5 * 4) * i / 20 + 90, cos(i + 360 / 5 * 4) * i / 20 + 90);
            }
            endShape();
	    }
	},
	portal5: {
	    w:180,
	    h:180,
	    d:function(){
	        fill(174, 86, 237);
	        strokeWeight(4);
	        stroke(207, 186, 48);
	        beginShape();
            for (var i = 0;i < 360 * 5;i ++) {
                vertex(sin(i) * i / 20 + 90, cos(i) * i / 20 + 90);
            }
            endShape();
	    }
	},
	trampoline: {
	    w: 50,
	    h: 50,
	    d: function() {
	        fill(255, 115, 239);
	        rect(0, 0, 50, 10);
	        fill(0, 0, 0);
	        quad(0, 10, 10, 10, 50, 40, 50, 50);
	        quad(50, 10, 40, 10, 0, 40, 0, 50);
	        rect(0, 40, 50, 10);
	    }
	},
	topSpike: {
	    w: 50,
	    h: 50,
	    d: function() {
	        pushMatrix();
	        translate(25, 25);
	        rotate(180);
	        fill(colors.spike1);
	        triangle(-20, -10, -25, 25, -5, 25);
	        fill(colors.spike2);
	        triangle(20, -10, 25, 25, 5, 25);
	        triangle(-25, 25, 25, 25, 0, -25);
	        fill(colors.spike1);
	        triangle(0, -25, 0, 25, 25, 25);
	        popMatrix();
	    }
	},
    bottomSpike: {
	    w: 50,
	    h: 50,
	    d: function() {
	        pushMatrix();
	        translate(25, 25);
	        rotate(0);
	        fill(colors.spike1);
	        triangle(-20, -10, -25, 25, -5, 25);
	        fill(colors.spike2);
	        triangle(20, -10, 25, 25, 5, 25);
	        triangle(-25, 25, 25, 25, 0, -25);
	        fill(colors.spike1);
	        triangle(0, -25, 0, 25, 25, 25);
	        popMatrix();
	    }
	},
	leftSpike: {
	    w: 50,
	    h: 50,
	    d: function() {
	        pushMatrix();
	        translate(25, 25);
	        rotate(90);
	        fill(colors.spike1);
	        triangle(-20, -10, -25, 25, -5, 25);
	        fill(colors.spike2);
	        triangle(20, -10, 25, 25, 5, 25);
	        triangle(-25, 25, 25, 25, 0, -25);
	        fill(colors.spike1);
	        triangle(0, -25, 0, 25, 25, 25);
	        popMatrix();
	    }
	},
	rightSpike: {
	    w: 50,
	    h: 50,
	    d: function() {
	        pushMatrix();
	        translate(25, 25);
	        rotate(270);
	        fill(colors.spike1);
	        triangle(-20, -10, -25, 25, -5, 25);
	        fill(colors.spike2);
	        triangle(20, -10, 25, 25, 5, 25);
	        triangle(-25, 25, 25, 25, 0, -25);
	        fill(colors.spike1);
	        triangle(0, -25, 0, 25, 25, 25);
	        popMatrix();
	    }
	},
	ice: {
	    w: 30,
	    h: 30,
	    d: function() {
            fill(104, 217, 252);
            rect(0, 0, 30, 30);
            fill(173, 244, 255, 200);
            quad(0, 7, 0, 10, 10, 0, 7, 0);
            quad(0, 17, 0, 20, 20, 0, 17, 0);
	    }
	},
	sign: {
	    w: 50,
	    h: 50,
	    d: function() {
	        fill(161, 145, 0);
	        rect(20, 0, 10, 50);
	        rect(0, 5, 50, 25);
	        fill(224, 224, 224);
	        rect(5, 10, 40, 15);
	        fill(0, 0, 0);
	        rect(7, 13, 36, 3);
	        rect(7, 18, 36, 3);
	    },
	},
	platform: {
	    w: 50,
	    h: 10,
	    d: function() {
	        background(110, 76, 16);
	    },
	},
    play_button: {
        w: 400,
        h: 400,
        d: function() {
            background(255, 255, 255);
            image(imgs.stone_bg, 0, 0, 400, 400);
            fill(255, 255, 255);
            ellipse(200, 200, 350, 350);
            fill(0);
            textSize(90);
            for (var i = -2;i < 2;i ++) {
                text("Hit\nTo\nPlay", 200 + i, 200);
            }
        },
    },
    player_face: {
        w: 150,
        h: 150,
        d: function() {
            fill(202, 162, 118);
            rect(30, 30, 90, 90);
            fill(0, 0, 0);
            ellipse(30 + 90/4, 30 + 90/4, 5 * 1.8, 5 * 1.8);
            ellipse(30 + 90/4*3, 30 + 90/4, 5 * 1.8, 5 * 1.8);
            fill(153, 112, 0);
            rect(30, 30, 90, 10);
        },
    },
    bg_img: {
        w: width,
        h: height,
        d: function() {
            var a2 = color(125, 153, 95);
            var b2 = color(83, 105, 60);
            for (var i = 300; i > 0; i-=1) {
                noFill();
                strokeWeight(2);
                stroke(lerpColor(a2, b2, i/300));
                arc(300, 400, i*2, i+50, 181, 360);
            }
            for (var i = 300; i > 0; i-=1) {
                pushMatrix();
                noFill();
                strokeWeight(2);
                stroke(lerpColor(b2, a2, i/150));
                translate(0-i, 0+i);
                bezier(350, 400, 277, 301, 159, 232, 0, 220);
                popMatrix();
            }
            for (var i = 300; i > 0; i-=1) {
                noFill();
                strokeWeight(2);
                stroke(lerpColor(a2, b2, i/300));
                arc(460, 600, i*2, i+150, 181, 360);
            }
            noStroke();
            fill(lerpColor(bgColor, color(0), 0.2));
            pushMatrix();
            translate(50, 100);
            ellipse(-30, 10, 50, 50);
            ellipse(30, 10, 50, 50);
            arc(0, 0, 50, 50, 180, 360);
            rect(-30, 0, 50, 30);
            popMatrix();
            pushMatrix();
            translate(271, 80);
            ellipse(-30, 10, 50, 50);
            ellipse(30, 10, 50, 50);
            arc(0, 0, 50, 50, 180, 360);
            rect(-30, 0, 50, 30);
            popMatrix();
            pushMatrix();
            translate(387, 153);
            ellipse(-30, 10, 50, 50);
            ellipse(30, 10, 50, 50);
            arc(0, 0, 50, 50, 180, 360);
            rect(-30, 0, 50, 30);
            popMatrix();
            pushMatrix();
            translate(567, 123);
            ellipse(-30, 10, 50, 50);
            ellipse(30, 10, 50, 50);
            arc(0, 0, 50, 50, 180, 360);
            rect(-30, 0, 50, 30);
            popMatrix();
        },
    },
    clickbait: {
        w: 400,
        h: 400,
        d: function() {
                var horizontalGradient = (
                function (p, x, y, w, h, s, c1, c2) {
                  var step = s && s > 0 ? s : 1;
                  p.pushMatrix();
                    p.translate(x, y);
                    p.scale(w, step);
                    p.strokeWeight(1);
                    for (var i = 0; i < h; i += step) {
                      p.stroke(p.lerpColor(c1, c2, i / h));
                      p.point(0, i / step);
                    }
                  p.popMatrix();
                });
                
                // -- offscreen Processing instance --
                var offscreen = createGraphics(width, height, PConstants.P2D);
                
                var gradientText = function (string, x, y, pf, c1, c2) {
                    offscreen.textFont(pf);
                    var w = ceil(pf.measureTextWidth(string));
                    var h = ceil(pf.ascent + pf.descent);
                    horizontalGradient(offscreen, 0, 0, w, h, 1, c1, c2);
                    var p_img = offscreen.get(0, 0, w, h);
                    if (string.indexOf('\n') >= 0) {
                      string.split('\n').forEach(function (el, i) {
                        gradientText(el, x, y + pf.leading * i, pf, c1, c2);
                      });
                    }
                    else {
                      offscreen.background(0, 0, 0);
                      offscreen.fill(255, 255, 255);
                      offscreen.textAlign(PConstants.LEFT);
                      offscreen.text(string, 0, ceil(pf.ascent));
                      p_img.mask(offscreen.get(0, 0, w, h));
                      image(p_img, x - floor(w / 2), y - h);
                    }
                };
                
                background(33, 33, 33, 60);
                
                gradientText("The Ultimate\n \n \n \n \n \n \nPlatformer", 200, 103, createFont("Trebuchet MS Italic", 32), color(242, 242, 12), color(250, 98, 37));
                
                textSize(90);
                pushMatrix();
                translate(100, 200);
                rotate(-60);
                text("🤯", 0, 0);
                popMatrix();
                
                pushMatrix();
                translate(350, 260);
                rotate(80);
                text("😲", 0, 0);
                popMatrix();
                
                noFill();
                stroke(255, 0, 0);
                strokeWeight(5);
                ellipse(250, 170, 90, 90);
                
                fill(255, 0, 0);
                textSize(30);
                text("Currently in demo phase!", 200, 300);
        }
    },
};
var Camera = (function(){
    var _Camera = {
        x:0,
        y:0,
        scale:1,
    };
    
    _Camera.startLink = function(){
        pushMatrix();
    };
    
    _Camera.endLink = function(){
        popMatrix();
    };
    
    _Camera.followX = function(x, world){
		//lerp the object to the center of the screen
		this.x = lerp(this.x, width / 2 - (x + world.blockSize / 2) * this.scale, 0.1);
        
		//transformations
		translate(~~this.x, 0);
		
		translate(width/2, 0);
		scale(this.scale, 1);
		translate(-width/2, 0);
    };
    
    _Camera.followY = function(y, world) {
		this.y = lerp(this.y, height / 2 - (y + world.blockSize / 2) * this.scale, 0.1);
        
		//transformations
		translate(0, ~~this.y);
		
		translate(0, height/2);
		scale(1, this.scale);
		translate(0, -height/2);
    };
    
    _Camera.shake = function(){
        this.x += random(-5, 5);
        this.y += random(-5, 5);
    };
    
    _Camera.zoomTo = function(scl){
        this.scale = lerp(this.scale, scl, 0.1);
    };
    
    
    return _Camera;
})();
//} Display stuff

//{
var PhysicsBody = (function() {
	var _PhysicsBody = function(config) {

		//Initial x and y positions
		this.x = config.x;
		this.y = config.y;

		//width and height
		this.w = config.w;
		this.h = config.h;

		//x and y velocity. Default value of 0 unless otherwise specified.
		this.xv = config.xv || 0;
		this.yv = config.yv || 0;

		//Maximum velocity in pixels/frame. Default of 5.
		this.maxVelocity = config.maxVel || 5;

		//Acceleration in pixels/frame/frame
		this.acc = config.acc || 0.2;

		//Does gravity act on this object?
		this.underGravity = config.underGravity || true;

		//Can the player jump?
		this.canJump = false;
		this.canTrampoline = false;
        this.mustJump = config.mustJump || false;

        this.coyote = 1;

		//A string that matches one of the keys in the imgs object.
		this.imagePath = config.imagePath;

		//Variables for animated images
		this.imageIndex = floor(random(0, typeof this.imagePath === "object"? this.imagePath.length:1));
		this.animateDelay = config.animateDelay || 10;

        //Can another object pass through it?
		this.solid = config.solid;

        //A function that occurs when two objects collide
		this.onCollide = config.onCollide;
		
		//Higher numbers mean that the collision occurs first
		this.collPriority = config.collPriority;
	};

	_PhysicsBody.prototype.display = function(){
    
        switch(typeof this.imagePath){
            
            //static image
            case "string":
                image(imgs[this.imagePath], ~~this.x, ~~this.y, this.w, this.h);

            break;
            
            //animated image
            case "object":
                
                //Increment periodically to the next image
                if(frameCount % this.animateDelay === 0){
                    this.imageIndex ++;
                }
                //Show the current image
                image(imgs[this.imagePath[this.imageIndex % this.imagePath.length]], ~~this.x, ~~this.y, this.w, this.h);
            break;
        }
    };

	_PhysicsBody.prototype.checkColl = function(that) {
		return (this.x + this.w > that.x && this.y + this.h > that.y && this.x < that.x + that.w && this.y < that.y + that.h);
	};

	_PhysicsBody.prototype.collideX = function(that) {
		if (this.checkColl(that)) {

			that.onCollide(this, that);

			if (this.xv < 0 && that.solid) {
			    this.xv = 0;
				this.x = that.x + that.w;
				
			} else if (this.xv > 0 && that.solid) {
			    this.xv = 0;
				this.x = that.x - this.w;
				
			}
		}
	};

	_PhysicsBody.prototype.collideY = function(that) {
		if (this.checkColl(that)) {

			that.onCollide(this, that);

			if (this.yv < 0 && that.solid) {
				this.y = that.y + that.h;
				this.yv = -this.yv * 0.5;
			} else if (this.yv > 0 && that.solid) {
				this.y = that.y - this.h;
				this.canJump = true;
				this.yv = 0;
				this.coyote = 1;
			}
		}
	};

	_PhysicsBody.prototype.updateX = function() {

		//Apply Friction
		if (this.xv !== 0) {

			//Slow down the velocity
			this.xv -= Math.sign(this.xv) * this.acc;
			if (abs(this.xv) < 0.0001) {
				this.xv = 0;
			}
		}

		//Constrain the velocity so we don't infinitely accelerate
		this.xv = constrain(this.xv, -this.maxVelocity, this.maxVelocity);

		//Increment position based on velocity
		this.x += this.xv;
	};

	_PhysicsBody.prototype.updateY = function() {
		//Add a gravitational force
		if (this.underGravity) {
			this.yv += this.acc * 2;
			if (this.yv > 0) {
			    this.canTrampoline = true;
			    this.canJump = false;
			    this.coyote -= 0.1;
			}
		}

		//Increment position based on velocity
		this.y += this.yv;
		
	};

	return _PhysicsBody;
})();
var Player = (function() {
	var _Player = function(config) {
		PhysicsBody.call(this, config);
	};
	_Player.prototype = Object.create(PhysicsBody.prototype);

    _Player.prototype.display = function() {
        noStroke();
        fill(202, 162, 118);
        quad(this.x + this.xv * 3, this.y, this.x, this.y + this.h, this.x + this.w, this.y + this.h, this.x + this.w + this.xv * 3, this.y);
        fill(0, 0, 0);
        ellipse(this.x + this.w / 4 + this.xv * 3, this.y + this.h/4 + constrain(this.yv, -5, 25), 5, 5);
        ellipse(this.x + this.w/4*3 + this.xv * 3, this.y + this.h/4 + constrain(this.yv, -5, 25), 5, 5);
        fill(153, 112, 0);
        quad(this.x + this.xv * 3, this.y, this.x + this.xv * 2, this.y + this.h / 9, this.x + this.w + this.xv * 2, this.y + this.h / 9, this.x + this.w + this.xv * 3, this.y);
        if (this.mustJump) {
            fill(0, 30, 120);
            rect(this.x + this.w / 5 + this.xv * 3, this.y + this.h / 5 * 3, this.w / 5 * 3, this.h / 5);
            rect(this.x + this.w / 2 - this.w / 10 + this.xv * 3, this.y + this.h / 5 * 3, this.w / 5, this.h / 5 * 3);
            fill(66, 66, 66);
            triangle(this.x + this.w / 2 - this.w / 10 + this.xv * 3, this.y + this.h / 5 * 6, this.x + this.w / 2 + this.xv * 3, this.y + this.h / 5 * 7, this.x + this.w / 2 + this.w / 10 + this.xv * 3, this.y + this.h / 5 * 6);
        }
    };

	_Player.prototype.handleKeys = function() {

		if (keys[LEFT] || keys.a) {
			this.xv -= this.acc * 3;
		}
		if (keys[RIGHT] || keys.d) {
			this.xv += this.acc * 3;

		}
		if ((keys[UP] || keys.w || this.mustJump) && (this.canJump || this.coyote > 0)) {
			this.yv = -this.maxVelocity * 2;
			this.canJump = false;
			this.coyote = 0;
		}
		
	};
	return new _Player({
		x: 100,
		y: 100,
		w: 50,
		h: 50,
		mustJump: false,
		imagePath: "player",
	});

})();
//} Block base and special blocks

//{
var World = (function() {

	var _World = {
		currentLevel: 0,
        messages: [
            "Oh look a sign", "Hey! Welcome to the game!", "This is still in the demo phase, so the game's pretty short.",  "Oh look, now I'm on a pogo stick.", "We got to the end of the demo!",],
        effects: [
            function() {},
            function(p, w) {w.blockTypes.P.imagePath = "air";},
            function() {},
            function(p) {p.mustJump = true;},
            function(p) {p.mustJump = false;},
            function(p) {},
        ],
        show_message: false,
		blockSize: 50,
			bitmaps: [
            [
                "-------------------",
                "_GGGGGGGGGGGGGGGG--",
				"_s#sssss#sssss###--",
				"_s#s#####s###s#A-T-",
				"_##s##ss#s###s#A###",
				"_##s###s#s###s#A#--",
				"_##sssss#sssss#A#--",
				"_##############A#--",
				"-AAAAAAAAAAAAA#b#--",
				"--AAAAAAAAAAAA#A#--",
				"t-AAAAAAAAAPAAAA#--",
				"sssssGGGGGGGGGGG#ss",
				"###############-#ss",
				"###############S#ss",
            ], // Menu level
            [
                "##ssss#ssssssss",
				"#AAAAAAAAAAAAss",
				"sAAAA-------AAs",
				"sAA----------As",
				"sA-----------As",
				"#A------------s",
				"s------------@s",
				"s--------AAAAss",
				"s-P---T-sssssss",
				"sGGGssGG#######",
            ],
			[
				"G----------GGGG",
				"#----------VVV#",
				"s-------------#",
				"s-------------#",
				"s-------------#",
				"s-------------#",
				"s-------------s",
				"s------------s#",
				"s-P----------@s",
				"ssGG----------s",
				"s#------T-----s",
				"sLlllllGGGllGts",
				"sLLLLLLLLLLLLLs",
				"s##############",
			],
			[
				"GGGGGGGGGGGG----",
				"#VVVVVVVVVV#A---",
				"#----------#AAA-",
				"#----------#GGGG",
				"#--------------#",
				"#--------------#",
				"#--------ssGG--#",
				"#---ss----##---#",
				"#----s-----#--@#",
				"#-------_--V--#-",
				"#-------------#-",
				"#-----_------t#-",
				"#----------^G##-",
				"#<sss--_---G#---",
				"#-P-T----t-#----",
				"#GGGGGGGGGG#----",
			],
			[
			"sssssss",
			"s-----s",
			"s-----s",
			"s----Ts",
			"s---__s",
			'sP----s',
			's---tts',
			'sssssss',
			],
			
		],
        
		level: [],
	};

	_World.blockTypes = {
		"#": {
			imagePath: ["ground3","ground", "ground3", "ground2", "ground3", "ground3"],
			solid: true,
			onCollide: function(p) {
			    p.canTrampoline = true; 
			},
			collPriority: 1,
			animateDelay: Infinity,
		},
		"s": {
		    imagePath: "stone",
		    solid: true,
		    onCollide: function(p) {
		        p.canTrampoline = true;
		    },
		    collPriority: 1,
		},
		"G": {
		    imagePath: "grass",
		    solid: true,
		    onCollide: function(p) {
		        p.canTrampoline = true;
		    },
		    collPriority: 1,
		},
		"i": {
		    imagePath: "ice",
		    solid: true,
		    onCollide: function(p) {
		        p.xv += Math.sign(p.xv) * p.acc * 0.75;
		    },
		    collPriority: 0,
		},
		"t": {
		    imagePath: "trampoline",
		    solid: false,
		    onCollide: function(p, self) {
	            if (p.y + p.h < self.y + 10 + p.yv && p.canTrampoline){
                    p.canJump = false;
                    p.yv = -10;
                    if (keys[UP] || keys.w || p.mustJump) {
                        p.yv = -14;
                    }
                }
                else if (p.y > self.y + self.h - 10) {
                    p.y = self.y + self.h;
                    p.yv = 0;
	            }
		    },
		    collPriority: 1,
		},
		"-": {
			imagePath: "air",
			solid: false,
			onCollide: function() {},
			collPriority:1,
		},
		"A": {
		    imagePath: "stone_bg",
		    solid: false,
		    onCollide: function() {},
		    collPriority: 1,
		},
		"l": {
			imagePath: ["lava1", "lava2", "lava3", "lava4", "lava5", "lava4", "lava3", "lava2"],
			solid: false,
			animateDelay: 5,
			onCollide: function() {
				_World.generateLevel();
			},
			collPriority:0,
		},
		"L": {
		    imagePath: "lava_bottom",
		    solid: false,
		    onCollide: function() {
		        _World.generateLevel();
		    },
		    collPriority:0,
		},
		"^": {
			imagePath: ["bottomSpike"],
			solid: false,
			onCollide: function() {
				_World.generateLevel();
			},
			collPriority:0,
		},
		">": {
			imagePath: ["leftSpike"],
			solid: false,
			onCollide: function() {
				_World.generateLevel();
			},
			collPriority:0,
		},
		"<": {
			imagePath: ["rightSpike"],
			solid: false,
			onCollide: function() {
				_World.generateLevel();
			},
			collPriority:0,
		},
		"V": {
			imagePath: ["topSpike"],
			solid: false,
			onCollide: function() {
				_World.generateLevel();
			},
			collPriority:0,
		},
		"T": {
		    imagePath: "sign",
		    solid: false,
		    onCollide: function(p, self) {
		        _World.showMessage = true;
		    },
		},
		"P": {
			imagePath: "stone_bg",
			solid: false,
			onCollide: function() {},
			onSpawn:function(x, y){
			    Player.x = x;
			    Player.y = y;
			    Player.xv = 0;
			    Player.yv = 0;
			    Player.canJump = true;
			},
			collPriority:1,
		},
		"@": {
			imagePath: ["portal", "portal2", "portal3", "portal4", "portal5"],
			solid: false,
			onCollide: function() {
				_World.currentLevel ++;
				_World.generateLevel();
			},
			collPriority:1,
			animateDelay:4,
		},
		"_": {
		    imagePath: "platform",
		    solid: false,
		    h: 10,
		    onCollide: function(p, self) {
		        if (p.y + p.h < self.y + p.yv * 1.2) {
		            self.solid = true;
		        }
		        else {
		            self.solid = false;
		        }
		    },
		    collPriority: 1,
		},
		"b": {
		    imagePath: "play_button",
		    solid: false,
		    onCollide: function(p, self) {
		        /*_World.currentLevel ++;
		        _World.generateLevel();
		        */
		        self.onCollide = function() {
		        };
		        self.imagePath = "stone_bg";
		        shakeTime = 0.8;
		        _World.level[(this.y + 150) / 50][this.x / 50].solid = false;
		        _World.level[(this.y + 150) / 50][this.x / 50].imagePath = "air";
		    },
		    collPriority: 1,
		},
		"S": {
			imagePath: "air",
			solid: false,
			onCollide: function() {
				_World.currentLevel = startLevel;
				_World.generateLevel();
				scene = "play";
			},
			collPriority:1,
		},
	};

	_World.generateLevel = function() {

		_World.level = [];
        
        if (typeof _World.effects[_World.currentLevel] === "function") {
		    _World.effects[_World.currentLevel](Player, _World);
		}
        
		for (var i = 0; i < _World.bitmaps[_World.currentLevel].length; i++) {

			var columnArray = [];
			
			for (var j = 0; j < _World.bitmaps[_World.currentLevel][i].length; j++) {

				var currentType = _World.blockTypes[_World.bitmaps[_World.currentLevel][i][j]];


                if (currentType.onSpawn) {
					currentType.onSpawn(j * _World.blockSize, i * _World.blockSize);
				}
				
				columnArray.push(new PhysicsBody({
					x: j * _World.blockSize,
					y: i * _World.blockSize,
					w: currentType.w || _World.blockSize,
					h: currentType.h || _World.blockSize ,
					solid: currentType.solid,
					imagePath: currentType.imagePath,
					animateDelay: currentType.animateDelay,
					underGravity: false || currentType.underGravity,
					onCollide: currentType.onCollide,
					collPriority:currentType.collPriority,
				}));

			}

			_World.level.push(columnArray);
		}
		shakeTime = 0.7;
	};

	_World.cullArray = function(array, x, y, w, h) {

		//Find the top left x and y index of the array subset
		var startX = max(~~(x / _World.blockSize), 0);
		var startY = max(~~(y / _World.blockSize), 0);

		//Convert the width/height in pixels into indices in width
		var indexWidth = ceil((w / this.blockSize));
		var indexHeight = ceil((h / this.blockSize));

		//bottom right corner index values
		var endX = min(startX + indexWidth, array[0].length);
		var endY = min(startY + indexHeight, array.length);

		//Create a new array
		var newArray = [];

		//Start looping
		for (var i = startY; i < endY; i++) {

			//Create a temporary row array
			var column = [];

			//fill the row array with the blocks from the old array
			for (var j = startX; j < endX; j++) {
				column.push(array[i][j]);
			}

			//add the row to the new array
			newArray.push(column);
		}

		return (newArray);

	};

	_World.display = function() {
	    
	    var displayBox = _World.cullArray(this.level, -Camera.x - _World.blockSize, -Camera.y - _World.blockSize, width + _World.blockSize * 2, height + _World.blockSize * 2);
	    
		for (var i = 0; i < displayBox.length; i++) {
			for (var j = 0; j < displayBox[i].length; j++) {
				displayBox[i][j].display();
			}
		}
	};
	
	_World.sortCollPriority = function(a,b){
	    return(b.collPriority - a.collPriority);	
	};

	return _World;
})();
//} Levels generation/display and block types

//{
var Scenes = (function() {

	var curLoad = 0;
	
	// KWC @mkaelin368
	Object.constructor.prototype.new = (function() {
		var obj = Object.create(this.prototype);
		this.apply(obj, arguments);
		return obj;
	});

	return ({
		load: function() {
			//Modified from @OOPS Studios
			var currentlyLoading = 0;
			if (curLoad < Object.keys(imgs).length) {

				//Reset Defaults
				background(255, 0);
				noStroke();
				textAlign(CENTER, CENTER);

				//Cache the image object
				var img = imgs[Object.keys(imgs)[curLoad]];

                currentlyLoading = (Object.keys(imgs)[curLoad]);
				//Draw the image
				img.d();

				//Take a snapshot and replace the image object with the actual image
				imgs[Object.keys(imgs)[curLoad]] = get(0, 0, img.w, img.h);

				//Increment to next image
				curLoad++;
			    
                
				//Switch to the game when done loading
				if (curLoad === Object.keys(imgs).length) {
					scene = 'menu';
					textAlign(LEFT, CENTER);
					World.generateLevel();
				}
			}

			//Add your custom loading screen here if you want
			background(0);
			
			var prc = (curLoad / Object.keys(imgs).length * 100).toFixed();
            noStroke();
            fill(156, 156, 156);
            rect(200, 300, 200, 30, 20);
            fill(lerpColor(color(140, 10, 10), color(0, 199, 33), prc/100));
            rect(300 - prc, 300, prc * 2, 30, 20);
            fill(255);
            textSize(20);
            text(prc + "%", 300, 315);
			
		},
		menu: function() {
		    background(255, 255, 255);
            Camera.startLink();
            
            if (shakeTime > 0) {
			    Camera.shake();
			}
            
            Camera.followX(Player.x, World);
			Player.handleKeys();

			var collBox = World.cullArray(World.level, Player.x - Player.w, Player.y - Player.h, Player.w * 4, Player.h * 4);

			Player.updateX();
			//Loop through the culled array and run collisions with those blocks
            for (var i = 0; i < collBox.length; i++) {
    
                //Sort the blocks
                collBox[i].sort(World.sortCollPriority);
            
                for (var j = 0; j < collBox[i].length; j++) {
                    Player.collideX(collBox[i][j]);
                }
            }

			Player.updateY();
			for (var i = 0; i < collBox.length; i++) {
				for (var j = 0; j < collBox[i].length; j++) {
					Player.collideY(collBox[i][j]);
				}
			}

			
			
			World.display();
			Player.display();
			
			Camera.endLink();
			
			shakeTime = max(shakeTime - 1/60, 0);
			
			if (World.showMessage) {
	            fill(212, 212, 212);
	            stroke(0, 0, 0);
	            strokeWeight(3);
	            rect(10, 10, width - 20, 150, 10);
	            textSize(20);
	            fill(0, 0, 0);
	            text(World.messages[World.currentLevel], 170, 0, 400, 160);
	            image(imgs.player_face, 10, 10);
	            World.showMessage = false;
			}
			
			if (Player.y > (World.bitmaps[World.currentLevel].length + 1) * World.blockSize) {
			    World.generateLevel();
			}
			
		},
		play: function() {
		    
		    Camera.startLink();
		    
		    background(bgColor);
			image(imgs.bg_img, 0, 0);
		    
		    if (shakeTime > 0) {
			    Camera.shake();
			}
		    
		    Camera.followX(Player.x, World);
		    Camera.followY(Player.y, World);
			

			Player.handleKeys();

			var collBox = World.cullArray(World.level, Player.x - Player.w, Player.y - Player.h, Player.w * 4, Player.h * 4);

			Player.updateX();
			//Loop through the culled array and run collisions with those blocks
            for (var i = 0; i < collBox.length; i++) {
    
                //Sort the blocks
                collBox[i].sort(World.sortCollPriority);
            
                for (var j = 0; j < collBox[i].length; j++) {
                    Player.collideX(collBox[i][j]);
                }
            }

			Player.updateY();
			for (var i = 0; i < collBox.length; i++) {
				for (var j = 0; j < collBox[i].length; j++) {
					Player.collideY(collBox[i][j]);
				}
			}

			
			
			World.display();
			Player.display();
			Camera.endLink();
			
			
			
			shakeTime = max(shakeTime - 1/60, 0);
			
			if (World.showMessage) {
	            fill(212, 212, 212);
	            stroke(0, 0, 0);
	            strokeWeight(3);
	            rect(10, 10, width - 20, 150, 10);
	            textSize(20);
	            fill(0, 0, 0);
	            text(World.messages[World.currentLevel], 170, 0, 400, 160);
	            image(imgs.player_face, 10, 10);
	            World.showMessage = false;
			}
			
			if (keys.r || keys.R || Player.y > (World.bitmaps[World.currentLevel].length + 5) * World.blockSize) {
			    World.generateLevel();
			}
			
			if (keys[CONTROL]) {
			    freezeFrame = get();
			    scene = "freeze";
			}
			
		},
		freeze: function() {
		    image(freezeFrame, 0, 0);
		    image(imgs.clickbait, 0, 0, width, height);
		    noLoop();
		},
	});

})();
//} Loading and actual gameplay

//{
draw = function() {
	Scenes[scene]();

	click = false;
};
keyPressed = function() {
	keys[key.toString()] = true;
	keys[keyCode] = true;
};
keyReleased = function() {
	delete keys[key.toString()];
	delete keys[keyCode];
};
mouseClicked = function() {
	click = true;
};
//} Other functionialities


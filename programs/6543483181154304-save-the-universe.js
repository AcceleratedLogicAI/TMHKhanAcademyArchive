/**
 * 
 * Save the Universe
 * 
 * All code by Mushy Avocado
 * Playtesters: Roland Miller, Samwise, and mastermind.
 * 
 * Changelog
 * 
 * 11/8/2020: Released
 * 11/8/2020: Fixed issue with WASD
 * 11/8/2020: Decreased difficulty considerably
 * 11/9/2020: Fixed some more issues with the level difficulty
 * 
2023 update {
 * Completely redrew the player art. The old one looked like a potato with glasses and hair. I mean, it was just a head but it was walking around.
 * Fixed a bug where there are only 11 pink coins but the ending said there were 12.
 * Fixed a bug with the ending minigame where you could only use arrow keys.
 * Fixed a bug where you had to be standing right on top of the lab to open the door.
 * Made it so the minigame beaker sprite changes to reflect the next color required
 }
 
2024 update {
 * Spikes now only damage you on the top.
 * Revamped health bar
 * Health no longer has a limit of 3
 * Made some levels easier
 }
 * 
**/




var Sound = (function() {
    var sounds = {};
    return {
        load: function() {},
        play: function() {},
    };
})();

Sound.load("jump");
Sound.load("pickup");

// By Mushy Avocado
// Example page: https://khanacademy.org/cs/i/5668785800134656
// Expanded code here: https://gist.github.com/Mushy-Avocado/03b724771ea22b518f515af1dd88161f
var MobileInput = (function(win) {
    var v1 = false;
    win.addEventListener("touchstart", function(e) {
        v6 = e.touches;
        v1 = true;
    });
    win.addEventListener("touchmove", function(e) {
        v6 = e.touches;
    });
    win.addEventListener("touchend", function(e) {
        v6 = e.touches;
    });
    win.addEventListener("touchend", function(e) {
        v6 = e.touches;
    });

    function getNearestTouch(x, y) {
        var v2 = 10000;
        var v3 = null;
        for (var i = 0; i < v6.length; i++) {
            var d = dist(x, y, v6[i].clientX, v6[i].clientY);
            if (d < v2) {
                v2 = d;
                v3 = v6[i];
            }
        }
        return v3;
    }

    function getNearestTouchDistance(x, y) {
        var v2 = 10000;
        for (var i = 0; i < v6.length; i++) {
            var d = dist(x, y, v6[i].clientX, v6[i].clientY);
            if (d < v2) {
                v2 = d;
            }
        }
        return v2;
    }
    var v6 = [];
    var v7 = null;
    var v8 = 0.7;
    var v9 = color(255, 100);
    var v10 = color(255, 50);
    var v11 = [];

    function Joystick(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.dragX = x;
        this.dragY = y;
        this.angle = 0;
        this.magnitude = 0;
        this.isSelected = false;
        this.hidden = false;
    }
    Joystick.prototype.hide = function() {
        this.hidden = true;
    };
    Joystick.prototype.show = function() {
        this.hidden = false;
    };
    Joystick.prototype.update = function() {
        if (v7 === null && v6.length > 0 && getNearestTouchDistance(this.x, this.y) < this.size / 2) {
            v7 = this;
            this.isSelected = true;
        }
        if (v6.length === 0) {
            this.dragX = this.x;
            this.dragY = this.y;
            this.right = false;
            this.down = false;
            this.left = false;
            this.up = false;
            this.isSelected = false;
            this.magnitude = 0;
            v7 = null;
        }
        if (v7 === this) {
            var v3 = getNearestTouch(this.x, this.y);
            var v2 = dist(v3.clientX, v3.clientY, this.x, this.y);
            if (v2 > this.size) {
                v2 = this.size;
            }
            var v12 = atan2(v3.clientY - this.y, v3.clientX - this.x);
            this.dragX = this.x + cos(v12) * v2 / 2;
            this.dragY = this.y + sin(v12) * v2 / 2;
            if (v2 > this.size * v8) {
                this.angle = v12;
                this.magnitude = v2 / this.size;
                this.right = v12 > -45 && v12 <= 45;
                this.down = v12 > 45 && v12 <= 135;
                this.left = v12 > 135 || v12 < -135;
                this.up = v12 > -135 && v12 < -45;
            } else {
                this.right = false;
                this.down = false;
                this.left = false;
                this.up = false;
                this.magnitude = 0;
            }
        }
    };
    Joystick.prototype.render = function() {
        if (this.hidden) {
            return;
        }
        fill(v9);
        noStroke();
        ellipse(this.dragX, this.dragY, this.size / 2, this.size / 2);
        stroke(v10);
        noFill();
        strokeWeight(5);
        ellipse(this.x, this.y, this.size, this.size);
    };

    function Button(x, y, size, callbacks) {
        if (!callbacks) {
            callbacks = {};
        }
        this.x = x;
        this.y = y;
        this.size = size;
        this.isPressed = false;
        this.onPress = callbacks.onPress || function() {};
        this.onRelease = callbacks.onRelease || function() {};
        this.hidden = false;
    }
    Button.prototype.hide = function() {
        this.hidden = true;
    };
    Button.prototype.show = function() {
        this.hidden = false;
    };
    Button.prototype.render = function() {
        if (this.hidden) {
            return;
        }
        stroke(v10);
        noFill();
        strokeWeight(5);
        ellipse(this.x, this.y, this.size, this.size);
        noStroke();
        fill(this.isPressed ? v10 : v9);
        ellipse(this.x, this.y, this.size - 20, this.size - 20);
    };
    Button.prototype.update = function() {
        var v13 = getNearestTouchDistance(this.x, this.y) < this.size / 2;
        if (v13 && !this.isPressed) {
            this.isPressed = true;
            this.onPress();
        } else if (!v13 && this.isPressed) {
            this.isPressed = false;
            this.onRelease();
        }
    };
    return {
        mobile: function() {
            return v1;
        },
        configure: function(config) {
            v8 = config.deadzone || v8;
            v9 = config.themeColor || v9;
            v10 = config.accentColor || v10;
        },
        overlay: function() {
            if (!v1) {
                return;
            }
            v11.forEach(function(element) {
                element.update();
                element.render();
            });
        },
        addJoystick: function(x, y, size) {
            var v14 = new Joystick(x, y, size);
            v11.push(v14);
            return v14;
        },
        addButton: function(x, y, size, callbacks) {
            var v15 = new Button(x, y, size, callbacks);
            v11.push(v15);
            return v15;
        }
    };
}).call(this, (function(w) {
    return this[w];
})("window"));

MobileInput.configure({
    deadzone: 0.4,
});
var mobileArrows = MobileInput.addJoystick(75, height - 75, 80);
var mobileJump = MobileInput.addButton(width - 75, height - 75, 80);

var scene;
var Logo = (function() {

    //font
    var logoFont = createFont("Arial Black");

    //color palette
    var colors = {

        green: color(0, 194, 23),
        darkGreen: color(0, 94, 23),
        white: color(255),
        black: color(0),
        brown: color(92, 52, 52),
        yellow: color(255, 255, 97),

    };

    var drawBackground = function() {

        fill(20);
        noStroke();

        for (var i = 0; i < 14; i++) {

            for (var j = 0; j < 14; j++) {

                var x = j * 30 - 10;
                var y = i * 30 - 10;

                fill(map(y, 0, 400, 0, 50));

                quad(x - 10, y, x, y - 10, x + 10, y, x, y + 10);

            }

        }

    };

    var rects = "a dumb array name";
    rects = [];
    var Rect = function(x, y, fillCol, velX, velY) {

        this.x = x;
        this.y = y;

        this.fill = fillCol;

        this.velX = velX;
        this.velY = velY;

        this.size = random(2, 5);

        this.draw = function() {

            this.x += this.velX;
            this.y += this.velY;

            this.size *= 0.95;

            this.velX *= 0.98;
            this.velY *= 0.98;

            fill(this.fill);
            noStroke();

            rect(this.x, this.y, this.size, this.size, 1);

        };

    };

    //logo vars
    var logoVars;
    var logoVars = {
        avo1: {
            x: -50,
            y: 200,
            velX: 0,
            velY: 0,
            accX: 0.15,
            accY: 0.1,
            topSpeed: 5,
            impact: false,
            update: function(that) {

                if (that.y > 160) {
                    this.velX += this.accX;
                    this.velY += this.accY;
                }

                if (this.accX === 0) {
                    this.velX *= 0.9;
                }

                if (this.accY === 0) {
                    this.velY *= 0.9;
                }

                this.velX = constrain(this.velX, -this.topSpeed, this.topSpeed);
                this.velY = constrain(this.velY, -this.topSpeed, this.topSpeed);

                this.x += this.velX;
                this.y += this.velY;

                if (this.y > 200) {
                    this.y = 200;
                }

                if (this.x > 75) {

                    if (!this.impact) {
                        that.velX = 2.8;
                        that.accX = -0.1;
                        this.velX = -4;
                        this.velY = -1;
                        this.impact = true;

                        for (var i = 0; i < 10; i++) {
                            rects.push(new Rect(this.x + 30, this.y + random(-5, 5), colors.darkGreen, random(-5, -1), random(-5, 5)));
                        }
                    }

                    this.x = 75;
                }

            },
        },
        name: {
            x: 125,
            y: -30,
            velX: 0,
            velY: 0,
            accX: 0,
            accY: 0.1,
            topSpeed: 8,
            hit: false,
            update: function() {

                this.velX += this.accX;
                this.velY += this.accY;

                if (this.accX === 0) {
                    this.velX *= 0.9;
                }

                if (this.accY === 0) {
                    this.velY *= 0.9;
                }

                this.velX = constrain(this.velX, -this.topSpeed, this.topSpeed);
                this.velY = constrain(this.velY, -this.topSpeed, this.topSpeed);

                this.x += this.velX;
                this.y += this.velY;

                if (this.x < 125) {
                    this.x = 125;
                }

                if (this.y > 195 && !this.hit) {
                    this.velY *= -0.3;
                    this.y = 195;
                }

            },
        },
        presents: {
            x: 125,
            y: -30,
            velX: 0,
            velY: 0,
            accX: 0,
            accY: 0.15,
            topSpeed: 8,
            update: function(that) {

                if (frameCount > 200) {
                    this.velX += this.accX;
                    this.velY += this.accY;
                }

                if (this.accX === 0) {
                    this.velX *= 0.9;
                }

                if (this.accY === 0) {
                    this.velY *= 0.9;
                }

                this.velX = constrain(this.velX, -this.topSpeed, this.topSpeed);
                this.velY = constrain(this.velY, -this.topSpeed, this.topSpeed);

                this.x += this.velX;
                this.y += this.velY;

                if (this.y > 175 && !that.hit) {
                    that.hit = true;
                    this.velY *= -0.6;

                    for (var i = 0; i < 30; i++) {
                        rects.push(new Rect(this.x + random(0, textWidth("Presents...")), this.y + 10 + random(-5, 5), colors.darkGreen, random(-1, -1), random(-1, 4)));
                    }

                }

                if (this.y > 195) {
                    this.y = 195;
                }

            },
        },
        fade: 0,
    };

    //avocado
    var drawAvocado = function(x, y, sized) {

        pushMatrix();

        translate(x, y);
        scale(sized);

        //outer layer
        noStroke();
        fill(colors.darkGreen);
        arc(0, -4, 40, 35, 0, 180);

        fill(255, 20);
        arc(0, -4, 40, 25, 0, 180);
        arc(0, -4, 40, 30, 0, 180);

        //inner layer
        fill(colors.green);
        ellipse(0, -5, 40, 20);

        fill(97, 102, 63, 100);
        ellipse(0, -5, 30, 15);

        //the pit
        fill(colors.brown);
        arc(0, -5, 20, 15, -180, 0);
        arc(0, -6, 20, 10, 0, 180);

        fill(255, 20);
        arc(0, -5, 20, 7, -180, 0);
        arc(0, -4.9566, 20, 10, 0, 180);
        arc(0, -4.9566, 20, 8, 0, 180);

        popMatrix();

    };

    //text
    var drawLogoText = function(txt, sized, x, y) {

        //border
        for (var i = 0; i < 20; i++) {

            var posX = x + cos(i * 20) * (sized / 30);
            var posY = y + sin(i * 20) * (sized / 30);

            fill(colors.darkGreen);
            text(txt, posX, posY);

        }

        //center
        textFont(logoFont, sized);
        fill(lerpColor(colors.green, colors.brown, 0.1));
        text(txt, x, y);


    };

    //run logo
    var runLogo = function() {

        var l = logoVars;

        //background
        background(0);
        drawBackground();

        for (var i = rects.length - 1; i >= 0; i--) {

            var r = rects[i];

            r.draw();

            if (r.size < 0.5) {
                rects.splice(i, 1);
                continue;
            }

        }

        //avocado
        drawAvocado(l.avo1.x, l.avo1.y, 2);

        l.avo1.update(l.name);
        l.name.update();
        l.presents.update(l.name);

        textAlign(LEFT, CENTER);
        drawLogoText("Mushy Avocado", 30, l.name.x, l.name.y);
        drawLogoText("Presents...", 30, l.presents.x, l.presents.y);

        if (frameCount > 400) {
            l.fade += 3;
        }

        if (l.fade > 300) {
            scene = "loading";
        }

        fill(30, l.fade);
        noStroke();

        rect(0, 0, width, height);

    };

    return runLogo;

})();

imageMode(CENTER);

var scene = "loading";
var loadingDest = "intro";
var mouseWasClicked = false;

var level = 0;

//these are all the characters in the pixel font
var alphabet = "abcdefghijklmnopqrstuvwxyz!,?:/\" 0123456789%.'-<>".split("");

//arrays
var keys = [];
var blocks = [];
var enemies = [];
var clouds = [];
var rects = [];
var asteroids = [];

var secret = false;
var secrets = 0;

var continueTimer = 0;
var startTimer = 200;

var backgroundColor = color(66, 183, 255);

//shaking
var shakeTime = 0,
    shakeMag = 0;

var blockSize = 40;
var playerSize = 40 * 0.9;
var playerSub = -5; //this is because the hair makes the character not square, hey that rhymes!

var gravity = 0.33; //gravity
var terminalVel = 12; //terminal velocity

//pre-define
var player, blockInfo, images, backgroundImg, levels, loadLevel;
var Player, Block, Enemy, Rect, Asteroid;

//lava vars
var lavaY = 0;
var lavaLoop = 0;

//shake function
var shake = function(time, mag) {
    if (time > shakeTime && mag > shakeMag) {
        shakeTime = time;
        shakeMag = mag;
    }
};

var trans = {

    expand: 0,
    target: 400,
    endFunc: void 0,
    active: false,
    dest: "",

    update: function() {

        if (this.active) {

            this.expand = lerp(this.expand, this.target, 0.06);

            if (this.expand > this.target - 5) {
                this.target = -5;
                scene = this.dest;

                if (this.endFunc !== void 0) {
                    this.endFunc();
                    this.endFunc = void 0;
                }
            }

            if (this.expand < 5) {
                this.active = false;
            }

        }

    },

    display: function() {

        pushMatrix();

        translate(this.expand - 400 - 5, 0);

        //background
        image(backgroundImg, 200, 200);

        image(images.mountains[0], 200, 280);

        fill(127, 180, 255, 100);
        noStroke();

        rect(-2, -2, width + 4, height + 4);

        popMatrix();

    },

    set: function(dest, func) {

        if (!this.active) {
            this.target = 400;
            this.expand = 0;
            this.active = true;
            this.dest = dest;
            this.endFunc = func;
        }

    },

};

mouseReleased = function() {
    mouseWasClicked = true;
};

var avocado = {
    subPage: "https://khanacademy.org/cs/i/5889323124883456",
    name: "Mushy Avocado",
    logo: function(x, y) {

        var hovering = dist(mouseX, mouseY, x, y) < 20;

        pushMatrix();

        translate(x, y);

        if (hovering) {
            scale(1.1);
            cursor(HAND);
        }

        noStroke();
        fill(255, 50);
        ellipse(0, 0, 80, 70);

        noStroke();
        fill(70, 99, 71);
        ellipse(0, 0, 50, 30);

        fill(45, 214, 57);
        arc(0, -6, 50, 20, 0, 360);

        fill(145, 93, 93);
        arc(0, -6, 20, 15, -180, 0);
        ellipse(0, -6, 20, 7);

        fill(70, 99, 71);
        textAlign(CENTER, CENTER);
        textFont(createFont("Mushy Custom Extra Bold"), 11);

        text("Subscribe" + (hovering ? "?" : ""), 0, 23);

        popMatrix();

        if (mouseWasClicked && hovering) {
            println("You can to subscribe " + this.name + " here:\n\n" + this.subPage);
        }

    },
};

//camera
var cam = {
    x: 0,
    y: 0,
};

//block reactions
var reactions = {

    solid: {

        x: function(that, block) {
            that.x = that.prevX < block.x ? block.x - playerSize : block.x + blockSize;

            if (that.y + playerSize > block.y + 1 && !that.enemy) {
                that.velX = 0;
            }
        },

        y: function(that, block) {

            that.y = that.prevY < block.y ? block.y - playerSize : block.y + blockSize;

            /* Can jump */
            if (that.prevY < block.y) {
                that.jump = true;
            }

            that.velY = 0;

        },
    },

    liquid: {

        x: function(that, block) {
            if (that.enemy !== true) {
                that.velX *= 0.96;
                player.underwater = true;
            }
        },

        y: function(that, block) {
            if (that.enemy !== true) {
                that.velX *= 0.99;
                player.underwater = true;
                if (keys[UP] || keys[87] || keys[32] || mobileJump.isPressed) {
                    that.velY = -4;
                    that.jump = false;
                    that.velY = max(that.velY, -5);
                } else {
                    that.velY *= 0.95;
                }
            }
        },
    },

    invisible: {

        x: function(that, block) {},

        y: function(that, block) {},
    },

    kill: {

        x: function(that, block) {

            that.x = that.prevX < block.x ? block.x - playerSize : block.x + blockSize;

        },

        y: function(that, block) {

            that.y = that.prevY < block.y ? block.y - playerSize : block.y;

            if (that.enemy !== true) {

                if (that.healthTimer <= 0) {
                    that.health--;
                    that.healthTimer = 15;
                }

                that.velY = -5;
                shake(15, 5);

            }

        },

    },

    heal: {

        x: function(that, block, i) {

            if (that.enemy !== true) {

                for (var j = 0; j < 15; j++) {
                    rects.push(new Rect(block.x, block.y, random(3, 5), random(0, 360), random(1, 3), color(227, 0, 0)));
                }

                that.health++;
                blocks.splice(i, 1);
                Sound.play("pickup");
            }

        },

        y: function(that, block, i) {

            if (that.enemy !== true) {

                for (var j = 0; j < 15; j++) {
                    rects.push(new Rect(block.x, block.y, random(3, 5), random(0, 360), random(1, 3), color(227, 0, 0)));
                }

                that.health++;
                blocks.splice(i, 1);
                Sound.play("pickup");
            }

        },

    },

    bounce: {

        x: function(that, block) {
            that.x = that.prevX < block.x ? block.x - playerSize : block.x + blockSize;

            if (that.y + playerSize > block.y + 1 && !that.enemy) {
                that.velX = 0;
            }
        },

        y: function(that, block) {

            that.y = that.prevY < block.y ? block.y - playerSize + blockInfo[block.type].offset : block.y + blockSize;

            //bounce
            if (that.prevY < block.y) {
                that.velY = -10;
                block.bounce = 20;
            } else {
                that.velY = 0;
            }

        },
    },

    unlock: {

        x: function(that, block, blockNum) {

            if (that.enemy !== true) {

                for (var j = 0; j < 15; j++) {
                    rects.push(new Rect(block.x, block.y, random(3, 5), random(0, 360), random(1, 3), color(227, 0, 193)));
                }

                for (var s = blocks.length - 1; s >= 0; s--) {
                    if (blocks[s].type === "vanish") {

                        for (var f = 0; f < 5; f++) {
                            rects.push(new Rect(blocks[s].x, blocks[s].y, random(3, 5), random(0, 360), random(1, 3), color(227, 0, 193)));
                        }

                        if (s < blockNum) {
                            blockNum--;
                        }

                        blocks.splice(s, 1);

                    }
                }

                blocks.splice(blockNum, 1);
            }

        },

        y: function(that, block, blockNum) {

            if (that.enemy !== true) {

                for (var j = 0; j < 15; j++) {
                    rects.push(new Rect(block.x, block.y, random(3, 5), random(0, 360), random(1, 3), color(227, 0, 193)));
                }

                for (var s = blocks.length - 1; s >= 0; s--) {
                    if (blocks[s].type === "vanish") {

                        for (var f = 0; f < 5; f++) {
                            rects.push(new Rect(blocks[s].x, blocks[s].y, random(3, 5), random(0, 360), random(1, 3), color(227, 0, 193)));
                        }

                        if (s < blockNum) {
                            blockNum--;
                        }

                        blocks.splice(s, 1);

                    }
                }

                blocks.splice(blockNum, 1);
            }

        },

    },

    secret: {

        x: function(that, block, i) {

            if (that.enemy !== true) {

                for (var j = 0; j < 15; j++) {
                    rects.push(new Rect(block.x, block.y, random(3, 5), random(0, 360), random(1, 3), color(227, 0, 91)));
                }

                secret = true;
                blocks.splice(i, 1);
            }

        },

        y: function(that, block, i) {

            if (that.enemy !== true) {

                for (var j = 0; j < 15; j++) {
                    rects.push(new Rect(block.x, block.y, random(3, 5), random(0, 360), random(1, 3), color(227, 0, 91)));
                }

                secret = true;
                blocks.splice(i, 1);
            }

        },

    },

};

//block character ID
var blockId = {

    //grass block
    "#": "grass",

    //spike block
    "^": "spike",

    //spawn point
    "@": function(x, y) {
        player.x = x;
        player.y = y;
        cam.x = x - width / 2 + playerSize / 2;
        cam.y = y - height / 2;
    },

    //heart
    "*": "heart",

    //enemy
    "%": "!enemy",

    //bounce
    "Z": "bounce",

    //vanish
    "X": "vanish",

    //unlock
    "$": "unlock",

    //secret
    "o": "secret",

    //invisible block that only enemies view as solid
    "=": "invisible",

    //decoration
    "v": "plant",

    //decoration
    "n": "shrub",

    //water
    "_": "water",

};

//info for the blocks
var blockInfo = {

    "grass": {
        img: "grassBlock",
        reaction: reactions.solid,
        offset: 0,
    },

    "dirt": {
        img: "dirtBlock",
        reaction: reactions.solid,
        offset: 0,
    },

    "water": {
        img: "waterBlock",
        reaction: reactions.liquid,
        offset: 0,
    },

    "waterTop": {
        img: "waterTopBlock",
        reaction: reactions.liquid,
        offset: 20,
    },

    "spike": {
        img: "spikeBlock",
        reaction: reactions.kill,
        offset: 20,
    },

    "heart": {
        img: "healthBlock",
        reaction: reactions.heal,
        offset: 0,
    },

    "bounce": {
        img: "bounceBlock",
        reaction: reactions.bounce,
        offset: 15,
    },

    "unlock": {
        img: "unlockBlock",
        reaction: reactions.unlock,
        offset: 0,
    },

    "vanish": {
        img: "vanishBlock",
        reaction: reactions.solid,
        offset: 0,
    },

    "secret": {
        img: "secretBlock",
        reaction: reactions.secret,
        offset: 0,
    },

    "invisible": {
        img: "invisibleBlock",
        reaction: reactions.invisible,
        offset: 0,
    },

    "plant": {
        img: "plantDecor",
        reaction: reactions.invisible,
        offset: 0,
    },

    "shrub": {
        img: "shrubDecor",
        reaction: reactions.invisible,
        offset: 0,
    },

};

var fading = 0;
var entered = false;

/**

		{

				name: "none",

				twist: function() {

				},

				reverse: function() {

				},

				text: [
						{t: "", x: 0, y: 0},   
				],

				bitmap: [

						"----------------------------------------------------------------",   
						"----------------------------------------------------------------",   
						"----------------------------------------------------------------",   
						"----------------------------------------------------------------",   
						"----------------------------------------------------------------",   
						"----------------------------------------------------------------",   
						"----------------------------------------------------------------",   
						"--@-------------------------------------------------------------",   
						"################################################################",  
						"################################################################",  

				],

		},

**/

var levels = [

    {

        name: "tutorial",

        twist: function() {

        },

        reverse: function() {

        },

        text: [{
                t: "Use arrow keys or_WASD to move.",
                x: 20,
                y: 220
            },
            {
                t: "Go here >",
                x: 285,
                y: 20
            },
            {
                t: "Stomp on its head.",
                x: 785,
                y: 160
            },
            {
                t: "How do I_get through?",
                x: 2350,
                y: 180
            },
            {
                t: "This is a Secret Coin._There's one in    >>_every level.",
                x: 2150,
                y: 30
            },
        ],

        bitmap: [

            "-----------------------------------------------------------------------",
            "------------------------------------------------------------o----------",
            "----------------------------------------------------------------n------",
            "---------##----------------------------------------------------##----##",
            "-------n-##----------------------------------------------------##----##",
            "------#####----vn------------------------------------=----%-=--###---##",
            "------~~~##____####------##-----------*----##---------######---##----##",
            "v-@-Z%~~~##____####-%----##-----^^--------^##---Z-----##~------XX----##",
            "###########################---###############---#---####~$-v---XX--Z-##",
            "###########################---###############---#---###################",

        ],

    },

    {

        name: "none",

        twist: function() {

        },

        reverse: function() {

        },

        text: [{
                t: "Something's not quite right.",
                x: 100,
                y: 200
            },
            {
                t: "I'm not sure what, exactly.",
                x: 800,
                y: 50
            },
            {
                t: "I better head to my_lab to find out more.",
                x: 1200,
                y: 200
            },
        ],

        bitmap: [

            "--------------------------------------------X-------------------",
            "--------------------------------$----*------X-------------------",
            "--------------------------------#---n-------X-------------------",
            "-------------------------#----------###-----#-------------------",
            "----------------*--------#--------------------------------------",
            "---------------------#--v#-----------------------#-----=--%---=v",
            "---------------##-------##XX##-----------ZZ----------###########",
            "-n@-----v-^^---##-%---n-##-o##-%---=-----##^^^^^^^^^^###########",
            "#####---###########################____#########################",
            "#####---###########################____#########################",

        ],

    },

    {

        name: "none",

        twist: function() {

        },

        reverse: function() {

        },

        text: [],

        bitmap: [

            "-----------------------------------------o---------#------------",
            "-----------------------------------------#---------#------------",
            "------------*------------------------v-------------#------------",
            "---------------------------------n---#-------------#----------n-",
            "---------------------------------#---#-=---%--=------------XXX##",
            "---------------------------#---------#--######-------^--------##",
            "----------------------##---------------------------###--------##",
            "--@--v--^^--Z-%----n--##^^^^^^------Z----------#v%-#$--%-#n-Z-##",
            "################################---#####_______#################",
            "################################---#############################",

        ],

    },

    {

        name: "low gravity",

        twist: function() {
            gravity = 0.2;
            terminalVel = 8;
        },

        reverse: function() {
            gravity = 0.33;
            terminalVel = 12;
        },

        text: [{
                t: "The gravity's much weaker.",
                x: 50,
                y: 200
            },
            {
                t: "I don't see how that's possible.",
                x: 650,
                y: 100
            },
            {
                t: "If I can get to my lab,_  maybe I can stop this.",
                x: 1700,
                y: 200
            },
            {
                t: "",
                x: 0,
                y: 0
            },
        ],

        bitmap: [

            "------------o-----------------------------------------------##--",
            "------------------------------------------------------------##--",
            "------------------------------------------------------------##--",
            "-------------------------------------------*------##--------XX--",
            "-----------------=v%--=---------------------------##X##-----XX--",
            "------------------####---------##-----------------##-#------XX--",
            "-----------------#####---------##-----------------##-#$----###--",
            "--@-=--%--v=-^^^-#####v--%n-%-=--------v-----n--Z-##-------###v-",
            "#################################_____##---#########Z______#####",
            "#################################_____##---##########______#####",

        ],

    },

    {

        name: "dark",

        twist: function() {

            for (var i = 0; i < width / 20; i++) {

                for (var j = 0; j < height / 20; j++) {

                    var d = dist(i * 20, j * 20, player.x - cam.x + playerSize / 4, player.y - cam.y + playerSize / 4) * 1.00;

                    fill(0, d + 40);
                    noStroke();

                    rect(i * 20, j * 20, 20, 20);

                }

            }

        },

        reverse: function() {

        },

        text: [{
            t: "I know! Something_must be wrong with_time!",
            x: 450,
            y: 250
        }, ],

        bitmap: [

            "----------------------------------------------------------------",
            "----------------------------------------X-----------------------",
            "-----------------------*----------------X----------o---*--------",
            "--------------------------------------n-X-----------------------",
            "----------------------##-------------####-----------------------",
            "-----------------n----------------------------------------------",
            "---------##------###------------------------###--------Z--------",
            "n-@-----v##-%-v--###^^-v-n^^---^---Z%-v-=--$###-%---%-###^^-----",
            "#####___################################____####################",
            "#####___########################################################",

        ],

    },

    {

        name: "high gravity",

        twist: function() {
            gravity = 0.47;
        },

        reverse: function() {
            gravity = 0.33;
        },

        text: [{
                t: "The gravity is stronger.",
                x: 300,
                y: 200
            },
            {
                t: "It's vital that_I reach my lab.",
                x: 1400,
                y: 200
            },
            {
                t: "Before time falls apart.",
                x: 1750,
                y: 175
            },
        ],

        bitmap: [

            "----------------------------------------------------------------",
            "----------------------------------------------------------------",
            "----------------------------------------------------------------",
            "------------------------------n--------------------*------------",
            "------------------------------####------------------------------",
            "-------------------------------------------#--------------------",
            "--------v-----=---%-=-------Zv----------#-v#------##--------X--v",
            "--@-n^--###^^n-#####-%--v-^###^^^^^-%--n--XXX-%--#$--#------####",
            "###########################################o####################",
            "################################################################",

        ],

    },

    {

        name: "acid",

        twist: function() {

            if (frameCount % 7 === 1) {
                rects.push(new Rect(cam.x + random(100, 500), cam.y, random(5, 7), random(70, 110), random(4, 10), color(43, 43, 43)));
            }

            for (var i = 0; i < rects.length; i++) {
                var r = rects[i];
                if (dist(player.x + playerSize / 2, player.y + playerSize / 2, r.x, r.y) < 20 && r.fill === color(43, 43, 43)) {
                    player.health -= 0.15;
                    rects.splice(i, 1);
                }
            }

        },

        reverse: function() {},

        text: [{
            t: "Acid rain? That hurts!",
            x: 50,
            y: 200
        }, ],

        bitmap: [

            "----------------------------------------------------------------",
            "----------------------*-----------o----------*------------------",
            "---------------------------------------------X------------------",
            "--------------------------n------------------#------------------",
            "-------------------------##----##---------X---------------------",
            "-------^-----------------##----v----------#--$----#------------v",
            "------###----------------##____##-----v------------------------#",
            "-v@--n###-%-v--^^-n---Z--##____##^----###-n---^^^^^^^-%--n-#^^^#",
            "###################--######____#################################",
            "###################--###########################################",

        ],

    },

    {

        name: "lava",

        twist: function() {

            lavaY -= 1;

            var img = images.lava;

            if (frameCount % 10 === 1) {
                lavaLoop++;

                if (lavaLoop > img.length - 1) {
                    lavaLoop = 0;
                }
            }

            if (player.y > lavaY - 40) {
                player.y--;
                player.velY = -10;
                player.health--;
            }

            lavaY = constrain(lavaY, height - 180, Infinity);
            image(img[lavaLoop], 200, lavaY - cam.y + 100);

        },

        reverse: function() {

        },

        text: [{
                t: "Why's it so hot?",
                x: 75,
                y: 860
            },
            {
                t: "This way >",
                x: 270,
                y: 12
            },
        ],

        bitmap: [

            "#------n--",
            "#-----####",
            "#--n-----#",
            "#####---v#",
            "####----##",
            "####-*-#-#",
            "####-----#",
            "######---#",
            "#--------#",
            "#---n-X###",
            "#--##XX--#",
            "#$-------#",
            "#----vZ=*#",
            "#######--#",
            "#--------#",
            "#---v--nZ#",
            "#-####-###",
            "#--------#",
            "#----*-#-#",
            "#Z-v-----#",
            "#####----#",
            "#o------Z#",
            "##------##",
            "#-%n-=-###",
            "#####----#",
            "######-v^#",
            "#------###",
            "#-@-n-v###",
            "##########",
            "##########",

        ],

    },

    {

        name: "toxic",

        twist: function() {
            player.health -= 0.003;
            image(images.toxicFog[0], 200, 200, width, height);
        },

        reverse: function() {

        },

        text: [{
                t: ">Cough cough<_   The air is toxic!",
                x: 50,
                y: 200
            },
            {
                t: "Is this happening_all over?",
                x: 1550,
                y: 150
            },
        ],

        bitmap: [

            "----------------------------------------------------------------",
            "-------------------------------------*--------------------------",
            "---------------------*------------------------------------------",
            "-------------------------------------o-%--=---------------------",
            "-------------------------------------#####---v------------------",
            "-------------------------------------#------X##-----------------",
            "-----------#-------------------------#-*----X##---------*-------",
            "--@-#n---%v#--=-n-%--Z-v------v^^-----------###^^^--------------",
            "############___##########___########-=-%--n=-$######---###-%---#",
            "############___##########___########################---#########",

        ],

    },

    {

        name: "earthquake",

        twist: function() {
            shake(10, 3);

            for (var i = 0; i < blocks.length; i++) {

                var b = blocks[i];

                if (random(0, 1) > 0.9983 && (b.type === "dirt" || b.type === "grass" || b.type === "spike" || b.type === "shrub" || b.type === "plant") && b.onScreen()) {
                    blocks.splice(i, 1);
                }

            }
        },

        reverse: function() {

        },

        text: [],

        bitmap: [

            "----------------------------------------------------------------",
            "------------------------------*----------o----------------------",
            "----------------------------------------------------------------",
            "----------------------------------------------------------------",
            "-----------------------------------------#----------------------",
            "-----------^------------------Z--------=-%-v-=------------------",
            "---------v##-----------n-----##---------#####-----------------n^",
            "--@---n-####^^^n%--v-###^^#####-%-^^n%-v##*##---n^^-----v-----##",
            "#############################################---######--##-%-###",
            "#############################################---######--########",

        ],

    },

    {

        name: "asteroids",

        twist: function() {

            pushMatrix();

            translate(-cam.x, -cam.y);

            for (var i = asteroids.length - 1; i >= 0; i--) {

                var a = asteroids[i];

                if (frameCount % 9 === 1) {
                    rects.push(new Rect(a.x, a.y, random(3, 5), random(0, 360), random(1, 3), color(130, 130, 130)));
                }

                a.draw();

                if (a.gone()) {
                    asteroids.splice(i, 1);
                    continue;
                }

                for (var j = 0; j < blocks.length; j++) {

                    var b = blocks[j];

                    if (a.collide(b.x + blockSize / 2, b.y + blockSize / 2, blockSize / 2) && (b.type === "grass" || b.type === "dirt")) {
                        shake(15, 4);

                        for (var f = 0; f < 15; f++) {
                            rects.push(new Rect(a.x, a.y, random(3, 8), random(0, 360), random(1, 3), color(158, 158, 158)));
                        }

                        asteroids.splice(i, 1);
                        blocks.splice(j, 1);

                    }

                }

                if (a.collide(player.x + playerSize / 2, player.y + playerSize / 2, playerSize / 2)) {

                    shake(50, 5);

                    for (var f = 0; f < 10; f++) {
                        rects.push(new Rect(a.x, a.y, random(3, 5), random(0, 360), random(1, 3), color(158, 158, 158)));
                    }

                    asteroids.splice(i, 1);
                    player.health--;

                }

            }

            popMatrix();

            if (frameCount % 70 === 1) {
                asteroids.push(new Asteroid(cam.x + random(0, width), cam.y - 50, random(60, 120), random(1, 5)));
            }

        },

        reverse: function() {

        },

        text: [{
            t: "",
            x: 0,
            y: 0
        }, ],

        bitmap: [

            "----------------------------------------------------------------",
            "-------------------*-----##o------------------------------------",
            "-------------------v-----##----------------------------*--------",
            "-----------------#####--------------*----------------v----------",
            "--*--------------#####--------------------------#########-------",
            "-###------v------XX----------------------------------####-------",
            "-------n###------XX-----Z----------n-----------------####-------",
            "--@-v-###$#--%-n-XX-v---#---------##^^---n---v^^##-Z-------^^-n-",
            "#########################-=v--%-%n########___############__#####",
            "#########################--###############___############__#####",

        ],

    },

    {

        name: "final",

        twist: function() {

            if (fading >= 0) {
                fading += 0.1;
                shake(1, 2);
            }

            if (fading > 235) {
                loadLevel();
                fading = 0;
            }

            fill(0, fading);
            noStroke();

            rect(0, 0, width, height);

            if (abs(player.x - (1800 - 45)) < 30 && (keys[DOWN] || keys[83])) {
                entered = true;
                trans.set("game");
            }

            if (entered) {
                fading -= 1;
            }

            if (fading < -2) {
                entered = false;
            }

        },

        reverse: function() {

        },

        text: [{
                t: "Time is_collapsing!",
                x: 100,
                y: 200
            },
            {
                t: "There's my lab...",
                x: 500,
                y: 250
            },
            {
                t: "Press down to_enter the door!",
                x: 1700,
                y: 100
            },
            {
                t: "I just saved the universe.",
                x: 2200,
                y: 150
            },
            {
                t: "Though I must_investigate what_caused the_disturbance.",
                x: 2660,
                y: 150
            },
        ],

        bitmap: [

            "----------------------------##-------------------------------------------",
            "--------------------------o----------------------------------------------",
            "----------------------------##---#---------------------------------------",
            "----------------------------##---#---------------------------------------",
            "----------------------------X----#---------------------------------------",
            "----------------------------X--Zv#---------------------------------------",
            "---------n------------------######--------------------------------------#",
            "n-@-v---###^--^-----%-----n----$##-#------n----------v----------n-------#",
            "#####---###########v----##########-##################################___#",
            "#####---##########################-######################################",

        ],

    },

    {

        name: "none",

        twist: function() {

        },

        reverse: function() {

        },

        text: [{
            t: "",
            x: 0,
            y: 0
        }, ],

        bitmap: [

            "---------#------------------------------------------------------",
            "---------#------------------------------------------------------",
            "---------#------------------------------------------------------",
            "---------#------------------------------------------------------",
            "---------#------------------------------------------------------",
            "---###---#------------------------------------------------------",
            "--------##------------------------------------------------------",
            "--@----^^#------------------------------------------------------",
            "################################################################",
            "################################################################",

        ],

    },

];

var loadLevel = function() {

    secret = false;
    fading = 0;

    /* Reverse */
    if (level > 0) {
        levels[level - 1].reverse();
    }

    /* Reset */
    player = new Player();

    blocks.length = 0;
    enemies.length = 0;

    if (levels[level].name === "lava") {
        lavaY = levels[level].bitmap.length * blockSize + 800;
    }

    /* Each row in the bitmap */
    for (var i = 0; i < levels[level].bitmap.length; i++) {

        /* Each character in the row */
        for (var j = 0; j < levels[level].bitmap[i].length; j++) {

            /* Shortcut */
            var b = levels[level].bitmap[i][j];
            var aB = (i > 0) ? (levels[level].bitmap[i - 1][j]) : "#";

            /* Create new block */
            if (typeof blockId[b] === "string") {

                var TYPE = blockId[b];

                /* Create grass if nothing is above dirt */
                if (blockId[b] === "grass") {
                    var a = blockId[aB];
                    TYPE = (a === "grass" || a === "water" ? "dirt" : "grass");
                }

                if (blockId[b] === "water") {
                    var a = blockId[aB];
                    var diagonalLeft = blockId[levels[level].bitmap[i - 1][j - 1]];
                    var diagonalRight = blockId[levels[level].bitmap[i - 1][j + 1]];

                    TYPE = (diagonalLeft !== void 0 && diagonalRight !== void 0 && a !== void 0) || a === "water" ? "water" : "waterTop";
                }

                if (TYPE[0] !== "!") {
                    blocks.push(new Block(j * blockSize, i * blockSize, TYPE));
                }

                if (TYPE[0] === "!") {
                    enemies.push(new Enemy(j * blockSize, i * blockSize));
                }
            }

            /* If ID is a function */
            if (typeof blockId[b] === "function") {
                blockId[b](j * blockSize + (blockSize - playerSize) / 2, i * blockSize + (blockSize - playerSize));
            }

        }

    }

};

var drawText = function(txt, x, y, sized) {

    var y2 = y;
    var x2 = 0;

    for (var i = 0; i < txt.length; i++) {

        var letter = txt[i].toLowerCase();

        if (letter !== "_") {

            x2 += (sized + 2);

            var num = alphabet.indexOf(letter);
            var img = images.text[num];

            image(img, x + x2, y2, sized - 2, sized + 5);

        } else {
            y2 += sized + 15;
            x2 = 0;
        }


    }

};

//key pressing
keyPressed = function() {
    keys[keyCode] = true;
};

keyReleased = function() {
    keys[keyCode] = false;
};

//pixel art function
var drawPixelArt = function(data, colors, pixelSize) {

    var rows = data.length;
    var cols = data[0].length;

    for (var row = 0; row < data.length; row++) {
        for (var col = 0; col < data[row].length; col++) {
            if (data[row][col] !== "-") {
                //set the appropriate color
                noStroke();
                fill(colors[data[row][col]]);
                //draw the block
                rect(col * pixelSize + 200 - (cols * pixelSize / 2), row * pixelSize + 200 - (rows * pixelSize / 2), pixelSize, pixelSize);
            }
        }
    }

};

var images = {

    //player sprite
    "playerOld": [

        {

            pixelSize: 2 * 0.9,

            colors: {

                //hair
                "1": color(219, 219, 219),
                "2": color(214, 214, 214),
                "0": color(230, 230, 230),
                "3": color(199, 199, 199),

                //skin
                "4": color(230, 185, 122),
                "5": color(209, 168, 111),
                "6": color(181, 145, 98),

                //glasses
                "7": color(51, 51, 51),
                "8": color(20, 20, 20),
                "9": color(200),
                "#": color(255),

                //mouth
                "$": color(219, 105, 133),
                "%": color(191, 94, 118),
            },

            data: [
                "-0---0---0----0-----",
                "-0--11--10-11-10--1-",
                "-2--21--2--21-22--2-",
                "-2-33--222-33-32223-",
                "-233332323222332332-",
                "-333334444444433333-",
                "-332444444444443322-",
                "44444444444444444444",
                "44444444444444444444",
                "44446555544555564444",
                "44444666444466644444",
                "77777777777777777777",
                "44489988655689988444",
                "4448###865568###8444",
                "44448886555568884444",
                "44444446444464444444",
                "44444444666644444444",
                "44444444544544444444",
                "44444$$$$$$$$$$44444",
                "4444$%%%%%%%%%%$4444",
                "54444444444444444445",
                "65444444444444444456",
                "66555544444444555566",
                "-666555555555556666-",
                "--6666666666666666--",
            ],
        },

        {

            pixelSize: 2 * 0.9,

            colors: {

                //hair
                "1": color(219, 219, 219),
                "2": color(214, 214, 214),
                "0": color(230, 230, 230),
                "3": color(199, 199, 199),

                //skin
                "4": color(230, 185, 122),
                "5": color(209, 168, 111),
                "6": color(181, 145, 98),

                //glasses
                "7": color(51, 51, 51),
                "8": color(20, 20, 20),
                "9": color(200),
                "#": color(255),

                //mouth
                "$": color(219, 105, 133),
                "%": color(191, 94, 118),
            },

            data: [
                "--0--00--00--0-0----",
                "-00--11--01-11-1000-",
                "-12-22--22-12-22-22-",
                "-2233--222-33-32222-",
                "-233332323222332332-",
                "-333334444444433333-",
                "-332444444444443322-",
                "44444444444444444444",
                "44444444444444444444",
                "44446555544555564444",
                "44444666444466644444",
                "77777777777777777777",
                "44489988655689988444",
                "4448###865568###8444",
                "44448886555568884444",
                "44444446444464444444",
                "44444444666644444444",
                "44444444544544444444",
                "44444$$$$$$$$$$44444",
                "4444$%%%%%%%%%%$4444",
                "54444444444444444445",
                "65444444444444444456",
                "66555544444444555566",
                "-666555555555556666-",
                "--6666666666666666--",
            ],
        },

    ],

    "player": [

        {

            pixelSize: 2 * 0.9,

            colors: {

                "0": color(100),
                "1": color(150),
                "2": color(50, 75, 122),
                "3": color(125, 125, 125),
                "4": color(100),
                "5": color(255, 219, 172),
                "6": color(200),
                "7": color(255, 255, 255),
                "O": color(0),
                "H": color(99, 61, 42),
            },

            data: [
                "------H-H-H---------",
                "-----HHHHHH---------",
                "-----HHH5555--------",
                "-----HH50550--------",
                "-----H555555--------",
                "-----5555555--------",
                "------55555---------",
                "----77733337--------",
                "---7777733377-------",
                "---77777333377------",
                "---77777333377------",
                "---77777333377------",
                "---75557333377------",
                "---75557333375------",
                "---75557333375------",
                "---75553333375------",
                "---75572222277------",
                "---7557222227-------",
                "---7777222227-------",
                "-----222-222--------",
                "-----222-222--------",
                "-----222-222--------",
                "-----222-222--------",
                "-----111-111--------",
                "-----111111111------",
                "-----0000000000-----",
            ],
        },

        {

            pixelSize: 2 * 0.9,

            colors: {

                "0": color(100),
                "1": color(150),
                "2": color(50, 75, 122),
                "3": color(125, 125, 125),
                "4": color(100),
                "5": color(255, 219, 172),
                "6": color(200),
                "7": color(255, 255, 255),
                "O": color(0),
                "H": color(99, 61, 42),
            },

            data: [
                "------H-H-H---------",
                "55---HHHHHH----5----",
                "55---HHH5555--55----",
                "55---HH50550--55----",
                "555--H555555--55----",
                "-55--5555555-555----",
                "-5577-55555-7777----",
                "--7777733337777-----",
                "--7777773337777-----",
                "---77777333377------",
                "---77777333377------",
                "---77777333377------",
                "---77777333377------",
                "---77777333377------",
                "---77777333377------",
                "---77773333377------",
                "---77772222277------",
                "---77772222277------",
                "---77772222227------",
                "-----222222222------",
                "----2222---2222-----",
                "----2222---2222-----",
                "----222-----2222----",
                "---1111-----1111----",
                "---11111----11111----",
                "---000000---000000--",
            ],
        },

        {

            pixelSize: 2 * 0.9,

            colors: {

                "0": color(100),
                "1": color(150),
                "2": color(50, 75, 122),
                "3": color(125, 125, 125),
                "4": color(100),
                "5": color(255, 219, 172),
                "6": color(200),
                "7": color(255, 255, 255),
                "O": color(0),
                "H": color(99, 61, 42),
            },

            data: [
                "------H-H-H---------",
                "-----HHHHHH---------",
                "-----HHH5555--------",
                "-----HH50550--------",
                "-----H555555--------",
                "-----5555555--------",
                "------55555---------",
                "----77733337--------",
                "---7777733377-------",
                "---77777333377------",
                "---77777333377------",
                "---77777333377------",
                "---55577333377------",
                "---55777333375------",
                "---55577333375------",
                "---55553333375------",
                "---75552222277------",
                "---7755222227-------",
                "--77722222227-------",
                "--77-222-222--------",
                "-----222-222--------",
                "----222-222---------",
                "----1111111---------",
                "---1111111----------",
                "---111-111----------",
                "---111-111----------",
                "----11--11----------",
            ],
        },

        {

            pixelSize: 2 * 0.9,

            colors: {

                "0": color(100),
                "1": color(150),
                "2": color(50, 75, 122),
                "3": color(125, 125, 125),
                "4": color(100),
                "5": color(255, 219, 172),
                "6": color(200),
                "7": color(255, 255, 255),
                "O": color(0),
                "H": color(99, 61, 42),
            },

            data: [
                "------H-H-H---------",
                "-----HHHHHH---------",
                "-----HHH5555--------",
                "-----HH50550--------",
                "-----H555555--------",
                "-----5555555--------",
                "------55555---------",
                "----77733337--------",
                "---7777733377-------",
                "---77777333377------",
                "---77777333377------",
                "---77777333377------",
                "---555773333775-----",
                "--55577733337555----",
                "-5557777333375555---",
                "-5577773333377-55---",
                "-5577772222277-55---",
                "-5577722222227-55---",
                "-777722222227-------",
                "-----222-222--------",
                "-----222-222--------",
                "-----222-222--------",
                "----222---222-------",
                "----11----111-------",
                "----1111---1111-----",
                "--------------------",
            ],
        },

        {

            pixelSize: 2 * 0.9,

            colors: {

                "0": color(100),
                "1": color(150),
                "2": color(50, 75, 122),
                "3": color(125, 125, 125),
                "4": color(100),
                "5": color(255, 219, 172),
                "6": color(200),
                "7": color(255, 255, 255),
                "O": color(0),
                "H": color(99, 61, 42),
            },

            data: [
                "------H-H-H---------",
                "-----HHHHHH---------",
                "-----HHH5555--------",
                "-----HH50550--------",
                "-----H555555--------",
                "-----5555555--------",
                "------55555---------",
                "----77733337--------",
                "---7777733377-------",
                "---77777333377------",
                "---77777333377------",
                "---77777333377------",
                "---75557333377------",
                "---75555333377------",
                "---77555333377------",
                "---775555333777-----",
                "---777555222777-----",
                "---777722222277-----",
                "--777222222277------",
                "-777-222222---------",
                "-----222222---------",
                "------222222--------",
                "------222222--------",
                "------11112---------",
                "------111111--------",
                "--------------------",
            ],
        },

    ],

    //dirt block sprite
    "dirtBlock": [

        {

            pixelSize: 2,

            colors: {

                //dirt colors
                "0": color(148, 112, 83),
                "1": color(117, 91, 69),
                "2": color(161, 121, 85),
                "3": color(143, 106, 80),
                "4": color(140, 100, 71),

                //"0": color(184, 141, 103),
                //"1": color(181, 132, 94),
                //"2": color(156, 117, 84),
                //"3": color(138, 104, 75),
                //"4": color(112, 85, 61),

            },

            data: [
                "01240230420230342012",
                "04203204123230423230",
                "23420213402313031230",
                "12324123232302130321",
                "02130120030123012303",
                "44323141120241024043",
                "04230423234431231342",
                "23424102324213032123",
                "00123042103204231230",
                "21304123210132104122",
                "12341244234234343034",
                "21402312324213232441",
                "24310213104230423413",
                "01240230420230342012",
                "44323141120241024043",
                "23420323140430102410",
                "23420323140232302410",
                "04230423234431231342",
                "04203204123230423230",
                "23420213402313031230",
            ],
        },

    ],

    //water
    "waterBlock": [

        {

            pixelSize: 2,

            colors: {

                //water colors
                "3": color(124, 219, 230, 200),
                "4": color(164, 237, 245, 200),
                "2": color(116, 195, 204, 200),
                "1": color(118, 224, 240, 200),
                "0": color(128, 204, 214, 200),

            },

            data: [
                "01240230420230342012",
                "44323141120241024043",
                "23420323140430102410",
                "04230423234431231342",
                "04203204123230423230",
                "23420213402313031230",
                "24310213104230423413",
                "12324123232302130321",
                "02130120030123012303",
                "23424102324213032123",
                "00123042103204231230",
                "21304123210132104122",
                "12341244234234343034",
                "21402312324213232441",
                "01240230420230342012",
                "44323141120241024043",
                "23420323140232302410",
                "04230423234431231342",
                "04203204123230423230",
                "23420213402313031230",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //water colors
                "0": color(124, 219, 230, 200),
                "2": color(164, 237, 245, 200),
                "4": color(116, 195, 204, 200),
                "3": color(118, 224, 240, 200),
                "1": color(128, 204, 214, 200),

            },

            data: [
                "01240230420230342012",
                "44323141120241024043",
                "23420323140430102410",
                "04230423234431231342",
                "04203204123230423230",
                "23420213402313031230",
                "24310213104230423413",
                "12324123232302130321",
                "02130120030123012303",
                "23424102324213032123",
                "00123042103204231230",
                "21304123210132104122",
                "12341244234234343034",
                "21402312324213232441",
                "01240230420230342012",
                "44323141120241024043",
                "23420323140232302410",
                "04230423234431231342",
                "04203204123230423230",
                "23420213402313031230",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //water colors
                "3": color(124, 219, 230, 200),
                "4": color(164, 237, 245, 200),
                "2": color(116, 195, 204, 200),
                "1": color(118, 224, 240, 200),
                "0": color(128, 204, 214, 200),

            },

            data: [
                "01240230420230342012",
                "44323141120241024043",
                "23420323140430102410",
                "04230423234431231342",
                "04203204123230423230",
                "23420213402313031230",
                "24310213104230423413",
                "12324123232302130321",
                "02130120030123012303",
                "23424102324213032123",
                "00123042103204231230",
                "21304123210132104122",
                "12341244234234343034",
                "21402312324213232441",
                "01240230420230342012",
                "44323141120241024043",
                "23420323140232302410",
                "04230423234431231342",
                "04203204123230423230",
                "23420213402313031230",
            ],
        },

    ],

    //water
    "waterTopBlock": [

        {

            pixelSize: 2,

            colors: {

                //water colors
                "0": color(124, 219, 230, 200),
                "1": color(164, 237, 245, 200),
                "2": color(116, 195, 204, 200),
                "3": color(118, 224, 240, 200),
                "4": color(128, 204, 214, 200),

                //dark colors
                "5": color(55, 180, 199, 240),
                "6": color(44, 167, 189, 240),

            },

            data: [
                "---55-------6--665--",
                "-55665--1654--52406-",
                "-542566654645-505415",
                "55230523234436631542",
                "04506564123230426630",
                "23420213402313031230",
                "24310213104230423413",
                "12324123232302130321",
                "02130120030123012303",
                "23424102324213032123",
                "00123042103204231230",
                "21304123210132104122",
                "12341244234234343034",
                "21402312324213232441",
                "01240230420230342012",
                "44323141120241024043",
                "23420323140232302410",
                "04230423234431231342",
                "04203204123230423230",
                "23420213402313031230",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //water colors
                "0": color(124, 219, 230, 200),
                "2": color(164, 237, 245, 200),
                "4": color(116, 195, 204, 200),
                "3": color(118, 224, 240, 200),
                "1": color(128, 204, 214, 200),

                //dark colors
                "6": color(55, 180, 199, 240),
                "5": color(44, 167, 189, 240),

            },

            data: [
                "-------56-----------",
                "6-----5616----6--0--",
                "566---265454554--41-",
                "5623-52366445663-545",
                "0450-354123230423630",
                "23420263402313031230",
                "24310213104230423413",
                "12324123232302130321",
                "02130120030123012303",
                "23424102324213032123",
                "00123042103204231230",
                "21304123210132104122",
                "12341244234234343034",
                "21402312324213232441",
                "01240230420230342012",
                "44323141120241024043",
                "23420323140232302410",
                "04230423234431231342",
                "04203204123230423230",
                "23420213402313031230",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //water colors
                "3": color(124, 219, 230, 200),
                "4": color(164, 237, 245, 200),
                "2": color(116, 195, 204, 200),
                "1": color(118, 224, 240, 200),
                "0": color(128, 204, 214, 200),

                //dark colors
                "6": color(55, 180, 199, 240),
                "5": color(44, 167, 189, 240),

            },

            data: [
                "--------------------",
                "----5-------------65",
                "---66--65655----5510",
                "56536--36644664-3545",
                "04505354123235423330",
                "23420263402315031230",
                "24310213104230423413",
                "12324123232302130321",
                "02130120030123012303",
                "23424102324213032123",
                "00123042103204231230",
                "21304123210132104122",
                "12341244234234343034",
                "21402312324213232441",
                "01240230420230342012",
                "44323141120241024043",
                "23420323140232302410",
                "04230423234431231342",
                "04203204123230423230",
                "23420213402313031230",
            ],
        },

    ],

    //grass block sprite
    "grassBlock": [

        {

            pixelSize: 2,

            colors: {

                //dirt colors
                "0": color(148, 112, 83),
                "1": color(117, 91, 69),
                "2": color(161, 121, 85),
                "3": color(143, 106, 80),
                "4": color(140, 100, 71),

                //grass colors
                "5": color(9, 186, 124),
                "6": color(7, 166, 108),
                "7": color(7, 145, 95),
                "8": color(9, 125, 82),

            },

            data: [
                "55655565556555655655",
                "67676676677666766676",
                "78787778778877877788",
                "77288427874437831777",
                "08208207883238823288",
                "23420217702313031270",
                "24310213104230222411",
                "12324123232302130321",
                "02130120030123012303",
                "23424102324213032123",
                "00123042103204001230",
                "23420323140232302410",
                "21304123000132004122",
                "04230423234431231342",
                "04203204123230423230",
                "12341244234234343034",
                "21402312324213200001",
                "01240230420230342012",
                "44323141120241024043",
                "23420213402313031230",
            ],
        },

    ],

    //cloud sprite
    "cloud": [

        {

            pixelSize: 3,

            colors: {

                //shades of grey
                "4": color(250),
                "3": color(245),
                "2": color(235),
                "1": color(220),
                "0": color(210),

            },

            data: [
                "---------------------------------------------",
                "----------------4444-------------------------",
                "--------------4444444------------444---------",
                "------------4444444444--44-----4444444-------",
                "------4444442234444422444444--44444443-------",
                "----44444444422223222344433344223333334------",
                "---333344444444422224444444444423323334422---",
                "--33332232233322332322222222222233222333322--",
                "--22333333333333223222222111113332223322222--",
                "-2333222333222233223232220011111010221011222-",
                "100010100000010000100010001101111011001110---",
                "-101000101001-----000000-----11010000000-----",
                "--000000000--------000----------00000--------",
            ],
        },

    ],

    //cloud sprite
    "darkCloud": [

        {

            pixelSize: 3,

            colors: {

                //shades of grey
                "4": color(250 - 50),
                "3": color(245 - 50),
                "2": color(235 - 50),
                "1": color(220 - 50),
                "0": color(210 - 50),

            },

            data: [
                "---------------------------------------------",
                "----------------4444-------------------------",
                "--------------4444444------------444---------",
                "------------4444444444--44-----4444444-------",
                "------4444442234444422444444--44444443-------",
                "----44444444422223222344433344223333334------",
                "---333344444444422224444444444423323334422---",
                "--33332232233322332322222222222233222333322--",
                "--22333333333333223222222111113332223322222--",
                "-2333222333222233223232220011111010221011222-",
                "100010100000010000100010001101111011001110---",
                "-101000101001-----000000-----11010000000-----",
                "--000000000--------000----------00000--------",
            ],
        },

    ],

    //spike sprite
    "spikeBlock": [

        {

            pixelSize: 2,

            colors: {

                //shades of grey
                "0": color(180),
                "1": color(160),
                "2": color(140),
                "3": color(120),
                "4": color(100),
                "5": color(80),

            },

            data: [
                "---------21---------",
                "--------2211--------",
                "-------221100-------",
                "------32211000------",
                "------33211000------",
                "-----3332210000-----",
                "-----3332210000-----",
                "-----3332210000-----",
                "----443332100000----",
                "----444332100000----",
                "----444332100000----",
                "---44433321001100---",
                "---44433321001110---",
                "---44433221000111---",
                "--5444433210011222--",
                "--5554433210012222--",
                "--5554433210012222--",
                "-555444332100112222-",
                "-555444332111112222-",
                "-555444332111112222-",
            ],
        },

    ],

    //health sprite
    "healthBlock": [

        {

            pixelSize: 2,

            colors: {

                //shades of red
                "0": color(250, 50, 50),
                "1": color(240, 0, 0),
                "2": color(230, 0, 0),
                "3": color(220, 0, 0),
                "4": color(210, 0, 0),
                "5": color(200, 0, 0),

                //yellow twinkle
                "6": color(240, 255, 178)

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---1111------1111---",
                "--210011----110612--",
                "-22000011--11066622-",
                "33200000111100060233",
                "33311000000000011333",
                "44422100000000122444",
                "-444332100001233444-",
                "--4443332112333444--",
                "---44444333344444---",
                "----444443344444----",
                "-----5554444555-----",
                "------55544555------",
                "-------555555-------",
                "--------5555--------",
                "---------55---------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //shades of red
                "0": color(250, 50, 50),
                "1": color(240, 0, 0),
                "2": color(230, 0, 0),
                "3": color(220, 0, 0),
                "4": color(210, 0, 0),
                "5": color(200, 0, 0),

                //yellow twinkle
                "6": color(240, 255, 178)

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---1111------1161---",
                "--210011----110612--",
                "-22000011--11666662-",
                "33200000111100060233",
                "33311000000000061333",
                "44422100000000122444",
                "-444332100001233444-",
                "--4443332112333444--",
                "---44444333344444---",
                "----444443344444----",
                "-----5554444555-----",
                "------55544555------",
                "-------555555-------",
                "--------5555--------",
                "---------55---------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //shades of red
                "0": color(250, 50, 50),
                "1": color(240, 0, 0),
                "2": color(230, 0, 0),
                "3": color(220, 0, 0),
                "4": color(210, 0, 0),
                "5": color(200, 0, 0),

                //yellow twinkle
                "6": color(240, 255, 178)

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---1111------1111---",
                "--210011----110012--",
                "-22000011--11000002-",
                "33200000111100000233",
                "33311000000000011333",
                "44422100000000122444",
                "-444332100001233444-",
                "--4443332112333444--",
                "---44444333344444---",
                "----444443344444----",
                "-----5554444555-----",
                "------55544555------",
                "-------555555-------",
                "--------5555--------",
                "---------55---------",
            ],
        },

    ],

    //enemy sprite
    "enemy": [

        {

            pixelSize: 2,

            colors: {

                //oranges
                "0": color(227, 117, 0),
                "1": color(219, 113, 0),
                "2": color(201, 101, 0),
                "3": color(171, 86, 0),

                //browns
                "4": color(143, 102, 57),
                "5": color(122, 87, 49),
                "6": color(105, 75, 43),

                //whites
                "7": color(224, 224, 224),
                "8": color(194, 194, 194),

                //black
                "9": color(18, 18, 18),

            },

            data: [
                "--------------------",
                "--------------------",
                "-----------3---3----",
                "----------33--33----",
                "----------333-333----",
                "---------000000000--",
                "11-----000000000111-",
                "-11---00000000011111",
                "-1111111117111111711",
                "-1111111177971177971",
                "-1111111188981188981",
                "-1111111118811118811",
                "-1111111111111111111",
                "--22222222222552222-",
                "--22222222222555222-",
                "---233333333333332--",
                "---33333333333333---",
                "---444----444-------",
                "-----4554---4554----",
                "----566665-566665---",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //oranges
                "0": color(227, 117, 0),
                "1": color(219, 113, 0),
                "2": color(201, 101, 0),
                "3": color(171, 86, 0),

                //browns
                "4": color(143, 102, 57),
                "5": color(122, 87, 49),
                "6": color(105, 75, 43),

                //whites
                "7": color(224, 224, 224),
                "8": color(194, 194, 194),

                //black
                "9": color(18, 18, 18),

            },

            data: [
                "--------------------",
                "-----------3---3----",
                "----------33--33----",
                "----------333-333----",
                "---------000000000--",
                "11-----000000000111-",
                "-11---00000000011111",
                "-1111111117111111711",
                "-1111111177971177971",
                "-1111111188981188981",
                "-1111111118811118811",
                "-1111111111111111111",
                "--22222222222552222-",
                "--22222222222555222-",
                "---233333333333332--",
                "---33333333333333---",
                "---44-----44--------",
                "---4554---4554------",
                "--566665-566665-----",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //oranges
                "0": color(227, 117, 0),
                "1": color(219, 113, 0),
                "2": color(201, 101, 0),
                "3": color(171, 86, 0),

                //browns
                "4": color(143, 102, 57),
                "5": color(122, 87, 49),
                "6": color(105, 75, 43),

                //whites
                "7": color(224, 224, 224),
                "8": color(194, 194, 194),

                //black
                "9": color(18, 18, 18),

            },

            data: [
                "----------33--33----",
                "----------333-333---",
                "---------000000000--",
                "11-----000000000111-",
                "-11---00000000011111",
                "-1111111117111111711",
                "-1111111177971177971",
                "-1111111188981188981",
                "-1111111118811118811",
                "-1111111111111111111",
                "--22222222222552222-",
                "--22222222222555222-",
                "---233333333333332--",
                "---33333333333333---",
                "---44-----44--------",
                "--4554---4554-------",
                "-566665-566665------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //oranges
                "0": color(227, 117, 0),
                "1": color(219, 113, 0),
                "2": color(201, 101, 0),
                "3": color(171, 86, 0),

                //browns
                "4": color(143, 102, 57),
                "5": color(122, 87, 49),
                "6": color(105, 75, 43),

                //whites
                "7": color(224, 224, 224),
                "8": color(194, 194, 194),

                //black
                "9": color(18, 18, 18),

            },

            data: [
                "-----------3---3----",
                "----------33--33----",
                "----------333-333----",
                "---------000000000--",
                "11-----000000000111-",
                "-11---00000000011111",
                "-1111111117111111711",
                "-1111111177971177971",
                "-1111111188981188981",
                "-1111111118811118811",
                "-1111111111111111111",
                "--22222222222552222-",
                "--22222222222555222-",
                "---233333333333332--",
                "---33333333333333---",
                "---44-----44--------",
                "---4554---4554------",
                "--566665-566665-----",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //oranges
                "0": color(227, 117, 0),
                "1": color(219, 113, 0),
                "2": color(201, 101, 0),
                "3": color(171, 86, 0),

                //browns
                "4": color(143, 102, 57),
                "5": color(122, 87, 49),
                "6": color(105, 75, 43),

                //whites
                "7": color(224, 224, 224),
                "8": color(194, 194, 194),

                //black
                "9": color(18, 18, 18),

            },

            data: [
                "--------------------",
                "-----------3---3----",
                "----------33--33----",
                "----------333-333----",
                "---------000000000--",
                "11-----000000000111-",
                "-11---00000000011111",
                "-1111111117111111711",
                "-1111111177971177971",
                "-1111111188981188981",
                "-1111111118811118811",
                "-1111111111111111111",
                "--22222222222552222-",
                "--22222222222555222-",
                "---233333333333332--",
                "---33333333333333---",
                "---44-----44--------",
                "----4554---4554-----",
                "---566665-566665----",
                "--------------------",
            ],
        },

    ],

    //bounce block sprite
    "bounceBlock": [

        {

            pixelSize: 2,

            colors: {

                //yellows
                "0": color(227, 223, 0),
                "1": color(179, 170, 0),

                //black
                "9": color(255, 224, 66),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "00000000000000000000",
                "11111111111111111111",
                "----99--------99----",
                "-----99------99-----",
                "------99----99------",
                "-------99--99-------",
                "--------9999--------",
                "--------9999--------",
                "-------99--99-------",
                "------99----99------",
                "-----99------99-----",
                "----99--------99----",
                "---99----------99---",
                "00000000000000000000",
                "11111111111111111111",
            ],
        },

    ],

    //pixel font
    "text": [

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#####",
                "#---#",
                "#####",
                "#---#",
                "#---#",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "####-",
                "#---#",
                "####-",
                "#---#",
                "####-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-###-",
                "#---#",
                "#----",
                "#---#",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "####-",
                "#---#",
                "#---#",
                "#---#",
                "####-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#####",
                "#----",
                "###--",
                "#----",
                "#####",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#####",
                "#----",
                "###--",
                "#----",
                "#----",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-###-",
                "#----",
                "#--##",
                "#---#",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#---#",
                "#---#",
                "#####",
                "#---#",
                "#---#",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#####",
                "--#--",
                "--#--",
                "--#--",
                "#####",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "--###",
                "---#-",
                "---#-",
                "#--#-",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-#--#",
                "-#-#-",
                "-##--",
                "-#-#-",
                "-#--#",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-#---",
                "-#---",
                "-#---",
                "-#---",
                "-####",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-###-",
                "#-#-#",
                "#-#-#",
                "#-#-#",
                "#-#-#",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#---#",
                "##--#",
                "#-#-#",
                "#--##",
                "#---#",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-###-",
                "#---#",
                "#---#",
                "#---#",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "####-",
                "#---#",
                "####-",
                "#----",
                "#----",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-###-",
                "#---#",
                "#---#",
                "#--#-",
                "-####",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "####-",
                "#---#",
                "####-",
                "#--#-",
                "#---#",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-###-",
                "#----",
                "-###-",
                "----#",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#####",
                "--#--",
                "--#--",
                "--#--",
                "--#--",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#---#",
                "#---#",
                "#---#",
                "#---#",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#---#",
                "#---#",
                "#---#",
                "-#-#-",
                "--#--",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#---#",
                "#---#",
                "#-#-#",
                "#-#-#",
                "-#-#-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#---#",
                "-#-#-",
                "--#--",
                "-#-#-",
                "#---#",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#---#",
                "-#-#-",
                "--#--",
                "--#--",
                "--#--",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#####",
                "---#-",
                "--#--",
                "-#---",
                "#####",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#----",
                "#----",
                "#----",
                "-----",
                "#----",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-----",
                "-----",
                "-----",
                "-#---",
                "#----",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#----",
                "-#---",
                "#----",
                "-----",
                "#----",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#----",
                "-----",
                "-----",
                "-----",
                "#----",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "---#-",
                "---#-",
                "--#--",
                "-#---",
                "-#---",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-#-#-",
                "-#-#-",
                "-----",
                "-----",
                "-----",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-----",
                "-----",
                "-----",
                "-----",
                "-----",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-###-",
                "#---#",
                "#---#",
                "#---#",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "--#--",
                "-##--",
                "--#--",
                "--#--",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-###-",
                "#---#",
                "---#-",
                "--#--",
                "#####",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-###-",
                "#---#",
                "--##-",
                "#---#",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#--#-",
                "#--#-",
                "#####",
                "---#-",
                "---#-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#####",
                "#----",
                "-###-",
                "----#",
                "####-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-####",
                "#----",
                "####-",
                "#---#",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#####",
                "----#",
                "---#-",
                "--#--",
                "-#---",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-###-",
                "#---#",
                "-###-",
                "#---#",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-###-",
                "#---#",
                "-####",
                "----#",
                "-###-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "#--#-",
                "---#-",
                "--#--",
                "-#---",
                "-#--#",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-----",
                "-----",
                "-----",
                "-----",
                "#----",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "--#--",
                "-#---",
                "-----",
                "-----",
                "-----",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-----",
                "-----",
                "-###-",
                "-----",
                "-----",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "---#-",
                "--#--",
                "-#---",
                "--#--",
                "---#-",
            ],

        },

        {

            pixelSize: 4,

            colors: {
                "#": color(0),
            },

            data: [
                "-#---",
                "--#--",
                "---#-",
                "--#--",
                "-#---",
            ],

        },

    ],

    //toxic fog
    "toxicFog": [

        {

            pixelSize: 2,

            colors: {

                //greens
                "1": color(127, 237, 121, 50),
                "2": color(127, 237, 121, 65),
                "3": color(127, 237, 121, 80),
                "4": color(127, 237, 121, 95),

            },

            data: [
                "44444444111122334444",
                "44333311111111123344",
                "44221111111111111234",
                "43111111111111111124",
                "42111111111111111123",
                "31111111111111111113",
                "21111111111111111112",
                "21111111111111111111",
                "11111111111111111111",
                "11111111111111111111",
                "11111111111111111111",
                "11111111111111111111",
                "11111111111111111111",
                "11111111111111111111",
                "11111111111111111111",
                "11111111111111111111",
                "11111111111111111111",
                "11111111111111111112",
                "21111111111111111123",
                "21111111111111111234",
                "31111111111111111234",
                "32111111111111112334",
                "44332111111111112344",
                "44444211111112244444",
                "44444431133344444444",
            ],
        },

    ],

    //lava sprite
    "lava": [

        {

            pixelSize: 20,

            colors: {

                //reds
                "1": color(255, 55, 0),
                "2": color(255, 94, 0),
                "3": color(255, 221, 0),
                "4": color(209, 14, 0),

            },

            data: [
                "22------111---1221--",
                "3111-222323212323212",
                "22331332121232244343",
                "12122123122321123112",
                "12243412343242143433",
                "12434232143232424242",
                "12434324213214242131",
                "43231243234124324143",
                "31232331231342341232",
                "34123123132412232314",
                "23412423123243423314",
                "32342343321324132342",
                "12423424213344123234",
                "12242324124232242312",
                "21332324123414123424",
                "42131242123232232134",
                "12421234213423122323",
                "43321241232331421321",
                "12423432442323232232",
                "31234123242132324213",
            ],
        },

        {

            pixelSize: 20,

            colors: {

                //reds
                "1": color(255, 55, 0),
                "2": color(255, 94, 0),
                "3": color(255, 221, 0),
                "4": color(209, 14, 0),

            },

            data: [
                "-322-311-----312----",
                "312123231---21313231",
                "24132124323423423131",
                "12423423423123234123",
                "12341231234123123423",
                "12344244423323124221",
                "42313242123412324242",
                "43121232324231234123",
                "12343413242342231231",
                "42324123123341233423",
                "12342323232423423423",
                "42312321423313421242",
                "12324213423423123421",
                "23424231242132421324",
                "34232321243231421313",
                "42132412321211234442",
                "12442412323214323123",
                "12342323142314413322",
                "42312342324233312421",
                "42133141241421324233",
            ],
        },

        {

            pixelSize: 20,

            colors: {

                //reds
                "1": color(255, 55, 0),
                "2": color(255, 94, 0),
                "3": color(255, 221, 0),
                "4": color(209, 14, 0),

            },

            data: [
                "311----113---312--14",
                "2312--23122312312-31",
                "12423124423132423123",
                "12341312424232422312",
                "42321242312421321344",
                "42132412123241231234",
                "23413224124124414242",
                "21342332142312324131",
                "42321212242423242123",
                "12324123124232134231",
                "42323234213123412342",
                "42412323122324232411",
                "23142321322312324412",
                "24231223411241232242",
                "24423231223213142124",
                "42312123412323423231",
                "12341213421342323122",
                "22322312413232124412",
                "42324213232412323412",
                "42132212342131231231",
            ],
        },

    ],

    //title sprite
    "title": [

        {

            pixelSize: 5,

            colors: {

                //blacks
                "1": color(0, 0, 0),
                "2": color(38, 38, 38),
                "3": color(82, 82, 82),
                "4": color(145, 145, 145),

            },

            data: [
                "-------------------------------------------------------------------",
                "---23344--44333--23--34-33344--------------------------------------",
                "--111233-1311114-23--34-21112--------------------------------------",
                "--11-----23---13-23--34-22-----------------------------------------",
                "--12-----23---13-12--23-23-----------------------------------------",
                "---2344--1111113-12--23-22334--121-2-1-123-------------------------",
                "---11224-11---14-12--23-11112---2--133-21--------------------------",
                "------23-12---13-11--22-11------1--2-2-321-------------------------",
                "------23-12---12--1112--12-----------------------------------------",
                "--433212-12---13--1212--12234--------------------------------------",
                "--22222--12---13---11---12112--------------------------------------",
                "-------------------------------------------------------------------",
                "-------------------------------------------------------------------",
                "-------------------------------------------------------------------",
                "-24---34-34----24-22333-23--34-3344-33444---23334-3344------------",
                "-14---24-224---24--223--23--34-2112-211124-111123-2112------------",
                "-14---24-2213--24--233--23--34-21---22--13-11-----21--------------",
                "-13---13-21-2--24--233--12--23-22---22--23-12-----22--------------",
                "-13---13-21-13-13--133--12--23-22---23--23-13-----22--------------",
                "-13---13-21-12-13--133--12--23-1234-21112---2234--1234------------",
                "-12---12-21-12-13--133--12--22-1112-211-----12224-1112------------",
                "-22---12-21-12-13--133--12--22-11---1112-------23-11--------------",
                "-22---12-12--1-12--133--11--22-12---12-34------23-12--------------",
                "-22---12-12--2112--123---1221--12---12-23------23-12--------------",
                "--23211--13---112--122---1121--1223-13-23---32112-1223------------",
                "---111---13----11-11111---11---1111-13-23---2111--1111------------",
                "-------------------------------------------------------------------",
            ],
        },

    ],

    //lab sprite
    "lab": [

        {

            pixelSize: 5,

            colors: {

                //whites
                "1": color(240, 240, 240),
                "2": color(224, 224, 224),
                "3": color(201, 201, 201),
                "4": color(168, 168, 168),

                //blues
                "5": color(70, 135, 240),
                "6": color(67, 127, 224),
                "7": color(59, 117, 204),

                //blacks
                "8": color(61, 61, 61),
                "9": color(94, 94, 94),

            },

            data: [
                "-------8989898989898989898989898989898989898989898989898989-------",
                "------989898989898989898989898989898989898989898989898989898------",
                "-----89898989898989898989898989898989898989898989898989898989-----",
                "----9898989898989898989898989898989898989898989898989898989898----",
                "---898989898989898989898989898989898989898989898989898989898989---",
                "--98989898989898989898989898989898989898989898989898989898989898--",
                "-8989898989898989898989898989898989898989898989898989898989898989-",
                "989898989898989898989898989898989898989898989898989898989898989898",
                "-1111111111111111111111111111111111111111111111111111111111111111-",
                "-1111111111111111111111111111111111111111111111111111111111111111-",
                "-1111111111111111111111111111111111111111111111111111111111111111-",
                "-1111777777777771111111111111111111111111111111111111111111111112-",
                "-1111755555555571111111115555555555555511111111111111111111111111-",
                "-1111655565565571111111115555555555555511111111111111114444411111-",
                "-1211655656555561111111115555555559555511111111111111114444311122-",
                "-2111655665555571111111115555555599955511111333331111114344411112-",
                "-2211655565655571111111115555555995555511113333333111114444311122-",
                "-2211755556658561111111115555555595555511133311188111114444411122-",
                "-2111755556659571111111115555555555555511133111898811111111111122-",
                "-2211756555658571111111114444444444444411133111898811111111111121-",
                "-2211755556556571111111111111111111111111133111898818888888888122-",
                "-2211655556555561111111111111111111111111133111898819999999999822-",
                "-4444555555555554498899999444444433444434433443898848888888888834-",
                "-4434555555555554498899999444344334444444433444898838888888888444-",
            ],
        },

    ],

    //asteroid sprite
    "asteroid": [{

        pixelSize: 2,

        colors: {

            //greys
            "0": color(158, 158, 158),
            "1": color(186, 186, 186),
            "2": color(138, 138, 138),
            "3": color(122, 122, 122),
            "4": color(94, 94, 94),

        },

        data: [
            "----110000----------",
            "-000111221100000----",
            "01121214211112110---",
            "0112233431233112000-",
            "-1341234334441334310",
            "-1343213113332444310",
            "-1143134112231234430",
            "--111341122331221330",
            "--01134441214431211-",
            "--02134432213443211-",
            "-034413312344321112-",
            "0144313312342133310-",
            "03432343311213443110",
            "02313444432134444310",
            "11121344432213344310",
            "--11123321233333321-",
            "----00223344443121--",
            "-----0011223232221--",
            "---------00022220---",
            "-----------00010----",
        ],
    }, ],

    //unlock sprite
    "unlockBlock": [{

            pixelSize: 2,

            colors: {

                //purples
                "0": color(255, 102, 247),
                "1": color(255, 0, 238),
                "2": color(168, 0, 157),
                "3": color(138, 0, 129),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---2222-------------",
                "--211112------------",
                "-122--231-----------",
                "-12----311111111111-",
                "-12----322233223322-",
                "-122--232----21--21-",
                "--211112-----21--21-",
                "---2222------21--21-",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //purples
                "0": color(255, 102, 247),
                "1": color(255, 0, 238),
                "2": color(168, 0, 157),
                "3": color(138, 0, 129),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---2222-------------",
                "--211112------------",
                "-122--231-----------",
                "-12----311111111111-",
                "-12----322233223322-",
                "-122--232----21--21-",
                "--211112-----21--21-",
                "---2222-------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //purples
                "0": color(255, 102, 247),
                "1": color(255, 0, 238),
                "2": color(168, 0, 157),
                "3": color(138, 0, 129),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---2222-------------",
                "--211112------------",
                "-122--231-----------",
                "-12----311111111111-",
                "-12----322233223322-",
                "-122--232----21--21-",
                "--211112------------",
                "---2222-------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //purples
                "0": color(255, 102, 247),
                "1": color(255, 0, 238),
                "2": color(168, 0, 157),
                "3": color(138, 0, 129),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---2222-------------",
                "--211112------------",
                "-122--231-----------",
                "-12----311111211121-",
                "-12----322233213321-",
                "-122--232-----------",
                "--211112------------",
                "---2222-------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //purples
                "0": color(255, 102, 247),
                "1": color(255, 0, 238),
                "2": color(168, 0, 157),
                "3": color(138, 0, 129),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---2222-------------",
                "--211112------------",
                "-122--231----21--21-",
                "-12----311111211121-",
                "-12----322233333333-",
                "-122--232-----------",
                "--211112------------",
                "---2222-------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //purples
                "0": color(255, 102, 247),
                "1": color(255, 0, 238),
                "2": color(168, 0, 157),
                "3": color(138, 0, 129),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---2222-------------",
                "--211112-----21--21-",
                "-122--231----21--21-",
                "-12----311111111111-",
                "-12----322233333333-",
                "-122--232-----------",
                "--211112------------",
                "---2222-------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //purples
                "0": color(255, 102, 247),
                "1": color(255, 0, 238),
                "2": color(168, 0, 157),
                "3": color(138, 0, 129),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---2222------21--21-",
                "--211112-----21--21-",
                "-122--231----21--21-",
                "-12----311111111111-",
                "-12----322233333333-",
                "-122--232-----------",
                "--211112------------",
                "---2222-------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },
    ],

    //vanish sprite
    "vanishBlock": [{

        pixelSize: 2,

        colors: {

            //purples
            "0": color(255, 102, 247),
            "1": color(255, 0, 238),
            "2": color(168, 0, 157),
            "3": color(138, 0, 129),
            "4": color(110, 0, 105),

        },

        data: [
            "---33333333333333---",
            "--3222222222222223--",
            "-320000000000000023-",
            "32110000000000000023",
            "32221111111111100023",
            "32222222222222210023",
            "32222222222222210023",
            "32222222222222210023",
            "32222222444222210023",
            "32222222444222210023",
            "32222222444222210023",
            "32222222242222210023",
            "32222222444222210023",
            "32222224444422210023",
            "32222222222222210023",
            "32222222222222210023",
            "32222222222222221023",
            "-322222222222222123-",
            "--3222222222222223--",
            "---33333333333333---",
        ],
    }, ],

    //secret sprite
    "secretBlock": [{

            pixelSize: 2,

            colors: {

                //pinks
                "0": color(255, 46, 133),
                "1": color(199, 0, 90),
                "2": color(230, 0, 104),
                "3": color(255, 61, 152),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "-------333333-------",
                "------32111123------",
                "-----3211111123-----",
                "----321110001123----",
                "---32111001001123---",
                "---32111011001123---",
                "---32111110011123---",
                "---32111100111123---",
                "---32111111111123---",
                "---32111100111123---",
                "----321110011123----",
                "-----3211111123-----",
                "------32111123------",
                "-------333333-------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //pinks
                "0": color(255, 46, 133),
                "1": color(199, 0, 90),
                "2": color(230, 0, 104),
                "3": color(255, 61, 152),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------3333--------",
                "-------321123-------",
                "------32111123------",
                "-----3211000123-----",
                "----321100100123----",
                "----321101100123----",
                "----321111001123----",
                "----321110011123----",
                "----321111111123----",
                "----321110011123----",
                "-----3211001123-----",
                "------32111123------",
                "-------321123-------",
                "--------3333--------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //pinks
                "0": color(255, 46, 133),
                "1": color(199, 0, 90),
                "2": color(230, 0, 104),
                "3": color(255, 61, 152),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "---------33---------",
                "--------3223--------",
                "-------321123-------",
                "------32100023------",
                "-----3210010023-----",
                "-----3210110023-----",
                "-----3211100123-----",
                "-----3211001123-----",
                "-----3211111123-----",
                "-----3211001123-----",
                "------32100123------",
                "-------321123-------",
                "--------3223--------",
                "---------33---------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //pinks
                "0": color(255, 46, 133),
                "1": color(199, 0, 90),
                "2": color(230, 0, 104),
                "3": color(255, 61, 152),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---------33---------",
                "--------3223--------",
                "-------320123-------",
                "------32100023------",
                "------32011023------",
                "------32110023------",
                "------32110123------",
                "------32111123------",
                "------32100123------",
                "-------320023-------",
                "--------3223--------",
                "---------33---------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //pinks
                "0": color(255, 46, 133),
                "1": color(199, 0, 90),
                "2": color(230, 0, 104),
                "3": color(255, 61, 152),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "---------3----------",
                "---------33---------",
                "--------3223--------",
                "-------320123-------",
                "-------320123-------",
                "-------321023-------",
                "-------320123-------",
                "-------321123-------",
                "-------320123-------",
                "--------3023--------",
                "---------22---------",
                "----------3---------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //pinks
                "0": color(255, 46, 133),
                "1": color(199, 0, 90),
                "2": color(230, 0, 104),
                "3": color(255, 61, 152),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "----------3---------",
                "---------33---------",
                "---------33---------",
                "--------3003--------",
                "--------3003--------",
                "--------3103--------",
                "--------3013--------",
                "--------3113--------",
                "--------3013--------",
                "---------33---------",
                "---------22---------",
                "---------3----------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //pinks
                "0": color(255, 46, 133),
                "1": color(199, 0, 90),
                "2": color(230, 0, 104),
                "3": color(255, 61, 152),

            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
                "----------3---------",
                "----------3---------",
                "---------33---------",
                "---------33---------",
                "---------33---------",
                "---------33---------",
                "---------33---------",
                "---------33---------",
                "---------33---------",
                "---------33---------",
                "---------2----------",
                "---------3----------",
                "--------------------",
                "--------------------",
                "--------------------",
                "--------------------",
            ],
        },
    ],

    //invisible sprite (blank)
    "invisibleBlock": [

        {

            pixelSize: 2,

            colors: {},

            data: [
                "--------------------",
            ],
        },
    ],

    //plant sprite
    "plantDecor": [

        {

            pixelSize: 2,

            colors: {

                //greens
                "0": color(0, 189, 60),
                "1": color(0, 158, 50),
                "2": color(0, 102, 31),

                //pinks
                "3": color(163, 116, 68),
                "4": color(110, 78, 48),
            },

            data: [
                "--------------------",
                "--------------------",
                "--------------------",
                "-----------12-------",
                "----------012-------",
                "----------012-------",
                "---------112--------",
                "---------33---------",
                "---------4----------",
                "-----00--4----------",
                "----1004-4---00-----",
                "---2222-44--0111----",
                "--------44--32222---",
                "--------34-3--------",
                "--------3433--------",
                "----0033444---------",
                "---1100-444---------",
                "---222--34----------",
                "--------34----------",
                "--------34----------",
            ],
        },
    ],

    //shrub sprite
    "shrubDecor": [

        {

            pixelSize: 2,

            colors: {

                //greens
                "0": color(0, 207, 138),
                "1": color(6, 194, 134),
                "2": color(5, 166, 110),

                //brown
                "3": color(135, 104, 78),
                "4": color(102, 80, 61),
            },

            data: [
                "--------------------",
                "--------------------",
                "--------1021--------",
                "------1220111000----",
                "----1210201010110---",
                "---021120111210111--",
                "---011201102120111--",
                "--10121112012010011-",
                "-210111220210202121-",
                "-111022202022221202-",
                "--1122020122--32222-",
                "--222-322-33--43----",
                "--333-34--44-433----",
                "---44343--34-444----",
                "-----3343434-34-----",
                "--------4444-34-----",
                "---------44444------",
                "----------344-------",
                "---------3334-------",
                "-------3333334------",
            ],
        },
    ],

    //mountain background
    "mountains": [

        {

            pixelSize: 4,

            colors: {

                //gray
                "3": color(151, 148, 161),
                "2": color(161, 134, 161),
                "1": color(143, 124, 143),
                "0": color(124, 121, 138),

                //green
                "4": color(9, 186, 124),
                "5": color(14, 173, 115),
                "6": color(8, 158, 103),

            },

            data: [
                "----------------------------------------------------------------------------------------------------",
                "----------------------------------------------------------------------------------------------------",
                "----------------------------------------------------------------------------------------------------",
                "----------------------------------11----------------------------------------------------------------",
                "---------------------------------12232--------------------------------------------------------------",
                "-------------------------------1011113122-----------------------------------------------------------",
                "------------------------------0120133123321---------------------------------------------------------",
                "-----------------------------010001222312332--------------------------------------------------------",
                "---------------------------0012020212322321312--------------11--------------------------------------",
                "-------------------------00120210132123213232321-----------0331-------------------------------------",
                "------------------------01201101001321223232121321-------001332-------------------------------------",
                "------------------------011102120021311132121322331---1201011222------------------------------------",
                "-----------------------01101011101123212132132111231-010032223322------10---------------------------",
                "---------------------001010001010022332112232112112001001223323122---10110--------------------------",
                "--------------------0010100010101022312321312312312101023222212212210001230001----------------------",
                "-----------------000101110100101011212123123213213110121321323212210023123222000--------------------",
                "---------------00111010101110101001221232132132131002131231231231200112323111221-----00-------------",
                "-------------00110110100101011101020212323232323210132323213232110000312231222210---0120------------",
                "-------------0101010001010111010012312323213213232132321312312310012312233223211200011230-----------",
                "------------0101001010010101010100103123213123213213212323223123211231231323212312232111312---------",
                "---------00010101101010010100000011202132131232312321312321312323131231232312323233232123110--------",
                "-------000101011010010010010001000102223123132212321232312323213221264313123123231231231231200------",
                "-----00010100010101010100010101000102022213232312323213212323213231654651232323132323232333220------",
                "--0001111056001054100100101000010111010212323123123213213123123213556564553123123123122231216600----",
                "1245210134566166544421025660550120120122546564402012014450210550565645444552010210565201015666602010",
                "4565400465656565465421146564565405400054656546540005645465654656546564565465400165654655546565465645",
                "4564565465645656546565065465456546565456455645645606456546545565465454555564560566644564555564556544",
                "4656454654545455545454545454544545565564656465465464555654445656546456546456456544545454656456456456",
                "4565465656656565664565456565445655656564566456546456556456456546546545654565645645654654564565465466",
                "6546565665456566546546565465645656565645645654645654645655645564565565646564566645465466564456456456",
                "4565656565645654654656565665565464655645645456456464656445645665456456645456564456456654565464656464",
                "4565645654565464565465654645645645654654654665545464565464564564565464565645654645645645654654654646",
                "4565465645656565656566465654656565465465656564654654656546656564655645654656546565465465645656546565",
                "6565645465465644566544546656546456546546546546565465465645646556564654656546546565465465654654654654",
                "6564546545465454565465465654466556545544554544554545454545454544565454545654646465465464564644565464",
                "4656454654545455545454545454544545565564656465465464555654445656546456546456456544545454656456456456",
                "6564656456456546456465654656456546456456564654645654646564645654656456456456564565445656544546465446",
                "6544455565645546454545455445454545654545454545454654564545454556545456445565665544545456655454656545",
                "5666554646455654455655454545446544556454556564556546464455565656465565456566554465564654654656456645",
                "4565665456546564565464565646564565465656456546546546565465465465645654654654654645654656546456546646",
                "5656465456556655646546565465644646464654545564464456455454564455455456564656455465465654565645645645",
                "4656454654545455545454545454544545565564656465465464555654445656546456546456456544545454656456456456",
                "6545654645656456646564654654654645654654654654654645654645654654654654654654654645654645654645645654",
                "4656454654545455545454545454544545565564656465465464555654445656546456546456456544545454656456456456",
                "6564546545465454565465465654466556545544554544554545454545454544565454545654646465465464564644565464",
                "4656454654545455545454545454544545565564656465465464555654445656546456546456456544545454656456456456",
                "6564656456456546456465654656456546456456564654645654646564645654656456456456564565445656544546465446",
                "6544455565645546454545455445454545654545454545454654564545454556545456445565665544545456655454656545",
                "5666554646455654455655454545446544556454556564556546464455565656465565456566554465564654654656456645",
                "6564656456456546456465654656456546456456564654645654646564645654656456456456564565445656544546465446",
                "6544455565645546454545455445454545654545454545454654564545454556545456445565665544545456655454656545",
                "5666554646455654455655454545446544556454556564556546464455565656465565456566554465564654654656456645",
                "4565665456546564565464565646564565465656456546546546565465465465645654654654654645654656546456546646",
                "5656465456556655646546565465644646464654545564464456455454564455455456564656455465465654565645645645",
                "4656454654545455545454545454544545565564656465465464555654445656546456546456456544545454656456456456",
                "6545654645656456646564654654654645654654654654654645654645654654654654654654654645654645654645645654",
                "4656454654545455545454545454544545565564656465465464555654445656546456546456456544545454656456456456",
                "6564546545465454565465465654466556545544554544554545454545454544565454545654646465465464564644565464",
                "4656454654545455545454545454544545565564656465465464555654445656546456546456456544545454656456456456",
                "6564656456456546456465654656456546456456564654645654646564645654656456456456564565445656544546465446",
                "6544455565645546454545455445454545654545454545454654564545454556545456445565665544545456655454656545",
                "5666554646455654455655454545446544556454556564556546464455565656465565456566554465564654654656456645",
            ],
        },

    ],

    //beaker sprite
    "beaker": [

        {

            pixelSize: 2,

            colors: {

                //whites
                "0": color(255, 100),
                "1": color(230, 100),
                "2": color(200, 100),
                "3": color(255, 150),

                //blues
                "4": color(0, 128, 255),
                "5": color(4, 114, 217),
                "6": color(7, 97, 181),

            },

            data: [
                "-3333333333333333333333333333-",
                "330000000000000000000000000033",
                "330000000000000000000000000033",
                "-3333333333333333333333333333-",
                "---312222222222222222222223---",
                "---312222222222222222222223---",
                "---312222222222222222222223---",
                "---301111111111111111111203---",
                "---301111111111111111111103---",
                "---301115111111111111111103---",
                "---301115111111511111151103---",
                "---301111115511115115155103---",
                "---301551155455155555544603---",
                "---304455544445544444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306644444444444444446603---",
                "---306644666444444444666603---",
                "---306666666666666666666603---",
                "---300000000000000000000003---",
                "----3333333333333333333333----",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //whites
                "0": color(255, 100),
                "1": color(230, 100),
                "2": color(200, 100),
                "3": color(255, 150),

                //greens
                "4": color(56, 235, 116),
                "5": color(53, 212, 103),
                "6": color(43, 194, 93),

            },

            data: [
                "-3333333333333333333333333333-",
                "330000000000000000000000000033",
                "330000000000000000000000000033",
                "-3333333333333333333333333333-",
                "---312222222222222222222223---",
                "---312222222222222222222223---",
                "---312222222222222222222223---",
                "---301111111111111111111203---",
                "---301111111111111111111103---",
                "---301115111111111111111103---",
                "---301115111111511111151103---",
                "---301111115511115115155103---",
                "---301551155455155555544603---",
                "---304455544445544444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306644444444444444446603---",
                "---306644666444444444666603---",
                "---306666666666666666666603---",
                "---300000000000000000000003---",
                "----3333333333333333333333----",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //whites
                "0": color(255, 100),
                "1": color(230, 100),
                "2": color(200, 100),
                "3": color(255, 150),

                //purples
                "4": color(252, 135, 33),
                "5": color(255, 119, 0),
                "6": color(230, 111, 7),

            },

            data: [
                "-3333333333333333333333333333-",
                "330000000000000000000000000033",
                "330000000000000000000000000033",
                "-3333333333333333333333333333-",
                "---312222222222222222222223---",
                "---312222222222222222222223---",
                "---312222222222222222222223---",
                "---301111111111111111111203---",
                "---301111111111111111111103---",
                "---301115111111111111111103---",
                "---301115111111511111151103---",
                "---301111115511115115155103---",
                "---301551155455155555544603---",
                "---304455544445544444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306444444444444444444603---",
                "---306644444444444444446603---",
                "---306644666444444444666603---",
                "---306666666666666666666603---",
                "---300000000000000000000003---",
                "----3333333333333333333333----",
            ],
        },
    ],

    //chemical sprite
    "chemical": [

        {

            pixelSize: 2,

            colors: {

                //whites
                "0": color(255, 100),
                "1": color(230, 100),
                "2": color(200, 100),
                "3": color(255, 150),

                //blues
                "4": color(0, 128, 255),
                "5": color(4, 114, 217),
                "6": color(7, 97, 181),

            },

            data: [
                "------------------------------",
                "------------------------------",
                "---------333333333333---------",
                "--------30000000000003--------",
                "---------333333333333---------",
                "----------3022222203----------",
                "----------3011111103----------",
                "----------3011111103----------",
                "---------301111111103---------",
                "---------301111111103---------",
                "--------30111111111103--------",
                "--------30111111111103--------",
                "-------3011111114411103-------",
                "-------3011141111111103-------",
                "------306441111441144603------",
                "------306554114554455603------",
                "-----30655554455555555603-----",
                "-----30655555555555555603-----",
                "----3065555555555555555603----",
                "----3065555555555555555603----",
                "---306555555555555555555603---",
                "---306655555666655556665503---",
                "---306666666666666666666603---",
                "---300000000000000000000003---",
                "----3333333333333333333333----",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //whites
                "0": color(255, 100),
                "1": color(230, 100),
                "2": color(200, 100),
                "3": color(255, 150),

                //greens
                "4": color(56, 235, 116),
                "5": color(53, 212, 103),
                "6": color(43, 194, 93),

            },

            data: [
                "------------------------------",
                "------------------------------",
                "---------333333333333---------",
                "--------30000000000003--------",
                "---------333333333333---------",
                "----------3022222203----------",
                "----------3011111103----------",
                "----------3011111103----------",
                "---------301111111103---------",
                "---------301111111103---------",
                "--------30111111111103--------",
                "--------30111111111103--------",
                "-------3011111114411103-------",
                "-------3011141111111103-------",
                "------306441111441144603------",
                "------306554114554455603------",
                "-----30655554455555555603-----",
                "-----30655555555555555603-----",
                "----3065555555555555555603----",
                "----3065555555555555555603----",
                "---306555555555555555555603---",
                "---306655555666655556665503---",
                "---306666666666666666666603---",
                "---300000000000000000000003---",
                "----3333333333333333333333----",
            ],
        },

        {

            pixelSize: 2,

            colors: {

                //whites
                "0": color(255, 100),
                "1": color(230, 100),
                "2": color(200, 100),
                "3": color(255, 150),

                //oranges
                "4": color(252, 135, 33),
                "5": color(255, 119, 0),
                "6": color(230, 111, 7),

            },

            data: [
                "------------------------------",
                "------------------------------",
                "---------333333333333---------",
                "--------30000000000003--------",
                "---------333333333333---------",
                "----------3022222203----------",
                "----------3011111103----------",
                "----------3011111103----------",
                "---------301111111103---------",
                "---------301111111103---------",
                "--------30111111111103--------",
                "--------30111111111103--------",
                "-------3011111114411103-------",
                "-------3011141111111103-------",
                "------306441111441144603------",
                "------306554114554455603------",
                "-----30655554455555555603-----",
                "-----30655555555555555603-----",
                "----3065555555555555555603----",
                "----3065555555555555555603----",
                "---306555555555555555555603---",
                "---306655555666655556665503---",
                "---306666666666666666666603---",
                "---300000000000000000000003---",
                "----3333333333333333333333----",
            ],
        },
    ],
};

//background img
for (var i = 0; i < 100; i++) {

    for (var j = 0; j < 100; j++) {

        fill(lerpColor(backgroundColor, color(255), random(0, 0.2)));
        noStroke();

        rect(i * 4, j * 4, 4, 4);

    }

}

fill(127, 180, 255, 100);
noStroke();

rect(-2, -2, width + 4, height + 4);

var backgroundImg = get();

background(255);

//background img
for (var i = 0; i < 100; i++) {

    for (var j = 0; j < 100; j++) {

        fill(lerpColor(color(180), color(255), random(0, 0.2)));
        noStroke();

        rect(i * 4, j * 4, 4, 4);

    }

}

var darkBackgroundImg = get();

var imageKeys = Object.keys(images);
var loadNum = 0;

//enemy object
var Enemy = function(x, y, vel, dropped) {

    //position
    this.x = x;
    this.y = y;

    //velocity
    this.velX = vel || 2.5;
    this.velY = 0;

    this.accY = 0;

    this.dropped = dropped;
    this.onGround = false;

    this.sprite = 0;

    this.enemy = true;
    this.health = 1;
    this.hit = 0;

    this.dead = false;
    this.deadTimer = 100;

    //update
    this.update = function() {

        if (!this.dead) {

            this.hit = lerp(this.hit, 0, 0.1);
            this.hpDisplay = lerp(this.hpDisplay, this.health, 0.1);
            this.healthTimer--;

            //previous position
            this.prevX = this.x;
            this.prevY = this.y;

            /* X movement */

            //move
            if (this.onGround || !this.dropped) {

                this.x += this.velX;

                //collisions
                for (var i = blocks.length - 1; i >= 0; i--) {

                    //shortcut
                    var b = blocks[i];

                    //if collided
                    if (b.collide(this, blockInfo[b.type].offset) && b.type !== "plant" && b.type !== "shrub" && b.type !== "cave") {
                        blockInfo[b.type].reaction.x(this, b, i);
                        this.velX *= -1;
                    }

                }

            }

            /* Y movement */

            //gravity
            this.accY = gravity;

            //accelerate
            this.velY += this.accY;

            //constrain to terminal velocity
            this.velY = min(this.velY, terminalVel);

            //move
            this.y += this.velY;

            //reset acceleration
            this.accY = 0;

            //y collisions
            for (var i = blocks.length - 1; i >= 0; i--) {

                /* Shortcut */
                var b = blocks[i];

                /* If touching block */
                if (b.collide(this, blockInfo[b.type].offset) && b.type !== "plant" && b.type !== "shrub" && b.type !== "cave") {
                    blockInfo[b.type].reaction.y(this, b, i);
                    this.onGround = true;
                }

            }

        } else {
            this.deadTimer--;
        }


    };

    //display
    this.display = function() {

        if (frameCount % 8 === 1 && !this.dead) {
            this.sprite++;

            if (this.sprite > images.enemy.length - 1) {
                this.sprite = 0;
            }
        }

        if (this.velX > 0) {
            image(images.enemy[this.sprite], this.x + playerSize / 2, this.y + playerSize / 2 + this.hit / 2, playerSize, playerSize - this.hit);
        } else {
            pushMatrix();
            translate(this.x + playerSize / 2, this.y + playerSize / 2);
            scale(-1, 1);
            image(images.enemy[this.sprite], 0, this.hit / 2, playerSize, playerSize - this.hit);
            popMatrix();
        }

    };

    //collide
    this.collide = function(that, offset) {
        return that.x + playerSize > this.x &&
            that.x < this.x + playerSize &&
            that.y + playerSize > this.y + offset &&
            that.y < this.y + playerSize;
    };

    //if on screen
    this.onScreen = function() {
        return this.x + playerSize >= cam.x &&
            this.x <= cam.x + width &&
            this.y + playerSize + 50 >= cam.y &&
            this.y - playerSize <= cam.y + height;
    };

};

var Asteroid = function(x, y, rot, speed) {

    //position
    this.x = x;
    this.y = y;

    //rot
    this.rot = rot;
    this.rotD = 0;

    //speed
    this.speed = speed;

    //draw
    this.draw = function() {

        //move
        this.x += cos(this.rot) * this.speed;
        this.y += sin(this.rot) * this.speed;

        this.speed *= 1.01;

        this.rotD += 3;

        //display
        pushMatrix();

        translate(this.x, this.y);
        rotate(this.rotD);

        image(images.asteroid[0], 0, 0);

        popMatrix();

    };

    //gone
    this.gone = function() {
        return this.y >= cam.y + height + 50;
    };

    //collide
    this.collide = function(x, y, r) {
        return dist(x, y, this.x, this.y) < 25 + r;
    };

};

var Rect = function(x, y, sized, rot, speed, fillCol, button) {

    //position
    this.x = x;
    this.y = y;

    //rot
    this.rot = rot;

    //speed
    this.speed = speed;

    //fade
    this.fade = 255;

    //size
    this.size = sized;

    //fill
    this.fill = fillCol;

    //draw
    this.draw = function() {

        //move
        this.x += cos(this.rot) * this.speed;
        this.y += sin(this.rot) * this.speed;

        //fade
        this.fade -= 3;

        //display
        fill(this.fill, this.fade);
        noStroke();

        rect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);

    };

    //gone
    this.gone = function() {
        return this.fade <= 0;
    };

};

//player object
var Player = function(x, y) {

    //position
    this.x = x;
    this.y = y;

    //velocity
    this.velX = 0.00000000001;
    this.velY = 0;

    //acceleration
    this.accX = 0;
    this.accY = 0;

    //dead
    this.dead = false;

    //health
    this.health = 3;
    this.maxHealth = 3;
    this.healthTimer = 0;
    this.hpDisplay = 0;

    //oxygen
    this.o2 = 100;
    this.maxO2 = 100;

    //speed
    this.speed = 3.4;

    this.xInvert = false;

    this.time = 0;

    //jump
    this.jump = false;
    this.jumpHeight = 8.5;

    this.sprite = 0;

    this.lastVel = 0;

    //update
    this.update = function() {

        this.health = constrain(this.health, 0, 100);
        this.hpDisplay = lerp(this.hpDisplay, this.health, 0.1);
        this.healthTimer--;

        //previous position
        this.prevX = this.x;
        this.prevY = this.y;

        /* X movement */

        //move left or right
        if (keys[LEFT] || keys[65] || mobileArrows.left) {
            this.accX = -0.14 * (this.xInvert ? -1 : 1);
        } else if (keys[RIGHT] || keys[68] || mobileArrows.right) {
            this.accX = 0.14 * (this.xInvert ? -1 : 1);
        } else {
            this.velX *= 0.88;
        }

        //accelerate
        this.velX += this.accX;

        //constrain to speed
        this.velX = constrain(this.velX, -this.speed, this.speed);

        //finally, move
        this.x += this.velX;
        this.x = max(this.x, 0);

        //reset acceleration
        this.accX = 0;

        //collisions
        for (var i = blocks.length - 1; i >= 0; i--) {

            var blockNum = i;

            //shortcut
            var b = blocks[i];

            //if collided
            if (b.collide(this, blockInfo[b.type].offset)) {
                blockInfo[b.type].reaction.x(this, b, blockNum);
            }

        }

        /* Y movement */

        //gravity
        this.accY = gravity;

        //jump
        if (this.jump && (keys[UP] || keys[87] || mobileJump.isPressed || keys[32])) {
            this.velY = -this.jumpHeight;
            Sound.play("jump");
        }

        //jump is false
        this.jump = false;

        //accelerate
        this.velY += this.accY;

        //constrain to terminal velocity
        this.velY = min(this.velY, terminalVel);

        //move
        this.y += this.velY;

        //reset acceleration
        this.accY = 0;

        //y collisions
        for (var i = blocks.length - 1; i >= 0; i--) {

            var blockNum = i;

            /* Shortcut */
            var b = blocks[i];

            /* If touching block */
            if (b.collide(this, blockInfo[b.type].offset)) {
                blockInfo[b.type].reaction.y(this, b, blockNum);
            }

        }

        this.time--;

        //enemies
        for (var i = enemies.length - 1; i >= 0; i--) {

            var e = enemies[i];

            //if touching enemy
            if (e.collide(this, 10) && !e.dead) {

                if (this.y + playerSize >= e.y + 5 && this.velY > 0) {

                    e.hit = 20;
                    e.health--;

                    if (e.health <= 0) {
                        for (var j = 0; j < 15; j++) {
                            rects.push(new Rect(e.x, e.y, random(3, 5), random(0, 360), random(1, 3), color(227, 117, 0)));
                        }
                        e.dead = true;
                        e.sprite = 0;
                        shake(15, 5);
                    } else {
                        for (var j = 0; j < 5; j++) {
                            rects.push(new Rect(e.x, e.y, random(3, 5), random(0, 360), random(1, 3), color(227, 117, 0)));
                        }
                        shake(10, 5);
                        this.time = 10;
                    }

                    if (levels[level].name === "high gravity") {
                        this.velY *= -1;
                    } else {
                        this.velY *= -0.6;
                    }
                } else if (this.time < 0) {

                    if (this.healthTimer <= 0) {
                        this.health--;
                        this.healthTimer = 15;
                    }

                    this.velX = e.velX;
                    this.velY = -3;
                    shake(15, 5);

                }

            }

        }


    };

    //display
    this.display = function() {

        if (this.velX !== 0) {
            this.lastVel = this.velX;
        }

        this.sprite = (this.velY === 0 ? abs(this.velX) < 0.1 ? 0 : (frameCount % 30 < 15 ? 3 : 4) : (this.velY < 0) ? 2 : 1);

        if (this.lastVel > 0) {
            image(images.player[this.sprite], ~~this.x + playerSize / 2 + 5, ~~this.y + playerSize / 2 + playerSub);
        } else {
            pushMatrix();
            translate(this.x + playerSize / 2 - 5, this.y + playerSize / 2 + playerSub);
            scale(-1, 1);
            image(images.player[this.sprite], 0, 0);
            popMatrix();
        }

    };

};

var Block = function(x, y, type) {

    this.x = x;
    this.y = y;

    this.type = type;

    this.bounce = 0;

    this.frame = 1;
    this.frameDir = 1;

    //display
    this.display = function() {

        var img = images[blockInfo[this.type].img];

        if (frameCount % 10 === 1) {
            this.frame += this.frameDir;
        }

        if (this.frame <= 0) {
            this.frameDir = 1;
        }

        if (this.frame >= img.length - 1) {
            this.frameDir = -1;
        }

        this.frame = constrain(this.frame, 0, img.length - 1);

        this.bounce = lerp(this.bounce, 0, 0.1);

        image(img[this.frame], this.x + blockSize / 2, this.y + blockSize / 2 + this.bounce, blockSize, blockSize - this.bounce * 2);
    };

    //collide
    this.collide = function(that, offset) {
        return that.x + playerSize > this.x &&
            that.x < this.x + blockSize &&
            that.y + playerSize > this.y + offset &&
            that.y < this.y + blockSize;
    };

    //if on screen
    this.onScreen = function() {
        return this.x + blockSize >= cam.x &&
            this.x <= cam.x + width &&
            this.y + blockSize + 10 >= cam.y &&
            this.y - 10 <= cam.y + height;
    };

};

var Game = (function(images2) {

    // Scene
    var scene2 = "how";

    // Columns
    var columns = 4;
    var spacing = width / columns;

    // Find coordinate based on column
    function findCoordinate(col) {
        return (col * spacing) - (spacing / 2);
    }

    // Arrays
    var chemicals = [];

    // Amount of chemicals
    var increment = 40;

    // Speed of chemicals
    var chemSpeed = 2;

    // Colors of chemicals
    var chemColors = [{}, {}, {}];

    // Frames
    var frames = 0;

    // Chemical
    function Chemical(column, y, speed, colName, col, img) {

        // Position
        this.column = column;
        this.x = findCoordinate(this.column);
        this.y = y;

        // Speed
        this.speed = speed || 2;

        // Color
        this.colorName = colName;
        this.color = col;

        // Image
        this.img = img;

        // Display
        this.display = function() {

            pushMatrix();

            // Transformations
            translate(this.x, this.y);
            rotate(cos(frameCount * 4) * 8);

            // Display
            image(this.img, 0, 0, 50, 50);

            popMatrix();

        };

        // Upadte
        this.update = function() {
            this.y += this.speed;
        };

        // Gone
        this.gone = function() {
            return this.y > height + 50;
        };

        // Collected
        this.collected = function(that) {
            return this.column === that.column && abs(this.y - that.y) <= 20;
        };

        // Run
        this.run = function() {
            this.update();
            this.display();
        };

    }

    // Player
    function Player() {

        // Position
        this.column = 2;
        this.x = findCoordinate(this.column);
        this.y = height - 50;

        this.lives = 3;
        this.needed = ~~random(0, chemColors.length);
        this.collected = 0;
        this.goal = 20;

        while (this.needed === chemColors.length) {
            this.needed = ~~random(0, chemColors.length);
        }

        // Rotation
        this.rot = 0;

        // Display
        this.display = function() {

            pushMatrix();

            // Transform
            translate(this.x, this.y);
            rotate(this.rot);

            //Display
            image(images.beaker[this.needed], 0, 0, 60, 60);

            popMatrix();

        };

        // Move
        this.update = function() {

            // Move display
            this.x = lerp(this.x, findCoordinate(this.column), 0.3);
            this.rot = lerp(this.rot, 0, 0.2);

            // Move left
            if (keys[LEFT] || keys[65]) {
                this.column--;
                keys[LEFT] = false;
                keys[65] = false;
                this.rot = -20;
            }

            // Move right
            if (keys[RIGHT] || keys[68]) {
                this.column++;
                keys[RIGHT] = false;
                keys[68] = false;
                this.rot = 20;
            }

            // Constrain column
            this.column = constrain(this.column, 1, columns);

        };

        // Draw
        this.draw = function() {
            this.update();
            this.display();
        };

    }

    // Create player
    var player = new Player();

    var mobileLeft = MobileInput.addButton(75, height - 75, 80, {
        onRelease: function() {
            player.column--;
            player.rot = -20;
        },
    });
    var mobileRight = MobileInput.addButton(width - 75, height - 75, 80, {
        onRelease: function() {
            player.column++;
            player.rot = 20;
        },
    });
    mobileLeft.hide();
    mobileRight.hide();

    // Loop through chemicals
    function loopChemicals() {

        // Loop
        for (var i = chemicals.length - 1; i >= 0; i--) {

            // Shortcut
            var c = chemicals[i];

            // Run
            c.run();

            // Gone
            if (c.gone()) {
                chemicals.splice(i, 1);
                continue;
            }

            // Collect
            if (c.collected(player)) {

                if (chemColors[player.needed].col === c.color) {

                    player.collected++;
                    player.needed = ~~random(0, chemColors.length);

                    while (player.needed === chemColors.length) {
                        player.needed = ~~random(0, chemColors.length);
                    }

                } else {
                    player.lives--;
                }

                chemicals.splice(i, 1);
                continue;

            }

        }

        // New chemical
        if (frameCount % increment === 0) {

            var rand = ~~random(0, chemColors.length);

            // Prevents a tiny chance of an error thrown
            while (rand === chemColors.length) {
                rand = ~~random(0, chemColors.length);
            }

            var c = chemColors[rand];

            chemicals.push(new Chemical(
                floor(random(0, columns)) + 1,
                -50,
                chemSpeed,
                c.name,
                c.col,
                c.img
            ));
        }

    }

    // Map
    function drawMap() {

        // Background
        background(0);

        // Dividers
        for (var i = 0; i < columns; i++) {

            fill(255, 100);
            noStroke();

            rect(spacing + i * spacing - 1, 0, 2, height);

        }

    }

    // Menu
    function drawMenu() {

        // Panel
        fill(100);
        noStroke();

        rect(0, 0, width, 80);

        // Text
        drawText("Needed:", 10, 20, 10);

        // Color
        fill(chemColors[player.needed].col);
        noStroke();

        rect(100, 10, 20, 20);

        // Collected
        drawText("Collected:" + player.collected + "/" + player.goal, 130, 20, 10);

        // Lives
        drawText("Lives:" + player.lives, 10, 50, 10);

    }

    return {

        draw: function() {

            mobileLeft.show();
            mobileRight.show();
            mobileArrows.hide();
            mobileJump.hide();

            if (frames === 0) {
                chemColors = [{
                        name: "blue",
                        img: images.chemical[0],
                        col: color(0, 128, 255)
                    },
                    {
                        name: "green",
                        img: images.chemical[1],
                        col: color(56, 235, 116)
                    },
                    {
                        name: "orange",
                        img: images.chemical[2],
                        col: color(255, 119, 0)
                    },
                ];
            }
            frames++;

            // Faster
            if (frameCount % 500 === 0 && scene2 === "play") {
                chemSpeed += 0.7;
            }

            // Map
            drawMap();

            // Draw player
            player.draw();

            if (scene2 === "play") {
                // Loop chemicals
                loopChemicals();
            }

            // Menu
            drawMenu();

            // Win
            if (player.collected >= player.goal) {
                scene2 = "win";
            }

            // Lose
            if (player.lives <= 0) {
                scene2 = "lose";
            }

            // How
            if (scene2 !== "play") {

                fill(255, 150);
                noStroke();

                rect(0, 0, width, height);

                if (scene2 === "how") {
                    drawText("You need to save time. To do so,_you must mix the correct chemicals_in the beaker. Collect the correct_color chemical depicted at the top._Collect " + player.goal + " chemicals to win._Press down to begin.", 0, 100, 8);
                }

                if (scene2 === "win") {
                    drawText("You made the right solution!_Press down to continue.", 0, 100, 10);

                    if ((keys[DOWN] || keys[83])) {
                        trans.set("play", function() {
                            mobileLeft.hide();
                            mobileRight.hide();
                            mobileArrows.show();
                            mobileJump.show();
                        });
                    }
                }

                if (scene2 === "lose") {
                    drawText("You made the wrong_solution! Now you need_to dump it and try again._Press down to restart.", 0, 100, 10);

                    if ((keys[DOWN] || keys[83])) {
                        player = new Player();
                        chemicals.length = 0;
                        chemSpeed = 2;
                        scene2 = "how";
                    }
                }

            }

            // Start
            if (scene2 === "how" && (keys[DOWN] || keys[83])) {
                scene2 = "play";
            }

            if (scene2 === "play") {
                MobileInput.overlay();
            }

        },

    };

})();

var player = new Player(200, 200);
loadLevel();

var scenes = {};
scenes.drawLoading = function() {

    cursor(WAIT);

    if (loadNum < imageKeys.length) {

        //variables
        var k = imageKeys[loadNum];
        var img = images[k];

        for (var i = 0; i < img.length; i++) {

            //create image
            background(0, 0);

            var f = img[i];

            drawPixelArt(f.data, f.colors, f.pixelSize);

            var getImg = get(200 - (f.data[0].length * f.pixelSize) / 2, 200 - (f.data.length * f.pixelSize) / 2, f.data[0].length * f.pixelSize, f.data.length * f.pixelSize);

            images[k][i] = getImg;

        }

        loadNum++;

    } else {
        scene = loadingDest;
    }

    background(255);

};

scenes.drawMenu = function() {

    startTimer -= 1;

    //background
    image(backgroundImg, 200, 200);

    image(images.mountains[0], 200, 280);

    fill(127, 180, 255, 130);
    noStroke();

    rect(-2, -2, width + 4, height + 4);

    //new clouds
    if (frameCount % 150 === 1) {
        clouds.push({
            x: -100,
            y: random(0, 200),
        });
    }

    //display clouds
    for (var i = clouds.length - 1; i >= 0; i--) {

        var c = clouds[i];

        image(images.cloud[0], c.x, c.y);

        c.x += 0.5;

        if (c.x > width + 100) {
            clouds.splice(i, 1);
        }

    }

    //draw blocks
    for (var i = blocks.length - 1; i >= 0; i--) {

        //shortcut
        var b = blocks[i];

        b.display();

    }

    //draw player
    if (startTimer < 0) {
        player.update();
    }

    player.display();

    if (player.x > 400) {
        scene = "play";
        player.health = 3;
        shakeTime = 0;
    }

    //draw enemies
    for (var i = enemies.length - 1; i >= 0; i--) {

        var e = enemies[i];

        e.update();
        e.display();

    }

    //draw text
    if (startTimer < 0) {

        for (var i = 0; i < levels[level].text.length; i++) {

            var t = levels[level].text[i];

            drawText(t.t, t.x, t.y, 10);

        }

    }

    image(images.title[0], 200, 80, 200 * 2, 75 * 2);

    MobileInput.overlay();

};

scenes.drawTest = function() {

    background(0);
    image(images.beaker[images.beaker.length - 1], 200, 320);
    image(images.player[images.player.length - 1], 200, 120);

};

scenes.drawPlay = function() {

    if (levels[level].name !== "acid") {
        image(backgroundImg, 200, 200);
    } else {
        image(darkBackgroundImg, 200, 200);
    }

    image(images.mountains[0], 200, 280);

    fill(127, 180, 255, 130);
    noStroke();

    rect(-2, -2, width + 4, height + 4);

    //move camera
    cam.x = lerp(cam.x, player.x - width / 2 + playerSize / 2, 0.1);
    cam.y = lerp(cam.y, player.y - height / 2 + playerSize / 2, 0.1);

    //constrain camera
    cam.x = constrain(cam.x, 0, levels[level].bitmap[0].length * blockSize - width);
    cam.y = constrain(cam.y, 0, levels[level].bitmap.length * blockSize - height);

    //new clouds
    if (frameCount % (levels[level].name === "final" && fading >= 0 ? 50 : 150) === 1) {
        clouds.push({
            x: -100,
            y: random(0, 200),
        });
    }

    for (var i = clouds.length - 1; i >= 0; i--) {

        var c = clouds[i];

        if (levels[level].name !== "acid") {
            image(images.cloud[0], c.x, c.y);
        } else {
            image(images.darkCloud[0], c.x, c.y);
        }

        c.x += 0.5;

        if (c.x > width + 100) {
            clouds.splice(i, 1);
        }

    }

    if (levels[level].name === "dark") {
        background(72, 115, 207);
    }

    pushMatrix();

    //shaking
    if (shakeTime <= 0) {
        translate(~~-cam.x, ~~-cam.y);
        shakeTime = 0;
        shakeMag = 0;
    } else {
        translate(~~-cam.x + random(-shakeMag, shakeMag), ~~-cam.y + random(-shakeMag, shakeMag));
        shakeTime--;
    }

    //draw lab
    if (levels[level].name === "final") {
        image(images.lab[0], 1900, 260);

        if (fading >= 0) {
            for (var i = 0; i < clouds.length; i++) {
                clouds[i].x += 3;
            }
        }
    }

    //draw blocks
    for (var i = blocks.length - 1; i >= 0; i--) {

        if (blocks[i].type !== "water" && blocks[i].type !== "waterTop") {

            //shortcut
            var b = blocks[i];

            //draw
            if (b.onScreen()) {
                b.display();
            }

        }

    }

    //draw enemies
    for (var i = enemies.length - 1; i >= 0; i--) {

        var e = enemies[i];

        e.update();

        if (e.onScreen()) {
            e.display();
        }

        if (e.y > levels[level].bitmap.length * blockSize + 10 || e.deadTimer < 0) {
            enemies.splice(i, 1);
        }

    }

    //draw player
    if (!entered) {
        player.update();
        player.display();
    }

    //draw blocks
    for (var i = blocks.length - 1; i >= 0; i--) {

        if (blocks[i].type === "water" || blocks[i].type === "waterTop") {

            //shortcut
            var b = blocks[i];

            //draw
            if (b.onScreen()) {
                b.display();
            }

        }

    }

    //player go boom boom
    if (player.health <= 0 || player.y > (levels[level].bitmap.length + 15) * blockSize) {
        trans.set("play", function() {
            loadLevel();
        });
    }

    for (var i = 0; i < levels[level].text.length; i++) {

        var t = levels[level].text[i];

        drawText(t.t, t.x, t.y, 10);

    }

    //rects
    for (var i = rects.length - 1; i >= 0; i--) {

        var r = rects[i];

        r.draw();

        if (r.gone()) {
            rects.splice(i, 1);
        }

    }

    popMatrix();

    levels[level].twist();

    //player health
    noStroke();
	fill(255, 100, 100);
	rect(width / 2 - 20 * max(player.hpDisplay, 3), height - 30, 40 * max(player.hpDisplay, 3), 25);
	fill(65, 224, 97);
	if(player.health <= 1) {
        fill(255 - 50 + cos(frameCount * 4) * 50, 255 - 50 + cos(frameCount * 4) * -50, 17);
	}
	rect(width / 2 - 20 * max(player.hpDisplay, 3), height - 30, 40 * player.hpDisplay, 25);

    textAlign(CENTER, CENTER);
    textFont(createFont("Arial Black"), 15);
    fill(255);


    drawText("Health: " + ceil(player.health), width / 2 - 60, height - 17, 10);

    //oxygen
    if (player.o2 <= 0) {
        player.health -= 0.005;
    }

    player.o2 = constrain(player.o2, 0, player.maxO2);

    if (!player.underwater) {
        player.o2 += 0.8;
    } else {
        player.o2 -= 0.3;
    }

    player.underwater = false;

    if (player.o2 < player.maxO2 - 2) {

        fill(0);
        noStroke();

        rect(100, height - 50, 200, 10, 5);

        fill(0, 255, 247);
        noStroke();

        rect(100, height - 50, player.o2 / player.maxO2 * 200, 10, 5);

        fill(0, 50);
        noStroke();

        rect(100, height - 45, 200, 5, 5);

    }

    //collected secret
    image(images.secretBlock[0], width - 20, 20);

    if (secret) {
        stroke(38, 250, 0);
        strokeWeight(4 + cos(frameCount * 4));
        strokeCap(ROUND);
        line(width - 27, 20, width - 22, 25);
        line(width - 22, 25, width - 12, 15);
    } else {
        stroke(255, 215, 36);
        strokeWeight(4 + cos(frameCount * 4));
        strokeCap(ROUND);
        line(width - 25, 15, width - 15, 25);
        line(width - 25, 25, width - 15, 15);
    }
    drawText((secrets + (secret ? 1 : 0)).toString(), width - 90, 20, 15);

    //player hit
    fill(255, 0, 0, player.healthTimer * 10);
    noStroke();

    rect(0, 0, width, height);

    //next level
    if (player.x > levels[level].bitmap[0].length * blockSize && player.y < (levels[level].bitmap.length + 15) * blockSize) {
        if (level + 1 >= levels.length - 1) {
            trans.set("win", function() {
                level++;
                loadLevel();
            });
        } else {
            trans.set("info", function() {
                continueTimer = 150;
                if (secret) {
                    secrets++;
                }
            });
        }
    }

    MobileInput.overlay();

};

scenes.drawWin = function() {

    image(backgroundImg, 200, 200);
    image(images.mountains[0], 200, 280);

    fill(127, 180, 255, 130);
    noStroke();

    rect(-2, -2, width + 4, height + 4);

    //new clouds
    if (frameCount % 100 === 1) {
        clouds.push({
            x: -100,
            y: random(0, 400),
        });
    }

    //display clouds
    for (var i = clouds.length - 1; i >= 0; i--) {

        var c = clouds[i];

        image(images.cloud[0], c.x, c.y);

        c.x += 0.5;

        if (c.x > width + 100) {
            clouds.splice(i, 1);
        }

    }

    //draw blocks
    for (var i = blocks.length - 1; i >= 0; i--) {

        //shortcut
        var b = blocks[i];

        b.display();

    }

    //draw player
    player.update();
    player.display();

    //draw enemies
    for (var i = enemies.length - 1; i >= 0; i--) {

        var e = enemies[i];

        e.update();
        e.display();

    }

    //draw text
    for (var i = 0; i < levels[level].text.length; i++) {

        var t = levels[level].text[i];

        drawText(t.t, t.x, t.y, 10);

    }

    drawText("You've managed to...", 7, 15, 10);
    drawText("There may be a sequel._You collected   " + secrets + "/" + (levels.length - 2), 7, 260, 10);
    image(images.title[0], 200, 110, 200 * 2, 75 * 2);
    image(images.secretBlock[0], 190, 285, 22, 22);

};

scenes.drawInfo = function() {

    //background
    image(backgroundImg, 200, 200);

    image(images.mountains[0], 200, 280);

    fill(127, 180, 255, 100);
    noStroke();

    rect(-2, -2, width + 4, height + 4);
    drawText("You beat level " + (level + 1), 55, 150, 15);

    if (continueTimer < 0) {
        trans.set("play", function() {
            level++;
            loadLevel();
        });
    }

    continueTimer -= 1;

};

scenes.drawIntro = function() {

    image(backgroundImg, 200, 200);
    image(images.mountains[0], 200, 280);

    fill(127, 180, 255, 100);
    noStroke();

    rect(-2, -2, width + 4, height + 4);

    image(images.title[0], 235, 80, 200 * 2, 75 * 2);

    image(images.player[0], 50, 258);

    pushMatrix();
    translate(350, 260);
    scale(-1, 1);
    image(images.enemy[0], 0, 0);
    popMatrix();

    for (var i = 0; i < width / blockSize; i++) {

        image(images.grassBlock[0], i * blockSize + blockSize / 2, height - blockSize * 2.5);
        image(images.dirtBlock[0], i * blockSize + blockSize / 2, height - blockSize / 2);
        image(images.dirtBlock[0], i * blockSize + blockSize / 2, height - blockSize * 1.5);

    }

    for (var i = 0; i < width / blockSize; i++) {



    }

    drawText("Click to begin game.", 78, height - blockSize - 20, 10);
    drawText("Can you stop time_from falling appart?", 40, 175, 10);

    if (mouseWasClicked) {
        trans.set("menu");
    }

};

scenes.drawGame = function() {
    Game.draw(images);
};

scenes.drawLogo = function() {
    Logo();
};

draw = function() {
    debug(this);
    try {

        //cursor
        cursor(ARROW);

        //background
        background(255);

        //stroke cap
        strokeCap(SQUARE);

        //draw current scene
        scenes["draw" + scene[0].toUpperCase() + scene.substr(1)]();

        //transition
        if (scene !== "loading") {
            trans.update();
            trans.display();
        }

        //mouse clicked is false
        mouseWasClicked = false;

    } catch (e) {
        println(e);
    }

    //background(255);

};
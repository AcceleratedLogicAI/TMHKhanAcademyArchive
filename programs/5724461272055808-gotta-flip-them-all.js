/**
 * Greetings, KA!
 * 
 * I once again present to you a trend joined too late :D
 *
 * Enjoy my take on the switch flipping game, made in 2.5 hours
 *
 * (Yes, it is beatable)
 * 
 */




// jshint esnext: true

smooth();
textFont(createFont("Monospace"));

textAlign(CENTER, CENTER);

let level = {
    data: [
        "##############################",
        "#    #        #W#            #",
        "#    # ###### # #    ##      #",
        "#    #     -# # #    ##  -   #",
        "#    ######## # #    ##      #",
        "#             # #   #######  #",
        "#             # #            #",
        "#   ##     ####E###  #####   #",
        "#  -##     #      #  # - #   #",
        "#          #   @  #  # # #   #",
        "#          #      #          #",
        "#          # -    #  #  ###  #",
        "#  #####   #### ###  #  ###  #",
        "#                   -#   ##  #",
        "#      ################      #",
        "#                 ##         #",
        "#    ###          ##  ########",
        "# -  ###   ######       #   -#",
        "#                     #   #  #",
        "##############################",
    ],
    width: 30,
    height: 20

};

let keys = [];
let releasedKeys = [];
var externals, ctx = externals.context;

function aabb (obj, x, y, w, h) {
    return (
        obj.x + obj.w > x &&
        obj.y + obj.h > y &&
        x + w > obj.x &&
        y + h > obj.y
    );
}

function randomSort (a, b) {
    return Math.random() - 0.5;
}

function capsule (x, y, w, h) {
    let r = h / 2;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.moveTo(x+r, y);
      ctx.lineTo(x+w-r, y);
      ctx.arcTo(x+w, y, x+w, y+r, r);
      ctx.arcTo(x+w, y+h, x+w-r, y+h, r);
      ctx.lineTo(x+r, y+h);
      ctx.arcTo(x, y+h, x, y+h-r, r);
      ctx.arcTo(x, y, x+r, y, r);
    }
    ctx.stroke();
}

let cam, door;

let intro = 0, introfade = -1;

let toggles = [];

let Toggle = (function () {
    const TOGGLE_OFF_COLOR = color(145, 145, 145);
    const TOGGLE_ON_COLOR  = color(45, 140, 80);
    
    function Toggle (x, y) {
        this.x = x;
        this.y = y;
        this.off = true;
        this.hovered = false;
        this.ht = 0;
        this.t = 0;
        this.index = -1;
    }
    
    function flip () {
        this.off = !this.off;
        if (!this.off) {
            let annoying = true;
            for (let i = toggles.length; i--;) {
                if (toggles[i].off) {
                    annoying = false;
                    break;
                }
            }
            
            if (annoying && this.index > 0) {
                toggles[this.index-1].off = true;
            }
        }
    }
    Toggle.prototype.flip = flip;
    
    function update () {
        
        this.t = lerp(this.t, 0+!this.off, 0.2);
        
        this.ht = lerp(this.ht, 0+this.hovered, 0.2);
    }
    Toggle.prototype.update = update;
    
    function display () {
        ctx.save();
        ctx.strokeStyle = color.toString(
            lerpColor(TOGGLE_OFF_COLOR, TOGGLE_ON_COLOR, this.t)
        );
        ctx.lineWidth = 0.05 * cam.scale;
        capsule(
            (this.x - cam.tx + 0.1) * cam.scale,
            (this.y - cam.ty + 0.3) * cam.scale,
            cam.scale * 0.8,
            cam.scale * 0.4,
            cam.scale
        );
        ctx.restore();
        noStroke();
        fill(lerpColor(TOGGLE_OFF_COLOR, TOGGLE_ON_COLOR, this.t));
        ellipse(
            (this.x - cam.tx + 0.3 + this.t * 0.4) * cam.scale,
            (this.y - cam.ty + 0.5) * cam.scale,
            cam.scale * 0.4,
            cam.scale * 0.4
        );
    }
    Toggle.prototype.display = display;
    
    function textLayer () {
        fill (0, this.ht * 255);
        textSize(16);
        text (
            "Press Space to turn " + (this.off ? " on" : "off"), 
            (this.x - cam.tx + 0.5) * cam.scale,
            (this.y - cam.ty - 0.5) * cam.scale
        );
    }
    Toggle.prototype.textLayer = textLayer;
    
    return Toggle;

}) ();

let player = {
     x: 0,  y: 0,
    vx: 0, vy: 0,
    ax: 0, ay: 0,
    
    w: 0.8, h: 0.8,
    
    r: 0, tr: 0, t: 0, tt: 0,
    
    checkCollision: function (onhit) {
        let ax = Math.floor(this.x),
            ay = Math.floor(this.y),
            bx = Math.ceil(this.x + this.w),
            by = Math.ceil(this.y + this.h);
        this.t = 0;
        for (let ddy = ay; ddy < by; ddy ++) {
            for (let ddx = ax; ddx < bx; ddx ++) {
                let char = level.data[ddy][ddx];
                
                if (char === "W") {
                    this.t = 1;
                }
                
                if (char !== "#") {
                    continue;
                }
                
                if (aabb(this, ddx, ddy, 1, 1)) {
                    onhit(this, ddx, ddy);
                }
            }
        }
    },
    collideX: function (that, x, y) {
        if (x > that.x) {
            that.x = x - that.w;
        } else {
            that.x = x + 1;
        }
        that.vx = 0;
    },
    collideY: function (that, x, y) {
        if (y > that.y) {
            that.y = y - that.h;
        } else {
            that.y = y + 1;
        }
        that.vy = 0;
    },
    update: function () {
        this.ay = 0;
        
        if (keys[UP] || keys.w) {
            this.ay -= 0.015;
        }
        if (keys[DOWN] || keys.s) {
            this.ay += 0.015;
        }
        
        this.ay -= this.vy * 0.1;
        this.ay *= 0.9;
        
        this.vy += this.ay;
        this.y += this.vy;
        
        this.checkCollision(this.collideY);
        
        if (door.locked && aabb(this, door.x, door.y, 1, 1)) {
            this.collideY(this, door.x, door.y);
        }
        
        this.ax = 0;
        
        if (keys[LEFT] || keys.a) {
            this.ax -= 0.015;
        }
        if (keys[RIGHT] || keys.d) {
            this.ax += 0.015;
        }
        
        this.ax -= this.vx * 0.1;
        this.ax *= 0.9;
        
        this.vx += this.ax;
        this.x += this.vx;
        
        this.checkCollision(this.collideX);
        
        if (door.locked && aabb(this, door.x, door.y, 1, 1)) {
            this.collideX(this, door.x, door.y);
        }
        
        if (this.vy || this.vx) {
            this.tr = atan2(this.vy, this.vx);
        }
        this.r = lerp(this.r, this.tr, 0.2);
        
        this.tt = lerp(this.tt, this.t, 0.1);
        
        for (let i = toggles.length; i--;) {
            let tog = toggles[i];
            tog.hovered = false;
            if (aabb(this, tog.x, tog.y, 1, 1)) {
                tog.hovered = true;
                
                if (releasedKeys[" "]){
                    tog.flip();
                }
            }
        }
    },
    display: function () {
        noStroke();
        fill (191, 53, 53);
        ellipse(
            (this.x - cam.tx + this.w * 0.5) * cam.scale,
            (this.y - cam.ty + this.h * 0.5) * cam.scale,
            this.w * cam.scale,
            this.h * cam.scale
        );
        fill(179, 224, 222);
        pushMatrix();
        translate(
            (this.x - cam.tx + this.w * 0.5) * cam.scale,
            (this.y - cam.ty + this.h * 0.5) * cam.scale
        );
        scale(this.w * cam.scale, this.h * cam.scale);
        rotate(this.r);
            ellipse(0.15, -0.2, 0.3, 0.15);
            ellipse(0.15, 0.2, 0.3, 0.15);
        popMatrix();
    }
};

door = {
    x: 0, y: 0,
    
    locked: true,
    
    t: 1,
    
    update: function () {
        this.locked = false;
        for (let i = toggles.length; i--;) {
            if (toggles[i].off) {
                this.locked = true;
                break;
            }
        }
        this.t = lerp(this.t, 0+!this.locked, 0.2);
    },
    display: function () {
        fill (35, 56, 33);
        rect (
            (this.x - cam.tx - this.t * 0.5) * cam.scale + 1,
            (this.y - cam.ty) * cam.scale,
            0.5 * cam.scale,
            cam.scale
        );
        rect (
            (this.x - cam.tx + 0.5 + this.t * 0.5) * cam.scale,
            (this.y - cam.ty) * cam.scale,
            0.5 * cam.scale,
            cam.scale
        );
    }
};

cam = {
     x: 0,  y: 0,
    tx: 0, ty: 0,
    scale: 50,
    
    update: function () {
        this.x = lerp(this.x, player.x, 0.2);
        this.y = lerp(this.y, player.y, 0.2);
        this.tx = this.x + player.w * 0.5 - width / (2 * this.scale);
        this.ty = this.y + player.h * 0.5 - height / (2 * this.scale);
    }
};

function populate () {
    toggles.length = 0;
    
    player.vx = player.vy = 0;
    
    player.r = player.tr = 90;
    
    for (let ddy = 0; ddy < level.height; ddy ++) {
        for (let ddx = 0; ddx < level.width; ddx ++) {
            let char = level.data[ddy][ddx];
            let tmp;
            switch (char) {
                case "-":
                    tmp = new Toggle(ddx, ddy);
                    toggles.push(tmp);
                break;
                case "E":
                    door.x = ddx;
                    door.y = ddy;
                break;
                case "@":
                    player.x = cam.x = ddx + 0.1;
                    player.y = cam.y = ddy + 0.1;
                break;
            }
        }
    }
    
    toggles.sort(randomSort);
    
    for (let i = toggles.length; i--;) {
        toggles[i].index = i;
    }
}

populate();


function draw () {
    background(240, 240, 255);

    cam.update();
    
    for (let i = toggles.length; i--;) {
        toggles[i].update();
        toggles[i].display();
    }
    
    if (intro >= 3) {
        player.update();
        door.update();
    }
    player.display();
    
    
    door.display();
    
    let ax = Math.max(Math.floor(cam.tx), 0);
    let ay = Math.max(Math.floor(cam.ty), 0);
    let bx = Math.min(Math.ceil(cam.tx + 400 / cam.scale), level.width);
    let by = Math.min(Math.ceil(cam.ty + 400 / cam.scale), level.height);
    
    noStroke();
    fill (181, 183, 199);
    for (let ddy = ay; ddy < by; ddy ++) {
        for (let ddx = ax; ddx < bx; ddx ++) {
            let char = level.data[ddy][ddx];
            
            if (char === "#") {
                rect(
                    (ddx - cam.tx) * cam.scale,
                    (ddy - cam.ty) * cam.scale,
                    cam.scale + 1,
                    cam.scale + 1
                );
            }
        }
    }
    
    for (let i = toggles.length; i--;) {
        toggles[i].textLayer();
    }
    
    if (intro < 3) {
        noStroke();
        fill(240, 196);
        rect(0, 0, 400, 400);
        
        if (releasedKeys[" "]) {
            intro ++;
        }
    
        fill (0, Math.abs(Math.cos((introfade % 1) * PI)) * 255);
        
        switch (round(introfade)) {
            case 0:
                textSize(28);
                text("Welcome!\nUse WASD or Arrow keys\nto move", 200, 200);
                textSize(14);
                text("(Press Space to continue)", 200, 350);
                break;
            case 1:
                textSize(28);
                text("Flip all the switches\nto open the door!", 200, 200);
                textSize(14);
                text("(Press Space to continue)", 200, 350);
                break;
            case 2:
                textSize(28);
                text("Good luck! ;)", 200, 200);
                textSize(14);
                text("(Press Space to begin)", 200, 350);
        }
        
        introfade = lerp(introfade, intro, 0.05);
    }
    

    textSize(28);
    fill (0, player.tt * 255);
    text ("Congratulations!\nYou flipped all the\nswitches!\nNow go do something\nproductive :)", 200, 200);
    
    
    releasedKeys = [];
   
}

function keyPressed () {
    keys[keyCode] = keys[key.toString().toLowerCase()] = true;
}
function keyReleased () {
    keys[keyCode] = keys[key.toString().toLowerCase()] = false;
    releasedKeys[keyCode] = releasedKeys[key.toString().toLowerCase()] = true;
}

random ();
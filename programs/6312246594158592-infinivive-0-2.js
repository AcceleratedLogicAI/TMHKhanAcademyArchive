/**
Welcome to INFINIVIVE! In this infinite world you can craft, hunt, build, mine, forage, fight monsters, aquire new rare items, explore, and swim to survive.  Well, at least when the game is done. It's currently in development so there are just a few things you can do: swim, hunt, eat, and explore.

Change Log:
     * Items were added
     * 2 new items: apple and venison (deer meat)
     * Animals were added
     * New animal: deer
     * Damage Area function added. Damage areas are the basis for attacks
     * Attacking added.
     * New item: sword. Can be used to attack.
     * Better system to pick up items. It used to be that when you pick up an item, you drop what you're currently holding, and pick up the new item. Now, if there are any blank spots in your hotbar, it picks up the item in the first one.
     * HUGE OPTIMIZATION! Now instead of loading 9 chunks every frame, it only loads 4. For some reason this more than QUADRUPLED the max fps to 140. (It used to only be 35)
     * With the new optimization, I made the game faster by increasing the frameRate

This was a huge update and took me a very long time to code, so I would appreciate it if you tell me any bugs you find so I can fix them.


Check out the older versions!   {

0.1: https://www.khanacademy.org/computer-programming/infinivive-beta-version-01/5985232045654016

}
*/

//prevents memory leak{
function whatNewDoes() {
    var obj = Object.create(this.prototype);
    this.apply(obj, arguments);
    return obj;
}
Object.constructor.prototype.new = whatNewDoes;

(function(PVector) {
    /*
     * Khan Academy leaks objects.  Here is a PVector "patch" that
     * can mitigate PVector leaks iff the programmer invokes
     *      PVector.new()
     * instead of "new PVector()".
     */
    
    /* Reimplement the get method to call PVector.new(). */
    function get() {
        return PVector.new(this.x, this.y, this.z);
    }
    PVector.prototype.get = get;
    
    /* Reimplement the cross method to call PVector.new(). */
    function cross(v) {
        var ax = this.x, ay = this.y, az = this.z;
        return PVector.new(ay*v.z - az*v.y, az*v.x - ax*v.z, ax*v.y - ay*v.x);
    }
    PVector.prototype.cross = cross;
    
    /*
     * Rewrite static function to invoke PVector.new().  Why the
     * static method was not robotically generated is a mystery.
     */
    function sub(v1, v2) {
        return PVector.new(v1.x - v2.x, v1.y - v2.y, v1.z - v2.z);
    }
    PVector.sub = sub;
    
    /* Rewrite static function to invoke PVector.new(). */
    PVector.fromAngle = function(angle, v) {
        v = v || PVector.new();
        v.x = cos(angle);
        v.y = sin(angle);
        return v;
    };
    
    /* Rewrite static function to invoke PVector.new(). */
    PVector.random3D = function(v) {
        var angle = Math.random() * TWO_PI;
        var vz = Math.random() * 2 - 1;
        var mult = Math.sqrt(1 - vz * vz);
        var vx = mult * Math.cos(angle);
        var vy = mult * Math.sin(angle);
        if (! v) {
            v = PVector.new(vx, vy, vz);
        } else {
            v.set(vx, vy, vz);
        }
        return v;
    };
    
    /* Rewrite static function to invoke PVector.new(). */
    PVector.lerp = function(v1, v2, amt) {
        var retval = PVector.new(v1.x, v1.y, v1.z);
        retval.lerp(v2, amt);
        return retval;
    };
    
    /* Let also fix a real bug in Processing.js PVectors... */
    PVector.angleBetween = function(a, b) {
        var cosine = a.dot(b) / (a.mag() * b.mag());
        return acos(constrain(cosine, -1, 1));
    };

})(PVector);  /* Patches PVector leaks... */
//}
// DeKhan library, made by Bob Lyon, but stripped
var loopDetect = (function () {
	var plusPlusExp = RegExp.new("__env__\\.KAInfiniteLoopCount\\+\\+;\\n", "g");
    var ifClauseExp = RegExp.new("\\n\\s*if \\(__env__\\.KAInfiniteLoopCount > 1000\\) {[\\s]+__env__\\.KAInfiniteLoopProtect\\('[^']*'\\);[^}]+}", "g");
    var wasFrameCount = frameCount;
    frameCount = function() {
        frameCount = wasFrameCount;
        return this;
    };
    var globals = frameCount();
	return function (f) {
		var source = f.toString();
	    source = source.replace(plusPlusExp, "");
	    source = source.replace(ifClauseExp, "");
	    /* copied from Element118's delag function */
	    return Object.constructor('return (function(__env__) {return ' + source + ';});')()(globals);
	};
}) ();

//image loading{

//deer image{
//clear background
background(255, 0, 0, 0);

pushMatrix();
translate(-112, -99);
// Body
fill(150, 75, 0); // Brown color
ellipse(200, 250, 150, 100); // Body shape

// Head
fill(150, 75, 0);
ellipse(250, 200, 80, 80); // Head shape

// Ears
fill(150, 75, 0);
triangle(270, 160, 290, 180, 310, 160); // Left ear
triangle(230, 160, 210, 180, 190, 160); // Right ear
//Eyes
fill(0, 0, 0);
ellipse(265, 195, 10, 10); // Left eye
ellipse(235, 195, 10, 10); // Right eye

// Nose
fill(0, 0, 0);
ellipse(250, 210, 10, 5); // Nose shape

// Antlers
stroke(100, 50, 0); // Dark brown color
strokeWeight(5);
line(230, 163, 210, 120); // Left antler
line(270, 164, 290, 120); // Right antler
line(210, 120, 230, 100); // Left antler branch
line(290, 120, 270, 100); // Right antler branch

// Legs
stroke(150, 75, 0); // Brown color
strokeWeight(10);
line(170, 270, 170, 350); // Front left leg
line(230, 300, 237, 338); // Front right leg
line(265, 267, 270, 350); // Back right leg
line(153, 281, 149, 334); // Back left leg

// Tail
fill(145, 89, 34);
noStroke();
ellipse(122, 253, 20, 20);

popMatrix();

var deerImg = get(0, 0, 199, 256);
//}

//}

//randomness of the landscape (sort of)
var noiseScale = 0.0005;

//size of each block
var cellSize = 50;

//seed
var seed = 16;

//array for keys
var keys = [];

//array for typed keys;
var typed = [];

//clicked and pressed variables
var clicked = false;
var pressed = false;

//array for current chunks
var currentChunks = [];

//array for all chunks
var chunks = [];

//set the frameRate
frameRate(50);

//checks if 2 rectangles are colliding
var rectRect = function(x1,y1,w1,h1,x2,y2,w2,h2){
			    return(x1 + w1 > x2 && y1 + h1 > y2 && x1 < x2 + w2 && y1 < y2 + h2);
};

//faster that normal dist
var sqdist = function(x, y, x1, y1){
    return sq(x - x1) + sq(y - y1);
};

//an easier function to check if 2 rects are colliding using rectRect
var checkRectColl = function(obj1, obj2){
    return(rectRect(obj1.x, obj1.y, obj1.w, obj1.h, obj2.x, obj2.y, obj2.w, obj2.h));
};

//collides 2 rectangles
var collideRects = function(player, obj){
    if(checkRectColl(player, obj)){
        if(player.py <= obj.y - player.h) {
            player.y = obj.y - player.h;
            player.yv = 0;
        }
        else if(player.px >= obj.x + obj.w) {
            player.x = obj.x + obj.w;
            player.xv = 0;
        }
        else if(player.px <= obj.x - player.w) {
            player.x = obj.x - player.w;
            player.xv = 0;
        }
        else if(player.py >= obj.y + obj.h){
            player.y = obj.y + obj.h;
            player.yv = 0;
        }
        return true;
    }
};

//checks if a rectangle and a circle are colliding
var checkRectToCircle = function(circle, rectangle) {
    var dx = abs(circle.x - rectangle.x - rectangle.w / 2);
    var dy = abs(circle.y - rectangle.y - rectangle.h / 2);

    if (dx > circle.s/2 + rectangle.w / 2 || dy > circle.s/2 + rectangle.h / 2) {
        return false;
    }

    if (dx <= rectangle.w / 2 || dy <= rectangle.h / 2) {
        return true;
    }

    var cornerDistance = pow(dx - rectangle.w / 2, 2) + pow(dy - rectangle.h / 2, 2);
    return cornerDistance <= pow(circle.s/2, 2);
};

//stats images{
var drawHunger = function(x, y, hunger, maxHunger){
    
    //create easier varaibles
    var h = hunger;
    var hm = maxHunger;
    
    //background circle
    fill(94, 94, 94);
    ellipse(x, y, 38, 38);
    
    //arc showing how full
    fill(255, 179, 0);
    arc(x, y, 35, 35, -(map(h, 0, hm, 0, 360) + 90), -90);
    
    //inner circle
    fill(153, 153, 153);
    ellipse(x, y, 25, 25);
    
    //chicken
    pushMatrix();
    translate(x + -9, y - 5);
    rotate(-45);
    //bone
    fill(255, 255, 255);
    rect(0, 0, 5, 10);
    
    //meat
    fill(173, 107, 0);
    ellipse(3, 13, 11, 15);
    popMatrix();
};
var drawHealth = function(x, y, health, maxHealth){
    
    //easier variables
    var h = health;
    var hm = maxHealth;
    
    //position offsets for the heart. I did this because the hearts are annoying to position correctly because the are bezier curves
    var xOff = -210;
    var yOff = -316;
    
    //background circle
    fill(94, 94, 94);
    ellipse(x, y, 38, 38);
    
    //arc showing health
    fill(200, 0, 0);
    arc(x, y, 35, 35, -(map(h, 0, hm, 0, 360) + 90), -90);
    
    //inner circle
    fill(153, 153, 153);
    ellipse(x, y, 25, 25);
    
    //fill red for heart
    fill(200, 0, 0);
    pushMatrix();
    translate(x, y);
    
    //make it smaller
    scale(0.5);
    
    //draw the left half
    bezier(210 + xOff, 338 + yOff, 191 + xOff, 330 + yOff, 186 + xOff, 278 + yOff, 211 + xOff, 308 + yOff);
    
    //reverse the image
    scale(-1, 1);
    
    //draw the right half
    bezier(210 + xOff, 338 + yOff, 191 + xOff, 330 + yOff, 186 + xOff, 278 + yOff, 211 + xOff, 308 + yOff);
    popMatrix();
};
var drawAir = function(x, y, air, maxAir){
    
    //make shorter variables
    var a = air;
    var am = maxAir;
    
    //background circle
    fill(94, 94, 94);
    ellipse(x, y, 38, 38);
    
    //arc showing air
    fill(143, 177, 181);
    arc(x, y, 35, 35, -(map(a, 0, am, 0, 360) + 90), -90);
    
    //inner circle
    fill(153, 153, 153);
    ellipse(x, y, 25, 25);
    
    //bubbles
    fill(217, 217, 217, 100);
    stroke(155, 217, 219);
    ellipse(x - 3, y - 4, 5, 5);
    ellipse(x + 4, y - 1, 5, 5);
    ellipse(x, y + 6, 5, 5);
    
    //reset the stroke to black
    stroke(0, 0, 0);
    
};
//}

//set up the camera
var cam = {
    //position
    x: 0,
    y: 0,
    
    //how much it lags behind the player
    lag: 1,
};

//set up "loadChunk" so an error doesn't pop up saying "loadChunk" is undefined
var loadChunk;

//array for items
var items = [];

//array for damage areas
var damageAreas = [];

//item constructor
var item = function(x, y, type){
    
    //position
    this.x = x;
    this.y = y;
    
    //type
    this.type = type;
    
    //set the stats
    switch(this.type){
        
        //if the type is "apple"{
        case 'apple':
            
            //make it become food
            this.itemType = 'food';
            
            //amount of hunger regenerated when eaten
            this.foodRegen = 10;
            
            //size
            this.s = 20;
            
            //eat time
            this.eatTime = 30;
            
            //draw an apple
            this.draw = function() {
                
                //main red part
                fill(255, 0, 0);
                ellipse(this.x, this.y, 20, 20);
                
                //stem
                fill(0, 0, 0);
                rect(this.x - 1, this.y - 20, 2, 10);
            };
        break;
        //}
        
        //if the type is "venison"{
        case 'venison':
            
            //make it become food
            this.itemType = 'food';
            
            //amount of hunger regenerated when eaten
            this.foodRegen = 30;
            
            //size
            this.s = 30;
            
            //eat time
            this.eatTime = 90;
            
            //draw venison
            this.draw = function() {
                var xoff = -204;
                var yoff = -187;
                
                pushMatrix();
                translate(this.x, this.y);
                scale(0.2);
                
                //bone
                noStroke();
                fill(255, 255, 255);
                rect(188 + xoff, 55 + yoff, 20, 100);
                ellipse(188 + xoff, 55 + yoff, 20, 20);
                ellipse(208 + xoff, 55 + yoff, 20, 20);
                
                //red meat
                fill(255, 0, 0);
                beginShape();curveVertex(170 + xoff, 144 + yoff);vertex(136 + xoff, 184 + yoff);vertex(188 + xoff, 232 + yoff);vertex(200 + xoff, 283 + yoff);vertex(244 + xoff, 278 + yoff);vertex(269 + xoff, 235 + yoff);vertex(258 + xoff, 181 + yoff);vertex(246 + xoff, 133 + yoff);vertex(177 + xoff, 105 + yoff);vertex(143 + xoff, 111 + yoff);vertex(138 + xoff, 176 + yoff);vertex(136 + xoff, 184 + yoff);vertex(136 + xoff, 184 + yoff);endShape();
                
                //light circle in the middle
                fill(255, 255, 255, 150);
                ellipse(201 + xoff, 171 + yoff, 30, 70);
                
                popMatrix();
                stroke(0, 0, 0);
            };
        break;
        //}
        
        case 'sword':
            
            //make it become a weapon
            this.itemType = 'weapon';
            
            //size
            this.s = 40;
            
            //reload time
            this.rTime = 15;
            
            //draw sword
            this.draw = function() {
                rectMode(CENTER);
                fill(140, 140, 140);
                rect(this.x, this.y, 4, 40);
                
                fill(94, 69, 0);
                rect(this.x, this.y + 10, 10, 5);
                rectMode(CORNER);
            };
        break;
    }
};

//just a little function
var applyDamage = function(obj, damageObj){
    obj.health -= damageObj.damage;
    
    var id = damageAreas.indexOf(damageObj);
    damageAreas[id].dead = true;
};

var rotatePoint = function(p, angle) {
    
    //check if the point is an array
    if(typeof p === 'object' && p[0] !== undefined && p[1] !== undefined){
        
        //use trigonometry to find the new point based on the angle
        var prevx = p[0];
        var c = cos(angle);
        var s = sin(angle);
        var newp = [];
        newp[0] = c * p[0] - s * p[1];
        newp[1] = s * prevx + c * p[1];
        
        return newp;
        
    }
    
    //check if the point is an object that isn't an array
    else if(typeof p === 'object' && p.x !== undefined && p.y !== undefined){
        
        //use trigonometry to find the new point based on the angle
        var prevx = p.x;
        var c = cos(angle);
        var s = sin(angle);
        var newp = {};
        newp.x = c * p.x - s * p.y;
        newp.y = s * prevx + c * p.y;
        return newp;
        
    }
    
    //if the point isn't an array or an object, or the x or y value is undefined, output an error message
    else{
        throw("Cannot rotate given point");
    }
};

//Area of damage. Disapears when collided with.
var damageArea = function(x, y, w, h, source, damage, drawFunc, angle, vel, time){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    
    //the function to draw the picture for the damage area. The top left corner of the picture should be at (0, 0) because the image will be translated to the correct position.
    this.drawFunc = drawFunc;
    
    //The thing that the damage area comes from. This is used for collisions, since if the player is shooting, it shouldn't be hit by it's own bullet.
    this.source = source;
    
    this.damage = damage;
    
    //the angle that the damage area points.
    this.angle = angle || 0;
    
    //the total start velocity of the damage area ({x: 0, y: 0} for melee)
    this.startVel = {x: vel, y: 0} || {x: 0, y: 0};
    
    //the changing real velocity
    this.vel = this.startVel;
    
    //for idenificatoin
    this.damageArea = true;
    
    //time left of the attack
    this.time = time || 1;
    
    
    this.draw = function() {
    
        //if this.drawFunc was actually set to any value. We need to check for this because undefined is not a function.
        if(this.drawFunc !== undefined){
            pushMatrix();
            translate(this.x, this.y);
            this.drawFunc();
            popMatrix();
        }
        else{
            
            //otherwise, draw a red rectangle
            fill(255, 0, 0);
            rect(this.x, this.y, this.w, this.h);
        }
    };
    
    
    this.update = function(){
    
        //this means if it isn't a melee damage area
        if(this.startVel !== {x: 0, y: 0}){
            this.vel = rotatePoint(this.startVel, this.angle);
        
            this.x += this.vel.x;
            this.y += this.vel.y;
        }
        
        this.time --;
        
        if(this.time < 0){
            this.dead = true;
        }
    };
};

//remove
items.push(item.new(100, 100, 'sword'));


//player constructor
var Player = function(x, y){
    
    //properties{
    
    //position
    this.x = x;
    this.y = y;
    
    //dimensions
    this.w = 25;
    this.h = 25;
    
    //velocities
    this.xv = 0;
    this.yv = 0;
    
    //acceleration
    this.acc = 0.4;
    
    //max speed
    this.maxSpeed = 10;
    
    //health
    this.health = 100;
    this.maxHealth = 100;
    
    //regeneration
    this.regenTime = 120;
    this.regenTimer = 0;
    this.regenAmt = 0.1;
    
    //swimming
    this.waterStamina = 200;
    this.drownTimer = 0;
    this.waterSpeedMult = 0.4;
    this.swimming = false;
    
    //touching land
    this.touchingLand = true;
    
    //food
    this.food = 100;
    this.maxFood = 100;
    
    //hotbar
    this.hotbar = [{}, {}, {}, {}, {}, {}];
    this.selected = 0;
    
    //if using an item
    this.using = false;
    
    //if attacking
    this.attacking = false;
    
    //reload timer
    this.rTimer = 0;
    
    
    //}
    
    this.draw = function() {
        var nMouseX = mouseX + cam.x - width/2;
        var nMouseY = mouseY + cam.y - height/2;
        var dx = nMouseX - this.x - this.w/2;
        var dy = nMouseY - this.y - this.h/2;
        this.theta = atan2(dy, dx);
        //graphics will be improved later. Right now just a red rectangle
        pushMatrix();
        translate(this.x + this.w/2, this.y + this.h/2);
        rotate(this.theta);
        fill(255, 0, 0);
        rect(-this.w/2, -this.h/2, this.w, this.h);
        ellipse(0, -this.h/1.4, this.w/2, this.h/2);
        if(this.using){
            ellipse(this.w/1.5, this.h/1.3, this.w/2, this.h/2);
        }
        else{
            ellipse(0, this.h/1.3, this.w/2, this.h/2);
        }
        popMatrix();
    };
    
    this.move = function(){
        
        //set previous x and y which will be used for collisions later
        this.px = this.x;
        this.py = this.y;
        
        //"a" moves left
        if(keys[65]){
            this.xv -= this.acc;
        }
        
        //"d" moves right
        if(keys[68]){
            this.xv += this.acc;
        }
        
        //"w" moves up
        if(keys[87]){
            this.yv -= this.acc;
        }
        
        //"s" moves down
        if(keys[83]){
            this.yv += this.acc;
        }
        
        //decelerate
        this.xv *= 0.9;
        this.yv *= 0.9;
        
        //don't get too fast
        this.xv = constrain(this.xv, -this.maxSpeed, this.maxSpeed);
        this.yv = constrain(this.yv, -this.maxSpeed, this.maxSpeed);
        
        //add the velocities to the position
        this.x += this.xv;
        this.y += this.yv;
    };
    
    this.collide = function(obj){
        
        //if the object is an attack
        if(obj.damageArea){
            if(checkRectColl(this, obj) && obj.source !== this){
                applyDamage(this, obj);
            }
        }
        else{
        
            //if colliding with ocean
            if(obj.type === 'ocean'){
            
                //if colliding
                if(checkRectColl(this, obj)){

                    //start drowning
                    this.drownTimer += 0.3;
                    
                    //swimming is true because the player is in the ocean   
                    this.swimming = true;
                    
                }
                
            }
            
            //if not colliding with ocean
            if(obj.type !== 'ocean'){
                
                //if colliding
                if(checkRectColl(this, obj)){

                    //since the obj isn't water, the player is now touching land
                    this.touchingLand = true;
                }
            }
            
            //if colliding with stone or tree
            if(obj.type === 'stone' || obj.type === 'tree'){
                //collide the player with the block
                collideRects(this, obj);
                
            }
        
        }
        
    };
    
    this.pickUpItem = function(obj){
        
        //see if touching item
        if(checkRectToCircle(obj, this)){
            
            //"pick up" popup
            fill(255, 255, 255);
            textSize(10);
            textAlign(CENTER, CENTER);
            text('Press "e" to pick up ' + obj.type, cam.x, cam.y - 100);
            var emptySlot = false;
            var slot = this.selected;
            //check if pressing "e"
            if(typed[69]){
                
                for(var i = 0; i < this.hotbar.length; i ++){
                    //if the selected slot isn't blank
                    if(this.hotbar[i].draw !== undefined){
                        
                        
                    }
                    else {
                        this.hotbar[i] = obj;
                        emptySlot = true;
                        break;
                    }
                
                }
                
                if(!emptySlot){
                    //drop the old item
                    items.push(item.new(this.x, this.y, this.hotbar[this.selected].type));
                    //add the item to the hotbar
                    this.hotbar[slot] = obj;
                }
                
                
                //splice the item from the items array
                items.splice(items.indexOf(obj), 1);
            }
        }
    };
    
    this.chunks = function(){
        
        //reset currentChunks
        currentChunks = [];
        
        //find the indexs of the player's position in the chunks array
        var indexY = floor(this.y/height)*height;
        var indexX = floor(this.x/width)*width;
		
		var x = this.x;
		var y = this.y;
		
		while(x % width < 0){
		    x += width;
		}
		
		while(y % height < 0){
		    y += height;
		}
		
		//testing
		/*
		println(indexX + ', ' + indexY);
		println(y % height < height/2);
		println((y % height) + ' < '  + (height/2));
		println(x % width < (width/2));
		println((x % width) + ' < '  + (width/2));
		println(this.side);
		println(this.topBottom);
		*/
		
		
		if(x % width < width/2){
		    this.side = 'left';
		    
		}
		else{
            this.side = 'right';   
		}
		
		if(y % height < height/2){
		    this.topBottom = 'top';
		}
		else{
            this.topBottom = 'bottom';   
		}
        //loading the chunks{
        
        //center
        if(chunks[indexY][indexX] === undefined){
            loadChunk(indexX, indexY);
        }
        
        //left
        if(chunks[indexY][indexX - width] === undefined){
            loadChunk(indexX - width, indexY);
        }
        
        //right
		if(chunks[indexY][indexX + width] === undefined){
            loadChunk(indexX + width, indexY);
        }
        
        //bottom
        if(chunks[indexY + height][indexX] === undefined){
            loadChunk(indexX, indexY + height);
        }
        
        //top
        if(chunks[indexY - height][indexX] === undefined){
            loadChunk(indexX, indexY - height);
        }
        
        //top left
        if(chunks[indexY - height][indexX - width] === undefined){
            loadChunk(indexX - width, indexY - height);
        }
        
        //top right
        if(chunks[indexY - height][indexX + width] === undefined){
            loadChunk(indexX + width, indexY - height);
        }
        
        //bottom left
        if(chunks[indexY + height][indexX - width] === undefined){
            loadChunk(indexX - width, indexY + height);
        }
        
        //bottom right
        if(chunks[indexY + height][indexX + width] === undefined){
            loadChunk(indexX + width, indexY + height);
        }
        
        //}
        
        //adding the right chunks to currentChunks{
        
        
        currentChunks.push(chunks[indexY][indexX]);
        
        if(this.topBottom === 'top'){
            currentChunks.push(chunks[indexY - height][indexX]);
            
            if(this.side === 'left'){
                currentChunks.push(chunks[indexY - height][indexX - width]);
            }
            else{
                currentChunks.push(chunks[indexY - height][indexX + width]);
            }
        }
        else {
            
            currentChunks.push(chunks[indexY + height][indexX]);
            
            if(this.side === 'left'){
                currentChunks.push(chunks[indexY + height][indexX - width]);
            }
            else{
                currentChunks.push(chunks[indexY + height][indexX + width]);
            }
        }
        
        if(this.side === 'left'){
            currentChunks.push(chunks[indexY][indexX - width]);
        }
        else {
            currentChunks.push(chunks[indexY][indexX + width]);
        }
        
        
        //}
        
    };
    
    this.info = function(){
        //manage stats{
        
        //getting hungry
        if(frameCount % 80 === 0 && this.food > 0){
            this.food -= 1;
        }
        
        if(this.food <= 0 && frameCount % 20 === 0){
            this.health -= 1;
        }
        
        //percent of food
        this.foodPercent = this.food/this.maxFood;
        
        //strart walking
        if(this.touchingLand){
            this.swimming = false;
        }
        
        //drowning
        if(this.drownTimer >= this.waterStamina && this.swimming && this.health > 0){
            this.health -= 0.1;
        }
        
        //set drownTimer back to 0
        if(this.drownTimer > 0 && !this.swimming){
            this.drownTimer = 0;
        }
        
        //change speed and reset regenTimer when swimming
        if(this.swimming){
            this.xv *= this.waterSpeedMult;
            this.yv *= this.waterSpeedMult;
            this.regenTimer = 0;
        }
        
        //add to the regenTimer
        this.regenTimer ++;
        
        //healing: adds to health but takes away from food
        if(this.regenTimer >= this.regenTime && this.health <= this.maxHealth && this.foodPercent > 0.4){
            this.health += this.regenAmt;
            this.food -= this.regenAmt;
        }
        
        //}
        
        //display stats{
        
        //gray stats rectangle
        fill(179, 179, 179);
        rect(-50, -50, 240, 130, 30);
        
        //health
        drawHealth(40, 35, this.health, this.maxHealth);
        
        //food
        drawHunger(90, 35, this.food, this.maxFood);
        
        //air
        drawAir(140, 35, -this.drownTimer + this.waterStamina, this.waterStamina);
        
        //}
        
        //reset swimming and touchingLand
        this.swimming = false;
        this.touchingLand = false;
    };
    
    this.manageHotbar = function(){
        //change selected item{
        
        //1
        if(keys[49]){
            this.selected = 0;
            this.using = false;
        }
        
        //2
        if(keys[50]){
            this.selected = 1;
            this.using = false;
        }
        
        //3
        if(keys[51]){
            this.selected = 2;
            this.using = false;
        }
        
        //4
        if(keys[52]){
            this.selected = 3;
            this.using = false;
        }
        
        //5
        if(keys[53]){
            this.selected = 4;
            this.using = false;
        }
        
        //6
        if(keys[54]){
            this.selected = 5;
            this.using = false;
        }
        
        //}
        
        //manage the hotbar
        for(var i = 0; i < this.hotbar.length; i ++){
             
            //draw the boxes in the hotbar{
            strokeWeight(10);
            //main box
            fill(153, 153, 153);
            stroke(153, 153, 153);
            rect(i*60 + height/2 - 50*2.5 - 25, height - 100, 50, 50);
            //outline
            noFill();
            stroke(115, 115, 115, 100);
            rect(i*60 + height/2 - 50*2.5 - 25, height - 100, 50, 50);
            
            //if the held item is i
            if(this.selected === i){
                
                //darken the border
                noFill();
                stroke(87, 87, 87, 100);
                rect(i*60 + height/2 - 50*2.5 - 25, height - 100, 50, 50);
            }
            
            //reset the stroke
            strokeWeight(1);
            stroke(0, 0, 0);
            
            //}
            
            //draw the items in the hotbar
            if(this.hotbar[i].draw !== undefined){
                this.hotbar[i].x = i*60 + height/2 - 50*2.5;
                this.hotbar[i].y = height - 75;
                this.hotbar[i].draw();
            }
        }
        
        //reset using
        this.using = false;
        
        if(pressed){
            this.using = true;
        }
        
        //manage using the item{
        if(this.using){
            if(this.hotbar[this.selected].draw === undefined){
                this.attacking = true;
                this.using = false;
            }
            switch(this.hotbar[this.selected].itemType){
                    
                //if the itemType is "food"
                case 'food':
                    if(this.hotbar[this.selected].eatTime > 0){
                        this.hotbar[this.selected].eatTime --;
                    }
                    else {
                        //eat
                        this.food += this.hotbar[this.selected].foodRegen;
                        //remove from hotbar
                        this.hotbar[this.selected] = {};
                        this.using = false;
                    }
                    
                break;
                
                //if the itemType is "weapon"
                case 'weapon':
                    this.attacking = true;
                break;
            }
        }
        
        //}
        
        //dropping items
        if(keys[81] && this.hotbar[this.selected].draw !== undefined){
            
            //create a dropped item
            items.push(item.new(this.x, this.y, this.hotbar[this.selected].type));
            
            //remove from hotbar
            this.hotbar[this.selected] = {};
        }
    };
    
    this.attack = function(){
        
        //point-of-attack
        var poa = {x: this.x + this.w/2 - 50, y: this.y + this.h/2 - 50};
        
        //rotational-offset
        var rOff = {x: 50, y: 0};
        
        rOff = rotatePoint(rOff, this.theta);
        
        this.rTimer ++;
        
        if(this.attacking && this.rTimer > this.hotbar[this.selected].rTime){
            this.attacking = false;
            this.rTimer = 0;
            damageAreas.push(damageArea.new(poa.x + rOff.x, poa.y + rOff.y, 100, 100, this, 5, function(){fill(255, 0, 0); rect(0, 0, 100, 100);}, 30, 0));
            
        }
        
        this.attacking = false;
    };
    
};

//create a new Player
var player = Player.new(200, 200);

var animal = function(x, y, type){
    
    //position
    this.x = x;
    this.y = y;
    
    //velocities
    this.xv = 0;
    this.yv = 0;
    
    //type
    this.type = type;
    
    //for looping through the chunks later
    this.animal = true;
    
    //pressing for moving
    this.pressing = [0, 0, 0, 0];
    
    //if close to player
    this.close = false;
    
    //set up velocity for running
    this.vel = PVector.new(0, 0);
    
    //direction faced (1 is left, -1 is right)
    this.facing = 0;
    
    //change properties based on type
    switch(this.type){
        case 'deer':
            
            //dimensions
            this.w = 75;
            this.h = 75;
            
            //acceleration
            this.acc = 0.5;
            
            //max speed
            this.maxSpeed = 8;
            
            //if prey or predator
            this.prey = true;
            
            //health
            this.health = 50;
            this.maxHealth = 50;
            
            this.draw = function() {
                //draw deerImg
                pushMatrix();
                translate(this.x, this.y);
                if(this.facing === -1){
                    translate(this.w, 0);
                }
                scale(this.facing, 1);
                image(deerImg, 0, 0, this.w, this.h);
                popMatrix();
                
                //health bar
                if(this.health < this.maxHealth){
                    fill(255, 0, 0);
                    rect(this.x, this.y - 20, this.w, 10, 10);
                    fill(30, 255, 0);
                    rect(this.x, this.y - 20, map(this.health, 0, this.maxHealth, 0, this.w), 10, 10);
                }
            };
            
            this.onDeath = function(){
                items.push(item.new(this.x, this.y, 'venison'));
            };
        break;
    }
    this.collide = function(obj){
        
        //if the object is an attack
        if(obj.damageArea){
            if(checkRectColl(this, obj) && obj.source !== this){
                applyDamage(this, obj);
            }
        }
        else{
            //if colliding with stone, ocean, or tree
		    if(obj.type === 'stone' || obj.type === 'tree' || obj.type === 'ocean'){
		    
		        //collide the animal with the block
                collideRects(this, obj);
                
            }
        }
    };
    
    this.move = function(){
        
        //calculate if it's close to the player{
        
        //find the squared distance
        this.sqdist = sqdist(this.x, this.y, player.x, player.y);
        
        //if the distance is less that 200, it is close
        if(this.sqdist < sq(200)){
            this.close = true;
        }
        
        //if the distance is greater that 250, it is close
        if(this.sqdist > sq(250)){
            this.close = false;
        }
        
        //}
        
        //set previous x and y which will be used for collisions later
        this.px = this.x;
        this.py = this.y;
        
        //randomly running around
        if(this.prey && !this.close){
            
            //randomize the direction
            if(frameCount % 20 === 0){
                this.pressing = [round(random()), round(random()), round(random()), round(random())];
            }
            
            //moving left
            if(this.pressing[0] === 1){
                this.xv -= this.acc;
            }
            
            //moving right
            if(this.pressing[1] === 1){
                this.xv += this.acc;
            }
            
            //moving up
            if(this.pressing[2] === 1){
                this.yv -= this.acc;
            }
            
            //moving down
            if(this.pressing[3] === 1){
                this.yv += this.acc;
            }
        }
        
        //running away
        else if(this.prey && this.close){
            
            //find the angle
            var dx = player.x - this.x;
            var dy = player.y - this.y;
            this.theta = atan2(dy, dx);
            
            //set the velocity
            if(frameCount % 30 === 3){
                this.vel.set(6, 0);
                this.vel.rotate(this.theta + random(-45, 45));
            }
        }
        
        //decelerate
        this.xv *= 0.9;
        this.yv *= 0.9;
        
        //don't get too fast
        this.xv = constrain(this.xv, -this.maxSpeed, this.maxSpeed);
        this.yv = constrain(this.yv, -this.maxSpeed, this.maxSpeed);
        
        //add the velocities to the position{
        
        //when the player is close
        if(this.close){
            
            //running away
            if(this.prey){
                this.x -= this.vel.x;
                this.y -= this.vel.y;
            }
        }
        
        //when the player is not close
        else{
            this.x += this.xv;
            this.y += this.yv;
        }
        
        //}
        
        //find the direction{
        
        if(this.px < this.x){
            this.facing = 1;
        }
        else{
            this.facing = -1;
        }
        
        //}
    };
    
    //killing the animal
    this.die = function(){
        if(this.health <= 0 && !this.dead){
            this.dead = true;
            this.onDeath();
        }
    };
};

//block constructor
var block = function(x, y, w, h, type, bright){
    //properties{
    
    //position
    this.x = x;
    this.y = y;
    
    //dimensions
    this.w = w;
    this.h = h;
    
    //type
    this.type = type;
    
    //brightness (determines type in the loadChunk function)
    this.bright = bright;
    
    //}
    
    //draw the block
    this.draw = function() {
        
        //draw it based on type
        switch(this.type){
            
            //grass
            case 'grass':
                //fill green
                fill(0, this.bright, 0);
            break;
            case 'ocean':
                //fill blue
                fill(0, 0, -this.bright + 255);
            break;
            case 'stone':
                //fill gray
                fill(this.bright, this.bright, this.bright);
            break;
            case 'tree':
                //trunk
                fill(87, 55, 0);
                rect(this.x, this.y, this.w, this.h);
                
                //leaves
                fill(49, 133, 0);
                ellipse(this.x + this.w/2, this.y, this.w*1.2, this.h*0.5);
            break;
        }
        
        //don't draw the rect if it's a tree, becuase the tree already draws a rect
        if(this.type !== 'tree'){
            rect(this.x, this.y, this.w, this.h);
        }
    };
};

//array for blocks
var blocks = [];

//set up chunks
for(var i = -height*1000; i < height*1000; i += height){
    chunks[i] = [];
}

//loading a chunk
var loadChunk = function(sx, sy){
    
    //find the indexs of the position given
    var indexY = floor(sy/height)*height;
    var indexX = floor(sx/width)*width;
    
    //reset that chunk
    chunks[indexY][indexX] = [];
    
    //loop through the positions in that chunk
    for(var y = sy; y < height + sy; y += cellSize){
        for(var x = sx; x < width + sx; x += cellSize){
            
            //create a noise value based on the position and the seed
            var noiseVal = noise(x*noiseScale, y*noiseScale, seed);
            
            //create a brightness based on the noise value
            var bright = map(noiseVal, 0, 1, 0, 255);
            
            //make ocean
            if(bright > 125){
                
                //push ocean into the chunk
                chunks[indexY][indexX].push(block.new(x, y, cellSize, cellSize, 'ocean', bright));
            }
            
            //make stone
            else if(bright < 95){
                
                //push stone into the chunk
                chunks[indexY][indexX].push(block.new(x, y, cellSize, cellSize, 'stone', bright));
            }
            
            //otherwise, make grass
            else{
                
                //push grass into the chunk
                chunks[indexY][indexX].push(block.new(x, y, cellSize, cellSize, 'grass', bright));
                
                //small chance for a tree to be created
                if(random() < 0.02){
                    
                    //push the tree into the chunk
                    chunks[indexY][indexX].push(block.new(x, y, cellSize, cellSize, 'tree', bright));
                }
                //small chance for an animal to be made
                else if(random() < 0.02){
                    
                    //push the animal into the chunk
                    chunks[indexY][indexX].push(animal.new(x, y, 'deer'));
                }
            }
        }
    }
};

//add a new item for testing
items.push(item.new(250, 200, 'venison', false));
items.push(item.new(300, 200, 'apple', false));
items.push(item.new(350, 200, 'apple', false));
items.push(item.new(400, 200, 'apple', false));
items.push(item.new(450, 200, 'apple', false));

var animals = [];
draw = function(){
    //set the background
    background(255);
    
    //update the camera
    cam.x += (player.x - cam.x)/cam.lag;
    cam.y += (player.y - cam.y)/cam.lag;
    
    
    pushMatrix();
    //translate to the camera position
    translate(round(-cam.x + width/2), round(-cam.y + height/2));
    
    //loop through the current chunks
    for(var i = 0; i < currentChunks.length; i ++){
        
        //loop through the blocks and animals
        for(var j = 0; j < currentChunks[i].length; j ++){
            if(currentChunks[i][j].animal){
                for(var k = 0; k < currentChunks[i].length; k ++){
                    currentChunks[i][j].collide(currentChunks[i][k]);
                }
                //add the animals
                animals.push(currentChunks[i][j]);
                if(currentChunks[i][j].dead){
                    currentChunks[i].splice(j, 1);
                }
                
            }
            else {
                noStroke();
                //draw the blocks
                currentChunks[i][j].draw();
                
                //collide the player with the block
                player.collide(currentChunks[i][j]);
            }
        }
    }
    
    for(var i = 0; i < damageAreas.length; i ++){
        damageAreas[i].draw();
        damageAreas[i].update();
        
        player.collide(damageAreas[i]);
    }
    
    //loop through the items
    for(var i = 0; i < items.length; i ++){
        
        //draw the item
        items[i].draw();
        
        //manage the interactions with the item
        player.pickUpItem(items[i]);
    }
    
    
    //loop through the animals
    for(var i = 0; i < animals.length; i ++){
        animals[i].draw();
        animals[i].move();
        for(var j = 0; j < currentChunks.length; j ++){
            for(var k = 0; k < currentChunks[j].length; k ++){
                animals[i].collide(currentChunks[j][k]);
            }
        }
        for(var k = 0; k < damageAreas.length; k ++){
            
            animals[i].collide(damageAreas[k]);
        }
        animals[i].die();
        if(animals[i].dead){
            animals.splice(i, 1);
        }
    }
    
    //move the player
    player.move();
    
    //manage the chunks
    player.chunks();
    
    //draw the player
    player.draw();
    
    //let the player attack
    player.attack();
    
    //stop translating to the camera's position
    popMatrix();
    
    //manage the hotbar
    player.manageHotbar();
    
    //manage info for the player
    player.info();
    
    //delete old attacks
    for(var i = 0; i < damageAreas.length; i ++){
        if(damageAreas[i].dead){
            damageAreas.splice(i, 1);
        }
    }
    
    //display the frameRate
    fill(255, 0, 0);
    text(~~this.__frameRate, 10, 10);
    
    //reset clicked
    clicked = false;
    
    //reset typed
    typed = [];
    
    //reset animals
    animals = [];
};


//user interaction{
keyPressed = function(){
    
    //let it know the key is pressed
    keys[keyCode] = true;
    typed[keyCode] = true;
};

keyReleased = function(){
    
    //let it know the key is no longer pressed
    keys[keyCode] = false;
};

mousePressed = function(){
    
    //set clicked and pressed to true
    clicked = true;
    pressed = true;
};

mouseReleased = function(){
    
    //set pressed to false
    pressed = false;
};
//}

//AI Testing
// Vars
var killCount = 0;

function Bean (color) {
    this.px = 200;
    this.py = 200;
    this.goto = floor(random(0, this.locations.length));
    this.color = color;
    this.direction = "left";
    this.alive = true;
}

Bean.prototype.image = (function() {
    // var osb = createGraphics(0, 135, P2D);
    
    // osb.translate(5, 0);
    background(0, 0);
    fill(255, 0, 0);
    pushMatrix();
    translate(10, 10);
    scale(83 / 400);
    
    stroke(0, 0, 0);
    strokeWeight(10);
    fill(128, 11, 41);
    rect(73,113,55,82,10);//leg 128
    rect(3,106,53,82,10);//leg 56
    
    
    rect(112,35,53,90,33);//tank 165
    
    rect(0, 0,129,152,50);//body shading/base 129
    fill(195, 16, 17);
    arc(66,34,123,120,180,386);//head
    noStroke();
    ellipse(66,63,115,148); //body light
    
    stroke(0, 0, 0);
    strokeWeight(10);
    fill(153, 203, 203);
    
    rect(-5,24,89,49, 40);//window in suit
    noStroke();
    fill(255, 255, 255);
    rect(8,36,38,10,10);//light on window
    fill(195, 16, 17);
    rect(135,42,19,18,10);
    
    fill(128, 11, 41);
    rect(77,135,47,57,10);//leg
    rect(113,107,11,57,10);//leg
    rect(6,141,47,44,10);//leg
    rect(6,108,17,44,10);//leg
    popMatrix();
    return get();
})();

Bean.prototype.locations = [[100, 200],[100, 300],[200,200],[50,100],[350,300],[300,90],[100,281],[271,261],[126,182]];

Bean.prototype.move = function () {
    if(this.px > this.locations[this.goto][0]){
        this.px -= 3;
    }
    
    if(this.px < this.locations[this.goto][0]){
        this.px += 3;
    }
    
    if(this.py > this.locations[this.goto][1]){
        this.py -= 3;
    }
    
    if(this.py < this.locations[this.goto][1]){
        this.py += 3;
    }
    
    if(dist(this.px, this.py, this.locations[this.goto][0], this.locations[this.goto][1]) <= 3){
        this.goto = floor(random(0, this.locations.length));
    }
};

Bean.prototype.draw = function () {
    if (this.alive) {
        this.move();
        if (this.px > this.locations[this.goto][0]) {
            this.direction = "right";
            image(this.image, this.px, this.py);
        } else {
            this.direction = "left";
            pushMatrix();
                translate(this.px + 48, this.py);
                scale(-1, 1);
                image(this.image, 0, 0);
            popMatrix();
        }
        
        fill(255, 0, 0);
        ellipse(this.locations[this.goto][0], this.locations[this.goto][1], 5, 5);
    } else {
        fill(0);
        text("Here lies bean", this.px, this.py);
    }
};

Bean.prototype.checkDead = function (player) {
    if (this.px >= player.px - 100 && this.px <= player.px + 100 && this.py >= player.py - 100 && this.py <= player.py + 100) {
        this.alive = false;
        killCount = killCount + 1;
        
    }
};

var lobby = [];
for (var i = 0; i < 8; i++) {
    lobby.push(new Bean(color(255)));
}

var inputs = {};

var player = new Bean(color(105, 101, 224));
player.coolDown = 300;
player.draw = function () {
    fill(0);
    text(this.coolDown, 15, 40);
    
    this.coolDown--;
    if (this.direction === "left") {
        image(this.image, this.px, this.py);
    } else {
        pushMatrix();
            translate(this.px + 48, this.py);
            scale(-1, 1);
            image(this.image, 0, 0);
        popMatrix();
    }
    if  (this.coolDown <= 0){
        this.coolDown = 0;
    }
    fill(9, 0, 255);
    triangle(this.px + 10, this.py - 15, this.px + 40, this.py - 15, this.px + 25, this.py);
};

player.findClosestBean = function (arrayOfBeans) {
    var closest = 0,
        closestdist = Infinity,
        bean,
        iter;
    
    for (var i = 0; i < arrayOfBeans.length; i++) {
        bean = arrayOfBeans[i];
        iter = dist(bean.px , bean.py, this.px, this.py);
        if (bean.alive && iter < closestdist) {
            closest = i;
            closestdist = iter;
        }
    }
    
    return arrayOfBeans[closest];
};



player.move = function () {
    if (inputs.w || inputs[UP]) {
        this.py -= 3;
    }
    
    if (inputs.s || inputs[DOWN]) {
        this.py += 3;
    }
    
    if (inputs.a || inputs[LEFT]) {
        this.direction = "left";
        this.px -= 3;
    }
    
    if (inputs.d || inputs[RIGHT]) {
        this.direction = "right";
        this.px += 3;
    }
    
    if (inputs[" "] && this.coolDown <= 0) {
        var closestBean = this.findClosestBean(lobby);
        this.px = closestBean.px;
        this.py = closestBean.py;
        closestBean.checkDead(this);
        this.coolDown = 300;
    }
};

keyPressed = function () {
    inputs[key.toString().toLowerCase()] = inputs[keyCode] = true;
};

keyReleased = function () {
    inputs[key.toString().toLowerCase()] = inputs[keyCode] = false;
};

draw = function () {
    background(255);
    // Kill Count
    text(killCount, 20, 20);
    if (killCount === 8){
        killCount = "yay";
    }
    lobby.forEach(
        function (e) {
            e.draw();
        }
    );
    
    player.move();
    player.draw();
};


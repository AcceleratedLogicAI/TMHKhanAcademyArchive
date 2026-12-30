
rectMode(CENTER);

var Names = [];

var names = [];
var name = function(x, y, name) {
    this.x = x;
    this.y = y;
    this.name = name;
    this.toWho = null;
    
    this.display = function() {
        noStroke();
        fill(100);
        rect(this.x - 100, this.y, 100, 30);
        rect(this.x + 100, this.y, 100, 30);
        
        fill(255);
        textAlign(CENTER, CENTER);
        textSize(20);
        text(this.name, this.x - 100, this.y);
        text(this.toWho, this.x + 100, this.y);
    };
};
for (var i = 0; i < Names.length; i++) {
    names.push(new name(200, (200 - (30 * (Names.length / 2))) + (30 * i), Names[i]));
}

var notPicked = Names;
var Pick = function() {
    for (var i = 0; i < names.length; i++) {
        var num = round(random(0, notPicked.length - 1));
        names[i].toWho = notPicked[num];
        notPicked.splice(num, 1);
    }
};
Pick();

draw = function() {
    background(200);
    
    for (var i = 0; i < names.length; i++) {
        names[i].display();
    }
};

var bullets = [];
var bullet = function(x, y, x1, y1){
    this.x = x;
    this.y = y;
    
    bullet.prototype.draw = function() {
        ellipse(this.x1, this.y1, 20, 20);
        
    };
    
    bullet.prototype.run = function(){
    
    bullets.push(mouseX, mouseY);
    if (this.x1 <= this.x){
        this.x1++;
    }
    };
};

draw = function() {
    background(255, 0, 0);

    for (var i = 0; i <= bullets.length; i += 2){
    var bullet1 = new bullet(bullets[0 + i], bullets[1 + i], 20, 20);
    bullet1.draw();

    }
    
    
    mouseClicked = function(){
    bullet1.run();
    println(bullets);
    };
    
};


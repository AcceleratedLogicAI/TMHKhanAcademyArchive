// Collisions
var collide = function(obj1, obj2) {
    if (obj1.x < obj2.x + obj2.w && obj1.x + obj1.w > obj2.x &&           obj1.y < obj2.y + obj2.h && obj1.y + obj1.h > obj2.y) {
        return true; // collision is true
    }    
};

var blocks = [13, 0, 100, 0];
// The Scanner simulation
var Scanner = function(x, y, upTrue, downTrue, leftTrue, rightTrue, scanArray){
    this.x = x;
    this.y = y;
    
    Scanner.prototype.draw = function(){
    fill(20, 20, 20);
    rect(this.x, this.y, 20, 20);
    };
    
    Scanner.prototype.move = function(){
        if (this.x <= 300){
            this.x++;
        }
    };
    
    Scanner.prototype.applyCollision = function(velx, vely) {
    for (var i = 0; i < blocks.length; i++) {
        rect(blocks[i], blocks[i + 1], blocks[i + 2], blocks[i + 3]);
        if (collide(this, blocks[i] === true)) {

            
        }
        }
    
};
    
    
};

  



draw = function() {
     

    background(220);
    var p1 = new Scanner(10, 10);
    p1.draw();
    p1.applyCollision();
    p1.move();
};
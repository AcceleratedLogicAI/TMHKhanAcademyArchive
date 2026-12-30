// Vars
var x = mouseX;
var Y = mouseY;
// Block
var dirtBlock = function(x, y, l, w){
this.x = x;
this.y = y;
this.w = w;
this.l = w;
};
dirtBlock.prototype.draw = function(){
pushMatrix();
translate(this.x, this.y);
fill(112, 0, 0);
rect(0, 0, 20, 20);
popMatrix();
};
dirtBlock.prototype.collide = function(){};
var dirt = new dirtBlock(); 
dirt.draw();

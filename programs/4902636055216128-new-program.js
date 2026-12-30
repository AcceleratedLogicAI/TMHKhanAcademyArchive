randomSeed(3333);
rectMode(CENTER);


var x = function(x,y, x2, y2, r,g,b,t) {

noFill();
stroke(r,g,b,t);
bezier(x+random(23),y+random(-8),x+random(2),y+random(36),x+random(13),y,x+random(8),y+28);

};

background(18, 33, 6);
for (var j = -405; j < 400; j-=-10) {
 
 for (var i = 260; i < 851; i += 1.5) {
    x(random(i,-16),j+390,random(i,165),50, random(5),random(60),random(7),255);
  }
  
}
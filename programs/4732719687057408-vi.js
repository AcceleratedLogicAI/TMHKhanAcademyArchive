var start = false; 

var cueball = function(x,y,m,color){
this.x = x;
this.y = y;
this.m = m;
this.color = color;


};
cueball.prototype.draw = function() {
if(this.color === 1){fill(114, 225, 242);}else{fill(176, 60, 176);}
ellipse(this.x,this.y,this.m/2,this.m/2);    



};
cueball.prototype.shoot = function(v,a){
this.a = a;
this.velocity = v;

};
cueball.prototype.move = function () {
this.Vy =this.velocity * -sin(this.a);   
this.Vx =this.velocity * cos(this.a);
this.y = this.y + this.Vy;
this.x = this.x + this.Vx;
};

cueball.prototype.col = function(){
if(this.x >= 300){


}


};



var ball1 = new cueball(251,227,60,blue);
var ball2 = new cueball(400,227,60,green);
var angleFind = function(){
stroke(0, 173, 0);
strokeWeight(3);

//line(ball1.x,ball1.y,mouseX,mouseY);


this.Dx = mouseX-ball1.x;
this.Dy = ball1.y-mouseY;
acos(this.Dx);

//line(ball1.x,ball1.y,this.Dx+ball1.x,ball1.y);
//line(ball1.x+this.Dx,ball1.y,ball1.x+this.Dx,ball1.y-this.Dy);
//line(ball1.x,ball1.y,ball1.x+this.Dx,ball1.y-this.Dy);

this.ang = atan2(this.Dy,this.Dx);

if(this.ang < 0){
    this.ang = this.ang+360;
}

//println(this.ang+180);
noStroke();
return this.ang;

};
var ang = 0;
mouseClicked = function(){
start = true;
angleFind();

ang = angleFind();
ball1.shoot(2,angleFind());
//println(angleFind());
};



draw = function() {
  background(255, 255, 255);
  ball1.draw();
 
  if(start){
ball1.move();

} 
ball1.col();

angleFind();
};

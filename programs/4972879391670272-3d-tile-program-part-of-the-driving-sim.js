//arrow keys to rotate



var distanz = 200;
var prox = -distanz;
var s = 73;
var dirv = 0;
var dirh = 0;
var square_nodes = function(x,y,d,s,rh,sl){
strokeWeight(5);
pushMatrix();
translate(x,y);
if(sl === false){
point(s*-cos(rh+45),s*-sin(rh+45)*(400/((400-d)+(s*+sin(rh+45)))));
point(s*+sin(rh+45),s*-cos(rh+45)*(400/((400-d)+(s*+cos(rh+45)))));
point(s*+cos(rh+45),s*+sin(rh+45)*(400/((400-d)+(s*-sin(rh+45)))));
point(s*-sin(rh+45),s*+cos(rh+45)*(400/((400-d)+(s*-cos(rh+45)))));
}else if(sl === true){
point(s*-cos(rh+45),s*-sin(rh+45)*(400/((400-d)+(s*+sin(rh+45)))));
point(s*+sin(rh+45),s*-cos(rh+45)*(400/((400-d)+(s*+cos(rh+45)))));
point(s*+cos(rh+45),s*+sin(rh+45)*(400/((400-d)+(s*-sin(rh+45)))));
point(s*-sin(rh+45),s*+cos(rh+45)*(400/((400-d)+(s*-cos(rh+45)))));
strokeWeight(2);
line((200-x)+200*(tan(rh)),200-y,200-x+prox*tan(rh),400-y);
line((200-x)+200*tan(rh+90),200-y,200-x+prox*tan(rh+90),400-y);
line((200-x)+200*tan(rh-90),200-y,200-x+prox*tan(rh-90),400-y);
}
popMatrix();
};
var square = function(x,y,d,s,rh){

pushMatrix();
translate(x,y);
strokeWeight(2);
quad(s*-cos(rh+45),s*-sin(rh+45)*(400/((400-d)+(s*+sin(rh+45)))),s*+sin(rh+45),s*-cos(rh+45)*(400/((400-d)+(s*+cos(rh+45)))),s*+cos(rh+45),s*+sin(rh+45)*(400/((400-d)+(s*-sin(rh+45)))),s*-sin(rh+45),s*+cos(rh+45)*(400/((400-d)+(s*-cos(rh+45)))));
popMatrix();
};
var keys = [];
draw = function() {
var obdist = 200*(tan(atan2(200,prox-200)));
var vpx1 = 200+200*tan(dirh);
var vpx2 = 200+prox*tan(dirh);
var vpy1 = 200+200*tan(dirh+90);
var vpy2 = 200+prox*tan(dirh+90);
var vpz1 = 0;
var vpz2 = 0;
strokeWeight(2);
background(255, 255, 255);
keyPressed = function(){
keys[keyCode] = true;
};
keyReleased = function(){
keys[keyCode] = false;
};
fill(0, 0, 0);
//text(keys.length,20,28);
text(dirh,20,60);
if(keys[39]){
dirh++;
}
if(keys[37]){
dirh--;
}
if(dirh >= 361){
dirh = 1;
}
if(dirh <=-1){
dirh = 359;
}

noFill();
line(0,200,400,200);


ellipse(200,50,80,80*(400/(400-prox)));
line(200,50,200+40*sin(dirh),50-40*cos(dirh)*(400/(400-prox)));

//line(200+200*(tan(dirh)),200,200+prox*tan(dirh),400);
//line(200+200*tan(dirh+90),200,200+prox*tan(dirh+90),400);
//line(200+200*tan(dirh-90),200,200+prox*tan(dirh-90),400);
//line(200,200,0,400);



quad(20,20,20,40,40,40,40,20);

square_nodes(200,200-obdist,prox,s,dirh,false);
square(200,200-obdist,prox,s,dirh,false);

};

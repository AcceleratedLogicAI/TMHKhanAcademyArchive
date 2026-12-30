var nums = [0, 0, 0, 0];
var s = 0;
var num = 0;
var Text;
var mouse_pressed =  0;
var r = random(1, 30);
var mm = random(0, 1);
var c = color(255, 0, 0);
colorMode(HSB);
textAlign(CENTER);
var a = 4;
mouseClicked=function(){mouse_pressed=true;};
draw = function(){
num=nums[0]+nums[1]+nums[2]+nums[3];
var rr = round(r);
var m = round(mm);
background(0);
for(var i = 0;i<255;i++){
pushMatrix();
translate(200, 200);
stroke(i, 255, 255);
rotate(i*2+i*a);
rect(i-200, -200, 1, i);
popMatrix();
}
a+=0.01;
stroke(0, 0, 0, 150);
fill(0, 0, 0, 150);
rect(0, 0, 400, 400);
fill(c);
textSize(40);
text(Text, 200, 200);
textSize(12);
text("click the mouse to move on", 200, 350);
{
for(var i = 0;i<6;i++){
}
if(s===0){
Text="pick a number\nbetween 1 & 10";
}
if(s===1){
if(m===0){
Text="subtract "+rr;
nums[0]=-rr;
}else{
Text="add "+rr;
nums[0]=rr;
}
}
if(s===2){
if(m===0){
Text="subtract "+rr;
nums[1]=-rr;
}else{
Text="add "+rr;
nums[1]=rr;
}
}
if(s===3){
if(m===0){
Text="subtract "+rr;
nums[2]=-rr;
}else{
Text="add "+rr;
nums[2]=rr;
}
}
if(s===4){
if(m===0){
Text="subtract "+rr;
nums[3]=-rr;
}else{
Text="add "+rr;
nums[3]=rr;
}
}
if(s===5){
Text="subtract your\n1st number";
}
if(s===6){
Text="is your ending\nnumber "+num+"?";
}
}
if(mouse_pressed){
c=color(random(100, 255), 255, 255);
mm=random(0, 1);
r=random(1, 20);
s++;
mouse_pressed=false;
}
};

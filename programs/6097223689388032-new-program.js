
var comp = function(x, y){
fill(92, 92, 92);
rect(x + 140, y + 20, 70, 90);
fill(19, 176, 10);
stroke(0, 0, 0);
strokeWeight(5);
rect(x + 150, y + 20, 50, 50, 20);
fill(209, 198, 198);
rect(x + 155, y + 76, 40, 15);
noStroke();

};
background(173, 173, 173);
// The Computers  
comp(-211, -20);
comp(-139, -20);
comp(-71, -20);
comp(64, -20);
comp(126, -20);
comp(190, -20);
comp(256, -20);
comp(-2, -20);
comp(325, -20);
comp(394, -20);
var pod = function(x, y){
// The Glass
fill(0, 255, 213, 100);
rect(x + 119, y + 197, 83, 150, 20);
// The Base
fill(128, 128, 128);
quad(x + 221, y + 388, x + 197, y + 344, x + 128, y + 344, x + 107, y + 388);
};
// The Pods
pod(20, 20);
pod(267, 20);
pod(267, 217);
pod(20, 217);
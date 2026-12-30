// Variables
var acceleration = 0;
var deceleration = 0;
var plus = 100;

// The Draw Functin
draw = function() {
// The Background
background(255, 255, 255);
// Pendulum
pushMatrix();
translate(169, 182);
rotate(plus - deceleration);
line(0, 0, 100, 100);
plus = plus + 5.02;
deceleration = deceleration +5.01;
popMatrix();
if (plus === deceleration){
    deceleration = false;
    plus = false;
    fill(255, 0, 0);
text(deceleration + " , " + plus, 20, 200); 
}
fill(255, 0, 0);
text(deceleration + " , " + plus, 20, 20); 
};

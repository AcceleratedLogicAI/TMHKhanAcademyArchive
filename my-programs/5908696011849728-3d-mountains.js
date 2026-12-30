// The Variable and Setup
var t = 0;
frameRate(40);
var draw = function() {
  // Noise
  var n = noise(t);
  // Map
  var x = map(n, 0, 1, 0, width);
  rect(t * 100, 0, 20, x);
  
  t += 0.01;
};
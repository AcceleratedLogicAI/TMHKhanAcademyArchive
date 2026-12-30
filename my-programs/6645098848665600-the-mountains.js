// The Variable(s)
var t = 0;
 
var draw = function() {
  // Noisy-ness
  var n = noise(t);
  
  // Map
  var x = map(n, 0, 1, 0, width);
  rect(t*100, 0, 1, x);
  
  t += 0.01;
};
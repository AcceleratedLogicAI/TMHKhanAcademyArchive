/**Subscribe?
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712
Started and Finished on AUG 8, 2021
**/
// Var
var x = color(250, 90, 200);
var y = color(0, 0, 0);
var scene = 1;
var fade = 0;
draw = function() {
for (var i = 0; i <= 400; i++){
    strokeWeight(0.1);
    stroke(lerpColor(x, y, i));
line(i, i, i, fade);
}
fade++;
};

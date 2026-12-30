/**Aug 8 22
 * Subscribe?
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// Code 
{
// The Variables
var rot = 0;
// The Draw Function
draw = function() {
pushMatrix();
translate(61, 0);
    rotate(rot);
    
    stroke(random(0, 255), random(0, 255), random(0, 255)); 
    line(592, 0, random(0, 100), 100);

popMatrix();
rot = rot + 0.3;
image(getImage("avatars/aqualine-sapling"), 20, 20);
image(getImage("avatars/aqualine-tree"), 155, 20);
};

}

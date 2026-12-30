/*
Guess I'm in on the trend now again...

He may be old, but he's also... a funky breakdancer.

Update: Made him faster. No time for framerate caps here!

Update 2: On the plus side, he's not so BLUE anymore.

Update 3: Changed it back to the old title, for consistency.

Update 4: Aw, Oh Noes, you're no fun...

Update 5: Oh Noes has stopped complaining and has joined in on the fun!
*/


var r = 0;
var change = 0;

draw = function() {
    background(r, r, r);
    pushMatrix();
    translate(200,200);
    rotate(frameCount*50);
    scale(sin(frameCount*2), sin(frameCount*-250));
    image(getImage("avatars/old-spice-man"), 0, 0, 200, 130+10*sin(20*frameCount));
    scale(sin(frameCount*2), sin(frameCount*-2));
    image(getImage("creatures/OhNoes-Happy"), 0, 0, 200, 130+10*sin(20*frameCount));
    popMatrix();
    if (r > 254) {
        change = -1;
    }
    if (r < 1) {
        change = 1;
    }
 
 r=r+change;
 
};



// This is fun!




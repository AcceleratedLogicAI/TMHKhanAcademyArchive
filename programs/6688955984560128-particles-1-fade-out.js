/**

Particles Example # 1
Gray Wolf, December 2021

@Summary
Click the screen to add a particle.

When a particle's opacity is zero it will be removed from the array

@Game_Examples
This makes up part of my game examples. I'm hoping to make a bunch of small programs that focus on just one or two items that form some part of a game.

All of my game examples can be found in my subpage under the Tutorials section (see subscribe link at the bottom of the comments)

@Subscribe
Want to be notified when I create a new program? Sub here:
https://www.khanacademy.org/cs/gray-wolf/4876588413698048

**/

//array to hold the particles
var particles = [];

//add new particle
var addParticle = function() {
    particles.push({
        x: mouseX,
        y: mouseY,
        vx: random(-1, 1),
        vy: random(-1, 1),
        diameter: random(15, 20),
        color: color(232, 25, 32),
        //set a slightly different starting opacity
        opacity: random(200, 255) | 0
    });
};

//run the particles
var runParticles = function() {
    noStroke();
    for(var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        
        //reduce the opacity
        p.opacity = constrain(p.opacity - 2, 0, 255);
        
        //set the fill color (plus opacity)
        fill(p.color, p.opacity);

        //move the particles
        p.x+= p.vx;
        p.y+= p.vy;
        
        //draw the particle
        ellipse(p.x, p.y, p.diameter, p.diameter);
        
        //if the opacity is zero then remove the particle
        if(p.opacity === 0) {
            particles.splice(i, 1);
        }
    }
};

draw = function() {
    background(255);
    
    runParticles();

    //TESTING PURPOSES ONLY
    //shows how many items are in the particles array
    pushStyle();
        textAlign(CENTER, CENTER);
        textSize(70);
        fill(0, 20);
        text(particles.length, width / 2, height / 2);
        text("click", width / 2, 50);
    popStyle();
};

mouseClicked = function() {
    //add 10 particles
    for(var i = 0; i < 10; i++) {
        addParticle();
    }
};


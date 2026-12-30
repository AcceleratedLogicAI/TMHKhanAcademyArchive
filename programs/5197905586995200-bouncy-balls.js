/**
 * 
 * PLEASE SUBSCRIBE TO MEEEEE!
 * 
 * IF you do, I'll sub to you.
 * 
 * And you'll be able to see my cool things. :)
 * 
 * https://www.khanacademy.org/computer-programming/my-super-condensed-subpage/6388763035615232
 * 
**/
 
var balls = [];

var world = {
    gravity: 1.0, // pixels per second
    resistance: 0.0, // Air resistance
    friction : 0.00 // Ground resistance
};

var grabbed = "";
var _size = 25;

function mouseOverRect(x, y, width, height) {
    if (
        mouseX > x &&
        mouseY > y &&
        mouseX < x + width &&
        mouseY < y + height
    ) {
        return true;
    }
}

draw = function() {
    colorMode(HSB, 100);
    background(0, 0, 100);
    
    for (var i = 0; i < balls.length; i++) {
        var b = balls[i];
        noStroke();
        fill(b.hue, 100, 100);
        ellipse(b.x, b.y, b.r * 2, b.r * 2);
        
        b.velocityY += world.gravity;
        b.velocityY *= 1 - world.resistance;
        b.y += b.velocityY;
        
        b.velocityX *= 1 - world.resistance;
        b.x += b.velocityX;
        
        
        if (b.y + b.r > 600) {
            b.y -= (b.y + b.r) - 600;
            b.velocityY = -b.velocityY * b.e;
            b.velocityX *= 1 - world.friction;
        }
        
        if (b.x + b.r > 600) {
            b.x -= (b.x + b.r) - 600;
            b.velocityX = -b.velocityX * b.e;
        }
        if (b.x - b.r < 0) {
            b.x += 0 - (b.x - b.r);
            b.velocityX = -b.velocityX * b.e;
        }
        
        // if (b.y > 600 - b.r) {
        //     b.y -= b.velocityY;
        //     b.velocityY *= -1;
        // }
        for (var j = 0; j < balls.length; j++) {
            var c = balls[j];
            if (j !== i && dist (b.x, b.y, c.x, c.y) < b.r + c.r) {
                
                // b.x -= b.velocityX / 2;
                // b.y -= b.velocityY / 2;
                // c.x -= c.velocityX / 2;
                // c.y -= c.velocityY / 2;
                
                
                var deltaX = c.x - b.x;
                var deltaY = c.y - b.y;
                
                var distance = sqrt(sq(deltaX) + sq(deltaY));
                
                var normalizedX = deltaX / distance;
                var normalizedY = deltaY / distance;
                
                var deltaVelocityX = c.velocityX - b.velocityX;
                var deltaVelocityY = c.velocityY - b.velocityY;
                
                var relativeVelocity = (deltaVelocityX * normalizedX) + (deltaVelocityY * normalizedY);
                
                var elasticity = (b.e + c.e) / 2;
                
                var impulse = (-2 * elasticity * relativeVelocity * b.mass * c.mass) / (b.mass + c.mass);
                
                b.velocityX -= (impulse * normalizedX) / b.mass;
                b.velocityY -= (impulse * normalizedY) / b.mass;
                
                c.velocityX += (impulse * normalizedX) / c.mass;
                c.velocityY += (impulse * normalizedY) / c.mass;
                
                
                var overlap = (b.r + c.r) - distance;
                if (overlap > 0) {
                    var correctionX = normalizedX * (overlap / 2);
                    var correctionY = normalizedY * (overlap / 2);
            
                    b.x -= correctionX;
                    b.y -= correctionY;
                    c.x += correctionX;
                    c.y += correctionY;
                }
                
            }
        }
    }
    
    if (!mouseIsPressed) {
        grabbed = "";
    }
    
    colorMode(RGB, 255);
    noStroke();
    fill(0, 0, 0);
    rect(0, 0, 600, 50);
    fill(61, 61, 61);
    rect(0, 50, 600, 50);
    
    fill(255, 255, 255);
    textSize(20);
    text("Gravity:", 10, 30);
    text(world.gravity.toFixed(1), 210, 33);
    strokeWeight(15);
    stroke(184, 184, 184);
    line(95, 25, 195, 25);
    stroke(107, 107, 107);
    line(95, 25, 95 + world.gravity * 20, 25);
    strokeWeight(15);
    if (
        mouseOverRect(95, 15, 100, 20) || grabbed === "gravity"
    ) {
        if (dist(mouseX, mouseY, 95 + world.gravity * 20, 25) < 10) {
            stroke(125, 125, 125);
            if (mouseIsPressed && mouseX > 95 && mouseX <= 195) {
                stroke(133, 133, 133);
                grabbed = "gravity";
                world.gravity = (mouseX - 95) / 20;
            }
        }
        strokeWeight(20);
    }
    point(95 + world.gravity * 20, 25);
    
    
    fill(255, 255, 255);
    textSize(20);
    text("Size:", 10, 80);
    if (_size === 0) {
        text("Random", 210, 83);
    } else {
        text(_size, 210, 83);
    }
    strokeWeight(15);
    stroke(184, 184, 184);
    line(95, 75, 195, 75);
    stroke(107, 107, 107);
    line(95, 75, 95 + _size * 2, 75);
    strokeWeight(15);
    if (
        mouseOverRect(95, 65, 100, 20) || grabbed === "size"
    ) {
        if (dist(mouseX, mouseY, 95 + _size * 2, 75) < 10) {
            stroke(125, 125, 125);
            if (mouseIsPressed && mouseX >= 95 && mouseX <= 195) {
                stroke(133, 133, 133);
                grabbed = "size";
                _size = round((mouseX - 95) / 2);
            }
        }
        strokeWeight(20);
    }
    point(95 + _size * 2, 75);
};

mousePressed = function() {
    if (mouseY > 100) {
        var r = random(0, 50);
        if (_size > 0) {
            r = _size;
        }
        var c = random(0, 100);
        balls.push({
            x: mouseX,
            y: mouseY,
            r: r,
            velocityX: 0,
            velocityY: 0,
            e: 0.8,
            mass: r,
            hue: c
        });
    }
};


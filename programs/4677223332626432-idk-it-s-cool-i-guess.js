
var points = [];
var distances = [];
var pointSizes = [];
var sizes = [10, 8, 6, 5, 5, 5, 4, 4, 4, 4, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]; // For each number in this array, another node is added to the tale. The number represents the size of the node

for (var i = 0; i < sizes.length; i++) {
    points.push(new PVector(mouseX, mouseY));
    distances.push(sizes[i]);
    pointSizes.push(5);
}

var headVel = new PVector(0, 0);
var speed = 0;
var maxSpeed = 4;
draw = function() {
    background(220, 220, 220);
    
    var mouse = new PVector(mouseX, mouseY);
    var direction = PVector.sub(mouse, points[0]);
    direction.normalize();
    direction.mult(1 + speed/maxSpeed);
    
    if (dist(points[0].x, points[0].y, mouseX, mouseY) > maxSpeed * 10) {
        headVel.add(direction);
        headVel.limit(speed);
        speed += 0.05;
        speed = constrain(speed, 0, maxSpeed);
    } else {
        headVel.mult(0.9);
        speed *= 0.9;
        if (headVel.mag() < 0.25) {
            headVel.set(0, 0);
        }
        if (speed < 0.25) {
            speed = 0;
        }
    }
    points[0].add(headVel);
    
    for (var i = 1; i < points.length; i++) {
        var target = points[i - 1];
        var current = points[i];
        var d = dist(current.x, current.y, target.x, target.y);
        var angle = atan2(target.y - current.y, target.x - current.x);
        
        if (d !== distances[i]) {
            var biggestDist = distances[i-1] + distances[i];
            var dx = cos(angle) * (d - biggestDist);
            var dy = sin(angle) * (d - biggestDist);
            current.x += dx;
            current.y += dy;
        }
    }
    
    noStroke();
    fill(50);
    for (var i = 0; i < points.length; i++) {
        ellipse(points[i].x, points[i].y, pointSizes[i], pointSizes[i]);
    }
    noFill();
    strokeWeight(1);
    stroke(0, 50);
    for (var i = 0; i < points.length; i++) {
        ellipse(points[i].x, points[i].y, distances[i]*2, distances[i]*2);
    }
};

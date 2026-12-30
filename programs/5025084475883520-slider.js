colorMode(HSB);

var sliders = [{
    x: 70,
    y: 350,
    length: 100,
    thickness: 10,
    color: color(150, 255, 255),
    dot: {
        x: 70,
        y: 350,
        size: 20,
        moving: false,
    },
}];

function addSlider(x, y, currentColor, length, thickness, dotSize) {
    sliders.push({x: x, y: y, color: currentColor, length: length, thickness: thickness, dot: {x: x, y: y, size: dotSize, moving: false}});
}

addSlider(119, 350, color(255, 255, 255), 100, 10, 20);
addSlider(119, 100, color(0, 255, 255), 100, 10, 20);
addSlider(119, 130, color(70, 255, 255), 100, 10, 20);
addSlider(119, 160, color(180, 255, 255), 100, 10, 20);

draw = function() {
    background(255, 0, 255);
    for(var i = 0; i < sliders.length; i ++) {
        stroke(sliders[i].color);
        strokeWeight(sliders[i].thickness);
        line(sliders[i].x, sliders[i].y, sliders[i].x + sliders[i].length, sliders[i].y);
        strokeWeight(1);
        ellipse(sliders[i].dot.x, sliders[i].dot.y, sliders[i].dot.size, sliders[i].dot.size);
    }
};

function mousePressed() {
    for(var i = 0; i < sliders.length; i ++) {
        if(dist(mouseX, mouseY, sliders[i].dot.x, sliders[i].dot.y) < sliders[i].dot.size / 2) {
            sliders[i].dot.moving = true;
        }
    }
}

function mouseReleased() {
    for(var i = 0; i < sliders.length; i ++) {
        sliders[i].dot.moving = false;
    }
}

function mouseDragged() {
    for(var i = 0; i < sliders.length; i ++) {
        if(sliders[i].dot.moving) {
        sliders[i].dot.x = constrain(mouseX, sliders[i].x, sliders[i].x + sliders[i].length);
        }
    }
}
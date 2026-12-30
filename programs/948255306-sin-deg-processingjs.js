// draw the axes
stroke(148, 148, 148);
line(0, 200, 400, 200);
line(200, 0, 200, 400);

strokeWeight(2);
stroke(0, 173, 23);

var angle = -200;

draw = function() {
    var y = -100 * sin(angle);
    point(angle + 200, y + 200);

    angle += 5;
};
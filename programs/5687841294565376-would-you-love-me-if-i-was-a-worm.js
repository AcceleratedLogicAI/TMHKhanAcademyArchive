// Move mouse (may need to restart)

function vec2(x, y) {
    return [x, y];
}

function vec3(x, y, z) {
    return [x, y, z];
}

function length(v) {
    return Math.sqrt(v[0] * v[0] + v[1] * v[1]);
}

function normalize(v) {
    var lv = length(v) !== 0 ? length(v) : 0;
    return [v[0] / lv, v[1] / lv];
}

var nodes = [];

for (var i = 0; i < 150; ++i) {
    nodes.push(vec3(0, 0, 50 - i * 0.33 + 5));
}

draw = function() {
    background(0);
    nodes[0][0] = mouseX;
    nodes[0][1] = mouseY;
    noFill();
    stroke(255);
    beginShape(CLOSE);
    vertex(nodes[0][0], nodes[0][1]);
    for (var i = 1; i < nodes.length; ++i) {
        // Draw vector from anchor node to current node
        var p = normalize(vec2(
            nodes[i][0] - nodes[i - 1][0],
            nodes[i][1] - nodes[i - 1][1]
        ));
        
        // Scale the vector to the desired distance
        p[0] *= 5;
        p[1] *= 5;
        
        // Translate the vector back to the anchor position
        p[0] += nodes[i - 1][0];
        p[1] += nodes[i - 1][1];
        
        // Update current node position
        nodes[i][0] = p[0];
        nodes[i][1] = p[1];
        
        // Draw nodes
        fill(255);
        stroke(255);
        ellipse(nodes[i][0], nodes[i][1], nodes[i][2], nodes[i][2]);
    }
};
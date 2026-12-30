
var polygon = [[150, 190], [150, 100], [250, 200], [320, 300], [50, 150]];

function v2cross(pt) {
    return [pt[1], -pt[0]];
}

function v2dot(a, b) {
    return a[0] * b[0]+ a[1] * b[1];
}

function v2add(a, b) {
    return [a[0] + b[0], a[1] + b[1]];
}

function v2sub(a, b) {
    return [a[0] - b[0], a[1] - b[1]];
}

function v2madd(a, b, c) {
    return [a[0] + b[0] * c, a[1] + b[1] * c];
}

function v2scale(a, b) {
    return [a[0] * b, a[1] * b];
}

function v2normalize(a) {
    return v2scale(a, 1.0 / sqrt(v2dot(a, a)));
}

function draw() {
    background(255);

    noFill();
    
    // Mouse.
    
    polygon[polygon.length - 1] = [ mouseX, mouseY ];

    // Original points.    
    stroke(0, 0, 255);
    beginShape();
    for(var i = 0; i < polygon.length; i++) {
        vertex(polygon[i][0], polygon[i][1]);
    }
    endShape(CLOSE);

    // Corner radii.
    stroke(0);
    for(var i = 0; i < polygon.length; i++) {
        ellipse(polygon[i][0], polygon[i][1], 50.0, 50.0);
    }

    // Outer point normals.
    var point_dirs = [];
    var point_normals = [];
    for(var i = 0; i < polygon.length; i++) {
        var i2 = (i + 1) % polygon.length;
        
        var v0 = polygon[i];
        var v1 = polygon[i2];
        
        var d = v2normalize(v2sub(v1, v0));
        point_dirs.push(d);
        point_normals.push(v2cross(d));
    }

    // Outer points.
    stroke(255, 0, 0);
    beginShape();
    for(var i = 0; i < polygon.length; i++) {
        var i2 = (i === 0 ? polygon.length : i) - 1;

        var v0 = polygon[i2];
        var v1 = polygon[i];

        var d0 = point_dirs[i2];
        var d1 = point_dirs[i];

        var n0 = point_normals[i2];
        var n1 = point_normals[i];

        var a = v2dot(n1, d0);
        var b = v2dot(d0, d1);

        if(a > 0.0 && b < 0.0) {
            var p = v2madd(v2madd(v1, n0, 25.0), d0, 25.0);
            vertex(p[0], p[1]);
            p = v2madd(v2madd(v1, n1, 25.0), d1, -25.0);
            vertex(p[0], p[1]);
        } else {
            var n = v2normalize(v2add(n0, n1));
            var s = 1.0 / v2dot(n, n0);
            n = v2scale(n, s);
            var p = v2madd(v1, n, 25.0);
            vertex(p[0], p[1]);
        }
    }
    endShape(CLOSE);
}
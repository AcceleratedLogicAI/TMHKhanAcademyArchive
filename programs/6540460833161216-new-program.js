
var arr = [];
var int = [];

var s = 250;
var n = 5;
var tx = 100;
var ty = 100;
var fd = 0;

stroke(0);
strokeWeight(1.5);

pushMatrix();
    translate(tx, ty);
    for (var i = 0; i < n + 1; i++) {
        line(0, s - i * s / n, 0 + i * s / n, 0);
        
        var yp = s - i * s / n;
        var xp = 0 + i * s / n;
        
        arr.push({
            p1: {
                x: tx + 0, 
                y: ty + yp,
            },
            p2: {
                x: tx + xp,
                y: ty + 0,
            },
        });
    }
popMatrix();

function inter(p1, p2, p3, p4) {
    var m1 = (p2.y - p1.y) / (p2.x - p1.x);
    var m2 = (p4.y - p3.y) / (p4.x - p3.x);
    
    var b1 = p1.y - m1 * p1.x;
    var b2 = p3.y - m2 * p3.x;
    
    var xint = (b2 - b1) / (m1 - m2);
    var yint = m1 * xint + b1;
    
    return {
        x: xint,
        y: yint,
    };
}

int.push(arr[1].p1);

for (var i = 0; i < arr.length - 1; i++) {
    int.push(inter(arr[i + 1].p1, arr[i + 1].p2, arr[i].p1, arr[i].p2));
}

int.splice(1, 1);

strokeWeight(5);

for (var i = 0; i < arr.length; i++) {
    point(arr[i].p1.x, arr[i].p1.y);
    point(arr[i].p2.x, arr[i].p2.y);
}

strokeWeight(10);

for (var i = 0; i < int.length; i++) {
    point(int[i].x, int[i].y);
}



for (var i = 0; i < int.length - 1; i++) {
    /*if (i === 0) {
        fd += dist(int[0].x, int[0].y, int[2].x, int[2].y);
    } else if (i === 1) {
        i = 2;
    } else {*/
        fd += dist(int[i].x, int[i].y, int[i + 1].x, int[i + 1].y);
    //}
}

function distance(p1, p2) {
    return sqrt((p2.x - p1.x) * (p2.x - p1.x) + (p2.y - p1.y) * (p2.y - p1.y));
}

fd += 2 * s / n;

var a = 4;
println(dist(int[a].x, int[a].y, 350, 350));

random();

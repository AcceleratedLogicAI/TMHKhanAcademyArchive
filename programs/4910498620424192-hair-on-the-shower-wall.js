



// what fun.

// also kinda gross ngl















// and no i am not back ;)








cursor("none");
strokeJoin(ROUND);
frameRate(0);

// length of a segment
var l = 3;
// number of segments
var seg = 100;


var arr = (function() {
    var a = [];
    for(var i = 0; i < seg; i++) {
        a.push([0, 0]);
    }
    return a;
})();

var pull = function(n) {
    if (n === 0) {
        arr[n][0] = mouseX;
        arr[n][1] = mouseY;
    } else {
        var a = atan2(arr[n][0] - arr[n - 1][0], arr[n][1] - arr[n - 1][1]);
        arr[n][0] = arr[n - 1][0] + sin(a)*l;
        arr[n][1] = arr[n - 1][1] + cos(a)*l;
    }
};

draw= function() {
    background(255, 252, 250);
    noFill();
    stroke(54, 35, 18);
    beginShape();
    for(var i = 0; i < arr.length; i++) {
        pull(i);
        vertex(arr[i][0], arr[i][1]);
    }
    endShape();
};

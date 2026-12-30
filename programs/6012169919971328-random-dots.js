stroke(0);
strokeWeight(3);
for (var i = 0; i <= 400; i += 20) {
    for (var j = 0; j <= 400; j += 20) {
        if (random(0, 1) < 0.5) {
            point(i, j);   
        }
    }
}

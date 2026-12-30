
var img = get(0, 0, 200, 200);

var r = [];
for(var i = 0; i < 255; i++) {
    r.push(color(i));
}

frameRate(undefined);
draw = function() {
    img.loadPixels();
    for(var i = 0; i < img.width; i++) {
        for(var j = 0; j < img.height; j++) {
            img.set(i, j, r[((i + 28)*(j + 28) + frameCount*3) % r.length]);
        }
    }
    img.updatePixels();
    image(img, 0, 0, 400, 400);
    println(this.__frameRate);
};
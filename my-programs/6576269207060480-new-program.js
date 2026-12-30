draw = function() {
    background(255, 255, 255);
// Down Line
strokeWeight(3);
for (var i = 0; i <= 600; i = i + 30){
    line(0, i, 600, i);
}
for (var io = 0; io <= 600; io = io + 30){
line(io, 0, io, 600);
} 
// X axis
strokeWeight(5);
line(0, 300, 600, 300);
// Y axis
line (300, 0, 300, 600);
};

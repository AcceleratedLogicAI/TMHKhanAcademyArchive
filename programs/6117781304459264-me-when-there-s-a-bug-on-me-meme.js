textFont(createFont("Tahoma Bold"), 20);
strokeWeight(3);
var draw = function() {
    background(255);
    fill(255, 0, 0);
    rect(160, 239, 70, 100, 5);
    fill(235, 206, 162);
    ellipse(194, 205, 72, 73);
    fill(0, 0, 0);
    ellipse(180, 207, 10, 30);
    ellipse(209, 207, 10, 30);
    if (mouseIsPressed) { text("Mom:\nStop break dancing.\n\nMe: Nah", 119, 94); }
    else { text("Me when there's\na bug on me", 126, 84); }
    for (var i = -1;++i < 4;) { line(165 + i % 2 * 60, 239 + 100 * floor(i / 2), random(160, 230), random(239, 339)); }
    for (var i = 0;++i < 15;) { point(random(70) + 160, random(100) + 239); }
};
// As of 20/11/26, This has 16 lines and 219 votes. This program has over 13 times votes than lines.
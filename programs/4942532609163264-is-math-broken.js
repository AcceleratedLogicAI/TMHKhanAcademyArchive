//is math broken????
var st = 0;
var T = [
    "THE IMPOSSIBLE PROOF",
    "STEP 1",
    "STEP 2",
    "STEP 3",
    "STEP 4",
    "STEP 5",
    "STEP 6",
    "STEP 7",
    "STEP 8",
    "WAIT A SECOND...",
    "MATH HAS BROKEN"
];
var E = [
    "Can we prove that 1 = 2?",
    "a = b",
    "a² = ab",
    "a² - b² = ab - b²",
    "(a + b)(a - b) = b(a - b)",
    "a + b = b",
    "b + b = b",
    "2b = b",
    "2 = 1",
    "Wait, WHAT????",
    "1 = 2"
];
var X = [
    "Let's see if we can break math",
    "We begin with two equal numbers.",
    "Multiply both sides by a.",
    "Subtract b² from both sides.",
    "Factor both sides.",
    "Cancel (a - b).",
    "Remember: a = b.",
    "Combine the two b's.",
    "Divide both sides by b.",
    "What has happened here?",
    "THE PROOF IS FAKE!"
];
var A = [
    "TEXA?",
];
var S = [
    "TEXAS?",
];
var Equation = function() {
    fill(255);
    textSize(30);
    text(E[st], 200, 180);
    fill(12, 0, 143);
    textSize(16);
    text(X[st], 200, 245);
};
var Button = function(x, y, w, h, label) {
    fill(35, 35, 45);
    stroke(100, 100, 115);
    strokeWeight(2);
    rect(x, y, w, h, 8);
    fill(255);
    noStroke();
    textSize(17);
    text(label, x + w / 2, y + h / 2);
};
draw = function() {
    textFont(createFont("Arial Bold Italic"));
    background(251, 0, 255);
    if (st === 10) {
        fill(255, 40, 40);
        textSize(37);
        text("HAS MATH", 200 + random(0, 5), 125 + random(0, 5));
        text("BROKEN?", 200 + random(0, 6), 175 + random(0, 6));
        fill(255);
        textSize(24);
        text("1 = 2!!!!!!!", 200, 245);
        Button(140, 335, 120, 40, "RESTART");
        return;
    }
    fill(0, 0, 0);
    textAlign(CENTER, CENTER);
    textSize(30);
    text(T[st], 200, 55);
    noStroke();
    Equation();
    if (st > 0) {
        Button(35, 335, 95, 40, "BACK");
    }
    if (st < 10) {
        Button(270, 335, 95, 40, "NEXT");
    }
};
mouseClicked = function() {
    if (st < 10 && mouseX > 270 && mouseX < 365 && mouseY > 335 && mouseY < 375) {
        st++;
        return;
    }
    if (st > 0 && mouseX > 35 && mouseX < 130 && mouseY > 335 && mouseY < 375) {
        st--;
        return;
    }
    if (st === 10 && mouseX > 140 && mouseX < 260 && mouseY > 335 && mouseY < 375) {
        st = 0;
    }
};
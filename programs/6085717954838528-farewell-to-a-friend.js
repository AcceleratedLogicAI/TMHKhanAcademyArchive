//Don't talk about this friend or ask about them in the comments, please. 
noStroke();
for(var i = 0; i < 400; i ++){
    var start = color(69, 69, 69);
    var end = color(20, 20, 20);
    var lep = lerpColor(start, end, i / 400);
    fill(lep);
    rect(0, i, 400, 1);
}

for(var i = 0; i < 400; i ++){
    var start = color(186, 186, 186, 50);
    var end = color(0, 0, 0, 50);
    var lep = lerpColor(start, end, i / 400);
    fill(lep);
    rect(i, 0, 1, 400);
}

textSize(12);
fill(4, 255, 0);
textFont(createFont('monospace'));
textAlign(CENTER, CENTER);
text("Thousands of people have been on KA.\nBut among all of them, I found a friend.\nThey were rather lofty in their goals,\nAmbitious to say the least.\nBut they were my friend nonetheless.\nWe talked together, hosted contests together,\nWe taught together, laughed together...\nTill one day,\nMy friend was no more.\nNow I stand here, with nothing left but ashes.\nAshes of a friendship I once had.\nNothing left but memories and a broken empire.\nThey said they'd come back one day.\nBut hope is a hard thing to hold on to.\nI only hope that, if they do come back,\nI'll still be here, too.\n\nI'll never forget you, my friend.\nEven if I never see you again.\nIf you're really gone for good,\nPlease remember me as well.\nUntil we meet again,\nGoodbye, my friend.", 200, 200);

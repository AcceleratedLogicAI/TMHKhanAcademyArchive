var wriz = 0;
draw = function() {
    textSize(30);
    background(255, 255,255);
    fill(0, 0, 0);
    line(200,0,200,400);
    text("Insult a\nMiddle\nSchooler.",235,166);
     text("Be nice\nto a\nMiddle\nSchooler.",29,166);
    if(mouseIsPressed&&mouseX>200){    
    background(255, 255, 255);
    fill(0, 0, 0);
    text("What the\nsigma.",258,200);
}
    if(mouseIsPressed&&mouseX<200){    
    background(255, 255, 255);
    fill(0, 0, 0);
    text("By the way\nim a\nsigma,\ngyatt,\nrizzler,\n2000.\n*does riz",46,101);
    
    }
    //Click this open for a joke
    if(mouseIsPressed/*&& riz is done then... */){    
    
    wriz+=10;
}
};

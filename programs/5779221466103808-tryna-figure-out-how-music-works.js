// you know when you've played music by ear your whole life and then innocently sign up for a handbell choir and realize that you're expected to know a new strange language of lines and circles and arbitrary hashtags and lowercase b's and what the heck does 5/9 time even mean?

textAlign(CENTER, CENTER);
textFont(createFont('georgia'));

function note(n, x, y, type){
    pushMatrix();
    translate(x, y);
    scale(4.42, 1.00);
    
    fill(255, 160);
    strokeWeight(1);
    ellipse(0, 0, 4, 18);
    
    popMatrix();
    
    fill(0);
    if(type === 'sharps'){
        textSize(9);
        text(n, x, y);
        textSize(35);
        text('♭', x-17, y-3);
    }else if(type === 'flats'){
        textSize(9);
        text(n, x, y);
        textSize(30);
        text('♯', x-17, y);
    }else{
        textSize(10);
        text(n, x, y);
    }
}

function musicScale(type, y){
    pushMatrix();
    translate(0, y);
    
    stroke(0, 100);
    line(0, 20, 600, 20);
    line(0, 40, 600, 40);
    line(0, 60, 600, 60);
    line(0, 80, 600, 80);
    line(0, 100, 600, 100);// bars
    
    pushMatrix();
    translate(35, 60);
    scale(0.68, 1.00);
    fill(0);
    textSize(107);
    text('𝄞', 0, 0);
    popMatrix();// treble clef
    
    translate(110, 0);
    line(-35, 120, -5, 120);
    line(-35, 130, -5, 130);
    line(-35, 140, -5, 140);
    stroke(70);
    note('G', -20, 150, type);
    stroke(0, 100);
    line(5, 120, 35, 120);
    line(5, 130, 35, 130);
    stroke(70);
    note('A', 20, 140, type);
    stroke(0, 100);
    line(45, 120, 75, 120);
    stroke(70);
    note('B', 60, 130, type);
    stroke(0, 100);
    line(80, 120, 120, 120);
    stroke(70);
    note('C', 100, 120, type);
    note('D', 140, 110, type);
    note('E', 180, 100, type);
    note('F', 220, 90, type);
    note('G', 260, 80, type);
    note('A', 300, 70, type);
    note('B', 340, 60, type);
    note('C', 380, 50, type);
    note('D', 420, 40, type);
    note('E', 460, 30, type);
    
    popMatrix();
}

musicScale('natural', 0);
musicScale('flats', 160);
musicScale('sharps', 320);

textFont(createFont('monospace'), 20);
text('v', 55, 270);
text('^', 55, 440);


// a sharp (b) is higher
// a flat (#) is lower

// sharps and flats don't have spaces or lines to themselves, and are indicated by attaching themselves to their respective... um... naturals? Sounds like a toxic relationship to me, smh
// therefore Ab is the same note as B#

// because E - F is a half step, Eb is F and F# is E

enableContextMenu();

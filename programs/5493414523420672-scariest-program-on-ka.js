// !! Sorry, had to remove sound !!

/**
    The scariest program in the History of Khanacademy
    
    Tvm SwankyMan @IAmChaos for the audio system
    
    Subscribe (promise quality stuff coming out soon massive game in the works)
    khanacademy.org/cs/-/5825015778033664
**/

smooth();
random();
rectMode(CENTER);
textAlign(CENTER, CENTER);

background(0, 0);

fill(255);
rect(300, 300, 400, 500);

textFont(createFont('Times New Roman Italics', 50));
fill(0);
text('Job Application', 300, 100);

var a = [];
for(var i = 0; i < 40; i ++){
    a.push([random(10, 150), random(50, 170)]);
}

for(var i in a){
    line(130, 140 + i * 10, 130 + a[i][0], 140 + i * 10);
    line(130 + a[i][0] + 10, 140 + i * 10, 130 + a[i][0] + a[i][1] + 10, 140 + i * 10);
    line(470, 140 + i * 10, 470 - (320 - a[i][0] - a[i][1]), 140 + i * 10);
}

var ew = get(), s = 0, c = false, t = [
    180, 0, function (to) {
        t[0] = 0;
        t[1] = to;
    }
], a = [0, 0, 4];

background(255);

function mouseReleased () {
    c = true;
}

function draw () {
    if(s === 0){
        background(0);
        
        textFont(createFont('Arial Italic', 35));
        
        fill(200);
        text('I was told to remove the audio,\nsorry.', 300, 390);
        
        fill(255);
        text('Warning:\n\nThis program contains flashing\nlights, sound, and a jumpscare.\n\nThis program has been tested and\nproven to terrify KA users.\n\n\n\n\nViewer discretion is advised.', 300, 280);
        
        textFont(createFont('Arial Italic', 20));
        text('Click to continue', 300, 580);
        
        if(c){
            t[2](1);
        }
    }
    if(s === 1){
        background(50 + cos(frameCount * 10) * 70, 0, 0);
        
        pushMatrix();
        translate(300, 300);
        for(var i = 0; i < 8; i ++){
            stroke(200 + sin(frameCount * 10 + i * 20) * 50, 0, 0);
            scale(1 + i * 0.1);
            rotate(i * 3 + cos(frameCount * i) * i);
            rect(0, 0, 50, 50);
        }
        popMatrix();
        
        pushMatrix();
        translate(300, 300);
        scale(a[1] / 90);
        rotate(a[1] - 90);
        translate(-300, -300);
        image(ew, 0, 0);
        popMatrix();
        
        a[0] ++;
        if(a[0] > 200){
            a[1] += a[2];
            a[2] += 0.7;
        }
        if(a[1] > 100){
            a[1] = 100;
        }
    }
    if(s === 2){
        background(200, 0, 0);
        
        pushMatrix();
        translate(300, 300);
        for(var i = 0; i < 8; i ++){
            stroke(255, 0, 0);
            scale(1 + i * 0.1);
            rotate(i * 3);
            rect(0, 0, 50, 50);
        }
        popMatrix();
        
        textFont(createFont('Arial Black', 60));
        
        for(var i = 0; i < 360; i += 20){
            fill(0); text('THE SCARIEST\nPROGRAM ON\nKHANACADEMY', 300 + cos(i) * 2, 300 + sin(i)  *2, textLeading(140)
            );
        }
        
        fill(255); text('THE SCARIEST\nPROGRAM ON\nKHANACADEMY', 300, 300, textLeading(140)
        );
    }
    
    if(mouseIsPressed && mouseX > 580 && mouseY > 580){
        s = 2;
    }
    
    fill(0, sin(t[0]) * 260);
    rect(300, 300, 620, 620);
    if(t[0] < 180){
        t[0] ++;
    }
    if(sin(t[0]) * 260 > 255){
        s = t[1];
    }
    
    c = false;
}
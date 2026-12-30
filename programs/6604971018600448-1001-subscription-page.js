rectMode(CENTER);
textAlign(CENTER, CENTER);

var scenes = [];
var scene = 0;
var buttons = [];
var all = function(arr) {
    for (var i = 0; i < arr.length; i++) {
        if (!arr[i]) {
            return false;
        }
    }
    return true;
};
var button = function(id) {
    this.x = 0;
    this.y = 0;
    this.w = 240;
    this.h = 35;
    this.id = id;
    this.c1 = color(7, 138, 14, 180);
    this.c2 = color(255, 255, 255);
    this.scene = 0;
    this.ts = 30;
    this.t1 = "Subscribe";
    
    this.mouseIn = function() {
        if (scene === this.scene) {
            var temp = [];
            temp[0] = mouseX > this.x - this.w/2;
            temp[1] = mouseY > this.y - this.h/2;
            temp[2] = mouseX < this.x + this.w/2;
            temp[3] = mouseY < this.y + this.h/2;
            return all(temp);
        }
    };
    this.handleClick = function() {};
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(this.c1);
        rect(0, 0, this.w, this.h);
        fill(this.c2);
        textSize(this.ts);
        text(this.t1, 0, 0);
        if (this.mouseIn()) {
            fill(255, 255, 255, 80);
            rect(0, 0, this.w, this.h);
        }
        popMatrix();
    };
    this.run = function() {
        this.draw();
    };
    this.getId = function() {
        if (this.id === 0) {
            this.x = 200; this.y = 120;
            this.handleClick = function() {println("\n\nPost a period in the subscription post underneath\nto stay informed of all new updates and tons of new projects.\n\n");};
        } else if (this.id === 1) {
            this.c1 = color(50, 47, 222, 180);
            this.x = 200; this.y = 170;
            this.handleClick = function() {scene = 1;};
            this.t1 = "Programs";
        } else if (this.id === 2) {
            this.scene = 1; this.x = 200; this.y = 50;
            this.t1 = 'Game "Four"';
            this.handleClick = function() {
                println("https://www.khanacademy.org/computer-programming/four-a-fun-math-card-game/5882833563336704\n\nA fun math game called four in which you place the cards in the correct places.");};
        } else if (this.id === 3) {
            this.scene = 1; this.x = 200; this.y = 90;
            this.t1 = "Graphic Geo";
            this.c1 = color(255, 0, 0, 150);
            this.handleClick = function() {
                println("https://www.khanacademy.org/computer-programming/graphic-recursion/4515729009754112\n\nThis graphic uses geometric recursion to create complex patterns that are quite nice to look at.");};
        } else if (this.id === 4) {
            this.scene = 1; this.x = 200; this.y = 130;
            this.t1 = "Graphic Trig";
            this.c1 = color(12, 197, 207, 150);
            this.handleClick = function() {println("https://www.khanacademy.org/computer-programming/complex-polygons/5652251029848064\n\nThis graphic uses trig to calculate multiple polygon angles to form geometric shapes.");};
        } else if (this.id === 5) {
            this.scene = 1; this.x = 200; this.y = 220;
            this.t1 = "For Teachers";
            this.c1 = color(208, 0, 255, 150);
            this.handleClick = function() {println("https://www.khanacademy.org/computer-programming/thank-a-teacher/5544876394463232\n\nThis project has a number of quotes dedicated to teachers.");};
        } else if (this.id === 6) {
            this.scene = 1; this.x = 200; this.y = 260;
            this.t1 = "Simon";
            this.c1 = color(26, 24, 184, 150);
            this.handleClick = function() {println("https://www.khanacademy.org/computer-programming/simon/5169272199364608\n\nThis project is a fun game useful for building memory skills.");};
        }  else if (this.id === 7) {
            this.scene = 1; this.x = 200; this.y = 300;
            this.t1 = "Ukraine";
            this.c1 = color(204, 201, 12, 150);
            this.handleClick = function() {println("https://www.khanacademy.org/computer-programming/hey-hey-rise-up/5764909076889600\n\nThis project is a graphic for Pink Floyd's new song");};
        } else if (this.id === 8) {
            this.scene = 1; this.x = 200; this.y = 340;
            this.t1 = "Poetry";
            this.c1 = color(12, 204, 60, 150);
            this.handleClick = function() {println("https://www.khanacademy.org/computer-programming/poetry/6067039922864128\n\nThis project is a small collection of poems");};
        } else if (this.id === 9) {
            this.scene = 1; this.x = 360; this.y = 380;
            this.w = 70;
            this.t1 = "Next";
            this.c1 = color(12, 204, 60);
            this.handleClick = function() {scene = 2;};
        }  else if (this.id === 10) {
            this.scene = 2; this.x = 200; this.y = 50;
            this.t1 = "Dolphins";
            this.c1 = color(12, 204, 60, 150);
            this.handleClick = function() {println("https://www.khanacademy.org/computer-programming/so-long-and-thanks-for-all-the-fish/6141617686233088\n\nThis project is a quick five minute game where you fly around in space.");};
        } else if (this.id === 11) {
            this.scene = 2; this.x = 200; this.y = 90;
            this.t1 = "Clue Sheet";
            this.c1 = color(12, 204, 191, 150);
            this.handleClick = function() {println("https://www.khanacademy.org/computer-programming/clue-sheet/5988820428832768\n\nThis project is a clue program so that you don't have to waste paper. It takes all clues for any difficulty.");};
        } else if (this.id === 12) {
            this.scene = 2; this.x = 200; this.y = 130;
            this.t1 = "Art Graphics";
            this.c1 = color(247, 232, 15, 150);
            this.handleClick = function() {println("https://www.khanacademy.org/computer-programming/spin-off-of-almost-there/5682633703473152\n\nThis project is an art project that was just too neat not to be released.");};
        } else if (this.id === 13) {
            this.scene = 2; this.x = 200; this.y = 170;
            this.t1 = "Odd One Out";
            this.c1 = color(245, 59, 17, 150);
            this.handleClick = function() {println("https://www.khanacademy.org/computer-programming/odd-one-out/4834229290057728\n\nThis project is a game where you pick the different one.");};
        }
        
        
        
        
        
        
        
        
        
    }; 
    
    
    
    /*
    
    */
    this.getId();
};
for (var i = 0; i < 14; i++) {
    buttons.push(new button(i));
}

var matrix = [];
var digits = function() {
    this.x = floor(random(-5, width + 5));
    this.y = floor(random(-50, height + 150));
    this.z = floor(random(1, 10));
    
    this.stringLength = floor(random(1, 4)) * 2;
    this.values = [];
    for (var i = 0; i < this.stringLength; i++) {
        this.values.push(floor(random(0, 2)));
    }
    
    
    this.tickTimer = [floor(random(0, 31)), 30];
    this.tick = function() {
        for (var i = this.values.length-1; i >= 0; i--) {
            if (i !== 0) {
                this.values[i] = this.values[i-1];
            } else {
                this.values[i] = floor(random(2));
            }
        }
    };
    this.runTicker = function() {
        if (this.tickTimer[0] <= 0) {
            this.tickTimer[0] = this.tickTimer[1];
            this.tick();
        } else {
            this.tickTimer[0]--;
        }
    };
    
    this.renew = function() {
        this.y = 415;
        this.values = [];
        this.stringLength = floor(random(1, 4)) * 2;
        for (var i = 0; i < this.stringLength; i++) {
            this.values.push(floor(random(0, 2)));
        }
        this.x = floor(random(-5, width + 5));
        this.z = floor(random(1, 10));
    };
    this.scrollUp = function() {
        this.y -= 2 - this.z * 0.15;
        if (this.y < -140) {
            this.renew();
        }
    };
    this.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        fill(0, 255 - this.z * 10, 34);
        textSize(20 - this.z * 1);
        for (var i = 0; i < this.values.length; i++) {
            text(this.values[i], 0, 0 + i * (20 - this.z));
        }
        popMatrix();
    };
    
    this.run = function() {
        this.draw();
        this.runTicker();
        this.scrollUp();
    };
};
for (var i = 0; i < 70; i++) {
    matrix.push(new digits());
}
var runMatrix = function() {
    for (var i = 0; i < matrix.length; i++) {
        matrix[i].run();
    }
};

var scene0 = function() {
    background(0, 0, 0);
    runMatrix();
};

var fish = function() {
    this.inBack = false;
    this.p = new PVector(200, 200);
    this.v = new PVector();
    this.a = new PVector();
    
    this.draw = function() {
        pushMatrix();
        translate(this.p.x, this.p.y);
        
        noStroke();
        fill(255, 166, 0); // body
        ellipse(0, 0, 50, 36);
        triangle(-38, -20, 0, 0, -38, 19);
        fill(255, 255, 255); // eye
        ellipse(14, -5, 10, 10);
        fill(14, 153, 39);
        ellipse(14, -5, 4, 4);
        stroke(255, 218, 166);
        for (var i = 0; i < 3; i++) {
            line(-35, -13 + i * 6, -22, -6 + i * 3);
            line(-35, 14 - i * 6, -22, 8 - i * 3);
        }
        popMatrix();
    };
    this.run = function() {
        this.draw();
    };
};

var blinky = new fish();

var scene1 = function() {
    background(19, 68, 245);
    noStroke();
    for (var i = 0; i < 26; i++) {
        fill(255, 255, 255, 100 - i * 5);
        rect(199, 1 + i * 4, 402, 4);
    }
    
    fill(115, 67, 0);
    rect(199, 371, 402, 65);
    if (blinky.inBack) {
        blinky.run();
    }
    fill(212, 212, 212);
    rect(200, 304, 200, 72);
    rect(125, 236, 50, 72);
    rect(275, 236, 50, 72);
    
    
    rect(125, 194, 11, 16);
    rect(105, 194, 11, 16);
    rect(144, 194, 11, 16);
    
    
    rect(255, 194, 11, 16);
    rect(275, 194, 11, 16);
    rect(294, 194, 11, 16);
    
    stroke(255, 255, 255);
    var g = 29;
    noFill();
    for (var i = 0; i < 3; i++) {
        line(112 + i * 13, 199, 112 + i * 13, 340);
        line(262 + i * 13, 199, 262 + i * 13, 340);
        arc(200, 340, 125 - i * g, 134 - i * g * 1.0, 180, 360);
    }
    fill(133, 86, 9);
    arc(200, 340, 125 - 3 * g, 134 - 3 * g * 1.0, 180, 360);
    
    
    if (!blinky.inBack) {
        blinky.run();
    }
    
    
    
    
    fill(255, 0, 0);
    text("PAGE " + scene, 200, 380);
};

var scene2 = function() {
    background(92, 4, 4);
    fill(255, 0, 0);
    text("PAGE " + scene, 200, 380);
};


var runScene = function() {
    switch(scene) {
        case 0: scene0(); break;
        case 1: scene1(); break;
        case 2: scene2(); break;
    }
};
var runButtons = function() {
    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].scene === scene) {
            buttons[i].run();
        }
    }
};

draw = function() {
    runScene();
    runButtons();
};




mouseClicked = function() {
    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].mouseIn()) {
            buttons[i].handleClick();
        }
    }
};








































































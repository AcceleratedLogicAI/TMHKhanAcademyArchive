
var rst = function() {
    rectMode(CENTER); textAlign(CENTER, CENTER); textSize(12); strokeWeight(1); stroke(0);
    noStroke();
};
rst();
var scene = 1;

{
var mia = function(arr) {
    return mouseX > arr[0] - arr[2]/2 && mouseY > arr[1] - arr[3]/2 && mouseX < arr[0] + arr[2]/2 && mouseY < arr[1] + arr[3]/2;
};
var fr = function(v0, v1) {
    if (!v1) {v1 = v0; v0 = 0;}
    return floor(random(v0, v1));
};
var shakeArr = [0, 0, 0];
var particles = [];
var particle = function(arr) {
    this.types = ["Building Rubble"];
    this.type = arr[0];
    this.xPos = arr[1];
    this.yPos = arr[2];
    this.xVel = arr[3];
    this.yVel = arr[4];
    this.dead = false;
    this.size = fr(2, 6);
    
    this.draw = function() {
        pushMatrix();
        translate(this.xPos, this.yPos);
        fill(112, 112, 112);
        ellipse(0, 0, this.size, this.size);
        popMatrix();
    };
    this.update = function() {
        this.xPos += this.xVel;
        this.yPos += this.yVel;
        this.yVel += 0.1;
        if (this.yPos > height) {
            this.dead = true;
        }
    };
    this.run = function() {
        this.draw();
        this.update();
    };
};
var shaker = function() {
    if (shakeArr[2] > 0) {
        shakeArr[0] = floor(random(-5, 6));
        shakeArr[1] = floor(random(-5, 6));
        shakeArr[2]--;
        if (shakeArr[2] <= 0) {
            shakeArr[2] = 0;
            shakeArr[0] = 0;
            shakeArr[1] = 0;
        }
    }
};
var makeParticle = function(arr) {
    this.xLoc = arr[0];
    this.yLoc = arr[1];
    this.xVel = arr[2];
    this.yVel = arr[3];
    
    particles.push(new particle([0, this.xLoc, this.yLoc, this.xVel, this.yVel]));
};
var makeParticles = function(arr) {
    this.methods = ["along Y"];
    this.method = arr[0];
    this.startX = arr[1];
    this.startY = arr[2];
    this.times = arr[3];
    this.growth = arr[4];
    
    
    if (this.method === 0) {
        for (var i = 0; i < this.times; i++) {
            makeParticle([this.startX, this.startY + i * this.growth, random(-1, 2), fr(-2, -6)]);
        }
    }
};
var runParticles = function() {
    for (var i = particles.length-1; i >= 0; i--) {
        particles[i].run();
        if (particles[i].dead) {
            particles.splice(i, 1);
        }
    }
};
var s0Arr = [650, 1350];
var s0KA = function() {
    if (s0Arr[0] > 0) {
        s0Arr[0] -= 8;
        if (s0Arr[0] <= 0) {
            shakeArr[2] = 30;
            s0Arr[0] = 0;
            makeParticles([0, 300, 118, 30, 3]);
        }
    }
    textSize(80);
    stroke(128, 128, 128);
    strokeWeight(4);
    
    pushMatrix();
    translate(300 - s0Arr[0] - 32, 160);
    fill(145, 145, 145);
    rect(0, 0, 60, 90);
    fill(0, 0, 0);
    text("K", 0, 0);
    fill(176, 176, 176);
    text("K", 1, 2);
    popMatrix();
    
    pushMatrix();
    translate(300 + s0Arr[0] + 32, 160);
    fill(145);
    rect(0, 0, 60, 90);
    fill(0, 0, 0);
    text("A", 0, 0);
    fill(176);
    text("A", -1, 2);
    
    popMatrix();
    rst();
    
};
var s0Coalition = function() {
    if (s0Arr[1] > 0) {
        s0Arr[1] -= 8;
        if (s0Arr[1] <= 0) {
            shakeArr[2] = 40;
            s0Arr[1] = 0;
            makeParticles([0, 300, 218, 30, 3]);
        }
    }
    textSize(80);
    stroke(128, 128, 128);
    strokeWeight(4);
    
    pushMatrix();
    translate(300 - s0Arr[1] - 88, 270);
    fill(145, 145, 145);
    rect(0, 0, 175, 90);
    fill(0, 0, 0);
    text("Coal", 0, 0);
    fill(176, 176, 176);
    text("Coal", 1, 2);
    popMatrix();
    
    pushMatrix();
    translate(300 + s0Arr[1] + 84, 270);
    fill(145);
    rect(-7, 0, 160, 90);
    noStroke();
    fill(145);
    rect(-87, 0, 4, 86);
    
    fill(0, 0, 0);
    text("ition", -14, 0);
    fill(176);
    text("ition", -15, 2);
    
    popMatrix();
    rst();
    
};
var scene0MemberArr = [150, 425, 180, 80];



var scene0 = function() {
    background(0, 187, 255);
    fill(0, 194, 39);
    rect(300, 510, 606, 200);
    
    fill(217, 255, 0);
    ellipse(20, 20, 100, 100);
    s0KA();
    s0Coalition();
    pushMatrix();
    var t = scene0MemberArr;
    translate(t[0] - s0Arr[1], t[1]);
    
    fill(0);
    rect(-2, -2, t[2], t[3]);
    
    fill(89, 89, 89);
    if (mia(t)) {
        fill(120, 120, 120);
    }
    rect(0, 0, t[2], t[3]);
    textSize(40);
    fill(0, 0, 0);
    text("Members", 0, 0);
    fill(232, 148, 23);
    text("Members", 0, 2);
    
    popMatrix();
};


} // scene 0

{
    var s1bgColor = color(63, 13, 148);
    
    var member = function(arr) {
        this.ranks = ["Team Captain", "Team Leader", "Specialist", "Member"];
        this.programmerName = arr[0];
        this.rankValue = arr[1];
        this.programmerRank = this.ranks[this.rankValue];
        this.star = getImage("space/star");
        
        this.drawCaptain = function() {
            fill(255, 255, 0);
            ellipse(0, 0, 20, 20);
            noStroke();
            fill(0, 242, 255);
            for (var i = 0; i < 5; i++) {
                rect(0, 4 + i , 20 + i * 4, 1);
            }
        };
        this.drawLeader = function() {
            image(this.star, -19, -23, 40, 40);
            noStroke();
            fill(0, 242, 255);
            for (var i = 0; i < 5; i++) {
                rect(0, 4 + i , 20 + i * 4, 1);
            }
        };
        this.drawSpecialist = function() {
            noStroke();
            fill(251, 255, 0);
            for (var i = 0; i < 3; i++) {
                rect(-5 + i * 4, 13 , 3, 25);
            }
        };
        this.drawMember = function() {
            
        };
        this.drawRank = function() {
            if (this.rankValue === 0) {
                this.drawCaptain();
            } else if (this.rankValue === 1) {
                this.drawLeader();
            } else if (this.rankValue === 2) {
                this.drawSpecialist();
            } else if (this.rankValue === 3) {
                this.drawMember();
            }
            
        };
        this.draw = function() {
            stroke(0, 0, 0);
            fill(0, 27, 235);
            rect(0, 0, 300, 50);
            
            pushMatrix();
            translate(100, -5);
            this.drawRank();
            popMatrix();
            
            fill(242, 242, 242);
            textAlign(LEFT, CENTER);
            textSize(16);
            text(this.programmerName, -140, -12);
            textAlign(RIGHT, CENTER);
            text(this.programmerRank, 140, 12);
            noStroke();
        };
    };
    var memberList = function() {
        this.members = [];
        this.scroll = [0, -50, 3];
        this.addMember = function(arr) {
            this.members.push(new member(arr));
        };
        this.addMembers = function() {
this.addMember(["The Multiverse Hero", 0]);
        this.addMember(["1001Programmer1001", 1]);
        this.addMember(["TBA", 2]);
        this.addMember(["TBA", 2]);
        this.addMember(["TBA", 3]);
        this.addMember(["TBA", 3]);
        this.addMember(["TBA", 3]);
        }; this.addMembers();
        
        
        this.scrollUp = function() {
            if (this.scroll[0] > this.scroll[1]) {
                this.scroll[0] -= this.scroll[2];
                if (this.scroll[0] <= this.scroll[1]) {
                    this.scroll[0] = this.scroll[1];
                }
            }
        };
        this.scrollDown = function() {
            if (this.scroll[0] < 0) {
                this.scroll[0] += this.scroll[2];
                if (this.scroll[0] >= 0) {
                    this.scroll[0] = 0;
                }
            }
        };
        this.draw = function() {
            pushMatrix();
            translate(300, 300);
            translate(0, -175 + this.scroll[0]);
            for (var i = 0; i < this.members.length; i++) {
                this.members[i].draw();
                translate(0, 50);
            }
            popMatrix();
            
            {
            fill(22, 8, 128);
            rect(300, 451, 300, 100);
            
            fill(s1bgColor);
            rect(300, 50, 302, 100);
            rect(300, 550, 302, 100);
            } // cover
            
            fill(255, 255, 255);
            rect(434, 417, 30, 30);
            rect(390, 417, 30, 30);
            
            fill(0, 0, 0);
            text("↓", 393, 417);
            text("↑", 438, 417);
            if (mia([434, 417, 30, 30])) {
                this.scrollUp();
            }
            if (mia([390, 417, 30, 30])) {
                this.scrollDown();
            }
            rst();
        };
        this.run = function() {
            this.draw();
        };
    };
    var KACoalition = new memberList();
    
    var scene1 = function() {
        background(s1bgColor);
        KACoalition.run();
        
    };
} // scene 1 (members)






draw = function() {
    pushMatrix();
    translate(shakeArr[0], shakeArr[1]);
    shaker();
    if (scene === 0) {
        scene0();
        runParticles();
    } else if (scene === 1) {
        scene1();
    }
    
    popMatrix();
};



mouseClicked = function() {
    //println(mouseX + " / " + mouseY);
    if (scene === 0) {
        if (mia(scene0MemberArr) && s0Arr[1] === 0) {
            scene = 1;
        }
    }
};



































































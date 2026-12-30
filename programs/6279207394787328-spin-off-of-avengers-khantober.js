/**Sub a dub dub
https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/

var oddIdea = function(vertexArray) {
    this.lines = [];
    for (var i = 0; i < vertexArray.length-1; i++) {
        this.lines.push([vertexArray[i][0], vertexArray[i][1], 
        vertexArray[i + 1][0], vertexArray[i + 1][1], 0]);
    }
    
    this.lowValueArr = [0];
    this.fade = 0;
    this.overWrite = function() {
        for (var i = 0; i < this.lines.length; i++) {
            this.lines[i][4] = 1;
        }
        this.lowValueArr[0] = 13;
    };//this.overWrite();
    
    
    this.draw = function() {
        
        for (var i = 0; i < this.lines.length; i++) {
            
            var t = this.lines[i];
            var s = t[4];
            var is = 1 - s;
            if (i === this.lowValueArr[0]) {
                if (s < 1) {
                    t[4] += 0.1;
                    if (t[4] >= 1) {
                        this.lowValueArr[0]++;
                        t[4] = 1;
                    }
                }
            }
            if (t[4] > 0) {
                line(t[0], t[1], 
                t[0] * is + t[2] * s, t[1] * is + t[3] * s);
            }
        }
        
        if (this.lowValueArr[0] >= 13) {
            line(100, 0, 130, 0);
            line(130, 0, 130, -70);
            noStroke();
            fill(255, 0, 0, 80 * this.fade);
            quad(30, 0, 0, 0, 100, -200, 101, -150);
            quad(130, -89, 101, -114, 100, -200, 130, -200);
            quad(130, 0, 100, 0, 100, -39, 130, -71);
            quad(64, -71, 72, -91, 100, -90, 100, -71);
            quad(100, -46, 100, 0, 100, -109, 129, -78);
            if (this.fade < 1) {
                this.fade += 0.01;
                if (this.fade >= 1) {
                    this.fade = 1;
                }
            }
        }
    };
    this.run = function() {
        this.draw();
    };
};

var test = new oddIdea([[130, -90], [130, -200], [100, -200], [0, 0], [30, 0], [60, -70], [100, -70], [100, -45], [130, -80], [100, -110], [100, -90], [70, -90], [100, -150], [100, -115]]);





var logo = function() {
    pushMatrix();
    
    translate(100, 300);
    scale(1, 1);
    // A
    stroke(0, 0, 0);
    strokeWeight(2);
    noFill();
    
    test.run();
    
    


    // Pop Culture
    popMatrix();
};

draw = function() {
    background(255, 255, 255);
    logo();
};

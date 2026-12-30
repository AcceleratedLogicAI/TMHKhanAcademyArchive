
// It's very simple,
// if the number is even, divide by 2;
// if the number is odd, multiply by 3, and add 1.

// This is the starting number (the first number to be multiplied or divided).
var startNum = 500;
// This is the starting interval (which position in the timeline to start).
// 0 for the beginning, and Infinity (or just a higher number than the total amount of intervals) for the very end.
var startInterval = 0;

// This is how fast you can render the nodes.
// The lower it is, the faster it is.
// any whole number between 1 and Infinity.
var tickSpeed = 3;




















strokeCap(SQUARE);

var offset = 30;

var lineGraph = function(num, interval) {
    this.startNum = num;
    this.startInterval = interval;
    this.currentInterval = 0;
    this.num = this.startNum;
    
    this.nodes = [];
    
    if (this.currentInterval === this.startInterval) {
        this.nodes = [new PVector(this.startNum, this.currentInterval)];
        this.currentInterval ++;
    }
    
    this.spacing = num;
    this.timeSpacing = 20;
    
    this.display = function() {
        while (this.currentInterval < this.startInterval) {
            if (this.nodes.length <= 0) {
                this.nodes = [new PVector(this.startNum, this.currentInterval)];
                this.currentInterval ++;
            }
            this.equation();
        }
        
        noFill();
        for (var i = 0; i < this.nodes.length - 1; i++) {
            strokeWeight(3);
            stroke(68, 73, 163);
            line(offset + (this.timeSpacing * this.nodes[i].y), height - offset - (this.spacing * (this.nodes[i].x - 1)), offset + (this.timeSpacing * this.nodes[i + 1].y), height - offset - (this.spacing * (this.nodes[i + 1].x - 1)));
        }
        for (var i = 0; i < this.nodes.length; i++) {
            strokeWeight(6);
            stroke(122, 201, 114);
            point(offset + (this.timeSpacing * this.nodes[i].y), height - offset - (this.spacing * (this.nodes[i].x - 1)));
        }
    };
    this.equation = function() {
        if (this.num === 1) {
            this.startInterval = this.currentInterval;
            return;
        }
        
        if (this.num % 2 === 0) {
            this.num /= 2;
            
            this.nodes.push(new PVector(this.num, this.currentInterval));
            this.currentInterval++;
            return;
        }
        this.num *= 3;
        this.num++;
        
        this.nodes.push(new PVector(this.num, this.currentInterval));
        this.currentInterval++;
    };
};
var graph = new lineGraph(startNum, startInterval);

var highestNum = startNum;
var timer = 0;
draw = function() {
    background(51, 54, 87);
    
    textAlign(CENTER, CENTER);
    textSize(50);
    fill(255);
    text(graph.num, 200, 200);
    
    noFill();
    strokeWeight(3);
    stroke(68, 73, 163);
    line(offset, 0, offset, height - offset);
    line(offset, height - offset, width, height - offset);
    
    graph.display();
    
    fill(255);
    textSize(10);
    textAlign(LEFT, TOP);
    text(round(highestNum), 2, 0);
    text(round(highestNum/1.35), 2, (height - offset + 5)/4);
    text(round(highestNum/2), 2, (height - offset + 5)/2);
    text(round(highestNum/4), 2, (height - offset + 5)/1.35);
    textAlign(RIGHT, TOP);
    text("0", offset - 5, height - offset - 5);
    text("1", offset + 5, height - offset + 5);
    text(graph.currentInterval, width - 2, height - offset + 5);
    textAlign(CENTER, TOP);
    text(round(graph.currentInterval/4), (width + offset)/4, height - offset + 5);
    text(round(graph.currentInterval/2), (width + offset)/2, height - offset + 5);
    text(round(graph.currentInterval/1.25), (width + offset)/1.35, height - offset + 5);
    
    timer ++;
    if (timer >= tickSpeed) {
        graph.equation();
        for (var i = 0; i < graph.nodes.length; i++) {
            if (graph.nodes[i].x > highestNum) {
                highestNum = graph.nodes[i].x;
            }
        }
        graph.spacing = (height - offset - 5) / highestNum;
        graph.timeSpacing = (width - offset - 5) / (graph.currentInterval - 1);
        timer = 0;
    }
};

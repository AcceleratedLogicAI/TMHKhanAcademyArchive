// Chase Marangu
// 2024 04 28 2:25pm EDT
//
// Every k-coloring Tree search
// automatically finds all k-colorings (k chosen by user) on a graph G=(V, E) using a recursive decision tree (depth first search)
//
//
// ProcessingJS Code works here:
// https://www.khanacademy.org/computer-programming/new/pjs?width=1000&height=1000
//
// Made for a Math 263 Discrete Math final project/research paper
//

// ui = optional parameters - try changing these!
var ui = {
    show_uncolored: 0,
    k: 3, // finds k-colorings. try 2 or 3, or maybe 4 or 5. Sometimes it glitches if k<numVert if no k-colorings exist on that graph
    numVert: 5, // number of vertices
    vertRadius: 6.2, // size of each vertex
    strokeWeight: 1,
    //
    graphRadius: 11.8, // size of graph. diameter of 50 pixels is about the size of your thumb
    xSpacing: 97,
    ySpacing: 15,
    //
    autoYSpacing: true, // recommend leave true
    autoXSpacing: true, // recommend leave true
    autoGraphRadius: false, // autoGraphRadius is buggy
    //
    graphType: 4, // 0 - null graph, 1 - complete graph, 2 - cycle graph, 3 - path graph. 4 - cycle graph with chord. Also try changing the graph below in var draw = function() { ... };
};




var colors = [
    color(255, 0, 0),
    color(0, 240, 0),
    color(0, 0, 255),
    color(255, 0, 255),
    color(255, 180, 0),
    color(255, 0, 150),
    color(100, 0, 255),
    color(0, 230, 200),
    color(200, 0, 255),
    color(200, 130, 0)
];

// getColor(index)
// for indices 0 <= i < colors.length-1 returns colors[i]
// for out of bounds returns a placeholder color rather than causing errors with "undefine" or "null"
var getColor = function(i) {
    if (!ui.show_uncolored) {
        if (i < 0) { return color(255, 0); } // CHASE6
    }
    if (i < 0) { return color(0, 100); }
    if (i >= colors.length) { return color(0, 200); }
    return colors[i % colors.length];
};

var Vertex = function(x, y) {
    this.x = x;
    this.y = y;
    this.color = 0;
    // vertex "knows" which edges are directed out from it,
    // but does not necessarily "know" which edges are directed
    // into it. You can search the graph for inward edges.
    this.edges = [];
};

Vertex.prototype.copy = function() {
    var newV = new Vertex(this.x, this.y);
    newV.color = this.color;
    newV.edges = [];
    for (var i=0; i<this.edges.length; ++i) {
        // each edge should be a boolean unless I change the code
        // so just Pass by Value to copy them
        newV.edges.push(this.edges[i]);
    }
    return newV;
};

var Graph = function(n) {
    //
    // mat (matrix) is the adjacency matrix
    // instead of storing V as a 1D array and
    // E as a 2D array, which creates annoying coordination
    // problems beteween the lengths of the 2 arrays, we just do:
    // rows of mat are vertices
    // vertices "know" whether there is a directed edge FROM them
    // vertices do not necessarily know wnether there is a directed
    // edge TO them, but you can search the graph to check.
    this.mat = []; //
    this.directed = false;
    //
    // first pass we define the vertices
    for (var row=0; row<n; ++row) {
        var theta = row/n * 360;
        var v = new Vertex(
            cos(theta) * 100,
            sin(theta) * 100
        );
        v.color = row;
        this.mat.push(v);
    }
    // second pass we add the edges, which can have
    // references to vertices that would have otherwise
    // been defined after they were defined etc. etc.
    for (var row=0; row<this.mat.length; ++row) {
        for (var col=0; col<n; ++col) {
            this.mat[row].edges.push(true);
            // this.mat[row].edges.push(new Edge());
        }
    }
    // third (optional) pass we just set all the edge values
    for (var row=0; row<this.mat.length; ++row) {
        for (var col=0; col<this.mat[row].edges.length; ++col) {
            this.mat[row].edges[col] = true;
        }
    }
};

Graph.prototype.copy = function() {
    //
    var G2 = new Graph(this.mat.length);
    G2.directed = this.directed;
    G2.mat = [];
    for (var i=0; i<this.mat.length; ++i) {
        G2.mat.push(
            this.mat[i].copy()
        );
    }
    return G2;
};

// set edge to boolean value
Graph.prototype.setEdge = function(row, col, val) {
    this.mat[row].edges[col] = val;
    if (!this.directed) {
        this.mat[col].edges[row] = val;
    }
};

Graph.prototype.getEdge = function(row, col) {
    return this.mat[row].edges[col];
};

Graph.prototype.setAll = function(val) {
    for (var row=0; row<this.mat.length; ++row) {
        var v = this.mat[row];
        for (var col=0; col<v.edges.length; ++col) {
            // if this is an undirected graph, could prevent
            // double counting for efficiency, but who cares tbh
            this.setEdge(row, col, val);
        }
    }
};

Graph.prototype.draw = function(x, y, r) {
    // googled "check if value instance of number js" found https://www.shecodes.io/athena/92427-how-to-check-if-a-value-is-a-number-in-javascript
    if (typeof x !== 'number') { x = 0; }
    if (typeof y !== 'number') { y = 0; }
    if (typeof r !== 'number') { r = 100; }
    // var V = G.V; var E = G.E;
    var G = this;
    var V = this.mat;
    pushMatrix();
    translate(x, y);
    scale(-1, 1); // CHASE7
    rotate(90); // CHASE7 - people understand starting clockwise from +y more than counter-clockwise +x
    if (ui.numVert === 4 || ui.graphType === 3) {
        rotate(-45);
    }
    var oldTheta = 0;
    var vertexOver = true;
    // if (!vertexOver) {
    //     strokeWeight(16);
    //     for (var i=0; i<this.mat.length; ++i) {
    //         var v = V[i];
    //         stroke(getColor(v.color));
    //         point(
    //             V[i].x,
    //             V[i].y
    //         );
    //     }
    // }
    // sw = stroke weight
    var sw = 1;
    sw = r/6; // CHASE6
    // strokeWeight(sw);
    strokeWeight(ui.strokeWeight);
    // stroke(0, 100);
    stroke(0);
    for (var row=0; row<this.mat.length; ++row) {
        // for (var col=0; col<E.length; ++col) {
        for (var col=0; col<row; ++col) {
            //
            // We store our adjacency matrix in row-major order
            if (this.getEdge(row, col)) {
            // if (G.E[row][col] || E[col][row]) {
                // line(V[row].x, V[row].y, V[col].x, V[col].y);
                line(
                    V[row].x*r/100, V[row].y*r/100,
                    V[col].x*r/100, V[col].y*r/100);
            }
        }
    }
    if (vertexOver) {
        // strokeWeight(16);
        strokeWeight(sw);
        stroke(0);
        noStroke();
        for (var i=0; i<this.mat.length; ++i) {
            var v = V[i];
            // stroke(getColor(v.color));
            fill(getColor(v.color));
            // point(
            //     V[i].x,
            //     V[i].y
            // );
            // vR = vertex radius
            var vR = max(r/5, sw + 8);
            // vR = r/1.3; // CHASE6
            vR = ui.vertRadius;
            ellipse(
                V[i].x * r/100,
                V[i].y * r/100,
                vR,
                vR
            );
        }
    }
    popMatrix();
};

var drawGraph = function(G, x, y, r) {
    G.draw(x, y, r);
};



var cycleGraph = function(n) {
    var G = new Graph(n);
    // remove edges unless row+1=col
    G.setAll(false);
    for (var row=0; row<G.mat.length; ++row) {
        var v = G.mat[row];
        for (var col=0; col<v.edges.length; ++col) {
            // arrays get passed around with pass by reference for O(1) 
            // time complexity. a consequence is that we can
            // "rename" it like so
            var criterion = row === (col + 1) % G.mat.length;
            G.setEdge(row, col,
                G.getEdge(row, col) || criterion
            );
            // doesn't work:
            // G.setEdge(row, col,
            //     criterion
            // );
            // DONE - CHASE7 - DONE - chasefigure3
        }
    }
    return G;
};
var nullGraph = function(n) {
    var G = new Graph(n);
    // remove edges unless row+1=col
    G.setAll(false);
    return G;
};
var completeGraph = function(n) {
    var G = new Graph(n);
    // remove edges unless row+1=col
    G.setAll(true);
    return G;
};

// CHASEfigure3
var pathGraph = function(n) {
    var G = cycleGraph(n);
    G.setEdge(G.mat.length-1, 0, false);
    // // if was not lazy, would set r=length(G.verts[0]-G.verts average position)
    var r = sqrt(sq(G.mat[0].x) + sq(G.mat[0].y));
    for (var i=0; i<G.mat.length; ++i) {
        G.mat[i].y = -( (i/G.mat.length)*2-1 )*r*3;
        G.mat[i].x = 0;
    }
    // println(G.mat[0]);
    return G;
};


var txt = function(t, x, y, r) {
    fill(255, 0, 0);
    pushMatrix();
    translate(x, y);
    scale(1, -1);
    textSize(r);
    text(t, 0, 0);
    popMatrix();
};
var drawArrow = function(x1, y1, x2, y2, r) {
    var theta = atan2(y2-y1, x2-x1);
    var l = sqrt(
        sq(x2-x1) + sq(y2-y1)
    );
    pushMatrix();
    translate(x1, y1);
    rotate(theta);
    // line(0, 0, l, 0);
    line(r, 0, l-r, 0);
    popMatrix();
};


// literally draws a whole tree of the
// k-coloring -finding algorithm
// start with a graph with all vertices colors
// initialized to -1
//
// G = initial (uncolored) graph
// k = number of colors
// x = start x
// y = start y
// r = radius of graph (also determines spacing)
var leafN;
var colorAlg = function(G, iter, k, x, y, r) {
    var l = r*2 * 1.78; // l is the spacing
    l = ui.ySpacing;
    var lw = l * 2.90; // lw is the x spacing
    lw = l * 5.2; // CHASEfigure4
    lw = ui.xSpacing;
    //
    // update the colors
    var GthisRecur = G.copy();
    var nextI = -1;
    for (var tryI=0; tryI<G.mat.length; ++tryI) {
        if (G.mat[tryI].color < 0) {
            nextI = tryI;
            break;
        }
    }
    // if (nextI >= 0) { // CHASE4
    //     GthisRecur.mat[nextI].color = 1; // CHASE4
    // } // CHASE4
    //
    // drawGraph(G, x, y, r);
    // txt(iter, x, y, r);
    if (iter === 0) {
        // this is the leaf node.
        var theY = y + l * leafN;
        // txt(iter, x, theY, r);
        // drawGraph(G, x, theY, r); // CHASE3
        drawGraph(GthisRecur, x, theY, r); // CHASE3
        ++leafN;
        return theY;
    }
    // branch node
    var yAvg = 0;
    var Ys = [];
    var Ks = [];
    doThisColor: for (var tryK=0; tryK<k; ++tryK) {
        // if (tryK === 0) {
        //     continue;
        // }
        var testV = GthisRecur.mat[nextI];
        for (var otherVertI=0; otherVertI<testV.edges.length; ++otherVertI) {
            var otherVert = GthisRecur.mat[otherVertI];
            if (testV.edges[otherVertI] && otherVert.color === tryK) {
                continue doThisColor;
            }
        }
        // yAvg += colorAlg(G, iter-1, k, x + l, y + tryK * 34, r);
        // var GthisIter = G.copy(); // CHASE3
        // yAvg += colorAlg(GthisIter, iter-1, k, x + lw, y, r); // CHASE3
        GthisRecur.mat[nextI].color = tryK; // CHASE4 - FINALYYYY!!!!! :)
        var yNew = colorAlg(GthisRecur, iter-1, k, x + lw, y, r); // CHASE3
        yAvg += yNew;
        Ys.push(yNew);
        Ks.push(tryK);
    }
    // yAvg /= k;
    yAvg /= Ks.length; // CHASE7
    drawGraph(G, x, yAvg, r);
    for (var kIndex=0; kIndex<Ks.length; ++kIndex) {
        var tryK = Ks[kIndex];
        strokeWeight(ui.strokeWeight);
        // stroke(0);
        stroke(getColor(tryK));
        // drawArrow(x, yAvg, x+lw, Ys[kIndex], r*2);
        drawArrow(x, yAvg, x+lw, Ys[kIndex], r + ui.xSpacing * 0.05);
    }
    return yAvg;
};


// frameRate(10); // slower fps to not drain battery
// draw = function() {
    background(255);
    translate(width/2, height/2);
    translate(-width/2 + 30, 0); // CHASE4
    // translate(-113, 174);
    // scale(0.5);
    scale(1, -1);
    // drawGraph(cycleGraph(6), -33, 0, 27);
    //
    var G;
    // var G = completeGraph(ui.numVert);
    // var G = nullGraph(ui.numVert);
    // var G = cycleGraph(ui.numVert);
    //
    switch (ui.graphType) {
        case 1:
            G = completeGraph(ui.numVert);
            break;
        case 2:
            G = cycleGraph(ui.numVert);
            break;
        case 3:
            G = pathGraph(ui.numVert);
            break;
        case 4:
            // custom graph, try changing this!
            G = cycleGraph(ui.numVert);
            // A cycle graph with a chord
            G.setEdge(0, 2, true);
            break;
        default: // 0 or other
            G = nullGraph(ui.numVert);
            // break;
    }
    // 
    // var G = completeGraph(ui.numVert);
    // G.setEdge(0, 1, true);
    // G.setEdge(1, 2, true);
    // G.setEdge(2, 3, true);
    // G.setEdge(3, 4, true);
    // G.setEdge(4, 0, true);
    // G.setEdge(0, G.mat.length-1, false); // for path graph
    // CHASEfigure3 - fin
    // CHASEfigure3
    // G = pathGraph(ui.numVert);
    // G = completeGraph(ui.numVert);
    // CHASEfigure3 - fin
    // remove all edges
    for (var row=0; row<G.mat.length; ++row) {
        // v is the current vertex
        var v = G.mat[row];
        // v.edges is an array of outward directed edges from v
        // v.color is the color
        v.color = -1;
    }
    // colorAlg(G);
    // drawGraph(G, 0, 0, 100);
    // G, deep, leafN=0, k
    //
    //
    //
    leafN = 0;
    var k = ui.k; // number of colors
    var yAvg = colorAlg(G.copy(), G.mat.length, k, 0, 0, ui.graphRadius);
    //
    //
    //
    //
    //
    //
    if (ui.autoXSpacing) {
        // ui.xSpacing = width / (ui.numVert + 1);
        // ui.xSpacing = (width - ui.graphRadius * 2 * 1.6) / (ui.numVert);
        ui.xSpacing = (width - width/10) / (ui.numVert);
    }
    if (ui.autoYSpacing) {
        // ui.zoom = height / (ui.ySpacing * (leafN+1));
        ui.ySpacing = height / (leafN + 1);
        // ui.ySpacing = (height - ui.graphRadius * 2 * 1.1) / (leafN + 1);
        // ui.ySpacing = (height + height/20 - ui.graphRadius * 2) / (leafN + 1);
        ui.ySpacing = (height + height/20*0 - ui.graphRadius * 2) / (leafN);
    }
    if (ui.autoGraphRadius) {
        //
        ui.graphRadius = ui.ySpacing / 2 - ui.vertRadius*0.5 * 1.2;
    }
    //
    //
    //
    leafN = 0; // CHASE5 - need to reset leafN each time lol
    yAvg = colorAlg(G.copy(), G.mat.length, k, 0, 0, ui.graphRadius);
    //
    // super inefficient hack to center it (yeah I know we call colorAlg 3 times, inefficient but it works)
    // first time is to get leafN for ui.autoYSpacing
    // second time is to get yAvg for centering in Y.
    // third time (this time) is to actually draw it
    // background(255);
    background(255, 0); // transparent background for if you want to save it with Right Click>Save Image As... via the enableContextMenu(); below
    translate(0, -yAvg);
    // translate(ui.graphRadius*0.35, 0); // postphoto3
    //
    //
    //
    leafN = 0; // CHASE5 - need to reset leafN each time lol
    colorAlg(G.copy(), G.mat.length, k, 0, 0, ui.graphRadius);
    // CHASE5 - fin
    resetMatrix();
    // noLoop();
// };

enableContextMenu();





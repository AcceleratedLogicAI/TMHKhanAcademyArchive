/**
 * Click the mouse to start.  Then type or click
 *      w
 *      d
 * Once you have a diagram, dragged the mouse 
 * around to demo "cell" detection and selection.
 * Type c followed by m . The menu hints at 
 * other actions you may take to play with
 * this program.
 * 
 * More info is at the end of this program.
 */

var steps = 0;
var ok = true;
var epsilon = 1/1024/1024/1024; // close enough to zero

/* Get hold of the global frame... */
var glbs = (function() {
    var wasDraw = draw;
    draw = function() {
        return this;
    };
    var glbs = draw();
    draw = wasDraw;
    return glbs;
})();

function printLine() {
    var args = Array.from(arguments);
    var message = args.join(", ");
    println(message);
    return message;
}

function gripe() {
    ok = false;
    throw {message: printLine.apply(null, arguments)};
}

/*
 * Manufactures an almost-isEqual function based
 * on the specified tolerence.
 */
var getIsEqual = function(tolerance) {

    /* Are two numbers (almost) equal? */
    function isEqual(a, b) {
        if (a < 0.5 && a > -0.5) {
            b -= a;
        } else {
            b = b/a - 1;
        }
        return b < tolerance && b > -tolerance;
    }

    return isEqual;
};

/*
 * x = parabolasXIntersect(f1x, f1y, f2x, f2y, dy);
 * Return THE X coordinate where two parabolas with a 
 * common directrix dy, intersect. See
 * https://stackoverflow.com/questions/74167619/
 */
var parabolasXIntersect = (function() {
    var sqrt = Math.sqrt;
    
    /*
     * Solve 0 = y = ax² + bx + c for the LOWEST x value.
     * Desperately avoids catastrophic cancellation of the
     * discriminant.
     */
    function solveQuadratic(a, b, c) {
        var quot;
        if (a === 0) {
            /* Solve 0 = y = bx + c */
            gripe("a is zero");
            return -c/b;
        } else if (b === 0 && (quot = -c/a) >= 0) {
            /* Solve 0 = y = ax² + c. */
            var signA = (a < 0) ? -1 : 1;
            return signA * -sqrt(quot);
        } else {
            var d = b*b - 4*a*c;
            if (d < 0) {
                gripe("descrim can't happen", d);
            } else {
                d = sqrt(d);
                return (b < 0) ? 2*c/(d - b) : ((-b - d)/(2*a));
            }
        }
    }
    
    /*
     * Return THE X coordinate where two parabolas with a 
     * common directrix dy, intersect. See
     * https://stackoverflow.com/questions/74167619/
     */
    function parabolasXIntersect(f1x, f1y, f2x, f2y, dy) {
        var f1, f2; // focal lengths of parabolas
        if (f1y === f2y) {
            return (f1x + f2x) * 0.5; // X midpoint
        } else if ((f1 = (dy - f1y) * 0.5) === 0) {
            return f1x; // degenerate parabola
        } else if ((f2 = (dy - f2y) * 0.5) === 0) {
            return f2x; // degenerate parabola
        }
        /*
         * Calculate the a, b, c coefficients as parabolas differences.
         * Then, calculate the coefficients for the combined parabola
         * formed by subtracting the second parabola from the first.
         */
        var a1 = -0.25/f1;
        var a2 = -0.25/f2;
        var a  = a1 - a2;
        var b1 = -2*f1x*a1;
        var b2 = -2*f2x*a2;
        var b  = b1 - b2;
        var c1 = f1x*f1x*a1 + f1y + f1;
        var c2 = f2x*f2x*a2 + f2y + f2;
        var c  = c1 - c2;
        return solveQuadratic(a, b, c);
    }
    
    return parabolasXIntersect;
})();

/* 
 * Return the y value associated with x on the parabola
 * described by its focus (fx, fy) and its directrix dy.
 * Employs the parabola's vertex form, y = a(x - h)² + k
 */
function parabola2Y(fx, fy, dy, x) {
    var a = 0.5 / (fy - dy);
    x -= fx; // i.e. h = fx
    return x*x*a + (fy + dy)*0.5; // i.e. k = (fy + dy)/2
}

/* 
 * Return the value of the first derivative of the
 * parabola described by its focus (fx, fy) and its
 * directrix dy at the specified x coordinate. Employs
 * the parabola's vertex form, y = a(x - h)² + k
 */
function parabola2Slope(fx, fy, dy, x) {
    return (x - fx)/(fy - dy);
}

/*
 * Draw a parabola described by its focus and directrix
 * dy, from xStart to xStop, where xStart<xStop. See
 * https://math.stackexchange.com/questions/335226/
 */
function drawParabolicArc(fx, fy, dy, xStart, xStop) {
    if (fy === dy) {
        /* Upward verticle line stopping at Y coordinate xStop! */
        line(fx, fy, fx, xStop);
        return;
    }
    if (xStart === -Infinity) {
        xStart = -10000; // arbitrary clip
    }
    if (xStop === Infinity) {
        xStop = 10000; // arbitrary clip
    }
    var yStart = parabola2Y(fx, fy, dy, xStart);
    var yStop = parabola2Y(fx, fy, dy, xStop);
    if (abs(xStop - xStart) < 3) {
        line(xStart, yStart, xStop, yStop);
    } else {
        var m = parabola2Slope(fx, fy, dy, xStart);
        var controlX23 = (xStart + xStop) * 0.5 * 2/3;
        var controlY23 = (yStart + m*(xStop - xStart) * 0.5) * 2/3;
        bezier(
            xStart, yStart,
            controlX23 + xStart/3,
            controlY23 + yStart/3,
            controlX23 + xStop/3,
            controlY23 + yStop/3,
            xStop, yStop
        );
    }
}

/*
 * Implements a function for handing out colors
 * to the cells of the Voronoi graph, based on
 * bitmasks associated with the colors.
 */
var getColor = (function() {
    var opacity = 255;
    var colorUniverse = [
        color(252, 209, 0, opacity),
        color(159, 159, 252, opacity),
        color(240, 43, 43, opacity),
        color(50, 255, 100, opacity),
        color(57, 215, 255, opacity),
        color(255, 105, 180, opacity),
        color(100, 120, 140, opacity),
    ];
    var paletteColors; // begins as a dup of colorUniverse
    var curColors; // current working array of colors
    var curMasks; // working mask assoicated with each working color

    /*
     * Add another color from the palette. Doubles the
     * lengths of the curColors and curMasks arrays...
     */
    function addAnotherColor() {
        if (paletteColors.length > 0) {
            var lstIdx = curColors.length - 1;
            var nextColor = paletteColors.shift();
            curColors.push.apply(curColors, curColors);
            curColors[lstIdx] = nextColor;
            curMasks.push.apply(curMasks, curMasks);
            curMasks[lstIdx] = lstIdx + 1;
        }
    }
    
    /*
     * Sets two properties in results and returns results.
     * exclusionMask is a bitmask describing which colors are
     * unacceptable.  The results describe an acceptable
     * color and its associated mask.
     */
    function getColor(exclusionMask, results) {
        if (! curColors[exclusionMask]) {
            addAnotherColor();
        }
        results.color = curColors[exclusionMask];
        results.mask = curMasks[exclusionMask];
        return results;
    }
    
    /* Return the number of colors actually handed out. */
    getColor.used = function() {
        return (log(curColors.length) / log(2));
    };
    
    /* Start fresh for another run. */
    function restart() {
        paletteColors = colorUniverse.slice();
        curColors = [ null ];
        curMasks = [ 0 ];   
    }
    getColor.restart = restart;
    
    return getColor;
})();

/*
 * Coordinates Fortune's algorithm events between
 * Site events and Circle (Arc deletion) events.
 */
var EventManager = (function() {
    var managers = [];
    
    /* Constructor function is passed two functions. */
    function EventManager(peekNext, handleNext) {
        this.peekNext = peekNext;
        this.handleNext = handleNext;
        managers.push(this);
    }
    
    /*
     * Callback function for managers array reduction.  The
     * function also sets the winningManager global.
     */
    var winningManager;
    function cbrEachManager(winner, manager, idx) {
        var p = manager.peekNext();
        if (p) {
            if ((! winner) || (p.compare(winner) < 0)) {
                winningManager = manager;
                winner = p;
            }
        }
        return winner;
    }
    
    /*
     * Consulting each manager, determine the next object 
     * to handle. Returns the winning object (or null).
     */
    function peekNext() {
        return managers.reduce(cbrEachManager, null);
    }
    EventManager.peekNext = peekNext;
    
    /*
     * Consulting each manager, determine the next object 
     * to handle, and pass that object to the winning
     * manager.  Returns the winning object (or null).
     */
    function handleNext() {
        var bestObj = peekNext();
        if (bestObj) {
            ++EventManager.count;
            winningManager.handleNext(bestObj);
        }
        return bestObj;
    }
    EventManager.handleNext = handleNext;
    
    function handleAll() {
        if (! handleNext()) {
            return null;
        }
        return handleAll(); // tail recursion
    }
    EventManager.handleAll = handleAll;
    
    function restart() {
        EventManager.managers = managers;
        EventManager.count = managers.length = 0;
    }
    EventManager.restart = restart;
    
    return EventManager;
})();

/*
 * Instead of PVector, Point makes 2D points with (x, y)
 * coordinates, and provides a useful toString method,
 * along with a few other 2D functions.
 */
var Point = (function() {

    /* Constructor function... */
    function Point(x, y) {
        this.x = x;
        this.y = y;
        Point.count++;
    }
    Point.prototype.ola = "P";
    Point.prototype.decimals = 1;
    Point.count = 0;
    
    /* Return this stringified Point. */
    Point.prototype.toString = function() {
        var tf = this.decimals;
        var id = this.id || "";
        var invalid = (this.valid === false) ? "!" : "";
        return this.ola + id + invalid + "(" + this.x.toFixed(tf) + "," + this.y.toFixed(tf) + ")";
    };
    
    /* Compare Vertices a and b. Y coordinate MUST be first. */
    function compare(a, b) {
        var d = a.y - b.y;
        if (!d) {
            d = a.x - b.x;
        }
        return d;
    }
    Point.compare = compare;
    
    /* Compare this Point with that Point. */
    function _compare(that) {
        return compare(this, that);
    }
    Point.prototype.compare = _compare;
    
    /* Return the dot product of two 2D vectors. */
    function dot(ax, ay, bx, by) {
        return ax*bx + ay*by;
    }
    Point.dot = dot;
    
    /* Return the "2D cross product" of vectors A and B. */
    function cross(ax, ay, bx, by) {
        return ax*by - ay*bx;
    }
    Point.cross = cross;
    
    /*
     * Is ray B between rays A and C? The angle
     * between A and C is always < 180°. All
     * rays' magnitudes are one (unit vectors).
     */
    function isRayBetween(ax, ay, bx, by, cx, cy) {
        var crsAC = cross(ax, ay, cx, cy);
        if (crsAC > 0) {
            /* The directed angle measure from A to C is less than 180°.  */
            return cross(ax, ay, bx, by) > 0 && 
                dot(ax, ay, bx, by) > dot(ax, ay, cx, cy);
        } else if (crsAC === 0) {
            //printLine("Degenerate angle!", ax, ay, bx, by, cx, cy);
            return false; // no action
        }
        return isRayBetween(cx, cy, bx, by, ax, ay); // try again with tail recursion
    }
    Point.isRayBetween = isRayBetween;
    
    function restart() {
        Point.count = 0;
    }
    Point.restart = restart;
    
    return Point;
})();

/*
 * Each Site's cell has a rectangular bounding box
 * around it, as does the picture canvas.
 */
var BoundingBox = (function() {
    var max = Math.max;
    var min = Math.min;
    
    /* Constructor function for a BoundingBox. */
    function BoundingBox() {
        /* No point can be in this BoundingBox... */
        this.minX = this.minY = Infinity;
        this.maxX = this.maxY = -Infinity;
    }
    
    /* Make sure that point (x, y) is in this BoundingBox. */
    function point(x, y) {
        this.minX = min(x, this.minX);
        this.maxX = max(x, this.maxX);
        this.maxY = max(y, this.maxY);
        this.minY = min(y, this.minY);
    }
    BoundingBox.prototype.point = point;
    
    /* Return an array of Points describing this BoundingBox. */
    BoundingBox.prototype.toPoints = function() {
        return [
            new Point(this.minX, this.minY),
            new Point(this.maxX, this.minY),
            new Point(this.maxX, this.maxY),
            new Point(this.minX, this.maxY)
        ];
    };
    
    /*
     * Callback reduction function implements the inner
     * loop of the even-odd rule of ray tracing...
     */
    var xCoord, yCoord;
    function cbrEachPolygonVertex(isIn, v, i, polygon) {
        var xi = v.x, yi = v.y;
        var j = ((i === 0) ? polygon.length : i) - 1;
        var xj = polygon[j].x, yj = polygon[j].y;
        var intersect = ((yi > yCoord) !== (yj > yCoord)) &&
            (xCoord < (xj - xi) * (yCoord - yi) / (yj - yi) + xi);
        if (intersect) {
            isIn = ! isIn;
        }
        return isIn;
    }
    
    /*
     * Return true iff point (x, y) is in this BoundingBox,
     * AND optionally inside the associated polygon.
     */
    function isIn(x, y, polygon) {
        var isIn = (x >= this.minX) && (y >= this.minY) && (y <= this.maxY) && (x <= this.maxX);
        if (isIn && polygon) {
            xCoord = x;
            yCoord = y;
            isIn = polygon.reduce(cbrEachPolygonVertex, false);
        }
        return isIn;
    }
    BoundingBox.prototype.isIn = isIn;
    
    /* Build a BoundingBox that encloses the picture canvas. */
    var b = BoundingBox.canvasBounds = new BoundingBox();
    b.point(-1, -1);
    b.point(width, -1);
    b.point(width, height);
    b.point(-1, height);
    
    return BoundingBox;
})();

/*
 * An Edge is terminated by two Vertices...
 * The center of Circles are converted to Vertices.
 */
var Vertex = (function() {
    var Point = glbs.Point;
    var isRayBetween = Point.isRayBetween;
    var BoundingBox = glbs.BoundingBox;
    var bounds = new BoundingBox(); // a box containing ALL Vertices
    var vertices = []; // All managed vertexes

    /*
     * Constructor function.  A Vertex is just a
     * Point associated with terminals of Edges.
     */
    function Vertex(x, y, dontManage) {
        Point.apply(this, arguments);
        this.edges = [];
        this.id = ++Vertex.count;
        if (! dontManage) {
            vertices.push(this);
            Vertex.bounds.point(x, y);
        }
    }
    Vertex.prototype = Object.create(Point.prototype);
    Vertex.prototype.ola = "V";
    Vertex.prototype.decimals = 2;
    Vertex.prototype.isVertex = true;
    
    /* Make this Circle act more like this managed Vertex... */
    function circleToVertex() {
        this.x = this.cx;
        this.y = this.cy;
        this.isVertex = true;
        vertices.push(this);
        Vertex.bounds.point(this.x, this.y);
        return this;
    }
    Vertex.prototype.circleToVertex = circleToVertex;

    /* Associate the edge with this Vertex. */
    function associate(edge) {
        var edges = this.edges;
        if (! edges.includes(edge)) {
            edges.push(edge);
        }
        if (edges.length > 3) {
            printLine(this, edges);
            printLine("Vertex.prototype.associate: Too many edges"); // XXXXX gripe?
        }
    }
    Vertex.prototype.associate = associate;
    
    var fullEdges = [];
    var halfEdges = [];
    /*
     * Call back functions that sorts each Edge into
     * half or full Edges arrays. The common Vertex
     * is referenced by keyword this.
     */
    function cbEachEdge(edge) {
        if (edge.stop) {
            if (edge.next) {
                /* Substitue the next Edge instead... */
                cbEachEdge.call(this, edge.next); // try again
            } else {
                fullEdges.push(edge);
            }
        } else {
            halfEdges.push(edge);
            edge.setDirection(this); // definitely needed later
        }
    }
    
    /*
     * Callback function for every vertex. Finds any "half Edges"
     * and sets their direction vectors.  All half Edge are gathered 
     * into an array accessed by keyword "this".
     */
    function cbReconsileVertexEdges(v) {
        if (v.edges.length !== 3) {
            printLine("cbReconsileVertexEdges are not three", v.edges.length);
            return;
        }
        /* Burst v's Edges into full and half Edges. */
        fullEdges.length = halfEdges.length = 0;
        v.edges.forEach(cbEachEdge, v);
        if (halfEdges.length === 0) {
            return; // extremely common case
        }
        var h0 = halfEdges[0];
        var h1 = halfEdges[1];
        var f0 = fullEdges[fullEdges.length - 1];
        var f1 = fullEdges[fullEdges.length - 2];
        if (halfEdges.length === 1) {
            f0.setDirection(v);
            f1.setDirection(v);
            if (isRayBetween(f0.dx, f0.dy, h0.dx, h0.dy, f1.dx, f1.dy)) {
                h0.dx *= -1;
                h0.dy *= -1;
            }
        } else if (halfEdges.length === 2) {
            /* Two half Edges. Rare case... */
            f0.setDirection(v);
            var fdx = -f0.dx; // flip the full direction
            var fdy = -f0.dy;
            
            if (isRayBetween(h0.dx, h0.dy, fdx, fdy, h1.dx, h1.dy)) {
                /* perfect! */
            } else if (isRayBetween(h0.dx *= -1, h0.dy*= -1, fdx, fdy, h1.dx, h1.dy)) {
                /* flipping only h0 works! */
            } else if (isRayBetween(h0.dx, h0.dy, fdx, fdy, h1.dx *= -1, h1.dy *= -1)) {
                /* flipping both h0 and h1 works! */
            } else if (isRayBetween(h0.dx *= -1, h0.dy *= -1, fdx, fdy, h1.dx, h1.dy)) {
                /* flipping only h1 works! */
            } else {
                gripe("flipped out!");
            }
        } else {
            /* Yeah.  Can only happen given three Sites. */
            var h2 = halfEdges[2];
            if (isRayBetween(h0.dx, h0.dy, h1.dx, h1.dy, h2.dx, h2.dy)) {
                h1.dx *= -1;
                h1.dy *= -1;
            } else if (isRayBetween(h1.dx, h1.dy, h2.dx, h2.dy, h0.dx, h0.dy)) {
                h2.dx *= -1;
                h2.dy *= -1;
            } else if (isRayBetween(h1.dx, h1.dy, h0.dx, h0.dy, h2.dx, h2.dy)) {
                h0.dx *= -1;
                h0.dy *= -1;
            } else {
                // perfect as is...
            }
        }
        this.push.apply(this, halfEdges); // keep track of all half Edges
    }
    
    /*
     * Half Edges only start, so find a stop at an
     * intersection with the bounding box.
     */
    function cbTerminateHalfEdge(e) {
        /* Make e a full Edge by introducing a new Vextex... */
        var bounds = Vertex.bounds;
        var xBoundary = (e.dx < 0) ? bounds.minX : bounds.maxX;
        var xDist = (xBoundary - e.start.x) / e.dx;
        var yBoundary = (e.dy < 0) ? bounds.minY : bounds.maxY;
        var yDist = (yBoundary - e.start.y) / e.dy;
        if (yDist === 0 || xDist === 0) {
            /* A degenerate Edge of length zero! Flush it. */
            e.sa.disassociateEdge(e);
            e.sb.disassociateEdge(e);
        } else if (yDist < xDist) {
            /* The Edge stops at the yBoundary */
            e.stop = new Vertex(e.start.x + yDist*e.dx, yBoundary);
        } else if (yDist > xDist) {
            /* The Edge stops at the xBoundary */
            e.stop = new Vertex(xBoundary, e.start.y + xDist*e.dy);
        } else {
            /* The Edge stops at the corner of the boundaries! */
            e.stop = new Vertex(xBoundary, yBoundary);
        }
    }

    /*
     * Make sure that the Edges originating at each
     * Vertex makes sense wrt direction and "termination".
     */
    var toBeTerminated = [];
    function reconsileVertices(alsoTerminate) {
        vertices.forEach(cbReconsileVertexEdges, toBeTerminated);
        if (alsoTerminate) {
            toBeTerminated.forEach(cbTerminateHalfEdge);
        }
    }
    Vertex.reconsileVertices = reconsileVertices;
    
    /*
     * For animation only, terminate one half-Edge. 
     * Returns that Edge, or null when there are no
     * more edges.
     */
    function terminateOneHalfEdge() {
        var edge = toBeTerminated.shift();
        if (edge) {
            cbTerminateHalfEdge(edge);
        }
        return edge || null;
    }
    Vertex.terminateOneHalfEdge = terminateOneHalfEdge;

    function restart() {
        Vertex.vertices = vertices;
        Vertex.count = vertices.length = toBeTerminated.length = 0;
        Vertex.bounds = bounds = new BoundingBox();
        bounds.point(-1, -1);
        bounds.point(width, height);
    }
    Vertex.restart = restart;
    
    return Vertex;
})();

/*
 * Invented to simply convert N arbitrary Edges 
 * into an ordered array of N Vertices suitable
 * for the Processing.js vertex() function.
 */
var CellSequence = (function() {
    var sequences = {}; // All remebered sequences
    var Array = glbs.Array;

    /*
     * Constructor function.  A CellSequence is
     * just a Javascript array with some weird methods.
     */
    function CellSequence() {
        Array.call(this);
    }
    CellSequence.prototype = Object.create(Array.prototype);
    
    /* Remember this CellSequence based on the named id. */
    function associate(id) {
        if (sequences[id]) {
            gripe("This space occupied!", id, sequences[id], this);
        }
        sequences[id] = this;
    }
    CellSequence.prototype.associate = associate;
    
    /* Opposite of the associate method. */
    function disassociate(id) {
        if (sequences[id] === this) {
            sequences[id] = null;
        }
    }
    CellSequence.prototype.disassociate = disassociate;
    
    /*
     * Merge that CellSequence into this CellSequence.
     * Recursively, may merge more into this based on the 
     * beginning or ending of that.
     */
    function merge(that) {
        if (this === that) {
            return; // Recursion terminates.
        }
        var nextId = -1;
        var that0Id = that[0].id;
        var this0Id = this[0].id;
        var thisLastId = this[this.length - 1].id;
        var thatLastId = that[that.length - 1].id;
        
        if (thisLastId === that0Id) {
            this.disassociate(this.pop()); // discard common Vertex
            this.push.apply(this, that); // append that to this
            nextId = thatLastId;
        } else if (thatLastId === this0Id) {
            this.disassociate(that.pop()); // discard common Vertex
            this.unshift.apply(this, that); // prepend that to this
            nextId = that0Id;
        } else if (thisLastId === thatLastId || this0Id === that0Id) {
            that.reverse();
            return this.merge(that); // try again for success
        } else {
            gripe("merge mismatch");
            return; // humph
        }
        /* that is spent.  Completely disassociate that. */
        that.disassociate(thatLastId);
        that.disassociate(that0Id);
        
        /*
         * The nextId now terminates this CellSequence.
         * Maybe recur with the implied sequence...
         */
        var nextSeq = sequences[nextId];
        if (nextSeq) {
            this.merge(nextSeq);
        } else {
            this.associate(nextId);
        }
    }
    CellSequence.prototype.merge = merge;
    
    /*
     * Merge the Edge into a CellSequence. That
     * CellSequence is returned.
     */
    function mergeEdge(edge, prevAnswer) {
        if (! (edge.start && edge.stop)) {
            /* XXXX This cannot happen, yet ... */
            printLine("mergeEdge: half Edge!", edge, edge.prev);
            return (edge.prev) ? mergeEdge(edge.prev, prevAnswer) : prevAnswer;
        }
        var vs = new CellSequence();
        vs.push(edge.start, edge.stop);
        var existingSeq = vs;
        
        var startSeqs = sequences[edge.start.id];
        var stopSeqs = sequences[edge.stop.id];
        if (startSeqs) {
            existingSeq = startSeqs;
            existingSeq.merge(vs);
        } else if (stopSeqs) {
            existingSeq = stopSeqs;
            existingSeq.merge(vs);
        } else {
            /*
             * vs stands alone; nothing to merge at this
             * juncture.  So set up its indices.
             */
            vs.associate(edge.start.id);
            vs.associate(edge.stop.id);
        }
        return existingSeq;
    }
    CellSequence.mergeEdge = mergeEdge;
    
    /* The restart function is invoked for each Site. */
    function restart() {
        CellSequence.sequences = sequences = {};
    }
    CellSequence.restart = restart;
    
    return CellSequence;
})();

/*
 * An Edge is terminated by two Vertices, and separates
 * two specific Sites (neighbors) from one another.
 */
var Edge = (function() {
    var Vertex = glbs.Vertex;
    var hypot = Math.hypot;
    var edges = null; // All managed Edges

    /*
     * Construct an Edge BETWEEN two Sites
     * that are common to the circle's vertex.
     */
    function Edge(sa, sb) {
        this.sa = sa;
        this.sb = sb;
        /*
         * start and stop Vertices will be added by
         * Circle (Arc deletion) events.  start and
         * stop are just names; there is no other meaning,
         * EXCEPT that start should be set FIRST, and stop
         * should be set LAST.
         */
        this.start = this.stop = null; // Vertices TBD by Circle events
        this.id = ++Edge.count;
        sa.associateEdge(this);
        sb.associateEdge(this);
    }
    Edge.prototype.decimals = 2;
    Edge.prototype.isEdge = true;
    Edge.prototype.color = color(255, 0, 0);
    Edge.prototype.id = 0;
    
    /* Stringify this Edge. */
    Edge.prototype.toString = function() {
        return "E" + this.id + "(" + this.sa.id + "," + this.sb.id +
            ", start=" + this.start + " stop=" + this.stop; 
    };
    
    /*
     * Set direction vector of this Edge from
     * this Edge's originating Vertex, vertex.
     * If the Edge is only half, use the midpoint
     * between this Edge's sites in lieu of a
     * definitive termimating Vertex.
     */
    function setDirection(vertex) {
        var mpx, mpy, other = null;
        if (this.stop && (this.stop.x !== this.start.x || this.stop.y !== this.start.y)) {
            other = (this.stop === vertex) ? this.start : this.stop;
            mpx = other.x;
            mpy = other.y;
        } else {
            mpx = (this.sa.x + this.sb.x) * 0.5; // actual Edge's point between sites 
            mpy = (this.sa.y + this.sb.y) * 0.5;
        }
        var dx = mpx - vertex.x;
        var dy = mpy - vertex.y;
        if (dx === 0 && dy === 0) {
            printLine("Oops no direction wrt only one point", vertex, this);
            /* So... wing it!  Take a guess... */
            dy = this.sb.x - this.sa.x;
            dx = this.sa.y - this.sb.y;
        }
        var d = hypot(dx, dy); // to normailze the direction vector
        this.dx = dx / d;
        this.dy = dy / d;
    }
    Edge.prototype.setDirection = setDirection;
    
    /* Return the site that is on the other side this Edge. */
    function neighbor(site) {
        if (site === this.sa) {
            return this.sb;
        } else if (site === this.sb) {
            return this.sa;
        }
        return null;
    }
    Edge.prototype.neighbor = neighbor;
    
    /*
     * Return a unique associative (string) index
     * for an Edge between Sites sa and sb.
     */
    function edgeIndex(sa, sb) {
        return (sa.id < sb.id) ?
            (sa.id + "," + sb.id) :
            (sb.id + "," + sa.id);
    }
    
    /*
     * Fetch an Edge from the associative edges
     * array corresponding to Sites sa and sb.
     */
    function getEdgeBetween(sa, sb) {
        var idx = edgeIndex(sa, sb);
        if (! edges[idx]) {
            edges[idx] = new Edge(sa, sb);
        }
        return edges[idx];
    }
    
    /* Draw this Edge... or something like it. */
    function drawEdge() {
        var start = this.start;
        var stop = this.stop;
        stroke(this.color);
        if (stop) {
            line(start.x, start.y, stop.x, stop.y);
        } else {
            ellipse(start.x, start.y, 4, 4);
        }
    }
    Edge.prototype.draw = drawEdge;
    
    /* Draw every Edge. */
    function draw() {
        pushStyle();
        noFill();
        strokeWeight(1);
        for (var idx in edges) {
            edges[idx].draw();
        }
        popStyle();
    }
    Edge.draw = draw;
    
    /*
     * Set this Edge's terminal as the named vertex.
     * A simple idea turned into a mess...
     */
    function setTerminal(vertex) {
        var start = this.start;
        var stop = this.stop;
        if (vertex === start || vertex === stop) {
            /* Should never happen... */
            printLine("setTerminal duplicate", vertex, start, stop);
            return; // weird
        } else if (stop) {
            /*
             * Oh no! Who could have guessed?
             * The Sites of this Edge require more than one
             * Edges between them.  So, chain another one on.
             */
            printLine("setTerminal: too many vertices!", vertex, start, stop);
            var siblingEdge = this.next;
            if (! siblingEdge) {
                this.next = siblingEdge = new Edge(this.sa, this.sb);
                siblingEdge.prev = this; // back link
            }
            return siblingEdge.setTerminal(vertex); // and try again
        } else if (start) {
            this.stop = vertex; // normal case for a full Edge.
        } else {
            this.start = vertex; // normal case for a virgin Edge
        }
    }
    Edge.prototype.setTerminal = setTerminal;
    
    /*
     * Callback function for each Arc associated with a
     * deletion Circle. A new vertex (passed as the value of
     * keyword this) is shared amoung all Edges between the
     * Arc's Sites.  Make it so.
     */
    function cbEachArc(arc, i, arcs) {
        var vertex = this;
        var nxt = arcs[(i + 1) % arcs.length];
        var edge = getEdgeBetween(arc.site, nxt.site);
        edge.setTerminal(vertex);
        vertex.associate(edge);
    }

    /* Handles a deletion Event regarding the three Sites. */
    function handleDeletion(circle) {
        var vertex = circle.circleToVertex();
        circle.arcs.forEach(cbEachArc, vertex);
    }
    Edge.handleDeletion = handleDeletion;
    
    /* Get ready for a fresh run. */
    function restart() {
        Edge.edges = edges = {};
        Edge.count = 0;
    }
    Edge.restart = restart;

    return Edge;
})();

/*
 * Managing a "beach line" of parabolic arcs, and how
 * those arcs interact with deletion (Circle) events
 * is a major part of Fortune's algorithm.
 */
var Arc = (function() {
    var newCircle; // forward declaration in Circle library
    var floor = Math.floor;
    var isEqual = getIsEqual(epsilon);
    var beachLine = []; // array of all manager Arcs
    var startCache = [];

    /*
     * Constructor function for this Arc just appends
     * the reference to site with an array of circles
     * that depend on this Arc's existance on the beachLine.
     */
    function Arc(site) {
        this.site = site;
        this.circles = []; // circles that depend on this Arc
        this.id = ++Arc.count;
    }
    
    /* Stringify this Arc. "!" is unexpected. */
    Arc.prototype.toString = function() {
        var valid = (this.circles) ? "." : "!";
        return "A" + this.id + valid + this.site;
    };
    
    /* Set THE sweepLine. */
    function setSweepLine(y) {
        Arc.sweepLine = y;
        startCache.length = 0;
    }
    Arc.setSweepLine = setSweepLine;
    
    /*
     * Find and return the index of the beachLine
     * element which is the named arc.
     */
    function blFindIndex(arc) {
        return beachLine.indexOf(arc);
    }
    Arc.blFindIndex = blFindIndex;
    
    /* Delete and invalidate the j'th element of the beachLine. */
    function _delete(j) {
        startCache.length = 0;
        var delArc = beachLine.splice(j, 1)[0]; // snip
        delArc.invalidate();
    }
    Arc.delete = _delete;
    
    /* Record that circle depends on this Arc. */
    function dependent(circle) {
        this.circles.push(circle);
    }
    Arc.prototype.dependent = dependent;
    
    /* Callback function for each Circle to be invalidated. */
    function cbEachCircle(circle) {
        circle.invalidate();
    }
    
    /* Invalidate all circles that depend on this Arc. */
    function invalidate() {
        this.circles.forEach(cbEachCircle);
        this.circles.length = 0;
    }
    Arc.prototype.invalidate = invalidate;
    
    /*
     * Return the X coordinate of where the parabolic
     * Arc, beachLine[idx] starts.  E.g. where it 
     * intersects with the previous Arc.
     */
    function start(idx) {
        var x = startCache[idx];
        if (! x) {
            var site = beachLine[idx].site;
            var prev = beachLine[idx-1] && beachLine[idx-1].site;
            x = startCache[idx] = (prev) ? site.xStart(prev, Arc.sweepLine) : -Infinity;
        }
        return x;
    }
    Arc.start = start;
    
    /* Draw the Arc, beachLine[idx]. */
    function drawArc(directrix, idx) {
        var site = beachLine[idx].site;
        var fx = site.x;
        var fy = site.y;
        var xStart = start(idx);
        var nextX = (beachLine[++idx]) ? start(idx) : Infinity;
        if (fy === directrix && nextX !== Infinity) {
            /*
             * Degenerate parabola.  Overload nextX to be the
             * the Y intersection with the next parabola.
             */
            site = beachLine[idx].site;
            nextX = parabola2Y(site.x, site.y, directrix, nextX);
        }
        drawParabolicArc(fx, fy, directrix, xStart, nextX);
    }
    
    /* Draw all Arcs in the beachLine. */
    Arc.draw = function() {
        var directrix = Arc.sweepLine;
        for (var i = 0; i < beachLine.length; ) {
            drawArc(directrix, i++);
        }
    };
    
    /*
     * Recursive function avoids KA loop detector,
     * and eventually finds and returns the index of the
     * beachLine's element whose implied parabola is
     * directly above x.
     */
    function findInsertionRecurring(x, i, xStart, low, high) {
        if (low >= high) {
            /* This is where recursion ends... */
            return +(x > xStart) + i;
        }
        /* Do another interation between low and high. */
        i = floor((low + high) * 0.5);
        xStart = start(i);
        if (xStart > x) {
            high = i;
        } else if (xStart === x) {
            return i; // early, unexpected Bingo!
        } else {
            low = i + 1;
        }
        return findInsertionRecurring(x, i, xStart, low, high); // tail recursion
    }
    
    /*
     * Front end to findInsertionRecurring. Returns the
     * index of the beachLine's element whose implied
     * parabola is directly above site.x.
     */
    var slop = sqrt(epsilon);
    function findInsertion(site) {
        var x = site.x;
        var i = findInsertionRecurring(x, -1, -Infinity, 0, beachLine.length);
        /*
         * If x lies directly below the intersection of two
         * we slop it away from that position.
         */
        if (i > 0 && isEqual(x, start(i - 1))) {
            /* Move the intersection to the left into the left arc. */
            //i = -(--i);
            --i;
            site.x -= slop;
        } else if (i < beachLine.length && isEqual(x, start(i))) {
            /* Move the intersection to the right into the right arc. */
            //i = -i;
            site.x += slop;
        }
        return i;
    }
    
    /*
     * Insert site into the beachLine. Returns the
     * index of the new Arc in the beachLine array.
     */
    function insertSite(site) {
        //Arc.checkBeachLine("before Arc.insertSite " + site);
        var n = 0;
        var splitter = new Arc(site);
        if (beachLine.length === 0) {
            /* First time called... */
            beachLine.push(splitter);
        } else {
            n = findInsertion(site);
            var splitArc = beachLine[n - 1]; // this Arc will be split
            splitArc.invalidate(); // that's what happens when you split it.
            var leftSplit = new Arc(splitArc.site);
            var rightSplit = new Arc(splitArc.site);
            beachLine.splice(n - 1, 1, leftSplit, splitter, rightSplit);
            startCache.length = n; // invalidates everything up to the splice
        }
        //Arc.checkBeachLine("Arc.insertSite after " + site);
        return n; // index of the new Arc, splitter
    }
    
    /*
     * Invoked in response to a NEW Site event.
     * Handles it and creates up to two more Circle events.
     */
    function handleSiteInsertion(site) {
        setSweepLine(site.y);
        var n = insertSite(site);
        var delEvent = newCircle(beachLine[n-2], beachLine[n-1], beachLine[n], Arc.sweepLine);
        if (delEvent) {
            delEvent.arcs[1].dependent(delEvent);
        }
        delEvent = newCircle(beachLine[n], beachLine[n+1], beachLine[n+2], Arc.sweepLine);
        if (delEvent) {
            delEvent.arcs[1].dependent(delEvent);
        }
    }
    Arc.handleSiteInsertion = handleSiteInsertion;
    
    /* Reset the library's data to initial values. */
    function restart() {
        newCircle = glbs.Circle.newCircle;
        setSweepLine(-Infinity);
        Arc.beachLine = beachLine;
        Arc.count = beachLine.length = 0;
    }
    Arc.restart = restart;

    return Arc;
})();

/*
 * Sites are the input to Fortune's algorithm. We eventually
 * create and draw colored "cells" (polygons) around each
 * Site.  "Site events" are a major concept of Fortune's
 * algorithm.
 */
var Site = (function() {
    var sites = []; // All managed Sites
    var Arc = glbs.Arc;
    var CellSequence = glbs.CellSequence;
    var Vertex = glbs.Vertex;
    var Point = glbs.Point;
    var cross = Point.cross;
    var EventManager = glbs.EventManager;
    var BoundingBox = glbs.BoundingBox;
    var parabolasXIntersect = glbs.parabolasXIntersect;
    var getColor = glbs.getColor;
    var vertex = glbs.vertex;
    var beginShape = glbs.beginShape;
    var CENTER = glbs.CENTER;
    var CLOSE = glbs.CLOSE;
    var endShape = glbs.endShape;
    var fill = glbs.fill;
    var noStroke = glbs.noStroke;
    var popStyle = glbs.popStyle;
    var pushStyle = glbs.pushStyle;
    var random = glbs.random;
    var rect = glbs.rect;
    var rectMode = glbs.rectMode;
    var stroke = glbs.stroke;
    var strokeWeight = glbs.strokeWeight;

    /* Constructor function... */
    function Site(x, y) {
        Point.apply(this, arguments);
        this.reset();
    }
    Site.prototype = Object.create(Point.prototype);
    Site.prototype.ola = "S";
    Site.prototype.decimals = 0;
    Site.prototype.isSite = true;
    Site.prototype.color = color(0);
    Site.prototype.id = 0;
    Site.compare = Point.compare;
    
    /* Reset this Site's data to original values. */
    function reset() {
        this.colorMask = this.cellColor = 0;
        this.edges = this.cellVertices = this.cellBounds = null;
    }
    Site.prototype.reset = reset;

    /*
     * Return the X coordinate of where this Site's implied
     * parabola intersects with prev Site's implied parabola,
     * both parabolas sharing the same directrix value.
     */
    function xStart(prev, directrix) {
        return parabolasXIntersect(prev.x, prev.y,
            this.x, this.y, directrix); // NB: order is important
    }
    Site.prototype.xStart = xStart;
    
    /* Associate the Edge with this Site. */
    function associateEdge(edge) {
        this.edges.push(edge);
    }
    Site.prototype.associateEdge = associateEdge;
    
    /* Undo a previous association. Yuck. */
    function disassociateEdge(edge) {
        var edges = this.edges;
        var i = edges.lastIndexOf(edge);
        if (i >= 0) {
            var replacement = edges.pop();
            if (replacement !== edge) {
                edges[i] = replacement;
            }
        }
    }
    Site.prototype.disassociateEdge = disassociateEdge;
    
    /* Draw a Site. */
    function drawSite(site) {
        fill(site.color);
        rect(site.x, site.y, 3, 3);
    }

    /* Draw all the Sites in the sites array. */
    function draw() {
        pushStyle();
        rectMode(CENTER);
        noStroke();
        sites.forEach(drawSite);
        popStyle();
    }
    Site.draw = draw;
    
    /*
     * Callback function for reducing an array of Vertices
     * to the Vertex with the min Y coordinate (and largest X
     * coordinate in the case of ties).
     */
    function cbrEachVertex(results, v, i, vertices) {
        var winner = vertices[results];
        if (! winner) {
            return i; // first time called
        } else if (v.y < winner.y) {
            return i; // a new winner
        } else if (v.y > winner.y) {
            return results; // winner remains the champ
        }
        /* A tie, so look for max X coordinate. */
        return (v.x > winner.x) ? i : results;
    }
    
    /*
     * Return a definitive direction of the
     * vertices. Negative values indicate clockwise
     * wrt the default KA picture canvas.
     */
    function direction(vertices) {
        var len = vertices.length;
        var i = vertices.reduce(cbrEachVertex, -1);
        var p = (i === 0) ? len : i;
        var orig = vertices[i];
        var prev = vertices[p - 1];
        var next = vertices[(i + 1) % len];
        var sine = cross(prev.x - orig.x, prev.y - orig.y,
            next.x - orig.x, next.y - orig.y);
        return sine;
    }
    
    /*
     * Only if needed, add another (CORNER) node to
     * vertices to complete the desired polygon.
     */
    function supplyCornerNodes(vertices) {
        var bounds = Vertex.bounds;
        var len = vertices.length;
        var v0 = vertices[0];
        var vl = vertices[len - 1];
        if (v0 === vl) {
            /* The most common case - a closed polygon. */
            vertices.pop(); // not needed for rendering CLOSEd polygons
            return;
        } else if (v0.x === vl.x && (v0.x === bounds.minX || v0.x === bounds.maxX)) {
            return; // common open cell on a single vertical boundary
        } else if (v0.y === vl.y && (v0.y === bounds.minY || v0.y === bounds.maxY)) {
            return; // common open cell on a single horizontal boundary
        }
        
        if (direction(vertices) > 0) {
            vertices.reverse(); // vertices are now clockwise
            vl = v0;
            v0 = vertices[0];
        }
        /* Append a corner Vertex to the vertices' end, and ... */
        if (vl.y === bounds.minY && vl.x !== bounds.maxX) {
            /* Clockwise on the TOP boundary is... */
            vl = new Vertex(bounds.maxX, bounds.minY);
        } else if (vl.x === bounds.maxX && vl.y !== bounds.maxY) {
            /* Clockwise on the LEFT boundary is... */
            vl = new Vertex(bounds.maxX, bounds.maxY);
        } else if (vl.y === bounds.maxY && vl.x !== bounds.minX) {
            /* Clockwise on the BOTTOM boundary is ... */
            vl = new Vertex(bounds.minX, bounds.maxY);
        } else if (vl.x === bounds.minX && vl.y !== bounds.minY) {
            /* Clockwise on the RIGHT boundary is ... */
            vl = new Vertex(bounds.minX, bounds.minY);
        } else {
            printLine(vl.x, vl.y);
            printLine(bounds.minX, bounds.minY, bounds.maxX, bounds.maxY);
            gripe("supplyCornerNodes oops! Last vertex not on a boundary." + vl);
        }
        vertices.push(vl);
        /* ... and check again! */
        supplyCornerNodes(vertices);
    }
    
    /*
     * Callback for each Edge in a Site.  We merge the
     * Edge's two vertices into a properly sequenced
     * array of vertices suitable for rendering the
     * Site's convex polygon. That array is returned.
     */
    function cbrEachSiteEdge(oldAnswer, edge, i, edges) {
        return CellSequence.mergeEdge(edge, oldAnswer);
    }
    
    /* Update this Site's cellBounds with Vertex v. */
    function cbEachSiteVertex(v) {
        this.cellBounds.point(v.x, v.y);
    }
    
    /* Compute a single Site's RENDERING vertices. */
    function cbEdgesToCell(site) {
        if (site.edges && ! site.cellVertices) {
            CellSequence.restart();
            site.cellVertices = site.edges.reduce(cbrEachSiteEdge, null);
            supplyCornerNodes(site.cellVertices);
            /* Update the BoundingBox around the cellVertices. */
            site.cellBounds = new BoundingBox();
            site.cellVertices.forEach(cbEachSiteVertex, site);
            /* While we are here, undo any uniquified hacks... */
            site.x = site.origx || site.x;
            site.y = site.origy || site.y;
        }
    }
    
    /*
     * Callback reduction function that "bit ORs" 
     * the Site's neighbor's colorMask into the 
     * resulting mask.
     */
    function cbrEachEdge(mask, edge, i, edges) {
        var site = edges.owningSite;
        var neightbor = edge.neighbor(site) || site;
        return mask | neightbor.colorMask;
    }
    
    /* Set the color of this Site. */
    var colorResults = {}; // declare once, reuse often
    function cbSetSiteColor(site) {
        if (site.edges) {
            var mask = site.edges.reduce(cbrEachEdge, 0);
            var colorInfo = getColor(mask, colorResults);
            site.cellColor = colorInfo.color;
            site.colorMask = colorInfo.mask;
        }
    }
    
    /*
     * Once all the Edges are known, we use them to 
     * define colored polygons (cells) around each Site.
     */
    var sitesTBC = []; // declare once, reuse often
    function buildCells(andAlsoColor) {
        sites.forEach(cbEdgesToCell);
        /* Next, find the color for each Site's cell. */
        sitesTBC.length = 0;
        sitesTBC.push.apply(sitesTBC, sites);
        if (andAlsoColor) {
            sitesTBC.forEach(cbSetSiteColor);
            sitesTBC.length = 0;
        }
    }
    Site.buildCells = buildCells;
    
    /* For animation only, color the last Site in sitesTBC. */
    Site.colorOneCell = function() {
        var site = sitesTBC.shift();
        if (site) {
            cbSetSiteColor(site);
        }
        return site;
    };
    
    /* Return true iff point (x, y) is in this Site's cell. */
    function isIn(x, y) {
        return this.cellBounds.isIn(x, y, this.cellVertices);
    }
    Site.prototype.isIn = isIn;
    
    /*
     * Return the cell that contains the point (x, y),
     * or null. Should be invoked with only two arguments.
     */
    function findCell(x, y, idx) {
        var site = sites[idx];
        if (arguments.length < 3) {
            /* Start recursion at the last element of sites... */
            return findCell(x, y, sites.length - 1);
        } else if (idx < 0) {
            return null; // failed to find any site
        } else if (site.isIn(x, y)) {
            /* Bingo! Move that site to end of the array. */
            sites.splice(idx, 1); // snip
            sites.push(site);
            return site;
        }
        return findCell(x, y, idx - 1); // try again with tail recursion
    }
    Site.findCell = findCell;
    
    /* Callback function that renders one Processing.js vertex. */
    function cbVertex(v) {
        vertex(v.x, v.y);
    }
    
    /* Draw the cell around the named Site. */
    function cbDrawCell(site) {
        if (site.cellVertices && site.cellColor) {
            fill((site.negativeColor) ? 50 : site.cellColor);
            beginShape();
            site.cellVertices.forEach(cbVertex);
            endShape(CLOSE);
        }
        fill((site.negativeColor) ? 255 : 50);
        rect(site.x, site.y, 3, 3);
    }
    
    /* Draw all the cells. */
    function drawCells() {
        pushStyle();
        rectMode(CENTER);
        strokeWeight(1);
        stroke(0);
        sites.forEach(cbDrawCell);
        popStyle();
    }
    Site.drawCells = drawCells;
    
    /* Special case to handle exactly one Site. */
    function oneSite(s) {
        s.cellBounds = BoundingBox.canvasBounds;
        s.cellVertices = s.cellBounds.toPoints();
        s.cellColor = getColor(0, {}).color;
    }
    
    /* Special case to handle exactly two Sites, a and b. */
    function twoSites(a, b) {
        a.cellColor = getColor(0, {}).color;
        b.cellColor = getColor(1, {}).color;
        var bounds = a.cellBounds = b.cellBounds = BoundingBox.canvasBounds;
        var unusedBoundPoints = bounds.toPoints();
        var boundPoints = unusedBoundPoints.slice(); // dup;

        /*
         * Returns the bounds Point corresponding to (x, y).
         * Removes that Point from the unusedBoundPoints.
         */
        function boundaryPoint(x, y) {
            for (var i = 0; i < boundPoints.length; i++) {
                var bp = boundPoints[i];
                if (x === bp.x && y === bp.y) {
                    var j = unusedBoundPoints.indexOf(bp);
                    if (j >= 0) {
                        unusedBoundPoints.splice(j, 1); // snip
                    }
                    return bp;
                }
            }
            return null;
        }
        
        /*
         * Given a ray originating at O and pointing in 
         * direction D, return an array of the three Points:
         * The middle Point is the intersection of the 
         * ray with the canvasBounds. The zero point is a
         * bounds Point that is anti-clockwise wrt the intersection.
         * The last is a bounds Point that is clockwise wrt the
         * intersection.
         */
        function threeBoundaryPoints(ox, oy, dx, dy) {
            var xBoundary = (dx < 0) ? bounds.minX : bounds.maxX;
            var xDist = (xBoundary - ox) / dx;
            var yBoundary = (dy < 0) ? bounds.minY : bounds.maxY;
            var yDist = (yBoundary - oy) / dy;
            if (xDist < yDist) {
                return [ 
                    boundaryPoint(xBoundary, (dx < 0) ? bounds.maxY : bounds.minY),
                    new Point(xBoundary, oy + xDist*dy),
                    boundaryPoint(xBoundary, (dx < 0) ? bounds.minY : bounds.maxY)
                ];
            } else {
                return [
                    boundaryPoint((dy < 0) ? bounds.minX : bounds.maxX, yBoundary),
                    new Point(ox + yDist*dx, yBoundary),
                    boundaryPoint((dy < 0) ? bounds.maxX : bounds.minX, yBoundary)
                ];
            }
        }
        
        var mpx = (a.x + b.x) * 0.5; // midpoint, X coordinate
        var mpy = (a.y + b.y) * 0.5;
        var dx = b.y - a.y; // perpendicular bisector X direction
        var dy = a.x - b.x;
        var d = Math.hypot(dx, dy);
        dx /= d; // unit vector...
        dy /= d;
    
        /* Find terminus where dx,dy intersect with bounds. */
        var inter1 = threeBoundaryPoints(mpx, mpy, dx, dy, true);
        /* Find other terminus where -dx,-dy intersect with bounds. */
        var inter2 = threeBoundaryPoints(mpx, mpy, -dx, -dy, true);
        
        var cellVertices1 = a.cellVertices = [ inter1[1], inter1[2], inter2[0], inter2[1] ];
        var cellVertices2 = b.cellVertices = [ inter1[1], inter1[0], inter2[2], inter2[1] ];
        if (unusedBoundPoints[0]) {
            /* Then, use it! */
            var tooMany = (cellVertices1[1] === cellVertices1[2]) ? cellVertices1 : cellVertices2;
            var notEnough = (tooMany === cellVertices2) ? cellVertices1 : cellVertices2;
            tooMany.splice(1, 1); // snip
            notEnough.splice(2, 0, unusedBoundPoints[0]);
        }
        if (! a.isIn(a)) {
            /* Oops. We guessed wrong... */
            a.cellVertices = cellVertices2;
            b.cellVertices = cellVertices1;
        }
    }
    
    /* Peek at the next Site for the EventManager. */
    function peek() {
        var site = sites[Site.count];
        return site;
    }
    
    /* Handle the next site from the EventManager. */
    function nextSite(site) {
        if (site !== sites[Site.count]) {
            gripe("confused about Sites!");
        }
        site.id = ++Site.count;
        site.edges = [];
        site.edges.owningSite = site; // back link!
        Arc.handleSiteInsertion(site);
    }
    
    /*
     * Callback function to check each Site's X
     * and Y properties for uniqueness compared
     * to its previous one.  The property name is
     * the value of keyword "this".
     */
    function cbEachSite(site, i, sites) {
        site.reset();
        var prev = sites[i - 1];
        if (prev) {
            var prop = this;
            if (site[prop] <= prev[prop]) {
                site["orig" + prop] = site[prop];
                site[prop] = prev[prop] + random(1/32, 3/32);
            }
        }
    }
    
    /* Compare two sites by their X coordinates. */
    function compareX(a, b) {
        return a.x - b.x;
    }
    
    /*
     * Hack that guarantees every Site has a unique
     * X and Y coordinate wrt all other Sites.
     */
    function uniquify(sites) {
        sites.sort(compareX);
        sites.forEach(cbEachSite, "x");
        sites.sort(Site.compare);
        sites.forEach(cbEachSite, "y");
    }

    /* (re)Start, (re)Initialize everything. */
    function restart(newSites) {
        Site.sites = sites;
        Site.count = sites.length = sitesTBC.length = 0;
        sites.push.apply(sites, newSites);
        uniquify(sites);
        if (sites.length === 1) {
            oneSite(sites[0]);
        } else if (sites.length === 2) {
            twoSites(sites[0], sites[1]);
        } else {
            Site.manager = new EventManager(peek, nextSite);
        }
    }
    Site.restart = restart;
    
    return Site;
})();

/*
 * The center a Circle may eventually become a Vertex;
 * it's equa-distant from three Sites.  Circle's are 
 * also an "Event" in Fortune's algorithm.
 */
var Circle = (function() {
    var circles = []; // All managed Circles
    var EventManager = glbs.EventManager;
    var Point = glbs.Point;
    var Edge = glbs.Edge;
    var Arc = glbs.Arc;
    var max = Math.max;
    var hypot = Math.hypot;
    var isEqual = getIsEqual(sqrt(epsilon));
    
    /*
     * Convert three Arcs into a consistantly sorted
     * array by their Site ids.  Returns a static array.
     */
    var as = []; // declare once; reuse often
    function acrsToSitesById(a1, a2, a3) {
        as.length = 0;
        var s3 = a3.site;
        if (a1.site.id < a2.site.id) {
            as.push(a1.site, a2.site);
        } else {
            as.push(a2.site, a1.site);
        }
        if (s3.id > as[1].id) {
            as.push(s3);
        } else if (s3.id < as[0].id) {
            as.unshift(s3);
        } else {
            as.push(s3, as.pop());
        }
        return as;
    }

    /*
     * A Circle is determined by three Arcs. The
     * second Arc will eventually be squeezed out
     * of existance by the other two when the sweepLine
     * gets to this Circles's y property value.
     */
    function Circle(a1, a2, a3) {
        var as = acrsToSitesById(a1, a2, a3);
        var x2 = as[1].x, y2 = as[1].y;
        var x1 = as[0].x - x2, y1 = as[0].y - y2;
        var x3 = as[2].x - x2, y3 = as[2].y - y2;
        var A = y1*x3 - x1*y3;
        if (A === 0) {
            //printLine("collinear points cannot make a Circle!");
            this.radius = -1; // invalid construction
        } else {
            var sq1 = x1*x1 + y1*y1;
            var sq3 = x3*x3 + y3*y3;
            var B = sq3*y1 - sq1*y3;
            var C = sq1*x3 - sq3*x1;
            var y = C/A*0.5; // circle's center Y coordinate
            var x = B/A*0.5; // circle's center X coordinate
            this.radius = hypot(x, y);
            this.cx = x + x2;
            this.cy = y + y2;
            this.id = ++Circle.count;
            //this.arcs = Array.from(arguments); is done later
            /*
             * Finally, do what a constructor does with this new object.
             * this (x, y) is the bottom of this Circle.
             */
            Vertex.call(this, this.cx, this.cy + this.radius, true);
        }
    }
    Circle.prototype = Object.create(Vertex.prototype);
    Circle.prototype.valid = Circle.prototype.isCircle = true;
    Circle.prototype.ola = "C";
    Circle.prototype.decimals = 2;
    Circle.count = 0;
    Circle.maxLength = 0;
    Circle.compare = Point.compare;
    
    /* Draw this Circle. */
    var validColor = color(87, 196, 250, 120);
    var invalidColor = color(250, 125, 40, 120);
    Circle.prototype.draw = function() {
        var diameter = 2*this.radius;
        if (diameter < 1000000) {
            stroke((this.valid) ? validColor : invalidColor);
            ellipse(this.cx, this.cy, this.radius*2, this.radius*2);
            stroke(87, 96, 250);
            ellipse(this.x, this.y, 3, 3);
            ellipse(this.cx, this.cy, 3, 3);
        }
    };
    
    /* Draw all the Circles in the circles array. */
    Circle.draw = function() {
        pushStyle();
        for (var i = 0; i < circles.length; i++) {
            circles[i].draw();
        }
        popStyle();
    };
    
    /* Mark this Circle as invalidated. */
    function invalidate() {
        this.valid = false;
    }
    Circle.prototype.invalidate = invalidate;
    
    /*
     * Recursive, pure function avoids KA loop detector, and
     * eventually inserts circle c into the sorted circles
     * array, from highest to lowest Y coordinates (backwards).
     */
    function insertCircle(low, high, c, circles) {
        if (low >= high) {
            /* Insert circle c into circles at low. */
            circles.splice(low, 0, c);
            //checkCircleArray();
            return;
        }
        /* One iteration of a binary search. */
        var mid = floor((low + high) * 0.5);
        if (-c.compare(circles[mid]) <= 0) { // NB: reverse sort order
            high = mid;
        } else {
            low = mid + 1;
        }
        insertCircle(low, high, c, circles); // tail recursion...
    }
    
    /* Insert this Circle into the sorted circles array. */
    function insert() {
        insertCircle(0, circles.length, this, circles);
        Circle.maxLength = max(Circle.maxLength, circles.length);
    }
    Circle.prototype.insert = insert;
    
    /*
     * Attempt to create a NEW VALID Circle, and insert it
     * into the managed circles array.
     */
    function newCircle(a1, a2, a3, sweepLine) {
        if (!(a1 && a2 && a3)) {
            //printLine("no new Circle due to NULL arc(s).");
        } else if (a1.site === a3.site) {
            //printLine("no new Circle: left and right arcs share the same site");
        } else {
            var circ = new Circle(a1, a2, a3);
            if (circ.radius < 0) {
                //printLine("invalid circle, radius=" + circ.radius);
            } else if (circ.y <= sweepLine) {
                //printLine("Circle ignored The crossing Event is not in the future", (sweepLine - circ.y));
            } else {
                circ.arcs = [ a1, a2, a3 ];
                circ.insert(); // success!
                return circ;
            }
        }
        return null;
    }
    Circle.newCircle = newCircle;
    
    /*
     * Handle the deletion zevent described by circle.
     * Return the beachLine index of the deleted Arc.
     */
    function deleteCircle(circle) {
        //Arc.checkBeachLine("deleteCircle before");
        var j = Arc.blFindIndex(circle.arcs[1]);
        if (j < 0) {
            gripe("Arcs not on beachLine! " + j);
            return -1;
        }

        /* Center Arc's xStart should be the same as its right neighbor... */
        var rightXStart = Arc.start(j+1);
        var centerXStart = Arc.start(j);
        if (isEqual(rightXStart, centerXStart)) {
            Edge.handleDeletion(circle);
            Arc.delete(j); //snip from beachLine
            //Arc.checkBeachLine("deleteCircle after");
            return j; // success!
        } else if (rightXStart > centerXStart) {
            /* false alarm.... */
            //printLine("Arc.prototype.delete false alarm " + (rightXStart - centerXStart));
        } else {
            gripe("xStarts corrupted " + (rightXStart - centerXStart));
        }
        return -2;
    }
    
    /*
     * Handles the Circle deletion event, circle.
     * Called by the EventManager.
     */
    function handleDeletion(circle) {
        if (circle !== circles.pop()) {
            gripe("confused about handling Circles. " + circles);
        }
        var beachLine = Arc.beachLine;
        var sweepLine = circle.y;
        Arc.setSweepLine(sweepLine);
        var k = deleteCircle(circle);
        /*
         * pi, pj, pk -> pi, pk
         * After deleting arc pj of arcs pi, pj, pk...
         * "Generate new events corresponding to consecutive
         * triples involving pi and pk. There are two of them."
         */
        var delEvent = newCircle(beachLine[k-2], beachLine[k-1], beachLine[k], sweepLine);
        if (delEvent) {
            delEvent.arcs[1].dependent(delEvent);
        }
        delEvent = newCircle(beachLine[k-1], beachLine[k], beachLine[k+1], sweepLine);
        if (delEvent) {
            delEvent.arcs[1].dependent(delEvent);
        }
    }
    
    /* Return the next valid Circle to the EventManager. */
    function peek() {
        var circle = circles[circles.length - 1];
        if ((! circle) || circle.valid) {
            return circle;
        }
        circles.pop(); // Discard invalid circle...
        return peek(); // ... and try again with tail recursion
    }
    
    /* (re)Start, (re)Initilaize everything. */
    function restart() {
        Circle.circles = circles;
        circles.length = Circle.count = 0;
        Circle.eventHandler = new EventManager(peek, handleDeletion);
    }
    Circle.restart = restart;
    
    return Circle;
})();

var runCount = 0, reconsiled = false, built = false;

/* 
 * (Re) Initalize everything for a new
 * run of Fortune's algorithm.
 */
function reInitialize(siteGenerator) {
    runCount++;
    reconsiled = built = false;
    getColor.restart();
    EventManager.restart();
    Point.restart();
    Edge.restart();
    Arc.restart();
    Vertex.restart();
    Circle.restart();
    Site.restart(siteGenerator());
    textFont(createFont("monospace"));
    ok = true;
    steps = 0;
}

/* Like draw, but with less policy */
function render(event) {
    background(255);
    fill(0);
    text("runCount=" + runCount, 10, 12);
    text(steps + ". site=" + Site.count + "/" + Site.sites.length +
        ", circles=" + Circle.circles.length + "/" + Circle.count +
        ", beachLine=" + Arc.beachLine.length + "/" + Arc.count,
        10, 30);
    var bounds = Vertex.bounds;
    text("edges=" + Edge.count + ", vertices=" + Vertex.count + ", box:[" +
        bounds.minX.toFixed(0) + ", " + bounds.minY.toFixed(0) + ", " +
        bounds.maxX.toFixed(0) + ", " + bounds.maxY.toFixed(0) + "]",
        20, 48);
    noFill();
    strokeWeight(1);
    rect(0, 0, width, height);
    if (event) {
        Circle.draw();
        stroke(0);
        line(0, Arc.sweepLine, width, Arc.sweepLine);
        Arc.draw();
        Edge.draw();
        Site.draw();
    }
    Site.drawCells();
}

/* Run the entire Fortune's algorithm is this one call. */
function driveAllAtOnce() {
    EventManager.handleAll();
    Vertex.reconsileVertices(true);
    Site.buildCells(true);
    render(null);
}

/* Run one step of the Fortune's algorithm... */
function driveOneEvent() {
    var good = {};
    steps++;
    //printLine(" \n" + steps + " <+-+-+-+-+-+-+-+-+-+-+");
    var event = EventManager.handleNext();
    //printLine("event=" + event + ", ok=" + ok);
    if (!ok) {
        return null;
    } else if (event) {
        return event;
    } else if (! reconsiled) {
        Vertex.reconsileVertices(false);
        reconsiled = true;
        return good;
    } else if (Vertex.terminateOneHalfEdge()) {
        return good;
    } else if (! built) {
        Site.buildCells(false);
        built = true;
        return good;
    } else if (Site.colorOneCell()) {
        return good;
    }
    return event;
}

/* Code for populating a virtual canvas with well-separated points. */
var CanvasPopulator = (function() {
    var floor = Math.floor;
    var random = glbs.random;
    var defaultClearance = 9; // guaranteed minimum distance between Sites
    var bgColor;
    
    /* Constructor... */
    function CanvasPopulator(canvasWidth, canvasHeight, siteConstructor, clearance) {
        this.width = canvasWidth;
        this.height = canvasHeight;
        this.siteConstructor = siteConstructor;
        this.clearance = clearance || defaultClearance;
        this.sites = [];
        var osb = this.collisionCanvas = createGraphics(this.width, this.height, JAVA2D);
        osb.beginDraw();
        osb.background(0);
        bgColor = osb.get(0, 0);
        osb.noFill();
        osb.stroke(255);
        osb.strokeWeight(this.clearance * 2);
    }
    
    /* Return a function that returns this CanvasPopulator's sites. */
    function mySites() {
        var thisSites = this.sites;
        function mySites() {
            return thisSites;
        }
        return mySites;
    }
    CanvasPopulator.prototype.mySites = mySites;
    
    /* Return true iff point (x, y) is available for a new Site. */
    function isAvailable(x, y) {
        var pix = this.collisionCanvas.get(floor(x), floor(y));
        return pix === bgColor;
    }
    CanvasPopulator.prototype.isAvailable = isAvailable;
    
    /*
     * Attempt to add a new, integer aligned site (x, y) to
     * this CanvasPopulator. Returns that site on success,
     * and null otherwise.
     */
    function maybeAddSite(x, y) {
        if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
            x = floor(x);
            y = floor(y);
            if (this.isAvailable(x, y)) {
                this.collisionCanvas.point(x, y);
                var s = new this.siteConstructor(x, y);
                this.sites.push(s);
                return s;
            }
        }
        return null;
    }
    CanvasPopulator.prototype.maybeAddSite = maybeAddSite;
    
    /* Add n random sites to this CanvasPopulator. */
    function addSites(n) {
        if (n <= 0) {
            return;
        }
        var m = this.clearance * 0.5; // margins...
        if (this.maybeAddSite(random(m, this.width - m), random(m, this.height - m))) {
            --n;
        }
        this.addSites(n);
    }
    CanvasPopulator.prototype.addSites = addSites;
    
    return CanvasPopulator;
})();

var cp = null, menuUp = false, addEnabled = true, menu, displayMenu, splash;

/* Render the site as a tiny rectangle. */
function renderOneSite(site) {
    rectMode(CENTER);
    fill(0);
    noStroke();
    rect(site.x, site.y, 3, 3);
}

/* Clear the canvas and render all Sites. */
function renderSites() {
    background(255);
    cp.sites.forEach(renderOneSite);
}

/*
 * Processing.js draw function processes Sites
 * and their cell under the (dragged) mouse.
 */
function mouseDraggedOver() {
    var site = Site.findCell(mouseX, mouseY);
    if (site) {
        site.negativeColor = true;
        Site.drawCells();
        site.negativeColor = false;
    }
}

/* Redraw the cell on mouseOut... */
function mouseMovedOut() {
   Site.drawCells(); 
}

/* Either bring-up or take-down the menu. */
function handleM() {
    menuUp = !menuUp;
    if (menuUp) {
       displayMenu();
       cursor(ARROW);
    } else {
        addEnabled = true;
        renderSites();
        cursor(cp.isAvailable(mouseX, mouseY) ? CROSS : TEXT);
    }
}

/* Handle the W menu item: Add another 20 Sites. */
function handleW() {
    if (! addEnabled) {
        return;
    }
    if (cp.sites.length < max(width, height)) {
        cp.addSites(20);
        renderSites();
        if (menuUp) {
            displayMenu();
        }
    } else {
        /* Too many sites! */
        playSound(getSound("rpg/giant-no"));
    }
}

/* Handle the A menu item: Animate each step... */
function handleA() {
    if (cp.sites.length === 0) {
        return;
    }
    var wasMouseMoved = mouseMoved;
    var wasMouseReleased = mouseReleased;
    var wasKeyTyped = keyTyped;
    var wasDraw = draw;
    renderSites();
    cursor(ARROW);
    menuUp = addEnabled = false;
    reInitialize(cp.mySites());
    
    mouseReleased = keyTyped = mouseMoved = function() {};
    
    draw = function() {
        var event = driveOneEvent();
        render(event);
        if ((!event) || !ok) {
            frameRate(60);
            noLoop();
            mouseMoved = wasMouseMoved;
            mouseReleased = wasMouseReleased;
            keyTyped = wasKeyTyped;
            draw = wasDraw;
            mouseDragged = mouseDraggedOver;
            mouseOut = mouseMovedOut;
        }
    };
    frameRate(cp.sites.length * 0.5);
    loop();
}

/*
 * Hanlde the S menu item: One mouse click or one
 * key stroke takes one step to the goal.
 */
function handleS() {
    if (cp.sites.length === 0) {
        return;
    }
    var wasMouseMoved = mouseMoved;
    var wasMouseReleased = mouseReleased;
    var wasKeyTyped = keyTyped;
    renderSites();
    cursor(ARROW);
    menuUp = addEnabled = false;
    reInitialize(cp.mySites());
    
    mouseMoved = function() {};
    
    keyTyped = mouseReleased = function() {
        var event = driveOneEvent();
        render(event);
        if ((!event) || !ok) {
            mouseMoved = wasMouseMoved;
            mouseReleased = wasMouseReleased;
            keyTyped = wasKeyTyped;
            mouseDragged = mouseDraggedOver;
            mouseOut = mouseMovedOut;
        }
    };
}

/* Handle the D menu item: do it all in one massive step. */
function handleD() {
    if (cp.sites.length === 0) {
        return;
    }
    var start = millis();
    cursor(ARROW);
    menuUp = addEnabled = false;
    reInitialize(cp.mySites());
    driveAllAtOnce();
    var elapsed = millis() - start;
    mouseDragged = mouseDraggedOver;
    mouseOut = mouseMovedOut;
    
    /* Display the stats... */
    var x = width/2, y = height/2, w = 230, h = 80;
    strokeWeight(1);
    stroke(0);
    fill(255, 200);
    rectMode(CENTER);
    rect(x, y, w, h, 12);
    
    fill(0);
    textAlign(RIGHT, CENTER);
    text(width + " ⨯ " + height + " = \nsites: \ncolors: \nmilliseconds: ", x, y);
    
    textAlign(LEFT, CENTER);
    text((width*height) + " pixels\n" + cp.sites.length + "\n" + getColor.used() + "\n" + elapsed, x, y);
}

/* Helps determine if the user typed a menu item. */
function findItemByKey(key) {
    key = key.toUpperCase();
    return menu[key] || null;
}

/* Helps determine if the user clicked a menu item. */
function findItemByLocation(x, y) {
    for (var k in menu) {
        var item = menu[k];
        var xLoc = item.x;
        var yLoc = item.y;
        if (x > xLoc && x < xLoc + 150 && y > yLoc - 9 && y < yLoc + 9 ) {
            return item;
        }
    }
    return null;
}

/*
 * Displays the user's menu and determines/remembers
 * where the associated clicks reside.
 */
function displayMenu() {
    cursor(ARROW);
    rectMode(CENTER);
    stroke(0, 0, 0, 150);
    strokeWeight(1);
    fill(230, 90);
    rect(width/2, height/2, 225, 235, 12);
    
    fill(0);
    textFont(createFont("-default"));
    textAlign(CENTER, CENTER);
    textSize(16);
    text("Menu", width/2, height/2 - 95);
    textSize(12);
    text("(Type 'm' to display or dismiss.\nWhen dismissed, click mouse\nto add one point.)", width/2, height/2 - 59);
    var x = width/2 - 80;
    var y = height/2 - 40;
    textAlign(LEFT, CENTER);
    for (var k in menu) {
        var item = menu[k];
        text("(" + k + ") " + item.label, item.x = x, item.y = (y += 20));
    }
    menuUp = true;
}

/* Clears the Voronoi Diagram, but keeps the sites. */
function resetDiagram() {
    /* Reset the algorithm state except for Sites */
    addEnabled = true;
    renderSites();
    if (menuUp) {
        displayMenu();
    }
}

/* Clears everything and restarts fresh. */
function clearAll() {
    cp = new CanvasPopulator(width, height, Site); // Zero's the sites
    resetDiagram();
    
    mouseReleased = function() {
        if (menuUp) {
            var item = findItemByLocation(mouseX, mouseY);
            if (item) {
                item.handler();
            }
        } else if (! addEnabled) {
            return;
        } else {
            var s = cp.maybeAddSite(mouseX, mouseY);
            if (s) {
                renderOneSite(s);
            }
        }
    };
    
    mouseMoved = function() {
        if ((! menuUp) && (addEnabled)) {
            cursor(cp.isAvailable(mouseX, mouseY) ? CROSS : TEXT);
        }
    };

    function nil() { /* does nothing */ }
    mouseDragged = mouseOut = nil;
    
    keyTyped = function() {
        var k = key.toString();
        var item = findItemByKey(k);
        if (item) {
            mouseDragged = mouseOut = nil;
            item.handler();
        } else if (k === 't') {
            /* Undocumented for thumbnail generation. */
            mouseOut = nil;
            splash();
        }
    };
}

/* Starts the program upon loading or restart. */
function splash(instructions) {
    textFont(createFont("-default"));
    textAlign(CENTER, CENTER);
    textSize(40);
    fill(0);
    text("Fortune's\nAlgorithm\nfor\nVoronoi\nDiagrams", width/2, height - 157);
    if (instructions) {
        textSize(16);
        text(instructions, width/2, height - 25);
    }
    menuUp = true;
    mouseReleased = clearAll;
}

/* What the user may do... */
var menu = {
    M: {handler: handleM, label: "Dismiss menu"},
    C: {handler: clearAll, label: "Clear canvas", },
    Z: {handler: resetDiagram, label: "Reset diagram"},
    W: {handler: handleW, label: "Add 20 random points"},
    A: {handler: handleA, label: "Animate it"},
    S: {handler: handleS, label: "Manual click/type animation"},
    D: {handler: handleD, label: "Just do (run) it!", },
};

background(255);
splash("click to proceed");

// I am honored any time anybody uses my code for any purpose.
// Copy freely! All my programs are at
// https://www.khanacademy.org/profile/BobLyon/programs

/*
Voronoi diagramming using Fortune's algorithm

I never found a readable web page on Fortune's Algorithm for drawing cells around sites on a canvas.  So, my code reflects more of a discovery process/evolution.  Like most code, this program has bugs. If the console (println) blurts out a message, there is a very good chance that the resulting graph is incorrect. Nonetheless, here are some web pages that I found most useful:

https://www.khanacademy.org/computing/pixar/pattern/dino/v/patterns2_new
https://en.wikipedia.org/wiki/Fortune%27s_algorithm
https://randall.math.gatech.edu/Algs07/mount.pdf
https://www.ams.org/publicoutreach/feature-column/fcarc-voronoi
https://jacquesheunis.com/post/fortunes-algorithm/
https://www.cs.tufts.edu/comp/163/demos/fortune/
https://pvigier.github.io/2018/11/18/fortune-algorithm-details.html
https://github.com/mSquizzle/comp163

The terminology is mostly standard across the various web pages.  It includes:
Site: a site is a 2D point that we wish to draw a cell around.
Arc: An arc is a segment of a parabola determined by a focus (which is always a site) and a directrix (whose value is called the "sweepline"). (The collection of all arcs, if drawn, is called the "beachline".)
Circle: A circle is determined by three arc's corresponding sites.  A "successful", aka "valid" circle's center eventually becomes a vertex.
Edge: An edge is a line segment shared between two sites that separates their respective cells.  An edge is terminated by two vertices.
Vertex: A vertex terminates three edges.
Cell: A polygon surrounding a site.  All the points in a cell are nearer to the cell's corresponding site than they are to all other sites.

So, the input to Fortune's Algorithm is three or more sites, and the output is a graph of cells surrounding each site.

I had the greatest difficulty understanding edges, how to terminate one-vertex ("half") edges, and how to corral them into arguments suitable for successive invocations of the Processing.js vertex() function.

Fortune algorithm is an Order n*log(n) algorithm where n is the number of sites. It is based on the manipulation of a balanced binary tree whose contents are an evolution of arcs, circles, vertices, and edges. My program has no balanced binary tree. Instead it uses an ordered array of sites, an ordered array of arcs, and an ordered array of circles. Maintenance (insertions and an deletions) of the ordered arrays are accomplished via the array's splice() method. Splicing is an Order n algorithm.  However, given the small sizes of the arrays in this program, probably less than 2000 elements, and how fast the browsers implement splicing on small arrays, splicing in this case can be considered a slow Order 1.

This program goes over and beyond basic Voronoi diagramming. It strives to minimize the number of colors needed to draw cells such that adjacent cells do not have a common color.  It also provides an interior cell detection mechanism.  And of course, it allows the user to drive the process.

*/
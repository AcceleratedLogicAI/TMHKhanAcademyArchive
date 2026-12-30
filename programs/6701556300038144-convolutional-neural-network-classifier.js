// After creating a machine learning library in Go and training it on the MNIST dataset, I thought it might be fun to get to draw my own digits and see how the network classifies it.

var Matrix = function(r, c, vals) {
    this.rows = r;
    this.cols = c;
    this.vals = vals;
    
    // Initialize if no values passed
    if (!this.vals) {
        this.vals = [];
        for (var i = 0; i < r; i++) {
            this.vals.push([]);
            for (var j = 0; j < c; j++) {
                this.vals[i].push(0);
            }
        }
    }
    
    // Basic Utils
    this.GetRow = function(r) {
        return this.vals[r];
    };
    
    this.GetCol = function(c) {
        var col = [];
        for (var i in this.vals) {
            col.push(this.vals[i][c]);
        }
        return col;
    };
    
    this.At = function(r, c) {
        return this.vals[r][c];
    };
    
    this.Set = function(r, c, v) {
        this.vals[r][c] = v;
    };
    
    this.Print = function(name) {
        println(name + " =\n");
        for (var i in this.vals) {
            print("[");
            print(this.vals[i]);
            print("]\n");
        }
        println("");
    };
};

var Dot = function(a, b) {
    var sum = 0;
    for (var i in a){
        sum += a[i] * b[i];
    }
    return sum;
};

var MultiplyMatrices = function(a, b) {
    var output = new Matrix(a.rows, b.cols);
    
    var bcols = [];
    for (var c = 0; c < b.cols; c++){
        bcols.push(b.GetCol(c));
    }
    
    for (var r = 0; r < a.rows; r++) {
        for (var c = 0; c < b.cols; c++){
            output.Set(r, c, Dot(a.GetRow(r), bcols[c]));
        }
    }
    
    return output;
};

var ConvolveMatrices = function(d, ker) {
    var output = new Matrix(d.rows - ker.rows + 1, d.cols - ker.cols + 1);
    
    for (var r = 0; r < output.rows; r++) {
        for (var c = 0; c < output.cols; c++) {
            for (var i = 0; i < ker.rows; i++) {
                for (var j = 0; j < ker.cols; j++) {
                    output.vals[r][c] += d.At(r+i,c+j) * ker.At(i, j);
                }
            }
        }
    }
    
    return output;
};

var tanh = function(x) {
    var e2x = exp(2*x);
    return (1 - e2x)/(1 + e2x);
};

// Now this is where things get UGLY



var draw = function() {
    
};




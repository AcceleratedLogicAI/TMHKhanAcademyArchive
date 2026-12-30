
random();

// jshint ignore:start

function Node(key) {
    this.key = key;
    this.smaller = {};
    this.bigger = {};
    this.numSmaller = 0;
    this.numBigger = 0;
}
Node.prototype.setIsBiggerThan = function(node) {
    if (this.smaller[node]) return;
    this.numSmaller++;
    this.smaller[node] = node;
    for (let key in this.bigger) {
        this.bigger[key].setIsBiggerThan(node);
    }
    node.setIsSmallerThan(this);
};
Node.prototype.setIsSmallerThan = function(node) {
    if (this.bigger[node]) return;
    this.numBigger++;
    this.bigger[node] = node;
    for (let key in this.smaller) {
        this.smaller[key].setIsSmallerThan(node);
    }
    node.setIsBiggerThan(this);
};
Node.prototype.toString = function() {
    return "{" + this.key.toString() + "}";
};

function string(arr) {
    let result = "[";
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) result += string(arr[i]);
        else result += arr[i].toString();
        if (i < arr.length - 1) result += ",";
    }
    return result + "]";
}

function compareNumbers(a, b) { return a - b; }

function ksort(compare, arr, start, end) {
    const sorted = arr.slice(start, end).sort(function(a, b) { return compare(a.key, b.key); });
    for (let i = 1; i < end - start; i++) {
        sorted[i].setIsBiggerThan(sorted[i - 1]);
    }
    for (let i = start; i < end; i++) {
        arr[i] = sorted[i - start];
    }
    return sorted;
}

function swap(arr, i, j) {
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}

function mergeInsertion(arr, compare, k) {
    if (arr.length < 2) return 0;
    if (arr.length <= k) {
        arr.sort(compare);
        return 1;
    }
    let comparisons = 0;
    const largest = [];
    const nodes = arr.map(function(a) { return new Node(a); });
    for (let i = k - 1; i < arr.length; i += k) {
        comparisons++;
        ksort(compare, nodes, i - k + 1, i + 1);
        largest.push(nodes[i]);
    }
    comparisons += mergeInsertion(largest, function(a, b) { return compare(a.key, b.key); }, k);
    for (let i = 1; i < largest.length; i++) {
        largest[i].setIsBiggerThan(largest[i - 1]);
    }
    
    let sorted = 0;
    let m = 0;
    while (sorted < arr.length) {
        for (let i = nodes.length - 1; i >= 0; i--) {
            const node = nodes[i];
            if (node.numBigger >= arr.length - node.numSmaller - 1) {
                arr[node.numSmaller] = node.key;
                sorted++;
                nodes.splice(i, 1);
            }
        }
        if (nodes.length <= 0) break;
        nodes.sort(function(a, b) { return a.numSmaller - b.numSmaller; });
        for (let i = 0; i < nodes.length; i++) { nodes[i].seen = false; }
        for (let i = 1; i < Math.min(k, nodes.length); i++) {
            if (nodes[i].seen) {
                break;
            }
            nodes[i].seen = true;
            let redundant = false;
            for (let j = 0; j < i; j++) {
                if (nodes[j].smaller[nodes[i]] || nodes[j].bigger[nodes[i]]) {
                    redundant = true;
                    break;
                }
            }
            if (redundant) {
                for (let j = i + 1; j < nodes.length; j++) {
                    swap(nodes, j, j - 1);
                }
                i--;
            }
        }
        ksort(compare, nodes, 0, Math.min(k, nodes.length));
        comparisons++;
        m++;
        // if (m > 5) break;
    }
    return comparisons;
}

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    return arr;
}


function fac(n) {
    for (let i = n - 1; i > 0; i--) {
        n *= i;
    }
    return n;
}
function logFac(n) {
    let result = 0;
    for (let i = 1; i <= n; i++) {
        result += Math.log(i);
    }
    return result;
}

const k = 3;
const N = 300;
const iterations = 1;
// for (let n = 2; n <= 22; n++) {
for (let n = N; n <= N; n++) {
    let M = 0, merges = 0;
    println("info: " + logFac(n) / Math.log(fac(k)));
    println("2: " + logFac(n) / Math.log(2));
    for (let iter = 0; iter < iterations; iter++) {
        const arr = [];
        for (let i = 0; i < n; i++) {
            arr[i] = i;
        }
        shuffle(arr);
        // println(string(arr));
        const m = mergeInsertion(arr, compareNumbers, k);
        // println(string(arr));
        M = Math.max(M, m);
        merges += m;
        for (let i = 1; i < arr.length; i++) {
            if (arr[i] < arr[i - 1]) {
                println("WRONG");
                break;
            }
        }
    }
    
    println(n + ": " + M + ", " + merges / iterations);
}


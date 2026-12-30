Array.make = function(){
    var args = arguments;
    var rtn = [];
    for (var i = 0; i < args.length; i++){
        var n = 1;
        if (typeof args[i] === "number"){
            n = args[i++];
        }
        rtn = rtn.concat(Array(n).fill(args[i]));
    }
    return rtn;
};

var tileTypes = [
    "water","swampland","field","dirtland",
    "stoneland","desert","forest","house"
];

var tileDict = {};

var setPossibleNeighbor = function(a, b, number){
    if (!tileDict[a]) { tileDict[a] = []; }
    if (!tileDict[b]) { tileDict[b] = []; }
    tileDict[a] = tileDict[a].concat(Array.make(number, b));
    tileDict[b] = tileDict[b].concat(Array.make(number, a));
};

setPossibleNeighbor("water", "water", 6);
setPossibleNeighbor("water", "swampland", 6);
setPossibleNeighbor("swampland", "water", 8);
setPossibleNeighbor("swampland", "swampland", 10);
setPossibleNeighbor("swampland", "field", 4);
setPossibleNeighbor("swampland", "forest", 4);
setPossibleNeighbor("field", "field", 14);
setPossibleNeighbor("field", "forest", 6);
setPossibleNeighbor("field", "dirtland", 6);
setPossibleNeighbor("field", "swampland", 3);
setPossibleNeighbor("dirtland", "dirtland", 12);
setPossibleNeighbor("dirtland", "field", 8);
setPossibleNeighbor("dirtland", "stoneland", 5);
setPossibleNeighbor("dirtland", "forest", 5);
setPossibleNeighbor("dirtland", "desert", 2);
setPossibleNeighbor("forest", "forest", 14);
setPossibleNeighbor("forest", "field", 8);
setPossibleNeighbor("forest", "dirtland", 6);
setPossibleNeighbor("forest", "swampland", 3);
setPossibleNeighbor("forest", "house", 2);
setPossibleNeighbor("stoneland", "stoneland", 10);
setPossibleNeighbor("stoneland", "dirtland", 6);
setPossibleNeighbor("stoneland", "field", 2);
setPossibleNeighbor("stoneland", "desert", 2);
setPossibleNeighbor("desert", "desert", 14);
setPossibleNeighbor("desert", "dirtland", 5);
setPossibleNeighbor("desert", "field", 2);
setPossibleNeighbor("desert", "stoneland", 3);
setPossibleNeighbor("house", "field", 10);
setPossibleNeighbor("house", "dirtland", 10);
setPossibleNeighbor("house", "forest", 6);
setPossibleNeighbor("house", "house", 2);

// build allowed adjacency (unique set)
var allowed = {};
for (var t in tileDict){
    allowed[t] = [];
    var arr = tileDict[t];
    for (var i = 0; i < arr.length; i++){
        if (allowed[t].indexOf(arr[i]) === -1){
            allowed[t].push(arr[i]);
        }
    }
}

var worldSize = 50;
var tileSize = width / worldSize;
var grid = [];

var makeCell = function(){
    return {
        collapsed: false,
        options: tileTypes.slice()
    };
};

for (var y = 0; y < worldSize; y++){
    grid[y] = [];
    for (var x = 0; x < worldSize; x++){
        grid[y][x] = makeCell();
    }
}

var getCell = function(x,y){
    if (x < 0 || y < 0 || x >= worldSize || y >= worldSize) { return null; }
    return grid[y][x];
};

var intersectsAllowed = function(options, neighborOptions){
    var result = [];
    for (var i = 0; i < options.length; i++){
        var a = options[i];
        var ok = false;

        for (var j = 0; j < neighborOptions.length; j++){
            var b = neighborOptions[j];
            if (allowed[a].indexOf(b) !== -1){
                ok = true;
                break;
            }
        }

        if (ok) { result.push(a); }
    }
    return result;
};

var entropySort = function(){
    var lowest = 9999;
    var candidates = [];

    for (var y = 0; y < worldSize; y++){
        for (var x = 0; x < worldSize; x++){
            var c = grid[y][x];
            if (!c.collapsed){
                var e = c.options.length;
                if (e < lowest){
                    lowest = e;
                    candidates = [[x,y]];
                } else if (e === lowest){
                    candidates.push([x,y]);
                }
            }
        }
    }

    if (candidates.length === 0) { return null; }
    return candidates[floor(random(candidates.length))];
};


var getItem = function(arr) {
    return arr[floor(random(arr.length))];
};

var collapse = function(x,y){
    var cell = grid[y][x];
    cell.collapsed = true;
    cell.options = [getItem(cell.options)];
};

var propagate = function(){
    var changed = true;

    while (changed){
        changed = false;

        for (var y = 0; y < worldSize; y++){
            for (var x = 0; x < worldSize; x++){

                var cell = grid[y][x];
                if (cell.collapsed) { continue; }

                var n = [
                    getCell(x-1,y),
                    getCell(x+1,y),
                    getCell(x,y-1),
                    getCell(x,y+1)
                ];

                var possible = tileTypes.slice();

                for (var i = 0; i < n.length; i++){
                    if (!n[i]) { continue; }
                    if (n[i].options.length === 0) { continue; }

                    possible = intersectsAllowed(possible, n[i].options);
                }

                if (possible.length !== cell.options.length){
                    cell.options = possible;
                    changed = true;
                }
            }
        }
    }
};

var step = function(){
    var next = entropySort();
    if (!next) { return; }

    collapse(next[0], next[1]);
    propagate();
};

var colors = {
    water: [130,213,255],
    swampland: [147,153,107],
    field: [103,176,39],
    dirtland: [138,78,10],
    stoneland: [117,117,117],
    desert: [255,227,150],
    forest: [0,92,11],
    house: [255,255,255]
};

draw = function(){
    // keep collapsing until done
    for (var i = 0; i < 5; i++){
        step();
    }

    background(255);
    noStroke();
    for (var y = 0; y < worldSize; y++){
        for (var x = 0; x < worldSize; x++){
            var c = grid[y][x];
            var type = c.options[0];
            var col = c.collapsed ? colors[c.options[0]] : [255,255,255];
            fill(col[0], col[1], col[2]);
            rect(x*tileSize, y*tileSize, tileSize+1, tileSize+1);
        }
    }
};
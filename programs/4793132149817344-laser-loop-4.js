var STATS = [
    // short
    {
        bestTime: null,
        completeCount: 0,
    },
    // medium
    {
        bestTime: null,
        completeCount: 0,
    },
    // long
    {
        bestTime: null,
        completeCount: 0,
    },
];
var COLORS = {
    BG: [54, 0, 37],
    GRID: [250, 118, 186],
    LASER: [20, 237, 96],
    REFLECTOR: [205, 55, 133],
    YELLOW: [255, 255, 0],
};
var SPHERE_SCALE = 280;
var DRAG_SPEED = 0.4;
var REPEL = 25;
var ELASTICITY = 0.15;
var CHECK_COLOR_SPEED = 0.06;
var CLICK_EFFECT_SPEED = 0.06;
var PARTICLE_SPEED = 1.2;
var LASER_SPEED = 0.2;
var MAX_STEPS = 5;
var NEXT_REFLECTOR_RANGE = 8; // max range
var SKIP_CHANCE_FACTOR = 0.15;
var UNIQUE_PERCENTAGES = [0.62, 0.79];
var SPHERE_TRANSITION_SPEED = 0.05;
var BUTTON_TRANSITION_SPEED = 0.3;

var generator;
function initiateStarterLaserPath(){}
function resetChecksIsHit(){}
function getLaserPathIndexOf(){}
function makeNewLaserPath(){}
function nextModalPage(){}
function renderUI(){}
function renderWinAnimation(){}
function getAdjacentSF(){}
function openModal(){}


var scene = "TITLE";
var sphereInfo = {
    rVel: [0, 0],
    pos: [-1000, 1000],
    scale: 1,
    light: 0,
};
var generateCountdown = 0;
var sounds = {};
function _playSound(sound, rate){
  sound.audio.currentTime = 0;
  sound.audio.playbackRate = 1 + rate;
  playSound(sound);
}


// GAMEPLAY DATA
// smallFace {vertices[3], adjacents[3], isVisible}
var mainFaces = [];
var allSmallFaces = [];
var uniqueEdges = []; // {v0, v1, smallFaces[2]}
var uniqueVertices = [];
var reflectors = []; // smallFace[]
var walls = []; // smallFace[]
// ap = animation progress (set 0 on laser hit)
var checks = []; // {sf, isHit, ap}[]
var maxReflectorsAllowed = 0;
var laserParticles = []; // {rPos, vPos, s}[]
var laserPaths = [];
var laserSourceSF = null;
var isLooped = false;
var laserAP = 0;
var solutionReflectors = [];
var hasCompleted = false;
var winAP = 0;
var startTime;
var timeElapsed;
var isBestTime = false;
var difficultyLevel = 0;
var hasSkipped = false;
var traveler = {
    ap: 0,
    laserPathIndex: 0,
};
var yUI = 0;
var reflectorsCountAP = 0;
// INPUTS
var hoveredSF = null;
var touchCountdown = 0;
var isDragging = false;
var touchPos = [0, 0];
var clickEffect = {
    sf: null,
    ap: 1,
};
var targetingEffect = {
    sf: null,
    renderVertices: [
        [0, 0],
        [0, 0],
        [0, 0],
    ],
};

function startGame(d) {
    difficultyLevel = d;
    generator.generate();
    generateCountdown = 100;
}
var GameButton = function (x, y, w, h, ts, t, clicked) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.ts = ts;
    this.t = t;
    this.clicked = function () {
        _playSound(sounds.click, 4);
        clicked();
    };
    this.isHovered = false;
    this.ap = 0; // hovered is towards 1
};
GameButton.prototype.render = function () {
    // check hover
    if (mouseX > this.x - this.w / 2 &&
        mouseX < this.x + this.w / 2 &&
        mouseY > this.y - this.h / 2 &&
        mouseY < this.y + this.h / 2) {
        this.isHovered = true;
        cursor(HAND);
    }
    else {
        this.isHovered = false;
    }
    // update .ap
    if (this.isHovered)
        {this.ap += (1 - this.ap) * BUTTON_TRANSITION_SPEED;}
    else
        {this.ap += (0 - this.ap) * BUTTON_TRANSITION_SPEED;}
    this.ap = constrain(this.ap, 0, 1);
    // render
    noStroke();
    fill.apply(void 0, COLORS.GRID);
    rect(this.x, this.y, this.w, this.h);
    fill.apply(void 0, COLORS.LASER);
    rect(this.x, this.y, this.w * this.ap, this.h);
    textSize(this.ts);
    fill.apply(void 0, COLORS.BG);
    text(this.t, this.x, this.y);
};


var easyBtn = new GameButton(120, 150, 200, 60, 38, "Short", function () {
    startGame(0);
});
var mediumBtn = new GameButton(120, 250, 200, 60, 38, "Medium", function () {
    startGame(1);
});
var hardBtn = new GameButton(120, 350, 200, 60, 38, "Long", function () {
    startGame(2);
});


var skipBtn = new GameButton(60, 560, 100, 40, 28, "Skip", function () {
    if (!hasCompleted)
        {openModal("SKIP");}
    else {
        scene = "SELECT";
        easyBtn.ap = 0;
        mediumBtn.ap = 0;
        hardBtn.ap = 0;
    }
});
var helpBtn = new GameButton(540, 560, 100, 40, 28, "Help", function () {
    openModal("HELP");
});
var resetBtn = new GameButton(60, 40, 100, 40, 28, "Reset", function () {
    reflectorsCountAP = 1;
    reflectors.length = 0;
    laserPaths.length = 1;
    resetChecksIsHit();
});

var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    var ar;
    if (pack || arguments.length === 2) {
        for (var i = 0, l = from.length, ar; i < l; i++) {
            if (ar || !(i in from)) {
                if (!ar) {ar = Array.prototype.slice.call(from, 0, i);}
                ar[i] = from[i];
            }
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};


// HELPERS
function sign(p1, p2, p3) {
    return (p1[0] - p3[0]) * (p2[1] - p3[1]) - (p2[0] - p3[0]) * (p1[1] - p3[1]);
}
function pointInTriangle(pt, v1, v2, v3) {
    var d1 = sign(pt, v1, v2);
    var d2 = sign(pt, v2, v3);
    var d3 = sign(pt, v3, v1);
    var has_neg = d1 < 0 || d2 < 0 || d3 < 0;
    var has_pos = d1 > 0 || d2 > 0 || d3 > 0;
    return !(has_neg && has_pos);
}
function getTriangleCenter(vertices) {
    return [
        (vertices[0][0] + vertices[1][0] + vertices[2][0]) / 3,
        (vertices[0][1] + vertices[1][1] + vertices[2][1]) / 3,
    ];
}
function randomInt(end) {
    return Math.floor(Math.random() * end);
}
function getRandomItem(arr) {
    return arr[randomInt(arr.length)];
}
function popRandomItem(arr) {
    return arr.splice(randomInt(arr.length), 1)[0];
}
function nti(newIndex) {
    // only fixes one cycle
    if (newIndex >= 3)
        {return newIndex - 3;}
    if (newIndex <= -1)
        {return newIndex + 3;}
    return newIndex;
}
function easeOutQuint(x) {
    return 1 - Math.pow(1 - x, 5);
}


function crossProduct(v1, v2) {
    return [
        v1[1] * v2[2] - v1[2] * v2[1],
        v1[2] * v2[0] - v1[0] * v2[2],
        v1[0] * v2[1] - v1[1] * v2[0],
    ];
}
function dotProduct(v1, v2) {
    return v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2];
}
function subtract(v1, v2) {
    return [v1[0] - v2[0], v1[1] - v2[1], v1[2] - v2[2]];
}
// function to determine if the triangle is facing the canvas
function isFacingCanvas(vertices) {
    var v0 = vertices[0], v1 = vertices[1], v2 = vertices[2];
    var edge1 = subtract(v1, v0);
    var edge2 = subtract(v2, v0);
    return dotProduct(crossProduct(edge1, edge2), [0, 0, 1]) > 0;
}
function applyRotation(angleY, angleX) {
    var sinY = sin(angleY);
    var cosY = cos(angleY);
    var sinX = sin(angleX);
    var cosX = cos(angleX);
    // apply rotation to all unique vertices
    for (var i = 0; i < uniqueVertices.length; i++) {
        var uv = uniqueVertices[i];
        var c = uv.slice(0); // copy
        var z = c[2] * cosY - c[0] * sinY;
        uv[0] = c[0] * cosY + c[2] * sinY;
        uv[1] = c[1] * cosX - z * sinX;
        uv[2] = z * cosX + c[1] * sinX;
    }
    // set .isVisible
    for (var sfi = 0; sfi < allSmallFaces.length; sfi++) {
        allSmallFaces[sfi].isVisible = isFacingCanvas(allSmallFaces[sfi].vertices);
    }
}
function checksIncludes(sf) {
    return checks.some(function (check) { return check.sf === sf; });
}
function triangleClicked(sf) {
    if (walls.includes(sf))
        {return;} // clicked wall?
    if (checksIncludes(sf))
        {return;} // clicked check?
    // set up click effect
    clickEffect.sf = sf;
    clickEffect.ap = 0;
    // clicked source?
    if (laserSourceSF === sf) {
        _playSound(sounds.splat, 5);
        var firstPath = laserPaths[0];
        // going clockwise? go counterclockwise (same adjacent, different dir)
        if (nti(firstPath.e1i + 1) === firstPath.e2i) {
            firstPath.e2i = nti(firstPath.e2i + 1);
        }
        // go to next adjacent
        else {
            firstPath.e1i = nti(firstPath.e1i + 1);
            firstPath.e2i = nti(firstPath.e1i + 1);
        }
        laserPaths.length = 1; // reset laser
        resetChecksIsHit();
        return;
    }
    reflectorsCountAP = 1;
    _playSound(sounds.splat, 3.5);
    // clicked reflector? remove reflector
    var reflectorIndex = reflectors.indexOf(sf);
    if (reflectorIndex !== -1) {
        reflectors.splice(reflectorIndex, 1); // remove reflector
        // for each adjacent sf of this sf
        for (var i = 0; i < sf.adjacents.length; i++) {
            var asf = sf.adjacents[i];
            // check all laser paths on this asf
            for (var li = 0; li < laserPaths.length; li++) {
                // skip if not on this asf
                if (laserPaths[li].sf !== asf)
                    {continue;}
                // was this laser going towards the removed reflector?
                if (laserPaths[li].e2i === asf.adjacents.indexOf(sf)) {
                    laserPaths.length = li + 1;
                    resetChecksIsHit();
                }
            }
        }
        return;
    }
    // clicked empty? place reflector if still have more
    if (maxReflectorsAllowed > reflectors.length) {
        reflectors.push(sf);
        var laserPathIndex = getLaserPathIndexOf(sf);
        if (laserPathIndex !== -1) {
            laserPaths.length = laserPathIndex; // cut laser paths
            resetChecksIsHit();
        }
    }
}
function updateTargetSF() {
    // target changed?
    if (targetingEffect.sf !== hoveredSF)
        {targetingEffect.sf = hoveredSF;}
    var targetVertices = [];
    // follow cursor:
    // if mouse is down
    // OR if no targeted SF
    // OR if hovered on a wall
    // OR if hovered on a check
    if (mouseIsPressed ||
        targetingEffect.sf === null ||
        walls.includes(targetingEffect.sf) ||
        checksIncludes(targetingEffect.sf)) {
        var pos = [mouseX - width / 2, mouseY - height / 2];
        targetVertices = [pos, pos, pos];
    }
    // follow targeted SF vertices
    else {
        cursor(HAND);
        var sfv = targetingEffect.sf.vertices;
        for (var i = 0; i < sfv.length; i++) {
            var newPos = [sfv[i][0], sfv[i][1]];
            targetVertices[i] = newPos;
            // Repel from mouse position
            var dx = mouseX - width / 2 - newPos[0];
            var dy = mouseY - height / 2 - newPos[1];
            var distance = Math.sqrt(dx * dx + dy * dy);
            newPos[0] += (dx / distance) * REPEL;
            newPos[1] += (dy / distance) * REPEL;
        }
    }
    // update renderVertices
    for (var i = 0; i < targetingEffect.renderVertices.length; i++) {
        var rv = targetingEffect.renderVertices[i];
        var tv = targetVertices[i];
        rv[0] += (tv[0] - rv[0]) * ELASTICITY * (0.6 + 0.15 * (i + 1));
        rv[1] += (tv[1] - rv[1]) * ELASTICITY * (0.6 + 0.15 * (i + 1));
    }
}
function checkWin() {
    if (!hasCompleted && generator.isDoneGenerating) {
        hasCompleted = true;
        for (var i = 0; i < checks.length; i++) {
            if (!checks[i].isHit) {
                hasCompleted = false;
                break;
            }
        }
        // win!
        if (hasCompleted) {
            skipBtn.t = "Exit";
            // set best time
            var prevBestTime = STATS[difficultyLevel].bestTime;
            isBestTime = prevBestTime === null || prevBestTime > timeElapsed;
            if (isBestTime) {
                STATS[difficultyLevel].bestTime = timeElapsed;
            }
            STATS[difficultyLevel].completeCount++; // complete count up
        }
    }
}
generator = {
    DIFFICULTY_OPTIONS: [
        // easy
        {
            REFLECTORS_AMOUNT: 4,
            WALL_GROUPS_AMOUNT: 3,
            LASER_LENGTH: [20, 30],
        },
        // medium
        {
            REFLECTORS_AMOUNT: 5,
            WALL_GROUPS_AMOUNT: 4,
            LASER_LENGTH: [35, 45],
        },
        // hard
        {
            REFLECTORS_AMOUNT: 6,
            WALL_GROUPS_AMOUNT: 5,
            LASER_LENGTH: [50, 60],
        },
    ],
    diffOps: null,
    resetGame: function () {
        this.isDoneGenerating = false;
        clickEffect.sf = null;
        isLooped = false;
        laserPaths.length = 0;
        walls.length = 0;
        checks.length = 0;
    },
    generate: function () {
        
        scene = "GENERATING";
        this.diffOps = this.DIFFICULTY_OPTIONS[difficultyLevel];
        this.resetGame();
        this.generateWalls();
        this.spawnLaserSource();
        this.startGenerateLaser();
        
    },
    // returns a list of given SFs plus other SFs close to them
    getCloseBySFs: function (givenSFs) {
        var returnSFs = givenSFs.slice(0);
        for (var gsfi = 0; gsfi < givenSFs.length; gsfi++) {
            // 1st adjacents
            for (var ai1 = 0; ai1 < givenSFs[gsfi].adjacents.length; ai1++) {
                var a1 = givenSFs[gsfi].adjacents[ai1];
                if (!returnSFs.includes(a1))
                    {returnSFs.push(a1);} // add 1st adjacent
                // 2nd adjacents
                for (var ai2 = 0; ai2 < a1.adjacents.length; ai2++) {
                    var a2 = a1.adjacents[ai2];
                    if (!returnSFs.includes(a2))
                        {returnSFs.push(a2);} // add 2nd adjacent
                    
                    // 3rd adjacents
                    for (var ai3 = 0; ai3 < a2.adjacents.length; ai3++) {
                        var a3 = a2.adjacents[ai3];
                        if (!returnSFs.includes(a3))
                            {returnSFs.push(a3);} // add 3rd adjacent
                    }
                }
            }
        }
        return returnSFs;
    },
    generateWalls: function () {
        var availableSFs = allSmallFaces.slice(0);
        wallGroupsLoop: for (var wi = 0; wi < this.diffOps.WALL_GROUPS_AMOUNT; wi++) {
            // pick random starting sf as first wall
            var newWalls = [popRandomItem(availableSFs)];
            // each group is 4 walls
            while (newWalls.length < 4) {
                // make a list of sfs adjacent to all added walls
                var potentialNextWalls = [];
                newWallsLoop: for (var nwi = 0; nwi < newWalls.length; nwi++) {
                    newWallsAdjacentsLoop: for (var nwai = 0; nwai < newWalls[nwi].adjacents.length; nwai++) {
                        var nwaSF = newWalls[nwi].adjacents[nwai];
                        // skip if already in potentialNextWalls or newWalls
                        if (potentialNextWalls.includes(nwaSF) || newWalls.includes(nwaSF))
                            {continue;}
                        if (availableSFs.indexOf(nwaSF) !== -1) {
                            potentialNextWalls.push(nwaSF);
                        }
                    }
                }
                // if can't get enough walls then skip
                if (potentialNextWalls.length === 0)
                    {continue wallGroupsLoop;}
                // pick one as a new wall
                newWalls.push(popRandomItem(potentialNextWalls));
            }
            
            walls.push.apply(walls, newWalls);
            // remove new walls and close by sfs from availableSFs
            
            var sfsToRemove = this.getCloseBySFs(newWalls);
            for (var ri = 0; ri < sfsToRemove.length; ri++) {
                var removeIndex = availableSFs.indexOf(sfsToRemove[ri]);
                
                if (removeIndex !== -1) {
                    availableSFs.splice(removeIndex, 1);
                }
            }
        }
    },
    
    spawnLaserSource: function () {
        laserSourceSF = null;
        spawnSourceLoop: while (laserSourceSF === null) {
            var randomSF = getRandomItem(allSmallFaces);
            // check if is a wall
            if (walls.includes(randomSF))
                {continue;}
            // check if is next to a wall
            for (var ai = 0; ai < randomSF.adjacents.length; ai++) {
                var asf = randomSF.adjacents[ai];
                if (walls.includes(asf))
                    {continue spawnSourceLoop;}
                for (var ai2 = 0; ai2 < asf.adjacents.length; ai2++) {
                    if (walls.includes(asf.adjacents[ai2]))
                        {continue spawnSourceLoop;}
                }
            }
            laserSourceSF = randomSF;
        }
    },
    /*
      generatedHistory: {
        pathsAhead
        reachedReflector (also wall)
        reachedSource
        laserSegmentLength (set after placing, used to cut visitedSFs when undo)
        nextOnePopped
        doesPlacing
      }[]
      pathsAhead: {
        sf
        e1i
        e2i
        canPlaceHere (false if sf is already visited, become false on undo)
      }[]
    */
    generatedHistory: [],
    visitedSFs: [],
    isGeneratingLaser: false,
    laserInfo: { e1i: 0, e2i: 0 },
    startGenerateLaser: function () {
        
        reflectors.length = 0;
        this.isGeneratingLaser = true;
        this.generatedHistory.length = 0;
        this.visitedSFs.length = 0;
        var e1i = randomInt(3);
        var goingClockwise = Math.random() > 0.5;
        var e2i = nti(goingClockwise ? e1i + 1 : e1i - 1);
        this.addNewHistory({
            sf: laserSourceSF,
            e1i: e1i,
            e2i: e2i,
            canPlaceHere: false,
            goingClockwise: goingClockwise,
        });
        this.laserInfo = { e1i: e1i, e2i: e2i };
    },
    // results in placing a reflector
    stepGenerateLaser: function () {
        var gHistory = this.generatedHistory[this.generatedHistory.length - 1];
        var pathsAhead = gHistory.pathsAhead;
        var placeablePathIndices = [];
        // if still allow to place more reflectors
        if (reflectors.length < this.diffOps.REFLECTORS_AMOUNT) {
            // skip first 2 as they for sure can't be placed
            for (var i = 2; i < pathsAhead.length; i++) {
                if (pathsAhead[i].canPlaceHere) {
                    // add multiple copies by how far
                    for (var j = 0; j < i; j++) {
                        placeablePathIndices.push(i);
                    }
                }
            }
        }
        // can't place more? if skipping is not possible OR already too long
        else if (!gHistory.reachedReflector ||
            this.diffOps.LASER_LENGTH[1] < this.visitedSFs.length) {
            gHistory.nextOnePopped = true;
        }
        // if long enough & reachedSource & exact reflectors count then finish laser generation
        if (gHistory.reachedSource &&
            this.diffOps.LASER_LENGTH[0] <= this.visitedSFs.length &&
            this.diffOps.LASER_LENGTH[1] >= this.visitedSFs.length &&
            reflectors.length === this.diffOps.REFLECTORS_AMOUNT) {
            // regenerate if not within unique perentage
            var uniqueSFs = [];
            for (var i = 0; i < this.visitedSFs.length; i++) {
                var sf = this.visitedSFs[i];
                if (!uniqueSFs.includes(sf))
                    {uniqueSFs.push(sf);}
            }
            var uniquePercentage = uniqueSFs.length / this.visitedSFs.length;
            if (uniquePercentage < UNIQUE_PERCENTAGES[0] ||
                uniquePercentage > UNIQUE_PERCENTAGES[1]) {
                this.startGenerateLaser();
                return;
            }
            // FINALIZE LASER GENERATION
            // add the remaining to visited sfs (NOTE: the laser length could be longer than max)
            for (var i = 0; i < pathsAhead.length; i++) {
                this.visitedSFs.push(pathsAhead[i].sf);
            }
            this.isGeneratingLaser = false;
            this.generateChecks();
            return;
        }
        // if no spot to place & cannot skip placing
        if (placeablePathIndices.length === 0 &&
            !(gHistory.reachedReflector && !gHistory.nextOnePopped)) {
            // if no previous history then restart laser generation
            if (this.generatedHistory.length - 2 < 0) {
                this.startGenerateLaser();
                return;
            }
            var prevHistory = this.generatedHistory[this.generatedHistory.length - 2];
            this.generatedHistory.pop(); // undo history
            // set previous history to know that this one popped
            prevHistory.nextOnePopped = true;
            if (prevHistory.doesPlacing)
                {reflectors.pop();} // remove last reflector
            // cut the previously visited sfs
            var laserSegmentLength = prevHistory.laserSegmentLength;
            this.visitedSFs.length = this.visitedSFs.length - laserSegmentLength;
            return;
        }
        // from now it's safe to pick a slot
        var doesPlacing = true;
        var visitedAmount = pathsAhead.length; // by default add all
        var reflectedPath = pathsAhead[pathsAhead.length - 1]; // by default last one
        // if reachedReflector (& next one not popped) then chance* to skip placing
        if (gHistory.reachedReflector && !gHistory.nextOnePopped) {
            doesPlacing = Math.random() < SKIP_CHANCE_FACTOR * placeablePathIndices.length;
        }
        if (doesPlacing) {
            gHistory.doesPlacing = doesPlacing;
            var pickedIndex = getRandomItem(placeablePathIndices);
            var pickedPA = pathsAhead[pickedIndex];
            reflectors.push(pickedPA.sf); // add reflector
            pickedPA.canPlaceHere = false; // mark this to ignore later when undoing
            visitedAmount = pickedIndex;
            reflectedPath = pathsAhead[pickedIndex - 1];
        }
        // add to visitedSFs
        for (var i = 0; i < visitedAmount; i++) {
            this.visitedSFs.push(pathsAhead[i].sf);
        }
        gHistory.laserSegmentLength = visitedAmount; // set segment length
        // add new one to history for the new direction
        var e1i = reflectedPath.e2i;
        this.addNewHistory({
            sf: reflectedPath.sf,
            e1i: e1i,
            e2i: reflectedPath.goingClockwise ? nti(e1i + 1) : nti(e1i - 1),
            canPlaceHere: false,
            goingClockwise: reflectedPath.goingClockwise,
        });
    },
    addNewHistory: function (startingPath) {
        var pathsAhead = [startingPath];
        var reachedSource = false;
        var reachedReflector = false;
        // keep going until reaching reflector/wall/source
        for (var i = 0; i < NEXT_REFLECTOR_RANGE; i++) {
            var currentPath = pathsAhead[pathsAhead.length - 1];
            var nextSF = currentPath.sf.adjacents[currentPath.e2i];
            // reach source?
            if (nextSF === laserSourceSF) {
                reachedSource = true;
                break;
            }
            // reach reflector/wall?
            if (walls.includes(nextSF) || reflectors.includes(nextSF)) {
                reachedReflector = true;
                break;
            }
            var goingClockwise = (currentPath.e1i === 0 && currentPath.e2i === 1) ||
                (currentPath.e1i === 1 && currentPath.e2i === 2) ||
                (currentPath.e1i === 2 && currentPath.e2i === 0);
            // nextSF is ahead of current SF? add to pathsAhead
            var e1i = nextSF.adjacents.indexOf(currentPath.sf);
            pathsAhead.push({
                sf: nextSF,
                e1i: e1i,
                e2i: goingClockwise ? nti(e1i - 1) : nti(e1i + 1),
                // not too early & not visited = true
                canPlaceHere: i > 1 && !this.visitedSFs.includes(nextSF),
                goingClockwise: !goingClockwise,
            });
        }
        // add to generatedHistory
        this.generatedHistory.push({
            pathsAhead: pathsAhead,
            reachedReflector: reachedReflector,
            reachedSource: reachedSource,
            laserSegmentLength: null,
            nextOnePopped: false,
            doesPlacing: false,
        });
    },
    generateChecks: function () {
        var lastCheckIndex = 0;
        // filling in the checks until the end
        while (lastCheckIndex + MAX_STEPS < this.visitedSFs.length) {
            var nextCheckIndex = lastCheckIndex + MAX_STEPS;
            // if is first one then randomly be 0-2 shorter
            // goal: make the starting more varied
            if (lastCheckIndex === 0) {
                nextCheckIndex -= randomInt(3);
            }
            var countBacks = 0; // goal: prevents too short jump
            lookForEmptySF: while (true) {
                for (var ci = 0; ci < checks.length; ci++) {
                    // if there is a check on this sf already or laser already got here
                    var alreadyHasCheck = checks[ci].sf === this.visitedSFs[nextCheckIndex];
                    var laserAlreadyVisited = this.visitedSFs
                        .slice(0, nextCheckIndex)
                        .includes(this.visitedSFs[nextCheckIndex]);
                    if (alreadyHasCheck || laserAlreadyVisited) {
                        nextCheckIndex--;
                        countBacks++;
                        // if counted back too much then restart all
                        if (countBacks > 2) {
                            this.generate(this.DIFFICULTY_OPTIONS.indexOf(this.diffOps));
                            return;
                        }
                        continue lookForEmptySF;
                    }
                }
                break; // no check here
            }
            lastCheckIndex = nextCheckIndex;
            checks.push({
                sf: this.visitedSFs[nextCheckIndex],
                isHit: false,
                ap: 0,
            });
        }
        this.finalizeGeneration();
    },
    finalizeGeneration: function () {
        // check for solvability
        laserPaths.length = [0];
        laserPaths.push({
            stepsLeft: MAX_STEPS,
            sf: laserSourceSF,
            e1i: this.laserInfo.e1i,
            e2i: this.laserInfo.e2i,
        });
        var isSolvable = false;
        for (var i = 0; i < 100; i++) {
            makeNewLaserPath();
            if (isLooped) {
                // check if all checks are hit
                var allChecksHit = true;
                for (var ci = 0; ci < checks.length; ci++) {
                    if (!checks[ci].isHit) {
                        allChecksHit = false;
                        break;
                    }
                }
                isSolvable = allChecksHit;
                break;
            }
        }
        if (!isSolvable) {
            this.generate(this.DIFFICULTY_OPTIONS.indexOf(this.diffOps));
            return;
        }
        // is solvable: set up gameplay
        initiateStarterLaserPath();
        resetChecksIsHit();
        laserAP = 0;
        laserParticles.length = 0;
        hasCompleted = false;
        skipBtn.t = "Skip";
        hasSkipped = false;
        winAP = 0;
        yUI = 1000;
        isBestTime = false;
        solutionReflectors = reflectors.slice(0);
        maxReflectorsAllowed = reflectors.length;
        reflectors.length = 0;
        this.isDoneGenerating = true;
    },
};
// LaserPath {stepsLeft, sf, e1i, e2i}
// e1i: edge 1 index
function initiateStarterLaserPath() {
    var e1i = randomInt(3);
    laserPaths = [
        {
            stepsLeft: MAX_STEPS,
            sf: laserSourceSF,
            e1i: e1i,
            e2i: nti(Math.random() > 0.5 ? e1i + 1 : e1i - 1),
        },
    ];
}
function resetChecksIsHit() {
    for (var ci = 0; ci < checks.length; ci++) {
        checks[ci].isHit = getLaserPathIndexOf(checks[ci].sf) !== -1;
    }
    // reset other stuffs too
    isLooped = false;
    laserAP = 1;
}
// return -1 if not found
function getLaserPathIndexOf(sf) {
    for (var i = 0; i < laserPaths.length; i++) {
        if (laserPaths[i].sf === sf)
            {return i;}
    }
    return -1;
}
function makeNewLaserPath() {
    // always has at least 1 path
    var currentPath = laserPaths[laserPaths.length - 1];
    var nextSF = currentPath.sf.adjacents[currentPath.e2i];
    // out of steps AND not reaching source?
    if (currentPath.stepsLeft <= 0 && nextSF !== laserSourceSF) {
        return;
    }
    // currently e2i === e1i + 1?
    var goingClockwise = (currentPath.e1i === 0 && currentPath.e2i === 1) ||
        (currentPath.e1i === 1 && currentPath.e2i === 2) ||
        (currentPath.e1i === 2 && currentPath.e2i === 0);
    // hitting a reflector or wall?
    if (reflectors.includes(nextSF) || walls.includes(nextSF)) {
        // does nothing if only one laser path
        if (laserPaths.length === 1) {
            isLooped = true;
            return;
        }
        var e1i = currentPath.e2i;
        laserPaths.push({
            stepsLeft: currentPath.stepsLeft - 1,
            sf: currentPath.sf,
            e1i: e1i,
            e2i: goingClockwise ? nti(e1i + 1) : nti(e1i - 1),
        });
    }
    // go straight?
    else {
        // reaching source?
        if (nextSF === laserSourceSF) {
            isLooped = true;
            checkWin();
            return;
        }
        var reachingCheck = false;
        for (var ci = 0; ci < checks.length; ci++) {
            // reached a check that is not hit yet?
            if (checks[ci].sf === nextSF && !checks[ci].isHit) {
                checks[ci].isHit = true;
                reachingCheck = true;
                if (generator.isDoneGenerating)
                    {_playSound(sounds.bubble, 8);}
                break;
            }
        }
        var e1i = nextSF.adjacents.indexOf(currentPath.sf);
        laserPaths.push({
            // restore steps?
            stepsLeft: reachingCheck ? MAX_STEPS : currentPath.stepsLeft - 1,
            sf: nextSF,
            e1i: e1i,
            e2i: goingClockwise ? nti(e1i - 1) : nti(e1i + 1),
        });
    }
    laserAP = 0;
}
function resetTraveler() {
    if (laserPaths.length < traveler.laserPathIndex) {
        traveler.laserPathIndex = 1;
        traveler.ap = 0;
    }
}
function renderLaser() {
    // update laser
    laserAP = min(laserAP + LASER_SPEED, 1);
    if (laserAP === 1)
        {makeNewLaserPath();}
    // Draw laser
    strokeWeight(10);
    stroke.apply(void 0, COLORS.LASER);
    for (var i = 0; i < laserPaths.length; i++) {
        var lp = laserPaths[i];
        if (!lp.sf.isVisible)
            {continue;}
        var midV1 = [
            (lp.sf.vertices[lp.e1i][0] + lp.sf.vertices[nti(lp.e1i + 1)][0]) / 2,
            (lp.sf.vertices[lp.e1i][1] + lp.sf.vertices[nti(lp.e1i + 1)][1]) / 2,
        ];
        var midV2 = [
            (lp.sf.vertices[lp.e2i][0] + lp.sf.vertices[nti(lp.e2i + 1)][0]) / 2,
            (lp.sf.vertices[lp.e2i][1] + lp.sf.vertices[nti(lp.e2i + 1)][1]) / 2,
        ];
        // first path? starts from inside the triangle
        if (i === 0) {
            midV1 = [(midV1[0] + midV2[0]) / 2, (midV1[1] + midV2[1]) / 2];
        }
        if (i < laserPaths.length - 1) {
            line(midV1[0], midV1[1], midV2[0], midV2[1]);
        }
        // last path is animated & add particles
        else {
            var laserTipPos = [
                midV1[0] + (midV2[0] - midV1[0]) * laserAP,
                midV1[1] + (midV2[1] - midV1[1]) * laserAP,
            ];
            line(midV1[0], midV1[1], laserTipPos[0], laserTipPos[1]);
            // add particles
            var v0 = lp.sf.vertices[lp.e2i];
            var v1 = lp.sf.vertices[nti(lp.e2i + 1)];
            var randomDeg = random(0, 360);
            laserParticles.push({
                rPos: laserTipPos,
                vPos: [
                    cos(randomDeg) * PARTICLE_SPEED,
                    sin(randomDeg) * PARTICLE_SPEED,
                ],
                s: 1,
            });
        }
    }
    // Draw traveler
    traveler.ap += isLooped ? 0.2 : 0.05;
    if (traveler.ap >= 1) {
        traveler.ap = 0;
        traveler.laserPathIndex++;
        resetTraveler();
    }
    // head
    var headLP = laserPaths[traveler.laserPathIndex];
    var tailLP = laserPaths[traveler.laserPathIndex - 1];
    stroke(255);
    if (headLP && headLP.sf.isVisible) {
        var midV1 = [
            (headLP.sf.vertices[headLP.e1i][0] +
                headLP.sf.vertices[nti(headLP.e1i + 1)][0]) /
                2,
            (headLP.sf.vertices[headLP.e1i][1] +
                headLP.sf.vertices[nti(headLP.e1i + 1)][1]) /
                2,
        ];
        var midV2 = [
            (headLP.sf.vertices[headLP.e2i][0] +
                headLP.sf.vertices[nti(headLP.e2i + 1)][0]) /
                2,
            (headLP.sf.vertices[headLP.e2i][1] +
                headLP.sf.vertices[nti(headLP.e2i + 1)][1]) /
                2,
        ];
        var tipPos = [
            midV1[0] + (midV2[0] - midV1[0]) * traveler.ap,
            midV1[1] + (midV2[1] - midV1[1]) * traveler.ap,
        ];
        line(midV1[0], midV1[1], tipPos[0], tipPos[1]);
    }
    if (tailLP && tailLP.sf.isVisible && traveler.laserPathIndex > 1) {
        var midV1 = [
            (tailLP.sf.vertices[tailLP.e1i][0] +
                tailLP.sf.vertices[nti(tailLP.e1i + 1)][0]) /
                2,
            (tailLP.sf.vertices[tailLP.e1i][1] +
                tailLP.sf.vertices[nti(tailLP.e1i + 1)][1]) /
                2,
        ];
        var midV2 = [
            (tailLP.sf.vertices[tailLP.e2i][0] +
                tailLP.sf.vertices[nti(tailLP.e2i + 1)][0]) /
                2,
            (tailLP.sf.vertices[tailLP.e2i][1] +
                tailLP.sf.vertices[nti(tailLP.e2i + 1)][1]) /
                2,
        ];
        var tipPos = [
            midV1[0] + (midV2[0] - midV1[0]) * traveler.ap,
            midV1[1] + (midV2[1] - midV1[1]) * traveler.ap,
        ];
        line(tipPos[0], tipPos[1], midV2[0], midV2[1]);
    }
    // Draw laser particles
    stroke.apply(void 0, COLORS.LASER);
    for (var i = laserParticles.length - 1; i >= 0; i--) {
        var lp = laserParticles[i];
        // apply vPos to rPos
        lp.rPos[0] += lp.vPos[0];
        lp.rPos[1] += lp.vPos[1];
        strokeWeight(lp.s * 12); // particle size
        point(lp.rPos[0], lp.rPos[1]);
        lp.s -= 0.05;
        if (lp.s <= 0) {
            laserParticles.splice(i, 1);
        }
    }
}
var modalType = null; // null | "HELP" | "SKIP"
var modalPageIndex = 0;
var bgImage;
var modalAP = 0;
var continueBtn = new GameButton(420, 400, 120, 50, 28, "Continue", function () {
    // 4 help pages
    if (modalType === "HELP" && modalPageIndex < 3) {
        nextModalPage();
    }
    else {
        modalType = null;
        this.isHovered = false;
    }
});
var yesBtn = new GameButton(200, 360, 100, 50, 32, "Yes", function () {
    this.isHovered = false;
    hasCompleted = true;
    skipBtn.t = "Exit";
    hasSkipped = true;
    winAP = 100; // skip animation
    nextModalPage();
});
var noBtn = new GameButton(400, 360, 100, 50, 32, "No", function () {
    this.isHovered = false;
    modalType = null;
});
function nextModalPage() {
    modalPageIndex++;
    modalAP = 1;
}
function renderModal() {
    image(bgImage, 0, 0, width, height);
    var rectInfo = [300, 300, 450, 300];
    noStroke();
    textSize(32);
    fill(0, 0, 0, 220); // rect color
    if (modalType === "HELP") {
        rect.apply(void 0, rectInfo);
        fill(255);
        if (modalPageIndex === 0) {
            text("Drag to move.\nClick the big green\ntriangle to turn the laser.", 300, 255);
        }
        else if (modalPageIndex === 1) {
            text("Click an empty tile to place\na wall, click again to remove.\nYou only have a few\nof these to place.", 300, 255);
        }
        else if (modalPageIndex === 2) {
            text("The laser only has enough\nenergy to go 5 steps.\nHit the yellow thing\nto restore energy.", 300, 255);
        }
        else if (modalPageIndex === 3) {
            text("Hit all yellow things and return\nto the big green triangle\nto complete the loop.\nFeel free to skip if stuck.", 300, 255);
        }
        continueBtn.render();
    }
    else if (modalType === "SKIP") {
        if (modalPageIndex === 0) {
            rectInfo = [300, 300, 400, 220];
            rect(300, 300, 400, 220);
            fill(255);
            text("Skip this puzzle and\nreveal solution?", 300, 255);
            yesBtn.render();
            noBtn.render();
        }
        else if (modalPageIndex === 1) {
            rect.apply(void 0, rectInfo);
            fill(255);
            text("To see the solution, place\nwalls on the numbers and\nmake the laser hit\neach one in that order.", 300, 255);
            continueBtn.render();
        }
    }
    // draw cover
    modalAP = max(modalAP - 0.05, 0);
    fill(255, 255, 255, modalAP * 140);
    rect.apply(void 0, rectInfo);
}
function openModal(mType) {
    bgImage = get(0, 0, width, height);
    modalType = mType;
    modalAP = 1;
    modalPageIndex = 0;
    yesBtn.ap = 0;
    noBtn.ap = 0;
    continueBtn.ap = 0;
}
function playSceneMouseDragged() {
    if (modalType !== null)
        {return;}
    applyRotation((mouseX - pmouseX) * DRAG_SPEED, // angleY
    (mouseY - pmouseY) * -DRAG_SPEED // angleX
    );
}
function playSceneTouchEnded() {
    // modal click?
    if (modalType !== null) {
        if (modalType === "SKIP" && modalPageIndex === 0) {
            if (yesBtn.isHovered)
                {yesBtn.clicked();}
            if (noBtn.isHovered)
                {noBtn.clicked();}
        }
        else {
            if (continueBtn.isHovered)
                {continueBtn.clicked();}
        }
        return;
    }
    // sf clicked?
    if (hoveredSF) {
        triangleClicked(hoveredSF);
        return;
    }
    if (resetBtn.isHovered)
        {resetBtn.clicked();}
    if (helpBtn.isHovered)
       {helpBtn.clicked();}
    if (skipBtn.isHovered)
        {skipBtn.clicked();}
}
function playScene() {
    if (modalType !== null) {
        renderModal();
        return;
    }
    hoveredSF = null;
    pushMatrix();
    translate(width / 2, height / 2);
    // Draw reflectors
    fill.apply(void 0, COLORS.REFLECTOR);
    noStroke();
    for (var i = 0; i < reflectors.length; i++) {
        if (!reflectors[i].isVisible)
            {continue;}
        var vertices = reflectors[i].vertices;
        triangle(vertices[0][0], vertices[0][1], vertices[1][0], vertices[1][1], vertices[2][0], vertices[2][1]);
    }
    // Draw walls
    fill.apply(void 0, COLORS.GRID);
    for (var i = 0; i < walls.length; i++) {
        if (!walls[i].isVisible)
            {continue;}
        var vertices = walls[i].vertices;
        triangle(vertices[0][0], vertices[0][1], vertices[1][0], vertices[1][1], vertices[2][0], vertices[2][1]);
    }
    // Draw checks
    for (var i = 0; i < checks.length; i++) {
        var check = checks[i];
        // update ap
        if (check.isHit)
            {check.ap += CHECK_COLOR_SPEED;}
        else
            {check.ap -= CHECK_COLOR_SPEED;}
        check.ap = constrain(check.ap, 0, 1);
        if (!check.sf.isVisible)
            {continue;} // skip if not visible
        if (check.isHit) {
            fill(lerpColor(color.apply(void 0, COLORS.BG), color.apply(void 0, COLORS.LASER), check.ap));
        }
        else {
            fill(lerpColor(color.apply(void 0, COLORS.YELLOW), color.apply(void 0, COLORS.LASER), check.ap));
        }
        var cvs = check.sf.vertices;
        triangle((cvs[0][0] + cvs[1][0]) / 2, (cvs[0][1] + cvs[1][1]) / 2, (cvs[1][0] + cvs[2][0]) / 2, (cvs[1][1] + cvs[2][1]) / 2, (cvs[2][0] + cvs[0][0]) / 2, (cvs[2][1] + cvs[0][1]) / 2);
    }
    // Draw laserSource
    if (laserSourceSF.isVisible) {
        fill.apply(void 0, COLORS.LASER);
        noStroke();
        triangle(laserSourceSF.vertices[0][0], laserSourceSF.vertices[0][1], laserSourceSF.vertices[1][0], laserSourceSF.vertices[1][1], laserSourceSF.vertices[2][0], laserSourceSF.vertices[2][1]);
    }
    // Draw click effect
    if (clickEffect.sf) {
        clickEffect.ap += CLICK_EFFECT_SPEED;
        fill.apply(void 0, __spreadArray(__spreadArray([], COLORS.GRID, false), [min(1 - clickEffect.ap, 1) * 255], false));
        triangle(clickEffect.sf.vertices[0][0], clickEffect.sf.vertices[0][1], clickEffect.sf.vertices[1][0], clickEffect.sf.vertices[1][1], clickEffect.sf.vertices[2][0], clickEffect.sf.vertices[2][1]);
        if (clickEffect.ap >= 1)
            {clickEffect.sf = null;}
    }
    // Draw edges
    stroke.apply(void 0, COLORS.GRID);
    strokeWeight(3.5);
    for (var _i = 0, uniqueEdges_1 = uniqueEdges; _i < uniqueEdges_1.length; _i++) {
        var ue = uniqueEdges_1[_i];
        if (ue.smallFaces[0].isVisible || ue.smallFaces[1].isVisible) {
            line(ue.v0[0], ue.v0[1], ue.v1[0], ue.v1[1]);
        }
    }
    renderLaser.apply(void 0, COLORS.LASER);
    // check hover
    for (var sfi = 0; sfi < allSmallFaces.length; sfi++) {
        var sf = allSmallFaces[sfi];
        if (!sf.isVisible)
            {continue;}
        if (!hoveredSF && pointInTriangle([mouseX - width / 2, mouseY - height / 2], sf.vertices[0], sf.vertices[1], sf.vertices[2])) {
            hoveredSF = sf;
            break;
        }
    }
    updateTargetSF();
    // Draw targeting effect
    noFill();
    strokeWeight(6);
    stroke.apply(void 0, COLORS.GRID);
    var rv = targetingEffect.renderVertices;
    triangle(rv[0][0], rv[0][1], rv[1][0], rv[1][1], rv[2][0], rv[2][1]);
    // Draw light up transition
    if (sphereInfo.light > 0) {
        noStroke();
        fill.apply(void 0, __spreadArray(__spreadArray([], COLORS.GRID, false), [255 * sphereInfo.light], false));
        for (var i = 0; i < allSmallFaces.length; i++) {
            var sf = allSmallFaces[i];
            if (!sf.isVisible)
                {continue;}
            var vs = sf.vertices;
            triangle(vs[0][0], vs[0][1], vs[1][0], vs[1][1], vs[2][0], vs[2][1]);
        }
        sphereInfo.light = max(sphereInfo.light - 0.05, 0);
    }
    // Draw solution numbers
    if (hasCompleted) {
        fill(255);
        noStroke();
        textSize(32);
        for (var sri = 0; sri < solutionReflectors.length; sri++) {
            var sf = solutionReflectors[sri];
            if (!sf.isVisible)
                {continue;}
            text(sri + 1, (sf.vertices[0][0] + sf.vertices[1][0] + sf.vertices[2][0]) / 3, (sf.vertices[0][1] + sf.vertices[1][1] + sf.vertices[2][1]) / 3);
        }
    }
    popMatrix();
    renderUI();
    renderWinAnimation();
}

function renderUI() {
    yUI -= yUI * 0.1;
    pushMatrix();
    translate(0, yUI);
    skipBtn.render();
    helpBtn.render();
    resetBtn.render();
    // reflectors count
    reflectorsCountAP = max(reflectorsCountAP - 0.1, 0);
    fill(lerpColor(color.apply(void 0, COLORS.GRID), color(255), reflectorsCountAP));
    textSize(52);
    text(maxReflectorsAllowed - reflectors.length, 30, 90);
    // timer
    textSize(36);
    fill.apply(void 0, COLORS.GRID);
    if (hasSkipped) {
        text("Skipped", 540, 40);
    }
    else {
        if (!hasCompleted) {
            timeElapsed = Date.now() - startTime;
        }
        var minute = floor(timeElapsed / 60000);
        var sec = floor((timeElapsed % 60000) / 1000) + "";
        if (sec.length === 1) {
            sec = "0" + sec;
        }
        text("".concat(minute, ":").concat(sec), 540, 40);
        if (isBestTime) {
            textSize(26);
            text("Best time!", 540, 80);
        }
    }
    popMatrix();
}
function renderWinAnimation() {
    if (!hasCompleted || winAP > 4)
        {return;}
    winAP += 0.02;
    textSize(90);
    // pink rects appear
    noStroke();
    if (winAP < 3) {
        fill.apply(void 0, COLORS.GRID);
        for (var i = 0; i < 5; i++) {
            rect(300 + (i - 2) * 100, 300, 100, 160 * constrain(easeOutQuint(min(winAP - i * 0.12, 1)), 0, 1));
        }
    }
    if (winAP < 2) {
        fill.apply(void 0, __spreadArray(__spreadArray([], COLORS.BG, false), [min(winAP, 1 / 2) * 2 * 255], false));
        text("LOOP", 300, 300);
    }
    // green rects appear
    if (winAP < 3) {
        fill.apply(void 0, COLORS.LASER);
        for (var i = 0; i < 5; i++) {
            rect(300 - (i - 2) * 100, 300, 100, 160 * constrain(easeOutQuint(min(winAP - 1.5 - i * 0.12, 1)), 0, 1));
        }
    }
    // green rects disappear
    if (winAP >= 3) {
        fill.apply(void 0, COLORS.LASER);
        for (var i = 0; i < 5; i++) {
            rect(300 - (i - 2) * 100, 300, 100, 160 * constrain(1 - easeOutQuint(min(winAP - 3 - i * 0.12, 1)), 0, 1));
        }
    }
    if (winAP > 1.5) {
        if (winAP < 3) {
            fill.apply(void 0, __spreadArray(__spreadArray([], COLORS.BG, false), [min(winAP - 1.8, 1 / 2) * 2 * 255], false));
        }
        else {
            fill.apply(void 0, __spreadArray(__spreadArray([], COLORS.BG, false), [(1 / 2 - min(winAP - 3, 1 / 2)) * 2 * 255], false));
        }
        text("COMPLETE", 300, 300);
    }
}

function updateSphere(rVel, pos, scale, lightUp) {
    sphereInfo.rVel[0] += (rVel[0] - sphereInfo.rVel[0] < 0 ? -1 : 1) * 0.01;
    sphereInfo.rVel[1] += (rVel[1] - sphereInfo.rVel[1] < 0 ? -1 : 1) * 0.01;
    applyRotation(rVel[0], rVel[1]);
    sphereInfo.pos[0] += (pos[0] - sphereInfo.pos[0]) * SPHERE_TRANSITION_SPEED;
    sphereInfo.pos[1] += (pos[1] - sphereInfo.pos[1]) * SPHERE_TRANSITION_SPEED;
    var scaleChange = (scale - sphereInfo.scale) * SPHERE_TRANSITION_SPEED;
    sphereInfo.scale += scaleChange > 0.1 ? 0.1 : scaleChange;
    if (lightUp) {
        sphereInfo.light = min(sphereInfo.light + 0.012, 1);
    }
}
function renderSphere() {
    pushMatrix();
    translate(sphereInfo.pos[0], sphereInfo.pos[1]);
    scale(sphereInfo.scale);
    stroke.apply(void 0, COLORS.GRID);
    strokeWeight(3.5);
    for (var _i = 0, uniqueEdges_2 = uniqueEdges; _i < uniqueEdges_2.length; _i++) {
        var ue = uniqueEdges_2[_i];
        if (ue.smallFaces[0].isVisible || ue.smallFaces[1].isVisible) {
            line(ue.v0[0], ue.v0[1], ue.v1[0], ue.v1[1]);
        }
    }
    if (sphereInfo.light > 0) {
        noStroke();
        fill.apply(void 0, __spreadArray(__spreadArray([], COLORS.GRID, false), [255 * sphereInfo.light], false));
        for (var i = 0; i < allSmallFaces.length; i++) {
            var sf = allSmallFaces[i];
            if (!sf.isVisible)
                {continue;}
            var vs = sf.vertices;
            triangle(vs[0][0], vs[0][1], vs[1][0], vs[1][1], vs[2][0], vs[2][1]);
        }
    }
    popMatrix();
}
var playBtn = new GameButton(500, 480, 140, 50, 36, "Play", function () {
    scene = "SELECT";
});
function titleScene() {
    updateSphere([0.2, 0.2], [90, 650], 1.2);
    playBtn.render();
    noStroke();
    textSize(120);
    fill.apply(void 0, COLORS.GRID);
    text("LASER", 300, 100);
    text("LOOP", 300, 220);
    fill.apply(void 0, COLORS.LASER);
    textSize(220);
    text("4", 500, 260);
}
function titleSceneTouchEnded() {
    if (playBtn.isHovered)
        {playBtn.clicked();}
}


function selectScene() {
    updateSphere([0, -0.1], [300, 900], 1.5);
    easyBtn.render();
    mediumBtn.render();
    hardBtn.render();
    // Draw stats
    fill.apply(void 0, COLORS.GRID);
    textSize(28);
    text("Completed", 330, 80);
    text("Best time", 500, 80);
    textSize(36);
    for (var i = 0; i < STATS.length; i++) {
        text(STATS[i].completeCount, 330, 150 + i * 100);
        var bt = STATS[i].bestTime;
        var displayTime = "-";
        if (bt !== null) {
            var minute = floor(bt / 60000);
            var sec = floor((bt % 60000) / 1000) + "";
            if (sec.length === 1)
                {sec = "0" + sec;}
            displayTime = "".concat(minute, ":").concat(sec);
        }
        text(displayTime, 500, 150 + i * 100);
    }
}
function selectSceneTouchEnded() {
    if (easyBtn.isHovered)
        {easyBtn.clicked();}
    else if (mediumBtn.isHovered)
        {mediumBtn.clicked();}
    else if (hardBtn.isHovered)
        {hardBtn.clicked();}
}

function generatingScene() {
    generateCountdown--;
    if (generateCountdown > 0 || !generator.isDoneGenerating) {
        updateSphere([8, 0], [300, 300], 0.5);
        
        if (!generator.isDoneGenerating) {
            // multi stepping
            if (generator.isGeneratingLaser) {
                
                for (var i = 0; i < 70; i++) {
                    if (!generator.isGeneratingLaser)
                        {break;}
                    generator.stepGenerateLaser();
                }
            }
        }
    }
    else {
        updateSphere([(1 - sphereInfo.scale) * 15, 0], [300, 300], 1, true);
        // done fake timer & sphere normal size?
        if (1 - sphereInfo.scale < 0.001) {
            scene = "PLAY";
            startTime = Date.now();
        }
    }
}
/*
  MainFace {
    subVertices: {
      p01a, p01b, p12a, p12b,
      p20a, p20b, pCenter
    },
    smallFaces: SmallFace[9]
  }
  SmallFace {
    vertices: [x, y, z][3],
    adjacents: SmallFace[3],
    isVisible: boolean
  }
*/
var MF_ADJ = [
    // follows mainFaces index order (first item => first MF)
    // [adjMainFaceIndex, dir][3]
    // 3 adjacent main faces (left, right, bottom)
    [
        [1, 1],
        [4, 0],
        [6, 1],
    ],
    [
        [2, 1],
        [0, 0],
        [5, 1],
    ],
    [
        [3, 1],
        [1, 0],
        [9, 1],
    ],
    [
        [4, 1],
        [2, 0],
        [8, 1],
    ],
    [
        [0, 1],
        [3, 0],
        [7, 1],
    ],
    [
        [19, 0],
        [1, 2],
        [15, 2],
    ],
    [
        [15, 0],
        [0, 2],
        [16, 2],
    ],
    [
        [16, 0],
        [4, 2],
        [17, 2],
    ],
    [
        [17, 0],
        [3, 2],
        [18, 2],
    ],
    [
        [18, 0],
        [2, 2],
        [19, 2],
    ],
    [
        [11, 1],
        [14, 0],
        [15, 1],
    ],
    [
        [12, 1],
        [10, 0],
        [16, 1],
    ],
    [
        [13, 1],
        [11, 0],
        [17, 1],
    ],
    [
        [14, 1],
        [12, 0],
        [18, 1],
    ],
    [
        [10, 1],
        [13, 0],
        [19, 1],
    ],
    [
        [6, 0],
        [10, 2],
        [5, 2],
    ],
    [
        [7, 0],
        [11, 2],
        [6, 2],
    ],
    [
        [8, 0],
        [12, 2],
        [7, 2],
    ],
    [
        [9, 0],
        [13, 2],
        [8, 2],
    ],
    [
        [5, 0],
        [14, 2],
        [9, 2],
    ], // 19
];
function buildMainFaces() {
    
    function buildIcosahedron() {
        var GR = (1 + Math.sqrt(5)) / 2;
        var s = SPHERE_SCALE / 2;
        var vecs = [
            [-s, GR * s, 0],
            [s, GR * s, 0],
            [-s, -GR * s, 0],
            [s, -GR * s, 0],
            [0, -s, GR * s],
            [0, s, GR * s],
            [0, -s, -GR * s],
            [0, s, -GR * s],
            [GR * s, 0, -s],
            [GR * s, 0, s],
            [-GR * s, 0, -s],
            [-GR * s, 0, s],
        ];
        var faces = [
            // 5 faces around point 0
            [vecs[0], vecs[11], vecs[5]],
            [vecs[0], vecs[5], vecs[1]],
            [vecs[0], vecs[1], vecs[7]],
            [vecs[0], vecs[7], vecs[10]],
            [vecs[0], vecs[10], vecs[11]],
            // 5 adjacent faces
            [vecs[1], vecs[5], vecs[9]],
            [vecs[5], vecs[11], vecs[4]],
            [vecs[11], vecs[10], vecs[2]],
            [vecs[10], vecs[7], vecs[6]],
            [vecs[7], vecs[1], vecs[8]],
            // 5 faces around point 3
            [vecs[3], vecs[9], vecs[4]],
            [vecs[3], vecs[4], vecs[2]],
            [vecs[3], vecs[2], vecs[6]],
            [vecs[3], vecs[6], vecs[8]],
            [vecs[3], vecs[8], vecs[9]],
            // 5 adjacent faces
            [vecs[4], vecs[9], vecs[5]],
            [vecs[2], vecs[4], vecs[11]],
            [vecs[6], vecs[2], vecs[10]],
            [vecs[8], vecs[6], vecs[7]],
            [vecs[9], vecs[8], vecs[1]],
        ];
        return faces;
    }
    function buildAMainFace(icoFace) {
        var v0 = icoFace[0], v1 = icoFace[1], v2 = icoFace[2];
        var subVertices = {
            v0: v0,
            v1: v1,
            v2: v2,
            p01a: pv(v0, v1, 1 / 3),
            p01b: pv(v0, v1, 2 / 3),
            p12a: pv(v1, v2, 1 / 3),
            p12b: pv(v1, v2, 2 / 3),
            p20a: pv(v2, v0, 1 / 3),
            p20b: pv(v2, v0, 2 / 3),
        };
        // center vertex
        subVertices.pCenter = pv(subVertices.p01a, subVertices.p12b, 1 / 2);
        return {
            subVertices: subVertices,
            smallFaces: [],
        };
    }
    function pv(v1, v2, t) {
        return [
            v1[0] + t * (v2[0] - v1[0]),
            v1[1] + t * (v2[1] - v1[1]),
            v1[2] + t * (v2[2] - v1[2]),
        ];
    }
    function buildSmallFaces(mainFace) {
        var _a = mainFace.subVertices, v0 = _a.v0, v1 = _a.v1, v2 = _a.v2, p01a = _a.p01a, p01b = _a.p01b, p12a = _a.p12a, p12b = _a.p12b, p20a = _a.p20a, p20b = _a.p20b, pCenter = _a.pCenter;
        var smallTriangles = [
            [p20b, v0, p01a],
            [p20a, p20b, pCenter],
            [p20b, p01a, pCenter],
            [pCenter, p01a, p01b],
            [v2, p20a, p12b],
            [p20a, pCenter, p12b],
            [p12b, pCenter, p12a],
            [pCenter, p01b, p12a],
            [p12a, p01b, v1], // 8
        ];
        mainFace.smallFaces = smallTriangles.map(function (vertices) { return ({
            vertices: vertices,
            adjacents: [],
            isVisible: false,
        }); });
        allSmallFaces.push.apply(allSmallFaces, mainFace.smallFaces);
    }
    // set up .adjacents to small faces
    function addAdjacents() {
        function getAdjacentSF(mfi, amfi, asfi) {
            var _a = MF_ADJ[mfi][amfi], target_mfi = _a[0], dir = _a[1];
            
            return mainFaces[target_mfi].smallFaces[EDGE_DIRS[dir][asfi]];
        }
        var EDGE_DIRS = [
            // clockwise
            [4, 1, 0],
            [0, 3, 8],
            [8, 6, 4],
        ];
        for (var mfi = 0; mfi < mainFaces.length; mfi++) {
            var sfs = mainFaces[mfi].smallFaces;
            sfs[0].adjacents = [
                getAdjacentSF(mfi, 0, 0),
                getAdjacentSF(mfi, 1, 2),
                sfs[2],
            ];
            sfs[1].adjacents = [getAdjacentSF(mfi, 0, 1), sfs[2], sfs[5]];
            sfs[2].adjacents = [sfs[0], sfs[3], sfs[1]];
            sfs[3].adjacents = [sfs[2], getAdjacentSF(mfi, 1, 1), sfs[7]];
            sfs[4].adjacents = [
                getAdjacentSF(mfi, 0, 2),
                sfs[5],
                getAdjacentSF(mfi, 2, 0),
            ];
            sfs[5].adjacents = [sfs[1], sfs[6], sfs[4]];
            sfs[6].adjacents = [sfs[5], sfs[7], getAdjacentSF(mfi, 2, 1)];
            sfs[7].adjacents = [sfs[3], sfs[8], sfs[6]];
            sfs[8].adjacents = [
                sfs[7],
                getAdjacentSF(mfi, 1, 0),
                getAdjacentSF(mfi, 2, 2),
            ];
        }
        
    }
    function shareEdgeVerticesAndSphericalize() {
        var SV_ORDER = [
            ["p20a", "p20b"],
            ["p01a", "p01b"],
            ["p12a", "p12b"],
        ];
        for (var mfi = 0; mfi < mainFaces.length; mfi++) {
            var sv = mainFaces[mfi].subVertices;
            // first adjacent MF
            var _a = MF_ADJ[mfi][0], amfi0 = _a[0], dir0 = _a[1];
            sv.p20b = mainFaces[amfi0].subVertices[SV_ORDER[dir0][0]];
            sv.p20a = mainFaces[amfi0].subVertices[SV_ORDER[dir0][1]];
            // second adjacent MF
            var _b = MF_ADJ[mfi][1], amfi1 = _b[0], dir1 = _b[1];
            sv.p01b = mainFaces[amfi1].subVertices[SV_ORDER[dir1][0]];
            sv.p01a = mainFaces[amfi1].subVertices[SV_ORDER[dir1][1]];
            // first adjacent MF
            var _c = MF_ADJ[mfi][2], amfi2 = _c[0], dir2 = _c[1];
            sv.p12b = mainFaces[amfi2].subVertices[SV_ORDER[dir2][0]];
            sv.p12a = mainFaces[amfi2].subVertices[SV_ORDER[dir2][1]];
            // sphericalize & add to unique
            for (var svName in sv) {
                projectToSphere(sv[svName]);
                addToUniqueVertices(sv[svName]);
            }
        }
    }
    function projectToSphere(v) {
        var length = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
        v[0] = (v[0] / length) * SPHERE_SCALE;
        v[1] = (v[1] / length) * SPHERE_SCALE;
        v[2] = (v[2] / length) * SPHERE_SCALE;
    }
    function addToUniqueVertices(v) {
        if (!uniqueVertices.includes(v)) {
            uniqueVertices.push(v);
        }
    }
    function makeUniqueEdges() {
        for (var i = 0; i < mainFaces.length; i++) {
            var smallFaces = mainFaces[i].smallFaces;
            for (var _i = 0, smallFaces_1 = smallFaces; _i < smallFaces_1.length; _i++) {
                var sf = smallFaces_1[_i];
                for (var vi = 0; vi < sf.vertices.length; vi++) {
                    var v0 = sf.vertices[vi];
                    var v1 = sf.vertices[nti(vi + 1)];
                    var newUniqueEdge = void 0;
                    for (var ei = 0; ei < uniqueEdges.length; ei++) {
                        if (uniqueEdges[ei].v0 === v1 && uniqueEdges[ei].v1 === v0) {
                            newUniqueEdge = uniqueEdges[ei];
                            break;
                        }
                    }
                    // already exists?
                    if (newUniqueEdge) {
                        newUniqueEdge.smallFaces.push(sf);
                    }
                    else {
                        uniqueEdges.push({ v0: v0, v1: v1, smallFaces: [sf] });
                    }
                }
            }
        }
    }
    
    var icoFaces = buildIcosahedron();
    mainFaces = icoFaces.map(function (icoFace) { return buildAMainFace(icoFace); });
    shareEdgeVerticesAndSphericalize();
    mainFaces.forEach(function (mf) { return buildSmallFaces(mf); });
    addAdjacents(); // add adjacents to each smallFace
    makeUniqueEdges();
}

function draw() {
    
    touchCountdown--;
    cursor(ARROW);
    background.apply(void 0, COLORS.BG);
    if (scene === "PLAY")
        {playScene();}
    else {
        renderSphere();
        if (scene === "TITLE")
            {titleScene();}
        else if (scene === "SELECT")
            {selectScene();}
        else if (scene === "GENERATING")
            {generatingScene();}
    }
}
function mouseDragged() {
    isDragging = true;
    if (scene === "PLAY")
        {playSceneMouseDragged();}
}
function mousePressed() {
    touchPos[0] = mouseX;
    touchPos[1] = mouseY;
}
function mouseReleased() {
    // was dragging?
    if (isDragging) {
        isDragging = false;
        // ignore short drag
        if (dist(mouseX, mouseY, touchPos[0], touchPos[1]) > 5) {
            return;
        }
    }
    if (touchCountdown > 0) {
        return;
    }
    else {
        touchCountdown = 5;
    }
    if (scene === "PLAY")
        {playSceneTouchEnded();}
    else if (scene === "SELECT")
        {selectSceneTouchEnded();}
    else if (scene === "TITLE")
        {titleSceneTouchEnded();}
}

(function(){
	this["document" || 0].body.setAttribute("style", "touch-action: manipulation;");
})();

size(600, 600, P2D);
textFont(createFont("agency fb"));
angleMode = "degrees";
textAlign(CENTER, CENTER);
rectMode(CENTER);
strokeJoin(ROUND);
buildMainFaces();
applyRotation(0, 0);

sounds.click = getSound("rpg/battle-swing");
sounds.splat = getSound("rpg/hit-splat");
sounds.bubble = getSound("rpg/water-bubble");
sounds.click.audio.preservesPitch = false;
sounds.splat.audio.preservesPitch = false;
sounds.bubble.audio.preservesPitch = false;
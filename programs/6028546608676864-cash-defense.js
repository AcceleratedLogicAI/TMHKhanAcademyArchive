
/**
 * CASH DEFENSE
 * 
 *     _______________________________
 *    |/_/_/_/_/_/_/_/_/_/_/_/_/_/_/_/|
 *    |                               |
 *    | Sorry, this game is currently |
 *    | being maintenanced. Play at   |
 *    | your own risk!                |
 *    |_______________________________|
 *    |/_/_/_/_/_/_/_/_/_/_/_/_/_/_/_/|
 * 
 * 
 * 
 * 3000+ lines!
 * 25+ waves!
 * 8+ turrets!
 * 8+ enemies!
 * All-new game play!
 * 
 * Like this? Subscribe!
 *  https://www.khanacademy.org/computer-programming/gdbcom/5266175387320320
 * 
 * Special thanks to HootCode(); for enemy and turret graphics!
 * And thanks to y'all for your support and playing this game! :)
 * 
 * Highscores!
 *  1st: 59067 at $6330
 *  2nd: DeShiny at $4873
 *  3rd: GDB at $4646
 * Post your score code in the Tips & Thanks to be added!
 * Note: I accidently saved while a cheat was enabled, it's fixed now
 * 
 * Disclaimer: unless your computer is amazing, this program will make oh-noes cry in the corner. Luckily, he'll stay in the corner 'cause I trapped him with try/catch. xD
 * 
 * 
 */


// comment out DejaVu Sans Mono if it doesn't work for your computer
textFont(createFont("monospace"));
textFont(createFont("DejaVu Sans Mono"));





function setLoopTimeout(timeout) {
    this[["KAInfiniteLoopCount"]] = timeout;
}
setLoopTimeout(-Infinity);



var topScores = [
    ["59067", 6330],
    ["DeShiny", 4873],
    ["GDB", 4646],
];
var CodeManager = function() {
    this.p = 2;
    this.alpha = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ :#1234567890!?.,";
    this.dataBase = [];
    
    this.cx = 0;
    this.dd = false;
    this.al = this.alpha;
    
    this.w = function(value, min, max) {
        if (value < min) { return value+(max-min); }
        else if (value > max) { return value-(max-min); }
        else { return value; }
    };
    this.getx = function(l) {
        for (var i = 0; i < this.al.length; i++) { if (l === this.al[i]) { return i; }}
        throw{message: "Character '"+l+"' does not exist in this.al"};
    };
    this.en = function(n) {
        var k = this.al[floor(random(0, this.al.length))];
        var o = ""; o += k;
        for (var i = 0; i < n.length; i++) {
            var a = n[i];
            var x = this.getx(k)+this.getx(a);
            x = this.w(x, 0, this.al.length-1);
            var c = this.al[x]; o += c; k = c;
        }
        for (var i = 0; i < this.p; i++) {o += this.al[floor(random(0, this.al.length))]; }
        return o;
    };
    this.de = function(n) {
        var o = "";
        for (var i = 0; i < n.length-this.p; i++) {
            var a = n[i];
            if (i <= 0) { continue; }
            var pa = n[i-1];
            var x = this.getx(a)-this.getx(pa);
            x = this.w(x, 0, this.al.length-1);
            var c = this.al[x];
            o += c;
        }
        return o;
    };
};
CodeManager.prototype.methodA = function(alpha) {
    if (typeof alpha === "string") { this.alpha = alpha; }
    else { println("Exception caught: "+(typeof alpha)+" not accepted as input.\nat CodeManager.methodA(alpha)"); }
};
CodeManager.prototype.methodB = function(data) {
    this.dataBase = data;
};
CodeManager.prototype.methodC = function() {
    if (this.dd) { return; }
    var cc = this.al[this.cx];
    for (var i = 0; i < this.al.length && !this.dd; i++) {
        if (i === this.cx) { continue; }
        print("\n"+cc+" : "+this.al[i]);
        if (cc === this.al[i]) {
            print("   Duplicate detected. Printing new alpha.");
            this.dd = true;
            this.al.splice(i, 1);
            continue;
        }
    }
    this.cx++;
    if (this.dd) {
        var o = "";
        for (var i = 0; i < this.al.length; i++) { o += this.al[i]; }
        println("\nNew alpha. Paste in CodeManager.alpha's string:");
        println("\""+o+"\"");
    }
};
CodeManager.prototype.methodD = function(c) {
    c = c.toString();
    return this.en(c);
};
CodeManager.prototype.methodE = function(c) {
    for (var i = 0; i < this.dataBase.length; i++) { if (c === this.dataBase[i]) {
        this.dataBase.push(this.en("cH"+"3"+"aT"+"eR"));
        return;
    }}
    this.dataBase.push(c);
};
CodeManager.prototype.methodF = function(c) {
    if (typeof c === "string") { return this.de(c); }
    else if (typeof c === "number") {
        if (this.dataBase.length > 0) { return this.de(this.dataBase[c]); }
        return "Exception caught: IndexOutOfBoundsException.\nat CodeManager.methodF(c)";
    }
    return "Exception caught: "+(typeof c)+" not accepted as input.\nat CodeManager.methodF(c)";
};
CodeManager.prototype.methodG = function() {
    return this.dataBase;
};
CodeManager.prototype.methodH = function() {
    var o = "[";
    for (var i = 0; i < this.dataBase.length; i++) { o += "\""+this.dataBase[i]+"\","; }
    o += "]"; println(o);
};
var code = new CodeManager();

//glib.collection.LinkedList v0.4
//Doubly-linked LinkedList for fast iterating and storage.
//author: GLib
function LNode(element, owner, final) {
	this.element = element;
	this.owner = owner || null;
	this.final = final || false;
	this.prev = null;
	this.next = null;
}
LNode.prototype.nullify = function() {
    if (!this.final) {
        this.next.prev = this.prev;
        this.prev.next = this.next;
        this.next = null;
        this.prev = null;
        if (this.owner !== null) { this.owner.elements--; }
    }
    else { throw{message:"node is final and cannot be nullified"}; }
};
function LinkedList() {
	this.anchor = new LNode(null, this, true);
	this.end = new LNode(null, this, true);
	this.anchor.next = this.end;
	this.end.prev = this.anchor;
	this.elements = 0;
	LinkedList.prototype.getNodeAtIndex = function(index) {
	    var l = this.anchor.next;
	    var goingUp = (index <= this.elements/2);
	    if (!goingUp) {
	        index = this.elements-index-1;
	        l = this.end.prev;
	    }
        while (l !== null && ((l.next !== null && goingUp) || (l.prev !== null && !goingUp))) {
            index--;
            if (index < 0) { return l; }
            if (goingUp) { l = l.next; }
            else { l = l.prev; }
        }
	};
}
LinkedList.prototype.add = function(e) {
    var n = new LNode(e, this);
	if (this.anchor.next === null || this.anchor.next === this.end) {
	    n.prev = this.anchor;
	    this.anchor.next = n;
	}
	else {
	    n.prev = this.end.prev;
	    n.prev.next = n;
	}
	this.end.prev = n;
	n.next = this.end;
	this.elements++;
};
LinkedList.prototype.addFirst = function(e) {
    var n = new LNode(e, this);
	n.next = this.anchor.next;
	n.prev = this.anchor;
	this.anchor.next = n;
};
LinkedList.prototype.remove = function(index) {
	var l = this.getNodeAtIndex(index);
	if (l !== undefined) {
        l.next.prev = l.prev;
        l.prev.next = l.next;
        l.next = null;
        l.prev = null;
        this.elements--;
        return true;
	}
	return false;
};
LinkedList.prototype.get = function(index) {
    return this.getNodeAtIndex(index).element;
};
LinkedList.prototype.getNode = function(index) {
    return this.getNodeAtIndex(index);
};
LinkedList.prototype.indexOf = function(e) {
    var n = this.anchor.next;
    var index = 0;
    while (n !== null && n.next !== null) {
        if (e === n || e === n.element) { return index; }
        index++;
        n = n.next;
    }
    return -1;
};
LinkedList.prototype.stream = function(exe) {
    if (this.elements === 0) { return; }
	var l = this.anchor.next;
	var iterations = 0;
	while (l !== null && l.next !== null) {
		exe(l.element, iterations, l);
		if (l === null) {
			println("uncaught Interruption Exception: node pointer is null\n\tat LinkedList.stream()");
			throw{message:"Interruption Exception!"};
		}
		l = l.next;
		iterations++;
	}
	this.elements = iterations;
};
LinkedList.prototype.size = function() {
	return this.elements;
};
LinkedList.prototype.clear = function() {
    this.elements = 0;
	this.anchor.next = null;
};
LinkedList.prototype.replace = function(index, el) {
    var n = this.getNodeAtIndex(index);
    n.element = el;
};


// global variables
var backClr = color(130, 173, 161);
var loadQueue = [], loadElement = 0, images = {};
var nodes = [], waves = [], shop = [];
var enemies = new LinkedList(), bullets = new LinkedList(), cashList = new LinkedList(), turrets = new LinkedList();
var trash = new LinkedList();
var baseHealth = 100;
var curWave = -1; // default: -1
var mouseIn = false, clicked = false;
var framerate = 60;
var message = "", messageAlpha = 0;
var mouseMessage = "";
var boughtTurret = null;
var yshop = 380;
var turretId = 0;
var turretSelected = null;
var denominations = [1, 2, 5, 10, 20, 50, 100];
var gameType = "all";
var instructIndex = 0;
var instruction = [
    ["Welcome to Cash Defense!\n\nThis is perhaps KA's most interesting tower defense of all time! It features many totally new mechanics like debt, cash sweeping, turret programming, and more. But, like a true tower defense, the basic goal is to beat back the hoards of enemies charging toward your base.\n\nThese instructions assume the player knows how to play a generic tower defense, so it will not go through the tidbits.\n\nAnyway, click anywhere to move on!", function(p, s) {}],
    
    ["DEBT SYSTEM\n\nSometimes, you will need to borrow money in order to survive the next big wave. You can borrow cash by going to the finances page, selecting an amount of money, then clicking the 'borrow' option.\n\nBorrowing cash increases your debt, and your debt decreases your money by a percentage of your debt every 6 1/2 seconds. Use your new found cash quickly!\n\nYou can pay off your debt by following the same steps for borrowing, except select the 'pay off' option.", function(p, s) {}],
    
    ["CASH SYSTEM\n\nWhen you kill an enemy, instead of immediately giving you cash, the enemy will splatter it around. You have to go collect manually!\n\nLuckily, there is a special turret called a Sweeper, it's specifically designed to pick up cash. When the sweeper comes near some cash, it will pick it up and give it to you!\n\nThe Sweeper requires some programming, which will be discused later.", function(p, s) {}],
    
    ["ALL-NEW ENEMY SYSTEM\n\nUsually, in tower defense games, once an enemy reaches the end, it will decrease your health. Not here! In this game when an enemy reaches your base, he will steal some of your cash and attempt to run back to the start.\n\nNot all is lost! You can recover your cash! All you have to do is kill the returning enemy to get what is rightfully yours (and, of course, sweep the cash up).\n\nIf you allow the enemy to escape with your cash back to the start, he will deposit all the money he's carrying and begin to run back again.\n\nSo, if you're careless, you will have robbers walking back and forth between the start and end carrying your cash! Don't let this happen to you!", function(p, s) {}],
    
    ["PROGRAMMING SYSTEM\n\nYes, you can actually program your turrets to some extent. To access the programming page, mouse over a turret and select the 'program' option.\n\nNow there are a couple things you can do:\n\n1) Select the targeting algorithm for this turret (for instance, select 'oldest' to shoot the oldest enemies in range).\n\n2) Go to the turret's move node editor (requires this turret to have move nodes).", function(p, s) {}],
    
    ["MOVE NODES\n\nSome turrets (especially the Sweeper) have a maximum number of move nodes (all other turrets have 0 as max). Move nodes are pretty basic. The turret will move toward the first move node, and on arriving, move towards the next node, and the next. Eventually, the turret should be cycling through all the nodes many times over.\n\nTo edit the position of a turret's move nodes, go to its move node editor. Left-click to add a node, middle-click to delete a node, and right click to exit the editor.\n\nMake sure to use move nodes especially for the Sweeper.", function(p, s) {}],
    
    ["OBJECTIVE\n\nThe objective of this game is to complete the last wave with the most amount of cash.", function(p, s) {}],
    
    ["PRO TIPS\n\nAs a beginner, you shouldn't try to save your money up. Get used to the game, then shoot for the highscore!\n\nIt isn't the end of the world if an enemy reaches the end.", function(p, s) {}],
    
    ["ENJOY! :)", function(p, s) {}],
];
var tallyDelay = 0, cashx = width+50, debtx = width+50, spentx = width+50, netx = width+50, finalx = height+50, scorex = width+50;

// value
function Value(name, val, increment, size, pos, w) {
    this.name = name;
    this.val = val;
    this.increment = increment;
    this.pos = pos;
    this.size = size;
    textSize(this.size);
    this.w = textWidth(w);
    this.h = textAscent()+10;
    
    Value.prototype.display = function() {
        textSize(this.size*1.2);
        textAlign(CENTER, BOTTOM);
        fill(0);
        text(this.name, this.pos.x, this.pos.y-this.h/2-5);
        textSize(this.size);
        textAlign(CENTER, CENTER);
        text(this.val, this.pos.x, this.pos.y);
        noStroke();
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            beginShape();
                vertex(-this.w/2-10, 0);
                vertex(-this.w/2-2, this.h*0.4);
                vertex(-this.w/2-2, -this.h*0.4);
            endShape(CLOSE);
            beginShape();
                vertex(this.w/2+10, 0);
                vertex(this.w/2+2, this.h*0.4);
                vertex(this.w/2+2, -this.h*0.4);
            endShape(CLOSE);
        popMatrix();
    };
    Value.prototype.mouseIn = function() {
        if (mouseX < this.pos.x && mouseX > this.pos.x-this.w/2-10 && mouseY > this.pos.y-this.h/2 && mouseY < this.pos.y+this.h/2) {
            fill(0, 0, 0, 50);
            noStroke();
            rect(this.pos.x-this.w/2, this.pos.y-this.h/2, this.w/2, this.h);
            if (clicked) { this.val -= increment; }
        }
        else if (mouseX > this.pos.x && mouseX < this.pos.x+this.w/2+10 && mouseY > this.pos.y-this.h/2 && mouseY < this.pos.y+this.h/2) {
            fill(0, 0, 0, 50);
            noStroke();
            rect(this.pos.x, this.pos.y-this.h/2, this.w/2, this.h);
            if (clicked) { this.val += increment; }
        }
    };
    Value.prototype.constrain = function(min, max) {
        this.val = constrain(this.val, min, max);
    };
    Value.prototype.getVal = function() {
        return this.val;
    };
}

// drop-down menu
function OptionMenu() {
    this.opts = [];
    this.loc = new PVector(0, 0);
    this.opened = false;
    this.txtSize = 12;
    this.longestLbl = 0;
    
    OptionMenu.prototype.addOption = function(label, vars, exe) {
        textSize(this.txtSize);
        if (textWidth(label) > this.longestLbl) { this.longestLbl = textWidth(label); }
        if (arguments.length === 3) { this.opts.push({lbl:label, exe:exe, vars:vars}); }
        else if (arguments.length === 2) { this.opts.push({lbl:label, exe:vars, vars:undefined}); }
    };
    OptionMenu.prototype.open = function(loc) {
        this.loc.set(loc);
        textSize(this.txtSize);
        this.loc.x = constrain(this.loc.x, 0, width-this.longestLbl);
        this.loc.y = constrain(this.loc.y, 0, height-(this.opts.length*(textAscent()+4)+4));
        this.opened = true;
    };
    OptionMenu.prototype.close = function() {
        this.opened = false;
    };
    OptionMenu.prototype.isOpen = function() {
        return this.opened;
    };
    OptionMenu.prototype.display = function() {
        if (this.opened) {
            textSize(this.txtSize);
            var h = textAscent()+4;
            fill(50);
            noStroke();
            rect(this.loc.x, this.loc.y, this.longestLbl+6, this.opts.length*h+4);
            textAlign(LEFT, TOP);
            for (var i = 0; i < this.opts.length; i++) {
                fill(255);
                var o = this.opts[i];
                var x = this.loc.x;
                var y = this.loc.y+(h*i);
                var w = this.longestLbl+6;
                text(o.lbl, x+2, y);
                if (mouseX > x && mouseX < x+w && mouseY > y && mouseY < y+h) {
                    fill(0, 126, 148, 100);
                    stroke(53, 132, 242);
                    strokeWeight(1);
                    rect(x, y, w, h);
                    if (clicked) {
                        this.close();
                        o.exe(o.vars);
                        break;
                    }
                }
            }
        }
    };
    OptionMenu.prototype.mouseIn = function() {
        return this.opened && mouseX > this.loc.x && mouseX < this.loc.x+this.longestLbl+6 && mouseY > this.loc.y && mouseY < this.loc.y+this.opts.length*(textAscent()+4)+4;
    };
}

var player = {
    cash: 70,
    borrowed: 0,
    interest: 0.045,
    term: 400,
    spent: 0,
    net: 70,
    amount: new Value("Amount", 0, 50, 14, new PVector(70, 220), "--------"),
    options: new OptionMenu(),
    applyDebt: function() {
        if (player.borrowed > 0) { player.cash -= player.borrowed*player.interest; }
    },
    harvestCash: function(amountOfScruptiousDoughForTheGreedyPlayer) {
        player.cash += amountOfScruptiousDoughForTheGreedyPlayer;
        player.net += amountOfScruptiousDoughForTheGreedyPlayer;
    },
    stealCash: function(greed) {
        var steal = min(greed, player.cash);
        if (player.cash < 0) { steal = 0; }
        else { player.cash -= steal; }
        return steal;
    },
    payCash: function(amount) {
        if (amount < player.cash) {
            player.cash -= amount;
            return true;
        }
        return false;
    },
    borrowCash: function(amount) {
        amount = max(0, amount);
        player.cash += amount;
        player.borrowed += amount;
    },
    payDebt: function(amount) {
        if (player.cash > 0) {
            amount = max(0, amount);
            amount = min(min(amount, player.cash), player.borrowed);
            player.borrowed -= amount;
            player.cash -= amount;
        }
    },
};
player.options.addOption("Borrow", function(){player.borrowCash(player.amount.getVal());});
player.options.addOption("Pay Debt", function(){player.payDebt(player.amount.getVal());});

// key variables
var QWERTY_KEYS = {
    // letters
    q:81, w:87, e:69, r:82, t:84, y:89, u:85, i:73, o:79, p:80, a:65, s:83, d:68, f:70, g:71, h:72, j:74, k:75, l:76, z:90, x:88, c:67, v:86, b:66, n:78, m:77, space:32,
    // numbers
    n1:49, n2:50, n3:51, n4:52, n5:53, n6:54, n7:55, n8:56, n9:57, n0:48,
    // pad numbers
    pn1: 97, pn2:98, pn3:99, pn4:100, pn5:101, pn6:102, pn7:103, pn8:104, pn9:105, pn0:96,
    // arrow pad
    up:UP, left:LEFT, down:DOWN, right:RIGHT,
    // punctuation
    comma:188, period:190, questionMark:191, exclaimationMark:49, colon:59, semicolon:59,
    // brackets
    openParenthesis:57, closeParenthesis:48, openCurlyBrace:219, closeCurlyBrace:221, openSquareBracket:219, closeSquareBracket:221, openAngleBracket:188, closeAngleBracket: 190,
    // math
    add:61, subtract:173, multiply:56, divide:191, modulus:53, power:54, equals:61, percentage:53,
    // pad math
    pAdd:107, pSubtract:109, pMultiply:106,
    // functional
    shift:16, enter:10, backspace:8, ctrl:17, alt:18, windows:157, menu:157, insert:155, home:36, pageUp:33, delete:127, end:35, pageDown:34, numLock:144, tab:undefined, capsLock:20, esc:27,
    // other
    forwardSlash:191, backSlash:220, bar:220, at:50, hashtag:51, dollar:52, upArrow:54, and:55, asterix:56, underscore:173, dash:173, curlyDash:192, tic:192,
 };
var keys = [];

// very useful functions
function complete(value, dest, speed) {
    if (value > dest-speed && value < dest+speed) { return dest; }
    return value;
}
function protectArray(array, max) {
    if (array.length > max) {
        array.splice(0, array.length-max);
    }
}
function signum(value) {
    if (value === 0) { return value; }
    return abs(value)/value;
}
function distance(p1, p2) {
    return dist(p1.x, p1.y, p2.x, p2.y);
}
function pAtan2(p1, p2) {
    return atan2(p1.y-p2.y, p1.x-p2.x);
}
function damageBase(damage) {
    baseHealth -= damage;
}
function smoothMovement(value, dest, cushion) {
    return (dest-value)/cushion;
}
function harvestCash(amountOfScruptiousDoughForGreedyPlayers) {
    player.cash += amountOfScruptiousDoughForGreedyPlayers;
}
function lastNode() {
    return nodes[nodes.length-1];
}
function setFrameRate(rate) {
    framerate = rate;
    frameRate(framerate);
}
function placeBoughtTurret() {
    if (clicked && boughtTurret !== null && mouseY < yshop) {
        turrets.add(boughtTurret);
        boughtTurret = null; // might cause null pointer
    }
}
function expandShop() {
    if (mouseY > yshop) { yshop -= 3; }
    else { yshop += 3; }
    yshop = constrain(yshop, 320, 390);
}
function displayMouseMessage() {
    if (!mouseIn) { mouseMessage = ""; }
    if (mouseMessage !== "") {
        fill(0, 0, 0, 180);
        noStroke();
        textSize(11);
        var w = textWidth(mouseMessage)+5, h = 120;
        var x = min(mouseX, width-w), y = max(mouseY-h, h);
        rect(x, y, w, h);
        textAlign(LEFT, TOP);
        fill(200);
        text(mouseMessage, x+1, y);
    }
}

// line to circle collision from Bob Lyon's "Handbook of Collisions and Interiors"
// https://www.khanacademy.org/computer-programming/handbook-of-collisions-and-interiors/5567955982876672
var isBetween = function (c, a, b) {
    return (a - c) * (b - c) <= 0;
};
var isInCircle = function (x, y, cx, cy, diam) {
    var dx = x - cx;
    var dy = y - cy;
    return dx * dx + dy * dy <= diam * diam / 4;
};
var lineCircleCollide = function (x1, y1, x2, y2, cx, cy, diam) {
    var m = (y2 - y1) / (x2 - x1);
    if (abs(m) > 1024) {
        return lineCircleCollide(y1, x1, y2, x2, cy, cx, diam);
    }
    if (isInCircle(x2, y2, cx, cy, diam)) {
        return true;
    }
    x1 -= cx;
    x2 -= cx;
    y1 -= cy;
    y2 -= cy;
    var r = diam * diam / 4;
    var k = y1 - m * x1;
    var a = (1 + m * m) / r;
    var b = 2 * m * k / r;
    var c = k * k / r - 1;
    var discrim = b * b - 4 * a * c;
    if (discrim < 0) {
        return false;
    }
    discrim = sqrt(discrim);
    a *= 2;
    return isBetween((-b - discrim) / a, x1, x2) || isBetween((-b + discrim) / a, x1, x2);
};

// graphic functions
function bank(p, sc) {
    var pallete = {
        stone: color(150),
        back_stone: color(200),
        border: color(100),
        door: color(99, 62, 25),
    };
    pushMatrix();
        translate(p.x, p.y);
        scale(sc);
        // background
        fill(pallete.back_stone);
        noStroke();
        rect(4, 20, 50-8, 30);
        // door
        stroke(pallete.door);
        strokeCap(ROUND);
        strokeWeight(10);
        line(25, 40, 25, 50);
        strokeWeight(0.5);
        stroke(0);
        line(25, 35.5, 25, 50);
        // pillars
        strokeCap(SQUARE);
        strokeWeight(5.8);
        stroke(pallete.stone);
        strokeJoin(BEVEL);
        line(10, 20, 10, 50);
        line(20, 20, 20, 50);
        line(30, 20, 30, 50);
        line(40, 20, 40, 50);
        // roof
        fill(pallete.stone);
        stroke(pallete.border);
        strokeWeight(3);
        beginShape();
            vertex(0, 20);
            vertex(8, 14);
            vertex(8, 8);
            vertex(15, 8);
            vertex(25, 0);
            vertex(50-15, 8);
            vertex(50-8, 8);
            vertex(50-8, 14);
            vertex(50, 20);
        endShape(CLOSE);
        // sign
        fill(0);
        textSize(10);
        textAlign(CENTER, BOTTOM);
        text("B", 13, 19.5);
        text("A", 21, 19.5);
        text("N", 50-21, 19.5);
        text("K", 50-13, 19.5);
        // floor
        fill(pallete.stone);
        strokeWeight(2);
        rect(2, 50, 50-4, 6);
    popMatrix();
}
function grassy(gs) {
    background(backClr);
    for (var i = 0; i < gs; i++) {
        var p = new PVector(random(0, width), random(0, height-50));
        strokeWeight(2);
        stroke(39, 133, 67, 150);
        strokeJoin(BEVEL);
        strokeCap(SQUARE);
        noFill();
        pushMatrix();
            translate(p.x, p.y);
            scale(1, 0.6);
            beginShape();
                vertex(0, 10);
                vertex(-5, 5);
                vertex(0, 6);
                vertex(-1, -1);
                vertex(3, 3);
                vertex(5, -5);
                vertex(7, 3);
                vertex(12, 2);
                vertex(10, 6);
                vertex(14, 6);
                vertex(10, 10);
            endShape();
        popMatrix();
    }
}
var cx = -2000, dx = 2000;
function cc(p, s) {
    pushMatrix();
        translate(p.x, p.y);
        scale(s);
        rotate(-10);
        arc(25, 50, 50, 120, 45, 360-45);
    popMatrix();
}
function ca(p, s) {
    pushMatrix();
        translate(p.x, p.y);
        scale(s);
        rotate(-15);
        // graphics
        arc(25, 100, 50, 220, 180, 360);
        line(0, 50, 50, 50);
    popMatrix();
}
function cs(p, s) {
    pushMatrix();
        translate(p.x, p.y);
        scale(s);
        rotate(-16);
        // graphics
        arc(25, 25, 50, 50, 90, 340);
        arc(25, 75, 50, 50, 270, 360+160);
        line(25-7, 0, 25-7, -15);
        line(25+7, 0, 25+7, -15);
        line(25-7, 100, 25-7, 100+15);
        line(25+7, 100, 25+7, 100+15);
    popMatrix();
}
function ch(p, s) {
    pushMatrix();
        translate(p.x, p.y);
        scale(s+0.1, s);
        rotate(-20);
        stroke(29, 161, 11);
        line(0, 0, 0, 35);
        line(45, 0, 45, 35);
        line(0, 100, 0, 55);
        line(45, 100, 45, 55);
        line(1, 45, 44, 45);
        noStroke();
        fill(29, 161, 11);
        triangle(-5, 35, 5, 35, 1, 50);
        triangle(-5+45, 35, 5+45, 35, 45-1, 50);
        triangle(-5, 55, 5, 55, 1, 40);
        triangle(-5+45, 55, 5+45, 55, 45-1, 40);
    popMatrix();
}
function dd(p, s) {
    pushMatrix();
        translate(p.x, p.y);
        scale(s);
        beginShape();
            vertex(0, 15);
            vertex(15, 0);
            vertex(30, 0);
            vertex(50, 25);
            vertex(50, 75);
            vertex(30, 100);
            vertex(0, 100);
            vertex(0, 15);
            vertex(15, 0);
        endShape();
    popMatrix();
}
function de(p, s) {
    pushMatrix();
        translate(p.x, p.y);
        scale(s);
        beginShape();
            vertex(50, 100);
            vertex(0, 100);
            vertex(0, 15);
            vertex(15, 0);
            vertex(50, 0);
        endShape();
        line(0, 50, 40, 50);
    popMatrix();
}
function df(p, s) {
    pushMatrix();
        translate(p.x, p.y);
        scale(s);
        beginShape();
            vertex(0, 105);
            vertex(0, 15);
            vertex(15, 0);
            vertex(50, 0);
        endShape();
        line(0, 50, 40, 50);
    popMatrix();
}
function dn(p, s) {
    pushMatrix();
        translate(p.x, p.y);
        scale(s);
        beginShape();
            vertex(0, 105);
            vertex(0, 6);
            vertex(3, 3-5);
            vertex(50, 105);
            vertex(50, -5);
        endShape();
    popMatrix();
}
function ds(p, s) {
    pushMatrix();
        translate(p.x, p.y);
        scale(s);
        beginShape();
            vertex(50, 0);
            vertex(15, 0);
            vertex(0, 15);
            vertex(0, 50);
            vertex(45, 50);
            vertex(45, 90);
            vertex(35, 100);
            vertex(0, 100);
        endShape();
    popMatrix();
}
function track(p, s) {
    pushMatrix();
        translate(p.x, p.y);
        scale(s);
        strokeWeight(3);
        stroke(0);
        noFill();
        beginShape();
            vertex(300, -138);
            vertex(320, -61);
            vertex(350, -30);
            vertex(400, 0);
            vertex(450, -10);
            vertex(480, -3);
            vertex(480, 230);
            vertex(450, 240);
            vertex(410, 235);
            vertex(375, 250);
            vertex(350, 280);
            vertex(340, 340);
        endShape();
        fill(0, 108, 250);
        stroke(0);
        strokeWeight(0.5);
        pushMatrix();
            translate(375+25/2, -80+25/2);
            rect(-25/2, -25/2, 25, 25);
            rotate(169);
            strokeWeight(5);
            line(0, 0, 25, 0);
        popMatrix();
        pushMatrix();
            translate(334, -51);
            rotate(54);
            fill(133, 78, 60);
            noStroke();
            var radius = 20;
            ellipse(0, 0, radius*2, radius*2);
            fill(255, 0, 0);
            arc(radius/3, -radius/3, radius/1.3, radius/1.6, -135, 70);
            arc(radius/3, radius/3, radius/1.3, radius/1.6, -70, 135);
        popMatrix();
        pushMatrix();
            translate(389, 244);
            fill(20, 157, 199);
            noStroke();
            ellipse(0, 0, 24, 24);
            ellipse(-32, 28, 24, 24);
            ellipse(44, -6, 24, 24);
            ellipse(90, -13, 25, 25);
        popMatrix();
        bank(new PVector(312, 300), 1);
    popMatrix();
}
function title(p, s) {
    pushMatrix();
        translate(p.x, p.y);
        scale(s);
        strokeJoin(BEVEL);
        strokeCap(SQUARE);
        stroke(0);
        strokeWeight(10);
        noFill();
        pushMatrix();
            translate(dx, 65);
            scale(0.85);
            dd(new PVector(0, 0), 1);
            de(new PVector(70, 0), 1);
            df(new PVector(140, 0), 1);
            de(new PVector(210, 0), 1);
            dn(new PVector(280, 0), 1);
            ds(new PVector(350, 0), 1);
            de(new PVector(420, 0), 1);
        popMatrix();
        stroke(29, 161, 11);
        pushMatrix();
            translate(cx, -194);
            cc(new PVector(20, 210+sin(frameCount)*3), 1);
            ca(new PVector(80, 175+sin(frameCount+20)*3), 1);
            cs(new PVector(140, 130+sin(frameCount+40)*3), 1);
            ch(new PVector(200, 100+sin(frameCount+60)*3), 1);
            strokeWeight(5);
            stroke(0);
            line(100, 367, 313, 367);
        popMatrix();
        textAlign(LEFT, TOP);
        textSize(25);
        fill(0);
        pushMatrix();
            translate(0, dx-65);
            scale(1, 0.8);
            text("GDB 2021", 280, 205);
        popMatrix();
        track(new PVector(dx-65, 0), 1);
    popMatrix();
    cx += smoothMovement(cx, -40, 10);
    dx += smoothMovement(dx, 65, 10);
}

// image loading assistant
function Imaginator(w, h, graphics) {
    this.w = w;
    this.h = h;
    this.graphics = graphics || function() {};
    this.img = null;
    
    loadQueue.push(this);
    
    Imaginator.prototype.loadGraphics = function() {
        background(0);
        background(color(0), 0);
        this.graphics(this.w, this.h);
        this.img = get(0, 0, this.w, this.h);
    };
    Imaginator.prototype.isLoaded = function() {
        return this.img !== null;
    };
    Imaginator.prototype.retrieve = function() {
        return this.img !== null ? this.img : getImage("avatars/questionmark");
    };
}
var grassImg = new Imaginator(width, height, function(w,h) { grassy(20); });
var bankImg = new Imaginator(width, height, function() {
    background(backClr);
    bank(new PVector(50, 50), 6);
    fill(200, 200, 200, 100);
    noStroke();
    rect(0, 0, width, height);
    filter(BLUR, 1.5);
});

// scene manager
function SceneManager() {
    this.scenes = {};
    this.access = null;
    this.cur = null;
    this.destination = null;
    
    this.alpha = 0;
    this.fadeSpeed = 7;
    
    SceneManager.prototype.add = function(access, scene) {
        this.scenes[access] = {func:scene, btns:[]};
    };
    SceneManager.prototype.set = function(access) {
        this.destination = access;
    };
    SceneManager.prototype.setStart = function(access) {
        this.cur = this.scenes[access] || null;
    };
    SceneManager.prototype.run = function() {
        if (this.cur !== null) { this.cur.func(); }
        else { throw{message:"Set the scene before running"}; }
        for (var i = 0; i < this.cur.btns.length; i++) {
            var b = this.cur.btns[i];
            b.display();
            b.onContact();
            b.click();
        }
        this.transition();
    };
    SceneManager.prototype.click = function() {
        for (var i = 0; i < this.cur.btns.length; i++) {
            var b = this.cur.btns[i];
            b.click();
        }
    };
    SceneManager.prototype.is = function(access) {
        return this.access === access;
    };
    SceneManager.prototype.transition = function() {
        if (this.destination !== null) {
            fill(color(0), this.alpha);
            noStroke();
            rect(0, 0, width, height);
            this.alpha = constrain(this.alpha+this.fadeSpeed, -1, 255);
            if (this.alpha >= 255) {
                this.fadeSpeed *= -1;
                this.cur = this.scenes[this.destination];
            }
            if (this.alpha < 0) {
                this.alpha = 0;
                this.fadeSpeed *= -1;
                this.destination = null;
            }
        }
    };
    SceneManager.prototype.addButton = function(access, btn) {
        this.scenes[access].btns.push(btn);
    };
}
var scenes = new SceneManager();

// collision and reaction box
function CollisionBox(loc, dem, onCollision) {
    this.loc = loc;
    this.dem = dem;
    this.onCollision = onCollision || function() {};
    this.isCollided = false;
    
    CollisionBox.prototype.collide = function(point, args) {
        if (!this.isCollided && point.x > this.loc.x && point.x < this.loc.x+this.dem.x && point.y > this.loc.y && point.y < this.loc.y+this.dem.y) {
            this.isCollided = true;
            this.onCollision(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5]);
        }
    };
    CollisionBox.prototype.reset = function() {
        this.isCollided = false;
    };
    CollisionBox.prototype.notCollide = function(point) {
        var a = point.x > this.loc.x && point.x < this.loc.x+this.dem.x && point.y > this.loc.y && point.y < this.loc.y+this.dem.y;
        return !a;
    };
    CollisionBox.prototype.display = function(g) {
        if (g === undefined) {
            fill(230);
            stroke(0);
            strokeWeight(2);
            rect(this.loc.x, this.loc.y, this.dem.x, this.dem.y, 2);
        }
        else {
            g(this.loc, this.dem);
        }
    };
    CollisionBox.prototype.getCenter = function() {
        return new PVector(this.loc.x+this.dem.x/2, this.loc.y+this.dem.y/2);
    };
}

// particle system
var particle = function(con){
    this.x = con.x;
    this.y = con.y;
    this.fs = con.f || 10;
    this.num = con.num;
    if(this.num === undefined){
        this.num = floor(random(50, 100));
    }
    this.pars = new LinkedList();
    this.col = con.col;
    this.gra = con.gra;
    this.sMax = con.s;
    if(this.sMax === undefined){
        this.sMax = 5;
    }
    this.life = con.life;
    if(this.life === undefined){
        this.life = 200;
    }
    this.fade = 255;
    this.r = con.r;
    for(var i = 0; i < this.num; i++){
        if(this.col !== undefined){
            this.pars.add({x:this.x, y:this.y, xs:random(1, 2), ys:random(1, 2), s:random(2, this.sMax), col:this.col[floor(random(0, this.col.length))], life:random(this.life, this.life + 20), r:0, rs:random(-4, 4), f:this.fade});
        }
    }
};
particle.prototype.draw = function() {
    var spl = true;
    this.pars.stream(function(p, i, n) {
        fill(p.col, p.f);
        noStroke();
        pushMatrix();
        translate(p.x, p.y);
        rotate(p.r);
        this.gra(0, 0, p.s);
        popMatrix();
        p.x += cos(random(this.r - 65, this.r + 65)) * p.xs;
        p.y += sin(random(this.r - 65, this.r + 65)) * p.ys;
        p.r += p.rs;
        p.life--;
        if(p.life <= 0){
            p.f-=this.fs;
        }
        if(p.f < 0){
            trash.add(n);
        }
    }.bind(this));
    if(this.pars.size() <= 0){
        return true;
    }
};

// node class
function Node(x, y) {
    this.pos = new PVector(x, y);
    this.prev = null;
    this.next = null;
    
    if (nodes.length > 0) {
        this.prev = nodes[nodes.length-1];
        nodes[nodes.length-1].next = this;
    }
    
    nodes.push(this);
    
    Node.prototype.display = function() {
        if (this.next !== null) {
            stroke(0);
            strokeWeight(2);
            line(this.pos.x, this.pos.y, this.next.pos.x, this.next.pos.y);
        }
    };
    Node.prototype.getPos = function() {
        return this.pos;
    };
    Node.prototype.arrivedAt = function(e) {
        return this.pos.x === e.pos.x && this.pos.y === e.pos.y;
    };
    Node.prototype.getNext = function() {
        return this.next;
    };
    Node.prototype.getPrev = function() {
        return this.prev;
    };
}
//[
new Node(0, 0);
new Node(30, 30);
new Node(30, 350);
new Node(200, 350);
new Node(350, 200);
new Node(200, 50);
new Node(375, 30);
//]

// bullet class
function Bullet(pos, vel, damage) {
    this.pos = pos;
    this.vel = vel;
    this.damage = damage;
    this.remove = false;
    
    bullets.add(this);
    
    Bullet.prototype.display = function() {
        strokeCap(SQUARE);
        strokeWeight(constrain(this.damage*0.2, 1, 5));
        stroke(0);
        line(this.pos.x, this.pos.y, this.pos.x-this.vel.x*1.5, this.pos.y-this.vel.y*1.5);
    };
    Bullet.prototype.move = function() {
        this.pos.add(this.vel);
    };
    Bullet.prototype.collide = function(e) {
        return lineCircleCollide(this.pos.x, this.pos.y, this.pos.x-this.vel.x, this.pos.y-this.vel.y, e.pos.x, e.pos.y, e.radius*2);
    };
    Bullet.prototype.onCollision = function(e) {
        e.subHealth(this.damage);
        this.remove = true;
    };
    Bullet.prototype.purge = function() {
        return this.remove || this.pos.x < -50 || this.pos.x > width+50 || this.pos.y < -50 || this.pos.y > height+50;
    };
}
function Missle(pos, vel, damage, target) {
    // home in bullet, untested
    Bullet.call(this, pos, vel, damage);
    this.target = target;
    this.speed = dist(0, 0, vel.x, vel.y);
    
    Missle.prototype.display = function() {
        strokeCap(SQUARE);
        strokeWeight(constrain(this.damage*0.2, 1, 5));
        stroke(0);
        line(this.pos.x, this.pos.y, this.pos.x-this.vel.x*1.5, this.pos.y-this.vel.y*1.5);
    };
    Missle.prototype.move = function() {
        var angle = pAtan2(this.target.pos, this.pos);
        var velo = new PVector(cos(angle)*this.speed, sin(angle)*this.speed);
        this.pos.add(velo);
    };
    Missle.prototype.purge = function() {
        return this.remove || this.pos.x < -50 || this.pos.x > width+50 || this.pos.y < -50 || this.pos.y > height+50 || dist(this.pos.x, this.pos.y, this.target.pos.x, this.target.pos.y) < this.target.radius/2;
    };
}
Missle.prototype = Object.create(Bullet.prototype);

function Cash(pos, value, vel, angle) {
    this.pos = new PVector();
    this.pos.set(pos);
    this.value = value || 1;
    
    this.vel = vel || random(-5, 5);
    this.angle = angle || random(0, 360);
    this.rotation = random(0, 360);
    this.friction = 0.26;
    this.alpha = 1000;
    this.remove = false;
    
    cashList.add(this);
    
    Cash.prototype.display = function() {
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(this.rotation);
            fill(0, 168, 14, min(255, this.alpha));
            stroke(0, 99, 17, min(255, this.alpha));
            strokeWeight(2);
            rect(-8, -4, 16, 8);
        popMatrix();
        this.alpha--;
    };
    Cash.prototype.move = function() {
        this.pos.add(cos(this.angle)*this.vel, sin(this.angle)*this.vel);
        this.rotation += this.vel;
        if (this.vel !== 0) { this.vel = complete(this.vel-(this.friction*signum(this.vel)), 0, this.friction); }
    };
    Cash.prototype.hover = function(point) {
        if (distance(point, this.pos) < 5) {
            textSize(11);
            fill(0);
            textAlign(LEFT, BOTTOM);
            text("$"+this.value, point.x, point.y);
        }
    };
    Cash.prototype.purge = function() {
        return this.remove || this.alpha <= 0;
    };
}

// turret classes
function Turret(pos) {
    this.pos = pos || new PVector(0, 0);
    this.barrelAngle = 0;
    this.swivelSpeed = 4;
    this.target = null;
    this.remove = false;
    this.collectionRange = 10;
    this.movers = [];
    this.moverIndex = 0;
    
    // options
    this.name = "Normal";
    this.range = 100;
    this.cashPullRange = 0;
    this.size = 25;
    this.rate = 7;
    this.bulletVel = 7;
    this.bulletDamage = 10;
    this.accuracy = 3;
    this.shots = 1;
    this.cost = 100;
    this.maxMovers = 0;
    this.moveSpeed = 1;
    
    this.shooting = false;
    this.barrelLength = this.size;
    this.particles = new LinkedList();
    
    // menu
    this.menu = new OptionMenu();
    this.menu.addOption("View Stats", this, function(t) { turretSelected = t; scenes.set("turret stats"); });
    this.menu.addOption("Upgrade", this, function(t) { turretSelected = t; scenes.set("turret upgrades"); });
    this.menu.addOption("Program", this, function(t) { turretSelected = t; scenes.set("turret editor"); });
    this.menu.addOption("Remove", this, function(t) { t.remove = true; });
    
    // coding
    this.targetingAlgorithm = "closest";
    this.targetMenu = new OptionMenu();
    this.targetMenu.addOption("Closest", this, function(t){t.setAlgorithm("closest");});
    this.targetMenu.addOption("Most Damaging", this, function(t){t.setAlgorithm("most damage");});
    this.targetMenu.addOption("Oldest", this, function(t){t.setAlgorithm("oldest");});
    this.targetMenu.addOption("Fastest", this, function(t){t.setAlgorithm("fastest");});
    this.targetMenu.addOption("Slowest", this, function(t){t.setAlgorithm("slowest");});
    this.targetMenu.addOption("High Reward", this, function(t){t.setAlgorithm("high reward");});
    this.targetMenu.addOption("Low Health", this, function(t){t.setAlgorithm("low health");});
    
    this.upIndex = 0;
    this.upgradeStats = "";
    this.upgradeBtn = new CollisionBox(new PVector(200-100, 150), new PVector(200, 60), function(t) { if (clicked) { t.upgradeStats = t.upgrades[t.upIndex](player.cash); }});
    this.upgrades = [
        function(c) {
            return this.calculateUpgrade(50, c, "Stat Boost!\nbuy for $", function() {
                this.range += 50;
                this.bulletDamage += 2;
                this.accuracy += 1;
                return "+50 range\n+2 damage\n+1 accuracy";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(undefined, undefined, "Upgrades Maxed Out!", function() {
                return "";
            }.bind(this));
        }.bind(this),
    ];
    
    Turret.prototype.findTarget = function(es) {
        // finds an appropriate enemy target
        this.target = null;
        es.stream(function(e) {
            if (this.target === null && distance(this.pos, e.pos) <= this.range) { this.target = e; }
            else {
                if (this.target === e || distance(this.pos, e.pos) > this.range) {}
                else {
                    this.target = this.targetMode(this.target, e);
                    if (distance(this.pos, this.target.pos) > this.range) { this.target = null; }
                }
            }
        }.bind(this));
    };
    Turret.prototype.targetMode = function(t, e) {
        var algorithm;
        var algs = {
            "closest":this.isClosest(t, e),
            "most damage":this.isMostDamaging(t, e),
            "oldest":this.isOldest(t, e),
            "fastest":this.isFastest(t, e),
            "slowest":this.isSlowest(t, e),
            "high reward":this.isHighestReward(t, e),
            "low health":this.isLowestHealth(t, e),
        };
        algorithm = algs[this.targetingAlgorithm];
        if (e.selected || algorithm === undefined) { algorithm = e; }
        if (t.selected) { algorithm = t; }
        return algorithm;
    };
    Turret.prototype.isClosest = function(t, e) {
        // returns the closest enemy
        if (distance(this.pos, e.pos) < distance(this.pos, t.pos)) { return e; }
        return t;
    };
    Turret.prototype.isMostDamaging = function(t, e) {
        // returns the most damaging enemy
        if (e.brawny > t.brawny) { return e; }
        return t;
    };
    Turret.prototype.isOldest = function(t, e) {
        // returns the oldest enemy
        if (e.age > t.age) { return e; }
        return t;
    };
    Turret.prototype.isFastest = function(t, e) {
        // returns the fastest enemy
        if (e.speed > t.speed) { return e; }
        return t;
    };
    Turret.prototype.isSlowest = function(t, e) {
        if (e.speed < t.speed) { return e; }
        return t;
    };
    Turret.prototype.isHighestReward = function(t, e) {
        if (e.cashHogged > t.cashHogged) { return e; }
        return t;
    };
    Turret.prototype.isLowestHealth = function(t, e) {
        if (e.health < t.health) { return e; }
        return t;
    };
    
    Turret.prototype.displayBase = function() {
        // display the base of the turret
        fill(0, 108, 250);
        stroke(0);
        strokeWeight(0.5);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rect(-this.size/2, -this.size/2, this.size, this.size);
        popMatrix();
    };
    Turret.prototype.displayBarrel = function() {
        // display the barrel of the turret
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(this.barrelAngle);
            strokeCap(SQUARE);
            stroke(0);
            strokeWeight(5);
            if(frameCount % this.rate === 0 && this.shooting){
                this.barrelLength = this.size / 3;
            }
            if(this.barrelLength < this.size){
                this.barrelLength += (1000-this.rate)/300;
            }
            if(this.barrelLength > this.size){
                this.barrelLength = this.size;
            }
            line(0, 0, this.barrelLength, 0);
            fill(0);
            rect(-4, -4, 8, 8);
        popMatrix();
    };
    Turret.prototype.displayRange = function() {
        // display the range indicator
        noFill();
        stroke(0, 0, 0, 100);
        strokeWeight(0.3);
        ellipse(this.pos.x, this.pos.y, this.range*2, this.range*2);
    };
    Turret.prototype.displaySmoke = function(){
        this.particles.stream(function(p, i, n) {
            if(p.draw()){ trash.add(n); }
        });
    };
    Turret.prototype.swivel = function() {
        // swivel the barrel to match the aiming direction
        if (this.target !== null) { this.barrelAngle = pAtan2(this.target.pos, this.pos); }
    };
    Turret.prototype.calculateBullet = function() {
        // calculates the characteristics of a bullet
        var pos = new PVector();
        pos.set(this.pos);
        var angle = this.barrelAngle+random(-this.accuracy, this.accuracy);
        var vel = new PVector(cos(angle)*this.bulletVel, sin(angle)*this.bulletVel);
        pos.add(vel);
        return {pos:pos, angle:angle, vel:vel, damage:this.bulletDamage, target:this.target};
    };
    Turret.prototype.shoot = function() {
        // creates a new bullet with rate based on frameCount
        if (frameCount%this.rate === 0 && this.target !== null) {
            this.particles.add(new particle({x:this.pos.x + cos(this.barrelAngle) * this.size, y:this.pos.y + sin(this.barrelAngle) * this.size, num:2, col:[color(255, 120, 36), color(110, 103, 91)], gra:function(x, y, s){
                ellipse(x, y, 4, 4);
            }, life:4, r:this.barrelAngle}));
            for (var i = 0; i < this.shots; i++) {
                var b = this.calculateBullet();
                new Bullet(b.pos, b.vel, b.damage);
            }
        }
    };
    
    Turret.prototype.center = function() {
        return new PVector(this.pos.x+this.size/2, this.pos.y+this.size/2);
    };
    Turret.prototype.addFirstMover = function() {
        if (this.movers.length === 0 && this.movers.length < this.maxMovers) { this.movers.push(new PVector(this.pos.x+this.size/2, this.pos.y+this.size/2)); }
    };
    Turret.prototype.addMover = function(p) {
        if (this.movers.length < this.maxMovers) { this.movers.push(p); }
    };
    Turret.prototype.move = function() {
        if (this.movers.length > 0) {
            var p = this.movers[this.moverIndex];
            var angle = pAtan2(p, this.pos);
            var speed = this.moveSpeed;
            var movement = new PVector(cos(angle)*speed, sin(angle)*speed);
            this.pos.set(complete(this.pos.x+movement.x, p.x, movement.x), complete(this.pos.y+movement.y, p.y, movement.y));
            if (this.pos.x === p.x && this.pos.y === p.y) {
                this.moverIndex++;
                if (this.moverIndex >= this.movers.length) { this.moverIndex = 0; }
            }
        }
    };
    
    Turret.prototype.collectCash = function(c) {
        if (distance(this.pos, c.pos) < this.cashPullRange) {
            c.pos.x += smoothMovement(c.pos.x, this.pos.x, 10);
            c.pos.y += smoothMovement(c.pos.y, this.pos.y, 10);
        }
        if (distance(this.pos, c.pos) < this.collectionRange) {
            c.remove = true;
            player.harvestCash(c.value);
        }
    };
    
    Turret.prototype.purge = function() {
        return this.remove;
    };
    
    Turret.prototype.displayMenu = function() {
        if (!this.menu.isOpen() && this.mouseIn()) { this.menu.open(this.pos); }
        else if (this.menu.isOpen() && !this.mouseIn() && !this.menu.mouseIn()) { this.menu.close(); }
        this.menu.display();
    };
    Turret.prototype.setAlgorithm = function(alg) {
        this.targetingAlgorithm = alg;
    };
    
    Turret.prototype.mouseHover = function() {
        if (this.mouseIn()) {
            mouseMessage = this.name+
                "\nrange:  "+this.range+
                "\nrate:   "+this.rate+
                "\nspeed:  "+this.bulletVel+
                "\ndamage: "+this.bulletDamage+
                "\nshots:  "+this.shots+
                "\nnodes:  "+this.maxMovers+
                "\nshoots: bullets"+
                "\n$"+this.cost;
        }
    };
    Turret.prototype.mouseIn = function() {
        return mouseX > this.pos.x-this.size/2 && mouseX < this.pos.x+this.size/2 && mouseY > this.pos.y-this.size/2 && mouseY < this.pos.y+this.size/2;
    };
    Turret.prototype.displayInShop = function() {
        this.barrelAngle = 270;
        this.displayBase();
        this.displayBarrel();
    };
    Turret.prototype.buy = function() {
        if (player.cash >= this.cost && clicked && this.mouseIn()) {
            player.cash -= this.cost;
            boughtTurret = this.clone(new PVector(mouseX, mouseY));
        }
    };
    Turret.prototype.attach = function(loc) {
        this.pos.set(loc);
    };
    
    Turret.prototype.calculateUpgrade = function(cost, c, prefix, onUp) {
        if (c !== undefined && cost !== undefined) {
            if (c >= cost) {
                this.upIndex++;
                player.payCash(cost);
                return onUp();
            }
            else { return "not enough cash!"; }
        }
        return prefix+(cost !== undefined ? cost : "");
    };
    
    Turret.prototype.clone = function(loc) {
        return new Turret(loc);
    };
}
function Sniper(pos) {
    Turret.call(this, pos);
    this.name = "Sniper";
    this.range = 300;
    this.bulletVel = 20;
    this.rate = 70;
    this.bulletDamage = 30;
    this.accuracy = 0.1;
    this.barrelLength = this.size * 1.2;
    this.cost = 120;
    this.upgrades = [
        function(c) {
            return this.calculateUpgrade(30, c, "Tight Bore!\nbuy for $", function() {
                this.accuracy -= 0.1;
                return "-0.1 accuracy";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(95, c, "Hollow Points!\nbuy for $", function() {
                this.bulletDamage += 3;
                return "+3 damage";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(250, c, "Splinter Rounds!\nbuy for $", function() {
                this.shots++;
                this.bulletVel += 3;
                return "+1 shots\n+3 bullet speed";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(undefined, undefined, "Maxed Out!", function() {
                return "";
            }.bind(this));
        }.bind(this),
    ];
    
    Sniper.prototype.displayBase = function() {
        fill(250, 133, 0);
        stroke(0);
        strokeWeight(0.5);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rect(-this.size/2, -this.size/2, this.size, this.size);
        popMatrix();
    };
    Sniper.prototype.displayBarrel = function() {
        // display the barrel of the turret
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(this.barrelAngle);
            strokeCap(SQUARE);
            stroke(0);
            strokeWeight(5);
            if(frameCount % this.rate === 0 && this.shooting){
                this.barrelLength = this.size / 3;
            }
            if(this.barrelLength < this.size){
                this.barrelLength += (1000-this.rate)/300;
            }
            if(this.barrelLength > this.size){
                this.barrelLength = this.size * 1.2;
            }
            quad(0, -4, 0, 4, this.barrelLength, -1, this.barrelLength, 1);
            noStroke();
            fill(0);
            rect(-8, -8, 16, 16);
        popMatrix();
    };
    
    Sniper.prototype.clone = function(loc) {
        return new Sniper(loc);
    };
}
Sniper.prototype = Object.create(Turret.prototype);
function Shotgun(pos) {
    Turret.call(this, pos);
    this.name = "Shotgun";
    this.shots = 7;
    this.accuracy = 10;
    this.rate = 40;
    this.bulletDamage = 5;
    this.cost = 120;
    this.upgrades = [
        function(c) {
            return this.calculateUpgrade(50, c, "Higher Gauge!\nbuy for $", function() {
                this.accuracy += 5;
                this.bulletDamage -= 1;
                this.shots += 3;
                return "+5 accuracy\n-1 damage\n+3 shots";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(100, c, "Auto Chamber!\nbuy for $", function() {
                this.rate -= 10;
                return "-5 fire rate";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(150, c, "Cash Vac!\nbuy for $", function() {
                this.cashPullRange += 30;
                return "+30 cash collection range";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(undefined, undefined, "Upgrades Maxed Out!", function() {
                return "";
            }.bind(this));
        }.bind(this),
    ];
    
    Shotgun.prototype.displayBase = function() {
        fill(0, 250, 71);
        stroke(0);
        strokeWeight(0.5);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rect(-this.size/2, -this.size/2, this.size, this.size);
        popMatrix();
    };
    Shotgun.prototype.displayBarrel = function() {
        // display the barrel of the turret
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(this.barrelAngle);
            strokeCap(SQUARE);
            stroke(0);
            strokeWeight(5);
            if(frameCount % this.rate === 0 && this.shooting){
                this.barrelLength = this.size / 3;
            }
            if(this.barrelLength < this.size){
                this.barrelLength += (1000-this.rate)/300;
            }
            if(this.barrelLength > this.size){
                this.barrelLength = this.size;
            }
            noStroke();
            fill(0);
            quad(0, -7, 0, 7, this.barrelLength, 3, this.barrelLength, -3);
            ellipse(0, 0, 14, 17);
        popMatrix();
    };
    
    Shotgun.prototype.clone = function(loc) {
        return new Shotgun(loc);
    };
}
Shotgun.prototype = Object.create(Turret.prototype);
function Gattling(pos) {
    Turret.call(this, pos);
    this.name = "Gattling";
    this.rate = 3;
    this.range = 75;
    this.accuracy = 20;
    this.cost = 300;
    this.upgrades = [
        function(c) {
            return this.calculateUpgrade(200, c, "Ready Engine!\nbuy for $", function() {
                this.rate += 3;
                this.bulletDamage -= 0.5;
                return "+3 fire rate\n-0.5 damage\nturret ready for big upgrades";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(300, c, "Overclocking!\nbuy for $", function() {
                this.rate -= 3;
                this.bulletDamage += 1.5;
                this.bulletVel += 1;
                return "-3 fire rate\n+1.5 damage\n+1 bullet speed";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(450, c, "Super Boost!\nbuy for $", function() {
                this.rate -= 1;
                this.bulletDamage += 0.5;
                return "-1 fire rate\n+0.5 damage";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(undefined, undefined, "Upgrades Maxed Out!", function() {
                return "";
            }.bind(this));
        }.bind(this),
    ];
    
    Gattling.prototype.displayBase = function() {
        fill(164, 44, 219);
        stroke(0);
        strokeWeight(0.5);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rect(-this.size/2, -this.size/2, this.size, this.size);
        popMatrix();
    };
    Gattling.prototype.displayBarrel = function() {
        // display the barrel of the turret
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(this.barrelAngle);
            strokeCap(SQUARE);
            stroke(0);
            strokeWeight(5);
            if(frameCount % this.rate === 0 && this.shooting){
                this.barrelLength = this.size / 3;
            }
            if(this.barrelLength < this.size){
                this.barrelLength += (1000-this.rate)/300;
            }
            if(this.barrelLength > this.size){
                this.barrelLength = this.size;
            }
            line(0, 0, this.barrelLength, 0);
            noStroke();
            fill(0);
            rect(this.size / 4, -6, 8, 12);
            quad(3, -4, 3, 4, -5, 9, -5, -9);
            ellipse(-5, 0, 6, 18);
        popMatrix();
    };
    
    Gattling.prototype.clone = function(loc) {
        return new Gattling(loc);
    };
}
Gattling.prototype = Object.create(Turret.prototype);
function Mortor(pos) {
    Turret.call(this, pos);
    this.name = "Mortor";
    this.bulletVel = 3;
    this.bulletDamage = 200;
    this.rate = 180;
    this.range = 300;
    this.size *= 1.5;
    this.pump = 0;
    this.cost = 200;
    
    Mortor.prototype.displayBase = function() {
        fill(217, 46, 46);
        stroke(0);
        strokeWeight(0.5);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rect(-this.size/2, -this.size/2, this.size, this.size);
        popMatrix();
    };
    Mortor.prototype.displayBarrel = function() {
        // display the barrel of the turret
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(this.barrelAngle);
            strokeCap(SQUARE);
            stroke(0);
            strokeWeight(8);
            if(frameCount % this.rate === 0 && this.shooting){
                this.barrelLength = this.size / 3;
            }
            if(this.barrelLength < this.size){
                this.barrelLength += (1000-this.rate)/300;
            }
            if(this.barrelLength > this.size){
                this.barrelLength = this.size;
            }
            line(5, 0, this.barrelLength - 4, 0);
            noStroke();
            fill(0);
            rect(this.barrelLength - 5, -5, 6, 10);
            noFill();
            strokeWeight(2);
            stroke(0);
            rect(-12, -12, 24, 24);
            line(7, -12, 7, 12);
            line(-12, 0, 7, 0);
            if(frameCount % this.rate === 0 && this.shooting){
                this.pump = 16;
            }
            if(this.pump > 0){
                this.pump -= 0.1;
            }
            if(this.pump < 0){
                this.pump = 0;
            }
            pushStyle();
                rectMode(CENTER);
                noStroke();
                fill(0);
                rect(-9 + this.pump, 0, 7, 10);
            popStyle();
        popMatrix();
    };
    
    Mortor.prototype.clone = function(loc) {
        return new Mortor(loc);
    };
}
Mortor.prototype = Object.create(Turret.prototype);
function Bomb(pos) {
    Turret.call(this, pos);
    this.name = "Bomber";
    this.bulletVel = 3;
    this.bulletDamage = 2;
    this.rate = 25;
    this.range = 50;
    this.accuracy = 180;
    this.shots = 25;
    this.cost = 300;
    this.upgrades = [
        function(c) {
            return this.calculateUpgrade(50, c, "Inhancer!\nbuy for $", function() {
                this.shots += 10;
                return "+10 shots";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(150, c, "Full Blast!\nbuy for $", function() {
                this.shots += 10;
                this.range += 50;
                return "+10 shots\n+10 range";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(250, c, "Improved Reset!\nbuy for $", function() {
                this.rate -= 5;
                return "-5 fire rate";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(400, c, "Wheels!\nbuy for $", function() {
                this.maxMovers += 5;
                this.bulletDamage += 0.5;
                return "+5 move nodes\n+0.5 damage";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(undefined, undefined, "Upgrades Maxed Out!", function() {
                return "";
            }.bind(this));
        }.bind(this),
    ];
    
    Bomb.prototype.displayBase = function() {
        fill(230, 230, 0);
        stroke(0);
        strokeWeight(0.5);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rect(-this.size/2, -this.size/2, this.size, this.size);
            if(frameCount % this.rate === 0 && this.shooting){
                this.barrelLength = 0;
            }
            if(this.barrelLength < 8){
                this.barrelLength += 8/this.rate;
            }
            if(this.barrelLength > 8){
                this.barrelLength = 8;
            }
            for(var i = 0; i < 360; i += 360 / 15){
                pushMatrix();
                    rotate(i);
                    noStroke();
                    fill(150);
                    rect(3, -1, 8, 2);
                    fill(0);
                    rect(3, -1, this.barrelLength, 2);
                popMatrix();
            }
            stroke(150);
            strokeWeight(2);
            noFill();
            ellipse(0, 0, 20, 20);
            for(var i = 0; i < 360; i += 360 / 3){
                pushMatrix();
                    rotate(i + 10);
                    line(0, 0, 11, 0);
                popMatrix();
            }
        popMatrix();
    };
    Bomb.prototype.displayBarrel = function() {};
    
    Bomb.prototype.clone = function(loc) {
        return new Bomb(loc);
    };
}
Bomb.prototype = Object.create(Turret.prototype);
function Launcher(pos) {
    Turret.call(this, pos);
    this.name = "Launcher";
    this.bulletVel = 6;
    this.bulletDamage = 10;
    this.rate = 13;
    this.range = 150;
    this.cost = 200;
    this.size += 1.5;
    this.upgrades = [
        function(c) {
            return this.calculateUpgrade(100, c, "Afterburners!\nbuy for $", function() {
                this.bulletVel++;
                this.bulletDamage += 2;
                return "+1 bullet speed\n+2 damage";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(180, c, "Shatter Tips!\nbuy for $", function() {
                this.rate -= 2;
                this.bulletDamage += 2;
                return "-2 fire rate\n+2 damage";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(350, c, "Duel Launching!\nbuy for $", function() {
                this.shots++;
                return "+1 shots";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(undefined, undefined, "Upgrades Maxed Out!", function() {
                return "";
            }.bind(this));
        }.bind(this),
    ];
    
    Launcher.prototype.displayBase = function() {
        fill(143, 143, 143);
        stroke(0);
        strokeWeight(0.5);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            var off = 1.5;
            rect(-this.size/2, -this.size/2, this.size, this.size);
        popMatrix();
    };
    Launcher.prototype.displayBarrel = function() {
        // display the barrel of the turret
        pushMatrix();
            translate(this.pos.x+0.5, this.pos.y+0.5);
            rotate(this.barrelAngle);
            if(frameCount % this.rate === 0 && this.shooting){
                this.barrelLength = this.size / 3;
            }
            if(this.barrelLength < this.size){
                this.barrelLength += (1000-this.rate)/300;
            }
            if(this.barrelLength > this.size){
                this.barrelLength = this.size;
            }
            for(var f = 1, i = f, j = 0; i > 0; i -= f/5, j += 50){
                pushMatrix();
                    scale(i);
                    strokeCap(SQUARE);
                    stroke(j);
                    strokeWeight(7);
                    line(0, 0, this.barrelLength + 8, 0);
                    fill(j);
                    rect(-7, -7, 14, 14);
                popMatrix();
            }
        popMatrix();
    };
    Launcher.prototype.shoot = function() {
        // creates a new bullet with rate based on frameCount
        if (frameCount%this.rate === 0 && this.target !== null) {
            for (var i = 0; i < this.shots; i++) {
                var b = this.calculateBullet();
                new Missle(b.pos, b.vel, b.damage, b.target);
            }
        }
    };
    Launcher.prototype.mouseHover = function() {
        if (this.mouseIn()) {
            mouseMessage = this.name+
                "\nrange:  "+this.range+
                "\nrate:   "+this.rate+
                "\nspeed:  "+this.bulletVel+
                "\ndamage: "+this.bulletDamage+
                "\nshots:  "+this.shots+
                "\nnodes:  "+this.maxMovers+
                "\nshoots: missles"+
                "\n$"+this.cost;
        }
    };
    
    Launcher.prototype.clone = function(loc) {
        return new Launcher(loc);
    };
}
Launcher.prototype = Object.create(Turret.prototype);
function Sweeper(pos) {
    Turret.call(this, pos);
    this.name = "Sweeper";
    this.bulletVel = 10;
    this.bulletDamage = 8;
    this.rate = 18;
    this.range = 0;
    this.maxMovers = 3;
    this.cashPullRange = 60;
    this.cost = 70;
    this.addFirstMover();
    this.upgrades = [
        function(c) {
            return this.calculateUpgrade(60, c, "Extra Rails!\nbuy for $", function() {
                this.maxMovers++;
                return "+1 path node";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(130, c, "Upgrade for $", function() {
                this.range = 80;
                Sweeper.prototype.displayBarrel = function() {
                    // display the barrel of the turret
                    pushMatrix();
                        translate(this.pos.x, this.pos.y);
                        rotate(this.barrelAngle);
                        strokeCap(SQUARE);
                        stroke(0);
                        strokeWeight(5);
                        if(frameCount % this.rate === 0 && this.shooting){
                            this.barrelLength = this.size / 3;
                        }
                        if(this.barrelLength < this.size){
                            this.barrelLength += (1000-this.rate)/300;
                        }
                        if(this.barrelLength > this.size){
                            this.barrelLength = this.size;
                        }
                        line(0, 0, this.barrelLength, 0);
                        fill(0);
                        rect(-4, -4, 8, 8);
                    popMatrix();
                };
                return "shooting enabled!\n+80 range";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(200, c, "Engine Lift!\nbuy for $", function() {
                this.cashPullRange *= 2;
                this.moveSpeed *= 2;
                return "x2 cash collection range\nx2 speed";
            }.bind(this));
        }.bind(this),
        function(c) {
            return this.calculateUpgrade(undefined, undefined, "Maxed Out!", function() {
                return "";
            }.bind(this));
        }.bind(this),
    ];
    
    Sweeper.prototype.displayBase = function() {
        fill(255, 255, 255);
        stroke(0);
        strokeWeight(0.5);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rect(-this.size/2, -this.size/2, this.size, this.size);
        popMatrix();
    };
    Sweeper.prototype.displayBarrel = function() {};
    Sweeper.prototype.clone = function(loc) {
        return new Sweeper(loc);
    };
}
Sweeper.prototype = Object.create(Turret.prototype);

// main enemy class
function Enemy() {
    this.curNode = nodes[0]; // set to first node
    this.pos = new PVector();
    this.pos.set(this.curNode.pos);
    this.reachedFinal = false;
    this.age = 0;
    this.selected = false;
    this.remove = false;
    this.forward = true;
    
    // options
    this.speed = 2;
    this.health = 100;
    this.priority = 0;
    this.radius = 10;
    this.remove = false;
    this.brawny = 50;
    this.cashHogged = 10;
    this.name = "???";
    this.description = "???";
    
    this.eyeCol = [color(0), color(150), color(0, 0, 200), color(200, 0, 0), color(0, 200, 0), color(0, 200, 200), color(0, 100, 0)][floor(random(0, 7))];
    this.offBlink = random(0, 100);
    
    Enemy.prototype.display = function() {
        // diplay the enemy
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            var a = this.curNode.pos;
            rotate(pAtan2(a, this.pos));
            fill(200, 0, 0);
            noStroke();
            ellipse(0, 0, this.radius*2, this.radius*2);
            this.blink = constrain((sin((frameCount + this.offBlink) * 3) * 44) + 40, 0, 3);
            fill(255);
            ellipse(this.radius/2, -this.radius/2, 2, this.blink);
            ellipse(this.radius/2, this.radius/2, 2, this.blink);
            fill(this.eyeCol);
            ellipse(this.radius/2, -this.radius/2, 1, this.blink/2);
            ellipse(this.radius/2, this.radius/2, 1, this.blink/2);
        popMatrix();
    };
    Enemy.prototype.displayAsSelected = function() {
        if (this.selected) {
            stroke(255, 0, 0);
            strokeWeight(3);
            noFill();
            ellipse(this.pos.x, this.pos.y, this.radius*2+5, this.radius*2+5);
        }
    };
    Enemy.prototype.setNext = function() {
        // find the next node when reaching the current node
        if (this.curNode.arrivedAt(this)) {
            if (this.curNode.getNext() === null) {
                if (this.forward) {
                    var cashSegment = min(this.brawny, player.cash);
                    this.cashHogged += player.stealCash(cashSegment/2);
                    player.stealCash(cashSegment/2);
                }
                this.forward = false;
            }
            else if (this.curNode.getPrev() === null) {
                if (!this.forward) { this.cashHogged = 0; }
                this.forward = true;
            }
            if (this.forward) { this.curNode = this.curNode.getNext(); }
            else { this.curNode = this.curNode.getPrev(); }
        }
    };
    Enemy.prototype.move = function() {
        // move the enemy in the direction of the next node
        this.vector = new PVector();
        this.vector.set(this.curNode.pos);
        this.vector.sub(this.pos);
        this.vector.normalize();
        this.vector.mult(this.speed);
        this.pos.add(this.vector);
        this.pos.set(complete(this.pos.x, this.curNode.pos.x, this.vector.x), complete(this.pos.y, this.curNode.pos.y, this.vector.y));
        this.age += this.speed;
    };
    Enemy.prototype.purge = function() {
        // check whether this enemy should be removed
        return this.health <= 0 || this.remove;
    };
    
    Enemy.prototype.select = function() {
        if (dist(mouseX, mouseY, this.pos.x, this.pos.y) < this.radius && clicked) {
            this.selected = true;
            return this;
        }
        return null;
    };
    Enemy.prototype.deselect = function() {
        this.selected = false;
    };
    
    Enemy.prototype.releaseCash = function() {
        while (this.cashHogged > 0) {
            var val = 1;
            for (var i = denominations.length-1; i > 0 && this.cashHogged > 1; i--) {
                if (denominations[i] <= this.cashHogged) {
                    val = denominations[i];
                    break;
                }
            }
            this.cashHogged -= val;
            new Cash(this.pos, val);
        }
    };
    
    Enemy.prototype.subHealth = function(damage) {
        // subtracts this enemy's health
        this.health -= damage;
    };
    Enemy.prototype.setPos = function(pos) {
        this.pos.set(pos);
    };
    Enemy.prototype.setCurNode = function(n) {
        this.curNode = n;
    };
}
function Reg() {
    Enemy.call(this);
    this.name = "Normal";
    this.description = "The averagest tank there is";
}
Reg.prototype = Object.create(Enemy.prototype);
function Speedy() {
    Enemy.call(this);
    this.speed = 3.5;
    this.brawny = 30;
    this.health = 50;
    this.particles = new LinkedList();
    
    Speedy.prototype.display = function() {
        var a = this.curNode.pos;
        var r = pAtan2(a, this.pos);
        this.particles.add(new particle({x:this.pos.x + cos(r) * this.radius, y:this.pos.y + sin(r) * this.radius, num:2, col:[color(110, 70, 19), color(110, 103, 91)], gra:function(x, y, s){
            ellipse(x, y, 2, 2);
        }, life:0, r:r, f:52}));
        this.particles.stream(function(p, i, n) {
            if(p.draw()){ trash.add(n); }
        });
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(r);
            fill(255, 136, 0);
            noStroke();
            ellipse(0, 0, this.radius*2, this.radius*2);
        popMatrix();
    };
}
Speedy.prototype = Object.create(Enemy.prototype);
function Brawny() {
    Enemy.call(this);
    this.radius = 15;
    this.speed = 2;
    this.brawny = 150;
    this.health = 125;
    
    Brawny.prototype.display = function() {
        var a = this.curNode.pos;
        var r = pAtan2(a, this.pos);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(r);
            fill(166, 0, 255);
            noStroke();
            ellipse(0, 0, this.radius*2, this.radius*2);
        popMatrix();
    };
}
Brawny.prototype = Object.create(Enemy.prototype);
function Ghostly() {
    Enemy.call(this);
    this.radius = 8;
    this.speed = 2;
    this.health = 125;
    this.brawny = 50;
    
    Ghostly.prototype.display = function() {
        var a = this.curNode.pos;
        var r = pAtan2(a, this.pos);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(r);
            noStroke();
            fill(242, 235, 245);
            rect(0, -this.radius, -abs(sin(frameCount * 2) * this.radius*2), this.radius*2/3);
            rect(0, -this.radius+this.radius*2/3, -abs(sin((frameCount + 33) * 2) * this.radius*2), this.radius*2/3);
            rect(0, this.radius/3, -abs(sin((frameCount + 66) * 2) * this.radius*2), this.radius*2/3);
            this.speed += sin(frameCount);
            this.speed = constrain(this.speed, 1, 7);
            ellipse(0, 0, this.radius*2, this.radius*2);
        popMatrix();
    };
}
Ghostly.prototype = Object.create(Enemy.prototype);
function Boss() {
    Enemy.call(this);
    this.radius = 20;
    this.speed = 2;
    this.brawny = 2000;
    this.health = 1000;
    
    Boss.prototype.display = function() {
        var a = this.curNode.pos;
        var r = pAtan2(a, this.pos);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(r);
            fill(133, 78, 60);
            noStroke();
            ellipse(0, 0, this.radius*2, this.radius*2);
            fill(255, 0, 0);
            arc(this.radius/3, -this.radius/3, this.radius/1.3, this.radius/1.6, -135, 70);
            arc(this.radius/3, this.radius/3, this.radius/1.3, this.radius/1.6, -70, 135);
        popMatrix();
    };
}
Boss.prototype = Object.create(Enemy.prototype);
function Bandit() {
    Enemy.call(this);
    this.speed = 2.75;
    this.brawny = 100;
    this.health = 80;
    this.particles = new LinkedList();
    
    Bandit.prototype.display = function() {
        var a = this.curNode.pos;
        var r = pAtan2(a, this.pos);
        this.particles.add(new particle({x:this.pos.x + cos(r) * this.radius, y:this.pos.y + sin(r) * this.radius, num:2, col:[color(110, 70, 19), color(110, 103, 91)], gra:function(x, y, s){
            ellipse(x, y, 2, 2);
        }, life:0, r:r, f:52}));
        this.particles.stream(function(p, i, n) {
            if(p.draw()){ trash.add(n); }
        });
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(r);
            fill(20, 201, 119);
            noStroke();
            ellipse(0, 0, this.radius*2, this.radius*2);
        popMatrix();
    };
    Bandit.prototype.setNext = function() {
        // find the next node when reaching the current node
        if (this.curNode.arrivedAt(this)) {
            if (this.curNode.getNext() === null) {
                if (this.forward) {
                    this.cashHogged += player.stealCash(this.brawny/2);
                    player.stealCash(this.brawny/2);
                }
                this.forward = false;
            }
            else if (this.curNode.getPrev() === null) {
                if (!this.forward) { this.cashHogged = 0; }
                this.forward = true;
            }
            if (this.forward) { this.curNode = this.curNode.getNext(); }
            else { this.curNode = nodes[0]; }
        }
    };
}
Bandit.prototype = Object.create(Enemy.prototype);
function Fastos() {
    Enemy.call(this);
    this.speed = 7;
    this.radius = 12;
    this.brawny = 100;
    this.health = 120;
    this.particles = new LinkedList();
    
    Fastos.prototype.display = function() {
        var a = this.curNode.pos;
        var r = pAtan2(a, this.pos);
        this.particles.add(new particle({x:this.pos.x + cos(r) * this.radius, y:this.pos.y + sin(r) * this.radius, num:2, col:[color(110, 70, 19), color(110, 103, 91)], gra:function(x, y, s){
            ellipse(x, y, 2, 2);
        }, life:0, r:r, f:52}));
        this.particles.stream(function(p, i, n) {
            if(p.draw()){ trash.add(n); }
        });
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(r);
            fill(20, 157, 199);
            noStroke();
            ellipse(0, 0, this.radius*2, this.radius*2);
        popMatrix();
    };
}
Fastos.prototype = Object.create(Enemy.prototype);
function Spawner(spawnRate, spawnFunc) {
    Enemy.call(this);
    this.spawnFunc = spawnFunc || function() {};
    this.speed = 1;
    this.radius = 15;
    this.brawny = 200;
    this.health = 250;
    this.spawnRate = spawnRate;
    
    Spawner.prototype.display = function() {
        var a = this.curNode.pos;
        var r = pAtan2(a, this.pos);
        pushMatrix();
            translate(this.pos.x, this.pos.y);
            rotate(r);
            fill(135, 140, 35);
            noStroke();
            ellipse(0, 0, this.radius*2, this.radius*2);
        popMatrix();
        if (frameCount%this.spawnRate === 0) {
            var e = this.spawnFunc();
            e.setPos(this.pos);
            e.setCurNode(this.curNode);
            enemies.add(e);
        }
    };
}
Spawner.prototype = Object.create(Enemy.prototype);

// waves
function Wave(name, data) {
    this.name = name;
    this.data = data;
    this.index = 0;
    this.delay = 0;
    this.complete = false;
    
    waves.push(this);
    
    Wave.prototype.read = function() {
        if (this.index >= this.data.length) {
            this.complete = true;
            return;
        }
        var step = this.data[this.index];
        switch (step[0]) {
            case "wait":
                this.delay++;
                if (this.delay > step[1]) {
                    this.delay = 0;
                    this.index++;
                }
            break;
            case "message":
                message = step[1];
                this.index++;
            break;
            default:
                if (step[2] !== undefined && frameCount%step[2] === 0 || step[2] === undefined && frameCount%15 === 0) {
                    this.delay++;
                    this.spawn(step);
                }
                if (step[1] !== undefined && this.delay > step[1] || step[1] === undefined && this.delay > 0) {
                    this.delay = 0;
                    this.index++;
                }
            break;
        }
    };
    Wave.prototype.isComplete = function() {
        return this.complete && enemies.size() <= 0;
    };
    Wave.prototype.spawn = function(parameters) {
        var id = parameters[0].toString();
        var legend = {
            "reg" : new Reg(),
            "speedy" : new Speedy(),
            "brawny" : new Brawny(),
            "ghostly" : new Ghostly(),
            "boss" : new Boss(),
            "bandit" : new Bandit(),
            "fastos" : new Fastos(),
            "spawner" : new Spawner(parameters[3], parameters[4]),
        };
        var nxt = legend[id] !== undefined ? legend[id] : legend.reg;
        enemies.add(nxt);
    };
}
/* Commands:
parameters: [(enemy type), (number of enemies (n+1)), (delay between spawns)]
parameters: ["wait", (wait time)]
parameters; ["message", (message string)]

Enemy Types:
"reg" = Reg
"speedy" = Speedy
"Brawny" = Brawny
"ghostly" = Ghostly
"boss" = Boss
*/
new Wave("Wave 1", [
    ["reg", 5, 100],
    ["wait", 500],
    ["reg", 20, 80],
    ["wait", 500],
    ["reg", 20, 7],
]);
new Wave("Wave 2", [
    ["reg", 10, 8],
    ["wait", 200],
    ["speedy", 2, 30],
    ["ghostly", 2, 30],
    ["wait", 200],
    ["brawny", 10, 40],
]);
new Wave("Wave 3", [
    ["reg", 50],
    ["speedy", 2],
    ["wait", 30],
    ["reg", 2],
    ["brawny", 2],
    ["speedy", 2],
    ["wait", 30],
    ["reg", 2],
    ["brawny", 2],
    ["speedy", 2],
    ["wait", 30],
    ["reg", 2],
    ["brawny", 2],
    ["speedy", 2],
    ["wait", 30],
    ["reg", 2],
    ["brawny", 2],
    ["speedy", 2],
    ["reg", 2],
    ["brawny", 2],
    ["speedy", 2],
    ["reg", 2],
    ["brawny", 2],
    ["speedy", 2],
    ["reg", 2],
    ["brawny", 2],
    ["speedy", 10, 30],
]);
new Wave("Wave 4", [
    ["bandit", 20, 20],
    ["wait", 200],
    ["ghostly", 5, 20],
    ["wait", 100],
    ["ghostly", 5, 20],
    ["wait", 70],
    ["ghostly", 5, 20],
    ["wait", 70],
    ["ghostly", 5, 20],
    ["brawny", 20, 10],
    ["speedy", 15, 15],
]);
new Wave("Wave 5", [
    ["boss", 15, 200],
    ["ghostly", 2, 5],
    ["Brawny", 2, 20],
]);
new Wave("Wave 6", [
    ["ghostly", 10, 50],
    ["ghostly", 5, 5],
    ["ghostly", 20, 80],
    ["wait", 150],
    ["boss", 3, 20],
]);
new Wave("Wave 7", [
    ["boss", 3, 50],
    ["reg", 20, 5],
    ["wait", 200],
    ["brawny", 10],
    ["ghostly", 10],
    ["speedy", 10],
    ["wait", 100],
    ["boss", 2, 40],
]);
new Wave("Wave 8", [
    ["bandit", 20, 5],
    ["boss", 1],
    ["bandit", 10, 10],
    ["ghostly", 10, 10],
    ["wait", 200],
    ["speedy", 30, 5],
]);
new Wave("Wave 9", [
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["speedy", 5, 5],
    ["wait", 100],
    ["boss", 0, 5],
    ["bandit", 5, 5],
]);
new Wave("Wave 10", [
    ["boss", 4, 20],
    ["wait", 300],
    ["boss", 4, 20],
]);
new Wave("Wave 11", [
    ["speedy", 20, 5],
    ["ghostly", 10, 10],
    ["brawny", 20, 2],
    ["reg", 20, 5],
    ["bandit", 20, 2],
    ["boss", 2, 10],
]);
new Wave("Wave 12", [
    ["boss", 30, 70],
    ["wait", 400],
    ["ghostly", 30, 2],
    ["wait", 400],
    ["fastos", 2, 50],
]);
new Wave("Wave 13", [
    ["bandit", 50, 10],
    ["wait", 100],
    ["ghostly", 5],
]);
new Wave("Wave 14", [
    ["ghostly", 2, 10],
    ["speedy", 2, 10],
    ["bandit", 2, 10],
    ["wait", 300],
    ["fastos", 0],
]);
new Wave("Wave 15", [
    ["fastos", 10, 50],
    ["wait", 100],
    ["fastos", 20, 30],
]);
new Wave("Wave 16", [
    ["fastos", 4],
    ["bandit", 4],
    ["ghostly", 4],
    ["fastos", 4],
    ["bandit", 4],
    ["ghostly", 4],
    ["fastos", 4],
    ["bandit", 4],
    ["ghostly", 4],
    ["fastos", 4],
    ["bandit", 4],
    ["ghostly", 4],
    ["fastos", 4],
    ["bandit", 4],
    ["ghostly", 4],
    ["wait", 50],
    ["boss", 4, 10],
]);
new Wave("Wave 17", [
    ["Brawny", 4],
    ["fastos", 4],
    ["Brawny", 4],
    ["fastos", 4],
    ["Brawny", 4],
    ["fastos", 4],
    ["Brawny", 4],
    ["fastos", 4],
    ["ghostly", 10],
    ["wait", 100],
    ["bandit", 4],
    ["fastos", 4],
    ["bandit", 4],
    ["fastos", 4],
    ["bandit", 4],
    ["fastos", 4],
    ["bandit", 4],
    ["fastos", 4],
    ["bandit", 4],
    ["fastos", 4],
]);
new Wave("Wave 18", [
    ["spawner", 2, 200, 50, function(){return new Reg();}],
    ["wait", 300],
    ["spawner", 0, 200, 50, function(){return new Ghostly();}],
]);
new Wave("Wave 19", [
    ["spawner", 0, 50, 50, function(){return new Bandit();}],
    ["boss", 0, 50],
    ["spawner", 1, 50, 20, function(){return new Fastos();}],
    ["wait", 300],
    ["boss", 4, 150],
]);
new Wave("Wave 20", [
    ["spawner", 7, 25, 30, function(){return new Reg();}],
    ["boss", 2, 10],
]);
new Wave("Wave 21", [
    ["ghostly", 30, 5],
    ["fastos", 10, 10],
    ["wait", 200],
    ["bandit", 30, 5],
    ["ghostly", 10, 10],
]);
new Wave("Wave 22", [
    ["boss", 30, 30],    
]);
new Wave("Wave 23", [
    ["spawner", 1, 10, 40, function(){return new Spawner(50, function(){return new Reg();});}],
    ["wait", 400],
    ["reg", 30, 2],
]);
new Wave("Wave 24", [
    ["ghostly", 4, 5],
    ["bandit", 4, 5],
    ["fastos", 4, 5],
    ["spawner", 4, 5, 15, function(){return new Reg();}],
    ["speedy", 4, 5],
    ["brawny", 4, 5],
    ["boss", 4, 5],
    ["wait", 200],
    ["ghostly", 4, 5],
    ["bandit", 4, 5],
    ["fastos", 4, 5],
    ["spawner", 4, 5, 15, function(){return new Reg();}],
    ["speedy", 4, 5],
    ["brawny", 4, 5],
    ["boss", 4, 5],
    ["wait", 200],
    ["ghostly", 4, 5],
    ["bandit", 4, 5],
    ["fastos", 4, 5],
    ["spawner", 4, 5, 15, function(){return new Reg();}],
    ["speedy", 4, 5],
    ["brawny", 4, 5],
    ["boss", 4, 5],
]);
new Wave("Final Wave", [
    ["message", "Final Wave!"],
    ["wait", 100],
    ["message", "Build some\nturrets quick!"],
    ["wait", 500],
    ["message", "Ready? Let's go!"],
    ["wait", 50],
    ["spawner", 0, 150, 50, function(){return new Boss();}],
    ["wait", 300],
    ["reg", 10],
    ["ghostly", 10],
    ["fastos", 10],
    ["Brawny", 10],
    ["speedy", 10],
    ["boss", 2],
    ["wait", 500],
    ["spawner", 2, 100, 20, function(){return new Brawny();}],
    ["spawner", 0, 150, 70, function(){return new Speedy();}],
    ["boss", 2],
    ["speedy", 10],
    ["wait", 500],
    ["boss", 30, 20],
]);
new Wave("Dummy Wave", [["message", "Thanks for\nPlaying!"]]);

function initMenu() {
    cx = -2000;
    dx = 2000;
}
function initGame() {
    curWave = -1;
    turrets.clear();
    shop.length = 0;
    turrets.add(new Turret(new PVector(250, 140)));
    turrets.add(new Turret(new PVector(60, 200)));
    shop.push(new Sweeper());
    shop.push(new Turret());
    shop.push(new Sniper());
    shop.push(new Shotgun());
    shop.push(new Launcher());
    shop.push(new Mortor());
    shop.push(new Bomb());
    shop.push(new Gattling());
    player.cash = 70;
    player.borrowed = 0;
}
function initEnd() {
    tallyDelay = 0;
    cashx = width+50;
    debtx = width+50;
    spentx = width+50;
    netx = width+50;
    finalx = height+50;
    scorex = width+50;
}
initGame();

// button
function Button(txt, pos, size, onClick, clr, alignX, alignY) {
    this.txt = txt;
    this.pos = pos;
    this.size = size;
    this.onClick = onClick || function() {};
    this.clr = clr || color(0);
    this.alignX = alignX || CENTER;
    this.alignY = alignY || TOP;
    
    this.hoverChange = size*0.2;
    this.bigSize = size+this.hoverChange;
    this.isBig = false;
    
    Button.prototype.display = function() {
        textSize(this.size);
        textAlign(this.alignX, this.alignY);
        fill(this.clr);
        text(this.txt, this.pos.x, this.pos.y);
    };
    Button.prototype.collidePoint = function(p) {
        textSize(this.size);
        var x, y, w = textWidth(this.txt), h = textAscent();
        if (this.alignX === CENTER) { x = p.x > this.pos.x-w/2 && p.x < this.pos.x+w/2; }
        else if (this.alignX === LEFT) { x = p.x > this.pos.x && p.x < this.pos.x+w; }
        else if (this.alignX === RIGHT) { x = p.x > this.pos.x-w && p.x < this.pos.x; }
        if (this.alignY === TOP) { y = p.y > this.pos.y && p.y < this.pos.y+h; }
        else if (this.alignY === CENTER) { y = p.y > this.pos.y-h/2 && p.y < this.pos.y+h/2; }
        else if (this.alignY === BOTTOM) { y = p.y > this.pos.y-h && p.y < this.pos.y; }
        if (!mouseIn) {
            x = false;
            y = false;
        }
        return x && y;
    };
    Button.prototype.onContact = function() {
        if (this.collidePoint(new PVector(mouseX, mouseY)) && !this.isBig) { this.isBig = true; }
        else if (!this.collidePoint(new PVector(mouseX, mouseY)) && this.isBig) { this.isBig = false; }
        if (this.isBig) { this.size += smoothMovement(this.size, this.bigSize, 5); }
        else if (!this.isBig) { this.size += smoothMovement(this.size, this.bigSize-this.hoverChange, 5); }
    };
    Button.prototype.click = function(args) {
        if (this.isBig && clicked) {
            this.onClick(arguments[0], arguments[1], arguments[2], arguments[3], arguments[4], arguments[5]);
        }
    };
    Button.prototype.attach = function(loc) {
        this.pos.set(loc);
    };
}
function IconBtn(graph, pos, size, onClick) {
    Button.call(this, "", pos, size, onClick, color(0), CENTER, CENTER);
    this.graph = graph || function(p, s) {};
    
    IconBtn.prototype.display = function() {
        fill(0, 0, 0, 50);
        noStroke();
        rect(this.pos.x, this.pos.y, this.size, this.size, 5);
        this.graph(this.pos, this.size);
    };
    IconBtn.prototype.collidePoint = function(p) {
        return p.x > this.pos.x && p.x < this.pos.x+this.size && p.y > this.pos.y && p.y < this.pos.y+this.size;
    };
    IconBtn.prototype.onContact = function() {
        if (this.collidePoint(new PVector(mouseX, mouseY))) {
            this.isBig = true;
            fill(0, 0, 0, 50);
            noStroke();
            rect(this.pos.x, this.pos.y, this.size, this.size, 5);
        }
        else { this.isBig = false; }
    };
}
IconBtn.prototype = Object.create(Button.prototype);

// buttons
//[
// regular buttons
var nextWave = new Button("Next Wave", new PVector(2, height-2), 20, function() { if((curWave<0||waves[curWave].isComplete())&&curWave<=waves.length-1){curWave++;} }, color(0), LEFT, BOTTOM);
var returnToGame = new Button("Return", new PVector(width/2, height-2), 25, function() { scenes.set("game"); }, color(0), CENTER, BOTTOM);
var toTurretPath = new Button("Edit Path", new PVector(120, height/2+20), 20, function() { scenes.set("turret path"); }, color(0), CENTER, CENTER);
var toPlay = new Button("Play", new PVector(width/2, 250), 35, function() { scenes.set("game"); initGame(); }, color(0), CENTER, CENTER);
var toHow = new Button("How?", new PVector(width/2, 320), 30, function() { scenes.set("instructions"); }, color(0), CENTER, CENTER);
var endToMenu = new Button("Menu", new PVector(width-5, height-5), 25, function(score) { scenes.set("menu"); initMenu(); if(score>topScores[2][1]){println("Here is your score code.\nPaste it in the Tips & Thanks to be added to the leaderboard.\n\n"+code.methodD(score));} }, color(0), RIGHT, BOTTOM);
var tallyUp = new Button("Tally up!", new PVector(width/2, height/2), 25, function() { scenes.set("end"); initEnd(); }, color(0), CENTER, BOTTOM);

// icon buttons
var openFinances = new IconBtn(function(p, s) {
        fill(0);
        textSize(35);
        textAlign(CENTER, CENTER);
        text("$", p.x+s/2-1, p.y+s/2-2);
    }, new PVector(width-50, 70), 40, function() { scenes.set("player finances"); });
//]

var openAlgorEdit = new CollisionBox(new PVector(250, 150), new PVector(20, 20), function(t) { t.targetMenu.open(this.getCenter()); });
var openFinanceOpts = new CollisionBox(new PVector(130, 207), new PVector(20, 20), function() { player.options.open(this.getCenter()); });

// create scenes
scenes.add("load", function() {
    if (loadElement <= loadQueue.length-1) {
        var l = loadQueue[loadElement];
        l.loadGraphics();
        loadElement++;
    }
    else { scenes.set("menu"); }
    
    background(backClr);
});
scenes.add("menu", function() {
    image(grassImg.retrieve(), 0, 0);
    title(new PVector(20, 100), 0.8);
    toPlay.attach(new PVector(100, dx+235));
    toPlay.display();
    toPlay.onContact();
    toPlay.click();
    toHow.attach(new PVector(cx+150, 350));
    toHow.display();
    toHow.onContact();
    toHow.click();
});
scenes.add("instructions", function() {
    background(backClr);
    
    textSize(14);
    textAlign(LEFT, TOP);
    fill(0);
    text(instruction[instructIndex][0], 10, 10, width-20, height);
    instruction[instructIndex][1](new PVector(0, 250), new PVector(width, 150));
    
    if (instructIndex < instruction.length-1) {
        if (clicked) { instructIndex++; }
    }
    else if (clicked) {
        scenes.set("menu");
        initMenu();
    }
});
scenes.add("game", function() {
    background(backClr);
    image(grassImg.retrieve(), 0, 0);
    var enemySelected = null;
    mouseMessage = "";
    
    if (curWave >= 0) { waves[constrain(curWave, 0, waves.length-1)].read(); }
    
    // logic
    //[
    for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.display();
        if (n.getNext() === null) {
            var p = new PVector();
            p.set(n.pos);
            p.add(-30, -25);
            bank(p, 1);
        }
    }
    cashList.stream(function(c, i, n) {
        c.display();
        c.hover(new PVector(mouseX, mouseY));
        c.move();
        turrets.stream(function(t) {
            t.collectCash(c);
        });
        if (c.purge()) { trash.add(n); }
    });
    enemies.stream(function(e, i, n) {
        e.move();
        e.setNext();
        e.display();
        e.displayAsSelected();
        if (enemySelected === null && clicked) {
            enemySelected = e.select();
            if (enemySelected !== null) { enemies.stream(function(e2) {
                if (e !== e2) { e2.deselect(); }
            }); }
        }
        if (e.purge()) {
            e.releaseCash();
            trash.add(n);
        }
    });
    bullets.stream(function(b, i, n) {
        b.display();
        b.move();
        enemies.stream(function(e) {
            if (b.collide(e)) { b.onCollision(e); }
        });
        if (b.purge()) { trash.add(n); }
    });
    turrets.stream(function(t, i, n) {
        t.swivel();
        t.shoot();
        t.shooting = t.target !== null;
        t.move();
        t.displayBase();
        t.displayBarrel();
        t.displaySmoke();
        t.displayRange();
        t.displayMenu();
        t.findTarget(enemies);
        if (t.purge()) { trash.add(n); }
    });
    //]
    
    expandShop();
    for (var i = 5; i < 30; i += 5) {
        fill(52, 92, 77, 150-i*4);
        noStroke();
        rect(0, yshop-i, width, 5);
    }
    nextWave.attach(new PVector(5, yshop));
    nextWave.display();
    nextWave.onContact();
    nextWave.click();
    openFinances.attach(new PVector(width-50, yshop-75));
    openFinances.display();
    openFinances.onContact();
    openFinances.click();
    textSize(17);
    textAlign(RIGHT, BOTTOM);
    fill(0);
    text(floor(player.cash)+" Cash", width-5, yshop-1);
    textSize(11);
    fill(0);
    textAlign(CENTER, BOTTOM);
    text("Wave "+constrain(curWave+1, 1, waves.length-1)+" of "+(waves.length-1), width/2, yshop-3);
    fill(52, 92, 77, 200);
    noStroke();
    rect(0, yshop, width, 100);
    var x = 0;
    for (var i = 0; i < shop.length; i++) {
        var t = shop[i];
        x += t.size/2+5;
        t.attach(new PVector(10+x, yshop+50));
        t.displayInShop();
        t.buy();
        t.mouseHover();
        x += t.size/2+5;
    }
    
    if (boughtTurret !== null) {
        boughtTurret.attach(new PVector(mouseX, mouseY));
        boughtTurret.displayInShop();
    }
    placeBoughtTurret();
    
    // side bar
    
    if (message !== "") {
        if (messageAlpha <= 0) { messageAlpha = 255; }
        fill(255, 0, 0, messageAlpha);
        textSize(30);
        textAlign(CENTER, TOP);
        text(message, width/2, 50);
        messageAlpha -= 1.5;
        if (messageAlpha <= 0) { message = ""; }
    }
    if (baseHealth <= 0) {
        fill(0, 0, 0, 150);
        noStroke();
        rect(0, 0, width, height);
        textSize(40);
        fill(255, 0, 0);
        textAlign(CENTER, CENTER);
        text("The Base\nwas Destroyed!", width/2, height/2);
    }
    if (curWave >= waves.length-2 && waves[curWave].isComplete()) {
        tallyUp.display();
        tallyUp.onContact();
        tallyUp.click();
    }
    if (frameCount%player.term === 0) { player.applyDebt(); }
    
    displayMouseMessage();
});
scenes.add("end", function() {
    image(grassImg.retrieve(), 0, 0);
    
    textSize(35);
    textAlign(CENTER, TOP);
    fill(0);
    text("Final Tally!", width/2, 5);
    
    var score = floor(player.cash-player.borrowed);
    
    textSize(18);
    textAlign(LEFT, TOP);
    text("Cash:  "+player.cash, cashx, 120);
    text("Debt:  "+player.borrowed, debtx, 140);
    text("Spent: "+player.spent, spentx, 160);
    text("Net:   "+player.net, netx, 180);
    text("and your score is...", 30, finalx);
    textSize(12);
    text("cash - debt =", scorex, 255);
    textSize(25+sin(frameCount*5)*3);
    textAlign(CENTER, TOP);
    text(score, scorex+40, 270);
    
    tallyDelay++;
    
    if (tallyDelay > 50) { cashx += smoothMovement(cashx, 30, 10); }
    if (tallyDelay > 100) { debtx += smoothMovement(debtx, 30, 10); }
    if (tallyDelay > 150) { spentx += smoothMovement(spentx, 30, 10); }
    if (tallyDelay > 200) { netx += smoothMovement(netx, 30, 10); }
    if (tallyDelay > 300) { finalx += smoothMovement(finalx, 220, 10); }
    if (tallyDelay > 400) { scorex += smoothMovement(scorex, 70, 10); }
    if (tallyDelay > 500) {
        if (score > topScores[2][1]) {
            pushMatrix();
                translate(133, 340);
                rotate(sin(frameCount*3)*30);
                fill((255/2)+cos(frameCount)*(255/2), (255/2)+sin(frameCount*2)*(255/2), (255/2)+cos(frameCount/2)*(255/2));
                textAlign(CENTER, CENTER);
                textSize(17+sin(frameCount*7)*5);
                text("New Record!", 0, 0);
            popMatrix();
        }
        endToMenu.display();
        endToMenu.onContact();
        endToMenu.click(score);
    }
});
scenes.add("turret editor", function() {
    background(backClr);
    
    var t = turretSelected;
    
    textSize(30);
    fill(0);
    textAlign(LEFT, TOP);
    text("Programming", 5, 5);
    
    textSize(15);
    text("Targeting: "+t.targetingAlgorithm, 30, 150);
    
    openAlgorEdit.display();
    openAlgorEdit.collide(new PVector(mouseX, mouseY), t);
    if (openAlgorEdit.notCollide(new PVector(mouseX, mouseY)) && !t.targetMenu.mouseIn()) {
        openAlgorEdit.reset();
        t.targetMenu.close();
    }
    
    toTurretPath.display();
    toTurretPath.onContact();
    toTurretPath.click();
    
    returnToGame.display();
    returnToGame.onContact();
    returnToGame.click();
    
    t.targetMenu.display();
});
scenes.add("turret stats", function() {
    background(backClr);
    
    var t = turretSelected;
    
    for (var i = 0; i < nodes.length; i++) {
        nodes[i].display();
    }
    t.displayBase();
    t.displayBarrel();
    t.displayRange();
    t.barrelAngle++;
    fill(backClr, 150);
    noStroke();
    rect(0, 0, width, height);
    
    textSize(30);
    var h = textAscent();
    textAlign(LEFT, TOP);
    fill(0);
    text(t.name, 5, 5);
    
    textSize(15);
    text("range:        "+t.range+
       "\nfire rate:    "+t.rate+"*"+
       "\nbullet speed: "+t.bulletVel+
       "\ndamage:       "+t.bulletDamage+
       "\naccuracy:     "+t.accuracy+"*"+
       "\nshots:        "+t.shots, 15, 60);
    
    textSize(10);
    textAlign(LEFT, BOTTOM);
    text("*lower is better", 5, height-5);
    
    returnToGame.display();
    returnToGame.onContact();
    returnToGame.click();
});
scenes.add("turret path", function() {
    background(backClr);
    
    var t = turretSelected;
    
    for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.display();
    }
    for (var i = 0; i < t.movers.length; i++) {
        var p = t.movers[i];
        noFill();
        stroke(0);
        strokeWeight(5);
        ellipse(p.x, p.y, 15, 15);
        point(p.x, p.y);
        strokeWeight(0.5);
        if (i < t.movers.length-1) {
            var p2 = t.movers[i+1];
            line(p.x, p.y, p2.x, p2.y);
        }
        else {
            var p2 = t.movers[0];
            line(p.x, p.y, p2.x, p2.y);
        }
        if (distance(new PVector(mouseX, mouseY), p) < 15/2 && clicked && mouseButton === CENTER) {
            t.movers.splice(i, 1);
            t.moverIndex = 0;
            i--;
            continue;
        }
    }
    if (clicked) {
        if (mouseButton === LEFT) { t.addMover(new PVector(mouseX, mouseY)); }
        else if (mouseButton === RIGHT) { scenes.set("turret editor"); }
    }
    
    textSize(12);
    textAlign(RIGHT, BOTTOM);
    fill(0);
    text("Left-click to place a node.\nMiddle-click to delete a node.\nRight-click to exit.", width-5, height-5);
    textAlign(LEFT, BOTTOM);
    text("Remaining Nodes: "+(t.maxMovers-t.movers.length), 5, height-5);
});
scenes.add("turret upgrades", function() {
    var t = turretSelected;
    background(backClr);
    
    textSize(35);
    textAlign(LEFT, TOP);
    fill(0);
    text("Upgrade", 5, 10);
    textSize(20);
    text("Cash: "+floor(player.cash), 5, 100);
    
    t.upgradeBtn.display(function(p, s) {
        fill(100);
        stroke(150);
        strokeWeight(2);
        rect(p.x, p.y, s.x, s.y, 2);
        fill(255);
        textAlign(CENTER, CENTER);
        textSize(15);
        text(t.upgrades[t.upIndex](), t.upgradeBtn.getCenter().x, t.upgradeBtn.getCenter().y);
    });
    t.upgradeBtn.collide(new PVector(mouseX, mouseY), t);
    t.upgradeBtn.reset();
    
    if (t.upgradeStats !== "") {
        textSize(13);
        fill(0);
        textAlign(LEFT, TOP);
        text(t.upgradeStats, 125, 230);
    }
    
    returnToGame.display();
    returnToGame.onContact();
    returnToGame.click();
});
scenes.add("player finances", function() {
    image(bankImg.retrieve(), 0, 0);
    
    textSize(30);
    textAlign(LEFT, TOP);
    fill(0);
    text("Finances", 5, 5);
    
    textSize(20);
    text("Cash: "+floor(player.cash)+
       "\nDebt: "+floor(player.borrowed)+
            (player.borrowed > 0 ? "\n   interest rate: "+player.interest*100+"%" : ""), 15, 75);
    
    player.amount.display();
    player.amount.mouseIn();
    
    openFinanceOpts.display();
    openFinanceOpts.collide(new PVector(mouseX, mouseY));
    if (openFinanceOpts.notCollide(new PVector(mouseX, mouseY)) && !player.options.mouseIn()) {
        openFinanceOpts.reset();
        player.options.close();
    }
    
    player.options.display();
    
    returnToGame.display();
    returnToGame.onContact();
    returnToGame.click();
});
scenes.setStart("load");

// animation and logic
draw = function() {
    scenes.run();
    clicked = false;
    trash.stream(function(n) {
        n.nullify();
    });
    trash.clear();
};

// mouse
function mouseClicked() {
    clicked = true;
}
function mouseOver() {
    mouseIn = true;
}
function mouseOut() {
    mouseIn = false;
}

// keyboard
function keyPressed() {
    keys[keyCode] = true;
}
function keyReleased() {
    keys[keyCode] = undefined;
}

/** End code 3300+ **/




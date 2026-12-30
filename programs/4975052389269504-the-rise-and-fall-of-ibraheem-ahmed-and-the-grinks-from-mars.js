/*
A kinda basic and unoriginal game sorry

Probably lots of bugs

however there are some cool features running under the hood
And the code is super versatile so theoretically could be used for all sorts of tile games

Object Inheritance
Array culling for efficiency of large maps
A version of conways game of life (xacerfied) for random dungeon generation
DDA raycasting for the lights
Breadth First pathfinding algorithm 

Basically, this is a high quality engine running a low quality game.
*/



var click = false;
var scene = "load";

var World;

var new_ = (function() {
	/*
	    Replace the new function because KA's new function sucks
	    @author KWC
	    @example of usage
	    
	    new Object(param1, param2)
	    vs
	    new_.call(Object, param1, param2)
	    
	*/
	var obj = Object.create(this.prototype);
	this.apply(obj, arguments);
	return obj;
});

var Time = (function() {

	//Infinite framerate
	frameRate(0);


	/*
	    Use delta time to be framerate independent
	    
	    @namespace
	    @property {number} pastTime - the time at the end of the last frame
	    @property {number} deltaTime - scalar based on time elapsed per frame
	*/
	var _Time = {
		pastTime: Date.now(),
		deltaTime: 1000 / 60,
	};

	/*
	    Calculate the new _Time.deltaTime
	    @function
	    
	*/
	_Time.update = function() {
		this.deltaTime = (Date.now() - this.pastTime) * 60 / 1000;
		this.pastTime = Date.now();
	};
	return _Time;
})();

var imgs = {
	ground: {
		pixelSize: 10,
		pallette: {
			"a": color(106, 134, 166),
			"c": color(95, 127, 152),
		},
		art: [
			'acacccac',
			'acacaaaa',
			'caaccaac',
			'ccaacacc',
			'aaacaaac',
			'cccacaaa',
			'cacacaca',
			'aacaaccc',
		],
	},
	wall: {
		pixelSize: 10,
		pallette: {
			"a": color(121, 144, 183),
			"b": color(77, 116, 132),
			"c": color(136, 153, 200),
		},
		art: [
			'bccbbbbb',
			'bcabccca',
			'bcaabcaa',
			'bbaabbbb',
			'ccbbcccb',
			'caabcaab',
			'aaabcaab',
			'bbbbbaab',
		],
	},
	wallTop: {
		pixelSize: 10,
		pallette: {
			"a": color(4, 69, 47),
			"b": color(18, 78, 64),
			"c": color(30, 66, 52),
		},
		art: [
			'bccbbbbb',
			'bcabccca',
			'bcaabcaa',
			'bbaabbbb',
			'ccbbcccb',
			'caabcaab',
			'aaabcaab',
			'bbbbbaab',
		],
	},

	grink: {
		pixelSize: 10,
		pallette: {
			"-": color(255, 0),
			"d": color(98, 129, 37),
			"l": color(132, 178, 44),
			"g": color(111, 147, 39),
			"w": color(251, 251, 251),
			"b": color(68, 68, 67),
			"r": color(94, 28, 16)
		},
		art: [
			'---ddgggg---',
			'--dggllllg--',
			'-dggllllllg-',
			'-dglllllllg-',
			'ddglbwllbwlg',
			'dgglwwllwwlg',
			'dgggllllllgg',
			'ddgggrrrrggd',
			'dddgggrrggd-',
			'-dddgggggdd-',
			'--dddddddd--',
			'---dddddd---',
		],
	},
	ia: {
		pixelSize: 10,
		pallette: {
			"-": color(255, 0),
			"d": color(55, 145, 225),
			"b": color(78, 166, 238),
			"h": color(14, 15, 16),
			"w": color(251, 251, 251),
		},
		art: [
			'---hhhhhh---',
			'--hhhhhhhh--',
			'-ddhdhdhdhd-',
			'-dddbbbbddd-',
			'ddbbbbbbbbdd',
			'ddbbwwbbwwdd',
			'ddbbwhbbhwdd',
			'ddbbbbbbbbdd',
			'ddbbbhbbhbdd',
			'-dddbbhhbdd-',
			'--dddddddd--',
			'---dddddd---',
		],
	},

	bullet: {
		pallette: {
			b: color(0)
		},
		pixelSize: 5,
		art: ["b"],
	},

	title: {
		pixelSize: 8,
		pallette: {
			"a": color(157, 194, 216),
			"-": color(38, 45, 57, 150),
			" ": color(255, 0),
		},
		art: [
			'  -------------------------------------------------------------------  ',
			' --------------------------------------------------------------------- ',
			'--aaa-a-a-aaa--aa--aaa--aa-aaa---a--a---aa---aaa--a--a---a-----a--aaa--',
			'---a--a-a-a----a-a--a--a---a----a-a-aa--a-a--a---a-a-a---a----a-a-a----',
			'---a--aaa-aa---aa---a---a--aa---aaa-a-a-a-a--aa--aaa-a---a----a-a-aa---',
			'---a--a-a-a----a-a--a----a-a----a-a-a-a-a-a--a---a-a-a---a----a-a-a----',
			'---a--a-a-aaa--a-a-aaa-aa--aaa--a-a-a-a-aa---a---a-a-aaa-aaa---a--a----',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'--aaaa-aaa--aaa---aa--aa-a-aaaa-aaaa-a---a---aa--aa-a-a---a-aaaa-aaa---',
			'--aaaa-aa-a-aa-a-aa-a-aa-a-aa---aa---aa-aa--aa-a-aa-a-aa-aa-aa---aa-a--',
			'---aa--aa-a-aa-a-aa-a-aa-a-aa---aa---aaa-a--aa-a-aa-a-aaa-a-aa---aa-a--',
			'---aa--aaa--aaa--aaaa-aaaa-aaa--aaa--aa--a--aaaa-aaaa-aa--a-aaa--aa-a--',
			'---aa--aa-a-aa-a-aa-a-aa-a-aa---aa---aa--a--aa-a-aa-a-aa--a-aa---aa-a--',
			'---aa--aa-a-aa-a-aa-a-aa-a-aa---aa---aa--a--aa-a-aa-a-aa--a-aa---aa-a--',
			'--aaaa-aa-a-aa-a-aa-a-aa-a-aa---aa---aa--a--aa-a-aa-a-aa--a-aa---aa-a--',
			'--aaaa-aaa--aa-a-aa-a-aa-a-aaaa-aaaa-aa--a--aa-a-aa-a-aa--a-aaaa-aaa---',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'---a--a---aa---aaa-a-a-aaa---aa-aa--aaa-a---a-a--aa--aaa-aa---a--a--a--',
			'--a-a-aa--a-a---a--a-a-a----a---a-a--a--aa--a-a-a----a---a-a-a-a-aaaa--',
			'--aaa-a-a-a-a---a--aaa-aa---a---aa---a--a-a-aa---a---aa--aa--a-a-aa-a--',
			'--a-a-a-a-a-a---a--a-a-a----a-a-a-a--a--a-a-a-a---a--a---a-a-a-a-a--a--',
			'--a-a-a-a-aa----a--a-a-aaa---aa-a-a-aaa-a-a-a-a-aa---a---a-a--a--a--a--',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'--aaaaaaaaaaaaaaaaaaaa---a---a--aa--aaa---aaaa---aaaaaaaaaaaaaaaaaaaa--',
			'-------------------------aa-aa-aa-a-aa-a-aa----------------------------',
			'--aaaaaaaaaaaaaaaaaaaa---aaa-a-aa-a-aa-a-aa------aaaaaaaaaaaaaaaaaaaa--',
			'-------------------------aa--a-aaaa-aaa---aaa--------------------------',
			'--aaaaaaaaaaaaaaaaaaaa---aa--a-aa-a-aa-a----aa---aaaaaaaaaaaaaaaaaaaa--',
			'-------------------------aa--a-aa-a-aa-a----aa-------------------------',
			'--aaaaaaaaaaaaaaaaaaaa---aa--a-aa-a-aa-a----aa---aaaaaaaaaaaaaaaaaaaa--',
			'-------------------------aa--a-aa-a-aa-a-aaaa--------------------------',
			' --------------------------------------------------------------------- ',
			'  -------------------------------------------------------------------  ',
		],
	},
	background: {
		pixelSize: 8,
		pallette: {
			"a": color(157, 194, 216),
			"-": color(38, 45, 57, 150),
			" ": color(255, 0),
		},
		art: [
			'  -------------------------------------------------------------------  ',
			' --------------------------------------------------------------------- ',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			'-----------------------------------------------------------------------',
			' --------------------------------------------------------------------- ',
			'  -------------------------------------------------------------------  ',
		],
	},

	button: {
		pixelSize: 4,
		pallette: {
			"0": color(38, 45, 57),
			"1": color(60, 92, 132),
			"2": color(157, 194, 216),
			"3": color(224, 251, 252),
			"4": color(238, 108, 77),
			"5": color(212, 67, 34),
			"6": lerpColor(color(60, 92, 132), color(157, 194, 216), 0.5),
			".": color(255, 0),

		},
		art: [
			"..000000000000000000000000000000000000..",
			".00222222222222222222222222222222222200.",
			"0022111111111111111111111111111111112200",
			"0221222222222222222222222222222222221220",
			"0212222222222222222222222222222222222120",
			"0212222222222222222222222222222222222120",
			"0212222222222222222222222222222222222120",
			"0212222222222222222222222222222222222120",
			"0212222222222222222222222222222222222120",
			"0262222222222222222222222222222222222620",
			"0262222222222222222222222222222222222620",
			"0262222222222222222222222222222222222620",
			"0262222222222222222222222222222222222620",
			"0632222222222222222222222222222222222360",
			"0632222222222222222222222222222222222360",
			"0663222222222222222222222222222222223660",
			"0166333333333333333333333333333333336610",
			"0016666666666666666666666666666666666100",
			".00111111111111111111111111111111111100.",
			"..000000000000000000000000000000000000..",
		]
	},
	buttonPressed: {
		pixelSize: 4,
		pallette: {
			"0": color(38, 45, 57),
			"1": color(60, 92, 132),
			"2": color(157, 194, 216),
			"3": color(224, 251, 252),
			"4": color(238, 108, 77),
			"5": color(212, 67, 34),
			"6": lerpColor(color(60, 92, 132), color(157, 194, 216), 0.5),
			".": color(255, 0),

		},
		art: [
			"........................................",
			"........................................",
			"..000000000000000000000000000000000000..",
			".00222222222222222222222222222222222200.",
			"0022111111111111111111111111111111112200",
			"0221222222222222222222222222222222221220",
			"0212222222222222222222222222222222222120",
			"0212222222222222222222222222222222222120",
			"0212222222222222222222222222222222222120",
			"0212222222222222222222222222222222222120",
			"0212222222222222222222222222222222222120",
			"0262222222222222222222222222222222222620",
			"0262222222222222222222222222222222222620",
			"0262222222222222222222222222222222222620",
			"0262222222222222222222222222222222222620",
			"0632222222222222222222222222222222222360",
			"0632222222222222222222222222222222222360",
			"0063333333333333333333333333333333333600",
			".00666666666666666666666666666666666600.",
			"..000000000000000000000000000000000000..",
		]
	},

	healthbar1: {
		pixelSize: 5,
		pallette: {
			'.': color(255, 0),
			'0': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.2),
			'1': color(157, 194, 216),
			'2': lerpColor(color(224, 251, 252), color(157, 194, 216), 0.8),
			'3': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.5),
			'4': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.7),
			'5': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.8),
			'6': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.6),
			'7': color(38, 45, 57),
		},
		art: [
			".77777777777777777777777777777777777777777777777777777777777777777777777777",
			"72222222227111111111700000000073333333337666666666744444444475555555555557.",
			"7222222222711111111170000000007333333333766666666674444444447555555555557..",
			"722222222271111111117000000000733333333376666666667444444444755555555557...",
			".7777777777777777777777777777777777777777777777777777777777777777777777....",
		]
	},
	healthbar2: {
		pixelSize: 5,
		pallette: {
			'.': color(255, 0),
			'0': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.2),
			'1': color(157, 194, 216),
			'2': lerpColor(color(224, 251, 252), color(157, 194, 216), 0.8),
			'3': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.5),
			'4': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.7),
			'5': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.8),
			'6': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.6),
			'7': color(38, 45, 57),
		},
		art: [
			".77777777777777777777777777777777777777777777777777777777777777777777777777",
			"72222222227111111111700000000073333333337666666666744444444447777777777777.",
			"7222222222711111111170000000007333333333766666666674444444444777777777777..",
			"722222222271111111117000000000733333333376666666667444444444477777777777...",
			".7777777777777777777777777777777777777777777777777777777777777777777777....",
		],
	},
	healthbar3: {
		pixelSize: 5,
		pallette: {
			'.': color(255, 0),
			'0': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.2),
			'1': color(157, 194, 216),
			'2': lerpColor(color(224, 251, 252), color(157, 194, 216), 0.8),
			'3': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.5),
			'4': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.7),
			'5': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.8),
			'6': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.6),
			'7': color(38, 45, 57),
		},
		art: [
			".77777777777777777777777777777777777777777777777777777777777777777777777777",
			"72222222227111111111700000000073333333337666666666777777777777777777777777.",
			"7222222222711111111170000000007333333333766666666677777777777777777777777..",
			"722222222271111111117000000000733333333376666666667777777777777777777777...",
			".7777777777777777777777777777777777777777777777777777777777777777777777....",
		]
	},
	healthbar4: {
		pixelSize: 5,
		pallette: {
			'.': color(255, 0),
			'0': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.2),
			'1': color(157, 194, 216),
			'2': lerpColor(color(224, 251, 252), color(157, 194, 216), 0.8),
			'3': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.5),
			'4': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.7),
			'5': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.8),
			'6': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.6),
			'7': color(38, 45, 57),
		},
		art: [
			".77777777777777777777777777777777777777777777777777777777777777777777777777",
			"72222222227111111111700000000073333333337777777777777777777777777777777777.",
			"7222222222711111111170000000007333333333777777777777777777777777777777777..",
			"722222222271111111117000000000733333333377777777777777777777777777777777...",
			".7777777777777777777777777777777777777777777777777777777777777777777777....",
		]
	},
	healthbar5: {
		pixelSize: 5,
		pallette: {
			'.': color(255, 0),
			'0': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.2),
			'1': color(157, 194, 216),
			'2': lerpColor(color(224, 251, 252), color(157, 194, 216), 0.8),
			'3': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.5),
			'4': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.7),
			'5': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.8),
			'6': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.6),
			'7': color(38, 45, 57),
		},
		art: [
			".77777777777777777777777777777777777777777777777777777777777777777777777777",
			"72222222227111111111700000000077777777777777777777777777777777777777777777.",
			"7222222222711111111170000000007777777777777777777777777777777777777777777..",
			"722222222271111111117000000000777777777777777777777777777777777777777777...",
			".7777777777777777777777777777777777777777777777777777777777777777777777....",
		]
	},
	healthbar6: {
		pixelSize: 5,
		pallette: {
			'.': color(255, 0),
			'0': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.2),
			'1': color(157, 194, 216),
			'2': lerpColor(color(224, 251, 252), color(157, 194, 216), 0.8),
			'3': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.5),
			'4': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.7),
			'5': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.8),
			'6': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.6),
			'7': color(38, 45, 57),
		},
		art: [
			".77777777777777777777777777777777777777777777777777777777777777777777777777",
			"72222222227111111111777777777777777777777777777777777777777777777777777777.",
			"7222222222711111111177777777777777777777777777777777777777777777777777777..",
			"722222222271111111117777777777777777777777777777777777777777777777777777...",
			".7777777777777777777777777777777777777777777777777777777777777777777777....",
		]
	},
	healthbar7: {
		pixelSize: 5,
		pallette: {
			'.': color(255, 0),
			'0': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.2),
			'1': color(157, 194, 216),
			'2': lerpColor(color(224, 251, 252), color(157, 194, 216), 0.8),
			'3': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.5),
			'4': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.7),
			'5': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.8),
			'6': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.6),
			'7': color(38, 45, 57),
		},
		art: [
			".77777777777777777777777777777777777777777777777777777777777777777777777777",
			"72222222227777777777777777777777777777777777777777777777777777777777777777.",
			"7222222222777777777777777777777777777777777777777777777777777777777777777..",
			"722222222277777777777777777777777777777777777777777777777777777777777777...",
			".7777777777777777777777777777777777777777777777777777777777777777777777....",
		],
	},
	healthbar8: {
		pixelSize: 5,
		pallette: {
			'.': color(255, 0),
			'0': lerpColor(color(157, 194, 216), color(60, 92, 132), 0.2),
			'1': color(157, 194, 216),
			'2': lerpColor(color(224, 251, 252), color(157, 194, 216), 0.8),
			'3': lerpColor(color(157, 194, 216), color(29, 60, 97), 0.5),
			'4': lerpColor(color(157, 194, 216), color(29, 60, 97), 0.7),
			'5': lerpColor(color(157, 194, 216), color(29, 60, 97), 0.8),
			'6': lerpColor(color(157, 194, 216), color(29, 60, 97), 0.6),
			'7': color(38, 45, 57),
		},
		art: [
			".77777777777777777777777777777777777777777777777777777777777777777777777777",
			"77777777777777777777777777777777777777777777777777777777777777777777777777.",
			"7777777777777777777777777777777777777777777777777777777777777777777777777..",
			"777777777777777777777777777777777777777777777777777777777777777777777777...",
			".7777777777777777777777777777777777777777777777777777777777777777777777....",
		]
	},

};

var Camera = (function() {

	/*
	    A camera function to follow the player
	    
	    @constructor
	    @property x - x position in pixels
	    @property y - y position in pixels
	    @property lerpSpeed - intended to be used at the third parameter of lerp
	    @property scale - the amount of zoom
	*/
	var _Cam = function() {
		this.x = 0;
		this.y = 0;

		this.lerpSpeed = 0.05;
		this.scale = 1;
	};

	/* Use push/popMatrix to define what the camera follows  */
	_Cam.prototype.startLink = function() {
		pushMatrix();
	};
	_Cam.prototype.endLink = function() {
		popMatrix();
	};

	/* Confine the camera to the grid */
	_Cam.prototype.constrain = function() {
		this.x = constrain(this.x, -7400, 0);
		this.y = constrain(this.y, -7400, 0);
	};

	/* 
	    Translate the screen to the correct location
	    
	    @param {object} obj - The object to follow. Usually the Player. needs to have an x and y position.
	*/
	_Cam.prototype.follow = function(obj) {

		//lerp the object to the center of the screen
		this.x = lerp(this.x, width / 2 - (obj.x + obj.w / 2) * this.scale, this.lerpSpeed);
		this.y = lerp(this.y, height / 2 - (obj.y + obj.h / 2) * this.scale, this.lerpSpeed);

		//run the constrain method
		this.constrain();

		//transformations
		translate(~~this.x, ~~this.y);

		translate(width / 2, height / 2);
		scale(this.scale);
		translate(-width / 2, -height / 2);

	};

	/* update the scale. zoom in and out */
	_Cam.prototype.setScale = function(scl) {

		this.scale = lerp(this.scale, scl, this.lerpSpeed);
	};

	//shake the camera a bit
	_Cam.prototype.shake = function() {

		this.x += random(-2, 2);
		this.y += random(-2, 2);
	};

	//return a new instance of the camera
	return (new_.call(_Cam));
})();

var ParticleSystem = (function() {
	var _Particle = function(config) {
		this.x = config.x;
		this.y = config.y;

		this.xv = config.xv || 0;
		this.yv = config.yv || 0;

		this.w = 20;
		this.h = 20;
		this.deacc = config.deacc || 0.05;

		this.r = random(0, 360);

		this.clr = config.clr;
		this.clr2 = color(red(this.clr) - 10, green(this.clr) - 10, blue(this.clr) - 10);
		this.fade = 255;

		this.s = ~~random(3, 5);
		this.splicing = false;
	};
	_Particle.prototype.update = function() {
		this.px = this.x;
		this.py = this.y;

		this.x += this.xv * Time.deltaTime;
		this.y += this.yv * Time.deltaTime;

		if (this.xv > 0) {
			this.xv -= this.deacc * Time.deltaTime;
		} else {
			this.xv += this.deacc * Time.deltaTime;
		}

		if (this.yv > 0) {
			this.yv -= this.deacc * Time.deltaTime;
		} else {
			this.yv += this.deacc * Time.deltaTime;
		}

		if (this.xv < 0.2 && this.xv > -0.2) {
			this.xv = 0;
		}
		if (this.yv < 0.2 && this.yv > -0.2) {
			this.yv = 0;
		}
	};
	_Particle.prototype.display = function() {
		noStroke();
		fill(this.clr, this.fade);
		rect(this.x, this.y, this.s, this.s);
		rect(this.x + this.s, this.y + this.s, this.s, this.s);
		fill(this.clr2, this.fade);
		rect(this.x, this.y + this.s, this.s, this.s);
		rect(this.x + this.s, this.y, this.s, this.s);

		if (this.xv === 0 && this.yv === 0) {
			this.fade -= 8;
		}
		if (this.fade <= 0) {
			this.splicing = true;
		}
	};
	_Particle.prototype.checkColl = function(array) {

		//Define which block types to collide with
		var collideTypes = {
			"ground": false,
			"wall": false,
			"wallTop": true,
		};

		//Find the index in the array
		var indexX = floor(this.x / 40);
		var indexY = floor(this.y / 40);

		//Determine if there is a collision
		return (collideTypes[array[indexX][indexY].imgPath]);
	};

	//I should;'ve used inheritance but alas
	var _ParticleSystem = [];
	_ParticleSystem.add = function(config) {
		this.push(new_.call(_Particle, config));
	};
	_ParticleSystem.run = function(array) {

		for (var i = 0; i < this.length; i++) {
			this[i].update();
			this[i].display();
		}
		for (var i = 0; i < this.length; i++) {
			if (this[i].checkColl(array) || this[i].splicing) {
				this.splice(i, 1);
			}
		}
	};

	return _ParticleSystem;
})();

var BulletSystem = (function() {

	/*
	    Creates a bullet object
	    @constructor
	    @params config - information on the bullet
	    @property {number} config.x - x pos in pixels
	    @property {number} config.y - y pos in pixels
	    @property {number} config.size - width and height
	    @property {number} config.theta - velocity vector as an angle
	    @property {number} config.xVel - x magnitude of the velocity vector
	    @property {number} config.yVel - y magnitude of the velocity vector
	    @property {number} config.speed - velocity magnitude
	    @property {number} damage - self explanatory
	       
	*/
	var _Bullet = function(config) {
		this.x = config.x;
		this.y = config.y;

		this.size = config.size || 5;

		this.theta = config.theta;

		this.xVel = config.xVel || cos(config.theta);
		this.yVel = config.yVel || sin(config.theta);

		this.speed = config.speed;

		this.damage = 10;
	};

	/* Draw the bullet  */
	_Bullet.prototype.display = function() {

		pushMatrix();

		translate(this.x + this.size / 2, this.y + this.size / 2);
		rotate(this.theta);
		translate(-this.size / 2, -this.size / 2);

		image(imgs.bullet, 0, 0, this.size, this.size);

		popMatrix();
	};

	/* Move the bullet according to its velocity vector */
	_Bullet.prototype.update = function() {
		this.x += this.xVel * this.speed * Time.deltaTime;
		this.y += this.yVel * this.speed * Time.deltaTime;
	};

	/*
	    Determine if the bullet is hitting a wall
	    @params array - the array in which to check collisions
	    @returns {boolean} - is there a collision?
	*/
	_Bullet.prototype.checkColl = function(array) {

		//Define which block types to collide with
		var collideTypes = {
			"ground": false,
			"wall": false,
			"wallTop": true,
		};

		//Find the index in the array
		var indexX = floor(this.x / 40);
		var indexY = floor(this.y / 40);

		//Determine if there is a collision
		return (collideTypes[array[indexX][indexY].imgPath]);
	};

	var _BulletSystem = [];
	_BulletSystem.add = function(config) {
		this.push(new_.call(_Bullet, config));
	};
	_BulletSystem.run = function(array) {

		for (var i = 0; i < this.length; i++) {
			this[i].update();
			this[i].display();
		}
		for (var i = 0; i < this.length; i++) {
			if (this[i].checkColl(array) || this[i].splicing) {
				this.splice(i, 1);
			}
		}
	};

	return _BulletSystem;
})();

var PixelArtEntity = (function() {
	var _PixelArtEntity = function(config) {

		//Dimensions
		this.x = config.x;
		this.y = config.y;
		this.w = config.w;
		this.h = config.h;

		//image path
		this.imgPath = config.imgPath;

		//Frames per second if animatedy
		this.animationDelay = config.animationDelay || 0;
		this.timer = 0;
		this.index = 0;

	};
	_PixelArtEntity.prototype.display = function() {
		pushMatrix();
		translate(this.x, this.y);

		//Spin blocks in random directions to break up tiling pattern
		if (this.randomlyOriented) {
			translate(this.w / 2, this.h / 2);
			rotate(this.rot);
			translate(-this.w / 2, -this.h / 2);
		}


		switch (typeof this.imgPath) {

			//animated
			case "object":

				image(imgs[this.imgPath[this.index]], 0, 0, this.w, this.h);

				this.timer++;

				//Show the next frame
				if (this.timer * Time.deltaTime > this.animationDelay) {
					this.index++;
					this.timer = 0;
				}

				//Loop through the images    
				this.index = this.index % this.imgPath.length;

				break;

				//non-animated
			case "string":

				image(imgs[this.imgPath], 0, 0, this.w, this.h);

				break;

		}
		popMatrix();

	};
	return _PixelArtEntity;
})();

var Block = (function() {
	var _Block = function(config) {
		PixelArtEntity.call(this, config);

		//Should a random orientation be applied?
		this.randomlyOriented = config.randomlyOriented || false;
		this.rot = floor(random(0, 4)) * 90;

		//Is it collidable?
		this.solid = config.solid;

		//Settings for path finding
		this.counter = 0;
		this.checked = false;

		//Index in levels array
		this.indexX = ~~(this.x / World.blockWidth);
		this.indexY = ~~(this.y / World.blockWidth);

	};
	_Block.prototype = Object.create(PixelArtEntity.prototype);
	return _Block;
})();

var PlayerEntity = (function() {
	var _PlayerEntity = function(config) {
		PixelArtEntity.call(this, config);

		this.facing = 1;

		this.acc = 0.1;
		this.maxVel = 3;
		this.xVel = 0;
		this.yVel = 0;

		this.imgState = "static";

	};
	_PlayerEntity.prototype = Object.create(PixelArtEntity.prototype);

	/*
    _PlayerEntity.prototype.getImagePaths = function(){
	    if(abs(this.xVel) > 0.5 || abs(this.yVel) > 0.5){
	           return([
                    "barrel1",
                    "barrel2",
                    "barrel3",
                    "barrel4",
                    "barrel5"
	           ]);
	    }   
	    else{
	            return("barrel1");
	    }  
	};
	*/

	_PlayerEntity.prototype.checkColl = function(obj) {
		return (Math.rectRect(this.x, this.y, this.w, this.h, obj.x, obj.y, obj.w, obj.h) && obj.solid);
	};
	_PlayerEntity.prototype.collideX = function(obj) {

		if (this.checkColl(obj)) {
			if (this.xVel < 0) {
				this.x = obj.x + obj.w;
			} else if (this.xVel > 0) {
				this.x = obj.x - this.w;
			}
		}


	};
	_PlayerEntity.prototype.collideY = function(obj) {
		if (this.checkColl(obj)) {
			if (this.yVel > 0) {
				this.y = obj.y - this.h;
			} else if (this.yVel < 0) {
				this.y = obj.y + obj.h;
			}
		}
	};
	return _PlayerEntity;

})();

var Player = (function() {

	var keys = {};
	keyPressed = function() {
		keys[key.toString()] = true;
		keys[keyCode] = true;
	};
	keyReleased = function() {
		delete keys[key.toString()];
		delete keys[keyCode];
	};

	var _Player = function(config) {
		PlayerEntity.call(this, config);

		this.health = 100;
	};
	_Player.prototype = Object.create(PlayerEntity.prototype);

	_Player.prototype.updateX = function() {

		//Move Left
		if (keys[LEFT] || keys.a) {
			this.xVel -= this.acc * Time.deltaTime;
		}

		//Move Right
		else if (keys[RIGHT] || keys.d) {
			this.xVel += this.acc * Time.deltaTime;
		}

		//Deaccelerate
		else {
			this.xVel = lerp(this.xVel, 0, this.acc * Time.deltaTime);

			if (abs(this.xVel) <= 0.1) {
				this.xVel = 0;
			}
		}

		//Update position
		this.xVel = constrain(this.xVel, -this.maxVel, this.maxVel);
		this.x += this.xVel * Time.deltaTime;
	};
	_Player.prototype.updateY = function() {

		//Move up
		if (keys[UP] || keys.w) {
			this.yVel -= this.acc * Time.deltaTime;
		}

		//Move down	
		else if (keys[DOWN] || keys.s) {
			this.yVel += this.acc * Time.deltaTime;
		}

		//deaccelerate
		else {
			this.yVel = lerp(this.yVel, 0, this.acc * Time.deltaTime);

			if (abs(this.yVel) <= 0.1) {
				this.yVel = 0;
			}
		}

		//Update position
		this.yVel = constrain(this.yVel, -this.maxVel, this.maxVel);
		this.y += this.yVel * Time.deltaTime;
	};

	_Player.prototype.run = function() {

		if (mouseX < this.x + this.w / 2 + Camera.x) {

			this.facing = lerp(this.facing, -1, 0.1);

		} else {
			this.facing = lerp(this.facing, 1, 0.1);
		}

		//this.imgPath = this.getImagePaths();

		pushMatrix();
		translate(this.x + this.w / 2, this.y);
		scale(this.facing, 1);
		translate(-this.x - this.w / 2, -this.y);

		this.display();

		popMatrix();
	};

	return (new_.call(_Player, {
		x: 1040,
		y: 1040,
		w: 40,
		h: 40,
		imgPath: "ia",
		animationDelay: 4,
	}));
})();

var Enemy = (function() {

	var _Enemy = function(config) {
		PlayerEntity.call(this, config);

		this.speed = 2;

		this.size = 5;
	};
	_Enemy.prototype = Object.create(PlayerEntity.prototype);

	_Enemy.prototype.pathFind = function(x, y) {

		var found = false;
		var blockQueue = [];

		this.indexX = ~~((this.x) / 40);
		this.indexY = ~~((this.y) / 40) + 1;

		//Loop through a block array
		for (var i = 0; i < World.level.length; i++) {
			for (var j = 0; j < World.level[i].length; j++) {

				//reset the blocks
				World.level[i][j].counter = 0;
				World.level[i][j].checked = false;

				//Don't count solid blocks
				if (World.level[i][j].solid || World.level[i][j].imgPath === "wall" || World.level[i + 1][j].imgPath === "wallTop" || World.level[i][j-1].imgPath === "wallTop" ) {
					World.level[i][j].checked = true;
					World.level[i][j].counter = 10000;
				}

				//Identify the target block
				if (~~(x / World.blockWidth) === i && ~~(y / World.blockWidth) === j) {
					blockQueue.push(World.level[i][j]);
				}
			}
		}

		/* 
		    Loop through the block queue. 
		    
		    The block queue holds all possible blocks that 
		    we will consider as a potential route. 
		*/
		for (var i = 0; i < blockQueue.length; i++) {



			var surroundings = [
				World.level[blockQueue[i].indexX - 1][blockQueue[i].indexY],
				World.level[blockQueue[i].indexX + 1][blockQueue[i].indexY],
				World.level[blockQueue[i].indexX][blockQueue[i].indexY - 1],
				World.level[blockQueue[i].indexX][blockQueue[i].indexY + 1],
			];

			//Loop through the surroundings
			for (var j = 0; j < surroundings.length; j++) {

				/*
				    If the block hasn't already been found
				    The program adds it to the queue and 
				    and increments the counter
				*/

				if (!surroundings[j].checked) {
					surroundings[j].counter = blockQueue[i].counter + 1;
					surroundings[j].checked = true;


					blockQueue.push(surroundings[j]);
				}

				//Stop looping when it finds the start
				if (surroundings[j].indexX === this.indexX && surroundings[j].indexY === this.indexY) {

					found = true;
					i = blockQueue.length;
					j = surroundings.length;
				}

			}

		}


		if (found && World.level[this.indexX][this.indexY].counter > 1) {
			var surroundings = [
				World.level[this.indexX - 1][this.indexY],
				World.level[this.indexX + 1][this.indexY],
				World.level[this.indexX][this.indexY - 1],
				World.level[this.indexX][this.indexY + 1],
			];
			var directions = ["L", "R", "U", "D"];

			var path = {
				blockLength: this.counter,
				found: true,
			};

			for (var i = 0; i < surroundings.length; i++) {

				if (surroundings[i].counter === World.level[this.indexX][this.indexY].counter - 1) {
					path.nextStep = World.level[this.indexX][this.indexY];
					path.direction = directions[i];
				}
			}


			return (path);
		} else {
			return ({
				found: false,
			});
		}

	};
	/*
	_Enemy.prototype.findTarget = function(){
	    this.indexX = ~~(this.x / 40);
	    this.indexY = ~~(this.y / 40);
	    
	    var target;
	    while(!target){
	        
	        var targetIndexX = constrain(this.indexX + ~~random(-10, 10), 0, World.level.length - 1);   
	        
	        var targetIndexY = constrain(this.indexX + ~~random(-10, 10), 0, World.level.length - 1);   
	        
	        var targetBlock = World.level[targetIndexX][targetIndexY];
	        
	        if(!targetBlock.solid){
	            
	            target = targetBlock;   
	            
	        }
	    }
	    
	    return(target);
	};
	
	
	_Enemy.prototype.search = function(){
	    if(!this.target){
	        this.target = this.findTarget();
	    }
	    
	    
	};
	*/
	_Enemy.prototype.update = function() {


		var movementType = "towards";
		this.indexX = ~~((this.x + 20) / 40);
		this.indexY = ~~((this.y + 20) / 40);


		if (abs(this.indexX - ~~(Player.x / 40)) > 1 || abs(this.indexY - ~~(Player.y / 40)) > 1) {

			var surroundings = [
				World.level[this.indexX - 1][this.indexY],
				World.level[this.indexX + 1][this.indexY],
				World.level[this.indexX][this.indexY - 1],
				World.level[this.indexX][this.indexY + 1],
				World.level[this.indexX - 1][this.indexY - 1],
				World.level[this.indexX + 1][this.indexY - 1],
				World.level[this.indexX + 1][this.indexY + 1],
				World.level[this.indexX - 1][this.indexY + 1],
			];
			for (var i = 0; i < surroundings.length; i++) {

				if (surroundings[i].solid) {
					movementType = "pathfind";
				}
			}

		}

		switch (movementType) {
			case "towards":
				var theta = atan2(Player.y - this.y, Player.x - this.x);
				this.x += cos(theta) * this.speed * Time.deltaTime;
				this.y += sin(theta) * this.speed * Time.deltaTime;
				break;
			case "pathfind":
				var path = this.pathFind(Player.x, Player.y);
				if (path.found) {
					switch (path.direction) {
						case "U":
							this.y -= this.speed * Time.deltaTime;
							break;
						case "D":
							this.y += this.speed * Time.deltaTime;
							break;
						case "L":
							this.x -= this.speed * Time.deltaTime;
							break;
						case "R":
							this.x += this.speed * Time.deltaTime;
							break;
					}
				} else {
					this.splicing = true;
				}
				break;
		}

		if (abs(this.indexX - ~~(Player.x / 40)) + abs(this.indexY - ~~(Player.y / 40)) > 30) {
			this.splicing = true;
		}

	};

	return (_Enemy);

})();

var Text = (function() {
	return (function(txt, x, y, size, clr, shadow) {
		var Y = y;
		var index = 0;
		var lineCount = 0;
		var str = txt.split('/');
		for (var i = 0; i < txt.length; i++) {
			var art;

			switch (txt[i].toUpperCase()) {
				case '.':
					art = [
						'     ',
						'     ',
						'     ',
						'     ',
						'     ',
						'     ',
						' 0   '
					];
					break;
				case 'A':
					art = [
						'  000',
						' 0   0',
						' 0   0',
						' 00000',
						' 0   0',
						' 0   0',
						' 0   0'
					];
					break;
				case 'B':
					art = [
						' 0000',
						' 0   0',
						' 0   0',
						' 0000',
						' 0   0',
						' 0   0',
						' 0000'
					];
					break;
				case 'C':
					art = [
						'  000',
						' 0   0',
						' 0',
						' 0',
						' 0',
						' 0   0',
						'  000'
					];
					break;
				case 'D':
					art = [
						' 000',
						' 0  0',
						' 0   0',
						' 0   0',
						' 0   0',
						' 0  0',
						' 000'
					];
					break;
				case 'E':
					art = [
						' 00000',
						' 0',
						' 0',
						' 0000',
						' 0',
						' 0',
						' 00000'
					];
					break;
				case 'F':
					art = [
						' 00000',
						' 0',
						' 0',
						' 0000',
						' 0',
						' 0',
						' 0'
					];
					break;
				case 'G':
					art = [
						'  000',
						' 0   0',
						' 0',
						' 0  00',
						' 0   0',
						' 0   0',
						'  000'
					];
					break;
				case 'H':
					art = [
						' 0   0',
						' 0   0',
						' 0   0',
						' 00000',
						' 0   0',
						' 0   0',
						' 0   0'
					];
					break;
				case 'I':
					art = [
						' 00000',
						'   0',
						'   0',
						'   0',
						'   0',
						'   0',
						' 00000'
					];
					break;
				case 'J':
					art = [
						'   000',
						'    0',
						'    0',
						'    0',
						'    0',
						' 0  0',
						'  00'
					];
					break;
				case 'K':
					art = [
						' 0   0',
						' 0  0',
						' 0 0',
						' 00',
						' 0 0',
						' 0  0',
						' 0   0'
					];
					break;
				case 'L':
					art = [
						' 0',
						' 0',
						' 0',
						' 0',
						' 0',
						' 0',
						' 00000'
					];
					break;
				case 'M':
					art = [
						' 0   0',
						' 00 00',
						' 0 0 0',
						' 0   0',
						' 0   0',
						' 0   0',
						' 0   0'
					];
					break;
				case 'N':
					art = [
						' 00  0',
						' 00  0',
						' 0 0 0',
						' 0 0 0',
						' 0 0 0',
						' 0  00',
						' 0  00'
					];
					break;
				case 'O':
					art = [
						'  000',
						' 0   0',
						' 0   0',
						' 0   0',
						' 0   0',
						' 0   0',
						'  000'
					];
					break;
				case 'P':
					art = [
						' 0000',
						' 0   0',
						' 0   0',
						' 0000',
						' 0',
						' 0',
						' 0'
					];
					break;
				case 'Q':
					art = [
						'  000',
						' 0   0',
						' 0   0',
						' 0   0',
						' 0  00',
						' 0   0',
						'  000 0'
					];
					break;
				case 'R':
					art = [
						' 0000',
						' 0   0',
						' 0   0',
						' 0000',
						' 0 0',
						' 0  0',
						' 0   0'
					];
					break;
				case 'S':
					art = [
						'  000',
						' 0   0',
						' 0',
						'  000',
						'     0',
						' 0   0',
						'  000'
					];
					break;
				case 'T':
					art = [
						' 00000',
						'   0',
						'   0',
						'   0',
						'   0',
						'   0',
						'   0'
					];
					break;
				case 'U':
					art = [
						' 0   0',
						' 0   0',
						' 0   0',
						' 0   0',
						' 0   0',
						' 0   0',
						'  000'
					];
					break;
				case 'V':
					art = [
						' 0   0',
						' 0   0',
						' 0   0',
						' 0   0',
						'  0 0',
						'  0 0',
						'   0 '
					];
					break;
				case 'W':
					art = [
						' 0   0',
						' 0   0',
						' 0   0',
						' 0 0 0',
						' 0 0 0',
						' 00 00',
						' 0   0'
					];
					break;
				case 'X':
					art = [
						' 0   0',
						' 0   0',
						'  0 0 ',
						'   0',
						'  0 0',
						' 0   0',
						' 0   0'
					];
					break;
				case 'Y':
					art = [
						' 0   0',
						' 0   0',
						'  0 0 ',
						'   0',
						'   0',
						'   0',
						'   0'
					];
					break;
				case 'Z':
					art = [
						' 00000',
						'     0',
						'    0',
						'   0',
						'  0',
						' 0',
						' 00000'
					];
					break;
				case '1':
					art = [
						'   0  ',
						'  00',
						' 0 0',
						'   0',
						'   0',
						'   0',
						' 00000'
					];
					break;
				case '2':
					art = [
						'  000',
						' 0   0',
						'     0',
						'    0',
						'   0',
						'  0 ',
						' 00000'
					];
					break;
				case '3':
					art = [
						'  000',
						'     0',
						'     0',
						'  000',
						'     0',
						'     0',
						'  000'
					];
					break;
				case '4':
					art = [
						' 0   0',
						' 0   0',
						' 0   0',
						' 00000',
						'     0',
						'     0',
						'     0'
					];
					break;
				case '5':
					art = [
						' 00000',
						' 0    ',
						' 0    ',
						' 0000',
						'     0',
						'     0',
						' 0000'
					];
					break;
				case '6':
					art = [
						'  000 ',
						' 0   0',
						' 0    ',
						' 0000',
						' 0   0',
						' 0   0',
						'  000'
					];
					break;
				case '7':
					art = [
						' 00000',
						'     0',
						'    0  ',
						'   0',
						'  0  ',
						'  0   ',
						'  0'
					];
					break;
				case '8':
					art = [
						'  000 ',
						' 0   0',
						' 0   0 ',
						'  000',
						' 0   0',
						' 0   0',
						'  000'
					];
					break;
				case '9':
					art = [
						'  000 ',
						' 0   0',
						' 0   0 ',
						'  0000',
						'     0',
						'     0',
						'  000'
					];
					break;
				case '0':
					art = [
						'  000 ',
						' 0   0',
						' 0   0 ',
						' 0 0 0',
						' 0   0',
						' 0   0',
						'  000'
					];
					break;
				case '-':
					art = [
						'',
						'',
						'',
						'  000',
						'',
						'',
						''
					];
					break;

				case '/':
					Y += size * 1.3;
					index = -1;
					art = [];
					lineCount++;
					break;
				default:
					art = [];
					break;
			}
			if (shadow) {
				fill(0);
				for (var a = 0; a < 360; a += 90) {
					for (var j = 0; j < art.length; j++) {
						for (var k = 0; k < art[j].length; k++) {
							if (art[j][k] === '0') {
								rect(k * size / 7 + x + index * size - str[lineCount].length * size / 2 + cos(a) * size / 14, j * size / 7 + Y - str.length * size / 2 + sin(a) * size / 14, size / 7 + 0.5, size / 7 + 0.5);
							}
						}
					}
				}
			}
			fill(clr);
			for (var j = 0; j < art.length; j++) {
				for (var k = 0; k < art[j].length; k++) {
					if (art[j][k] === '0') {
						rect(k * size / 7 + x + index * size - str[lineCount].length * size / 2, j * size / 7 + Y - str.length * size / 2, size / 7 + 0.5, size / 7 + 0.5);
					}
				}
			}
			index++;
		}
	});
})();

var Buttons = (function() {
	var _Button = function(config) {
		this.x = config.x;
		this.y = config.y;

		this.w = 150;
		this.h = 75;

		this.txt = config.txt;
		this.to = config.to;

		this.txtY = 0;

		this.img = 'button';


	};
	_Button.prototype.display = function() {
		image(imgs[this.img], this.x, this.y, this.w, this.h);
		fill(60, 92, 132);

		pushMatrix();
		translate(this.x + this.w / 2, this.y + this.h / 2);
		scale(0.2);
		stroke(255);
		strokeWeight(2);
		Text(this.txt + ' ', 50, this.txtY, 100);
		noStroke();
		popMatrix();
	};
	_Button.prototype.checkColl = function() {
		return (
			mouseX > this.x &&
			mouseY > this.y &&
			mouseX < this.x + this.w &&
			mouseY < this.y + this.h
		);
	};
	_Button.prototype.update = function() {
		this.img = 'button';
		this.txtY = 0;
		if (this.checkColl()) {
			this.img = 'buttonPressed';
			this.txtY = 24;
			cursor('pointer');
			if (click) {
				scene = this.to;
			}
		}

	};
	_Button.prototype.run = function() {
		this.update();
		this.display();
	};
	return ({
		play: new _Button({
			x: 225,
			y: 425,
			txt: 'Start',
			to: 'play',
		}),
		how: new _Button({
			x: 50,
			y: 425,
			txt: 'How',
			to: 'how',
		}),
		shop: new _Button({
			x: 400,
			y: 425,
			txt: 'About',
			to: 'about',
		}),
		back: new _Button({
			x: 225,
			y: 425,
			txt: 'Back',
			to: 'menu',
		}),

	});
})();

var World = (function() {


	//randomSeed(8);

	var _World = {
		level: [],
		bitmap: [],

		width: 200,
		height: 200,

		blockWidth: 40,

		enemies: [],

		rays: [],

		timer: 500,

		highScore: 0,
		timeAlive: 0,
	};

	_World.collTypes = {
		"-": false,
		"#": true,
		"W": false,
		"@": true,
	};
	_World.blockTypes = {
		"-": "ground",
		"#": "wallTop",
		"W": "wall",
		"@": "wallTop",
	};


	var _Ray = function(x, y, endX, endY) {

		//Starting point
		this.x = x;
		this.y = y;

		//directional vector
		this.dirX = this.x - endX;
		this.dirY = this.y - endY;

		this.indexX = constrain(floor(x / _World.blockWidth), 0, _World.level[0].length - 1);
		this.indexY = constrain(floor(y / _World.blockWidth), 0, _World.level.length - 1);

		this.targetIndexX = constrain(floor(endX / _World.blockWidth), 0, _World.level[0].length - 1);
		this.targetIndexY = constrain(floor(endY / _World.blockWidth), 0, _World.level.length - 1);

		//Total distance
		this.length = sqrt(this.dirX * this.dirX + this.dirY * this.dirY);
		this.distTravelled = 0;

		//Normalize direction vector
		this.dirX /= this.length;
		this.dirY /= this.length;

	};

	//Run the DDA algorithm
	_Ray.prototype.cast = function() {


		//Find the floating point index in the this.level array
		this.indexX = this.x / _World.blockWidth;
		this.indexY = this.y / _World.blockWidth;

		/*
		    Calculate the displacement to the corner
		     __
		    |. |   Ie the distance from the point to the top left corner
		    |__|
		   
		*/

		this.dx = (floor(this.indexX) - this.indexX) * _World.blockWidth;
		this.dy = (floor(this.indexY) - this.indexY) * _World.blockWidth;

		/*
	        Take into account the direction of the ray. 
	        We want the displacement to the corner in which quadrant the ray is pointing
		     __
		    | .|   Ie the distance from the point to the bottom right corner
		    |__|
	    
	    */
		if (this.dirX < 0) {
			this.dx = (ceil(this.indexX) - this.indexX) * _World.blockWidth;
		}
		if (this.dirY < 0) {
			this.dy = (ceil(this.indexY) - this.indexY) * _World.blockWidth;
		}


		//This part is to fix a bug 
		//Basically just ensure that the displacement is correct if the ray is stepping from an edge
		if (this.dx === 0) {
			this.dx = -_World.blockWidth * abs(this.dirX) / this.dirX;
		}
		if (this.dy === 0) {
			this.dy = -_World.blockWidth * abs(this.dirY) / this.dirY;
		}


		/*
		
		    Knowing the displacement to the corner in both the x and y direction,
		    calculate the Euclidean (diagonal) distance with the dx or dy as a side
		    
		    Sorry for the bad explanation hopefully the visual helps
		    
		          dx
		        ----+      
		    ________   
		    |   |  /|  |  dy          / is the ray
		    |___|_/_|  + 
		    |   |/  |
		    |___|___|
		    
		
		    Your eye automatically can tell that the ray will leave the cell first when 
		    we use the dy value as the side of the triangle rather than the dx value which 
		    needs 3 slashes (/) rather than 2.
		    
		    The math below is basically the distance formula and pythagorean formula rearranged to 
		    mathematically calculate which distance is shorter
		    
		    NOTE: My algorithm could definitely be optimized and simplified but I spent way 
		    too long figuring it out so this is what you get.
		    
		    NOTE TO FUTURE LIAM: The ^ operator does NOT mean exponent in js
		  
		*/

		var sideDistHorizontal = sq(this.dx) + sq(this.dx * this.dirY / this.dirX);
		var sideDistVertical = sq(this.dy) + sq(this.dy * this.dirX / this.dirY);


		//Check to see whether we shoukd rely upon the dx or dy value. 
		if (sideDistHorizontal < sideDistVertical) {

			//Increment the x and y value of the ray
			this.x += this.dx;
			this.y += this.dx * this.dirY / this.dirX;

		} else {

			//Increment the x and y value of the array
			this.x += this.dy * this.dirX / this.dirY;
			this.y += this.dy;
		}

		//Calculate the index of the square that the ray is in
		this.indexX = constrain(floor((this.x / _World.blockWidth)), 0, _World.bitmap[0].length - 1);
		this.indexY = constrain(floor((this.y / _World.blockWidth)), 0, _World.bitmap.length - 1);

	};

	//Create an 3x3 array of the neighbor tiles
	_World.getNeighbors = function(i, j) {
		return ([
			[this.bitmap[i - 1][j - 1], this.bitmap[i][j - 1], this.bitmap[i + 1][j - 1]],
			[this.bitmap[i - 1][j], this.bitmap[i + 1][j]],
			[this.bitmap[i - 1][j + 1], this.bitmap[i][j + 1], this.bitmap[i + 1][j + 1]]
		]);
	};

	//set a rectangle box to the alive state
	_World.setState = function(state, x, y, w, h) {
		for (var i = x; i < x + w; i++) {
			for (var j = y; j < y + h; j++) {
				this.bitmap[i][j] = state;
			}
		}
	};

	//An algorithm to find a subset of an 2D array
	_World.cullArray = function(array, x, y, w, h) {

		//Convert pixels into indices in the array.
		var startX = max(round(x / this.blockWidth), 0);
		var startY = max(round(y / this.blockWidth), 0);

		var indexWidth = ceil((w / this.blockWidth));
		var indexHeight = ceil((h / this.blockWidth));

		//bottom right corner index values
		var endX = min(startX + indexWidth, array[0].length);
		var endY = min(startY + indexHeight, array.length);

		//Create a new array
		var newArray = [];

		//Start looping
		for (var i = startX; i < endX; i++) {

			//Create a temporary row array
			var row = [];

			//fill the row array with the blocks from the old array
			for (var j = startY; j < endY; j++) {
				row.push(array[i][j]);
			}

			//add the row to the new array
			newArray.push(row);
		}

		return (newArray);

	};

	//Create a map
	_World.initiate = function() {

		//Fill an array with random bits (0 or 1)
		for (var i = 0; i < this.width; i++) {

			//create a placeholder array for each row
			var tempArray = [];

			//Add random bits to row
			for (var j = 0; j < this.height; j++) {
				tempArray.push(["#", "-"].pick());
			}

			//Add the row to the level
			this.bitmap.push(tempArray);
		}

		//Ensure borders are smooth
		this.setState("#", 0, 0, this.width, 3);
		this.setState("#", 0, 0, 3, this.height);
		this.setState("#", this.width - 3, 0, 3, this.height);
		this.setState("#", 0, this.height - 3, this.width, 3);

		//Create pathways through the map to get rid of isolated pockets
		this.setState("-", 25, 25, this.width - 50, 1);
		this.setState("-", 25, 25, 1, this.height - 50);
		this.setState("-", this.width - 25, 25, 1, this.height - 50);
		this.setState("-", 25, this.height - 25, this.width - 50, 1);

		//Make sure the player spawns in a good place
		this.setState("-", 23, 23, 5, 5);

		//Run xacer smooth to create the map
		for (var iter = 0; iter < 10; iter++) {
			for (var i = 1; i < this.bitmap.length - 1; i++) {
				for (var j = 1; j < this.bitmap[i].length - 1; j++) {

					//get the array of neighbors
					var neighbors = this.getNeighbors(i, j);

					//is it alive (#) or dead (-)
					var state = this.bitmap[i][j];

					//Count up the number of neighbors in the 'alive' state
					var numNeighbors = 0;
					for (var k = 0; k < neighbors.length; k++) {
						for (var l = 0; l < neighbors[k].length; l++) {
							if (neighbors[k][l] === "#") {
								numNeighbors++;
							}
						}
					}

					//xacer smooth logic
					// More than 4 neighbors brings to life while less than 4 kills it
					if (state === "-" && numNeighbors >= 5) {
						this.bitmap[i][j] = "#";
					} else if (state === "#" && numNeighbors <= 3) {
						this.bitmap[i][j] = "-";
					}

				}
			}
		}

		//Create walls
		for (var i = 1; i < this.bitmap.length - 1; i++) {
			for (var j = 1; j < this.bitmap[i].length - 1; j++) {

				var neighbors = this.getNeighbors(i, j);

				//Find the bottom edge of walls
				if (this.bitmap[i][j] === "#" && this.bitmap[i][j + 1] === "-") {

					this.bitmap[i][j] = "@";
					this.bitmap[i][j + 1] = "W";
					this.bitmap[i][j + 2] = "-";
				}

				//Check to see if the block is an outside edge
				else if (this.bitmap[i][j] === "#" && (neighbors[0][1] === "-" || neighbors[1][0] === "-" || neighbors[1][1] === "-")) {
					this.bitmap[i][j] = "@";
				}
			}
		}


		//Replace with blocks 
		for (var i = 0; i < this.bitmap.length; i++) {

			var tempArray = [];
			for (var j = 0; j < this.bitmap[i].length; j++) {
				tempArray.push(new_.call(Block, {
					x: i * this.blockWidth,
					y: j * this.blockWidth,
					w: this.blockWidth,
					h: this.blockWidth,
					imgPath: _World.blockTypes[this.bitmap[i][j]],
					randomlyOriented: true,
					solid: _World.collTypes[this.bitmap[i][j]]
				}));
			}

			this.level.push(tempArray);
		}


	};

	_World.lightDecay = {
		"-": 0.95,
		"#": 0.75,
		"W": 0.95,
		"@": 0.7,
	};
	_World.renderLighting = function() {



		//Create an smaller array based on which blocks are visible
		var newArray = this.cullArray(this.level, -Camera.x - this.blockWidth, -Camera.y - this.blockWidth, width + this.blockWidth * 2, height + this.blockWidth * 2);

		//Loop through each block
		for (var i = 0; i < newArray.length; i++) {
			for (var j = 0; j < newArray[i].length; j++) {

				//Create a new ray from the player to each block
				var ray = new_.call(_Ray, Player.x + Player.w / 2, Player.y + Player.h / 3, newArray[i][j].x + this.blockWidth / 2, newArray[i][j].y + this.blockWidth / 2);

				var canSee = 0;


				//Lighting strength
				var strength = 255;


				//Keep stepping until the ray has reached its destination. 
				while ((ray.targetIndexX !== ray.indexX || ray.targetIndexY !== ray.indexY) && strength > 1) {

					//Step the ray forward one block towards the target block
					ray.cast();
					strength *= this.lightDecay[this.bitmap[ray.indexX][ray.indexY]];

					//If it hits a wall edge, increment the canSee variable.
					//Hitting two wall edges is an indication that it should be cloaked in shadow
					if (this.bitmap[ray.indexX][ray.indexY] === "@" || this.bitmap[ray.indexX][ray.indexY] === "#") {
						canSee++;
					}

					if ((this.bitmap[ray.indexX][ray.indexY] === "W" || this.bitmap[ray.indexX][ray.indexY] === "-") && canSee > 1) {
						strength = 0;
					}

				}


				//Add the shadow over the block
				fill(30, 66, 52, 255 - strength);
				rect(newArray[i][j].x, newArray[i][j].y, this.blockWidth, this.blockWidth);


			}
		}

	};

	//Render the world
	_World.display = function() {

		var newArray = this.cullArray(this.level, -Camera.x - this.blockWidth, -Camera.y - this.blockWidth, width + this.blockWidth * 2, height + this.blockWidth * 2);

		for (var i = 0; i < newArray.length; i++) {
			for (var j = 0; j < newArray[i].length; j++) {
				newArray[i][j].display();
			}
		}
	};

	_World.addEnemy = function() {
		if (~~(this.timeAlive * 60) % this.timer === 0) {

			var added = false;

			while (!added) {
				var indX = constrain(~~(Player.x / 40) + ~~random(-10, 10), 0, 199);
				var indY = constrain(~~(Player.y / 40) + ~~random(-10, 10), 0, 199);

				if (_World.level[indX][indY].imgPath === "ground" && dist(_World.level[indX][indY].x, _World.level[indX][indY].y, Player.x, Player.y) > 100) {

					this.enemies.push(new Enemy({
						x: indX * _World.blockWidth,
						y: indY * _World.blockWidth - 30,
						w: 30,
						h: 30,
						imgPath: "grink",
					}));
					added = true;
				}
			}
		}

		if (~~(this.timeAlive * 60) % 100 === 0 && this.timer > 50) {
			this.timer -= 5;
		}
	};

	_World.run = function() {
		var newArray = this.cullArray(this.level, Player.x - this.blockWidth, Player.y - this.blockWidth, Player.w + this.blockWidth * 2, Player.h + this.blockWidth * 2);


		Player.updateX();
		for (var i = 0; i < newArray.length; i++) {
			for (var j = 0; j < newArray[i].length; j++) {
				Player.collideX(newArray[i][j]);

			}
		}

		Player.updateY();
		for (var i = 0; i < newArray.length; i++) {
			for (var j = 0; j < newArray[i].length; j++) {
				Player.collideY(newArray[i][j]);

			}
		}

		if (click) {

			var theta = atan2(mouseY - 300, mouseX - 300);
			BulletSystem.add({
				x: Player.x + Player.w / 2,
				y: Player.y + Player.h / 2,
				theta: theta,
				speed: 10,
			});
		}
		BulletSystem.run(this.level);



		this.addEnemy();

		for (var i = 0; i < this.enemies.length; i++) {
			this.enemies[i].update();
			this.enemies[i].display();
			if (this.enemies[i].size <= 0) {
				this.enemies[i].splicing = true;
			}
			if (dist(this.enemies[i].x, this.enemies[i].y, Player.x, Player.y) < Player.w / 2 + this.enemies[i].w / 2) {
				Player.health -= this.enemies[i].size / 50;
			}

		}

		for (var i = 0; i < this.enemies.length; i++) {
			for (var j = 0; j < this.enemies.length; j++) {
				if (i !== j && i < j) {
					if (abs(this.enemies[i].x - this.enemies[j].x) + abs(this.enemies[i].y - this.enemies[j].y) < (this.enemies[i].size / 2 + this.enemies[j].size / 2 + 20) && this.enemies[i].size < 20 && this.enemies[j].size < 20) {

						this.enemies[i].splicing = true;
						this.enemies[j].w += this.enemies[i].size;
						this.enemies[j].h += this.enemies[i].size;
						this.enemies[j].size += this.enemies[i].size;


						this.enemies[j].x = (this.enemies[i].x + this.enemies[j].x) / 2;
						this.enemies[j].y = (this.enemies[i].y + this.enemies[j].y) / 2;

						for (var j = 0; j < random(5, 10); j++) {
							ParticleSystem.add({
								x: this.enemies[i].x + random(0, 30),
								y: this.enemies[i].y + random(0, 30),
								xv: random(-1, 1),
								yv: random(-1, 1),
								clr: color(132, 212, 97, 100),
							});
						}

					}
				}
			}
		}

		for (var i = 0; i < BulletSystem.length; i++) {
			for (var j = 0; j < this.enemies.length; j++) {
				if (dist(this.enemies[j].x, this.enemies[j].y, BulletSystem[i].x, BulletSystem[i].y) < this.enemies[j].w / 2 + this.enemies[j].size + 15 && !BulletSystem[i].splicing) {

					this.enemies[j].size -= 5;
					this.enemies[j].w -= 5;
					this.enemies[j].h -= 5;
					BulletSystem[i].splicing = true;

				}
			}
		}

		for (var i = 0; i < this.enemies.length; i++) {
			if (this.enemies[i].splicing) {

				if (this.enemies[i].size < 2) {
					for (var j = 0; j < random(5, 10); j++) {
						ParticleSystem.add({
							x: this.enemies[i].x + random(0, 30),
							y: this.enemies[i].y + random(0, 30),
							xv: random(-1, 1),
							yv: random(-0, -0.5),
							clr: color(207, 19, 53),
						});
					}
				}
				this.enemies.splice(i, 1);

			}
		}


		this.renderLighting();

	};

	_World.reset = function() {
		BulletSystem.length = 0;
		ParticleSystem.length = 0;
		this.enemies.length = 0;

		Player.x = 1040;
		Player.y = 1040;
		Player.health = 100;

		this.timeAlive = 0;
		this.timer = 500;
	};

	return _World;
})();

var Scenes = (function() {
	var curLoad = 0;


	Array.prototype.pick = function() {
		return (this[~~random(0, this.length)]);
	};
	Math.rectRect = function(x1, y1, w1, h1, x2, y2, w2, h2) {
		return (x1 + w1 > x2 && y1 + h1 > y2 && x1 < x2 + w2 && y1 < y2 + h2);
	};

	mouseClicked = function() {
		click = true;
	};

	return ({
		load: function() {
			if (curLoad < Object.keys(imgs).length) {

				//Reset Defaults
				background(255, 0);
				noStroke();

				//Get the correct image object
				var img = imgs[Object.keys(imgs)[curLoad]];

				//Loop through and render pixel art
				for (var i = 0; i < img.art.length; i++) {
					for (var j = 0; j < img.art[i].length; j++) {
						fill(img.pallette[img.art[i][j]]);
						rect(j * img.pixelSize, i * img.pixelSize, ceil(img.pixelSize), ceil(img.pixelSize));
					}
				}

				//Draw anything additional on top
				if (img.d) {
					img.d();
				}

				//Replace image object with a new image
				imgs[Object.keys(imgs)[curLoad]] = get(0, 0, img.art[0].length * img.pixelSize, img.art.length * img.pixelSize);

				//Increment to next image
				curLoad++;

				//Switch to the game when done loading
				if (curLoad === Object.keys(imgs).length) {
					scene = 'menu';
				}
			}

			//Loading screen
			background(0);
			fill(255);
			textAlign(CENTER, CENTER);
			textSize(20);
			text("Loading", width / 2, height / 2);

		},
		play: function() {
			background(255, 0, 0);

			Camera.startLink();
			Camera.follow(Player);

			World.display();

			World.run();
			Player.run();

			ParticleSystem.run(World.level);

			Camera.endLink();

			if (Player.health > 0) {
				image(imgs['healthbar' + min(ceil(map(Player.health, 0, 100, 8, 1)), 7)], 50, 50);
			} else {
				scene = "menu";
				if (World.highScore < World.timeAlive) {
					World.highScore = ~~World.timeAlive;
				}

				World.reset();
			}

			fill(255);
			Text("Time-" + ~~(World.timeAlive), 500, 62.5, 20);
			noStroke();

			World.timeAlive += Time.deltaTime / 60;
		},
		menu: function() {
			Camera.startLink();
			Camera.follow({
				x: ~~(cos(frameCount / 100) * 1000) + 2000,
				y: ~~(sin(frameCount / 100) * 2000) + 1000,
				w: 50,
				h: 50
			});
			World.display();

			Camera.endLink();

			imageMode(CENTER);
			image(imgs.title, 300, 250);
			imageMode(CORNER);

			Buttons.how.run();
			Buttons.play.run();
			Buttons.shop.run();

			Text("High Score-" + World.highScore, 475, 30, 15);


		},
		about: function() {
			Camera.startLink();
			Camera.follow({
				x: ~~(cos(frameCount / 100) * 1000) + 2000,
				y: ~~(sin(frameCount / 100) * 2000) + 1000,
				w: 50,
				h: 50
			});
			World.display();

			Camera.endLink();

			imageMode(CENTER);
			image(imgs.background, 300, 300);
			imageMode(CORNER);

			fill(255);
			stroke(255);
			strokeWeight(2);
			Text("About this Game", 300, 125, 25);
			noStroke();

			Text("Ibraheem Ahmed pledged to revive/ the hotlist and promote high/quality content. Now he is faced/with his hardest challenge yet-/The grink infestation from mars./Help him avoid his own downfall/and destroy the grinks.//Liam K appreciates the irony of a/low quality game calling out/a low quality meme.", 300, 260, 15);

			Buttons.back.run();
		},
		how: function() {
			Camera.startLink();
			Camera.follow({
				x: ~~(cos(frameCount / 100) * 1000) + 2000,
				y: ~~(sin(frameCount / 100) * 2000) + 1000,
				w: 50,
				h: 50
			});
			World.display();

			Camera.endLink();

			imageMode(CENTER);
			image(imgs.background, 300, 300);
			imageMode(CORNER);

			fill(255);
			stroke(255);
			strokeWeight(2);
			Text("Instructions", 300, 125, 25);
			noStroke();

			Text("WASD or Arrows to move/Click to shoot//Grinks merge to form super-Grinks/when they are close together.//Survive for as long as possible./Help IA avoid the grink threat.", 300, 260, 15);

			Buttons.back.run();
		}
	});
})();

World.initiate();

draw = function() {
	try {

		Scenes[scene]();

		click = false;

		Time.update();


	} catch (e) {
		if (!e.infiniteLoopNodeType) {
			println(e.stack.slice(0, e.stack.indexOf("at Processing")));
			//Program.restart();
			noLoop();
		}
	}
};
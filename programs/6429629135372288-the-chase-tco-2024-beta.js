/**
 * The Chase
 * Mindque Blast 2024
 * 
 * Created For TCO 2024 - Program Penguins
 * 
 * Click to Continue
 * 
 * 
 * 
 * Notes:
 * - created a Vector library from scratch to use instead of PVectors
 * - created wandering system for the cop cars
 * - the way i used IIFES in this game was partly inspired by Liam K, looking at one of his programs i quite liked how he used them and implemented it here
 * 
 **/

/* jshint esnext: true */

/** - Setup - **/
//{
smooth();
size(600, 600, P2D);

imageMode(CENTER);
textAlign(CENTER, CENTER);
rectMode(CENTER);
noStroke();

/** @created_by MKaelin368 (KWC) (c) 2018 
Prevents the new keyword memory leak on KA
*/
Object.constructor.prototype.new = function() {
	var obj = Object.create(this.prototype);
	this.apply(obj, arguments);
	return obj;
};

/** @created_by MKaelin368 (KWC) (c) 2018 
Prevents the KA Loop Timeout ()
*/
let setKALoopTimeout = function(ms) {
	var method_name = "KAInfiniteLoopSetTimeout";
	if (method_name in this) {
		this[method_name](ms >>> 0);
	}
};

//Vector Library fully made by me
const Vector = (function() {
	function Vector(x, y, z) {
		this.x = x || 0;
		this.y = y || 0;
		this.z = z || 0;
	}

	Vector.prototype.set = function(x, y, z) {
		this.x = x;
		this.y = y;
		this.z = z || 0;
	};

	Vector.prototype.add = function(v2) {
		this.x += v2.x;
		this.y += v2.y;
		this.z += v2.z;
	};

	Vector.prototype.subtract = function(v2) {
		this.x -= v2.x;
		this.y -= v2.y;
		this.z -= v2.z;
	};

	Vector.prototype.dot = function(v2) {
		return this.x * v2.x + this.y * v2.y + this.z * v2.z;
	};

	Vector.prototype.cross = function(v2) {
		const x = this.x,
			y = this.y,
			z = this.z;
		this.x = y * v2.z - z * v2.y;
		this.y = z * v2.x - x * v2.z;
		this.z = x * v2.y - y * v2.x;
	};

	Vector.prototype.magnitude = function() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
	};

	Vector.prototype.normalize = function() {
		const mag = this.magnitude();
		if (mag === 0) {
			this.x = this.y = this.z = 0;
		} else {
			this.x /= mag;
			this.y /= mag;
			this.z /= mag;
		}
	};

	Vector.prototype.mult = function(value) {
		if (value instanceof Vector) {
			this.x *= value.x;
			this.y *= value.y;
			this.z *= value.z;
		} else {
			this.x *= value;
			this.y *= value;
			this.z *= value;
		}
	};

	Vector.prototype.angleBetween = function(v2) {
		const dotProd = this.dot(v2);
		const magnitudes = this.magnitude() * v2.magnitude();
		if (magnitudes === 0) {
			return 0;
		}
		return Math.acos(dotProd / magnitudes);
	};

	Vector.prototype.toString = function() {
		return 'Vector(' + this.x + ', ' + this.y + ', ' + this.z + ')';
	};

	return Vector;
})();

//}

/** - Fonts - **/
const verdena = createFont("Verdena Bold");
const tib = createFont("Times Italic Bold");
const tb = createFont("Times Bold");
const fgb = createFont("franklin gothic medium", 70);

/** - Variables - **/
//{
let keys = [];
let page = 0;
let shakeIntensity = 0;
let chests = 0;
let curLoad = 0;
let noiseScale = 0.09;
let coins = 0;

let clicked, cameraOffset, player, button, buttons;

let world = {
	w: 50000,
	h: 50000,
	cam: Vector.new(0, 0)
};

//}

/** - Constants - **/
//{

const imgs = {
	cars: {
		Player: {
			w: 50,
			h: 50,
			d: function() {
				pushStyle();
				pushMatrix();
				translate(20, 25);
				fill(0);
				rect(-13, -10, 10, 14, 10);
				rect(13, -10, 10, 14, 10);
				rect(-13, 10, 10, 14, 10);
				rect(13, 10, 10, 14, 10);

				// colorful car body
				fill(255, 0, 0);
				rect(0, 0, 30, 50, 10);

				// windscreen
				fill(0);
				rect(0, -13, 20, 10, 10);




				popMatrix();


				popStyle();
			}
		},
		Cop: {
			w: 50,
			h: 50,
			d: function() {

				pushStyle();
				rectMode(CENTER);
				pushMatrix();
				translate(20, 25);
				fill(0);
				rect(-13, -10, 10, 14, 10);
				rect(13, -10, 10, 14, 10);
				rect(-13, 10, 10, 14, 10);
				rect(13, 10, 10, 14, 10);

				// colorful car body
				fill(255);
				rect(0, 0, 30, 50, 10);

				// windscreen
				fill(0);
				rect(0, -13, 20, 10, 10);

				fill(255, 0, 0);
				ellipse(-7, 0, 10, 10);
				fill(0, 0, 255);
				ellipse(7, 0, 10, 10);
				popMatrix();


				popStyle();
			}
		}


	},
	textures: {
		sand: {
			w: 600,
			h: 600,
			d: function() {
				for (let y = 0; y < height; y += 5) {
					for (let x = 0; x < width; x += 5) {
						let noiseValue = noise(x * noiseScale, y * noiseScale);
						let sandColor = color(0 + noiseValue * 40, 102 + noiseValue * 40, 0 + noiseValue * 40);

						fill(sandColor);
						noStroke();
						rect(x, y, 5, 5);
					}
				}
			}
		}
	},
	backgrounds: {
		game: {
			w: 600,
			h: 600,
			d: function() {
				background(0, 100, 200); // Set a blue background

				noStroke();
				let tileSize = 20; // Adjust the size of the tiles
				let detail = 0.03; // Adjust the level of detail

				for (let y = 0; y < height; y += tileSize) {
					for (let x = 0; x < width; x += tileSize) {
						let noiseValue = noise(x * detail, y * detail);
						let waveHeight = map(noiseValue, 0, 1, -10, 10);

						// Create a gradient color based on depth
						let depthColor = lerpColor(color(0, 100, 200), color(0, 50, 100), map(y + waveHeight, 0, height, 0, 1));
						fill(depthColor);

						// Draw rectangle with a wave-like effect
						rect(x, y + waveHeight, tileSize, tileSize);
					}
				}
			}
		}
	},
	treasure: {
		chest: {
			w: 59,
			h: 45,
			d: function(x, y) {
				this.x = x;
				this.y = y;
				pushMatrix();
				pushStyle();
				translate(this.x, this.y);
				translate(-2, -15);
				fill(140, 66, 28);
				noStroke();
				beginShape();
				vertex(50, 19);
				vertex(14, 19);
				bezierVertex(11, 23, 10, 28, 10, 32);
				vertex(10, 35);
				vertex(11, 53);
				vertex(15, 53);
				vertex(51, 53);
				vertex(53, 53);
				vertex(54, 35);
				vertex(54, 32);
				bezierVertex(54, 28, 53, 23, 50, 19);
				endShape(CLOSE);
				fill(253, 182, 47);
				beginShape();
				vertex(21, 19);
				bezierVertex(19, 22, 18, 25, 18, 28);
				vertex(18, 53);
				vertex(22, 53);
				vertex(22, 28);
				bezierVertex(22, 25, 23, 22, 25, 19);
				endShape(CLOSE);
				beginShape();
				vertex(43, 19);
				vertex(39, 19);
				bezierVertex(41, 22, 42, 25, 42, 28);
				vertex(42, 53);
				vertex(46, 53);
				vertex(46, 28);
				bezierVertex(46, 25, 45, 22, 43, 19);
				endShape(CLOSE);
				fill(219, 158, 41);
				quad(18, 39, 22, 39, 22, 41, 18, 41);
				quad(42, 39, 46, 39, 46, 41, 42, 41);
				fill(120, 57, 24);
				beginShape();
				vertex(11, 53);
				vertex(11, 55);
				vertex(29, 58);
				vertex(32, 56);
				vertex(35, 58);
				vertex(53, 55);
				vertex(53, 53);
				endShape(CLOSE);
				fill(253, 182, 47);
				beginShape();
				vertex(60, 28);
				bezierVertex(59, 23, 55, 19, 50, 19);
				vertex(50, 19);
				bezierVertex(53, 23, 54, 28, 54, 32);
				vertex(54, 35);
				vertex(53, 55);
				vertex(53, 58);
				vertex(59, 58);
				vertex(60, 42);
				bezierVertex(61, 40, 61, 37, 61, 35);
				bezierVertex(61, 33, 60, 30, 60, 28);
				endShape(CLOSE);
				beginShape();
				vertex(14, 19);
				vertex(14, 19);
				bezierVertex(9, 19, 5, 23, 4, 28);
				bezierVertex(3, 33, 3, 37, 4, 42);
				vertex(5, 58);
				vertex(11, 58);
				vertex(11, 55);
				vertex(10, 35);
				vertex(10, 32);
				bezierVertex(10, 28, 11, 23, 14, 19);
				endShape(CLOSE);
				fill(237, 171, 44);
				beginShape();
				vertex(11, 52);
				vertex(4, 52);
				vertex(5, 58);
				vertex(11, 58);
				vertex(11, 55);
				endShape(CLOSE);
				beginShape();
				vertex(53, 52);
				vertex(53, 55);
				vertex(53, 58);
				vertex(59, 58);
				vertex(60, 52);
				endShape(CLOSE);
				fill(48, 22, 10);
				beginShape();
				vertex(7, 32);
				bezierVertex(6, 32, 6, 32, 6, 31);
				bezierVertex(6, 30, 6, 30, 7, 30);
				bezierVertex(8, 30, 8, 30, 8, 31);
				bezierVertex(8, 32, 8, 32, 7, 32);
				endShape(CLOSE);
				beginShape();
				vertex(7, 40);
				bezierVertex(6, 40, 6, 40, 6, 39);
				bezierVertex(6, 38, 6, 38, 7, 38);
				bezierVertex(8, 38, 8, 38, 8, 39);
				bezierVertex(8, 40, 8, 40, 7, 40);
				endShape(CLOSE);
				beginShape();
				vertex(7, 48);
				bezierVertex(6, 48, 6, 48, 6, 47);
				bezierVertex(6, 46, 6, 46, 7, 46);
				bezierVertex(8, 46, 8, 46, 8, 47);
				bezierVertex(8, 48, 8, 48, 7, 48);
				endShape(CLOSE);
				beginShape();
				vertex(57, 32);
				bezierVertex(56, 32, 56, 32, 56, 31);
				bezierVertex(56, 30, 56, 30, 57, 30);
				bezierVertex(58, 30, 58, 30, 58, 31);
				bezierVertex(58, 32, 58, 32, 57, 32);
				endShape(CLOSE);
				beginShape();
				vertex(57, 40);
				bezierVertex(56, 40, 56, 40, 56, 39);
				bezierVertex(56, 38, 56, 38, 57, 38);
				bezierVertex(58, 38, 58, 38, 58, 39);
				bezierVertex(58, 40, 58, 40, 57, 40);
				endShape(CLOSE);
				beginShape();
				vertex(57, 48);
				bezierVertex(56, 48, 56, 48, 56, 47);
				bezierVertex(56, 46, 56, 46, 57, 46);
				bezierVertex(58, 46, 58, 46, 58, 47);
				bezierVertex(58, 48, 58, 48, 57, 48);
				endShape(CLOSE);
				fill(0, 0, 0, 41);
				quad(3, 34, 61, 34, 61, 36, 3, 36);
				fill(48, 22, 10);
				beginShape();
				vertex(34, 41);
				vertex(34, 39);
				bezierVertex(35, 38, 36, 37, 36, 35);
				bezierVertex(36, 33, 34, 31, 32, 31);
				bezierVertex(30, 31, 28, 33, 28, 35);
				bezierVertex(28, 37, 29, 38, 30, 39);
				vertex(30, 41);
				bezierVertex(27, 40, 26, 37, 26, 35);
				bezierVertex(26, 32, 29, 29, 32, 29);
				bezierVertex(35, 29, 38, 32, 38, 35);
				bezierVertex(38, 37, 37, 40, 34, 41);
				endShape(CLOSE);
				fill(253, 182, 47);
				beginShape();
				vertex(36, 41);
				vertex(35, 41);
				vertex(35, 40);
				bezierVertex(35, 38, 34, 37, 32, 37);
				bezierVertex(30, 37, 29, 38, 29, 40);
				vertex(29, 41);
				vertex(28, 41);
				bezierVertex(27, 41, 27, 41, 27, 42);
				vertex(27, 50);
				bezierVertex(27, 51, 27, 51, 28, 51);
				vertex(36, 51);
				bezierVertex(37, 51, 37, 51, 37, 50);
				vertex(37, 42);
				bezierVertex(37, 41, 37, 41, 36, 41);
				endShape(CLOSE);
				beginShape();
				vertex(31, 40);
				bezierVertex(31, 39, 31, 39, 32, 39);
				bezierVertex(33, 39, 33, 39, 33, 40);
				vertex(33, 41);
				vertex(31, 41);
				endShape(CLOSE);
				fill(48, 22, 10);
				beginShape();
				vertex(33, 45);
				bezierVertex(33, 44, 33, 44, 32, 44);
				bezierVertex(31, 44, 31, 44, 31, 45);
				bezierVertex(31, 45, 31, 46, 31, 46);
				vertex(31, 49);
				vertex(33, 49);
				vertex(33, 46);
				bezierVertex(33, 46, 33, 45, 33, 45);
				endShape(CLOSE);
				popStyle();
				popMatrix();
			}
		},
	}
};
//}

/** - Important Functions - **/
//{

// Simple collision detection function
function collide(fish, player) {
	var distX = fish.pos.x - player.pos.x;
	var distY = fish.pos.y - player.pos.y;
	var distance = sqrt(distX * distX + distY * distY);

	return distance < (fish.width / 2 + player.width / 2);
}

// Image Loading Function.
function load() {

	if (curLoad < Object.keys(imgs).length) {
		background(255, 0);
		var img = imgs[Object.keys(imgs)[curLoad]];
		for (var i in img) {
			background(255, 0);
			img[i].d();

			imgs[Object.keys(imgs)[curLoad]][i] = get(0, 0, img[i].w, img[i].h);
		}

		background(0, 0, 0, 0);
		curLoad++;

		if (curLoad === Object.keys(imgs).length) {
			page = 1;
		}
	}

	background(0);
	fill(255);
	textSize(width / 15);
	text("Loading... " + ~~(curLoad / +Object.keys(imgs).length * 100) + '%', width / 2, height / 2);

}

/** - Collision Detection - **/

//}

/** - Transitions - **/
//{

let s = 10;

function R(x, y) {
	this.x = x;
	this.y = y;
	this.img = get(this.x, this.y, width / s, height / s);
	this.w = width / s;
	this.h = height / s;
	this.ang = 0;
	this.vel = random(-5, 5);
	this.velX = random(2, 10) * (random() < 0.5 ? 1 : -1);
	this.velY = random(2, 10) * (random() < 0.5 ? 1 : -1);
}
R.prototype.update = function() {
	this.ang += this.vel;
	this.x += this.velX;
	this.y += this.velY;
};
R.prototype.display = function() {
	pushMatrix();
	translate(this.x + width / s / 2, this.y + height / s / 2);
	rotate(this.ang);

	imageMode(CENTER);
	image(this.img, 0, 0);
	popMatrix();
};

function Trans() {
	this.t = [];
	this.running = false;
}
Trans.prototype.update = function() {
	for (var x = 0; x < width; x += width / s) {
		for (var y = 0; y < height; y += height / s) {
			this.t.push(R.new(x, y));
		}
	}
};
Trans.prototype.display = function() {
	if (this.running) {
		for (var i = this.t.length - 1; i >= 0; i--) {
			var t = this.t[i];

			t.update();
			t.display();

			if (t.x < -t.w || t.x + t.w > width + t.w || t.y < -t.h || t.y + t.h > height + t.h) {
				this.t.splice(i, 1);
			}
		}

		if (this.t.length === 0) {
			this.running = false;
			this.t.length = 0;
		}
	}
};

function Page(run) {
	this.run = run;
	this.trans = Trans.new();
}
Page.prototype.display = function() {
	this.run();
	this.trans.display();
};

//}

/** - Constructors - **/
//{

/** - Button constructor **/
const button = (function() {
	function button(x, y, text, npage, w, h, c1, c2, tc, ts) {
		this.x = x;
		this.y = y;
		this.w = w;
		this.h = h;
		this.click = false;
		this.trans = {
			active: false,
			out: false,
			next: 0,
			t: 0,
			inc: 0,
			width: 0
		};
		this.text = text;
		this.npage = npage;
		this.over = false;
		this.c1 = c1;
		this.c2 = c2;
		this.tc = tc;
		this.ts = ts || 30;
	}

	// Method to draw the button
	button.prototype.draw = function() {
		rectMode(CENTER);
		var wid = (this.over) ? this.w : 0;

		this.trans.width += constrain(wid - this.trans.width, -40, 40);
		fill(this.c1);
		rect(this.x, this.y, this.w, this.h, 20, 0, 20, 0);
		fill(this.c2);
		rect(this.x, this.y, this.trans.width, this.h, 20, 0, 20, 0);
		textFont(createFont("yu gothic ui light"), this.ts);
		fill(this.tc);
		textSize(this.ts);
		text(this.text, this.x, this.y);
	};

	// Method to check if the mouse is hovering over the button and handle click events
	button.prototype.hover = function() {
		rectMode(CENTER);
		if (mouseX < this.x + this.w / 2 && mouseX > this.x - this.w / 2 && mouseY < this.y + this.h / 2 && mouseY > this.y - this.h / 2) {
			this.over = true;
			cursor("pointer");
		} else {
			this.over = false;
		}
		if (clicked) {
			if (this.over) {
				if (this.text === "Restart") {
					//resetGame();
				}
				this.trans.active = true;
			}
		}
		if (this.trans.active) {
			fill(0, 0, 0, this.trans.t);
			if (!this.trans.out) {
				rect(300, 300, 600, 600);
				this.trans.inc = 5;
				if (this.trans.t >= 255) {
					this.trans.out = true;
					this.trans.next = page = this.npage;
				}
			}
			if (this.trans.out) {
				rect(300, 300, 600, 600);
				this.trans.inc = -7;
				if (this.trans.t <= 0) {
					this.click = false;
					this.trans.t = 0;
					this.trans.inc = 0;
					this.trans.active = false;
					this.trans.out = false;
				}
			}
			this.trans.t += this.trans.inc;
		}
	};

	return button;
})();

let resetButton = button.new(width / 2, height / 2 + 100, "Restart", "menu", 200, 50, color(255), color(186), color(74));
let back = button.new(450, 50, "Back", "menu", 250, 50, color(255), color(186), color(74));

let bullets = (function() {
	function Bullet(x, y, angle) {
		this.pos = Vector.new(x, y);
		this.width = 20;
		this.height = 10;
		this.angle = angle;

		this.speed = 20;

		this.vel = Vector.new(cos(this.angle) * this.speed, sin(this.angle + 0) * this.speed);

		this.trail = [];
		this.trailColor = color(255, 0, 0);

		this.a = 255;
	}

	Bullet.prototype.draw = function() {
		pushMatrix();
		translate(this.pos.x, this.pos.y);
		rotate(this.angle);
		pushStyle();
		noStroke();
		rectMode(CENTER);

		fill(0, 0, 0, this.a);
		ellipse(0, 0, this.width / 2, this.height);
		rect(-this.width / 2, 0, this.width * 2, this.height);
		popStyle();
		popMatrix();

	};

	Bullet.prototype.update = function() {
		this.a -= 2;

		this.px = this.pos.x;
		this.py = this.pos.y;
		this.pos.add(this.vel);

		if (this.px !== this.pos.x && this.py !== this.pos.y) {
			this.trail.push({
				x: this.pos.x,
				y: this.pos.y,
				s: this.height,
				a: 255,
			});

			for (var i = this.trail.length - 1; i >= 0; i--) {
				var t = this.trail[i];
				t.s *= 0.88;
				t.a -= 10;
				//Defining tracer color
				fill(255, 255, 255, t.a);

				pushMatrix();
				translate(t.x, t.y);
				rotate(this.angle);

				pushStyle();
				rectMode(CENTER);
				rect(-this.speed / 2, 0, this.speed, t.s);
				popStyle();

				popMatrix();

				if (t.a < 80) {
					this.trail.splice(i, 1);
				}
			}
		}
	};

	let bullets = [];
	bullets.add = function(x, y, angle) {
		this.push(Bullet.new(x, y, angle));
	};
	bullets.run = function() {
		for (let i = this.length - 1; i >= 0; i--) {
			this[i].draw();
			this[i].update();
			if (bullets[i].a <= 0) {
				this.splice(i, 1);
			}
		}
	};

	return bullets;
})();

const Car = (function() {
	function Car(x, y, color) {
		this.pos = Vector.new(x, y) || Vector.new(random(world.w), random(world.h));
		this.vel = Vector.new(0, 0);
		this.acceleration = Vector.new(0, 0);
		this.width = 67.5;
		this.height = 75;
		this.angle = 0;
		this.maxSpeed = 10;
		this.friction = 0.95;
		this.color = color;
		this.isDrifting = false;
		this.driftAngle = 0; // Drift factor for smoothness
	}

	Car.prototype.draw = function() {

		pushMatrix();
		translate(this.pos.x, this.pos.y);

		rotate(this.angle + this.driftAngle);
		image(imgs.cars[this.constructor.name], 0, 0, this.width, this.height);

		popMatrix();
	};

	Car.prototype.update = function() {
		if (this.vel.magnitude() < this.maxSpeed) {
			this.vel.add(this.acceleration);
		}

		// Apply friction
		this.vel.mult(this.friction);

		this.pos.add(this.vel);

		this.pos.x = constrain(this.pos.x, this.width / 2, world.w - this.width / 2);
		this.pos.y = constrain(this.pos.y, this.height / 2, world.h - this.height / 2);

		// Reset acceleration
		this.acceleration = Vector.new(0, 0);


	};

	return Car;
})();

const player = (function() {
	function Player(x, y) {
		Car.call(this, x, y);
		this.reload = 30;
		this.shot = false;
	}
	Player.prototype = Object.create(Car.prototype);
	Player.prototype.constructor = Player;

	Player.prototype.update = function() {
		if (keys[UP] || keys.w) {
			this.acceleration.add(Vector.new(cos(this.angle - 90), sin(this.angle - 90)));
		}
		if (keys[DOWN] || keys.s) {
			this.acceleration.add(Vector.new(-1 * cos(this.angle - 90), -1 * sin(this.angle - 90)));
		}
		if (keys[LEFT] || keys.a || keys[RIGHT] || keys.d) {
			if (keys.UP || keys.w || keys[DOWN] || keys.s) {
				this.isDrifting = true;
				this.driftDirection = keys[LEFT] || keys.a ? -1 : 1; // -1 for left, 1 for right
				this.angle += this.driftDirection * 5; // Oversteer during drift
			} else {
				this.isDrifting = false;
				this.driftDirection = 0;
				this.angle += keys[LEFT] || keys.a ? -2 : 2; // Normal turn when not accelerating
			}
		}


		if (this.reload < 0) {
			this.reload = 30;
			this.shot = false;
		}

		if (this.shot) {
			this.reload--;
		}
		if (keys[32] && !this.shot) {
			shakeIntensity = 10;
			bullets.add(this.pos.x, this.pos.y, this.angle - 90);
			this.shot = true;
		}

		Car.prototype.update.call(this);
	};

	return Player.new(world.w - 100, world.h / 2); // Provide necessary arguments
})();

let cops = (function() {
	function Cop(x, y) {
		Car.call(this, x, y);
		this.wanderAngle = 0; // Initial wander angle for randomness
	}
	Cop.prototype = Object.create(Car.prototype);
	Cop.prototype.constructor = Cop;

	Cop.prototype.wander = function() {
		let wanderRadius = 5; // Radius for wander circle
		let wanderDistance = 10; // Distance ahead of the cop
		let change = 0.3; // Random change in angle

		this.wanderAngle += random(-change, change); // Add randomness to the wander angle

		// Calculate the circle's center
		let circleCenter = new Vector(this.vel.x, this.vel.y);
		circleCenter.normalize();
		circleCenter.mult(wanderDistance);

		// Calculate the displacement force
		let displacement = new Vector(wanderRadius * cos(this.wanderAngle), wanderRadius * sin(this.wanderAngle));

		// Calculate the wander force by adding circleCenter and displacement
		let wanderForce = new Vector(circleCenter.x, circleCenter.y);
		wanderForce.add(displacement);
		return wanderForce;
	};

	Cop.prototype.seek = function(target) {
		let desired = new Vector(target.x, target.y);
		desired.subtract(this.pos);
		desired.normalize();
		desired.mult(this.maxSpeed);
		let steer = new Vector(desired.x, desired.y);
		steer.subtract(this.vel);
		return steer;
	};

	Cop.prototype.update = function() {
		// Calculate the seek force towards the player
		let playerPos = new Vector(player.pos.x, player.pos.y);
		let seekForce = this.seek(playerPos);

		// Calculate the wander force
		let wanderForce = this.wander();

		// Combine the seek and wander forces
		this.acceleration.add(seekForce);
		this.acceleration.add(wanderForce);

		// Adjust the angle to face the direction of movement
		this.angle = lerp(this.angle, atan2(this.vel.y, this.vel.x) + 90, 0.5);

		// Call the parent update method to handle movement
		Car.prototype.update.call(this);
	};

	let Cops = [];
	Cops.add = function(x, y) {
		this.push(new Cop(x, y));
	};
	Cops.run = function() {
		if (frameCount % 600 === 0) {
			this.add(random(world.w), random(world.h));
		}
		for (let i = this.length - 1; i >= 0; i--) {
			this[i].draw();
			this[i].update();
			if (collide(this[i], player)) {
				page = 4;
			}
			for (let j = bullets.length - 1; j >= 0; j--) {
				if (collide(this[i], bullets[j])) {
					this.splice(i, 1);
					bullets.splice(j, 1);
				}
			}

		}
	};
	return Cops;
})();

/** - Treasure Constructor -- */
let treasure = (function() {
	function Treasure() {
		this.pos = PVector.new(random(world.w), world.h);
		this.width = 59;
		this.height = 45;
	}

	Treasure.prototype.draw = function() {
		pushMatrix();
		translate(this.pos.x, this.pos.y);
		image(imgs.treasure.chest, 0, 0, this.width, this.height);
		popMatrix();

	};

	let treasure = [];

	for (let i = 0; i < 20; i++) {
		treasure.push(Treasure.new());
	}

	treasure.run = function() {
		for (let i = this.length - 1; i >= 0; i--) {
			treasure[i].draw();
			if (collide(this[i], player)) {
				this.splice(i, 1);
				chests += 1;
			}
		}
	};

	return treasure;
})();

//}

/** - Pages - **/
//{

function playerInterface() {
	pushStyle();
	rectMode(CENTER);
	image(imgs.treasure.chest, 40, 550, 59, 45);
	text(chests, 90, 550);
	popStyle();

}

function game() {
	pushStyle();
	cursor('crosshair');
	background(255);
	// Updating the camera position to follow the spacecraft
	world.cam.set(lerp(world.cam.x, player.pos.x, 0.05), lerp(world.cam.y, player.pos.y, 0.05));
	// Adding some random shake effect to the camera
	world.cam.add(Vector.new(random(-shakeIntensity, shakeIntensity), random(-shakeIntensity, shakeIntensity)));

	pushMatrix();
	rectMode(CENTER);
	translate(-world.cam.x + width / 2, -world.cam.y + height / 2);
	//rec
	image(imgs.textures.sand, world.w / 4, world.h / 2, world.w / 2, world.h);
	image(imgs.textures.sand, world.w * 3 / 4, world.h / 2, world.w / 2, world.h);

	cops.run();

	bullets.run();

	player.draw();
	player.update();

	treasure.run();

	popMatrix();
	pushMatrix();
	pushStyle();

	rectMode(CORNER);

	//translate to corner of canvas
	translate(width - world.w * 0.003 - 15, height - world.h * 0.003 - 15);

	//scale down to mini
	scale(0.003, 0.003);

	fill(0, 0, 0);
	ellipse(player.pos.x, player.pos.y, 2000, 2000);

	fill(0, 0, 255);
	for (let i = cops.length - 1; i >= 0; i--) {
		ellipse(cops[i].pos.x, cops[i].pos.y, 2000, 2000);
	}


	fill(255, 30);
	stroke(255);
	strokeWeight(20);
	rect(0, 0, world.w, world.h);
	popStyle();
	popMatrix();

	playerInterface();

	if (shakeIntensity > 0.1) { // Adjust this value to control the shake duration
		shakeIntensity *= 0.9; // Adjust this value to control how quickly the shaking subsides
	} else {
		shakeIntensity = 0;
	}

}

let animations = [-1000, 1000];

function menu() {
	background(32, 194, 0);
	noStroke();
	fill(255);
	var x = 300 + animations[0];
	var x2 = 300 + animations[1];
	textFont(fgb, 75);
	text("The Chase", x, 153);
	textFont(fgb, 40);
	text("By Mindque Blast", x2, 250);
	for (var i = 0; i < height * 2; i += 60) {
		fill(0, 0, 0, 15);
		ellipse(300, 600, i, i);
	}
	animations[0] = lerp(animations[0], 0, 0.08);

	if (x > 299) {
		animations[1] = lerp(animations[1], 0, 0.08);
	}
}

let animations2 = [-1000, 1000];

function how() {
	background(32, 0, 194);
	noStroke();
	fill(255);
	var x = 300 + animations2[0];
	var x2 = 25 + animations2[1];
	textFont(fgb, 75);
	text("How", x, 53);
	textFont(fgb, 30);
	text("You are on a job to steal money for the greater good but the ops are after you. There are 20 chests scattered across the world to get without getting caught. Good luck!", x2, 0, 550, 600);
	for (var i = 0; i < height * 2; i += 60) {
		fill(0, 0, 0, 15);
		ellipse(300, 600, i, i);
	}
	animations2[0] = lerp(animations2[0], 0, 0.08);

	if (x > 299) {
		animations2[1] = lerp(animations2[1], 0, 0.08);
	}
}

let animations3 = [-1000, 1000];

function death() {
	background(32, 0, 194);
	noStroke();
	fill(255);
	var x = 300 + animations3[0];
	var x2 = 25 + animations3[1];
	textFont(fgb, 75);
	text("You died.", x, 153);
	textFont(fgb, 30);
	text("You got " + chests + " chests.", x2, 0, 550, 600);
	for (var i = 0; i < height * 2; i += 60) {
		fill(0, 0, 0, 15);
		ellipse(300, 600, i, i);
	}
	animations3[0] = lerp(animations3[0], 0, 0.08);

	if (x > 299) {
		animations3[1] = lerp(animations3[1], 0, 0.08);
	}
}

let animations4 = [-1000, 1000];

function win() {
	background(32, 0, 194);
	noStroke();
	fill(255);
	var x = 300 + animations3[0];
	var x2 = 25 + animations3[1];
	textFont(fgb, 75);
	text("You won.", x, 153);
	textFont(fgb, 30);
	//text("You got " + chests + " chests.", x2, 0, 550, 600);
	for (var i = 0; i < height * 2; i += 60) {
		fill(0, 0, 0, 15);
		ellipse(300, 600, i, i);
	}
	animations4[0] = lerp(animations4[0], 0, 0.08);

	if (x > 299) {
		animations4[1] = lerp(animations4[1], 0, 0.08);
	}
}

// Mapping the page names to their corresponding functions
const pages = [Page.new(load), Page.new(menu), Page.new(how), Page.new(game), Page.new(death)];
//}

// Drawing the current page based on the "page" variable
function draw() {
	setKALoopTimeout(10000);
	pages[page].display();

	fill(255);
	textAlign(CENTER, CENTER);
	textFont(verdena, 20);
	text(~~this.__frameRate, 50, 50);

	clicked = false;
}

/** - Mouse Click Events - **/
function mouseReleased() {
	clicked = true;
	if (!pages[page].trans.running && page !== 3) {
		page = (page + 1);
		pages[page].trans.update();
		pages[page].trans.running = true;
	}
	if (page > pages.length) {
		Program.restart();
	}
}

/** - Keyboard Events - **/
//{
keyPressed = function() {
	keys[key.toString()] = true;
	keys[keyCode] = true;
};
keyReleased = function() {
	delete keys[key.toString()];
	delete keys[keyCode];
};
//}

/** TILE CLICKER © 2024 Larry Serflaten at Khan Academy  */

/*  A Cookie Clicker type game:
    (http://orteil.dashnet.org/cookieclicker/)
	
	If you see RED you are at an upper limit.
*/
 
// constants
var MSI = Number.MAX_SAFE_INTEGER;
var MVAL = Number.MAX_VALUE;

// objects
var font={
	label:createFont('arial black', 14),
	plus:createFont('arial', 10),
	cost:createFont('courier new', 10),
	cash:createFont('cursive', 16)
};
var bkg={grid:0, btns:0, cash:0};
var btns=[], tiles=[], que=[];

// variables
var cpc=1, cps=0, cash=0;
var state=0, pTime=0;

// helper functions
function shadowText(txt, x, y, top, btm){
	top = top || 0xFFFFFFFF;
	btm = btm || 0xF0000000;
	fill(btm);
	text(txt, x+2, y+2);
	fill(top);
	text(txt, x, y);
} 

function used(t){
    return t.y===0 && t.x===this.x;
}

function mbt(n){
    // millions, billions, trillions!
	if (n<MVAL/10){
		n = floor(n*10)/10;
	}
    var e = ["", "K", "M", "B", "T", "Q", "Qu",
            "Sx", "Sp", "O", "N", "D", "Tr", "Qt",
            "Qd", "Sd", "St", "Od", "Nv", "V", "Uv",
            "?1", "?2", "?3", "?4", "?5", "?6", "?7",
            "?8", "?9", "??", "!1", "!2", "!3", "!4",
			"!5", "!6", "!7", "!8", "!9", "!!!"];
    var z = Math.log10(n);
    var k = floor(z/3);
    if (k<1 || n<1000){return n + " ";}
    var mk = (k<e.length) ? k : e.length-1;
	var pw = n/pow(10, k*3);
    switch (floor(z) % 3){
    case 0: return pw.toFixed(2) + " " + e[mk];
    case 1: return pw.toFixed(1) + " " + e[mk];
    case 2: return floor(pw) + " " + e[mk];
    }
}

function dup(typ){
	if (typ<4){
		var btn = btns[typ];
		btn.active += 1;
		que.push({type:typ, color:btn.bright, ctr:0,
			y:0, x:floor(random(11)), mod:btn.mod});
	}
}

function collectTile(t){
	btns[t].active -= (btns[t].active>0) ;
	switch (t){
	case 0:		// CPS
		cps += btns[0].value;
		if (cps >= MVAL) {cps = MVAL;}
		break;
	case 1:		// CPC
		cpc += floor(btns[1].value);
		if (cpc >= MVAL){cpc = MVAL;}
		break;
	case 2:		// BOOST
		btns[0].value = btns[0].value * 1.05 + 0.2;
		btns[1].value = btns[1].value * 1.02 + 1;
		if (btns[0].value>MSI){btns[0].value=MSI;}
		if (btns[1].value>MSI){btns[1].value=MSI;}
		break;
	case 3:		// COLLECT
		// double before collection?
		while (btns[4].active>0){
			collectTile(4);
			btns[4].active -= (btns[4].active > 0);
		}
		// do tiles showing
		while (tiles.length>0){
			var ct = tiles.shift();
			if (ct.type !==3){
				collectTile(ct.type);
			}
		}
		// do tiles qued
		while (que.length>0){
			var ct = que.shift();
			if (ct.type !==3){
				collectTile(ct.type);
			}
		}
		break;
	case 4:		// DOUBLE
		var len = que.length;
		for (var i=0; i<tiles.length; i++){
			dup(tiles[i].type);
		}
		for (var i=0; i<len; i++){
			dup(que[i].type);
		}
		break;
	}
}

// game logic
function dropQue(){
	if ((frameCount %10)>1){return;}
	for (var i=11; i--;){
		if (que.length>0 && random(1000)>987){
			if ( !tiles.some(used, que[0]) ){
				tiles.push(que.shift());
			}
		}
	}
}

function dropTiles(){
	for (var i=tiles.length; i--;){
		var ti = tiles[i];
		ti.ctr += 1;
		if (ti.ctr % ti.mod === 0){
			tiles[i].y += 1;
			if (tiles[i].y>11){
				var nt = tiles.splice(i,1)[0];
				nt.x = floor(random(11));
				nt.y = 0;
				que.push(nt);
			}
		}
	}
}

// graphics
function drawCash(){
	bkg.cash.draw();
	fill(245, 240, 100, 240);
	if (cpc===MVAL){fill(255, 15, 31);}
	textFont(font.cost, 12);
	textAlign(LEFT, BASELINE);
	// CPC / CPS
	if (cpc<100000){
		text('CPC: ' + (nfc)(floor(cpc)), 20, 38);
	}else{
		text('CPC: ' + mbt(cpc), 20, 38);
	}
	textAlign(RIGHT, BASELINE);
	fill(245, 240, 100, 240);
	if (cps===MVAL){fill(255, 15, 31);}
	if (cps < 100){
		text(cps.toFixed(1) + ' :CPS', 480, 38);
	}else{
		text(mbt(cps) + ' :CPS', 480, 38);
	}
	// cash
	textFont(font.cash);
	textAlign(CENTER, CENTER);
	fill(235, 224, 120);
	if (cash === MVAL){fill(255, 8, 15);}
	pushMatrix();
	scale(2, 1.5);
	if (cash < 1000000000){
		if (cash===0){
			text('0', 125, 10);
		}else{
			text((nfc)(floor(cash)), 125, 10);
		}
	}else{
		text(mbt(cash), 125, 10);
	}
	popMatrix();
}

function drawGrid(){
	bkg.grid.draw();
}

function drawTile(t){
	var txt = ['CPS ', 'CPC', 'B', 'C', 'D'];
	fill(t.color);
	rect(31+t.x*40, 50+t.y*40, 39, 40, 4);
	if (t.type<2){
		textFont(font.label, 14);
	}else{
		textFont(font.label, 24);
	}
	shadowText(txt[t.type], 50+t.x*40, 68+t.y*40, 255, 0x80808080);
}

function drawButtons(){
	bkg.btns.draw();
	for (var i=5; i--;){
		var btn = btns[i];
		stroke(btn.dim);
		fill(btn.bright);
		rect(14+i*96, 550, 88, 40, 4);
		if (btn.active > 4){
			fill(btn.dim);
			rect(14+i*96, 550, 88, 40, 4);
		}
		textFont(font.label);
		textAlign(CENTER, CENTER);
		if (i===0){
			if (btn.value<100){
				shadowText(btn.label + btn.value.toFixed(1), 58+i*96, 560, 245,0x40000000);
			}else{
				if (btn.value<1000){
					shadowText(btn.value.toFixed(1), 58+i*96, 560, 245,0x40000000);
				}else{
					shadowText(mbt(floor(btn.value)), 58+i*96, 560, 245,0x40000000);
				}
			}
		}else if (i===1){
			if (btn.value<1000){
				shadowText(btn.label + floor(btn.value), 58+i*96, 560, 245,0x40000000);
			}else{
				shadowText(mbt(floor(btn.value)), 58+i*96, 560, 245,0x40000000);
			}
		}else{
			shadowText(btn.label, 58+i*96, 560, 245,0x40000000);
		}
		textFont(font.cost);
		fill(0xD0000000);
		if (btn.cost===MVAL){fill(240, 0, 0);}
		textAlign(LEFT, CENTER);
		text('COST:', 21+i*96, 574);
		textAlign(RIGHT, CENTER);
		if (btn.cost < 100000){
			text((nfc)(floor(btn.cost)), 96+i*96, 574);
		}else{
			text(mbt(btn.cost), 96+i*96, 574);
		}
		strokeWeight(2);
		textAlign(CENTER, CENTER);
		for (var a=5; a--;){
			stroke(btn.dim);
			fill(btn.active>a ? btn.bright : 0x60000000);
			ellipse(36.5+i*96+a*11, 584, 7, 7);
			if (btn.active>5){
				textFont(font.plus);
				text('+', 94+i*96, 583);
				text('+', 23+i*96, 583);
			}
		}
		noStroke();
		fill(0, 192);
		if ((cash<btn.cost) || (i===4 && que.length>=20)){
			rect(14+i*96, 550, 89, 41, 4);
		}
		// upper limit
		if (btn.value === MSI){
			stroke(255, 0 , 0);
			noFill();
			strokeWeight(3);
			rect(15+i*96, 551, 86, 39, 4);
		}
/*  debug info
fill(0);
stroke(60);
rect(24+i*96, 540, 60, 10);
fill(255);
text([btn.mod, btn.active, btn.total], 36+i*96, 545);		
*/		
	}
	if (btns[0].value===MSI && btns[1].value===MSI){
		stroke(255, 0 , 0);
		noFill();
		strokeWeight(3);
		rect(15+2*96, 551, 86, 39, 4);
		btns[2].bias=90000;
	}
	strokeWeight(1);
}

function titleScreen(){
	background(0, 50, 100);
	cash = 1000001;
	pushMatrix();
	translate(125, 140);
	scale(0.5);
	drawCash();
	drawGrid();
	drawButtons();
	drawTile({type:0, x:3, y:5, color:btns[0].bright});
	drawTile({type:1, x:8, y:9, color:btns[1].bright});
	drawTile({type:3, x:7, y:1, color:btns[3].bright});
	popMatrix();
	noLoop();
	textFont(font.label, 60);
	textAlign(CENTER, CENTER);
	shadowText("TILE CLICKER", 249, 70, 255, color(0, 80, 200, 220));
	textFont(font.label, 30);
	fill(255, 120);
	text("BEGIN", 250, 550);
	strokeWeight(5);
	noFill();
	stroke(255, 240);
	rect(180, 530, 140, 39, 8);
	strokeWeight(1);
	fill(255, 240);
	textFont(font.plus, 16);
	text("CLICK GRID\nfor cash", 60, 240);
	text("CLICK TILES\nfor bonuses", 440, 240);
	text("BUY TILES here", 250, 480);
	stroke(255, 200);
	for (var i=5; i--;){
		ellipse(154+i*48, 440, 6, 6);
		line(154+i*48, 440, 250, 468);
	}
	line(120, 240, 250, 220);
	line(380, 240, 304, 197);
	line(380, 240, 224, 273);
	line(380, 240, 324, 342);
	ellipse(250, 220, 6, 6);
	ellipse(304, 197, 6, 6);
	ellipse(224, 273, 6, 6);
	ellipse(324, 342, 6, 6);
	cash = 0;
}

function refresh(){
	drawCash();
	drawGrid();
	drawButtons();
	textAlign(CENTER, CENTER);
	noStroke();
	tiles.forEach(drawTile);
}

function initialize(){
	background(20, 60, 80);
	noFill();
	strokeWeight(2);
	var rnd= 0;
	for (var y = -60; y<620; y+=20){
	for (var x = -60; x<520; x+=20){
		switch(0){
		case rnd%17:
			stroke(200, 40);
			rect(x, y, 80, 80);
			break;
		case rnd%23:
			stroke(0, 50);
			rect(x, y, 40, 60);
			break;
		case rnd%11:
			stroke(240, 20);
			rect(x, y, 20, 20);
			break;
		
		}
		rnd++;
	}}
	stroke(0, 20, 80, 240);
	strokeWeight(90);
	rect(-18, 4, 536, 574);
	noStroke();
	fill(0, 8, 24, 110);
	rect(0, 0, 500, 600);
	
	stroke(255, 11);
	noFill();
	strokeWeight(1);
	for (var y=50; y<550; y+=40){
		line(30, y, 470, y);
	}
	for (var x=30; x<480; x+=40){
		line(x, 50, x, 530);
	}
	strokeWeight(5);
	stroke(155, 130, 20, 160);
	rect(27, 47, 451, 491); 
	stroke(255, 250, 200, 240);
	rect(23, 43, 451, 491); 
	stroke(255, 230, 80, 180);
	rect(25, 45, 451, 491);
	strokeWeight(4);
	stroke(255, 230, 80, 220);
	point(23, 538);
	point(24, 538);
	point(478, 43);
	point(478, 44);
	strokeWeight(1);
	// background images
	bkg.cash = get(0, 0, 500, 44);
	bkg.cash.draw = function(){image(this, 0, 0);};
	bkg.grid = get(20, 40, 460, 500);
	bkg.grid.draw = function(){image(this, 20, 40);};
	bkg.btns = get(0, 534, 500, 66);
	bkg.btns.draw = function(){image(this, 0, 534);};
	btns = [
	// CPS
		{value:0.2, label:'CPS +', cost:5, mod:36,
		offset:0.2, bias:1.0001, active:0, total:0,
		bright:0xFFF0F0F0, dim:0xAF808080},
	// CPC
		{value:1, label:'CPC +', cost:200, mod:32,
		offset:15, bias:1.00005, active:0, total:0,
		bright:0xFF10A000, dim:0xAF006010},
	// BOOST
		{value:1, label:'BOOST', cost:1500, mod:24,
		offset:500, bias:1.08, active:0, total:0,
		bright:0xFF0060FF, dim:0xAF0040D0},
	// COLLECT
		{value:1, label:'COLLECT', cost:5000, mod:20,
		offset:2500, bias:1.15, active:0, total:0,
		bright:0xFFE0D000, dim:0xAF807000},
	// DOUBLE
		{value:1, label:'DOUBLE', cost:1000000, mod:16,
		offset:150000, bias:1.45, active:0, total:0,
		bright:0xFFA010F0, dim:0xAF600060}
	];
	background(0, 50, 100);
}

// input
function gridClick(x, y){
	var miss = true;
	for (var i=tiles.length; i--;){
		var t = tiles[i];
		if (t.x===x && t.y===y){
			collectTile(t.type);
			// bail on COLLECT tile (they're all gone!)
			if (t.type===3){
				btns[3].active = 0;
				return;
			}
			tiles.splice(i, 1);
			miss = false;
		}
	}
	if (miss){
		cash += cpc;
	}
	if (cash>MVAL){cash = MVAL;}
}

function buyTile(idx){
	var btn = btns[idx];
	// denied?
	if ((btn.active>4) || (cash<btn.cost)){return;}
	if ((idx===4) && (que.length>=20)){return;}
	// purchase
	btn.active += 1;
	btn.total += 1;
	cash-=floor(btn.cost);
	btn.cost = btn.cost * btn.bias + btn.offset;
	if (btn.cost>MVAL){btn.cost=MVAL;}
	if (btn.total % (40 - (idx*7)) === 0){
		btn.mod -= (btn.mod > 5) ? 1 : 0;
	}
	// deliver
	que.push({type:idx, color:btn.bright, ctr:0,
	          y:0, x:floor(random(11)), mod:btn.mod});
}

// events
mousePressed = function(){
	if (state===0){return;}
	// grid 30-470  50-530 
	if (mouseY<530 && mouseY>50 && mouseX>31 && mouseX<470){
		gridClick(floor((mouseX-31)/40), floor((mouseY-50)/40));
	//buttons 14-588   550-590
	}else if (mouseY>550 && mouseY<590){
		var pos = (mouseX-14)/96;
		if ((pos - floor(pos))<0.92){
			buyTile(floor(pos));
		}
	}
	refresh();
};

mouseReleased = function(){
	if (state===1){return;}
	if (mouseX>182 && mouseX<318 && mouseY>532 && mouseY<565){
		state = 1;
		background(0, 20, 40);
		loop();
	}
};

draw = function(){
	switch (state){
	case 0:
		titleScreen();
		break;
	case 1:
		var time = millis();
		cash += (time-pTime)/1000 * cps;
		pTime = time;
		dropQue();
		dropTiles();
		refresh();
		break;
	}
};

// program start
frameRate(90);
initialize();

/** Can you play until THE END? */

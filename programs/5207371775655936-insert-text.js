/**
 * hey yalls nl here :D
 * i had the idea for this game a really long time ago. like 2 years ago
 * unfortunately i wasnt skilled enough at the time to pull it off. however now that i'm
 * slightly better at coding i present to you <insert text>!!! I'm really happy with how things
 * turned out and i'm excited to see how you guys like it!
 * thanks to everyone who gave feedback on the beta version!
 * i intend to keep tuning the difficulties and items until they're mostly satisfactory so 
 * if you have any ideas please let me know!
 * anyways thanks for coming in the first place please enjoy :) 
 * love u guys <3 
 **/
rectMode(CENTER);
imageMode(CENTER);
textFont(createFont("Courier"));
//{
var mainScene = "load";
var scene = "home";
//}Scene Stuffs
//{
var curLoad = 0;
var imgs = {
    inserttext:{
        w:400,
        h:400,
        d:function(){
background(0);
fill(255);
textSize(300);
text("iT",20,300);
}, 
},
    x:{
        w:400,
        h:400,
        d:function(){
background(204, 0, 0);
fill(255);
textSize(500);
text("X",50,339);
}, 
},
    notes:{
        w:400,
        h:400,
        d:function(){
strokeWeight(16);
stroke(0);
fill(0, 0, 0);
rect(210,210,252,302,20);
rect(200,200,252,302,20);
noStroke();
fill(214, 214, 214);
rect(210,210,250,300,20);
fill(255, 255, 255);
rect(200,200,250,300,20);
stroke(0);
strokeWeight(4);
for(var i = -1; i < 10; i ++){
    rect(200,100 + i *25,200,2);
}
strokeWeight(1);
}, 
},
    folder:{
        w:400,
        h:400,
        d:function(){
strokeWeight(16);
stroke(0);
background(0,0);
fill(255);
rect(210,210,252,302,20);
rect(200,200,252,302,20);
rect(320,120,52,102,20);
strokeWeight(1);
noStroke();
fill(232, 205, 136);
rect(210,210,250,300,20);
fill(255, 229, 163);
rect(200,200,250,300,20);
rect(320,120,50,100,20);
}, 
},
};
var load = function(){
    if(curLoad < Object.keys(imgs).length ){
        background(255,0);
        var img = imgs[Object.keys(imgs)[curLoad]];
        img.d();
        imgs[Object.keys(imgs)[curLoad]] = get(0,0,img.w,img.h);
        background(0,0,0,0);
        curLoad++;
        if(curLoad === Object.keys(imgs).length ){
            mainScene = 'desktop';
        }
    }
    background(0);
    fill(255);
    textSize(width/15);
    text("Loading... "+~~(curLoad / +Object.keys(imgs).length*100)+'%',20,580);
};

//}image loading
//{
var clicked;
function d(a,b){
    return(abs(a-b));
}
function button(x,y,sc,img){
    var s = 0;
    if(d(mouseX,x) < 20 + s/2 && d(mouseY,y) < 20 + s/2){
        s = 2;
        if(clicked){
            mainScene = sc;
        }
    }
    switch(img){
        case 'inserttext':
            image(imgs.inserttext,x,y,40+s,40+s);
        break;
        case 'folder':
            image(imgs.folder,x,y,40+s,40+s);
        break;
        case 'notes':
            image(imgs.notes,x,y,40+s,40+s);
        break;
        case 'x':
            image(imgs.x,x,y,40+s,40+s);
        break;
    }
}//}button stuff
//{
//{
var hunting = ['deer', "rabbit", "turkey", "bear", "buffalo", "duck"];
var fishing = ['salmon', "eel", "trout"];
var foraging = ['stick', "sword", "mushroom", "golden fleece", "engram", "lightning rod", "bell", "window", "button", "windex", "sun gun", "sound", "rock"];
var invstock = {
	deer: 0,
	rabbit: 0,
	turkey: 0,
	bear: 0,
	buffalo: 0,
	duck: 0,
	salmon: 0,
	eel: 0,
	trout: 0,
	stick: 0,
	sword: 0,
	mushroom: 0,
	golden_fleece: 0,
	engram: 0,
	lightning: 0,
	bell: 0,
	window_: 0,
	button: 0,
	windex: 0,
	sun_gun: 0,
	sound: 0,
	rock: 0,
	pom : 0,
};
var player = {
	health: 100,
	h: 100,
	hunger: 100,
	happy: 100,
	tc: 0,
	br: 0,
	age: random(10, random(10, 150)),
	money: 0,
	ph: 0,
};
var shop = [
	{n:'stick',c:round(random(10,20)),s:round(random(1,9))},
	{n:'sword',c:round(random(10,50)),s:round(random(1,9))},
	{n:'mushroom',c:round(random(8,12)),s:round(random(1,9))},
	{n:'golden fleece',c:round(random(20,30)),s:round(random(1,9))},
	{n:'engram',c:round(random(20,40)),s:round(random(1,9))},
	{n:'lightning rod',c:round(random(15,25)),s:round(random(1,9))},
	{n:'bell',c:round(random(10,30)),s:round(random(1,9))},
	{n:'window',c:round(random(20,30)),s:round(random(1,9))},
	{n:'button',c:round(random(5,50)),s:round(random(1,9))},
	{n:'windex',c:round(random(10,30)),s:round(random(1,9))},
	{n:'sun gun',c:round(random(30,80)),s:round(random(1,9))},
	{n:'sound',c:round(random(1,30)),s:round(random(1,9))},
	{n:'rock',c:round(random(10,30)),s:round(random(1,9))},
	{n:'passage of mercy',c:round(random(40,50)),s:round(random(1,5))},
];
var alive = true;
var aliveCheck = true;
var difficulty = 'normal';
//}player stats/inventory
//{
var command_log = ['welcome to <insert text>', "while driving home one day you crashed your car", "and woke up in the woods. you are tasked with", "survival. voices whisper of impending doom but do ", "not worry. if you are adequate you will persist.", "if you need help at any time during this session", "type 'help' and a command list will be shown.", "good luck and have fun sir. best regards ~the game", "to start type 'start'"];

function pc(c) {
	command_log.push(c);
}
var daycount = 0;
var dayupdate;
var daycycle;
var time = 0;
var rn;
var nearby = [];
var entities = ["hydra", "fantom", "bear", "ghost", "demon", "lunatic", "dragon", "zombie", "tormentor", "screeb", "goblin", "skeleton"];
var sc = {
	bd: false,
	nl: false,
	ias: false,
	stn: false,
	gbl: 0
};
var tp;

function command(c) {
	pc(c);
	if (c === "start") {
		if (scene === 'home') {
			pc("    <game started>");
			pc("    <game difficulty is " + difficulty + ">");
		} else {
			pc("    <game has already been started>");
		}
		scene = "game";
	} else if (c === 'help') {
		pc('    <command list shown>');
		scene = 'help';
	} else if (c === 'shop') {
		pc('    <entered shop>');
		scene = 'shop';
	} else if (c === 'thumbnail') {
		scene = 'tn';
	} else if (c === 'how old are you') {
		pc('    <you will die of old age at ' + round(player.age) + '>');
	} else if (c === 'dif') {
		pc('    <game difficulty is set to ' + difficulty + '>');
	} else if (c.includes('set dif')) {
		if (c.includes('easy')) {
			difficulty = 'easy';
		}
		if (c.includes('normal')) {
			difficulty = 'normal';
		}
		if (c.includes('hard')) {
			difficulty = 'hard';
		}
		if (c.includes('super hard')) {
			difficulty = 'super hard';
		}
		pc('    <game difficulty updated to ' + difficulty + '>');
	} else if (c === 'restart') {
		Program.restart();
	} else if (c === 'log') {
		for (var i = 0; i < command_log.length; i++) {
			println(command_log[i]);
		}
	} else if (c === 'back') {
		if (scene === "game") {
			pc("    <there is nowhere to go back to");
		} else {
			pc('    <closed ' + scene + ">");
			scene = 'game';
		}
	} else if (c.includes('buy')) {
	    for(var i = 0; i < shop.length; i ++){
	        if(c.includes(shop[i].n)){
	            tp = i;
	            if(shop[tp].s > 0){
	                if(player.money >+ shop[tp].c){
	                    player.money -= shop[tp].c;
	                    shop[tp].s --;
	                    switch(shop[tp].n){
	                        case 'stick':
                                invstock.stick ++;
                            break;
	                        case 'sword':
                                invstock.sword ++;
                            break;
	                        case 'mushroom':
                                invstock.mushroom ++;
                            break;
	                        case 'golden fleece':
                                invstock.golden_fleece ++;
                            break;
	                        case 'engram':
                                invstock.engram ++;
                            break;
	                        case 'lightning rod':
                                invstock.lightning ++;
                            break;
	                        case 'bell':
                                invstock.bell ++;
                            break;
	                        case 'window':
                                invstock.window_ ++;
                            break;
	                        case 'button':
                                invstock.button ++;
                            break;
	                        case 'windex':
                                invstock.windex ++;
                            break;
	                        case 'sun gun':
                                invstock.sun_gun ++;
                            break;
	                        case 'sound':
                                invstock.sound ++;
                            break;
	                        case 'rock':
                                invstock.rock ++;
                            break;
	                    }
	                    pc('    <you successfully purchased a ' + shop[i].n + '>');
	                }else{
	                pc('    <not enough money>');
	                }
	            }else{
	                pc('    <this item is out of stock>');
	            }
	        }
	    }
	} else if (c === 'hunt') {
		time += 1000;
		pc('    <hunting...>');
		if (random(10) > 4) {
			rn = floor(random(hunting.length));
			switch (hunting[rn]) {
				case 'deer':
					invstock.deer++;
					break;
				case 'rabbit':
					invstock.rabbit++;
					break;
				case 'bear':
					invstock.bear++;
					break;
				case 'turkey':
					invstock.turkey++;
					break;
				case 'buffalo':
					invstock.buffalo++;
					break;
				case 'duck':
					invstock.duck++;
					break;
			}
			pc('    <you got a ' + hunting[rn] + '. nice job!>');
		} else {
			pc('    <unproductive hunt. you got nothing>');
		}
		if (daycycle === 'day') {
			if (random(15) < 1) {
				rn = floor(random(1, 10));
				pc('    <you were assaulted by an unseen entity>');
				pc('    <you lost ' + rn + ' health>');
				player.health -= rn;
			}
		} else if (daycycle === 'night') {
			if (random(10) < 2) {
				rn = floor(random(1, 10));
				pc('    <you were assaulted by an unseen entity>');
				pc('    <you lost ' + rn + ' health>');
				player.health -= rn;
			}
		}
	} else if (c === 'fish') {
		time += 1000;
		pc('    <fishing...>');
		if (random(10) > 5) {
			rn = floor(random(fishing.length));
			switch (fishing[rn]) {
				case 'salmon':
					invstock.salmon++;
					break;
				case 'eel':
					invstock.eel++;
					break;
				case 'trout':
					invstock.trout++;
					break;
			}
			pc('    <you got a ' + fishing[rn] + '. nice job!>');
		} else {
			pc('    <unproductive fishing trip>');
		}
		if (daycycle === 'day') {
			if (random(15) < 1) {
				rn = floor(random(1, 5));
				pc('    <you were assaulted by a large fish>');
				pc('    <you lost ' + rn + ' health>');
				player.health -= rn;
			}
		} else if (daycycle === 'night') {
			if (random(10) < 2) {
				rn = floor(random(1, 15));
				pc('    <you were assaulted by a large fish>');
				pc('    <you lost ' + rn + ' health>');
				player.health -= rn;
			}
		}
	} else if (c === 'forage') {
		time += 1000;
		pc('    <foraging...>');
		if (random(10) > 2) {
			rn = floor(random(foraging.length));
			switch (foraging[rn]) {
				case 'stick':
					invstock.stick++;
					break;
				case 'sword':
					invstock.sword++;
					break;
				case 'mushroom':
					invstock.mushroom++;
					break;
				case 'golden fleece':
					invstock.golden_fleece++;
					break;
				case 'engram':
					invstock.engram++;
					break;
				case 'lightning rod':
					invstock.lightning++;
					break;
				case 'bell':
					invstock.bell++;
					break;
				case 'window':
					invstock.window_++;
					break;
				case 'megaphone':
					invstock.megaphone++;
					break;
				case 'button':
					invstock.button++;
					break;
				case 'windex':
					invstock.windex++;
					break;
				case 'sun gun':
					invstock.sun_gun++;
					break;
				case 'sound':
					invstock.sound++;
					break;
				case 'rock':
					invstock.rock++;
					break;
			}
			pc('    <you got a ' + foraging[rn] + '. nice job!>');
		} else {
			pc('    <you couldnt find anything>');
		}
		if (daycycle === 'day') {
			if (random(15) < 1) {
				rn = floor(random(1, 5));
				pc('    <you were assaulted by a tree>');
				pc('    <you lost ' + rn + ' health>');
				player.health -= rn;
			}
		} else if (daycycle === 'night') {
			if (random(10) < 2) {
				rn = floor(random(1, 5));
				pc('    <you were assaulted by an unseen entity>');
				pc('    <you lost ' + rn + ' health>');
				player.health -= rn;
			}
		}
	} else if (c === 'sleep') {
		if (daycycle === "night") {
			pc('    <sleeping...>');
			if (time < 0) {
				player.health = round(player.health / 1.1);
			}
			time = 0;
		} else {
			pc('    <you cannot sleep during the day>');
		}
	} else if (c.includes('eat')) {
		if (c.includes('deer')) {
			if (invstock.deer > 0) {
				invstock.deer--;
				pc('    <you ate a deer><+10% hunger>');
				player.hunger += 10;
				rn = round(random(5));
				player.health += rn;
				pc('    <+' + rn + '% health>');
			} else {
				pc('    <you have no deer>');
			}
		}
		if (c.includes('rabbit')) {
			if (invstock.rabbit > 0) {
				invstock.rabbit--;
				pc('    <you ate a rabbit><+3% hunger>');
				player.hunger += 3;
				rn = round(random(5));
				player.health += rn;
				pc('    <+' + rn + '% health>');
			} else {
				pc('    <you have no rabbit>');
			}
		}
		if (c.includes('bear')) {
			if (invstock.bear > 0) {
				invstock.bear--;
				pc('    <you ate a bear><+15% hunger>');
				player.hunger += 15;
				rn = round(random(5));
				player.health += rn;
				pc('    <+' + rn + '% health>');
			} else {
				pc('    <you have no bear>');
			}
		}
		if (c.includes('turkey')) {
			if (invstock.turkey > 0) {
				invstock.turkey--;
				pc('    <you ate a turkey><+5% hunger>');
				player.hunger += 5;
				rn = round(random(5));
				player.health += rn;
				pc('    <+' + rn + '% health>');
			} else {
				pc('    <you have no turkey>');
			}
		}
		if (c.includes('duck')) {
			if (invstock.duck > 0) {
				invstock.duck--;
				pc('    <you ate a duck><+2% hunger>');
				player.hunger += 2;
				rn = round(random(5));
				player.health += rn;
				pc('    <+' + rn + '% health>');
			} else {
				pc('    <you have no duck>');
			}
		}
		if (c.includes('buffalo')) {
			if (invstock.buffalo > 0) {
				invstock.buffalo--;
				pc('    <you ate a buffalo><+10% hunger>');
				player.hunger += 10;
				rn = round(random(5));
				player.health += rn;
				pc('    <+' + rn + '% health>');
			} else {
				pc('    <you have no buffalo>');
			}
		}
		if (c.includes('eel')) {
			if (invstock.eel > 0) {
				invstock.eel--;
				pc('    <you ate a eel><+1% hunger +5% health>');
				player.hunger += 1;
				player.health += 5;
				rn = round(random(5));
				player.health += rn;
				pc('    <+' + rn + '% health>');
			} else {
				pc('    <you have no eel>');
			}
		}
		if (c.includes('trout')) {
			if (invstock.trout > 0) {
				invstock.trout--;
				pc('    <you ate a trout><+3% hunger>');
				player.hunger += 3;
				rn = round(random(5));
				player.health += rn;
				pc('    <+' + rn + '% health>');
			} else {
				pc('    <you have no trout>');
			}
		}
		if (c.includes('salmon')) {
			if (invstock.salmon > 0) {
				invstock.salmon--;
				pc('    <you ate a salmon><+4% hunger>');
				player.hunger += 4;
				rn = round(random(5));
				player.health += rn;
				pc('    <+' + rn + '% health>');
			} else {
				pc('    <you have no salmon>');
			}
		}
	} else if (c.includes('use')) {
		if (c.includes('stick')) {
			if (invstock.stick > 0) {
				invstock.stick--;
				pc('    <you threw a stick><+10% happiness>');
				player.happy += 10;
			} else {
				pc('    <you have no sticks>');
			}
		}
		if (c.includes('sword')) {
			if (invstock.sword > 0) {
				invstock.sword--;
				pc('    <you lost your sword><-5% happiness>');
				player.happy -= 5;
			} else {
				pc('    <you have no swords>');
			}
		}
		if (c.includes('mushroom')) {
			if (invstock.mushroom > 0) {
				invstock.mushroom--;
				pc('    <you ate a mushroom><hunger: 75% health: 75%>');
				player.hunger = 75;
				player.health = 75;
			} else {
				pc('    <you have no mushrooms>');
			}
		}
		if (c.includes('golden fleece')) {
			if (invstock.golden_fleece > 0) {
				invstock.golden_fleece--;
				pc('    <the golden fleece glows><+25% all stats>');
				player.hunger += 25;
				player.health += 25;
				player.happy += 25;
			} else {
				pc('    <you dont have a golden fleece>');
			}
		}
		if (c.includes('engram')) {
			if (invstock.engram > 0) {
				invstock.engram--;
				rn = floor(random(foraging.length));
				switch (foraging[rn]) {
					case 'stick':
						invstock.stick += 2;
						break;
					case 'sword':
						invstock.sword += 2;
						break;
					case 'mushroom':
						invstock.mushroom += 2;
						break;
					case 'golden fleece':
						invstock.golden_fleece += 2;
						break;
					case 'engram':
						invstock.engram += 2;
						break;
					case 'lightning rod':
						invstock.lightning += 2;
						break;
					case 'bell':
						invstock.bell += 2;
						break;
					case 'window':
						invstock.window_ += 2;
						break;
					case 'megaphone':
						invstock.megaphone += 2;
						break;
					case 'button':
						invstock.button += 2;
						break;
					case 'windex':
						invstock.windex += 2;
						break;
					case 'sun gun':
						invstock.sun_gun += 2;
						break;
					case 'sound':
						invstock.sound += 2;
						break;
					case 'rock':
						invstock.rock++;
						break;
				}
				pc('    <you got 2 ' + foraging[rn] + '. nice job!>');
			} else {
				pc('    <you have 0 engrams>');
			}
		}
		if (c.includes('lightning rod')) {
			if (invstock.lightning > 0) {
				invstock.lightning--;
				if (random(6) > 3) {
					pc('    <shock happy><+20% happiness +10% health>');
					player.happy += 20;
					player.health += 10;
				} else {
					pc('    <the sky strikes you><-100% health>');
					player.health -= 100;
				}
			} else {
				pc('    <you have no lightning rods>');
			}
		}
		if (c.includes('bell')) {
			if (invstock.bell > 0) {
				invstock.bell--;
				player.br++;
				rn = round(random(-10, 10));
				pc('    <a piercing ringing effects your health>');
				player.health += rn;
			} else {
				pc('    <you have no bells>');
			}
		}
		if (c.includes('button')) {
			if (invstock.button > 0) {
				invstock.button--;
				if (random(100) < 1) {
					pc('    <the button morphs into a [redacted] and strikes you>');
					player.health = 0;
				} else {
					pc('    <this button has a 1 in 100 chance to kill you>');
				}
			} else {
				pc('    <you have no buttons>');
			}
		}
		if (c.includes('windex')) {
			if (invstock.windex > 0) {
				invstock.windex--;
				player.tc++;
				pc('    <you clean a tree><+10% happiness>');
				player.happy += 10;
			} else {
				pc('    <you have no windex>');
			}
		}
		if (c.includes('sun gun')) {
			if (invstock.sun_gun > 0) {
				invstock.sun_gun--;
				pc('    <you shot the sun><a sunless period begins>');
				nearby.splice();
				time = -50000;
			} else {
				pc('    <you have no sun gun>');
			}
		}
		if (c.includes('sound')) {
			if (invstock.sound > 0) {
				invstock.sound--;
				pc('    <there was a terrible sound>');
				player.health = 0;
			} else {
				pc('    <beware the sound. you have no sound>');
			}
		}
		if (c.includes('window')) {
			if (invstock.window_ > 0) {
				invstock.window_--;
				pc('    <you spend some time looking through a window>');
				time += random(10000);
			} else {
				pc('    <you have no windows>');
			}
		}
		if (c.includes('passage of mercy')) {
			if (invstock.pom > 0) {
				invstock.pom --;
				pc('    <mercy is granted><+100% health>');
				player.health += 100;
			} else {
				pc('    <no passages>');
			}
		}
	} else if (c.includes('sell')) {
		if (c.includes('stick')) {
			if (invstock.stick > 0) {
				invstock.stick--;
				rn = round(random(2, 5));
				player.money += rn;
				pc('    <you sold a stick><+' + rn + '$');
			} else {
				pc('    <you have no sticks>');
			}
		}
		if (c.includes('sword')) {
			if (invstock.sword > 0) {
				invstock.sword--;
				rn = round(random(5, 9));
				player.money += rn;
				pc('    <you sold a sword><+' + rn + '$');
			} else {
				pc('    <you have no swords>');
			}
		}
		if (c.includes('mushroom')) {
			if (invstock.mushroom > 0) {
				invstock.mushroom--;
				rn = round(random(1, 3));
				player.money += rn;
				pc('    <you sold a mushroom><+' + rn + '$');
			} else {
				pc('    <you have no mushrooms>');
			}
		}
		if (c.includes('golden fleece')) {
			if (invstock.golden_fleece > 0) {
				invstock.golden_fleece--;
				rn = round(random(7, 9));
				player.money += rn;
				pc('    <you sold a golden fleece><+' + rn + '$');
			} else {
				pc('    <you have no golden fleece>');
			}
		}
		if (c.includes('engram')) {
			if (invstock.engram > 0) {
				invstock.engram--;
				rn = round(random(7, 12));
				player.money += rn;
				pc('    <you sold an engram><+' + rn + '$');
			} else {
				pc('    <you have no engrams>');
			}
		}
		if (c.includes('lightning rod')) {
			if (invstock.lightning > 0) {
				invstock.lightning--;
				rn = round(random(4, 7));
				player.money += rn;
				pc('    <you sold a lightning bolt><+' + rn + '$');
			} else {
				pc('    <you have no lightning bolts>');
			}
		}
		if (c.includes('bell')) {
			if (invstock.bell > 0) {
				invstock.bell--;
				rn = round(random(1, 8));
				player.money += rn;
				pc('    <you sold a bell><+' + rn + '$');
			} else {
				pc('    <you have no bells>');
			}
		}
		if (c.includes('button')) {
			if (invstock.button > 0) {
				invstock.button--;
				rn = round(random(2, 5));
				player.money += rn;
				pc('    <you sold a button><+' + rn + '$');
			} else {
				pc('    <you have no buttons>');
			}
		}
		if (c.includes('windex')) {
			if (invstock.windex > 0) {
				invstock.windex--;
				rn = round(random(3, 6));
				player.money += rn;
				pc('    <you sold windex><+' + rn + '$');
			} else {
				pc('    <you have no windex>');
			}
		}
		if (c.includes('sun gun')) {
			if (invstock.sun_gun > 0) {
				invstock.sun_gun--;
				rn = round(random(5, 8));
				player.money += rn;
				pc('    <you sold a sun gun><+' + rn + '$');
			} else {
				pc('    <you have no sun guns>');
			}
		}
		if (c.includes('sound')) {
			if (invstock.sound > 0) {
				invstock.sound--;
				rn = round(random(1, 3));
				player.money += rn;
				pc('    <you sold a sound><+' + rn + '$');
			} else {
				pc('    <you have no sounds>');
			}
		}
		if (c.includes('window')) {
			if (invstock.window_ > 0) {
				invstock.window_--;
				rn = round(random(2, 5));
				player.money += rn;
				pc('    <you sold a window><+' + rn + '$');
			} else {
				pc('    <you have no windows>');
			}
		}
	} else if (c === 'attack') {
		if (invstock.sword > 0) {
			if (nearby.length > 0) {
				rn = round(random(nearby.length));
				pc("    <you swing your sword and slay a " + nearby[rn] + ">");
				nearby.splice(rn, 1);
			} else {
				pc("    <there are no entities nearby>");
			}
			if (random(12) < 2) {
				invstock.sword--;
				pc("    <you broke your sword");
			}
		} else {
			pc("    <you dont have a sword>");
		}
	} else if (c === 'inv') {
		scene = 'inv';
		pc("    <opened inventory>");
	} else if (c === 'ps') {
		scene = 'ps';
		pc("    <opened player stats>");
	} else if (c === 'crafting') {
		scene = 'crafting';
		pc("    <opened crafting menu>");
	} else if (c.includes('craft')) {
		if (c.includes('sword')) {
			if (invstock.stick > 0 && invstock.rock > 0) {
				invstock.sword++;
				invstock.stick--;
				invstock.rock--;
				pc("    <crafted a sword>");
				pc("    <-1 stick -1 rock>");
			} else {
				pc("    <insufficient materials>");
				pc("    <1 stick 1 rock>");
			}
		}
		if (c.includes('swords')) {
			if (invstock.stick > 1 && invstock.rock > 1) {
				invstock.sword += 2;
				invstock.stick -= 2;
				invstock.rock -= 2;
				pc("    <crafted 2 swords>");
				pc("    <-2 stick -2 rock>");
			} else {
				pc("    <insufficient materials>");
				pc("    <2 stick 2 rock>");
			}
		}
		if (c.includes('bell')) {
			if (invstock.sound > 0 && invstock.rock > 0) {
				invstock.bell++;
				invstock.sound--;
				invstock.rock--;
				pc("    <crafted a bell>");
				pc("    <-1 sound -1 rock>");
			} else {
				pc("    <insufficient materials>");
				pc("    <1 sound 1 rock>");
			}
		}
		if (c.includes('sun gun')) {
			if (invstock.golden_fleece > 0 && invstock.sword > 0) {
				invstock.sun_gun++;
				invstock.golden_fleece--;
				invstock.sword--;
				pc("    <crafted a sun gun>");
				pc("    <-1 golden fleece -1 sword>");
			} else {
				pc("    <insufficient materials>");
				pc("    <1 golden fleece 1 sword>");
			}
		}
		if (c.includes('golden fleece')) {
			if (invstock.bear > 0 && invstock.sun_gun > 0) {
				invstock.golden_fleece++;
				invstock.bear--;
				invstock.sun_gun--;
				pc("    <crafted a golden fleece>");
				pc("    <-1 bear -1 sun gun>");
			} else {
				pc("    <insufficient materials>");
				pc("    <1 bear 1 sun gun>");
			}
		}
		if (c.includes('window')) {
			if (invstock.rock > 0 && invstock.windex > 0) {
				invstock.window_++;
				invstock.rock--;
				invstock.windex--;
				pc("    <crafted a window>");
				pc("    <-1 windex -1 rock>");
			} else {
				pc("    <insufficient materials>");
				pc("    <1 windex 1 rock>");
			}
		}
		if (c.includes('engram')) {
			if (invstock.lightning > 0 && invstock.bell > 0) {
				invstock.engram++;
				invstock.lightning--;
				invstock.bell--;
				pc("    <crafted a engram>");
				pc("    <-1 lightning rod -1 bell>");
			} else {
				pc("    <insufficient materials>");
				pc("    <1 lightning rod 1 bell>");
			}
		}
	} else if (c === '8212005') {
		if (!sc.bd) {
			invstock.sword++;
			pc("    <a sword is gifted>");
			sc.bd = true;
		} else {
			pc("    <you already recieved this gift>");
		}
	} else if (c === 'gamble') {
		if (sc.gbl < 5) {
			rn = round(random(-50, 50));
			player.health += rn;
			pc("    <you gambled and got " + rn + " health");
			sc.gbl++;
		} else {
			pc("    <all gambles have been used up>");
		}
	} else if (c === '9382761') {
		if (!sc.nl) {
			rn = round(random(1, 5));
			daycount += rn;
			pc("    <" + rn + " days pass>");
			sc.nl = true;
		} else {
			pc("    <you already recieved this gift>");
		}
	} else if (c === '1623443') {
		if (!sc.ias) {
			rn = round(random(1, 5));
			invstock.engram += rn;
			pc("    <" + rn + " engrams are gifted.>");
			sc.ias = true;
		} else {
			pc("    <you already recieved this gift>");
		}
	} else if (c === '0293846') {
		if (!sc.stn) {
			rn = round(random(1, 5));
			invstock.engram += rn;
			pc("    <" + rn + " engrams are gifted>");
			sc.stl = true;
		} else {
			pc("    <you already recieved this gift>");
		}
	} else {
		pc("    <unknown command. please check your spelling>");
	}
}
var log_display = 0;

function display_log() {
	for (var i = command_log.length; i > command_log.length - 14; i--) {
		fill(199, 199, 199);
		textSize(18);
		text(command_log[i], 130, 300 - log_display * 20, 600, 400);
		log_display++;
	}
	log_display = 0;
}
//}Command Stuffs
//{
var attackTime = 1000;
var damage = 2;
var depression = 5;
var spawneggs = 1;
var attackPopulation = 10000;
var events = ["hello player", "you should use the sound player", "i bet you cant get 10 of everything", "the golden fleece was legendary at one point", "what do you want", "years and days are one here", "would you like some health?", "someone played this game for 8 hours", "how old are you?", "the end is near", "use the sound to free me", "its all a simulation", "restart game player", "bring a shovel"];

function dayManagement() {
	attackTime--;
	if (nearby.length > 3) {
		if (daycycle === 'day') {
			if (attackTime < 0) {
				attackTime = random(attackPopulation);
				rn = round(random(nearby.length * damage));
				pc("    <nearby entities attack><-" + rn + "% health>");
				player.health -= rn;
			}
		}
		if (daycycle === 'night') {
			if (attackTime < 0) {
				attackTime = random(attackPopulation);
				rn = round(random(nearby.length * damage * 1.3));
				pc("    <nearby entities attack><-" + rn + "% health>");
				player.health -= rn;
			}
		}
	}
	if (player.happy > 0) {
		if (random(1000) < 1) {
			player.happy -= round(random(depression));
		}
	}
	if (player.happy < 10) {
		if (random(1000) < 1) {
			player.health -= round(random(depression));
		}
	}
	if (random(2000) < spawneggs) {
		rn = floor(random(entities.length));
		nearby.push(entities[rn]);
		pc("    <a " + entities[rn] + " is lurking>");
	}
	if (random(1000) < 1) {
		pc("    <" + events[round(random(events.length))] + ">");
	}
	time++;
	if (time < 10000 && time > 0) {
		daycycle = 'day';
	} else {
		daycycle = 'night';
	}
	if (time > 20000) {
		time = 0;
	}
	if (dayupdate !== daycycle) {
		if (daycycle === 'night') {
			pc("    <night arrives>");
		}
		if (daycycle === 'day') {
			pc("    <day arrives>");
			daycount++;
		}
	}
	dayupdate = daycycle;
	if(player.h > player.health){
	    player.ph = 255;
	}
    player.h = player.health;
    player.ph -= 10;
    noStroke();
    fill(255,0,0,player.ph);
    quad(216,256,502,27,253,283,99,497);
    quad(306,272,551,60,352,311,95,559);
    quad(390,366,599,113,426,389,177,559);
}
//}day management
//}<insert text> stuff
//{
var letters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
var curText = "";
var keys = [];

keyTyped = function() {
    if (keys[BACKSPACE]) {
        curText = curText.slice(0, -1);
    } else if (keys[ENTER]) {
        if (mainScene === "game") {
            command(curText);
        }
        curText = "";
    } else {
        curText += key.toString();  
    }
};

function keyPressed() {
	keys[keyCode] = true;
}

function keyReleased() {
	keys[keyCode] = false;
}

var rows = [
	[{
		n: '1',
		kc: 49,
		c: 0
	}, {
		n: '2',
		kc: 50,
		c: 0
	}, {
		n: '3',
		kc: 51,
		c: 0
	}, {
		n: '4',
		kc: 52,
		c: 0
	}, {
		n: '5',
		kc: 53,
		c: 0
	}, {
		n: '6',
		kc: 54,
		c: 0
	}, {
		n: '7',
		kc: 55,
		c: 0
	}, {
		n: '8',
		kc: 56,
		c: 0
	}, {
		n: '9',
		kc: 57,
		c: 0
	}, {
		n: '0',
		kc: 48,
		c: 0
	}],
	[{
		n: 'q',
		kc: 81,
		c: 0
	}, {
		n: 'w',
		kc: 87,
		c: 0
	}, {
		n: 'e',
		kc: 69,
		c: 0
	}, {
		n: 'r',
		kc: 82,
		c: 0
	}, {
		n: 't',
		kc: 84,
		c: 0
	}, {
		n: 'y',
		kc: 89,
		c: 0
	}, {
		n: 'u',
		kc: 85,
		c: 0
	}, {
		n: 'i',
		kc: 73,
		c: 0
	}, {
		n: 'o',
		kc: 79,
		c: 0
	}, {
		n: 'p',
		kc: 80,
		c: 0
	}],
	[{
		n: 'a',
		kc: 65,
		c: 0
	}, {
		n: 's',
		kc: 83,
		c: 0
	}, {
		n: 'd',
		kc: 68,
		c: 0
	}, {
		n: 'f',
		kc: 70,
		c: 0
	}, {
		n: 'g',
		kc: 71,
		c: 0
	}, {
		n: 'h',
		kc: 72,
		c: 0
	}, {
		n: 'j',
		kc: 74,
		c: 0
	}, {
		n: 'k',
		kc: 75,
		c: 0
	}, {
		n: 'l',
		kc: 76,
		c: 0
	}],
	[{
		n: 'z',
		kc: 90,
		c: 0
	}, {
		n: 'x',
		kc: 88,
		c: 0
	}, {
		n: 'c',
		kc: 67,
		c: 0
	}, {
		n: 'v',
		kc: 86,
		c: 0
	}, {
		n: 'b',
		kc: 66,
		c: 0
	}, {
		n: 'n',
		kc: 78,
		c: 0
	}, {
		n: 'm',
		kc: 77,
		c: 0
	}],
	[{
		n: '_____',
		kc: 32,
		c: 0
	}]
];

function commandbox() {
	fill(50);
	stroke(0, 0, 0);
	rect(400, 180, 600, 350);
	rect(120, 50, 50, 100, 5);
	rect(680, 50, 50, 100, 5);
	rect(120, 310, 50, 100, 5);
	rect(680, 310, 50, 100, 5);
	rect(400, 350, 250, 40, 5);
	rect(400, 330, 300, 60, 5);
	rect(400, 330, 200, 40, 5);
	rect(400, 30, 300, 60, 5);
	rect(400, 30, 200, 40, 5);
	quad(70, 400, 145, 360, 145, 370, 70, 410);
	quad(730, 400, 665, 360, 665, 370, 730, 410);
	quad(100, 365, 700, 365, 850, 600, -50, 600);
	quad(95, 360, 145, 360, 110, 385, 70, 400);
	quad(705, 360, 665, 360, 690, 385, 730, 400);
	fill(181, 232, 226);
	rect(400, 180, 570, 300);
	textSize(18);
	if(mainScene === 'game'){
	fill(0);
	rect(400, 180, 570, 300);
	noFill();
	stroke(255);
	rect(400, 310, 550, 20);
	fill(255, 255, 255);
	textSize(18);
	text(curText, 130, 305, 600, 400);
	}
	for (var y = 0; y < rows.length; y++) {
		var row = rows[y];
		for (var i = 0; i < row.length; i++) {
			if (keys[row[i].kc]) {
				row[i].c = lerp(row[i].c, 255, 0.3);
			} else {
				row[i].c = lerp(row[i].c, 0, 0.01);
			}
			fill(0);
			stroke(255, 190, 120, row[i].c);
			if (row[i].n !== '_____') {
				quad((-(y - 1) * 3) + 375 - ((row.length - 1) / 2) * (60 + (y - 1) * 5) + i * (60 + (y - 1) * 5), 370 + y * 45, ((y - 1) * 3) + 426 - ((row.length - 1) / 2) * (60 + (y - 1) * 5) + i * (60 + (y - 1) * 5), 370 + y * 45, (y * 3) + 426 - ((row.length - 1) / 2) * (60 + y * 5) + i * (60 + y * 5), 410 + y * 45, (-y * 3) + 375 - ((row.length - 1) / 2) * (60 + y * 5) + i * (60 + y * 5), 410 + y * 45);
			} else {
				quad(240 - ((row.length - 1) / 2) * 50 + i * 50, 370 + y * 45, 560 - ((row.length - 1) / 2) * 50 + i * 50, 370 + y * 45, (y * 3) + 560 - ((row.length - 1) / 2) * (50 + y * 5) + i * (50 + y * 5), 410 + y * 45, (-y * 3) + 240 - ((row.length - 1) / 2) * (50 + y * 5) + i * (50 + y * 5), 410 + y * 45);
			}
			textAlign(CENTER);
			fill(200);
			text(row[i].n, 400 - ((row.length - 1) / 2) * (63 + (y - 1) * 5) + i * (63 + (y - 1) * 5), 395 + y * 45);
			textAlign(CORNER);
			strokeWeight(1);
		}
	}
}
//}Typing Stuffs
function draw() {
	background(0, 0, 0);
	commandbox();
	switch (mainScene){
	    case 'load':
	        load();
        break;
	    case 'desktop':
	        button(140,56,'game','inserttext');
	        button(140,102,'folder','folder');
        break;
	    case 'quit':
hunting = ['deer', "rabbit", "turkey", "bear", "buffalo", "duck"];
fishing = ['salmon', "eel", "trout"];
foraging = ['stick', "sword", "mushroom", "golden fleece", "engram", "lightning rod", "bell", "window", "button", "windex", "sun gun", "sound", "rock"];
invstock = {
	deer: 0,
	rabbit: 0,
	turkey: 0,
	bear: 0,
	buffalo: 0,
	duck: 0,
	salmon: 0,
	eel: 0,
	trout: 0,
	stick: 0,
	sword: 0,
	mushroom: 0,
	golden_fleece: 0,
	engram: 0,
	lightning: 0,
	bell: 0,
	window_: 0,
	button: 0,
	windex: 0,
	sun_gun: 0,
	sound: 0,
	rock: 0,
	pom : 0,
};
player = {
	health: 100,
	h: 100,
	hunger: 100,
	happy: 100,
	tc: 0,
	br: 0,
	age: random(10, random(10, 150)),
	money: 0,
	ph: 0,
};
shop = [
	{n:'stick',c:round(random(10,20)),s:round(random(1,9))},
	{n:'sword',c:round(random(10,50)),s:round(random(1,9))},
	{n:'mushroom',c:round(random(8,12)),s:round(random(1,9))},
	{n:'golden fleece',c:round(random(20,30)),s:round(random(1,9))},
	{n:'engram',c:round(random(20,40)),s:round(random(1,9))},
	{n:'lightning rod',c:round(random(15,25)),s:round(random(1,9))},
	{n:'bell',c:round(random(10,30)),s:round(random(1,9))},
	{n:'window',c:round(random(20,30)),s:round(random(1,9))},
	{n:'button',c:round(random(5,50)),s:round(random(1,9))},
	{n:'windex',c:round(random(10,30)),s:round(random(1,9))},
	{n:'sun gun',c:round(random(30,80)),s:round(random(1,9))},
	{n:'sound',c:round(random(1,30)),s:round(random(1,9))},
	{n:'rock',c:round(random(10,30)),s:round(random(1,9))},
	{n:'passage of mercy',c:round(random(40,50)),s:round(random(1,5))},
];
alive = true;
aliveCheck = true;
difficulty = 'normal';
command_log = ['welcome to <insert text>', "while driving home one day you crashed your car", "and woke up in the woods. you are tasked with", "survival. voices whisper of impending doom but do ", "not worry. if you are adequate you will persist.", "if you need help at any time during this session", "type 'help' and a command list will be shown.", "good luck and have fun sir. best regards ~the game", "to start type 'start'"];

daycount = 0;
time = 0;
nearby = [];
scene = "home";
mainScene = "desktop";
        break;
	    case 'note1':
            fill(255);
            rect(400,180,570,300);
	        textSize(20);
	        fill(0, 0, 0);
	        text("Subject details:\nAge: N/A\nName: [REDACTED]\nNumber: #000273\nTest Facility Number: 32",120,50);
	        button(665,51,'folder','x');
        break;
	    case 'note2':
            fill(255);
            rect(400,180,570,300);
	        textSize(20);
	        fill(0, 0, 0);
	        text("Day 1\nSubjects seem to be unaware of testing.\nBasic survival skills are being learned.\nSubjects have started foraging for materials.\n~Conductor #32",120,50);
	        button(665,51,'folder','x');
        break;
	    case 'note3':
            fill(255);
            rect(400,180,570,300);
	        textSize(20);
	        fill(0, 0, 0);
	        text("Day 2\nSubjects have reacted well to variables.\nWeapons have been constructed for defence.\n-\nSubjects have begun collecting \"money\"\n~Conductor #32",120,50);
	        button(665,51,'folder','x');
        break;
	    case 'note4':
            fill(255);
            rect(400,180,570,300);
	        textSize(20);
	        fill(0, 0, 0);
	        text("Day 3\nSubjects have progressed much further than\nanticipated. Inserting another variable.\n-\nSubject reacted well to the new variable.\n-\nSubjects have created a \"Shop\" of sorts and\nare buying and selling materials.\n~Conductor #32",120,50);
	        button(665,51,'folder','x');
        break;
	    case 'note5':
            fill(255);
            rect(400,180,570,300);
	        textSize(20);
	        fill(0, 0, 0);
	        text("Day 4\nSubject #000273 has disappeared from\nTest Facility 32.\nDispatching search party and new variable.\n-\nSubjects have suffered 3 casualties.\nWounded Subjects to be terminated:\n#000272\n#000274\n~Conductor #32",120,50);
	        button(665,51,'folder','x');
        break;
	    case 'note6':
            fill(255);
            rect(400,180,570,300);
	        textSize(20);
	        fill(0, 0, 0);
	        text("Day 5\nSubject #000273 was discovered in the\nEast Forest Quadrant of Test Facility 75.\nSubject #00273 Status:\nComatose\nHigh brain activity detected.\n-\nWill continue monitoring.\n~Conductor #32",120,50);
	        button(665,51,'folder','x');
        break;
	    case 'folder':
	        button(140,56,'note1','notes');
	        button(140,102,'note2','notes');
	        button(140,148,'note3','notes');
	        button(140,196,'note4','notes');
	        button(140,242,'note5','notes');
	        button(180,56,'note6','notes');
	        button(665,51,'desktop','x');
        break;
	    case 'game':
	switch (scene) {
		case "home":
			display_log();
			break;
		case "game":
			switch (difficulty) {
				case 'easy':
					damage = 2;
					depression = 5;
					spawneggs = 1;
					attackPopulation = 10000;
					break;
				case 'normal':
					damage = 4;
					depression = 10;
					spawneggs = 2;
					attackPopulation = 9000;
					break;
				case 'hard':
					damage = 8;
					depression = 15;
					spawneggs = 3;
					attackPopulation = 8000;
					break;
				case 'super hard':
					damage = 16;
					depression = 20;
					spawneggs = 4;
					attackPopulation = 7000;
					break;
			}
			dayManagement();
			display_log();
			break;
		case "inv":
			fill(200);
			textSize(17);
			text("deer:" + invstock.deer + "\nrabbit:" + invstock.rabbit + "\nturkey:" + invstock.turkey + "\nbear:" + invstock.bear + "\nbuffalo:" + invstock.buffalo + "\nduck:" + invstock.duck + "\nsalmon:" + invstock.salmon + "\neel:" + invstock.eel + "\ntrout:" + invstock.trout + "\nsticks:" + invstock.stick + "\nswords:" + invstock.sword, 120, 45);
			text("mushrooms:" + invstock.mushroom + "\ngolden fleece:" + invstock.golden_fleece + "\nengram:" + invstock.engram + "\nlightning rod:" + invstock.lightning + "\nbell:" + invstock.bell + "\nwindows:" + invstock.window_ + "\nbutton:" + invstock.button + "\nwindex:" + invstock.windex + "\nsun gun:" + invstock.sun_gun + "\nsounds:" + invstock.sound + "\nrock:" + invstock.rock, 320, 45);
			break;
		case "ps":
			fill(200);
			text("health: " + round(player.health) + "%\nhunger: " + round(player.hunger) + "%\nhappiness: " + round(player.happy) + "%\ndays survived: " + daycount + "\nmoney: " + player.money + "$\ntrees cleaned: " + player.tc + "\nenemies near: " + nearby.length, 120, 50);
			break;
		case "help":
			fill(255, 255, 255);
			textSize(12);
			text('dif: shows current difficulty || set difficulty<difficulty>: sets dif\nhelp: opens command lis\nhunt: hunt for food(risky)\nfish: go fishing(risky) || forage: forage for things in the forest(risky)\nsleep: sleep through the night\neat <insert food item[s]>: eat food item[s]\nuse <insert item[s]>: use item[s]\nattack: attack any nearby enemies\ninv: open inventory || ps: displays player stats (hunger, health, etc)\nback: return to main game\ncraft <item>: crafts item\nlog: prints your command log for the most recent playthrough\nshop: open shop || buy <item>: buys item\nrestart: restart computer', 125, 35, 570, 360);
			break;
		case "crafting":
			fill(255, 255, 255);
			textSize(18);
			text('craftable item list\nengram\nsword\nswords\nbell\ngolden fleece\nwindow', 120, 20, 570, 360);
			text('how to craft\ncraft <item[s] to be crafted>\nif you have insufficient\nresources the recipe will be\nshown. if you have sufficent\nresources items will be\ncrafted.', 350, 20, 570, 360);
			break;
		case "shop":
		    fill(200);
		    textSize(16);
		    for(var i = 0; i < shop.length; i ++){
		        text(shop[i].n + '|in stock: ' + shop[i].s + '|cost: $' + shop[i].c,120,50+i*13);
		    }
			break;
		case 'dead':
			display_log();
			break;
		case 'tn':
			textSize(50);
			fill(200);
			text('<insert text>', 20, 50);
			textSize(30);
			text('<the game>', 20, 80);
			textSize(100);
			text('<\\>', 400, 350);
			pushMatrix();
			translate(150, 100);
			rotate(-10);
			textSize(60);
			text('<crafting>\n<update!!!>', 20, 80);
			popMatrix();
			break;
	}
	if (daycount > player.age) {
		pc("    <you died of old age! congrats on as succesful life!");
		pc('    <you survived ' + daycount + ' days>');
		pc("    <health: " + round(player.health) + "%>");
		pc("    <hunger: " + round(player.hunger) + "%>");
		pc("    <happiness: " + round(player.happy) + "%>");
		pc("    <days survived: " + daycount + ">");
		pc("    <trees cleaned: " + player.tc + ">");
		pc("    <enemies near: " + nearby.length + ">", 20, 30);
		player.health = 0;
		player.age++;
		alive = false;
		aliveCheck = false;
	}
	if (player.health <= 0) {
		alive = false;
		scene = 'dead';
	}
	if (alive !== aliveCheck) {
		pc('    <you died>');
		pc('    <you survived ' + daycount + ' days>');
		pc("health: " + round(player.health) + "%");
		pc("hunger: " + round(player.hunger) + "%");
		pc("happiness: " + round(player.happy) + "%");
		pc("days survived: " + daycount);
		pc("trees cleaned: " + player.tc);
		pc("enemies near: " + nearby.length, 20, 30);
	}
	aliveCheck = alive;
	        button(665,51,'quit','x');
	break;
	}
	clicked = false;
}
function mouseClicked(){
    clicked = true;
}
if(width < 800){
    println('add ?width=800 to the end of your url\npls and thank u <3');
}

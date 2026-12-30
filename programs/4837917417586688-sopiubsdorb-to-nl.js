//news{
var nwz = 0;
/*
news template(add to the top not the end of the array you dingbat, i know you boutta forget so im reminding you)
    {
        msg : '[project description/message]',
        lnk : '[project name]:[project link]',
    },

*/
var news = [    {
        msg : 'was bored and figured i\'d like to make a graphic so heres a simpler one that isnt too complicated but still is a little complicated.',
        lnk : 'View here: https://www.khanacademy.org/computer-programming/luxe/5691094651748352',
    },{
        msg : 'watched the chainsaw man movie and i loved it. i\'ve been meaning to do a csm graphic for a while and now i finally got around to it!',
        lnk : 'Chainsaw Man Graphic: https://www.khanacademy.org/computer-programming/-/4598675580502016',
    },
    {
        msg : 'sketch style graphic!',
        lnk : 'https://www.khanacademy.org/computer-programming/that-look-u-get-when-ur-fries-are-perfect/5764363909185536',
    },
        {
        msg : 'updated my vertex tool and it works pretty well now! multiple shapes, undo, etc!',
        lnk : 'tool: https://www.khanacademy.org/computer-programming/graphics-tool-20/6120789162704896',
    },
    {
        msg : 'did a powerfantasy graphic for week 2 of khantober 2025! didnt turn out quite like i wanted but i enjoyed making it and i didnt use the reference almost at all!',
        lnk : 'not malicious link:https://www.khanacademy.org/computer-programming/not-malicious-link/5042150975324160',
    },
    {
        msg : 'Week one entry to Khantober 2025 lets gooooo!!!!\n\nalso updated my subpage with some cool facts on the home page!',
        lnk : 'Aquarium Graphic:khanacademy.org/computer-programming/-/6064884517814272',
    },
    {
        msg : 'Yashiro Nene from Toilet Bound Hanako-kun!\nonly managed to complete the top half of the graphic before i got tired of it but it looks good imo',
        lnk : 'Yashiro Nene:khanacademy.org/computer-programming/abs/6353530206666752',
    },
    {
        msg : 'Released a graphic from one of my favorite animes! spent a minute on this so hopefully its good!',
        lnk : 'Roshidere:khanacademy.org/computer-programming/roshidere/4916539460009984?width=900&editor=no',
    },
    {
        msg : 'Released Redline. I\'ve always loved drifting(irl and games) so i figured i\'d make a drifting game/sim. tried not to slack in graphics or gameplay so hopefully its a good project lol',
        lnk : 'R E D L I N E:https://www.khanacademy.org/computer-programming/r-e-d-l-i-n-e/5523592115765248',
    },
    {
        msg : 'dropped AniSort v1(BETA) as a ded thread exclusive. just a small update on how that project is going.\nprogram will be deleted upon full release so the link will be invalid then',
        lnk : 'AniSort v1(BETA):https://www.khanacademy.org/computer-programming/anisortv1beta/6577675299831808',
    },
{
		msg: 'first new release for this version of the subpage and also third entry for TCO 2025. its a clicker game and its actually trash but its a lot of lines sooooooo.......',
		lnk: 'Well, Yes: https://www.khanacademy.org/computer-programming/link/6352575426314240',
	},
	{
		msg: 'first news post with this format, ill just link all of my favorite projects that ive made and hopefully keep up with new releases. if anybody is down to remind me whenever i drop then id be eternally greatful.\n\nanyways hopefully yalls like the update!!!',
		lnk: 'self portrait: https://www.khanacademy.org/computer-programming/link/6501521394024448\nWisper & Hush: https://www.khanacademy.org/computer-programming/link/5752973438337024\nI want to know what "I Love You" means: https://www.khanacademy.org/computer-programming/link/5359805809147904',
	},
];
//}

//setup{
var scene = 'intro';
var intro = [-500, -500];
textAlign(CENTER, CENTER);
imageMode(CENTER);
rectMode(CENTER);
textFont(createFont('Arial Black'));
var clicked;
var msgs = ['13,000+ total votes!!!', '35+ projects with\n100+ votes!!!','MVP of TCO 2025!!!','#Midsane OG','200+ Subscribers!!!','9+ years on KA!!!','Bookworm!!!','Does anybody even read these?','Have you found the easter egg?','supiubsdorb means subscribe','La suscripción es para NL!','Alms for the poor'];
var msg = floor(random(msgs.length));
//}

//logo{
background(0, 0, 0);
noStroke();
fill(255, 255, 255);
beginShape();
vertex(146, 196);
bezierVertex(146, 196, 185, 172, 259, 184);
bezierVertex(260, 187, 260, 187, 261, 184);
bezierVertex(264, 178, 280, 171, 292, 174);
bezierVertex(299, 174, 296, 181, 292, 186);
bezierVertex(284, 196, 279, 204, 276, 206);
bezierVertex(274, 195, 264, 194, 263, 194);
bezierVertex(266, 203, 262, 206, 262, 206);
bezierVertex(267, 202, 266, 197, 266, 197);
bezierVertex(268, 196, 274, 202, 275, 210);
bezierVertex(280, 207, 282, 204, 285, 198);
bezierVertex(285, 208, 276, 217, 272, 222);
bezierVertex(266, 224, 264, 224, 261, 221);
bezierVertex(260, 225, 253, 232, 243, 233);
bezierVertex(217, 240, 191, 235, 185, 239);
bezierVertex(176, 239, 176, 239, 166, 229);
bezierVertex(161, 237, 158, 237, 153, 237);
bezierVertex(148, 236, 141, 232, 133, 221);
bezierVertex(140, 226, 140, 226, 140, 225);
bezierVertex(140, 219, 141, 208, 144, 204);
bezierVertex(146, 211, 148, 213, 150, 213);
bezierVertex(153, 212, 152, 206, 154, 206);
bezierVertex(150, 208, 150, 212, 150, 212);
bezierVertex(148, 211, 144, 204, 145, 198);
bezierVertex(140, 203, 136, 209, 139, 223);
bezierVertex(135, 222, 122, 209, 116, 200);
bezierVertex(116, 192, 129, 194, 147, 195);
bezierVertex(146, 189, 146, 189, 146, 189);
bezierVertex(137, 192, 108, 189, 92, 181);
bezierVertex(82, 175, 73, 168, 73, 158);
bezierVertex(77, 158, 79, 158, 80, 160);
bezierVertex(80, 152, 73, 149, 69, 154);
bezierVertex(64, 164, 64, 168, 68, 176);
bezierVertex(68, 171, 69, 165, 71, 164);
bezierVertex(74, 173, 101, 200, 117, 213);
bezierVertex(126, 224, 152, 248, 171, 242);
bezierVertex(187, 241, 225, 238, 255, 235);
bezierVertex(269, 234, 270, 228, 284, 214);
bezierVertex(296, 197, 318, 180, 338, 128);
bezierVertex(340, 134, 340, 137, 340, 137);
bezierVertex(345, 131, 344, 121, 340, 118);
bezierVertex(328, 120, 323, 130, 323, 134);
bezierVertex(331, 128, 334, 127, 336, 127);
bezierVertex(331, 139, 309, 156, 288, 167);
bezierVertex(264, 177, 254, 179, 242, 178);
bezierVertex(232, 176, 190, 174, 164, 184);
bezierVertex(154, 186, 148, 188, 144, 190);
endShape();
beginShape();
vertex(188, 212);
bezierVertex(188, 212, 220, 215, 236, 207);
bezierVertex(212, 212, 191, 212, 188, 212);
endShape();
beginShape();
vertex(191, 164);
bezierVertex(191, 164, 210, 156, 224, 164);
bezierVertex(209, 154, 196, 159, 191, 165);
endShape();
beginShape();
vertex(161, 280);
bezierVertex(161, 280, 176, 290, 191, 281);
bezierVertex(201, 275, 229, 271, 242, 275);
bezierVertex(252, 277, 254, 275, 262, 260);
bezierVertex(253, 274, 248, 276, 237, 272);
bezierVertex(222, 270, 193, 275, 180, 283);
bezierVertex(176, 284, 172, 284, 160, 280);
endShape();
fill(0, 0, 0);
beginShape();
vertex(299, 188);
bezierVertex(299, 188, 315, 176, 319, 164);
bezierVertex(309, 161, 301, 163, 299, 171);
bezierVertex(296, 174, 302, 183, 297, 188);
endShape();
var logo_img = get();
background(255, 255, 255);
noStroke();
fill(0, 0, 0);
beginShape();
vertex(146, 196);
bezierVertex(146, 196, 185, 172, 259, 184);
bezierVertex(260, 187, 260, 187, 261, 184);
bezierVertex(264, 178, 280, 171, 292, 174);
bezierVertex(299, 174, 296, 181, 292, 186);
bezierVertex(284, 196, 279, 204, 276, 206);
bezierVertex(274, 195, 264, 194, 263, 194);
bezierVertex(266, 203, 262, 206, 262, 206);
bezierVertex(267, 202, 266, 197, 266, 197);
bezierVertex(268, 196, 274, 202, 275, 210);
bezierVertex(280, 207, 282, 204, 285, 198);
bezierVertex(285, 208, 276, 217, 272, 222);
bezierVertex(266, 224, 264, 224, 261, 221);
bezierVertex(260, 225, 253, 232, 243, 233);
bezierVertex(217, 240, 191, 235, 185, 239);
bezierVertex(176, 239, 176, 239, 166, 229);
bezierVertex(161, 237, 158, 237, 153, 237);
bezierVertex(148, 236, 141, 232, 133, 221);
bezierVertex(140, 226, 140, 226, 140, 225);
bezierVertex(140, 219, 141, 208, 144, 204);
bezierVertex(146, 211, 148, 213, 150, 213);
bezierVertex(153, 212, 152, 206, 154, 206);
bezierVertex(150, 208, 150, 212, 150, 212);
bezierVertex(148, 211, 144, 204, 145, 198);
bezierVertex(140, 203, 136, 209, 139, 223);
bezierVertex(135, 222, 122, 209, 116, 200);
bezierVertex(116, 192, 129, 194, 147, 195);
bezierVertex(146, 189, 146, 189, 146, 189);
bezierVertex(137, 192, 108, 189, 92, 181);
bezierVertex(82, 175, 73, 168, 73, 158);
bezierVertex(77, 158, 79, 158, 80, 160);
bezierVertex(80, 152, 73, 149, 69, 154);
bezierVertex(64, 164, 64, 168, 68, 176);
bezierVertex(68, 171, 69, 165, 71, 164);
bezierVertex(74, 173, 101, 200, 117, 213);
bezierVertex(126, 224, 152, 248, 171, 242);
bezierVertex(187, 241, 225, 238, 255, 235);
bezierVertex(269, 234, 270, 228, 284, 214);
bezierVertex(296, 197, 318, 180, 338, 128);
bezierVertex(340, 134, 340, 137, 340, 137);
bezierVertex(345, 131, 344, 121, 340, 118);
bezierVertex(328, 120, 323, 130, 323, 134);
bezierVertex(331, 128, 334, 127, 336, 127);
bezierVertex(331, 139, 309, 156, 288, 167);
bezierVertex(264, 177, 254, 179, 242, 178);
bezierVertex(232, 176, 190, 174, 164, 184);
bezierVertex(154, 186, 148, 188, 144, 190);
endShape();
beginShape();
vertex(188, 212);
bezierVertex(188, 212, 220, 215, 236, 207);
bezierVertex(212, 212, 191, 212, 188, 212);
endShape();
beginShape();
vertex(191, 164);
bezierVertex(191, 164, 210, 156, 224, 164);
bezierVertex(209, 154, 196, 159, 191, 165);
endShape();
beginShape();
vertex(161, 280);
bezierVertex(161, 280, 176, 290, 191, 281);
bezierVertex(201, 275, 229, 271, 242, 275);
bezierVertex(252, 277, 254, 275, 262, 260);
bezierVertex(253, 274, 248, 276, 237, 272);
bezierVertex(222, 270, 193, 275, 180, 283);
bezierVertex(176, 284, 172, 284, 160, 280);
endShape();
fill(255, 255, 255);
beginShape();
vertex(299, 188);
bezierVertex(299, 188, 315, 176, 319, 164);
bezierVertex(309, 161, 301, 163, 299, 171);
bezierVertex(296, 174, 302, 183, 297, 188);
endShape();
beginShape();
vertex(118, 208);
bezierVertex(118, 208, 108, 204, 102, 191);
bezierVertex(104, 188, 117, 192, 115, 197);
bezierVertex(115, 201, 118, 204, 118, 208);
endShape();
var logo_img2 = get();
background(0);
fill(255);
textSize(255);
textAlign(CENTER, CENTER);
text('NL', 200, 200);
var logo_img3 = get();
if (logo_img2) {
	logo_img2.mask(logo_img3);
}
background(0);
image(logo_img, 300, 200);
image(logo_img2, 300, 200);
var logo = get(0, 100, 400, 200);
//}

//transition stuff{
var tran = {
	prog: 400,
	sc2: scene,
	x: -300,
	r: 0,
	lunchbreak: false,
	limage: get()
};

function transition(sc) {
	tran.prog = 0;
	tran.sc2 = sc;
	tran.x = -300;
	tran.r = 0;
	tran.lunchbreak = true;
}
//}

//QOL{
function dif(a, b) {
	return abs(a - b);
}
//}

//buttons{
function button(txt, x, y, w, h, sc, a) {
	var hover = 0;
	if (dif(mouseX, x) < w / 2 && dif(mouseY, y) < h / 2) {
		hover = 5;
		if (clicked) {
			if(a){
			    println('wanna collab? i suck at collabs but i mean hit me up and i\'ll do my best');
			}else{
			    msg = floor(random(msgs.length));
                transition(sc);
			}
		}
	}
	if(!a){
	strokeWeight(2);
	stroke(200);
	fill(0, 0, 0);
	rect(x, y, w + hover, h + hover, 5);
	fill(255, 255, 255);
	textSize(15);
	text(txt, x, y);
	}
}

function lrbutton(lr, x, y, w) {
	var hover = 0;
	if (dif(mouseX, x) < w / 2 && dif(mouseY, y) < 15) {
		hover = 5;
		if (clicked) {
			switch (lr) {
				case 'left':
					if (nwz > 0) {
						nwz--;
					}
					break;
				case 'right':
					if (nwz < news.length - 1) {
						nwz++;
					}
					break;
				case 'gl':
					println(news[nwz].lnk);
					break;
			}
		}
	}
	strokeWeight(2);
	stroke(200);
	fill(0, 0, 0);
	rect(x, y, w + hover, 30 + hover, 5);
	fill(255, 255, 255);
	textSize(15);
	switch (lr) {
		case 'left':
			text('<', x, y);
			break;
		case 'right':
			text('>', x, y);
			break;
		case 'gl':
			text('get link', x, y);
			break;
	}
}
//}

function draw() {
	switch (scene) {
		case 'intro':
			background(0);
			image(logo, intro[0], 200);
			textSize(50);
			fill(255);
			text('PRESENTS', intro[1], 200);
			if (frameCount < 100) {
				intro[0] = lerp(intro[0], 300, 0.2);
			} else if (frameCount > 100 && frameCount < 200) {
				intro[1] = lerp(intro[1], 300, 0.2);
				intro[0] = lerp(intro[0], 1300, 0.2);
			} else if (frameCount > 200) {
				intro[1] = lerp(intro[1], 1300, 0.2);
				if (frameCount === 201) {
					transition('home');
				}
			}
			break;
		case 'home':
			background(0);
			image(logo, 200, 150);
			textSize(25);
			fill(255);
			text('\'s\nsupiubsdorb page', 400, 249);
			textSize(20);
			fill(255);
			pushMatrix();
			translate(441, 111);
			rotate(-25);
			scale(sin(frameCount * 2) / 20 + 0.8);
			text(msgs[msg], 0, 0);
			popMatrix();
			button('About', 300, 350, 100, 20, 'about');
			button('How', 100, 350, 100, 20, 'how');
			button('News', 500, 350, 100, 20, 'news');
			button('ee', 500, 50, 100, 20, 'ee', true);
			break;
		case 'about':
			background(0);
			fill(255);
			textSize(40);
			text('About', 300, 50);
			textSize(15);
			text('i am nl.\nsubscribe.\n\n\noh, i do games and graphics sometimes.\n\n\n@hyun.wastaken on ig\n@nlisbroke on X\n@hyunwastaken on disc\n', 25, 0, 550, 400);
			button('Back', 100, 365, 100, 20, 'home');
			break;
		case 'how':
			background(0);
			fill(255);
			textSize(40);
			text('How', 300, 50);
			textSize(15);
			text('basically u go down into the t&t and find the comment that says sub here. should be pinned.\nnext u gonna comment a period or anything LESS than 3 characters in that thread. anything more than 3 characters will spam all my subbers and you shall become notorious.\n\nyou can do the same with my \'ded thread\' if u want to keep up with smaller updates like small projects, ideas, and questions i may have for yalls.', 25, 0, 550, 400);
			button('Back', 100, 365, 100, 20, 'home');
			break;
		case 'news':
			background(0);
			fill(255);
			textSize(40);
			text('About', 300, 50);
			textSize(15);
			text(news[nwz].msg, 25, 0, 550, 400);
			button('Back', 100, 365, 100, 20, 'home');
			lrbutton('left', 220, 365, 30);
			lrbutton('right', 380, 365, 30);
			lrbutton('gl', 300, 345, 80);
			text(nwz + 1 + '/' + news.length, 300, 375);
			break;
	}
	if (tran.lunchbreak) {
		tran.limage = get();
	}
	tran.prog++;
	if (tran.prog < 25) {
		tran.x = lerp(tran.x, 300, 0.2);
	} else if (tran.prog > 25 && tran.prog < 50) {
		tran.r = lerp(tran.r, 360, 0.2);
		scene = tran.sc2;
		nwz = 0;
	} else if (tran.prog > 50) {
		tran.x = lerp(tran.x, -300, 0.15);
		tran.r = 0;
	}
	pushMatrix();
	translate(tran.x, 200);
	noStroke();
	fill(0);
	rect(0, 0, 602, 402);
	rotate(tran.r);
	image(logo, 0, 0);
	if (tran.prog < 25) {
		image(tran.limage, 600, 0);
	}
	popMatrix();
	clicked = false;
}

function mouseClicked() {
	clicked = true;
}
random();

/*
i wanna collab with:
noname
lyra
bean
duke
katite
bristlefrost(to spite papples)

reasons to not collab:
i procrastinate
i procrastinate
i procrastinate
i procrastinate
i procrastinate
i procrastinate
i procrastinate
i procrastinate
i procrastinate
i procrastinate
i procrastinate
i procrastinate
i procrastinate
i procrastinate
*/

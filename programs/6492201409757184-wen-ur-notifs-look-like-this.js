/*

lol love wen its like this :)

subby dubidy dub? :>
khanacademy.org/cs/-/5825015778033664

sorry if images for boggle dont load. idk y they don't tbh

images and consistent loading by cwalsh @C0T :)
fixed spacing by Luke Ellis :)
image instant load by snoopy :)

*/

Program.restart();

smooth();
random();
textAlign(LEFT, CENTER);
rectMode(CENTER);
strokeJoin(ROUND);
stroke(200);
translate(0, 25);

var restarts = restarts || 0; restarts++;

var victims = [
    getImage('cute/Blank'),
    getImage("space/5"),
    getImage('space/8')
];
var avatars = [
    "boggle-green",
    "boggle-blue",
    "duskpin-ultimate"
];

for(var i = 0; i < victims.length; i++) {
    victims[i].sourceImg.src = "https://cdn.kastatic.org/images/avatars/svg/" + avatars[i] + ".svg";
}

if(restarts <= 2){Program.restart();}

var txts = [
    [1, 12, 119, 78, 'Green Ghost                                       my\nfirst ka program ever'
    ],
    [0, 12, 119, 95, "                       added a comment on\n                                     : see XLP's T&T lol\n\nan hour ago"
    ],
    
    [1, 12, 119, 183, 'x.asper                                     Subpage |\nGames'
    ],
    [0, 12, 119, 200, "              posted feedback on\n            : Honestly why wasn't I subbed :P\n\n3 hours ago"
    ],
    
    [1, 12, 119, 281, 'Liam K.                                        New\nprogram'
    ],
    [0, 12, 119, 307, "              added a comment on\n               : Thank you! It's not a sequel for\nanything, but rather just part of a sma...\n\n3 hours ago"
    ],
];
var fonts = ['Calibri Light', 'Calibri Light Bold'];

function Font (fnt, sz) {
    textFont(createFont(fonts[fnt], sz));
}
function AvatarNEW (x, y, s, r, id) {
    pushMatrix();
    translate(x, y);
    scale(s);
    rotate(r);
    translate(-200, -200);
    this.externals.context.drawImage(victims[id].sourceImg, 0, 0);
    popMatrix();
}

fill(255);
rect(200, 25, 250, 50);
fill(240);
rect(200, 200, 250, 300);
line(75, 145, 325, 145);
line(75, 255, 325, 255);
stroke(0);
line(90,25,100,35);
line(90,25,100,15);

fill(0);
Font(1, 20);
text('Notifications', 130, 24);

for(var i = 0; i < txts.length; i ++){
    Font(txts[i][0], txts[i][1]);
    text(txts[i][4], txts[i][2], txts[i][3]);
}

AvatarNEW(100, 90, 0.1, 0, 0);
AvatarNEW(100, 200, 0.1, 0, 1);
AvatarNEW(95, 295, 0.05, 0, 2);
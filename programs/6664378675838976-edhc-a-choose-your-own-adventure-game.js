/***
 * Thanks to gray wolf for some of the ideas
 * 
 * Please do not spend hours trying to find all the endings, if you want to find all of them, then just spend at most 20 minutes each day on this, it is ok if it takes awhile to get all the endings, this project took a whole week to make.
 * 
 * This is a choose your own adventure kind of game, but here the line between dreams and reality is blurred. There are 30 endings.
 * 
 * Subscribe if you liked this
 * https://www.khanacademy.org/computer-programming/pixel-subpage-re-release/6496762710081536
 * 
 * Tell me in the comments which ending did you get first
***/ 
var scene=0; 
var keyPush=false;
noStroke();
rectMode(CENTER);
textAlign(CENTER,CENTER);
draw= function() {
for(var i=0;i<200;i+=10){
fill(0+i, 255, 153);
rect(200,200,400-i,400-i);
}
if(scene===0){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),30);
text("EDHC\n\nevery decision\nhas consequences",200,200);
textFont(createFont("Trebuchet MS"),20);
text("press left key or right key to begin",200,300);

if(keyPush){
if(keyCode===LEFT){
    scene=1;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=1;
  }
}

}
if(scene===1){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("you find yourself surrounded by\ncomplete darkness. Suddenly you hear\nthe floor cracking under your feet",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - let yourself fall",200,250);
text("right key - run",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=2;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=43;
  }
}

}
if(scene===2){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("you fall down into the light underneath\nyou, everything starts to break down,\n and you wake up.\nIts the middle of night and your pet parrot\nis sleeping. Your room is full of junk and\nyou live alone.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - try to sleep",200,250);
text("right key - go outside",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=44;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=3;
  }
}

}
if(scene===3){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You feel sleepy yet somehow manage\nto successfully go outside. Its nice and\n quiet here with only a few people\nstill outside.\nYou don't really have anything to do here\nright now, better go back home.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - go back home",200,250);
text("right key - search your pockets, maybe you can\nbuy something",200,280);

if(keyPush){
if(keyCode===LEFT){
    scene=14;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=4;
  }
}

}
if(scene===4){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("Turns out you have some money there.\nYou go to the nearest shop and buy\nsomething but because your so sleepy you\nend up buying carrots instead",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - now go home",200,250);
text("right key - stay in the shop",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=5;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=6;
  }
}

}
if(scene===5){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You finally go to home and hear something\nin the sky.\nYou look up and see a giant\ncarrot falling down on you. What's tha-",200,150);

textFont(createFont("Trebuchet MS"),17);
text("It wasn't a dream - ending 1\nrestart to try again",200,250);

}
if(scene===6){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You stayed in the shop, and that was\na good decision since a giant carrot\n just fell down in front of the shop.\nMore start to fall down destroying the \nbuildings and people are running around in\nfear.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - risk your life for your pet parrot",200,250);
text("right key - stay in the shop and call someone",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=39;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=7;
  }
}

}
if(scene===7){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You find your phone and start to rapidly\nsearch through contacts, who do you call?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - call Steve",200,250);
text("right key - call the Rabbits",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=8;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=9;
  }
}

}
if(scene===8){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("Steve mines out of his cube world into\nyours, robs a shop for diamonds, gets\ndiamond gear and ender pearls to space,\ndestroying the giant carrots with TNT.\nYou thank Steve and he offers you a one\nway ticket to his world.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - yes, just let me take my parrot first",200,250);
text("right key - no thanks",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=10;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=11;
  }
}

}
if(scene===9){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You call the rabbits, and giant flying rabbits\nfly towards the giant carrots and eat all of\nthem. You thank the rabbits in the rabbit\nlanguage and they fly away.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - go home",200,250);
text("right key - party",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=14;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=15;
  }
}

}
if(scene===10){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You run home, take your parrot and you\nthree go through the portal.\nYou spend the rest of your life in\nMinecraft with Steve, Alex and your parrot.\nYou make a lot of new friends, enemies,\nfight bosses together and decide that after\nall, being trapped here isn't that bad.\nYou lived a happy life.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Cubic life - ending 2\nrestart to try again",200,300);


}
if(scene===11){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You run home, confused and scared if\nsomething like that happens again,\ntake your parrot and other\nimportant stuff with you, and run away",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - tent",200,250);
text("right key - climb a tree and sleep there",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=12;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=13;
  }
}

}
if(scene===12){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You construct a tent but while you sleep\na hurricane drags you up and throws you\ninto the sea, where the dolphins save you\nand you become friends, they protect\nyou and you eat sea plants, crabs and fish.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("dolphin buddies - ending 3\nrestart to try again",200,250);

}
if(scene===13){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("you wake up and realize that hundreds\nof ants are walking on you right now,\n you try to be as careful as possible\nbut still get bit a couple times.\nYou survived and kind of stopped the\ncarrot apocalypse so you should be\nproud of yourself.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("survivor - ending 4\nrestart to try again",200,270);

}
if(scene===14){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You went home and fell asleep in your bed.\nSweet dreams.\nYou woke up and forgot what were you\ndreaming and feel like doing something new.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - go outside and enjoy the beauty of nature",200,250);
text("right key - message your friends",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=16;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=59;
  }
}

}
if(scene===15){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("What a great party it was! Your glad you\nmade that choice yesterday. Now its\na new day.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Its not the end - ending 5\nrestart to try again",200,250);
}
if(scene===16){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("Ah, Nature, its beautiful. You walk\nand enjoy but this just isn't enough\nfor you. Maybe travel somewhere else?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - what's that on the floor?",200,250);
text("right key - yeah let's go travel!",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=17;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=20;
  }
}

}
if(scene===17){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("Nothing much, just a leaf, oh wait WHAT,\nTHAT'S A REALLY BIG SLUG, its like 20\ncentimeters long! This is so cool!\nCan I pick it up?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - try to pick it up",200,250);
text("right key - leave it be",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=18;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=19;
  }
}

}
if(scene===18){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),17);
text("Wait what's tha- AAAAHH! You got abducted\nby aliens which were trying to stop the\ngiant slugs from taking over by abducting\ntheir ancestor, but caught you instead.\nYou flew with the aliens, frozen, so\nthat you will be preserved for hundreds\nof years. But they didn't know they catched\na human and not the slug. While you were\nflying to that alien planet, the big slug\nmated with other slugs and the giant slug\npopulation grew, each generation bigger\nthan the previous one, until they grew to\nalmost the size of a whale. Humans were\nunable to stop them, once they realized the\nproblem it was too late. They left the earth\nto its new slug rulers and maybe\none day slugs will grow bored or earth...",200,172);

textFont(createFont("Trebuchet MS"),17);
text("Slug takeover - ending 6\nrestart to try again",200,371);
}
if(scene===19){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("while you were leaving the slug, a spaceship\nappeared and took the slug and\ndissappeared, preventing the giant slug\ntakeover. ''Giant slug takeover''? I wonder\nwhat's that. Well it probably doesn't matter.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Giant slug contained - ending 7",200,250);


}
if(scene===20){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You buy a private plane and fly to an\nunknown island with no people other\nthan you on it. You step on the island and\nright after you look back at the plane,\nit flies away. You probably didn't\npay enough to the pilot.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - c o c o n u t",200,250);
text("right key - swim and try to catch a fish",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=22;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=21;
  }
}

}
if(scene===21){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You caught a fish, decided to eat it raw,\nbut the fish had a lot of mercury\n in it and you died of poisoning.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Death to a fish - ending 8\nrestart to try again",200,250);
}
if(scene===22){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("Good idea, after trying and failing over\nand over you climbed the coconut tree\nand got the coconuts. Its not that great\nbut its better than starving. Now you\nneed to find some drinkable water.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - use the sun and 2 cups, and a piece\nof paper to evaporate the sea water and drink the\ncondensated vapor",200,260);
text("right key - just drink the sea water",200,300);

if(keyPush){
if(keyCode===LEFT){
    scene=24;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=23;
  }
}

}
if(scene===23){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("It wasn't as great as normal water, but you\ngot used to it, though, after a week\nyou got really sick and couldn't survive.\nThat was a bad idea.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Why did you drink that? - ending 9\nrestart to try again",200,250);
}
if(scene===24){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("Alright, you have water and food,\nbut you still need shelter.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - build a big SOS and swim",200,250);
text("right key - go find a shelter",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=36;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=25;
  }
}

}
if(scene===25){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("After searching for a while you find a\ncave and a tree you can climb and sleep\nthere. Where will you rest in the night?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - cave",200,250);
text("right key - tree",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=33;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=26;
  }
}

}
if(scene===26){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You climbed the tree, but on top of it you\nsee a giant Pterodactyl nest. WAIT HOW\nARE THESE THINGS STILL ALIVE?! The big\npterodactyl sees you, catches you and\nflies up into the sky and throws you down.\nYou somehow land in the water.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - catch some fish and bring\nit to the Pterodactyls",200,260);
text("right key - swim away from this island",200,290);

if(keyPush){
if(keyCode===LEFT){
    scene=27;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=28;
  }
}

}
if(scene===27){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You caught some fish and dried it on the\nsun. You ate some of it but gave the most\npart to the pterodactyls. It still was angry\nat you but didn't fly up and throw you down.\nAfter doing this for a long, long time you\nand the pterodactyls became friends, and\none day the big pterodactyl let you ride it.\nNow do you want to stay of fly back home?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - I am staying",200,250);
text("right key - I am going home",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=31;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=32;
  }
}

}
if(scene===28){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You got really lucky and you saw a ship! It\nsailed towards you and you got rescued.\nYou don't really currently have a job and\ntraveling across the sea is fun, why\ndon't you work at the ship?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - sure!",200,250);
text("right key - thanks, but no",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=29;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=30;
  }
}

}
if(scene===29){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You now work at the ship, swim across the\nsea, and maybe, sometime, you will \nget your own ship!",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Sea life - ending 10\nrestart to try again",200,250);
}
if(scene===30){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You said no and sailed back home, then\nthe ship left and you never saw it again.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Back home - ending 11\nrestart to try again",200,250);
}
if(scene===31){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("And so, you stayed with your friends. A ship\nonce came to the island but you stayed.\nOnce the baby pterodactyls grew up you\nprotected them from other predators and\ntried to teach them how to fly.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("I'm friends with a Pterodactyl - ending 12\nrestart to try again",200,250);
}
if(scene===32){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You flew on the pterodactyl back to your\nhouse, and even though it was\nreally hard, you said Goodbye.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("What a journey - ending 13\nrestart to try again",200,250);
}
if(scene===33){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("With stalactites and stalagmites, this cave is\nbeautiful. You see some shining water in it\nand drink it. You don't feel anything at first\nbut after some time you gain teleportation\nabilities! You can teleport wherever\nyou think of!",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - teleport home and only use the powers\nwhen needed",200,250);
text("right key - go mad with the power",200,280);

if(keyPush){
if(keyCode===LEFT){
    scene=34;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=35;
  }
}

}
if(scene===34){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You teleported home and after saving lots\nof lives with your powers and without them\nyou became a hero, just like a few other\npeople who drank that water before it\nmagically disappeared.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Hero - ending 14\nrestart to try again",200,250);
}
if(scene===35){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You went mad with the power...Others with\nthat power tried to stop you... but you\ncouldn't be stopped, you were obsessed\nwith this power and you brought chaos to\nthis world.\nUntil your madness killed you.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("M A D N E S S - ending 15\nrestart to try again",200,250);
}
if(scene===36){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You swam and built a SOS sign, and a small\nplane landed on the beach and rescued you.\nBut wait... Its the same pilot that\nleft you here!",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - REVENGE",200,250);
text("right key - thank him for saving you",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=37;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=38;
  }
}

}
if(scene===37){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You start to fight the pilot and the pilot\nloses control over the plane and the plane\nfalls down and crashes. You didn't survive.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Why did you fight him? - ending 16\nrestart to try again.",200,250);
}
if(scene===38){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("Even though he left you there, you thank\nhim for saving you. You both fly\nhome, and you are glad to be back.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Glad to be back - ending 17\nrestart to try again.",200,250);
}
if(scene===39){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You ran to your house, and rescued your\nparrot, and you ran away from the giant\nfalling carrots. Its over, this place will\nbe destroyed.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - save the city",200,250);
text("right key - watch as its being destroyed",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=42;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=40;
  }
}

}
if(scene===40){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You couldn't really help and so you stood\nthere, seeing your home break apart.\nBut wait, why do you think all this\nhappened?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key/right key - continue",200,250);

if(keyPush){
if(keyCode===LEFT){
    scene=41;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=41;
  }
}

}
if(scene===41){
textFont(createFont("Trebuchet MS"),20);
fill(255, 0, 0,160);
text("You may not know it, but... you are the one\nwho did this. You are the one who created\nthis mess, the mess that destoyed\nyour home.\nIT'S ALL YOUR FAULT.\nThe world is just about to end, so have fun!",200,150);
fill(0, 255, 0,160);
text("You may not know it, but... you are the one\nwho did this. You are the one who created\nthis mess, the mess that destoyed\nyour home.\nIT'S ALL YOUR FAULT.\nThe world is just about to end, so have fun!",210,140);
fill(0, 0, 255,160);
text("You may not know it, but... you are the one\nwho did this. You are the one who created\nthis mess, the mess that destoyed\nyour home.\nIT'S ALL YOUR FAULT.\nThe world is just about to end, so have fun!",210,160);


textFont(createFont("Trebuchet MS"),17);
text("The true end - ending 18",210,260);
fill(255, 0, 0,160);
text("The true end - ending 18",200,270);
fill(0, 255, 0,160);
text("The true end - ending 18",190,280);
}
if(scene===42){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You had no superpowers, but you tried your\nbest, you couldn't stop the carrots from\nfalling but you saved as many lives as you\ncould, but that lead to you being crushed\nby a giant carrot. You died a hero.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Legend - ending 19",200,250);
}
if(scene===43){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("Phew, almost fell down there! Now there\nis 2 doors in front of you, which one\ndo you go in?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - exit door",200,250);
text("right key - enter door",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=45;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=46;
  }
}

}
if(scene===44){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You fall asleep. There is 2 doors in front\nof you, which one do you go in?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - exit door",200,250);
text("right key - enter door",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=45;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=46;
  }
}

}
if(scene===45){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You go through the exit door, and realize its\nall a dream. You start to think of weird\ncrazy ideas to see them appear in your\ndream, flying animals, giant carrots,\npterodactyls... You look down and see\nEarth, and all of your weird ideas start to\nappear there. You then see your house and a\nperson walking out of the house into a\nshop, wait, that's you!",200,130);

textFont(createFont("Trebuchet MS"),17);
text("What? - ending 20",200,250);
fill(255, 0, 0,150);
text("WHAT HAVE YOU DONE",200,290);
fill(0, 0, 255,150);
text("WHAT HAVE YOU DONE",190,280);
fill(0, 255, 0,150);
text("WHAT HAVE YOU DONE",210,285);
}
if(scene===46){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You are in the weird world of dreams and\nnightmares, here, anything you think of\nwill impact the dream.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - quack",200,250);
text("right key - banana",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=47;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=50;
  }
}

}
if(scene===47){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("Quack! Quack! Here comes a giant duck!\nIts running towards you, and it doesn't\nseem happy.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - disguise as an egg",200,250);
text("right key - wait for the duck to come closer",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=48;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=49;
  }
}

}
if(scene===48){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You disguised as an egg and so when\nthe duck came, it sat on you. You woke up\nwith a pillow on your head.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Bad dream - ending 21",200,250);
}
if(scene===49){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("The duck came closer, and you, you\nrealized that you are a duck too! And you\nhad lots of fun together with the giant duck.\nYou woke up, looked in the mirror and\nsaw that now your a duck.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Weird dream - ending 22",200,250);
}
if(scene===50){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You think of a banana, you see a banana.\nYou go towards it to grab it, but then a\nmonkey swoops down and grabs you. The\nmonkey carries you up a tree and you \nfeel like your starting to fall into the\nriver below.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - hold on",200,250);
text("right key - let yourself fall",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=52;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=51;
  }
}

}
if(scene===51){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You fall into the river below, and wake up\nsurronded by monkeys. What is this place?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("welcome to Africa - ending 23",200,250);
}
if(scene===52){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You hold on to the monkey, and more\nmonkeys come to help, to not let you fall.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - JETPACK",200,250);
text("right key - glide down",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=53;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=54;
  }
}

}
if(scene===53){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You use your jetpack to fly up but the\nmonkeys hold on to you and you all fall in\nthe river. You wake up and there are\nmonkeys everywhere in your room. How\ndid they get here? What are you gonna do\nwith them? you don't have enough money to\nkeep them.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - sell them",200,250);
text("right key - release them into Africa",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=57;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=58;
  }
}

}
if(scene===54){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You slowly glided down to the river. You\nsearch your pockets and find a bomb that is\nabout to explode, quick, do something!",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - run away",200,250);
text("right key - boom",200,270);

if(keyPush){
if(keyCode===LEFT){
    scene=55;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=56;
  }
}

}
if(scene===55){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You ran, but then the bomb grew legs and\nchased you down. Everything exploded and\nyou woke up.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Exploded - ending 24\nrestart to try again",200,250);
}
if(scene===56){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("EHEHEHEHEH.... AHAHAHAHAHAHA!\nLETS EXPLODE EVERYTHING!\nYou pressed the big red button and threw all\nof the explosives in the center of the earth.\nEverything exploded and you woke up.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Earth go boom - ending 25\nrestart to try again",200,270);
}
if(scene===57){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You contacted the aliens, sold the monkeys\nto them, and they flew away.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Business - ending 26\nrestart to try again",200,250);
}
if(scene===58){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You flew to Africa, released the monkeys\nand said goodbye. Good job.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Good person - ending 27\nrestart to try again",200,250);
}
if(scene===59){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You want to message your friends,\nwhat will you message them?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - lets meet up and hang out",200,250);
text("right key - lets meet up and fly somewhere\non an airplane, I'll pay",200,280);

if(keyPush){
if(keyCode===LEFT){
    scene=60;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=61;
  }
}
}
if(scene===60){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You meet up, hang out, have a nice party,\ndance, until you realise you are\njust turtles swimming in the coral reef.",200,150);

textFont(createFont("Trebuchet MS"),17);
text("Nonsense ending - ending 28\nrestart to try again",200,250);
}
if(scene===61){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("Where will you go?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("left key - to a lonely island",200,250);
text("right key - to SPACE!",200,280);

if(keyPush){
if(keyCode===LEFT){
    scene=62;
    keyPush=false;
  }else if(keyCode===RIGHT){
    keyPush=false;
    scene=63;
  }
}
}
if(scene===62){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You all fly to an island and when you come\nout of the plane the pilot just flies away!\nMaybe you didn't pay him enough.\nYou start to feel something... some strange\nmemories of things that never happened...\nits almost like you were here before...\nWell, guess you and your friends are gonna\nhave to survive now!",200,130);

textFont(createFont("Trebuchet MS"),17);
text("Stuck, but not alone - ending 29\nrestart to try again",200,250);
}
if(scene===63){
fill(0, 0, 0);
textFont(createFont("Trebuchet MS"),20);
text("You somehow are rich enough to buy a\nrocket and you and your friends go to space.\nThis will be a long trip, Captain.\nWhere are we heading?",200,150);

textFont(createFont("Trebuchet MS"),17);
text("See ya in part 2! - ending 30\nrestart to try again",200,250);
}
//background(255, 255, 255);
};
keyPressed=function(){
  keyPush=true;
};
keyReleased=function(){
  keyPush=false;
};
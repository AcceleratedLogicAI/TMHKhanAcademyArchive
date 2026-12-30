/**Heh.

I tried not to use any, like, actual, proper, vertex shapes. Ig I succeeded... But at what cost?

EDIT: How on EARTH is the 2ND with NINE votes! It's kinda sad to see the KACP dying this way. But... Thanks, I guess :) Maybe some day my projects will actually deserve that position. Some day... Some day.**/

//Important: If it looks awkward/cut-out, at ?width=500&&height=500 to the link or change it to 500 by 500 on the settings :)
//And if Oh Noes comes, just hit refresh at it'll load. But then again, I have a half-fried potato for a computer so hey, perhaps that won't happen to you.

//NOTES:
/**
- No tools
- Based off of, kinda, this: https://www.google.com/search?q=pretty+places&rlz=1CANEHU_enUS981&source=lnms&tbm=isch&sa=X&ved=2ahUKEwj24vCCn_v5AhXpMlkFHRyoCGQQ_AUoAXoECAEQAw&safe=active&ssui=on#imgrc=9HHkx-b4nv5psM
- This took, like, a day. Maybe a little more cuz of procastinating, but hey. Also, I should probably start including the time it took-
- Comments don't work, but I'll reply through the coding comments, probably. Though I might delete them if it gets too laggy, which it probably won't, considering this doesn't even have very many lines.
- I know on my previous post I said I might not post in a while, but then I got kinda sick, so no school, so free time, so this. It's not COVID, it feels EXACTLY like allergies, but I don't usually get them this time of year. Literally, I just had a mild fever for a while with a runny nose and sore throat. But better safe than sorry, eh?
- (Do people even read this? Or bios, for that matter. Say hi if you do :P)
**/

//:)
/**ALSOOOOOOOOOOOO! I just got some great news!!!! :DDDD I don't wanna say it cuz it might sound like bragging, though. Unless if you guys actually want to know, in which case, I might. I'm just so freaking happy!!!!!!!!! IDK! Why am I putting this here! IDK! :DDD But yay! (Maybe if, like, 3 people ask, cuz this might not even reach 20 :P)

...
(M8 but even this sounds like bragging -_- ...WELP, you all are pretty much the only social interaction I have, even at school, so... Whatever. Lol!)

...
(Oki, I'm -probably- gonna go watch the cricket match now, byeee!)**/

//the code - only around 550 lines of ACTUAL code tho
//this was formerly known as 99.98% Loops. Just warnin' ya beforehand :|
{
//basics
randomSeed(1);
noiseSeed(1);
smooth();
size (500, 500, P2D);

//colour variables
var b = color (28, 18, 6);
var w = color (255, 255, 255);
var c = color (140, 90, 59);
var cb = lerpColor (c, b, 0.7);

//sky
noStroke();
for (var i = 0; i < 180; i += 3) 
{
    fill (194+i*0.7, 202-i*0.1, 255-i*0.6);
    rect (0, i, 500, 3);
}

//clouds -> wow, I'm happy 'bout them, this was better than expected!
var incAmount = 0.01;
for (var i = 138; i < 140; i += 130) 
{   
    for (var t = 0; t < incAmount*width; t += incAmount) 
    {   
        fill (222 + random (50), 144 - random(100), 100 - random(80), random           (20));
        var n = noise(t);
        var y = map(n, 0, 40, 0, height/1.9);
        ellipse(t*random(100), height*2.02-height-y*i, 108, random (10));
    }
}

//cliffs in back
fill (b);
beginShape();
for (var i = 0; i < 530; i+= random (30)) 
{
    vertex (0 + i, 171 + random (4));
}
vertex (500, 360);
vertex (0, 360);
endShape(CLOSE);

//texture
fill (c, 60);
pushMatrix();
for (var j = 0; j < 100; j+= random (5)) 
{
    translate (j, 0);
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (7 + random(-5, 10), 173 + i + random (18));
    }
    endShape(CLOSE);
}
popMatrix();

//back water falls
var bfall = function() 
{
    
    pushMatrix();
    var incAmount = 0.0205;
    for (var i = 0; i < 180; i+= random (25)) 
    {

        translate (i, 0);
        for (var t = 6.9; t < incAmount*width-3; t += incAmount) 
        {        
            stroke (w, random (50, 150));
            var n = noise(t-4);
            var y = map(n, 0, 1, 0, height/1.9);
            noFill();
            pushMatrix();
            translate (84, 100);
            curve(-445+t*85, -234+height-y, random(34), random(71, 75), random              (20), 327, -15, 195);
            popMatrix();
        }
    }
};

pushMatrix();
bfall();
popMatrix();

//shortens back falls (long story as to why  i can't just lower the y-coordinate -_-)
noStroke();
fill (b);
rect (0, 245, 500, 115);

//other waterfalls
var ofall = function() 
{
    
    pushMatrix();
    var incAmount = 0.0205;
    for (var i = 0; i < 80; i+= random (25)) 
    {

        translate (i, 0);
        for (var t = 6.9; t < incAmount*width-3; t += incAmount) 
        {        
            stroke (w, random (50, 250));
            var n = noise(t-4);
            var y = map(n, 0, 1, 0, height/1.9);
            noFill();
            pushMatrix();
            translate (297, 175);
            curve(-445+t*85, -234+height-y, random(34), random(71, 75), random              (20), 327, -15, 195);
            popMatrix();
        }
    }
};

pushMatrix();
ofall();
popMatrix();

//major waterfall
var mfall = function() 
{
    
    pushMatrix();
    var incAmount = 0.0205;
    for (var i = 0; i < 8; i+= random (2)) 
    {

        translate (i, 0);
        for (var t = 6.9; t < incAmount*width-3; t += incAmount) 
        {        
            stroke (w, random (50, 250));
            var n = noise(t-4);
            var y = map(n, 0, 1, 0, height/1.9);
            noFill();
            pushMatrix();
            translate (140, 175);
            curve(-781+t*85, -234+height-y, random(34), random(71, 75), random              (61), 327, -15, 195);
            popMatrix();
        }
    }
};

pushMatrix();
mfall();
popMatrix();

//water
noStroke();
for (var i = 360; i < 500; i ++) 
{
    fill (0, 104-i*0.02, 49+i*0.1);
    rect (0, i, 500, 3);
}

//shadow
var a = 100;
noStroke ();
for (var x = 0; x < a*2.4; x += 3) 
{
    fill (cb, 2);
    ellipse (101, 416, x, x);
    ellipse (186, 416, x-100, x-100);
    ellipse (460, 416, x-50, x-50);
}

//cliffs in front
fill (b);
beginShape();
vertex (0, 250);
vertex (145, 245);
for (var i = 0; i < 150; i+= random (30)) 
{
    vertex (150 + random(-5, 10), 250 + i + random (18));
}
vertex (140, 397);
vertex (132, 404);
vertex (123, 405);
for (var i = 0; i < 150; i+= random (30)) 
{
    vertex (127 + i*0.6 + random(-5, 1), 410 + i*0.1 + random (-2, 2));
}
vertex (216, 435);
for (var i = 0; i < 150; i+= random (30)) 
{
    vertex (199 - i + random(-5, 13), 432 + i*0.3 + random (14));
}
vertex (0, 500);
endShape(CLOSE);

beginShape();
vertex (500, 330);
vertex (440, 330);
for (var i = 0; i < 110; i+= random (30)) 
{
    vertex (410 + random(-5, 10), 330 + i + random (20));
}
vertex (500, 440);
endShape();

//texture
stroke (b);
strokeWeight (0.5);
fill (c, 70);
pushMatrix();
for (var j = 0; j < 13; j+= random (0.5)) 
{
    translate (j*0.31, 0);
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (-1+j*4 + random(-5, 10), 140 + i + random (105, 201));
    }
    endShape(CLOSE);
    
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (-2+j*4 + random(-5, -13), 304 + i*0.5 + random (170, 180)-j*5);
    }
    endShape(CLOSE);   
    
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (2+j*4 + random(-5, -13), 79 + i*0.5 + random (170, 212)-j);
    }
    endShape(CLOSE);
    
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (1+j*4 + random(-5, -13), 214 + i*0.5 + random (143, 198)-j*3         );
    }
    endShape(CLOSE);
    
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (-22+j*4 + random(-5, -13), 263 + i*0.5 + random (143, 198)-j*3         );
    }
    endShape(CLOSE);
    
}
popMatrix();

fill (w, 10);
pushMatrix();
for (var j = 0; j < 13; j+= random (0.5)) 
{
    translate (j*0.31, 0);
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (-13+j*4 + random(-5, 10), 140 + i + random (105, 201));
    }
    endShape(CLOSE);
    
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (-2+j*4 + random(-5, -13), 304 + i*0.5 + random (170, 180)-j*5);
    }
    endShape(CLOSE);   
    
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (2+j*4 + random(-5, -13), 79 + i*0.5 + random (170, 212)-j);
    }
    endShape(CLOSE);
    
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (1+j*4 + random(-5, -13), 214 + i*0.5 + random (143, 198)-j*3         );
    }
    endShape(CLOSE);
    
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (419 + random(-5, 15), 206 + i*0.5 + random (143, 198)-j*3              );
    }
    endShape(CLOSE);
    
    beginShape();
    for (var i = 0; i < 65; i+= random (30)) 
    {
        vertex (425 + random(-5, 15), 239 + i*0.5 + random (143, 164)              );
    }
    endShape(CLOSE);
}
popMatrix();

//waves
var wave = function() 
{
    var incAmount = 0.019;
    for (var i = 0; i < 100; i+= random (80)) 
    {
        for (var t = 2; t < incAmount*width-6; t += incAmount) 
        {
            fill (w, random (100));
            stroke (w, random (100));
            var n = noise(t+89);
            var y = map(n, 0, 1, 0, height/1.9);
            rect(-179+height-y+i, 63+t*random(148, 150), random(5), random(2),             random (-3));
            rect(-112+height-y+i, 204+t*random(77, 80), random(3), random(5),              random(2));        
            rect(-58+height-y+i, 284+t*random(64, 80), random(3), random(5),               random(2));
        }
    }
};

wave();

//sunlight on water
var incAmount = 0.003;
for (var i = 20; i < 55; i += random(20)) 
{
    for (var t = -2; t < incAmount*width; t += incAmount) 
    {
        fill (w, random(100));
        var n = noise(t+89);
        var y = map(n, 0, 40, 0, height/1.9);
        ellipse (-116+height*2.12-height-y*i, 505+t*random(81), 1, 1);
    }
}

//greenery
noFill();
strokeWeight (1);
var incAmount = 0.00025;
for (var i = 82; i < 85; i += 1) 
{
    for (var t = 0; t < incAmount*width; t += incAmount) 
    {
        stroke (102-random(50), 104+random(100), 0+random(50));
        var n = noise(t+9);
        var y = map(n, 0, 40, 0, height/1.5);
        rect (0+t*random(1155), -69+width*2.10-width-y*i*0.7, 1, 1, 1);
    }
}

for (var i = 82; i < 87; i += 1.5) 
{
    for (var t = 0; t < incAmount*width; t += incAmount) 
    {
        stroke (102-random(50), 104+random(100), 0+random(50));
        var n = noise(t+274);
        var y = map(n, 0, 40, 0, height/1.5);
        rect (0+t*random(985), 107+width*2.10-width-y*i*0.7, 1, 1, 1);
    }
}

for (var t = 0; t < incAmount*width; t += incAmount) 
{
    stroke (102-random(50), 104+random(100), 0+random(50));
    var n = noise(t+9);
    var y = map(n, 0, 40, 0, height/1.5);
    rect (364+t*random(1155), -55+width*2.10-width-y*i*0.7, 1, 1, 1);
    rect (364-t*random(1155), -55+width*2.10-width-y*i*0.7, 1, 1, 1);
}

var tree = function() 
{
    for (var i = 85; i < 87; i += 2) 
    {
        for (var t = 0; t < incAmount*width; t += incAmount) 
        {
            stroke (0+random(50), 204-random (250), 0+random (100));
            var n = noise(t+9);
            var y = map(n, 0, 40, 0, height/1.5);
            rect (27+t*random(206), -119+width*2.10-width-y*i*0.7+random(40), 1             , 1, 1);
            rect (27-t*random(206), -119+width*2.10-width-y*i*0.7+random(40), 1             , 1, 1);
        }
    }
};

tree();

pushMatrix();
for (var i = 0; i < 50; i+= random(30)) 
{
    translate (-20+i, 0+random(8));
    tree();
}
popMatrix();

pushMatrix();
for (var i = 0; i < 50; i+= random(30)) 
{
    translate (-20+i, 0+random(8));
    tree();
}
popMatrix();

pushMatrix();
scale (3/4);
translate (-20, 307);
for (var i = 0; i < 20; i+= random(30)) 
{
    translate (0+i, 0+random(8));
    tree();
    translate (10, 0-random(8));
    tree();
}
popMatrix();

pushMatrix();
scale (1/2);
translate (125, 116);
tree();
popMatrix();

pushMatrix();
scale (1.1/2);
translate (602, 73);
for (var i = 0; i < 62; i+= random(30)) 
{
    translate (i, 0+random(5));
    tree();
}
popMatrix();

pushMatrix();
scale (1.1/2);
translate (766, 412);
for (var i = 0; i < 62; i+= random(40)) 
{
    translate (i, 0+random(5));
    tree();
}
popMatrix();

var incAmount = 0.0007;
for (var i = 82; i < 147; i += random(5)) 
{
    for (var t = 0; t < incAmount*width-0.15; t += incAmount) 
    {
        stroke (102-random(50), 104+random(100), 0+random(50), random(50));
        var n = noise(t+9);
        var y = map(n, 0, 40, 0, height/1.5);
        rect (-174+width*2.10-width-y*i*0.7, 245+t*random(1155), 1, 1, 1);
        rect (255+width*2.10-width-y*i*0.7, 246+t*random(1155), 1, 1, 1);
        stroke (102-random(50), 104+random(100), 0+random(50), random(30));
        rect (85+width*2.10-width-y*i*0.7, 245+t*random(1155), 1, 1, 1);
    }
}

//moral support for the waterfalls XD
for (var i = 141; i < 227; i += random(9)) 
{
    for (var t = 0; t < incAmount*width-0.289; t += incAmount) 
    {
        stroke (w, random(20, 60));
        var n = noise(t+9);
        var y = map(n, 0, 40, 0, height/1.5);
        rect (173+width*2.10-width-y*i*0.7, 175+t*random(1155), 1, 1, 1);
    }
}

for (var i = 141; i < 245; i += random(25)) 
{
    for (var t = 0; t < incAmount*width-0.289; t += incAmount) 
    {
        stroke (w, random(20, 60));
        var n = noise(t+9);
        var y = map(n, 0, 40, 0, height/1.5);
        rect (457+width*2.10-width-y*i*0.7, 175+t*random(1155), 1, 1, 1);
    }
}

for (var i = 141; i < 227; i += random(9)) 
{
    for (var t = 0; t < incAmount*width-0.274; t += incAmount) 
    {
        stroke (w, random(50, 105));
        var n = noise(t+9);
        var y = map(n, 0, 40, 0, height/1.5);
        rect (369+width*2.10-width-y*i*0.7, 249+t*random(1155), 1, 1, 1);
    }
}

var incAmount = 0.0007;
for (var i = 211; i < 227; i += 1) 
{
    for (var t = 0; t < incAmount*width-0.234; t += incAmount) 
    {
        stroke (w, random(50, 105));
        var n = noise(t+11);
        var y = map(n, 0, 40, 0, height/1.5);
        rect (210+width*2.10-width-y*i*0.7, 245+t*random(1155), 1, 1, 1);
    }
}

//mist
var mist = function()
{
    var incAmount = 0.008;
    noStroke();
    for (var i = 80; i < 90; i += 9) 
    {   
        for (var t = 0; t < incAmount*width; t += incAmount) 
        {   
            var r = random (20, 90);
            var n = noise(t+random(3));
            var y = map(n, 0, 40, 0, height/1.9);
            ellipse(155+t*random(80), height*2.02-height-y*i+20, r+random(80), r+random(80));
    
        }
    }
};

fill (w, random (5));
pushMatrix();
scale (0.85/2);
translate (235, 534);
mist();
popMatrix();

fill (w, random(10));
pushMatrix();
scale (0.4/2);
translate (660, 1518);
mist();
popMatrix();

fill (w, random(30));
pushMatrix();
scale (0.4/2);
translate (1298, 1509);
mist();
scale (0.8);
translate (434, 100);
mist();
popMatrix();

var mist = function()
{
    var incAmount = 0.008;
    noStroke();
    for (var i = 80; i < 90; i += 9) 
    {   
        for (var t = 0; t < incAmount*width; t += incAmount) 
        {   
            var r = random (20, 90);
            var n = noise(t+random(3));
            var y = map(n, 0, 40, 0, height/1.9);
            fill (w, random(4));
            ellipse(282+t*random(80), height*2.02-height-y*i+72, r-random(30), r-random(30));
    
        }
    }
};

mist();
}

//signature
{
var f = createFont("monospace");
textFont (f, 13);
fill (b, 180);
text ("- S.M.V.", 430, 490);
}

//getting image -> reduces lag, rather counter-intuitively
var everything = get();
image (everything, 0, 0);

//YESSSSSSSSSSSSSSSSSSSSSSSSSSSS THEY WORK NOWWWWWWW!!!!!!!!!!!!!
//comments ig
//farthest down = most recent
/**
@CaptainLongtreader, @SP, @Crystal, @Hurtin, @EpicCoder, @CanadaGoose, @Dragon - Thank you!

@King - Thanks! :D Btw, are you one of the judges for the movie/poster contest?

@TMH - Thanks, gtk! Ig your device is a bit better than my potato XD

@SuperNova - ...2 more people, and then I'll say! Cuz I'm annoying that way! :P

@LiamK - :O THE Liam K? Hi! Thanks! (From your bio: Wow, 11,000 lines for a wip! That's crazy!)

@Doglover - Thanks! Heh, there's actually no masking! Um, are you referring to how I did the cliffs' texture?

@TikiTaka - Thanks! Welp. 1 more person left till I say! :D (I feel like I'm kinda building up to this a bit extra, lol!) EDIT: Thanks! Btw, I take it ya love football...?

@StormDragon - Thanks! I've actually been to a place and have done something really similar! It was great, I totally recommend jumping into a waterfall. Also, you were the 3rd person to ask, so here it is.

@Birdwatcher14 - Thank you!!! Lol! Welp, after one says one has some mysterious good news on the internet, how can one not disclose said news? 4th person to ask, oki, I'm gonna reveal it now! EDIT: Thank you! :D

@Someone - TYSM! My favorite part are the clouds :D Lol, ig you saw it! Thanks!

@Fireball - Thanks! Ya know, the waterfalls, water reflection things, clouds, mist, and greenery are all made of noise :) There's literally no masking in this either :P Thanks again! :D

@GG - Ikr! I wish I were there...

@CZS - 1) Thanks! It's just some curves and ellipses in perlin noise :D 
2) Oki, I'll make them a bit less jagged, but using a different method; I just need to edit the randoms in my loop and make them less extreme (random(8) to random(4)). (I, personally, find blurring that way to make it look odd- It would blur sky and clouds with it, because to layer properly, I would need to call the sky before, unless if I use masking.) Do you think it's better now? 
3) Yeah, usually I use images (my Dr. Strange, per se, lol) but I decided not to cuz I was a lil too lazy for this :P 
4) Thanks again!

@thebalex - Thanks! Well... 9 votes is really sad to be #2 imo. IDK what the KACP was like before, with the number of votes, but this just seems wrong. Still, it's nice to hear! Thanks! :D EDIT: Yeah... Thanks again! :D

@Fluffy - Lol, thanks! :DDD I... Um... IDK. Maybe... Loops? This is literally all loops and noise XD

@silverleaf12 - You sure 'bout the "brother"??? XD In similar fashion, though: Dang, brother. I'm running out of ways to thank you! :D
@silverleaf12 - What! Dude! ...No. I'm a girl XD 
(No hard feelings, btw... Actually, I only realised you were a boy a day ago, so take that what you will :P) Also, sorry for the late reply!

@anshc - So people DO read it, lol! Thanks! :D**/

//re :)
/**Well, cuz you guys asked, here. I think I made kind of an overly big buildup for nothing, though. BUT... I'm quite proud :)

Here:

Okay. So. Where I am, we had a few-month long holiday from school. 2 weeks before that was our finals. I think last year, the number of questions was a little less than normal, maybe only 50 or so. Now, our school's grading rules and whatnot are so bloody crazy, so basically, I didn't know how well I'd even done on the finals. ANYWAY, I FINALLYYYYYYYYYYY got to see the result yesterday after 2 WHOLE MONTHS. And. AHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH!!!!!!!!!!!

----
I got a perfect score on the Maths final: 50/50, 100% accuracy, top 1% of our (also the largest) district.

I got a NEARLY perfect score on the English: 49/50, 98% accuracy, also top 1% of the district.

----
THE CHERRY ON TOP (because what's a story without a petty backstory), HOWEVER, was that 2 years ago, when my mother was mad at me for not studying for the maths (I claimed the stuff was WAY too easy- I did work for a grade higher anyway, and I already understood the previous stuff) she asked me and I bet her that I would get a perfect 100% (which was saying a lot). Needless to say, she made me study anyway, I got only like a 98% or 96% or something. This year, too, I wasn't exactly crazy about studying, similar thing. Lo and behold, I got a 100%. HA! TAKE THAT, MUM!

Moral of the story: don't study, kids. (-_- Me calling you guys kids when I'm probably younger than most of you (13)...)/s

(Also, lol, it's all fine, mum was happy for me ofc)**/

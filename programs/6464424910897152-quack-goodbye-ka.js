/**
 * Goodbye, KA
 * 
 * 
 * What a journey it's been. I've been on this site for almost 8(?) years at this point, created countless programs and memories.
 * 
 * And it's all coming to an end.
 * 
 * I have so much to say but so little time to write it all out, but I want to just give some thanks to all of the people who have shaped me on this journey.
 * 
 * In no particular order, and if I forgot you I apologize:
 * Hermione Granger, Nightmare252, Robert Binyardo, EyesBehindLenses, Catlover2, Mushy Avocado, Code Name Tolkien, The Anonymous, Loyalty/Cavan P, Green Ghost, Arrowhead Co, Noble Mushtak, DY,  FreshBakedPizza, Cheesy Monster, 21262, JentGent, Legolas Greenleaf, Chester Banks, Gray Wolf, Blank, Swanhilda06, Pangee Inventing Studios, Corin Fist, No Name, AquA217 (Alyanna), Voldemort, William Wang, Bob Lyon, Larry Serflaten, Liam K, Levi F, MR. JS, LittleMoose, Kruxe, Leviathan Programming, Evan Lewis, TNT Guy, KWC, OOPS! Studio, Squishy, Daniel, Mojo1000, Light Runner, Cyberwolf, Batman, NitOwl007, Twiga Studio, xacer, NewNinja, ski, S.M.V., Promise, Doglover, CowboysFan and Timothy.
 * 
 * All of you have shaped me in different ways, whether through inspiration, assistance, prowess, kindness, or friendship and I wouldn't be where I sit right now without all of you.
 * 
 * With this, I say: thanks.
 * 
 *  * Special shoutout to Great Eagle for being the only person to ever figure out that easter egg on Geometry Defense. lol
 * 
 * 
 * This probably closes off my coding journey. I'm not going into a field that requires much of it, but regardless I think that the hours of puzzling through things has made me a better person.
 * 
 * With this, I bid thee farewell.
 * 
 * Don't be sad because it's ending, be happy because it happened :)
 * 
 * If you ever want to play any of my games again, feel free to bookmark my supbage, they are all on there.
 * 
 * 
 * 
 * I made this game over the summer thanks to some free time, never planning to release it. However, it feels like it's either now or never, and I'm not planning on choosing never.
 * 
 * Also full disclosure I haven't beaten it in several months (its annoyingly hard?) so it might just end at some point, idrk
 * 
 * Feel free to enjoy young naive SP's comments VVV
 * 
 * but first a few fun quirks i remember:
 * -the cars actually calculate their stopping distances, so if it runs over your duck after you pressed stop then it was going to regardless of whether it broke or not (like running a yellow light).
 * -idk that was the only one actually
 * 
 * the minimalism was definitely intended, and not because i was too lazy to make a proper menu.
 * 
 * 
 * 
 * 
 * 
 *
 * quack.
 * 
 * SP @Prodigy6 - 2026
 * 
 * No generative AI was used in the creation of this game. Except for helping with some bird puns.
 * 
 * DATES {
 *  Started: 6/19/26
 *  Finished: 7/3/26
 *  Released: 12/29/26
 * }
 * 
 * Yay, another game done!
 * 
 * I have some things to say about this game, but honestly not too much.
 * 
 * My main goal with this was just to make a game that was as goofily amusing to myself. That's the reason behind many of the design choices, such as the overly simplistic menu and goofy duck sprites and all of the duck puns.
 * 
 * If I were to put an estimate on how long this took, it might be about 15-20 hours. Pixel art takes up a lot of space, and getting the cars to not repeatedly run each other over was genuinely annoying.
 * 
 * Do I actually like this game? Honestly... I'm not sure. It's kinda fun, kinda infuriating, so I suppose that it could be a net positive to the world. It was also a pain to code and not efficient in the slightest, so sorry.
 * 
 * The inspiration from this game came from seeing a real, live duck outside in the real, live world. And it sort of spiraled from there.
 * 
 * As I'm writing this, the US just defeated Bosnia in the World Cup. I highly doubt that they are going to win the whole tournament, but if they do then you know I called it here first.
 * Okay, I came back two days later to finish the game for good and am heartbroken over Argentina vs Cabo Verde.
 * 
 * 
**/

// {

// jshint ignore:start

var levelSelectUnlocked = false;

// @mkaelin368
Object.constructor.prototype.new = (function() {
    var obj = Object.create(this.prototype);
    this.apply(obj, arguments);
    return obj;
});

// @dkareh
(function() {
    return this;
})().LoopProtector.prototype.leave = function() {};

function cursorCollide(x, y, w, h) {
    return mouseX > x && mouseY > y && mouseX < x + w && mouseY < y + h;
}

var mouseCol;

var shaking = false;

var duckMsgs = [
    [
        "Hello, welcome! My name is Commander Quack, and I'm here to assist you.",
        "You have been hired by the mayor of Quackville, Arkansas as a crossing guard to assist groups of ducklings in crossing the street. They all got separated from their mother, and depend fully on you.",
        "When you press and hold Z, you will use your stop sign (once this tutorial ends). All oncoming cars will begin to stop, but remember that a car traveling quickly will take a while to stop.",
        "You can only hold your stop sign for a few seconds at a time.",
        "When you press X, you will signal to the ducklings to cross. As soon as a duckling steps into the street, it will continue waddling and there's no way to stop it. This has no cooldown.",
        "At the end of each level, the mayor gives you a grade for how well you did.",
        "Your grade depends on how long you take to complete the level and how long you use your stop sign— you should try to hold it down for as little as possible. Every millisecond counts— mayor Mallard Quackington expects precision.",
        "If you unfortunately cause a crash between a duck and a car, it is still possible to pass the level, but I recommend pressing the R button to rewind time and retry the level. No harm, no fowl.",
        "That's all! I'll give you a bit of information at the start of each level. Good luck!"
    ],
    [
        "Eggcelent work! There are a few more ducklings now. Use this level to really figure out the controls before the harder ones begin.",
        "By the way, the timer only starts after you make an input. Use the timing of the cars around you to your advantage."
    ],
    [
        "If you're getting lower scores, try letting as many ducks go as possible during a cycle of the stop sign, and make sure you're not holding Z down for any longer than you need to.",
        "Make sure to be-ak caw-tious though."
    ],
    [
        "Now there's two lanes in each direction. You're going to really have to time this right to get the duckling across!",
        "If you get really stuck, try letting the duckling out into the street a bit before pressing the stop sign. It's risky, but you'll preserve the timing of the stop sign for a bit longer.",
        "Maybe being a duck crossing guard isn't all that it's quacked up to be."
    ],
    [
        "This level's pretty hard, not gonna lie. You're not just winging it, though, I believe.",
    ],
    [
        "Woah, a whole new gameplay mechanic: a median!",
        "You now have two control buttons: X, to control ducklings before the median, and C, to control ducks inside the median.",
        "Press X at the beginning to let the duckling out, and wren it gets into the median press C to let it out of the median's area.",
        "If you're still stuck then... well idk it's not really that hard.",
        "The cost to pick up all of these feather's isn't cheep, and you're footing the bill."
    ],
    [
        "Wow, impeck-able!",
        "You'll quickly learn that only 3 ducklings can fit in the median at a time. If you're really fast, you might be able to get all five across without stopping."
    ],
    [
        "Now there are lots of ducklings. Don't worry, you'll learn the timing quickly enough.",
        "Go ahead, take a gander at it."
    ],
    [
        "Here's where it gets serious: now there are two lanes in each direction. Good cluck :)"
    ],
    [
        "These five ducklings wanted to give you a message thanking you for your hard work:",
        "Quack quack quack quack quack quack quack quack quack quack quack quack quack quack",
        "Oh, actually, I think they were insulting you.",
        "Not totally sure though, I don't speak Quackanese",
    ],
    [
        "Why did the duck cross the road?",
        "To prove it wasn't a chicken!",
        "That sounded better in my head..."
    ],
    [
        "These cars are moving super fast. As fast as they can, before the collisions start to beak down.",
        "Also, this is the final level. It's hard, but I know you won't be a soar loser."
    ],
    [
        "Why are you reading this?"
    ]
];

var infoTransGrow = true;
var infoWidth = 0;

var whichDuckMsgOn = 0;
var duckTyping = 0;

function textClose(msg, x, y) {
    var m = msg.split("");
    var xAt = x;
    for(var i = 0; i < m.length; i++) {
        if(m[i] === "l") {
            xAt -= textWidth(m[i]) * 0.592;
        }
        if(m[i] === "t") {
            xAt -= textWidth(m[i]) * 0.35;
        }
        text(m[i], xAt, y);
        if(m[i] === "l") {
            xAt += textWidth(m[i]) * 1.1;
        }
        else {
            xAt += textWidth(m[i]) * 0.791;
        }
    }
}

var bestTimes = [];
var bestGrades = [];

var isBestTime = false;

var roadTextures = [];
var letterGrades = [];

var gradeSize = 5000;
var transTimer = 0;

var quackTrans = false;
var transitionDone = false;
var quackX = 1750;
var transFunc;

var letterImgs = [
    
["",
"",
"",
"                                                            RRRR                          ",
"                                                           RRRRRRR                        ",
"                                                          RRRRRRRRR                       ",
"                                                         RRRRRRRRRRR                      ",
"                                                        RRRRRRRRRRRR                      ",
"                                                       RRRRRRRRRRRRRR                     ",
"                                                       RRRRRRRRRRRRRR                     ",
"                                                      RRRRRRRR RRRRRR                     ",
"                                                     RRRRRRRR  RRRRRR                     ",
"                                                    RRRRRRRR   RRRRRR                     ",
"                                                   RRRRRRRR    RRRRRR                     ",
"                                                   RRRRRRR     RRRRR                      ",
"                                                  RRRRRRRR    RRRRRR                      ",
"                                                 RRRRRRRR     RRRRRR                      ",
"                                                RRRRRRRR      RRRRRR                      ",
"                                                RRRRRRR       RRRRR                       ",
"                                               RRRRRRRR      RRRRRR                       ",
"                                              RRRRRRRR       RRRRRR                       ",
"                                             RRRRRRRR        RRRRRR                       ",
"                                             RRRRRRR         RRRRRR                       ",
"                                            RRRRRRR         RRRRRR                        ",
"                                           RRRRRRR          RRRRRR                        ",
"                                           RRRRRR           RRRRRR                        ",
"                                          RRRRRRR          RRRRRRR                        ",
"                                         RRRRRRR           RRRRRRR                        ",
"                                        RRRRRRRRRRRRRRRRRRRRRRRRR                         ",
"                                      RRRRRRRRRRRRRRRRRRRRRRRRRRR                         ",
"                                     RRRRRRRRRRRRRRRRRRRRRRRRRRRR                         ",
"                                     RRRRRRRRRRRRRRRRRRRRRRRRRRRR                         ",
"                                    RRRRRRRRRRRRRRRRRRRRRRRRRRRR                          ",
"                                    RRRRRRRRRRRRRRRRRRRRRRRRRRRR                          ",
"                                   RRRRRRRRR             RRRRRRR                          ",
"                                   RRRRRRR               RRRRRRR                          ",
"                                  RRRRRRR                RRRRRRR                          ",
"                                  RRRRRRR                RRRRRR                           ",
"                                 RRRRRRR                 RRRRRR                           ",
"                                RRRRRRR                  RRRRRR                           ",
"                                RRRRRR                  RRRRRRR                           ",
"                               RRRRRRR                  RRRRRRR                           ",
"                              RRRRRRR                   RRRRRR                            ",
"                              RRRRRRR                   RRRRRR                            ",
"                             RRRRRRR                    RRRRRR                            ",
"                            RRRRRRRR                    RRRRRR                            ",
"                            RRRRRRR                    RRRRRRR                            ",
"                           RRRRRRR                     RRRRRRR                            ",
"                           RRRRRRR                     RRRRRR                             ",
"                            RRRRR                      RRRRRR                             ",
"                             RRR                       RRRRRR                             ",
"                              R                        RRRRRR                             ",
"                                                         RRRR                             ",
],["",
"",
"                                                RRRRR                                     ",
"                                               RRRRRRRR                                   ",
"                                              RRRRRRRRRR                                  ",
"                                             RRRRRRRRRRRR                                 ",
"                                             RRRRRRRRRRRR                                 ",
"                                            RRRRRRRRRRRRRR                                ",
"                                           RRRRRRRR RRRRRR                                ",
"                                          RRRRRRRR  RRRRRR                                ",
"                                         RRRRRRRR   RRRRR                                 ",
"                                         RRRRRRR    RRRRR                                 ",
"                                        RRRRRRR    RRRRRR                                 ",
"                                       RRRRRRRR    RRRRRR                                 ",
"                                      RRRRRRRR     RRRRRR                                 ",
"                                      RRRRRRR      RRRRRR                                 ",
"                                     RRRRRRR      RRRRRR                                  ",
"                                    RRRRRRRR      RRRRRR                                  ",
"                                   RRRRRRRR       RRRRRR                                  ",
"                                   RRRRRRR        RRRRRR                                  ",
"                                  RRRRRRR        RRRRRR                                   ",
"                                 RRRRRRR         RRRRRR                                   ",
"                                RRRRRRR          RRRRRR                                   ",
"                                RRRRRR           RRRRRR                                   ",
"                               RRRRRRR          RRRRRRR                                   ",
"                              RRRRRRR           RRRRRR                                    ",
"                             RRRRRRRR      RRR  RRRRRR                                    ",
"                            RRRRRRRRRRRRRRRRRRRRRRRRRR                                    ",
"                          RRRRRRRRRRRRRRRRRRRRRRRRRRRR                                    ",
"                         RRRRRRRRRRRRRRRRRRRRRRRRRRRR                                     ",
"                         RRRRRRRRRRRRRRRRRRRRRRRRRRRR                                     ",
"                         RRRRRRRRRRRRRRRRRRRRRRRRRRRR                                     ",
"                        RRRRRRRRRRRRRRRRRRRRRRRRRRRRR                                     ",
"                        RRRRRRRR              RRRRRRR                                     ",
"                       RRRRRRRR               RRRRRR                                      ",
"                       RRRRRRR                RRRRRR      RRRRRRRRRRRRR                   ",
"                      RRRRRRR                 RRRRRR     RRRRRRRRRRRRRRRRR                ",
"                      RRRRRRR                RRRRRRR     RRRRRRRRRRRRRRRRRR               ",
"                     RRRRRRR                 RRRRRRR      RRRRRRRRRRRRRRRRRR              ",
"                    RRRRRRR                  RRRRRR          RRRRRRRRRRRRRRR              ",
"                    RRRRRR                   RRRRRR                                       ",
"                   RRRRRRR                   RRRRRR                                       ",
"                  RRRRRRR                    RRRRRR                                       ",
"                  RRRRRRR                   RRRRRRR                                       ",
"                 RRRRRRR                    RRRRRR                                        ",
"                RRRRRRR                     RRRRRR                                        ",
"                RRRRRRR                     RRRRRR                                        ",
"                RRRRRR                      RRRRRR                                        ",
"                 RRRR                       RRRRRR                                        ",
"                  RR                        RRRRRR                                        ",
"                                             RRRRR                                        ",
"                                                R                                         ",
],["",
"",
"                                   RRRRRRRRRRR                                            ",
"                                 RRRRRRRRRRRRRRRR                                         ",
"                                  RRRRRRRRRRRRRRRRR                                       ",
"                                  RRRRRRRRRRRRRRRRRR                                      ",
"                                 RRRRRRRRRRRRRRRRRRRR                                     ",
"                                 RRRRRRRRR RRRRRRRRRR                                     ",
"                                RRRRRRR       RRRRRRRR                                    ",
"                               RRRRRRRR         RRRRRR                                    ",
"                               RRRRRRR          RRRRRR                                    ",
"                              RRRRRRRR          RRRRRR                                    ",
"                              RRRRRRR           RRRRRR                                    ",
"                             RRRRRRR           RRRRRRR                                    ",
"                             RRRRRR           RRRRRRRR                                    ",
"                            RRRRRRR           RRRRRRR                                     ",
"                           RRRRRRR           RRRRRRR                                      ",
"                           RRRRRRR          RRRRRRRR                                      ",
"                          RRRRRRR          RRRRRRRR                                       ",
"                          RRRRRR          RRRRRRRR                                        ",
"                         RRRRRRR         RRRRRRRR                                         ",
"                         RRRRRR        RRRRRRRRR                                          ",
"                        RRRRRRR       RRRRRRRRR                                           ",
"                        RRRRRRR  RRRRRRRRRRRR                                             ",
"                       RRRRRRRRRRRRRRRRRRRR                        RRR                    ",
"                      RRRRRRRRRRRRRRRRRRRR                        RRRR                    ",
"                      RRRRRRRRRRRRRRRRRRRRRR                      RRRR                    ",
"                     RRRRRRRRRRRRRRRRRRRRRRRRR                    RRRR                    ",
"                     RRRRRRRRRRRRRRRRRRRRRRRRRR                  RRRRR                    ",
"                    RRRRRRRRRRR      RRRRRRRRRRR                 RRRRR                    ",
"                    RRRRRRR             RRRRRRRRR                RRRRR                    ",
"                   RRRRRRR               RRRRRRRR                RRRRR                    ",
"                   RRRRRRR                RRRRRRRR               RRRRR                    ",
"                  RRRRRRR                  RRRRRRR               RRRRR                    ",
"                  RRRRRRR                  RRRRRRR               RRRRR                    ",
"                 RRRRRRR                    RRRRRR   RRRRRRRRRRRRRRRRRR                   ",
"                 RRRRRRR                    RRRRRR   RRRRRRRRRRRRRRRRRRRRRRRR             ",
"                RRRRRRR                    RRRRRRR    RRRRRRRRRRRRRRRRRRRRRRRRR           ",
"                RRRRRRR                    RRRRRRR     RRRRRRRRRRRRRRRRRRRRRRRRR          ",
"               RRRRRRR                     RRRRRR            RRRRRRRRRRRRRRRRRRRR         ",
"               RRRRRR                     RRRRRRR               RRRRR  RRRRRRRRR          ",
"              RRRRRRR                    RRRRRRR                RRRRR                     ",
"               RRRRR                     RRRRRRR                RRRRR                     ",
"               RRRRR                    RRRRRRR                 RRRRR                     ",
"                RRR                   RRRRRRRR                  RRRRR                     ",
"                RR  RRRR             RRRRRRRRR                  RRRRR                     ",
"                   RRRRRR           RRRRRRRRR                   RRRR                      ",
"                   RRRRRRR       RRRRRRRRRRR                    RRRR                      ",
"                   RRRRRRRRRRRRRRRRRRRRRRRR                     RRRR                      ",
"                    RRRRRRRRRRRRRRRRRRRRRR                      RRRR                      ",
"                    RRRRRRRRRRRRRRRRRRRR                        RRR                       ",
"                     RRRRRRRRRRRRRRRRRR                                                   ",
"                       RRRRRRRRRRRRR                                                      ",
"                          RRRRRRR                                                         ",
],["",
"",
"",
"",
"                                                  RRRRRRRRRRRR                            ",
"                                                 RRRRRRRRRRRRRRRR                         ",
"                                                 RRRRRRRRRRRRRRRRR                        ",
"                                                 RRRRRRRRRRRRRRRRRR                       ",
"                                                 RRRRRRRRRRRRRRRRRRR                      ",
"                                                RRRRRRRRR  RRRRRRRRRR                     ",
"                                                RRRRRRR       RRRRRRR                     ",
"                                               RRRRRRRR        RRRRRR                     ",
"                                              RRRRRRRR          RRRRRR                    ",
"                                              RRRRRRR           RRRRRR                    ",
"                                             RRRRRRR           RRRRRRR                    ",
"                                             RRRRRRR           RRRRRR                     ",
"                                            RRRRRRR           RRRRRRR                     ",
"                                           RRRRRRR           RRRRRRR                      ",
"                                           RRRRRRR          RRRRRRRR                      ",
"                                          RRRRRRR          RRRRRRRR                       ",
"                                          RRRRRR          RRRRRRRR                        ",
"                                         RRRRRRR         RRRRRRRR                         ",
"                                         RRRRRR         RRRRRRRR                          ",
"                                        RRRRRRR        RRRRRRRR                           ",
"                                        RRRRRR       RRRRRRRRR                            ",
"                                       RRRRRRR  RRRRRRRRRRRRR                             ",
"                                      RRRRRRRRRRRRRRRRRRRRR                               ",
"                                      RRRRRRRRRRRRRRRRRRRR                                ",
"                                     RRRRRRRRRRRRRRRRRRRRRRR                              ",
"                                     RRRRRRRRRRRRRRRRRRRRRRRR                             ",
"                                    RRRRRRRRRRRRRRRRRRRRRRRRRR                            ",
"                                    RRRRRRRRRR       RRRRRRRRRR                           ",
"                                   RRRRRRR              RRRRRRRR                          ",
"                                   RRRRRRR               RRRRRRRR                         ",
"                                  RRRRRRR                 RRRRRRR                         ",
"                                  RRRRRRR                 RRRRRRR                         ",
"                                 RRRRRRR                   RRRRRRR                        ",
"                                RRRRRRR                    RRRRRRR                        ",
"                                RRRRRRR                    RRRRRRR                        ",
"                                RRRRRR                     RRRRRR                         ",
"                               RRRRRRR                     RRRRRR                         ",
"                              RRRRRRR                     RRRRRRR                         ",
"                              RRRRRRR                    RRRRRRR                          ",
"                              RRRRRR                     RRRRRRR                          ",
"                              RRRRRR                    RRRRRRR                           ",
"                               RRRR                    RRRRRRRR                           ",
"                               RRRR                   RRRRRRRR                            ",
"                                RR RRRR              RRRRRRRR                             ",
"                                  RRRRRR           RRRRRRRRR                              ",
"                                  RRRRRRRR      RRRRRRRRRRR                               ",
"                                   RRRRRRRRRRRRRRRRRRRRRRRR                               ",
"                                   RRRRRRRRRRRRRRRRRRRRRR                                 ",
"                                    RRRRRRRRRRRRRRRRRRRR                                  ",
"                                     RRRRRRRRRRRRRRRRR                                    ",
"                                       RRRRRRRRRRRRR                                      ",
"                                          RRRRRR                                          ",
],["",
"",
"                                         RRRRRRRR                                         ",
"                                      RRRRRRRRRRRRRR                                      ",
"                                      RRRRRRRRRRRRRRRR                                    ",
"                                      RRRRRRRRRRRRRRRRR                                   ",
"                                      RRRRRRRRRRRRRRRRRR                                  ",
"                                     RRRRRRRRRRRRRRRRRRRR                                 ",
"                                     RRRRRRR      RRRRRRRR                                ",
"                                    RRRRRRR        RRRRRRR                                ",
"                                   RRRRRRRR         RRRRRR                                ",
"                                   RRRRRRR          RRRRRR                                ",
"                                  RRRRRRRR          RRRRRR                                ",
"                                  RRRRRRR           RRRRRR                                ",
"                                 RRRRRRR           RRRRRRR                                ",
"                                RRRRRRR           RRRRRRR                                 ",
"                                RRRRRRR           RRRRRRR                                 ",
"                               RRRRRRR           RRRRRRR                                  ",
"                               RRRRRR           RRRRRRR                                   ",
"                              RRRRRRR          RRRRRRRR                                   ",
"                              RRRRRR         RRRRRRRRR                                    ",
"                             RRRRRRR        RRRRRRRRR                                     ",
"                             RRRRRR        RRRRRRRRR                                      ",
"                            RRRRRRR      RRRRRRRRR                                        ",
"                           RRRRRRRRRRRRRRRRRRRRRR                                         ",
"                           RRRRRRRRRRRRRRRRRRRR                                           ",
"                          RRRRRRRRRRRRRRRRRRRRR                                           ",
"                          RRRRRRRRRRRRRRRRRRRRRRR                                         ",
"                         RRRRRRRRRRRRRRRRRRRRRRRRR                                        ",
"                         RRRRRRRRRRRRRRRRRRRRRRRRRRR                                      ",
"                        RRRRRRR            RRRRRRRRR                                      ",
"                        RRRRRRR              RRRRRRRR                                     ",
"                       RRRRRRR                RRRRRRRR                                    ",
"                       RRRRRRR                 RRRRRRR                                    ",
"                      RRRRRRR                  RRRRRRR                                    ",
"                     RRRRRRR                    RRRRRR    RRRRRRRRRRRRR                   ",
"                     RRRRRRR                    RRRRRR   RRRRRRRRRRRRRRRRRR               ",
"                    RRRRRRR                     RRRRRR    RRRRRRRRRRRRRRRRRR              ",
"                    RRRRRRR                    RRRRRRR    RRRRRRRRRRRRRRRRRR              ",
"                   RRRRRRR                     RRRRRRR       RRRRRRRRRRRRRRR              ",
"                   RRRRRRR                     RRRRRR                     R               ",
"                   RRRRRR                     RRRRRRR                                     ",
"                   RRRRRR                    RRRRRRR                                      ",
"                   RRRRR                    RRRRRRRR                                      ",
"                    RRRR                   RRRRRRRR                                       ",
"                    RRR RRR               RRRRRRRR                                        ",
"                     R RRRRR             RRRRRRRR                                         ",
"                       RRRRRRR         RRRRRRRRRR                                         ",
"                       RRRRRRRRR   RRRRRRRRRRRRR                                          ",
"                        RRRRRRRRRRRRRRRRRRRRRRR                                           ",
"                        RRRRRRRRRRRRRRRRRRRRR                                             ",
"                         RRRRRRRRRRRRRRRRRRR                                              ",
"                          RRRRRRRRRRRRRRRR                                                ",
"                            RRRRRRRRRRR                                                   ",
],["",
"                                             RRRRRRR                                      ",
"                                           RRRRRRRRRRR                                    ",
"                                         RRRRRRRRRRRRRR                                   ",
"                                       RRRRRRRRRRRRRRRR                                   ",
"                                      RRRRRRRRRRRRRRRRRR                                  ",
"                                     RRRRRRRRRRRRRRRRRRR                                  ",
"                                    RRRRRRRRRRR   RRRRRR                                  ",
"                                   RRRRRRRRRR     RRRRRRR                                 ",
"                                  RRRRRRRRR       RRRRRR                                  ",
"                                 RRRRRRRRR       RRRRRRR                                  ",
"                                RRRRRRRRR        RRRRRRR                                  ",
"                               RRRRRRRRR         RRRRRRR                                  ",
"                              RRRRRRRRR         RRRRRRR                                   ",
"                             RRRRRRRRR          RRRRRRR                                   ",
"                            RRRRRRRRR          RRRRRRRR                                   ",
"                            RRRRRRRR          RRRRRRRR                                    ",
"                           RRRRRRRR          RRRRRRRR                                     ",
"                          RRRRRRRR           RRRRRRRR                                     ",
"                         RRRRRRRR           RRRRRRRR                                      ",
"                         RRRRRRR             RRRRRR                                       ",
"                        RRRRRRRR              RRRR                                        ",
"                        RRRRRRR                                                           ",
"                       RRRRRRR                                                            ",
"                      RRRRRRRR                                   RRR                      ",
"                      RRRRRRR                                    RRRR                     ",
"                     RRRRRRRR                                   RRRRR                     ",
"                     RRRRRRR                                    RRRR                      ",
"                    RRRRRRRR                                    RRRR                      ",
"                    RRRRRRR                                     RRRR                      ",
"                    RRRRRRR                                    RRRRR                      ",
"                   RRRRRRR                                     RRRRR                      ",
"                   RRRRRRR                                     RRRRR                      ",
"                   RRRRRRR                                     RRRRR                      ",
"                   RRRRRRR                               R     RRRRR                      ",
"                   RRRRRR                           RRRRRRRRRRRRRRRRRRR                   ",
"                   RRRRRR                           RRRRRRRRRRRRRRRRRRRRRRRR              ",
"                  RRRRRRR                           RRRRRRRRRRRRRRRRRRRRRRRRRR            ",
"                  RRRRRRR                              RRRRRRRRRRRRRRRRRRRRRRRR           ",
"                  RRRRRRR                                     RRRRRRRRRRRRRRRRR           ",
"                  RRRRRRR                                      RRRR      RRRRR            ",
"                  RRRRRRR                 RRRR                RRRRR                       ",
"                  RRRRRRR               RRRRRR                RRRRR                       ",
"                  RRRRRRR             RRRRRRRR                RRRRR                       ",
"                  RRRRRRRR        RRRRRRRRRRRR                RRRRR                       ",
"                   RRRRRRRR    RRRRRRRRRRRRRR                 RRRRR                       ",
"                   RRRRRRRRRRRRRRRRRRRRRRRRR                  RRRRR                       ",
"                    RRRRRRRRRRRRRRRRRRRRRR                    RRRRR                       ",
"                    RRRRRRRRRRRRRRRRRRRR                      RRRR                        ",
"                     RRRRRRRRRRRRRRRR                          RRR                        ",
"                       RRRRRRRRRRRR                            RR                         ",
"                        RRRRRRRR                                                          ",
],["",
"",
"",
"                                                            RRRRRRRR                      ",
"                                                          RRRRRRRRRRR                     ",
"                                                        RRRRRRRRRRRRRR                    ",
"                                                       RRRRRRRRRRRRRRRR                   ",
"                                                     RRRRRRRRRRRRRRRRRR                   ",
"                                                    RRRRRRRRRRRRRRRRRRRR                  ",
"                                                   RRRRRRRRRRR   RRRRRRR                  ",
"                                                  RRRRRRRRRR      RRRRRR                  ",
"                                                 RRRRRRRRRR      RRRRRRR                  ",
"                                                RRRRRRRRR        RRRRRRR                  ",
"                                               RRRRRRRRR         RRRRRRR                  ",
"                                              RRRRRRRRR         RRRRRRR                   ",
"                                             RRRRRRRRR          RRRRRRR                   ",
"                                             RRRRRRRR          RRRRRRR                    ",
"                                            RRRRRRRR          RRRRRRRR                    ",
"                                           RRRRRRRR           RRRRRRR                     ",
"                                          RRRRRRRR           RRRRRRRR                     ",
"                                         RRRRRRRR           RRRRRRRR                      ",
"                                         RRRRRRRR           RRRRRRR                       ",
"                                        RRRRRRRR             RRRRRR                       ",
"                                        RRRRRRR               RRR                         ",
"                                       RRRRRRR                                            ",
"                                      RRRRRRRR                                            ",
"                                      RRRRRRR                                             ",
"                                     RRRRRRRR                                             ",
"                                     RRRRRRR                                              ",
"                                    RRRRRRRR                                              ",
"                                    RRRRRRR                                               ",
"                                    RRRRRRR                                               ",
"                                   RRRRRRR                                                ",
"                                   RRRRRRR                                                ",
"                                   RRRRRRR                                                ",
"                                  RRRRRRR                                                 ",
"                                  RRRRRRR                                                 ",
"                                  RRRRRRR                                                 ",
"                                  RRRRRRR                                                 ",
"                                  RRRRRR                                                  ",
"                                  RRRRRR                                                  ",
"                                  RRRRRR                                                  ",
"                                  RRRRRR                                                  ",
"                                  RRRRRR                 RRRR                             ",
"                                  RRRRRRR              RRRRRR                             ",
"                                  RRRRRRR            RRRRRRRR                             ",
"                                  RRRRRRR        RRRRRRRRRRRR                             ",
"                                  RRRRRRRR    RRRRRRRRRRRRRR                              ",
"                                   RRRRRRRRRRRRRRRRRRRRRRRR                               ",
"                                   RRRRRRRRRRRRRRRRRRRRRR                                 ",
"                                    RRRRRRRRRRRRRRRRRRR                                   ",
"                                     RRRRRRRRRRRRRRR                                      ",
"                                      RRRRRRRRRRRR                                        ",
"                                        RRRRRRR                                           ",
],["",
"                                                  RRRRR                                   ",
"                                                RRRRRRRRR                                 ",
"                                              RRRRRRRRRRRRR                               ",
"                                            RRRRRRRRRRRRRRR                               ",
"                                           RRRRRRRRRRRRRRRRR                              ",
"                                          RRRRRRRRRRRRRRRRRR                              ",
"                                        RRRRRRRRRRRRR RRRRRRR                             ",
"                                       RRRRRRRRRRR    RRRRRRR                             ",
"                                      RRRRRRRRRR      RRRRRRR                             ",
"                                     RRRRRRRRRR       RRRRRRR                             ",
"                                    RRRRRRRRRR       RRRRRRR                              ",
"                                    RRRRRRRRR        RRRRRRR                              ",
"                                   RRRRRRRR          RRRRRRR                              ",
"                                  RRRRRRRRR         RRRRRRR                               ",
"                                 RRRRRRRRR         RRRRRRRR                               ",
"                                RRRRRRRRR          RRRRRRR                                ",
"                               RRRRRRRRR          RRRRRRRR                                ",
"                               RRRRRRRR          RRRRRRRR                                 ",
"                              RRRRRRRR          RRRRRRRRR                                 ",
"                             RRRRRRRR            RRRRRRR                                  ",
"                             RRRRRRR              RRRRR                                   ",
"                            RRRRRRR                RRR                                    ",
"                           RRRRRRRR                                                       ",
"                           RRRRRRR                                                        ",
"                          RRRRRRRR                                                        ",
"                          RRRRRRR                                                         ",
"                         RRRRRRR                                                          ",
"                         RRRRRRR                                                          ",
"                        RRRRRRRR                                                          ",
"                        RRRRRRR                                                           ",
"                        RRRRRRR                                                           ",
"                        RRRRRR                                                            ",
"                       RRRRRRR                                                            ",
"                       RRRRRRR                                                            ",
"                       RRRRRRR                          RRRRRRRRRRRRRRR                   ",
"                       RRRRRR                           RRRRRRRRRRRRRRRRR                 ",
"                       RRRRRR                           RRRRRRRRRRRRRRRRRR                ",
"                      RRRRRRR                            RRRRRRRRRRRRRRRRRR               ",
"                      RRRRRRR                                RRRRRRRRRRRRRR               ",
"                      RRRRRRR                                                             ",
"                      RRRRRRR                  RRR                                        ",
"                      RRRRRRR                RRRRR                                        ",
"                      RRRRRRR              RRRRRRR                                        ",
"                       RRRRRRR          RRRRRRRRRR                                        ",
"                       RRRRRRR       RRRRRRRRRRRRR                                        ",
"                       RRRRRRRRRRRRRRRRRRRRRRRRRR                                         ",
"                        RRRRRRRRRRRRRRRRRRRRRRR                                           ",
"                        RRRRRRRRRRRRRRRRRRRRR                                             ",
"                         RRRRRRRRRRRRRRRRRR                                               ",
"                          RRRRRRRRRRRRRR                                                  ",
"                            RRRRRRRRRR                                                    ",
"                             RRRRR                                                        ",
],["                          RRRRRRRRRRRRRRRRR                                               ",
"                          RRRRRRRRRRRRRRRRRRR                                             ",
"                           RRRRRRRRRRRRRRRRRRRR                                           ",
"                            RRRRRRRRRRRRRRRRRRRRR                                         ",
"                               RRRRRRRRRRRRRRRRRRR                                        ",
"                               RRRRRRR  RRRRRRRRRRR                                       ",
"                              RRRRRRR     RRRRRRRRRR                                      ",
"                              RRRRRRR       RRRRRRRRR                                     ",
"                             RRRRRRR         RRRRRRRRR                                    ",
"                             RRRRRRR          RRRRRRRR                                    ",
"                            RRRRRRR            RRRRRRRR                                   ",
"                            RRRRRRR             RRRRRRR                                   ",
"                            RRRRRR               RRRRRRR                                  ",
"                           RRRRRRR               RRRRRRR                                  ",
"                           RRRRRR                 RRRRRRR                                 ",
"                          RRRRRRR                 RRRRRRR                                 ",
"                         RRRRRRR                  RRRRRRR                                 ",
"                         RRRRRRR                  RRRRRRR                                 ",
"                         RRRRRR                   RRRRRRR                                 ",
"                        RRRRRRR                    RRRRRR                                 ",
"                        RRRRRR                     RRRRRR                                 ",
"                       RRRRRRR                    RRRRRRR                                 ",
"                       RRRRRR                     RRRRRRR                                 ",
"                      RRRRRRR                     RRRRRRR                                 ",
"                      RRRRRR                      RRRRRR              RR                  ",
"                     RRRRRRR                      RRRRRR             RRR                  ",
"                     RRRRRR                      RRRRRRR            RRRR                  ",
"                    RRRRRRR                      RRRRRRR            RRRR                  ",
"                    RRRRRRR                      RRRRRR             RRRR                  ",
"                   RRRRRRR                      RRRRRRR            RRRRR                  ",
"                   RRRRRRR                      RRRRRR             RRRRR                  ",
"                  RRRRRRR                      RRRRRRR             RRRRR                  ",
"                  RRRRRR                      RRRRRRRR             RRRRR                  ",
"                 RRRRRRR                      RRRRRRR              RRRRR                  ",
"                 RRRRRR                      RRRRRRRR              RRRRR                  ",
"                 RRRRRR                     RRRRRRRR    RRRRRRRRRRRRRRRR                  ",
"                RRRRRR                      RRRRRRRR   RRRRRRRRRRRRRRRRRRRRRRRR           ",
"                RRRRRR                     RRRRRRRR     RRRRRRRRRRRRRRRRRRRRRRRRR         ",
"               RRRRRRR                     RRRRRRR       RRRRRRRRRRRRRRRRRRRRRRRRR        ",
"               RRRRRR                    RRRRRRRRR           RRRRRRRRRRRRRRRRRRRRRR       ",
"              RRRRRRR                   RRRRRRRRR                 RRRRRRRRRRRRRRRR        ",
"              RRRRRRR                  RRRRRRRRR                  RRRRR                   ",
"              RRRRRRR                 RRRRRRRRR                   RRRRR                   ",
"              RRRRRR                RRRRRRRRRR                    RRRRR                   ",
"          RRRRRRRRRR              RRRRRRRRRRR                     RRRRR                   ",
"          RRRRRRRRR             RRRRRRRRRRRR                      RRRRR                   ",
"          RRRRRRRRR            RRRRRRRRRRRR                       RRRRR                   ",
"          RRRRRRRRR          RRRRRRRRRRRR                         RRRR                    ",
"          RRRRRRRRRRRRRRRRRRRRRRRRRRRRRR                          RRRR                    ",
"          RRRRRRRRRRRRRRRRRRRRRRRRRRRR                            RRRR                    ",
"           RRRRRRRRRRRRRRRRRRRRRRRRRR                             RRR                     ",
"            RRRRRRRRRRRRRRRRRRRRRRR                                R                      ",
"             RRRRRRRRRRRRRRRRRRRR                                                         ",
"                RRRRRRRRRRRRRR                                                            ",
],["                                            RRRRRRRRR                                     ",
"                                         RRRRRRRRRRRRRRR                                  ",
"                                         RRRRRRRRRRRRRRRRRR                               ",
"                                          RRRRRRRRRRRRRRRRRRR                             ",
"                                          RRRRRRRRRRRRRRRRRRRRR                           ",
"                                            RRRRRRRRRRRRRRRRRRRR                          ",
"                                               RRRRRRRRRRRRRRRRRRR                        ",
"                                              RRRRRRR   RRRRRRRRRRR                       ",
"                                              RRRRRRR     RRRRRRRRRR                      ",
"                                             RRRRRRR       RRRRRRRRR                      ",
"                                             RRRRRRR         RRRRRRRR                     ",
"                                            RRRRRRR           RRRRRRRR                    ",
"                                            RRRRRRR            RRRRRRR                    ",
"                                           RRRRRRR             RRRRRRRR                   ",
"                                           RRRRRRR              RRRRRRR                   ",
"                                           RRRRRR                RRRRRRR                  ",
"                                          RRRRRRR                RRRRRRR                  ",
"                                         RRRRRRR                 RRRRRRR                  ",
"                                         RRRRRRR                  RRRRRRR                 ",
"                                        RRRRRRR                   RRRRRRR                 ",
"                                        RRRRRRR                   RRRRRRR                 ",
"                                       RRRRRRR                    RRRRRRR                 ",
"                                       RRRRRRR                    RRRRRRR                 ",
"                                       RRRRRR                     RRRRRRR                 ",
"                                      RRRRRRR                     RRRRRRR                 ",
"                                      RRRRRR                      RRRRRR                  ",
"                                     RRRRRRR                     RRRRRRR                  ",
"                                     RRRRRR                      RRRRRRR                  ",
"                                    RRRRRRR                      RRRRRR                   ",
"                                    RRRRRR                       RRRRRR                   ",
"                                   RRRRRRR                      RRRRRRR                   ",
"                                   RRRRRR                       RRRRRR                    ",
"                                  RRRRRRR                      RRRRRRR                    ",
"                                  RRRRRRR                     RRRRRRRR                    ",
"                                 RRRRRRR                      RRRRRRR                     ",
"                                 RRRRRR                      RRRRRRRR                     ",
"                                RRRRRRR                      RRRRRRR                      ",
"                                RRRRRR                      RRRRRRRR                      ",
"                               RRRRRRR                     RRRRRRRR                       ",
"                               RRRRRRR                    RRRRRRRR                        ",
"                               RRRRRR                     RRRRRRRR                        ",
"                              RRRRRRR                    RRRRRRRR                         ",
"                              RRRRRRR                   RRRRRRRR                          ",
"                             RRRRRRR                  RRRRRRRRR                           ",
"                             RRRRRRR                 RRRRRRRRR                            ",
"                           R RRRRRRR               RRRRRRRRRR                             ",
"                          RRRRRRRRR               RRRRRRRRRR                              ",
"                         RRRRRRRRRR             RRRRRRRRRRR                               ",
"                         RRRRRRRRR            RRRRRRRRRRRR                                ",
"                         RRRRRRRRR          RRRRRRRRRRRRR                                 ",
"                         RRRRRRRRRRRRRRRRRRRRRRRRRRRRRR                                   ",
"                          RRRRRRRRRRRRRRRRRRRRRRRRRRRR                                    ",
"                          RRRRRRRRRRRRRRRRRRRRRRRRRR                                      ",
"                           RRRRRRRRRRRRRRRRRRRRRRR                                        ",
"                             RRRRRRRRRRRRRRRRRRR                                          ",
"                                RRRRRRRRRRRRR                                             ",
],["                              RRRRRRRRRRRRRRRR                                            ",
"                              RRRRRRRRRRRRRRRRRRR                                         ",
"                               RRRRRRRRRRRRRRRRRRRR                                       ",
"                                RRRRRRRRRRRRRRRRRRRR                                      ",
"                                   RRRRRRRRRRRRRRRRRRR                                    ",
"                                   RRRRRRRRRRRRRRRRRRRR                                   ",
"                                   RRRRRRR   RRRRRRRRRRR                                  ",
"                                  RRRRRRR      RRRRRRRRRR                                 ",
"                                  RRRRRRR       RRRRRRRRR                                 ",
"                                 RRRRRRR          RRRRRRRR                                ",
"                                 RRRRRRR           RRRRRRRR                               ",
"                                RRRRRRR             RRRRRRR                               ",
"                                RRRRRRR             RRRRRRRR                              ",
"                                RRRRRR               RRRRRRR                              ",
"                               RRRRRRR                RRRRRRR                             ",
"                              RRRRRRR                 RRRRRRR                             ",
"                              RRRRRRR                 RRRRRRR                             ",
"                             RRRRRRR                  RRRRRRR                             ",
"                             RRRRRRR                   RRRRRR                             ",
"                            RRRRRRR                    RRRRRR                             ",
"                            RRRRRRR                    RRRRRR                             ",
"                            RRRRRR                     RRRRRR                             ",
"                           RRRRRRR                     RRRRRR                             ",
"                           RRRRRR                     RRRRRRR                             ",
"                          RRRRRRR                     RRRRRRR                             ",
"                          RRRRRR                      RRRRRR                              ",
"                         RRRRRRR                      RRRRRR                              ",
"                         RRRRRR                      RRRRRRR                              ",
"                        RRRRRRR                      RRRRRRR                              ",
"                        RRRRRR                       RRRRRR                               ",
"                       RRRRRRR                      RRRRRRR                               ",
"                       RRRRRRR                      RRRRRR                                ",
"                      RRRRRRR                      RRRRRRR                                ",
"                      RRRRRR                      RRRRRRRR                                ",
"                     RRRRRRR                      RRRRRRR                                 ",
"                     RRRRRR                      RRRRRRRR        RRRRR                    ",
"                    RRRRRRR                     RRRRRRRR    RRRRRRRRRRRRRRRR              ",
"                    RRRRRR                     RRRRRRRR     RRRRRRRRRRRRRRRRRR            ",
"                    RRRRRR                     RRRRRRRR     RRRRRRRRRRRRRRRRRR            ",
"                   RRRRRRR                    RRRRRRRR         RRRRRRRRRRRRRRRR           ",
"                   RRRRRRR                   RRRRRRRRR                  RRRRRR            ",
"                  RRRRRRR                   RRRRRRRRR                                     ",
"                  RRRRRRR                  RRRRRRRRR                                      ",
"                  RRRRRRR                RRRRRRRRRR                                       ",
"               RRRRRRRRR               RRRRRRRRRRR                                        ",
"              RRRRRRRRRR              RRRRRRRRRR                                          ",
"              RRRRRRRRR             RRRRRRRRRRR                                           ",
"              RRRRRRRRR           RRRRRRRRRRRR                                            ",
"              RRRRRRRRRR        RRRRRRRRRRRRR                                             ",
"              RRRRRRRRRRRRRRRRRRRRRRRRRRRRR                                               ",
"               RRRRRRRRRRRRRRRRRRRRRRRRRRR                                                ",
"               RRRRRRRRRRRRRRRRRRRRRRRRR                                                  ",
"                RRRRRRRRRRRRRRRRRRRRRR                                                    ",
"                   RRRRRRRRRRRRRRRRR                                                      ",
"                       RRRRRRRRRR                                                         ",
],["",
"",
"",
"",
"                                                      RRRRR                               ",
"                                                      RRRRR                               ",
"                                             RRRRRRR RRRRRR   RRRRR                       ",
"                                            RRRRRRRRRRRRRRRRRRRRRRRRRRRRRR                ",
"                                            RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR              ",
"                                           RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR             ",
"                                            RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR             ",
"                                                 RRRRRRRRRRRRRRRRRRRRRRRRRRRR             ",
"                                                 RRRRRRR               RRRRRR             ",
"                                                RRRRRRR                                   ",
"                                                RRRRRRR                                   ",
"                                               RRRRRRR                                    ",
"                                               RRRRRR                                     ",
"                                              RRRRRRR                                     ",
"                                              RRRRRR                                      ",
"                                             RRRRRRR                                      ",
"                                             RRRRRR                                       ",
"                                            RRRRRRR                                       ",
"                                            RRRRRR                                        ",
"                                           RRRRRR                                         ",
"                                          RRRRRRR                                         ",
"                                         RRRRRRRRRRR                                      ",
"                                        RRRRRRRRRRRRRRRRRRRRRRRRR                         ",
"                                        RRRRRRRRRRRRRRRRRRRRRRRRRR                        ",
"                                        RRRRRRRRRRRRRRRRRRRRRRRRRR                        ",
"                                       RRRRRRRRRRRRRRRRRRRRRRRRRRR                        ",
"                                       RRRRRRR  RRRRRRRRRRRRRRRRR                         ",
"                                      RRRRRRRR            RRR                             ",
"                                      RRRRRRR                                             ",
"                                     RRRRRRR                                              ",
"                                     RRRRRRR                                              ",
"                                    RRRRRRR                                               ",
"                                    RRRRRRR                                               ",
"                                   RRRRRRR                                                ",
"                                   RRRRRRR                                                ",
"                                  RRRRRRR                                                 ",
"                                  RRRRRRR                                                 ",
"                                 RRRRRRR                                                  ",
"                                 RRRRRRR                                                  ",
"                                RRRRRRR                                                   ",
"                                RRRRRRR                                                   ",
"                                RRRRRR                                                    ",
"                               RRRRRRR                                                    ",
"                                RRRRR                                                     ",
"                                RRRRR                                                     ",
"                                 RRRR                                                     ",
"                                  RR                                                      ",
]
];

var colorList = {
    b: color(0),
    y: color(255, 255, 0),
    o: color(255, 191, 0),
    w: color(255),
    r: color(143, 23, 23),
    R: color(255, 0, 0),
    B: color(0, 0, 255),
    d: color(0, 0, 225),
    D: color(55, 55, 255),
    a: color(205, 0, 0),
    A: color(175, 0, 0),
    c: color(205, 55, 55),
    W: color(150, 150, 255),
    h: color(240),
    g: color(13, 163, 15),
    H: color(215),
    e: color(0, 200),
    q: color(227, 227, 61),
    Q: color(207, 207, 41),
    E: color(237, 237, 71),
    u: color(107, 55, 0),
    U: color(87, 35, 0)
};

function drawCar(col1, col2, col3, braking, x, y, w, h) {
    var base = [];
    var colorList2 = {
        b: color(0),
        w: color(255),
        W: color(150, 150, 255),
        r: color(143, 23, 23),
        R: color(255, 0, 0),
        B: col1,
        d: col2,
        D: col3,
    };    
    if(braking) {
        base = [
        "   bbbbbbbbbbbbbbbb",
        "  bhhhDDDDDDDDDDhhhb",
        "  bhDDDDDDDDDDBBBBhb",
        " bDDDDDDDDDBBBBBBBBBb",
        " bDDDDDDbbbbbbBBBBBBb",
        " bDDDbbbWWWWWWbbbBBBb",
        "bDbbbWWWWWWWWWWWWbbbBb",
        "bbWWWWWWWWWWWWWWWWWWbb",
        "bWbWWWWWWWWWWWWWWWWbWb",
        "bWWbWWbbbbbbbbbbWWbWWb",
        "bWWbbbDDDDDDDBBBbbbWWb",
        "bWWbDDDDDDBBBBBBBBbWWb",
        "bbWbDDDDBBBBBBBBBBbWbb",
        "bWbDDDBBBBBBBBBBBBdbWb",
        "bWbDDBBBBBBBBBBBBBdbWb",
        "bWbDBBBBBBBBBBBBBBdbWb",
        "bWbDBBBBBBBBBBBBBddbWb",
        "bWbBBBBBBBBBBBBBBddbWb",
        "bbbBBBBBBBBBBBBBdddbbb",
        "bBbBBBBBBBBBBBBBdddbdb",
        "bBbBBBBBBBBBBBBddddbdb",
        "bBBbBBBBBBBBBBddddbddb",
        "bBBbBBBBBBBBddddddbddb",
        "bBBBbbBBBBddddddbbdddb",
        "bBBBBBbbbbbbbbbbdddddb",
        "bBBBBBdddddddddddddddb",
        "bdRRddddddddddddddRRdb",
        " bRRRddddddddddddRRRb",
        "  bbbbbbbbbbbbbbbbbb",
    ];
    }
    else {
        base = [
        "   bbbbbbbbbbbbbbbb",
        "  bhhhDDDDDDDDDDhhhb",
        "  bhDDDDDDDDDDBBBBhb",
        " bDDDDDDDDDBBBBBBBBBb",
        " bDDDDDDbbbbbbBBBBBBb",
        " bDDDbbbWWWWWWbbbBBBb",
        "bDbbbWWWWWWWWWWWWbbbBb",
        "bbWWWWWWWWWWWWWWWWWWbb",
        "bWbWWWWWWWWWWWWWWWWbWb",
        "bWWbWWbbbbbbbbbbWWbWWb",
        "bWWbbbDDDDDDDBBBbbbWWb",
        "bWWbDDDDDDBBBBBBBBbWWb",
        "bbWbDDDDBBBBBBBBBBbWbb",
        "bWbDDDBBBBBBBBBBBBdbWb",
        "bWbDDBBBBBBBBBBBBBdbWb",
        "bWbDBBBBBBBBBBBBBBdbWb",
        "bWbDBBBBBBBBBBBBBddbWb",
        "bWbBBBBBBBBBBBBBBddbWb",
        "bbbBBBBBBBBBBBBBdddbbb",
        "bBbBBBBBBBBBBBBBdddbdb",
        "bBbBBBBBBBBBBBBddddbdb",
        "bBBbBBBBBBBBBBddddbddb",
        "bBBbBBBBBBBBddddddbddb",
        "bBBBbbBBBBddddddbbdddb",
        "bBBBBBbbbbbbbbbbdddddb",
        "bBBBBBdddddddddddddddb",
        "bdrrddddddddddddddrrdb",
        " brrrddddddddddddrrrb",
        "  bbbbbbbbbbbbbbbbbb",
    ];
    }
    for(var i = 0; i < base.length; i++) {
        for(var j = 0; j < base[i].length; j++) {
            fill(colorList2[base[i][j]]);
            if(base[i][j] === " ") {
                noFill();
            }
            rect(j * w + x, i * h + y, w, h);
        }
    }
}

function drawGrade(num, x, y, w, h) {
    var base = [];
    var colorList3 = {
        R: color(255, 0, 0),
    };    
    for(var i = 0; i < letterImgs[num].length; i++) {
        for(var j = 0; j < letterImgs[num][i].length; j++) {
            fill(colorList3[letterImgs[num][i][j]]);
            if(letterImgs[num][i][j] === " ") {
                noFill();
            }
            rect(j * w + x, i * h + y, w, h);
        }
    }
}


var pixelList = {
    trophy: [
        "    bbbbbbbbbbbb",
        "   bEEEEEEEEEEEEb",
        "   bqqqqqqqqEqqqb",
        "   bqqqqqqqqEqqqbb",
        "  bqqqqqqqqqEqqqqqb",
        " bqbbbqqqqqqEqbbbqb",
        " bqb bqqqqqqEqb bqb",
        " bqb bqqqqqEqqb bqb",
        " bqbbbqqqqqEqqbbbqb",
        "  bQQqqqqqqEqqqQQb",
        "   bbQqqqqEqqqQbb",
        "     bQQqEqqQQb",
        "      bbQQQQbb",
        "       bqqEqb",
        "       bqqEqb",
        "      buuuuuub",
        "      bUUUUUUb",
        "      bbbbbbbb",
    ],
    reset: [
        "      eeee",
        "    eeeeeeee",
        "   eeeeeeeeee",
        "  eeee    eeee",
        " eeee       ee",
        " eee        eee",
        "eee          ee",
        "eee          eee",
        "eee          eee",
        "eee      e  eeee",
        " eee     e eeee",
        " eeee    eeeee",
        "  eeee   eeee",
        "   eee   eeeee",
        "    eee",
    ],
    resetWhite: [
        "      wwww",
        "    wwwwwwww",
        "   wwwwwwwwww",
        "  wwww    wwww",
        " wwww       ww",
        " www        www",
        "www          ww",
        "www          www",
        "www          www",
        "www      w  wwww",
        " www     w wwww",
        " wwww    wwwww",
        "  wwww   wwww",
        "   www   wwwww",
        "    www",
    ],
    nextWhite: [
        "      www",
        "       www",
        "        www",
        "wwwwwwwwwwww",
        "wwwwwwwwwwwww",
        "           www",
        "            www",
        "             www",
        "            www",
        "           www",
        "wwwwwwwwwwwww",
        "wwwwwwwwwwww",
        "        www",
        "       www",
        "      www",
    ],
    selectWhite: [
        " www   www",
        "wwwww wwwww",
        "wwwww wwwww",
        "wwwww wwwww",
        " www   www",
        "",
        " www   www",
        "wwwww wwwww",
        "wwwww wwwww",
        "wwwww wwwww",
        " www   www",
    ],
    select: [
        " bbb   bbb",
        "bbbbb bbbbb",
        "bbbbb bbbbb",
        "bbbbb bbbbb",
        " bbb   bbb",
        "",
        " bbb   bbb",
        "bbbbb bbbbb",
        "bbbbb bbbbb",
        "bbbbb bbbbb",
        " bbb   bbb",
    ],
    go1: [
        "           gggggggggggggggg",
        "          gHHHHHHHHHHHHHHHHg",
        "         gHggggggggggggggggHg",
        "        gHggggggggggggggggggHg",
        "       gHggggggggggggggggggggHg",
        "      gHggggggggggggggggggggggHg",
        "     gHggggggggggggggggggggggggHg",
        "    gHggggggggggggggggggggggggggHg",
        "   gHggggggggggggggggggggggggggggHg",
        "  gHggggggggggggggggggggggggggggggHg",
        " gHgggggggggggggggggggggggggggggggggHg",
        "gHggggHHHHgggHHHHHgggggggggggHHgggggHg",
        "gHgggHHHHHHgHHHHHHHgggggggggHHHgggggHg",
        "gHgggHHgggHgHHgggHHggggggggHHHHgggggHg",
        "gHgggHHgggggHHgggHHgggggggHHgHHgggggHg",
        "gHgggHHgggggHHgggHHgggggggHggHHgggggHg",
        "gHgggHHgggggHHgggHHggggggggggHHgggggHg",
        "gHgggHHgggggHHgggHHggggggggggHHgggggHg",
        "gHgggHHgggggHHgggHHggggggggggHHgggggHg",
        "gHgggHHgHHHgHHgggHHggggggggggHHgggggHg",
        "gHgggHHgHHHgHHgggHHggggggggggHHgggggHg",
        "gHgggHHggHHgHHgggHHggggggggggHHgggggHg",
        "gHgggHHggHHgHHgggHHggggggggggHHgggggHg",
        "gHgggHHggHHgHHgggHHggggggggggHHgggggHg",
        "gHgggHHggHHgHHgggHHggggggggggHHgggggHg",
        "gHgggHHHHHHgHHHHHHHggggggggHHHHHHgggHg",
        "gHggggHHHHgggHHHHHgggggggggHHHHHHgggHg",
        " gHggggggggggggggggggggggggggggggggHg",
        "  gHggggggggggggggggggggggggggggggHg",
        "   gHggggggggggggggggggggggggggggHg",
        "    gHggggggggggggggggggggggggggHg",
        "     gHggggggggggggggggggggggggHg",
        "      gHggggggggggggggggggggggHg",
        "       gHggggggggggggggggggggHg",
        "        gHggggggggggggggggggHg",
        "         gHggggggggggggggggHg",
        "          gHHHHHHHHHHHHHHHHg",
        "           gggggggggggggggg",
    ],
    go2: [
        "           gggggggggggggggg",
        "          gHHHHHHHHHHHHHHHHg",
        "         gHggggggggggggggggHg",
        "        gHggggggggggggggggggHg",
        "       gHggggggggggggggggggggHg",
        "      gHggggggggggggggggggggggHg",
        "     gHggggggggggggggggggggggggHg",
        "    gHggggggggggggggggggggggggggHg",
        "   gHggggggggggggggggggggggggggggHg",
        "  gHggggggggggggggggggggggggggggggHg",
        " gHggggggggggggggggggggggggggggggggHg",
        "gHggggHHHHgggHHHHHgggggggggHHHHHggggHg",
        "gHgggHHHHHHgHHHHHHHgggggggHHHHHHHgggHg",
        "gHgggHHgggHgHHgggHHgggggggHHgggHHgggHg",
        "gHgggHHgggggHHgggHHgggggggHggggHHgggHg",
        "gHgggHHgggggHHgggHHgggggggHgggHHHgggHg",
        "gHgggHHgggggHHgggHHgggggggggggHHggggHg",
        "gHgggHHgggggHHgggHHggggggggggHHHggggHg",
        "gHgggHHgggggHHgggHHggggggggggHHgggggHg",
        "gHgggHHgHHHgHHgggHHggggggggggHHgggggHg",
        "gHgggHHgHHHgHHgggHHgggggggggHHggggggHg",
        "gHgggHHggHHgHHgggHHgggggggggHHggggggHg",
        "gHgggHHggHHgHHgggHHggggggggHHHggggggHg",
        "gHgggHHggHHgHHgggHHggggggggHHgggggggHg",
        "gHgggHHggHHgHHgggHHgggggggHHHgggggggHg",
        "gHgggHHHHHHgHHHHHHHgggggggHHHHHHHgggHg",
        "gHggggHHHHgggHHHHHggggggggHHHHHHHgggHg",
        " gHggggggggggggggggggggggggggggggggHg",
        "  gHggggggggggggggggggggggggggggggHg",
        "   gHggggggggggggggggggggggggggggHg",
        "    gHggggggggggggggggggggggggggHg",
        "     gHggggggggggggggggggggggggHg",
        "      gHggggggggggggggggggggggHg",
        "       gHggggggggggggggggggggHg",
        "        gHggggggggggggggggggHg",
        "         gHggggggggggggggggHg",
        "          gHHHHHHHHHHHHHHHHg",
        "           gggggggggggggggg",
    ],
    go: [
        "           gggggggggggggggg",
        "          gHHHHHHHHHHHHHHHHg",
        "         gHggggggggggggggggHg",
        "        gHggggggggggggggggggHg",
        "       gHggggggggggggggggggggHg",
        "      gHggggggggggggggggggggggHg",
        "     gHggggggggggggggggggggggggHg",
        "    gHggggggggggggggggggggggggggHg",
        "   gHggggggggggggggggggggggggggggHg",
        "  gHggggggggggggggggggggggggggggggHg",
        " gHggggggggggggggggggggggggggggggggHg",
        "gHgggggggggggHHHHgggHHHHHgggggggggggHg",
        "gHggggggggggHHHHHHgHHHHHHHggggggggggHg",
        "gHggggggggggHHgggHgHHgggHHggggggggggHg",
        "gHggggggggggHHgggggHHgggHHggggggggggHg",
        "gHggggggggggHHgggggHHgggHHggggggggggHg",
        "gHggggggggggHHgggggHHgggHHggggggggggHg",
        "gHggggggggggHHgggggHHgggHHggggggggggHg",
        "gHggggggggggHHgggggHHgggHHggggggggggHg",
        "gHggggggggggHHgHHHgHHgggHHggggggggggHg",
        "gHggggggggggHHgHHHgHHgggHHggggggggggHg",
        "gHggggggggggHHggHHgHHgggHHggggggggggHg",
        "gHggggggggggHHggHHgHHgggHHggggggggggHg",
        "gHggggggggggHHggHHgHHgggHHggggggggggHg",
        "gHggggggggggHHggHHgHHgggHHggggggggggHg",
        "gHggggggggggHHHHHHgHHHHHHHggggggggggHg",
        "gHgggggggggggHHHHgggHHHHHgggggggggggHg",
        " gHggggggggggggggggggggggggggggggggHg",
        "  gHggggggggggggggggggggggggggggggHg",
        "   gHggggggggggggggggggggggggggggHg",
        "    gHggggggggggggggggggggggggggHg",
        "     gHggggggggggggggggggggggggHg",
        "      gHggggggggggggggggggggggHg",
        "       gHggggggggggggggggggggHg",
        "        gHggggggggggggggggggHg",
        "         gHggggggggggggggggHg",
        "          gHHHHHHHHHHHHHHHHg",
        "           gggggggggggggggg",
    ],
    z: [
        " wwwwwwww",
        "wbbbbbbbbw",
        "wbbbbbbbbw",
        " wwwwwbbbw",
        "    wbbbw",
        "   wbbbw",
        "  wbbbw",
        " wbbbw",
        "wbbbwwwww",
        "wbbbbbbbbw",
        "wbbbbbbbbw",
        " wwwwwwww",
    ],
    x: [
        " ww    ww",
        "wbbw  wbbw",
        "wbbbwwbbbw",
        " wbbbbbbw",
        "  wbbbbw",
        "   wbbw",
        "  wbbbbw",
        " wbbbbbbw",
        "wbbbwwbbbw",
        "wbbw  wbbw",
        " ww    ww",
    ],
    r: [
        " wwwwwww",
        "wbbbbbbbw",
        "wbbbbbbbbw",
        "wbbwwwbbbw",
        "wbbwwwbbbw",
        "wbbbbbbbw",
        "wbbbbbbw",
        "wbbwwbbbw",
        "wbbw wbbbw",
        "wbbw  wbbw",
        "wbbw  wbbw",
        " ww    ww",

    ],
    c: [
        "   wwwww",
        "  wbbbbbw",
        " wbbbbbbbw",
        "wbbbwwwwbw",
        "wbbw    w",
        "wbbw",
        "wbbw",
        "wbbw    w",
        "wbbbwwwwbw",
        " wbbbbbbbw",
        "  wbbbbbw",
        "   wwwww",
    ],
    stop: [
        "           rrrrrrrrrrrrrrrr",
        "          rHHHHHHHHHHHHHHHHr",
        "         rHrrrrrrrrrrrrrrrrHr",
        "        rHrrrrrrrrrrrrrrrrrrHr",
        "       rHrrrrrrrrrrrrrrrrrrrrHr",
        "      rHrrrrrrrrrrrrrrrrrrrrrrHr",
        "     rHrrrrrrrrrrrrrrrrrrrrrrrrHr",
        "    rHrrrrrrrrrrrrrrrrrrrrrrrrrrHr",
        "   rHrrrrrrrrrrrrrrrrrrrrrrrrrrrrHr",
        "  rHrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrHr",
        " rHrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrHr",
        "rHrrrHHHHHrrHHHHHHrrHHHHHrrHHHHrrrrrHr",
        "rHrrHHHHHHHrHHHHHHrHHHHHHHrHHHHHrrrrHr",
        "rHrrHHrrrHHrrrHHrrrHHrrrHHrHHrrHHrrrHr",
        "rHrrHHrrrrrrrrHHrrrHHrrrHHrHHrrrHHrrHr",
        "rHrrHHrrrrrrrrHHrrrHHrrrHHrHHrrrHHrrHr",
        "rHrrHHrrrrrrrrHHrrrHHrrrHHrHHrrrHHrrHr",
        "rHrrHHrrrrrrrrHHrrrHHrrrHHrHHrrHHrrrHr",
        "rHrrHHHHHHrrrrHHrrrHHrrrHHrHHHHHrrrrHr",
        "rHrrrHHHHHHrrrHHrrrHHrrrHHrHHHHrrrrrHr",
        "rHrrrrrrrHHrrrHHrrrHHrrrHHrHHrrrrrrrHr",
        "rHrrrrrrrHHrrrHHrrrHHrrrHHrHHrrrrrrrHr",
        "rHrrrrrrrHHrrrHHrrrHHrrrHHrHHrrrrrrrHr",
        "rHrrrrrrrHHrrrHHrrrHHrrrHHrHHrrrrrrrHr",
        "rHrrHHrrrHHrrrHHrrrHHrrrHHrHHrrrrrrrHr",
        "rHrrHHHHHHHrrrHHrrrHHHHHHHrHHrrrrrrrHr",
        "rHrrrHHHHHrrrrHHrrrrHHHHHrrHHrrrrrrrHr",
        " rHrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrHr",
        "  rHrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrHr",
        "   rHrrrrrrrrrrrrrrrrrrrrrrrrrrrrHr",
        "    rHrrrrrrrrrrrrrrrrrrrrrrrrrrHr",
        "     rHrrrrrrrrrrrrrrrrrrrrrrrrHr",
        "      rHrrrrrrrrrrrrrrrrrrrrrrHr",
        "       rHrrrrrrrrrrrrrrrrrrrrHr",
        "        rHrrrrrrrrrrrrrrrrrrHr",
        "         rHrrrrrrrrrrrrrrrrHr",
        "          rHHHHHHHHHHHHHHHHr",
        "           rrrrrrrrrrrrrrrr",
    ],
    duck0: [
        " bbbbb",
        "byyyyyb",
        "bybybyb",
        "byyyyyb",
        "byoooyb",
        "byyooyb",
        "byyyyyb",
        " bbbbb",
        "  b b",
        "  b b",
    ],
    duck1: [
        " bbbbb",
        "byyyyyb",
        "bybybyb",
        "byyyyyb",
        "byoooyb",
        "byyooyb",
        "byyyyyb",
        " bbbbb",
        "  b b",
        "  b b",
        "  b b",
    ],
    duck2: [
        " bbbbb",
        "bwwwwwb",
        "bwbwbwb",
        "bwwwwwb",
        "byoooyb",
        "byyooyb",
        "byyyyyb",
        " bbbbb",
        "  b b",
        "  b b",
        "  b b",
    ],
    coolDuck: [
        " bbbbb",
        "byyyyyb",
        "bbbbbbb",
        "bbbybbb",
        "byoooyb",
        "byyooyb",
        "byyyyyb",
        " bbbbb",
        "  b b",
        "  b b",
    ],
};

function drawPixelArt(art, x, y, w, h) {
    noStroke();
    for(var i = 0; i < art.length; i++) {
        for(var j = 0; j < art[i].length; j++) {
            fill(colorList[art[i][j]]);
            if(art[i][j] === " ") {
                noFill();
            }
            rect(j * w + x, i * h + y, w, h);
        }
    }
}

function quack(msg, x, y) {
    this.msg = msg;
    this.x = x;
    this.y = y;
    this.o = 500;
    this.die = false;
    this.xV = random(0.1, 0.8);
    this.yV = random(-1, -0.5);
}
quack.prototype.draw = function() {
    textAlign(CENTER, CENTER);
    textAlign(15);
    fill(0, this.o);
    text(this.msg, this.x, this.y);
    this.x += this.xV;
    this.y += this.yV;
    this.xV *= 0.995;
    this.yV *= 0.995;
    this.o -= 8;
    if(this.o < 0) {
        this.die = true;
    }
};
var quacks = [];

function calculateGrade(score, deaths) {
    if(score >= 92.5 && deaths === 0) {
        return 0;
    }
    else if(score >= 89.5 && deaths === 0) {
        return 1;
    }
    else if(score >= 86.5 && deaths === 0) {
        return 2;
    }
    else if(score >= 83.5) {
        return 3;
    }
    else if(score >= 79.5) {
        return 4;
    }
    else if(score >= 76.5) {
        return 5;
    }
    else if(score >= 73.5) {
        return 6;
    }
    else if(score >= 69.5) {
        return 7;
    }
    else if(score >= 66.5) {
        return 8;
    }
    else if(score >= 63.5) {
        return 9;
    }
    else if(score >= 59.5) {
        return 10;
    }
    else {
        return 11;
    }
}


// logo vars
var logoImgs = [];
var bck;
var presents = [];
var pMsg = "PRESENTS".split("");
var transImg, transImgX = 0.1;
var logoTimer = 1;

// user interaction
var page = "load";
var clicked = false;
var overButton = false;
var keys = [];

var score = 100;
var deaths = 0;
var successes = 0;
var timer = 0;
var timerStarted = false;

var levelOver = true;
var levelBckTrans = 0;

function rectCollide(x, y, w, h, x2, y2, w2, h2) {
    return x2 + w2 > x && x2 < x + w && y2 + h2 > y && y2 < y + h;
}

function duck(x, y, safe, begin, val) {
    this.x = x;
    this.y = y;
    this.uhOh = false;
    this.spd = 1.5;
    this.die = false;
    this.dieTimer = 90;
    this.safe = safe;
    this.begin = begin;
    this.goal = 605;
    this.jump = 0;
    this.jumpVel = 0;
    this.median = -1;
    this.val = val;
    this.behindDuck = false;
    this.quackTimer = random(0, 110);
    if(this.safe !== -1) {
        this.median = this.safe + 100 - 25;
    }
    this.shocked = false;
}

var carsDown = [];
var carsUp = [];
var stopping = true;
var stoppingTimer = 50;

var stoppingCooldown = 0;

var going = [false, false];

function calcStoppingDistance(startingVal) {
    var distance = 0;
    var speed = startingVal;
    while(speed > 0) {
        distance += speed;
        speed = speed * 0.985 - 0.1;
    }
    return distance;
}

var ducks = [];

var whichLevelOn = 0;

function level(lanes, spds, distances, duckAmt, duckVal) {
    this.lanes = lanes;
    this.spds = spds;
    this.rates = [];
    this.duckAmt = duckAmt;
    this.distances = distances;
    this.randomLaneAssignments = [];
    this.farthestInEachLane = [];
    this.median = -1;
    this.duckVal = duckVal;
    
}


var levels = [
    new level([-1, 1], [2.5, 2.5], [250, 250], 1, 4.75),
    new level([-1, 1], [5, 5], [200, 200], 5, 2.5),
    new level([-1, 1], [5, 5], [150, 150], 20, 3.05),
    new level([-1, -1, 1, 1], [5, 5, 5, 5], [225, 225, 225, 225], 1, 12),
    new level([-1, -1, 1, 1], [9, 7, 7, 9], [180, 180, 180, 180], 3, 20.15),
    new level([-1, 0, 1], [3, 0, 3], [300, 0, 300], 1, 0.1),
    new level([-1, 0, 1], [8, 0, 8], [180, 0, 180], 5, 5.2),
    new level([-1, 0, 1], [7, 0, 7], [210, 0, 210], 25, 4.8),
    new level([-1, -1, 0, 1, 1], [5, 5, 0, 5, 5], [200, 200, 0, 200, 200], 1, 15.2),
    new level([-1, -1, 0, 1, 1], [7, 7, 0, 7, 7], [200, 200, 0, 200, 200], 5, 8),
    new level([-1, -1, 0, 1, 1], [9.5, 9.5, 0, 9.5, 9.5], [7, 7, 0, 7, 7], 10, 9.05),
    new level([-1, -1, 0, 1, 1], [10.1, 10.1, 0, 10.1, 10.1], [0, 0, 0, 0, 0], 25, 12.05),
    // new level([-1, 1], [2.5, 2.5], [250, 250], 1, 5),///////
];

for(var i = 0; i < levels.length; i++) {
    bestGrades.push(11);
    bestTimes.push(999999);
}

var imgs = {
    
    "logoLoad": function() {

        for(var i = 0; i < 8; i++) {
            presents.push([i * 50 + 125, 525, 300, 615]);
        }
        background(0, 0, 0, 0);
        fill(0);
        textSize(380);
        textFont(createFont("Montserrat Bold"));
        textAlign(CENTER, CENTER);
        text("SP", 295, 295);
        fill(127.5);
        text("SP", 300, 300);
        fill(255);
        text("SP", 305, 305);
        for(var i = 1; i < 29; i++) {
            for(var j = 5; j < 23; j++) {
                logoImgs.push([get(i * 30, j * 30, 30, 30), i * 30, j * 30, 0, 285, false]);
            }
        }

        noStroke();
        background(21, 0, 158);
        for(var i = 0; i < height; i += 10) {
            fill(0, 3);
            rect(0, i, width, height - i);
        }
        for(var i = 0; i < 600; i++) {
            fill(255);
            ellipse(random(0, width), random(0, height), random(0.5, 2.5), random(0.5, 2.5));
        }

        bck = get(0, 0, 600, 600);

    },
    
    "bck": function() {
        var randomNoise = random(0, 100);
        noStroke();
        for(var i = 0; i < 50; i++) {
            for(var j = 0; j < 50; j++) {
                var num = map(noise(i / 30, j / 30, randomNoise), 0, 1, -30, 30);
                fill(num + 70, num + 150, num + 54);
                // println(noise(i / 1000, j / 1000));
                rect(i * 12, j * 12, 12, 12);
            }
        }
        filter(BLUR, 3);
        
        // background(255);
for(var i = -1; i < 61; i+= 1.25) {
    for(var j = 29; j >= 0; j-= 1.5) {
        fill(random(40, 90), random(120, 190), random(24, 74));
        var dir = random(-4, 4);
        var yOffset = random(-10, 10);
        var xOffset = random(-10, 10);
        rect(i * 10 + xOffset + dir * 3.5 + 1, j * 20 + yOffset + 1, 4, 4);
        rect(i * 10 + xOffset + dir * 2.25 + 0.5, j * 20 + yOffset + 5, 4.5, 4.5);
        rect(i * 10 + xOffset + dir * 1.5, j * 20 + yOffset + 10, 5, 5);
        rect(i * 10 + xOffset + dir * 1, j * 20 + yOffset + 15, 5, 5);
    }
}
        
        return get();
    },
    "strip": function() {
        image(imgs.bck, 0, 0, 600, 600);
        
        return get(250, 0, 100, 600);
    },
    
    "duck0": function() {
        drawPixelArt(pixelList.duck0, 100, 100 + 15, 15, 15);
        return get(100, 100, 25 * 4.19, 40 * 4.12);
    },
    "duck1": function() {
        drawPixelArt(pixelList.duck1, 100, 100, 15, 15);
        return get(100, 100, 25 * 4.19, 40 * 4.12);
    },
    "duck2": function() {
        drawPixelArt(pixelList.duck2, 100, 100, 15, 15);
        return get(100, 100, 25 * 4.19, 40 * 4.12);
    },
    "coolDuck": function() {
        drawPixelArt(pixelList.coolDuck, 100, 100, 15, 15);
        return get(100, 100, 25 * 4.19, 40 * 4.12);
    },
    "blueCar": function() {
        drawCar(color(0, 0, 255), color(0, 0, 225), color(55, 55, 255), false, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "blueCarB": function() {
        drawCar(color(0, 0, 255), color(0, 0, 225), color(55, 55, 255), true, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "redCar": function() {
        drawCar(color(195, 0, 0), color(175, 0, 0), color(205, 55, 55), false, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "redCarB": function() {
        drawCar(color(195, 0, 0), color(175, 0, 0), color(205, 55, 55), true, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "yellowCar": function() {
        drawCar(color(250, 250, 0), color(235, 235, 0), color(255, 255, 85), false, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "yellowCarB": function() {
        drawCar(color(250, 250, 0), color(235, 235, 0), color(255, 255, 85), true, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "greenCar": function() {
        drawCar(color(0, 250, 0), color(0, 225, 0), color(50, 255, 50), false, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "greenCarB": function() {
        drawCar(color(0, 250, 0), color(0, 225, 0), color(50, 255, 50), true, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "orangeCar": function() {
        drawCar(color(250, 117, 0), color(225, 100, 0), color(255, 140, 50), false, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "orangeCarB": function() {
        drawCar(color(250, 117, 0), color(225, 100, 0), color(255, 140, 50), true, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "turquoiseCar": function() {
        drawCar(color(28, 212, 232), color(3, 192, 212), color(38, 232, 252), false, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "turquoiseCarB": function() {
        drawCar(color(28, 212, 232), color(3, 192, 212), color(38, 232, 252), true, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "blackCar": function() {
        drawCar(color(20), color(0), color(35), false, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "blackCarB": function() {
        drawCar(color(20), color(0), color(35), true, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "grayCar": function() {
        drawCar(color(170), color(150), color(185), false, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "grayCarB": function() {
        drawCar(color(170), color(150), color(185), true, 100, 100, 10, 10);
        return get(100, 100, 220, 290);
    },
    "median": function() {
        strokeWeight(1);
        stroke(0);
        for(var i = 0; i < 8; i++) {
    for(var j = 0; j < 15; j+= 2) {
        fill(148 + random(-12, 12), 52 + random(-12, 12), 52 + random(-12, 12));
        rect(i * 25 + 100, j * 15 + 100, 25, 15);
        fill(148 + random(-12, 12), 52 + random(-12, 12), 52 + random(-12, 12));
        rect(i * 25 + 87.5, j * 15 + 115, 25, 15);
    }
        }
return get(100, 100, 100 * 1.5, 150 * 1.5);
    },
    "bricks": function() {
        strokeWeight(1);
        stroke(0);
        for(var i = 0; i < 30; i++) {
    for(var j = 0; j < 15; j+= 2) {
        fill(148 + random(-12, 12), 52 + random(-12, 12), 52 + random(-12, 12));
        rect(i * 25, j * 15 + 100, 25, 15);
        fill(148 + random(-12, 12), 52 + random(-12, 12), 52 + random(-12, 12));
        rect(i * 25 - 12.5, j * 15 + 115, 25, 15);
    }
        }
return get(0, 100, 600, 150 * 1.5);
    },
    "stopSign": function() {
        drawPixelArt(pixelList.stop, 100, 100, 5, 5);
        return get(100, 100, 190, 190);
    },
    "z": function() {
drawPixelArt(pixelList.z, 200, 200, 15, 15);
return get(200, 200, 150, 180);
    },
    "x": function() {
drawPixelArt(pixelList.x, 200, 200, 15, 15);
return get(200, 200, 150, 165);
    },
    "c": function() {
drawPixelArt(pixelList.c, 200, 200, 15, 15);
return get(200, 200, 150, 180);
    },
    "r": function() {
drawPixelArt(pixelList.r, 200, 200, 15, 15);
return get(200, 200, 150, 180);
    },
    "goSign": function() {
drawPixelArt(pixelList.go, 200, 200, 5, 5);
return get(200, 200, 190, 190);
    },
    "goSign1": function() {
drawPixelArt(pixelList.go1, 200, 200, 5, 5);
return get(200, 200, 190, 190);
    },
    "goSign2": function() {
drawPixelArt(pixelList.go2, 200, 200, 5, 5);
return get(200, 200, 190, 190);
    },
    "reset": function() {
        drawPixelArt(pixelList.reset, 150, 150, 15, 15);

return get(150, 150, 240, 240);
    },
    "resetWhite": function() {
        drawPixelArt(pixelList.resetWhite, 150, 150, 15, 15);

return get(150, 150, 240, 240);
    },
    "nextWhite": function() {
        drawPixelArt(pixelList.nextWhite, 150, 150, 15, 15);

return get(150, 150, 240, 225);
    },
    "select": function() {
        drawPixelArt(pixelList.select, 150, 150, 15, 15);

return get(150, 150, 165, 165);
    },
    "selectWhite": function() {
        drawPixelArt(pixelList.selectWhite, 150, 150, 15, 15);

return get(150, 150, 165, 165);
    },
    "trophy": function() {
        drawPixelArt(pixelList.trophy, 150, 150, 15, 15);

return get(165, 150, 270, 270);
    },
    "roadTexturing": function() {
        for(var k = 0; k < 5; k++) {
            for(var i = 0; i < 20; i++) {
    for(var j = 0; j < 120; j++) {
        fill(random(101, 108));
        rect(i * 5, j * 5, 5, 5);
    }
}
roadTextures.push(get(0, 0, 100, 600));
        }
        
    },
    "mainMenu": function() {
        textAlign(LEFT, LEFT);
                background(255, 255, 56);
                textSize(150);
                textFont(createFont("Custom Bold"));
                fill(0);
                textClose("quack.", 112, 200);
                fill(0, 50);
                strokeWeight(20);
                stroke(255, 255, 0, 50);
                triangle(200, 300, 450, 400, 200, 500);
                fill(0, 5);
                textSize(15);
                text("the game isn't as minimalist as this menu i was just lazy", 5, 590);
                noStroke();
        return get(0, 0, 600, 600);
    },
    "winScreen": function() {
        textAlign(LEFT, LEFT);
background(255, 255, 56);
textSize(200);
textFont(createFont("Custom Bold"));
fill(0);
textClose("victory", 30, 300);
return get(0, 0, 600, 600);
    },
    "setup": function() {
        levels[whichLevelOn].setup();
    },
    "loadGrades": function() {
        for(var i = 0; i < letterImgs.length; i++) {
            background(0, 0);
            drawGrade(i, 0, 50, 6, 6);
            letterGrades.push(get(0, 0, 540, 480));
        }
        // noStroke();
        // fill(0);
        // textAlign(CENTER, CENTER);
        // textFont(createFont("Caveat Bold"));
        // textSize(350);
        // for(var k = 0; k < gradesNeeded.length; k++) {
        //     background(0, 0);
        //     noStroke();
        // fill(0);
        // textAlign(CENTER, CENTER);
        // // textFont(createFont("Caveat Bold"));
        // textSize(350);
        //     pushMatrix();
        //     translate(300, 130);
        //     rotate(7);
        //     text(gradesNeeded[k], 0, 0);
        //     popMatrix();
            
        //     for(var i = 75; i < 525; i += 5) {
        //         for(var j = 0; j < 400; j+= 5) {
        //             var q = get(i + 2.5, j + 2.5);
        //             if(q <= -10000000) {
        //                 fill(255, 0, 0);
        //                 rect(i, j + 310, 5, 5);
        //             }
        //         }
        //     }
            
        //     letterGrades.push(get(150, 300, 350, 300));
        // }
            textFont(createFont("Montserrat Bold"));
    },
   
    // template
    /*
    "": function() {
        
    },
    */
};

function car(x, y, dir, spd, lane) {
    this.x = x;
    this.y = y;
    this.dir = dir; // 1 = up, -1 = down
    this.num = frameCount + Math.random();
    this.maxSpd = spd;
    this.spd = spd;
    this.braking = false;
    this.brakeTimer = 0;
    this.behindCar = false;
    this.behindNum = -1;
    this.die = false;
    this.stopDist = -1;
    this.ranStoppingDist = random(15, 35);
    this.lane = lane;
    this.col = floor(random(0, 8));
    this.normImg = [imgs.blueCar, imgs.yellowCar, imgs.redCar, imgs.orangeCar, imgs.greenCar, imgs.turquoiseCar, imgs.blackCar, imgs.grayCar][this.col];
    this.brakeImg = [imgs.blueCarB, imgs.yellowCarB, imgs.redCarB, imgs.orangeCarB, imgs.greenCarB, imgs.turquoiseCarB, imgs.blackCarB, imgs.grayCarB][this.col];
}

var hasMedian = false;

level.prototype.setup = function() {
    ducks = [];
    carsUp = [];
    carsDown = [];
    quacks = [];
    
    gradeSize = 5000;
    transTimer = 0;
    score = 100;
    levelBckTrans = 0;
    ducks = [];
    timerStarted = false;
    carsUp = [];
    carsDown = [];
    deaths = 0;
    successes = 0;
    timer = 0;
    going = [false, false];
    
    stoppingTimer = 100;
    
    for(var i = 0; i < this.spds.length; i++) {
        this.spds[i] *= random(0.98, 1.02);
    }
    
    for(var i = 0; i < this.distances.length; i++) {
        this.rates.push(floor((this.distances[i] + 250)/this.spds[i]));
    }

    for(var i = 0; i < this.lanes.length; i++) {
        if(this.lanes[i] === 0) {
            this.median = ((300 - this.lanes.length * 100) / 2 + i * 100 + 150);
            hasMedian = true;
        }
    }
    for(var i = 0; i < this.distances.length; i++) {
        this.randomLaneAssignments.push(floor(random(0, this.rates[i])));
        this.farthestInEachLane.push(400 * this.lanes[i] + 300);
    }
    
    for(var i = 0; i < this.duckAmt; i++) {
        ducks.push(new duck(i * -30 + 300 - this.lanes.length * 50 - 30, 270, this.median, 300 - this.lanes.length * 50, this.duckVal));
    }
    for(var i = 0; i < this.lanes.length; i++) {
        if(this.lanes[i] === 1) {
            carsUp.push(new car((300 - this.lanes.length * 100) / 2 + i * 100 + 150 + 6 + random(4, 8), random(600, 700), 1, this.spds[i], i));
        }
        if(this.lanes[i] === -1) {
            carsDown.push(new car((300 - this.lanes.length * 100) / 2 + i * 100 + 150 + 6 + random(4, 8), random(-175, -75), -1, this.spds[i], i));
            }
    }
    
};
level.prototype.draw = function() {
    noStroke();
    // println(carsUp.length + " " + carsDown.length);
    if(frameCount % 9 === 0) {
        this.farthestInEachLane = [];
        for(var i = 0; i < this.lanes.length; i++) {
            this.farthestInEachLane.push(400 * this.lanes[i] + 300);
        }
        for(var i = 0; i < carsUp.length; i++) {
            if(carsUp[i].y > this.farthestInEachLane[carsUp[i].lane]) {
                this.farthestInEachLane[carsUp[i].lane] = carsUp[i].y;
            }
        }
        for(var i = 0; i < carsDown.length; i++) {
            if(carsDown[i].y < this.farthestInEachLane[carsDown[i].lane]) {
                this.farthestInEachLane[carsDown[i].lane] = carsDown[i].y;
            }
        }
    }
    for(var i = 0; i < this.lanes.length; i++) {
        if(random(0, 1000) < 1.8) {
            this.randomLaneAssignments[i] = floor(random(0, this.rates[i]));
        }
        if(this.rates[i] !== 0) {
            if(frameCount % this.rates[i] === this.randomLaneAssignments[i]) {
                if(this.lanes[i] === 1 && carsUp.length < 20) {
                    carsUp.push(new car((300 - this.lanes.length * 100) / 2 + i * 100 + 150 + 6 + random(4, 8), this.distances[i] + this.farthestInEachLane[i] + 150 + 100 + random(-this.spds[i] * 6, this.spds[i] * 6) + calcStoppingDistance(this.spds[i]) / 2, 1, this.spds[i], i));
                }
                if(this.lanes[i] === -1 && carsDown.length < 20) {
                    carsDown.push(new car((300 - this.lanes.length * 100) / 2 + i * 100 + 150 + 6 + random(4, 8), -this.distances[i] + this.farthestInEachLane[i] - 150 - 100 + random(-this.spds[i] * 6, this.spds[i] * 6) - calcStoppingDistance(this.spds[i]) / 2, -1, this.spds[i], i));
                }
            }
        }
    }
    image(imgs.bricks, 300 - this.lanes.length * 50 - 442, 225, 442, 150);
    image(imgs.bricks, 299 + this.lanes.length * 50, 225, 442, 150);
    // fill(155);
    // rect(300 - this.lanes.length * 50, 0, this.lanes.length * 100, 600);
    for(var i = 1; i < this.lanes.length; i++) {
        if(this.lanes[i] === 0) {
            image(imgs.strip, (300 - this.lanes.length * 100) / 2 + i * 100 + 150, 0, 100, 600);        }
    }
    for(var i = 0; i < this.lanes.length; i++) {
        if(this.lanes[i] === 0) {
            image(imgs.median, (300 - this.lanes.length * 100) / 2 + i * 100 + 150, 225, 100, 150);
        }
        else {
            image(roadTextures[i], (300 - this.lanes.length * 100) / 2 + i * 100 + 150, 0, 100, 600);
            fill(255);
            rect((300 - this.lanes.length * 100) / 2 + i * 100 + 150 + 10, 225, 34, 150);
            rect((300 - this.lanes.length * 100) / 2 + i * 100 + 150 + 56, 225, 34, 150);
        }
    }
    for(var i = 1; i < this.lanes.length; i++) {
        if(this.lanes[i] !== 0 && this.lanes[i-1] !== 0) {
            if(this.lanes[i] !== this.lanes[i - 1]) {
                fill(255, 255, 0);
                for(var j = 0; j < 9; j++) {
                    rect((300 - this.lanes.length * 100) / 2 + i * 100 - 6+ 150, j * 70, 12, 40);
                
                }
            }
            else {
                fill(255);
                for(var j = 0; j < 9; j++) {
                    rect((300 - this.lanes.length * 100) / 2 + i * 100 - 4+ 150, j * 70, 8, 40);
                
                }
            }
        }
        if(this.lanes[i] === 0) {
            fill(255, 255, 0);
            rect((300 - this.lanes.length * 100) / 2 + i * 100 - 6 + 150 - 2, 0, 4, 600);
        }
        if(this.lanes[i - 1] === 0) {
            fill(255, 255, 0);
            rect((300 - this.lanes.length * 100) / 2 + i * 100 - 6 + 150 + 10, 0, 4, 600);
        }
    }
    fill(255, 255, 0);
    rect(300 - this.lanes.length * 50 + 4, 0, 4, 600);
    rect(300 - this.lanes.length * 50 + this.lanes.length * 100 - 8, 0, 4, 600);
};



// outlined text function
var outlineText = function(t, x, y, f, s, w) {
    fill(s);
    for(var i = 0; i < 30; i++) {
        text(t, x + sin(i * 16) * w / 16, y + cos(i * 16) * w / 16);
    }
    fill(f);
    text(t, x, y);
};

// rect colision fnuction
function rectCollide(x, y, w, h, x2, y2, w2, h2) {
    return x2 + w2 > x && x2 < x + w && y2 + h2 > y && y2 < y + h;
}
function Particle(x, y, col, size, xVel, yVel, trans, transVel, sizeVel) {
    this.x = x - size / 2;
    this.y = y;
    this.xVel = xVel;
    this.yVel = yVel;
    this.col = col;
    this.size = size;
    this.sizeVel = sizeVel;
    // this.shape = shape;
    this.trans = trans;
    this.transVel = transVel;
    this.die = false;
}
Particle.prototype.draw = function() {
    
    // do stuff idk im tired
    noStroke();
    fill(this.col, this.trans);
    // if(this.shape === 0) {
    //     rect(this.x, this.y, this.size, this.size);
    // }
    // else {
        rect(this.x, this.y, this.size, this.size);
    // }
    this.x += this.xVel;
    this.y += this.yVel;
    this.trans += this.transVel;
    this.xVel *= 0.98;
    this.yVel *= 0.98;
    this.sizeVel *= 0.99;
    this.size += this.sizeVel;
    if(this.size < 0 || this.trans < 0) {
        this.die = true;
    }
};

// nice arrays
var particles = [];


// all of the graphics

// what # of the loading thing it is on
var curLoad = 0;

// is the loading done
var loaded = false;


var load = function() {

    background(0, 0);


    var obj = Object.keys(imgs);

    imgs[obj[curLoad]] = imgs[obj[curLoad]]();
    curLoad++;

    if(curLoad < obj.length) {
        loaded = false;
    }

    // finish loading
    // else {
    //     loaded = true;
    //     page = "maine";
    // }

};

car.prototype.draw = function() {
    this.stopDist = calcStoppingDistance(this.spd);
    if(this.dir === 1) {
        if(this.braking && this.brakeTimer > 2) {
            image(this.brakeImg, this.x, this.y, 75, 100);
        }
        else {
            image(this.normImg, this.x, this.y, 75, 100);
        }
    }
    else {
        pushMatrix();
        translate(this.x, this.y);
        scale(1, -1);
        if(this.braking && this.brakeTimer > 2) {
            image(this.brakeImg, 0, -100, 75, 100);
        }
        else {
            image(this.normImg, 0, -100, 75, 100);
        }
        popMatrix();
    }
    this.y -= this.spd * this.dir;
    
    if(this.braking) {
        this.brakeTimer ++;
        this.spd *= 0.985;
        this.spd -= 0.1;
        if(frameCount % 26 === 0) {
            // println(this.dir * 20 + random(-5, 5) + 37.5 + " " + -random(-1.45, -0.85) * this.dir);
            particles.push(new Particle(this.x + random(20, 55), this.y + this.dir * 20 + random(-5, 5) + 37.5, random(0, 80), random(15, 20), random(-0.3, 0.3), -random(-1.45, -0.85) * this.dir * 1.5, random(100, 250), random(-3, -2), random(-0.1, 0.1)));
        }
    }
    if(this.spd < 0) {
        this.spd = 0;
    }
    if(!this.braking) {
        this.brakeTimer = 0;
        this.spd += 0.1;
        this.spd *= 1.015228426395939;
        if(frameCount % 14 === 0) {
            particles.push(new Particle(this.x + random(20, 55), this.y + random(30, 45), random(0, 80), random(15, 20), random(-0.3, 0.3), -random(-1.25, -0.45) * this.dir, random(100, 250), random(-3, -2), random(-0.1, 0.1)));
        }

    }
    if(this.spd > this.maxSpd) {
        this.spd = this.maxSpd;
    }
    if(stopping) {
        if(this.dir === 1) {
            if(this.y < 381 + this.stopDist) {
                this.braking = false;
                this.behindCar = false;
            }
            else if(this.y < 400 + this.spd + this.stopDist) {
                this.braking = true;
                this.behindCar = false;
            }
        }
        if(this.dir === -1) {
            if(this.y > 200 - 100 -this.stopDist - this.spd) {
                this.braking = true;
                this.behindCar = false;
            }
            if(this.y > 219 - 100 - this.stopDist) {
                this.braking = false;
                this.behindCar = false;
            }
        }
    }
    
    if(!this.braking) {
        if(this.dir === 1) {
            for(var i = carsUp.length - 1; i >= 0; i--) {
                if(carsUp[i].num !== this.num && this.y < carsUp[i].y + 125 + this.stopDist && carsUp[i].num !== this.num && this.y > carsUp[i].y + this.ranStoppingDist + this.stopDist && carsUp[i].lane === this.lane) {
                    this.braking = true;
                    this.behindCar = true;
                    this.behindNum = carsUp[i].num;
                }
            }
        }
        if(this.dir === -1) {
            for(var i = carsDown.length  - 1; i >= 0; i--) {
                if(carsDown[i].num !== this.num && this.y > carsDown[i].y - 125 - this.stopDist && this.y < carsDown[i].y - this.ranStoppingDist - this.stopDist && carsDown[i].lane === this.lane) {
                    this.braking = true;
                    this.behindCar = true;
                    this.behindNum = carsDown[i].num;
                }
            }
        }
    }
    if(!this.behindCar && !stopping) {
        this.braking = false;
    }
    
    if(this.behindCar) {
        if(this.dir === 1) {
            this.braking = false;
            for(var i = carsUp.length - 1; i >= 0; i--) {
                if(carsUp[i].num === this.behindNum && this.y < carsUp[i].y + 125 + this.stopDist && carsUp[i].num !== this.num && this.y > carsUp[i].y + this.ranStoppingDist + this.stopDist && carsUp[i].lane === this.lane) {
                    this.braking = true;
                }
            }
        }
        if(this.dir === -1) {
            this.braking = false;
            for(var i = carsDown.length - 1; i >= 0; i--) {
                if(carsDown[i].num === this.behindNum && this.y > carsDown[i].y - 125 - this.stopDist && this.y < carsDown[i].y - this.ranStoppingDist - this.stopDist && carsDown[i].lane === this.lane) {
                    this.braking = true;
                }
            }
        }
    }
    
    if(this.dir === 1) {
        // if(frameCount % 10 === 0) {
        //     for(var i = 0; i < carsUp.length; i++) {
        //         if(rectCollide(this.x, this.y, 100, 75, carsUp[i].x, carsUp[i].y, 100, 75) && this.num !== carsUp[i].num && !carsUp[i].die) {
        //             this.die = true;
        //             println("G");
        //         }
        //     }
        // }
        if(this.y < -100) {
            this.die = true;
        }
    }
    else {
        if(this.y > 700) {
            this.die = true;
        }
    }
    
    
};


// main function
function Button(config) {
    this.x = config.x;
    this.y = config.y;

    this.w = config.w;
    this.h = config.h || config.w;

    this.isRect = config.isRect;

    this.show = config.show;
    this.hover = config.hover;

    this.clicky = config.clicky;
}

Button.prototype.draw = function() {
    if (this.isRect) {
        // mouse collisions
        if (cursorCollide(this.x, this.y, this.w, this.h)) {

            overButton = true;

            this.hover();
            if (clicked) {
                this.clicky();
            }

        }
        else {
            // draw button
            this.show();
        }
    }
    else {
        // mouse collisions
        if (dist(this.x, this.y, mouseX, mouseY) < this.w / 2) {

            overButton = true;

            this.hover();
            if (clicked) {
                this.clicky();
            }

        }
        else {
            // draw button
            this.show();
        }
    }

};


duck.prototype.draw = function() {
    if(!this.uhOh) {
        this.quackTimer --;
        this.jump += this.jumpVel;
        this.jumpVel += 0.14;
        if(this.jump > 0) {
            this.jump = 0;
            this.jumpVel = 0;
                if(Math.random() < 0.018 && this.quackTimer < 0) {
                    if(random(0, 1000) < 1) {
                        quacks.push(new quack("moo", this.x, this.y - 5));
                    }
                    else if (this.shocked) {
                        quacks.push(new quack("QUACK", this.x, this.y - 5));
                    }
                    else {
                        quacks.push(new quack("quack", this.x, this.y - 5));
                    }
                this.quackTimer = random(90, 110);
            }
        }
        else if(Math.random() < 0.0065 && this.quackTimer < 0) {
            if(random(0, 1000) < 1) {
                quacks.push(new quack("moo", this.x, this.y - 5));
            }
            else if (this.shocked) {
                quacks.push(new quack("QUACK", this.x, this.y - 5));
            }
            else {
                quacks.push(new quack("quack", this.x, this.y - 5));
            }
            this.quackTimer = random(90, 110);
        }
        fill(0, 30);
        ellipse(this.x + 12.5, this.y + 40 + this.jump / 5, -this.jump, -this.jump * 0.45);
        imageMode(CORNER);
        if(this.shocked) {
            image(imgs.duck2, this.x, this.y + this.jump, 25, 40);
        }
        else if(this.jump < 0) {
            image(imgs.duck0, this.x, this.y + this.jump, 25, 40);
        }
        else if(frameCount % 60 > 30) {
            image(imgs.duck0, this.x, this.y + this.jump, 25, 40);
        }
        else {
            image(imgs.duck1, this.x, this.y + this.jump, 25, 40);
        }
    this.behindDuck = false;
    this.shocked = false;
    for(var i = 0; i < ducks.length; i++) {
        if(rectCollide(this.x, this.y, 30, 40, ducks[i].x, ducks[i].y, 25, 40) && ducks[i].x !== this.x) {
            this.behindDuck = true;
            if(ducks[i].uhOh) {
                this.shocked = true;
            }
        }
    }
    
    if(!this.behindDuck && this.x < this.begin - 30 - this.spd) {
        this.x += this.spd;
    }
    if(this.safe === -1) {
    if(going[0] && this.x < this.goal && !this.behindDuck && this.x > this.begin - 30 - this.spd * 2) {
            if(this.jump === 0) {
                this.jumpVel = -2;
            }
            this.x += this.spd;
        }
        else if(this.x > this.begin - 30 && this.x < this.goal && !this.behindDuck) {
            if(this.jump === 0) {
                this.jumpVel = -2;
            }
            this.x += this.spd;
        }
    }
    
    if(this.safe !== -1) {
        // if(going[0] && this.x < this.median && !this.behindDuck && this.x > this.begin - 30 - this.spd * 2) {
        //     this.x += this.spd;
        //     println("B");
        // }
        // else if(this.x > this.begin - 30 && this.x < this.median && !this.behindDuck) {
        //     this.x += this.spd;
        //     println("C");
        // }
        // zone until median
        if(going[0] && this.x < this.median - this.spd - 3 - 100 && !this.behindDuck && this.x > this.begin - 30 - this.spd * 2) {
            this.x += this.spd;
            if(this.jump === 0) {
                this.jumpVel = -2;
            }
        }
        
        // if already in road
        else if(this.x > this.begin - 30 && this.x < this.median - this.spd - 100 && !this.behindDuck) {
            this.x += this.spd;
            if(this.jump === 0) {
                this.jumpVel = -2;
            }
        }
    
        // inside the median
        if(this.x > this.median - 103 && this.x < this.median - 6 && !this.behindDuck) {
            this.x += this.spd;
            if(this.jump === 0) {
                this.jumpVel = -2;
            }
        }
        if(this.x > this.median - 6 && going[1] && !this.behindDuck) {
            this.x += this.spd;
            if(this.jump === 0) {
                this.jumpVel = -2;
            }
        }
        else if(this.x > this.median - 2 && this.x < this.goal && !this.behindDuck) {
            this.x += this.spd;
            if(this.jump === 0) {
                this.jumpVel = -2;
            }
        }
    }
    
    /*if(!this.behindDuck && going[0]) {
        if(this.x < this.begin - 35) {
            this.x += this.spd;
        }
        if(this.x < this.median && this.safe !== -1) {
            this.x += this.spd;
        }
    }
    else if(this.x < this.begin - 35 && !this.behindDuck) {
        this.x += this.spd;
    }
    else if(this.safe !== -1) {
        if(this.x > this.begin - 35 && this.x < this.median - 5 && !this.behindDuck) {
            this.x += this.spd;
        }
        if(this.x > this.median - 10 && !this.behindDuck && this.x < this.goal) {
            this.x += this.spd;
        }
    }*/
    if(abs(this.x - this.goal) < 5) {
        this.die = true;
        score += this.val;
        successes ++;
    }

        for(var i = 0; i < carsUp.length; i++) {
            if(rectCollide(this.x, this.y, 25, 40, carsUp[i].x, carsUp[i].y, 75, 100)) {
                this.uhOh = true;
                score -= 42.5;
                deaths ++;
            }
        }
        for(var i = 0; i < carsDown.length; i++) {
            if(rectCollide(this.x, this.y, 25, 40, carsDown[i].x, carsDown[i].y, 75, 100)) {
                this.uhOh = true;
                score -= 42.5;
                deaths ++;
            }
    }
    }
};
duck.prototype.drawBox = function() {
    if(this.uhOh) {
        fill(0, this.dieTimer * (350/90));
        rect(this.x - 10, this.y - 10, 45, 60);
        this.dieTimer --;
        if(this.dieTimer <= 0) {
            this.die = true;
        }
    }
};

var resetRot = 359;
var nextMove = 0;

// all of the buttons
var buttons = {
    restart: new Button({
        x: 500,
        y: 0,
        w: 100,
        h: 100,
        isRect: true,
        
        show: function() {
            pushMatrix();
            imageMode(CENTER);
            translate(550, 50);
            rotate(resetRot);
            image(imgs.reset, 0, 0, 90, 90);
            imageMode(CORNER);
            popMatrix();
            resetRot += (359.9 - resetRot) / 20;
            resetRot = resetRot % 360;
            image(imgs.r, 572, 70, 15 * 1.5, 18 * 1.5);
        },
        
        hover: function() {
            pushMatrix();
            imageMode(CENTER);
            translate(550, 50);
            rotate(resetRot);
            image(imgs.reset, 0, 0, 90, 90);
            imageMode(CORNER);
            popMatrix();
            resetRot += (368 - resetRot) / 25;
            resetRot = resetRot % 360;
            image(imgs.r, 572, 70, 15 * 1.5, 18 * 1.5);
            
        },
        clicky: function() {
            transFunc = function() {
                levels[whichLevelOn].setup();
                resetRot = 359;
            };
            quackTrans = true;
            transitionDone = false;
        },
    }),
    goToSelect: new Button({
        x: 500,
        y: 100,
        w: 100,
        h: 100,
        isRect: true,
        
        show: function() {
            imageMode(CENTER);
            image(imgs.select, 550, 150, 86, 86);
            imageMode(CORNER);
        },
        
        hover: function() {
            imageMode(CENTER);
            image(imgs.select, 550, 150, 96, 96);
            imageMode(CORNER);
            
        },
        clicky: function() {
            transFunc = function() {
                page = "select";
            };
            quackTrans = true;
            transitionDone = false;
        },
    }),
    
    restartLevel: new Button({
        x: 225,
        y: 425,
        w: 150,
        h: 150,
        isRect: true,
        
        show: function() {
            pushMatrix();
            imageMode(CENTER);
            translate(300, 500 + max(-transTimer * 4.5 + 700, 85) - 85);
            rotate(resetRot);
            image(imgs.resetWhite, 0, 0, 150, 150);
            imageMode(CORNER);
            popMatrix();
            resetRot += (359.9 - resetRot) / 20;
            resetRot = resetRot % 360;
        },
        
        hover: function() {
            pushMatrix();
            imageMode(CENTER);
            translate(300, 500 + max(-transTimer * 4.5 + 700, 85) - 85);
            rotate(resetRot);
            image(imgs.resetWhite, 0, 0, 157, 157);
            imageMode(CORNER);
            popMatrix();
            resetRot += (368 - resetRot) / 25;
            resetRot = resetRot % 360;

        },
        clicky: function() {
            transFunc = function() {
                levels[whichLevelOn].setup();
                resetRot = 359;
                page = "game";
            };
            quackTrans = true;
            transitionDone = false;
        },
    }),
    retry: new Button({
        x: 0,
        y: 480,
        w: 140,
        h: 120,
        isRect: true,
        
        show: function() {
            pushMatrix();
            imageMode(CENTER);
            translate(70, 545 + max(-5, -transTimer * 5.5 + 700));
            rotate(resetRot);
            image(imgs.resetWhite, 0, 0, 100, 100);
            imageMode(CORNER);
            popMatrix();
            resetRot += (359.9 - resetRot) / 20;
            resetRot = resetRot % 360;
        },
        
        hover: function() {
            pushMatrix();
            imageMode(CENTER);
            translate(70, 545 + max(-5, -transTimer * 5.5 + 700));
            rotate(resetRot);
            image(imgs.resetWhite, 0, 0, 105, 105);
            imageMode(CORNER);
            popMatrix();
            resetRot += (368 - resetRot) / 25;
            resetRot = resetRot % 360;

        },
        clicky: function() {
            transFunc = function() {
                levels[whichLevelOn].setup();
                resetRot = 359;
                page = "game";
            };
            quackTrans = true;
            transitionDone = false;
        },
    }),
    next: new Button({
        x: 480,
        y: 480,
        w: 140,
        h: 120,
        isRect: true,
        
        show: function() {
            imageMode(CENTER);
            image(imgs.nextWhite, 530 + nextMove, 545 + max(-5, -transTimer * 5.5 + 700), 100, 100);
            imageMode(CORNER);
            nextMove += (0 - nextMove) / 9;
        },
        
        hover: function() {
            imageMode(CENTER);
            image(imgs.nextWhite, 530 + nextMove, 545 + max(-5, -transTimer * 5.5 + 700), 100, 100);
            imageMode(CORNER);
            nextMove += (15 - nextMove) / 9;
        },
        clicky: function() {
            transFunc = function() {
                whichLevelOn ++;
                if(whichLevelOn >= levels.length) {
                    page = "win";
                    levelSelectUnlocked = true;
                }
                else {
                    page = "game";
                    levels[whichLevelOn].setup();
                }
                whichDuckMsgOn = 0;
                infoTransGrow = true;
            };
            quackTrans = true;
            transitionDone = false;
        },
    }),
    levSel: new Button({
        x: 260,
        y: 510,
        w: 80,
        h: 80,
        isRect: true,
        
        show: function() {
            image(imgs.selectWhite, 260, 510 + max(-5, -transTimer * 5.5 + 700), 80, 80);
        },
        
        hover: function() {
            image(imgs.selectWhite, 255, 505 + max(-5, -transTimer * 5.5 + 700), 90, 90);
        },
        clicky: function() {
            transFunc = function() {
                page = "select";
            };
            quackTrans = true;
            transitionDone = false;
        },
    }),
    /*
    image(imgs.selectWhite, 260, 505, 80, 80);
    */
    
    select: new Button({
        x: 225,
        y: 375,
        w: 150,
        h: 150,
        isRect: true,
        
        show: function() {
            image(imgs.select, 225, 375, 150, 150);
        },
        
        hover: function() {
            image(imgs.select, 220, 370, 160, 160);
        },
        clicky: function() {
            page = "select";
        },
    }),
    
    /*
    x: new Button({
        x: ,
        y: ,
        w: ,
        h: ,
        isRect: true,
        
        show: function() {
            
        },
        
        hover: function() {
            
        },
        clicky: function() {
            
        },
    }),

    */
    
};

draw = function() {
    
    // i did
    try {
        switch(page) {
            
            // loading screen
            case "load":
                load();

                background(155);
                fill(255);
                textSize(60);
                textAlign(CENTER, CENTER);
                textFont(createFont("Custom Bold"));
                outlineText("Loading...", 300, 120, 255, 0, 20);
                textSize(65);
                outlineText((curLoad / (Object.keys(imgs)).length * 100).toFixed(1) + "%", 300, 320, 255, 0, 20);
                fill(220);
                rect(0, 525, curLoad / (Object.keys(imgs)).length * 600, 75);
                if(curLoad >= (Object.keys(imgs)).length) {
                    page = "logo";
                }
                
                break;
                
            // logo screen
            case "logo":
                
                image(bck, 0, 0);
                imageMode(CENTER);
                for(var i = 0; i < logoImgs.length; i++) {
                    pushMatrix();
                    translate(logoImgs[i][3] + 15, logoImgs[i][4]);
                    image(logoImgs[i][0], 0, 0);
                    popMatrix();
                    if(logoImgs[i][5]) {
                        logoImgs[i][3] += (logoImgs[i][1] - logoImgs[i][3]) / 10;
                        logoImgs[i][4] += (logoImgs[i][2] - logoImgs[i][4]) / 10;
                    }
                }
                if(logoTimer < 96) {
                    logoImgs[logoTimer * 5][5] = true;
                    logoImgs[logoTimer * 5 - 1][5] = true;
                    logoImgs[logoTimer * 5 - 2][5] = true;
                    logoImgs[logoTimer * 5 - 3][5] = true;
                    logoImgs[logoTimer * 5 - 4][5] = true;
                }
                imageMode(CORNER);
                if(logoTimer > 60) {
                    for(var i = 0; i < presents.length; i++) {
                        textSize(height / 15);
                        textFont(createFont("Montserrat Bold"));
                        fill(255);
                        text(pMsg[i], presents[i][2], presents[i][3]);
                        if(logoTimer > 135) {
                            presents[i][2] += (presents[i][0] - presents[i][2]) / 15;
                            presents[i][3] += (presents[i][1] - presents[i][3]) / 15;
                        }
                    }
                }
                if(logoTimer > 280) {
                    transImg = get(0, 0, width, height);
                    page = "maine";
                }
                logoTimer++;
                
                break;
            
                
                // menu
            case "game":
                imageMode(CORNER);
                image(imgs.bck, 0, 0);
                levels[whichLevelOn].draw();
                // for(var i = 0; i < 9; i++) {
                //     rect(294, i * 70, 12, 40);
                // }
                // fill(255);
                // for(var i = 0; i < 4; i++) {
                //     rect(i * 55 + 200, 225, 35, 150);
                // }

                for(var i = 0; i < ducks.length; i++) {
                    ducks[i].draw();
                }
                for(var i = ducks.length - 1; i >= 0; i--) {
                    ducks[i].drawBox();
                    if(ducks[i].die) {
                        ducks.splice(i, 1);
                    }
                }
                
                for(var i = particles.length - 1; i >= 0; i--) {
                    particles[i].draw();
                    if(particles[i].die) {
                        particles.splice(i, 1);
                    }
                }
                
                for(var i = carsDown.length - 1; i >= 0; i--) {
                    carsDown[i].draw();
                    if(carsDown[i].die) {
                        carsDown.splice(i, 1);
                    }
                }
                for(var i = carsUp.length - 1; i >= 0; i--) {
                    carsUp[i].draw();
                    if(carsUp[i].die) {
                        carsUp.splice(i, 1);
                    }
                }
                
                for(var i = quacks.length - 1; i>= 0; i--) {
        quacks[i].draw();
        if(quacks[i].die) {
            quacks.splice(i, 1);
        }
    }
                
                if(ducks.length === 0) {
                    timerStarted = false;
                    levelBckTrans += 5;
                }
                else if(!infoTransGrow) {
                if(keys[88]) {
                    going[0] = true;
                    timerStarted = true;
                }
                else {
                    going[0] = false;
                }
                if(keys[67]) {
                    going[1] = true;
                    timerStarted = true;
                }
                else {
                    going[1] = false;
                }
                if(stoppingTimer < 0) {
                    stoppingCooldown = 120;
                    stopping = false;
                    stoppingTimer = 0;
                    score -= 2.5;
                    // if(stoppingTimer > 100) {
                    //     stoppingTimer = 100;
                    // }
                }
                else if(keys[90] && stoppingCooldown <= 0) {
                    stopping = true;
                    stoppingTimer -= 0.41;
                    timerStarted = true;
                    score -= 0.0625;
                }
                else {
                    if(stoppingCooldown <= 0) {
                        stoppingTimer += 0.5;
                    }
                    stopping = false;
                    if(stoppingTimer > 100) {
                        stoppingTimer = 100;
                        if(timerStarted) {
                            score -= 0.0051;
                        }
                    }
                }
                stoppingCooldown --;
                }
                else {
                    stopping = false;
                }
                // fill(0);
                // rect(0, 500, 100, 100);
                if(stopping) {
                    image(imgs.stopSign, 2.5, 492.5, 105, 105);
                }
                else {
                    image(imgs.stopSign, 12.5, 502.5, 85, 85);
                }
                image(imgs.z, 80, 565, 15 * 1.5, 18 * 1.5);
                if(!hasMedian) {
                    if(going[0]) {
                        image(imgs.goSign, 600 - 105 - 2.5, 492.5, 105, 105);
                    }
                    else {
                        image(imgs.goSign, 600 - 12.5 - 85, 502.5, 85, 85);
                    }
                    image(imgs.x, 570, 560, 15 * 1.5, 18 * 1.5);
                }
                else {
                    if(going[1]) {
                        image(imgs.goSign2, 600 - 105 - 2.5, 492.5, 105, 105);
                    }
                    else {
                        image(imgs.goSign2, 600 - 12.5 - 85, 502.5, 85, 85);
                    }
                    if(going[0]) {
                        image(imgs.goSign1, 600 - 100 - 2.5 - 105 - 2.5, 492.5, 105, 105);
                    }
                    else {
                        image(imgs.goSign1, 600 - 12.5 - 85 - 100 - 2.5, 502.5, 85, 85);
                    }
                    image(imgs.c, 565, 565, 15 * 1.5, 18 * 1.5);
                    image(imgs.x, 565 - 102, 565, 15 * 1.5, 18 * 1.5);
                }
                
                fill(255, 150);
                rect(0, 490, 110, 110 - stoppingTimer * (110/100));
                
                if(timerStarted) {
                    timer ++;
                    score -= 0.00995;
                }
                fill(0);
                textSize(45);
                textAlign(LEFT, TOP);
                text((timer / 60).toFixed(2), 10, 0);
                // textSize(21);
                // text("Current grade: " + ["A","A-","B+","B","B-","C+","C","C-","D+","D","D-","F"][calculateGrade(score, deaths)], 10, 40);
                textAlign(CENTER, CENTER);
                
                buttons.restart.draw();
                if(levelSelectUnlocked) {
                    buttons.goToSelect.draw();
        		}
                
                fill(0, levelBckTrans);
                rect(0, 0, 600, 600);
                
                if(keys[82] && !quackTrans && !infoTransGrow) {
                    transFunc = function() {
                levels[whichLevelOn].setup();
                resetRot = 359;
            };
            quackTrans = true;
            transitionDone = false;
                }
                
                if(levelBckTrans > 200) {
                    if(calculateGrade(score, deaths) !== 11) {
                        page = "endLevel";
                        if(timer === bestTimes[whichLevelOn]) {
                            isBestTime = "tie";
                        }
                        else if(timer < bestTimes[whichLevelOn] || bestTimes[whichLevelOn] === undefined) {
                            isBestTime = true;
                            bestTimes[whichLevelOn] = timer;
                        }
                        else {
                            isBestTime = false;
                        }
                        if(calculateGrade(score, deaths) < bestGrades[whichLevelOn] || bestGrades[whichLevelOn] === undefined) {
                            bestGrades[whichLevelOn] = calculateGrade(score, deaths);
                        }
                    }
                    else {
                        page = "lose";
                    }
                    stopping = false;
                }
                
                fill(225);
                strokeWeight(10);
                if(!infoTransGrow) {
                    strokeWeight(min(infoWidth / 5, 10));
                }
                stroke(0, 100);
                if(infoWidth < 0.01) {
                    noStroke();
                    stroke(0, 0);
                }
                rect(300 - infoWidth / 2, 100, infoWidth, 150, 10);
                // infoWidth = 590;
                if(infoTransGrow) {
                    infoWidth += min((590 - infoWidth) / 15, 18);
                }
                else {
                    infoWidth += (0 - infoWidth) / 15;
                }
                if(infoWidth > 580) {
                    fill(255);
                    noStroke();
                    ellipse(55, 175, (infoWidth - 580) * 8, (infoWidth - 580) * 8);
                    imageMode(CENTER);
                    image(imgs.coolDuck, 55, 185, (infoWidth - 580) * 5, (infoWidth - 580) * 8);
                }
                fill(0);
                textSize(20);
                if(!infoTransGrow) {
                    textSize(infoWidth / 29.5);
                }
                textAlign(LEFT, CENTER);
                text(duckMsgs[whichLevelOn][whichDuckMsgOn].substring(0, duckTyping), 115 + (590 - infoWidth) / 3.37, 175 - 510, 465 * (infoWidth / 590), 1000);
                imageMode(CORNER);
                if(infoWidth >= 588) {
                    duckTyping += 4;
                }
                // whichDuckMsgOn = 5;
                if(duckTyping + 3 >= duckMsgs[whichLevelOn][whichDuckMsgOn].length) {
                    textSize(12);
                    if(!infoTransGrow) {
                        textSize(infoWidth / 49.16);
                    }
                text("SPACE to continue", 115, 215+22);
                if(keys[32] && duckTyping > 150) {
                    duckTyping = 0;
                    if(whichDuckMsgOn >= duckMsgs[whichLevelOn].length - 1) {
                        infoTransGrow = false;
                    }
                    else {
                        whichDuckMsgOn ++;
                    }
                }
                }
                
            break;
            
            case "lose":
                if(shaking) {
                    translate(random(-10, 10), random(-10, 10));
                }
                
                image(imgs.bck, 0, 0);
                levels[whichLevelOn].draw();
                
                for(var i = particles.length - 1; i >= 0; i--) {
                    particles[i].draw();
                    if(particles[i].die) {
                        particles.splice(i, 1);
                    }
                }
                
                for(var i = carsDown.length - 1; i >= 0; i--) {
                    carsDown[i].draw();
                    if(carsDown[i].die) {
                        carsDown.splice(i, 1);
                    }
                }
                for(var i = carsUp.length - 1; i >= 0; i--) {
                    carsUp[i].draw();
                    if(carsUp[i].die) {
                        carsUp.splice(i, 1);
                    }
                }
                
                for(var i = quacks.length - 1; i>= 0; i--) {
                    quacks[i].draw();
                    if(quacks[i].die) {
                        quacks.splice(i, 1);
                    }
                }
                
                fill(0, 200);
                rect(-100, -100, 800, 800);
                
                transTimer += 2.5;
                
                if(transTimer > 125) {
                    gradeSize += (50 - gradeSize) / 5.5;
                }
                if(gradeSize > 50.5 && gradeSize < 65) {
                    shaking = true;
                }
                else {
                    shaking = false;
                }
                
                textSize(65);
                textFont(createFont("Custom Bold"));
                textAlign(CENTER, CENTER);
                fill(255);
                text("Level Failed...", 300, min(transTimer * 3 - 200, 85));
                // drawGrade(0, 0, 0, 6, 6);
                // fill(255, 50);
                // rect(0, 0, 540, 4x80);
                // transTimer = 0;
                
                buttons.restartLevel.draw();
                
                imageMode(CENTER);

                image(letterGrades[calculateGrade(score, deaths)], 275, 310 + gradeSize * 5 - 295 + 20, 7*gradeSize*1.35, 6*gradeSize*1.35);
                imageMode(CORNER);
            break;
            
            case "endLevel":
                if(shaking) {
                    translate(random(-10, 10), random(-10, 10));
                }
                
                image(imgs.bck, 0, 0);
                levels[whichLevelOn].draw();
                
                for(var i = particles.length - 1; i >= 0; i--) {
                    particles[i].draw();
                    if(particles[i].die) {
                        particles.splice(i, 1);
                    }
                }
                
                for(var i = carsDown.length - 1; i >= 0; i--) {
                    carsDown[i].draw();
                    if(carsDown[i].die) {
                        carsDown.splice(i, 1);
                    }
                }
                for(var i = carsUp.length - 1; i >= 0; i--) {
                    carsUp[i].draw();
                    if(carsUp[i].die) {
                        carsUp.splice(i, 1);
                    }
                }
                
                for(var i = quacks.length - 1; i>= 0; i--) {
                    quacks[i].draw();
                    if(quacks[i].die) {
                        quacks.splice(i, 1);
                    }
                }
                
                fill(0, 200);
                rect(-100, -100, 800, 800);
                
                transTimer += 1.25;
                
                if(transTimer > 150) {
                    gradeSize += (50 - gradeSize) / 5.5;
                }
                if(gradeSize > 50.5 && gradeSize < 65) {
                    shaking = true;
                }
                else {
                    shaking = false;
                }
                
                textSize(65);
                textFont(createFont("Custom Bold"));
                textAlign(CENTER, CENTER);
                fill(255);
                text("Level Passed!", 300, min(transTimer * 3 - 200, 85));
                fill(255, 150);
                strokeWeight(10);
                stroke(150, 100);
                
                pushMatrix();
                translate(0, max(-5, -transTimer * 3 + 280));
                if(levelSelectUnlocked) {
                    translate(0, max(-25, -transTimer * 3 + 280));
                }
                strokeJoin(ROUND);
                    beginShape();
                    vertex(120, 400);
                    vertex(480, 400);
                    vertex(480, 500);
                    vertex(425, 500);
                    vertex(425, 520);
                    vertex(175, 520);
                    vertex(175, 500);
                    vertex(120, 500);
                    endShape(CLOSE);
                
                textSize(45);
                fill(0);
                text((timer/60).toFixed(2) + "s", 300, 430);
                textSize(35);
                if(isBestTime === "tie" ) {
                    text("          Tie Best!", 290, 470);
                    imageMode(CENTER);
                    image(imgs.trophy, 240, 475, 40, 40);
                    imageMode(CORNER);
                }
                else if(isBestTime) {
                    text("          New Best!", 300, 470);
                    imageMode(CENTER);
                    image(imgs.trophy, 230, 470, 40, 40);
                    imageMode(CORNER);
                }
                else {
                    text("Best time: " + (bestTimes[whichLevelOn]/60).toFixed(2) + "s", 300, 470);
                }
                textSize(25);
                text("Best grade: " + ["A","A-","B+","B","B-","C+","C","C-","D+","D","D-","F"][bestGrades[whichLevelOn]], 300, 502 + max(-transTimer * 4 + 950, 0));
                popMatrix();
                // transTimer = 0;
                imageMode(CENTER);
                image(letterGrades[calculateGrade(score, deaths)], 300, 300 + gradeSize * 5 - 295, 7*gradeSize * 1.15, 6*gradeSize * 1.15);
                buttons.retry.draw();
                buttons.next.draw();
                if(levelSelectUnlocked) {
                    buttons.levSel.draw();
                }
                imageMode(CORNER);
                
            break;
            
            case "maine":
                image(imgs.mainMenu, 0, 0, 600, 600);
                
                if(frameCount % 5 === 0) {
                    mouseCol = get(mouseX, mouseY);
                }
                
                if(mouseCol >= -3289811 && mouseCol <= -2697692) {
                    overButton = true;
                    if(clicked) {
                        transFunc = function() {
                            page = "game";
                        };
                        quackTrans = true;
                        transitionDone = false;
                    }
                }
                image(transImg, transImgX, 0);
                transImgX += (600 - transImgX) / 15;
                
                break;
            case "win":
                image(imgs.winScreen, 0, 0, 600, 600);
                buttons.select.draw();
                fill(0, 100);
                textAlign(CENTER, CENTER);
                textClose("level select", 300, 550);
            break;
            case "select":
                background(255, 255, 0);
                textSize(100);
                textAlign(CENTER, CENTER);
                textClose("level select", 120, 100);
                imageMode(CENTER);
                textFont(createFont("Custom Bold"));
                textAlign(CENTER, CENTER);
                for(var i = 0; i < 4; i++) {
                    for(var j = 0; j < 3; j++) {
                        if(j * 4 + i < levels.length) {
                            fill(0, 100);
                            strokeWeight(4);
                            stroke(0, 50);
                            rect(i * 100 + 105, j * 120 + 170, 90, 115);
                            fill(255);
                            textSize(15);
                            text("Level " + (j * 4 + i + 1), i * 100 + 150, j * 120 + 183);
                            image(letterGrades[bestGrades[j * 4 + i]], i * 100 + 145, j * 120 + 235, 7 * 17, 6 * 17);
                            textSize(18);
                            text((bestTimes[j * 4 + i]/60).toFixed(2) + "s", i * 100 + 150, j * 120 + 273);
                            if(cursorCollide(i * 100 + 105, j * 120 + 170, 90, 115)) {
                                overButton = true;
                                fill(0, 20);
                                rect(i * 100 + 105, j * 120 + 170, 90, 115);
                                if(clicked) {
                                    whichLevelOn = j * 4 + i;
                                    levels[whichLevelOn].setup();
                                    transFunc = function() {
                                        page = "game";
                                        infoTransGrow = false;
                                    };
                                    quackTrans = true;
                                    // transitionDone = false;
                                }
                            }
                        }
                    }
                }
            break;
        }
        
        if(quackTrans) {
            textSize(750);
            fill(0);
            textAlign(LEFT, CENTER);
            textFont(createFont("Custom Bold"));
            noStroke();
            fill(255, 255, 0);
            rect(quackX - 1150, 0, 1150 * 2, 600);
            fill(0);
            textClose("quack.", quackX - 1050, 220);
            quackX -= 51;
        }
        if(quackX < -600 && !transitionDone) {
            transFunc();
            transitionDone = true;
        }
        if(quackX < -1250) {
            quackX = 1750;
            quackTrans = false;
            transitionDone = false;
        }
        
        // mouse interaction
        if(overButton) {
            cursor(HAND);
        }
        else {
            cursor(ARROW);
        }
        clicked = false;
        overButton = false;

        // show frame rate
        fill(0);
        textSize(20);
        // text(this.__frameRate.toFixed(1), 35, 75);

    }
    catch (e) {
        println(e);
    }
};

mouseClicked = function() {
    clicked = true;
};
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

// }


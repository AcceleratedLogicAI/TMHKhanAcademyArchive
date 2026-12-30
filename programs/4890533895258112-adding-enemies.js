/**
 * Entry for Round 2 of @TCO2025(The Coding Olympics)
 * www.khanacademy.org/computer-programming/the-coding-olympics-2025/6582574374830080
 * 
 * @Judges:
 *  ALL of the code was made by me, for this round(unless otherwise specified)
 * 
 * @Features:
 *  Core Features:
 *  Player movement with idle/walk/climb animations
 *  Full collision detection and interaction (solid, climbable, spikes, checkpoints)
 *  Dynamic lighting system with proximity and enclosure-based shadow rendering
 *  "Hush" the Lantern Spirit — follows player and acts as a light source
 *  Multiple block types: stone, vines, bricks, mushrooms, murmurstones, etc.
 *  Murmurstone checkpoints with visual activation indicators
 *  Pixel-perfect camera system with zoom
 *  Smooth fade transitions for deaths and scene changes
 *  Intro and outro story with custom font
 *  Tutorial integrated into the world through floating messages
 * 
 *  Story:
 *  Whisper, a quiet voice, journeys deep underground with Hush to seek the Crown of the Silent Monarch 
 *  a legendary artifact said to restore strength to the unheard.
 * 
 * @Credits:
 *  Loyalty/Cavan P @loyaltyKA - pixel text font base(i changed some things but its mostly his)
 *  KWC @MKaelin368 - line 59-66. i dont know what to call it but it works pretty good
 *  nl @tr4shc0der - commenting everything offline after all the code was done(he is crazy now)
 *  ChatGPT - managing the todo list/assisting with story development
 *  Team Nebulon(TCO 2025) - feedback while in development
 *  Timothy @ty11ty - Running tco very professionally(and also for being timothy. he is cool. be nice to him)
 *  Judges(@probably_in_the_comments) - reading all my(somewhat garbage) code
 *  
 * @Shading
 *  i really want to stress how annoying shading was lol
 *  the idea was to make the game feel atmospheric and give the world some visual depth.
 *  my first idea was to calculate how "enclosed" each block was(how many other blocks were around it)
 *  and make it darker based on that. it sort of worked, but didnt get the look i wanted so i tried something else
 *  checking how far each block was from the nearest empty space. the further a block was from open air, the darker it got.
 *  this looked pretty much exactly how i wanted it to but again, doing this for every block all at once was laggy.
 *  the final solution was to gather all the empty block positions first
 *  for each block, find the distance to the closest empty block and store that as a shadow value
 *  spread the whole calculation out over time, so it didn’t freeze the game
 *  this way, the blocks near the player load first (since that’s where the camera is), 
 *  and the rest gets processed in the background. by the time the player reaches them, they’re ready.
 *  in the end, it gave the game a nice moody look without killing performance which in my book is a win!
 *  however, i'm curious as to how i might make it more efficient since i know it isnt the best how it is.
 *  i assume maybe dividing the map into chunks and only checking nearby chunks?
 *  
 *  also, i commented this all offline so my apologies if something is explained wrong or inaccurately lol
 *  
 *  other than that i hope you enjoy!
 *  
 * -just some other facts, not important to judging but maybe someone else might find them interesting-
 *  
 *  this is my 4th attempt at making an entry for round 2 of TCO 2025.
 *  i originally made a duskpin graphic but it was somewhat underwelming
 *  after that i tried animating a chibi gojo. however, i felt it was also underwelming.
 *  i combined them both into one interactive slideshow and figured that would be my entry.
 *  soon after that, i decided i that with so much time to the deadline it would be a shame if i didnt
 *  get more done, so i went and made a whole K-Drama inspired graphic. after adding this to the slideshow
 *  i started to be concerned that the project was too all over the place. however, i figured it would 
 *  have to be good enough because the deadline was approaching. after a few days of being worried that
 *  it was too all over the place, i remembered a conversation about The Secret World being an example of a 10.
 *  my goal is to be the MVP of this years TCO and so i was instantly motivated to make something similar.
 *  with that, i started working on this game. now that its done, i realize its not very similar to
 *  The Secret World. it also probably isnt a 10. however, i am proud of my work.
 * 
 * @LoreBits (Credit to ChatGPT for helping me decide on details)
 *  #Whisper
 *  a quiet, curious voice. always listening. never loud.
 *  he is a whisper, small, soft, and determined.
 *  
 *  #Hush
 *  a lantern spirit, born to guide.
 *  gentle, glowing, and deeply loyal.
 *  she has followed whisper since his beginning.
 *  also has a crush on Whisper.
 *  
 *  #Damper Crystals
 *  strange stones that dull sound.
 *  to most, they hush a room.
 *  to whisper they erase(he's quieter than most noises).
 *  they pull at him, unraveling his form.
 *  
 *  #Murmurstones
 *  old stones that remember faint sounds.
 *  when whisper passes near, they listen.
 *  when he fades, they call him back from silence.
 *  only one can murmur at a time.
 *  
 *  #The Silent Monarch
 *  a ruler of great power who chose silence over command.
 *  some say they gave up their voice to protect it.
 *  others believe they wait, deep below, listening for someone worthy.
 *  
 *  #Lantern Spirits
 *  each one is born to guide a single soul.
 *  they glow not for themselves, but for the one they follow.
 *  they never leave their chosen, even in silence.
 *  
 *  #The Ruins
 *  the last traces of a quiet kingdom.
 *  built by the monarch’s people—those who valued stillness, echoes, and stone.
 *  now, only the murmur remains.
**/

//setup{
//sets the size of the canvas
size(600, 600, P2D);

//sets all of our alignments
imageMode(CENTER);

//sets the framerate
frameRate(60);

//holds the current scene name
var scene = 'load';

//how zoomed in to the player the screen is(not really that important, i just zoomed in a bit because that way i could draw less blocks)
var zoom = 1.3;

//holds whether or not the mouse has been clicked
var clicked;

//holds our key values
var keys = [];

//sets a keys value to true if pressed
function keyPressed() {
	keys[keyCode] = true;
}

//sets a keys value to false if released
function keyReleased() {
	keys[keyCode] = false;
}

//returns the difference between two values
function d(a, b) {
	return abs(a - b);
}
//}

//KWC stuff{
//credit to KWC @MKaelin368
Object.constructor.prototype.new = (function() {
	var obj = Object.create(this.prototype);
	this.apply(obj, arguments);
	return obj;
});
//}

//transitions{
//stores our transition values
var tran = {
	sc2: 'menu', //scene we're switching too
	opacity: 0, //opacity
	fade: 0, //fading in or out?
};

//function for starting a transition
function transition(sc2) {
	tran.fade = 10; //whether to fade the transition out or in(positive for in, and negative for out)
	tran.sc2 = sc2; //scene to switch to
	tran.opacity = 0; //opacity of the transition
}
//}

//images{
//my fun pixel art function(is kinda basic but thats all i need)
function pixel_art(input) {
	for (var y = 0; y < input.length; y++) {
		var row = input[y];
		for (var x = 0; x < row.length; x++) {
			switch (row[x]) {
				case '0': //dark stone base
					fill(38, 38, 41);
					break;
				case 'a': //darkish stone
					fill(53, 53, 59);
					break;
				case 'b': //lightish stone stone
					fill(70, 70, 82);
					break;
				case 'c': //light stone highlight
					fill(82, 82, 99);
					break;
				case 'd': //moss green dark
					fill(35, 60, 40);
					break;
				case 'e': //moss green medium
					fill(50, 84, 50);
					break;
				case 'f': //moss green light
					fill(100, 140, 100);
					break;
				case 'g': //warm brown
					fill(163, 137, 104);
					break;
				case 'h': //cold brown
					fill(87, 67, 41);
					break;
				case 'i': //dark blue
					fill(5, 77, 97);
					break;
				case 'j': //darkish blue
					fill(31, 85, 143);
					break;
				case 'k': //lightish blue
					fill(54, 129, 214);
					break;
				case 'l': //light blue
					fill(117, 234, 255);
					break;
				case 'm': //white
					fill(255, 255, 255);
					break;
				case 'n': //light grey
					fill(219, 219, 219);
					break;
				case 'o': //grey
					fill(196, 196, 196);
					break;
				case 'p': //red
					fill(255, 0, 0);
					break;
				case 'q': //orange
					fill(255, 145, 0);
					break;
				case 'r': //yellow
					fill(255, 234, 0);
					break;
				case 's': //dark red
					fill(143, 0, 0);
					break;
				case 't': //black
					fill(0);
					break;
				case 'u': //transparent light blue
					fill(214, 253, 255, 70);
					break;
				case 'v': //transparenter light blue
					fill(214, 253, 255, 50);
					break;
				case 'w': //transparent white
					fill(255, 255, 255, 80);
					break;
				case 'x': //transparent light grey
					fill(219, 219, 219, 80);
					break;
				case 'z': //transparent
					fill(0, 0);
					break;
			}
			noStroke();
			rect(x * 4, y * 4, 4, 4);
		}
	}
}

//how many images have been loaded
var curLoad = 0;

//images to load
var imgs = {
	//only commenting everything on the first one, the rest will only have comments on how i got the bitmaps
	stone: { //image name(copied minecraft cobblestone by hand)
		w: 64, //image width
		h: 64, //image height
		//the image data(this feeds into my pixel art functin later when loading images)
		d: [
			'ccccbbaaacccbacb',
			'ccbb0accabbbb0bb',
			'abb0accb00bb0aab',
			'a00acbbb0a00acca',
			'ccaacbb0acccabba',
			'bbbcbbb0ccbbba00',
			'bbbaa00aabbbbbaa',
			'bb0accaaaa0bb0ac',
			'b0accbaccba000cc',
			'baccb0cbcbbaacbb',
			'acbbb0cbbbb0aabb',
			'aabbb0bbb0acaa0a',
			'cc0000ab00ccbbaa',
			'cbacccb0accbbbb0',
			'bbacbbbaaabbbb00',
			'bbba000acbaa00aa',
		],
	},
	crown: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzwzzzwwzzzwzzz',
			'zzwmwzwmmwzwmwzz',
			'zwmjmwmjjmwmimwz',
			'zwmjjmjllimiimwz',
			'zwmjljlmllilimwz',
			'zwmjkilllkikimwz',
			'zwmjkkllkkkkimwz',
			'zwmjjjiiiiiiimwz',
			'zzwmmmmmmmmmmwzz',
			'zzzwwwwwwwwwwzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		],
	},
	logo: { //put my regular logo down and used a nested for loop(and some other stuff) to return each 4x4 area on the canvas as either t or m(black or white)
		w: 600,
		h: 200,
		d: [
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmtttttttttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmtttttttttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmmttttttttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmttttttttttmmttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmmmtttttttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmtttttttttmmmttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmmmtttttttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmttttttttmtmmttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmmmmttttttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmtttttttttttmttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmmmmmtttttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmtttttttttmttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmmmmmtttttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmttttttttmtttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmmmmmmttttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmtttttttmmtttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmmmmmmmtttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmttttttmmttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmttmmmmmmmtttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmttttmmmmttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmtttmmmmmmmmttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmtttmmmmmttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmttmmmmmmmmmmtttttttttmmmmmmmmmmmttttttttttttmmmmmmmmmmmmmtmmmmmmtttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmttmmmmmmmmmmmttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmttmttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmtmtmmmmmmmmmmttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmtttttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmtmttmmmmmmmmmmtttttttmmmmmmmmmmmmmttttttttttmmmmmmmttttttttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttmmmmmmmmmmttttttmmmmmmmmmmmmtttttttttttmmmmtttmmmmmmttttmtttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmttmmmmmmmmmttttttmmmmmmtttttttmmttttmmmtttttttmmmmmmmtttmttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmmttttmmmmmmmtttttmmttttttmmmmmttttttttttmmmmtmmmmmmmtttmtttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmmmmttttttttmmmttttttttmmmmmmmmmttttttttttmmmmmmmmmmmmttmttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmtmmmttmmtttttttmmmtmmmmmmmmmmmmttttttttttmmmmmmmmmmmtttmttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttmmmttmmtmmmmmtttmmmmmmmmmmmmmttttttttttmmmmmttmmmtttttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttmmmmttmtmmmmmmttmmmmmmmmmmmmmttttttttttmmmmmtmtmttttttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmtttmmmmttmmmmmmtttmmmmmmmmmmmmmttttttttttmmmmmmmmmtttmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttmmmmtttmmmmtmttmmmmmmmmmmmmttttttttttmmmmmmmmtmttmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttmmmmmtttmmmtmtmmmmmmmmmmtttttttttttttmmmmmmmmmttmmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmtttttmmmmmtttmmtmmmmmmmmmmmmmmmttttttttttmmmmmmmmttmmmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttmmmmmtttmtmmmmmmmmmmmmmmmttttttttttmmmmmmmmtmmmmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttmmmmmmttmmmmmmmmmmmmmmmmmttttttttttmmmmttttmmmmmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmtttttttmmmmmmttmmmmmmmmmmmmmmmmttttttttttmmmttttmmmmmmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttttmmmmmmmttmmmmttmmmmmmmmttttttttttttttttmmmmmmmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttttmmmmmmmmttttttttmmmmmmmttttttmmttmmmmmmmmmmmmmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmtttttttttmmmmmmmmmttttttttttttmttttttttttmmmmmmmmmmmmmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmttttttttttttttttttttttttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmtttttttttttmmmmmmmmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttttttttmmmmmmmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttttttttmmmmmmmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmtttttttttttttmmmmmmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttttttttttmmmmmmmmmmmmmmmmmttttttttttmmmtmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttttttttttmmmmmmmmmmmmmmmmmttttmmmmmtmmtmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmtttttttttttttttmmmmmmmmmmmmmmttttttttttttmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttttttttttttmmmmtmmmmmtttmmttttttttttmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmtttttttttttttttttmmmmmmtttmmmmmttttttttttmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmtttttttttttttttttmmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
			'tttttttttttttttttttttttttttttttttmmmmmmmmmmmmttttttttttttttttttmmmmmmmmmmmmmttttttttttmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmttttttttttttttttttttttttttttt',
		]
	},
	title_text: { //got this the same way i did the logo
		w: 600,
		h: 230,
		d: [
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzmmmmmmmmzzmmmmmmmmzzmmmmmmmmmmmmmmmzzzzmmmmmmmzzmmmmmmmmzzzzzmmmmmmmmmmzzzzzmmmmmmmmmmmmmzzzzzmmmmmmmmmmmmmmmmmzmmmmmmmmmmmmmmmzzzzzzzzzzzzzzzzzzz',
			'zzzzmzttttzmzzmtttttzmzzmtttttzmttttttmzzzzmtttttzzzmttttttmzzzmmmzttttttzmmmzzzmttttttttttzmmmzzzmtttttttttttttttmzmttttttttttzzmmmmzzzzzzzzzzzzzzzzz',
			'zzzzmztttttmzzmttttttmzzmtttttmmttttttmzzzzmtttttzzzmttttttmzzmmzttttttttttzmmzzmtttttttttttttmmzzmtttttttttttttttmzmttttttttttttttzmmzzzzzzzzzzzzzzzz',
			'zzzzzmtttttmzmzttttttmzmmtttttmmttttttmzzzzmtttttzmzmttttttmzzmzttttttttttttzmzzmttttttttttttttmmzmtttttttttttttttmzmtttttttttttttttzmzzzzzzzzzzzzzzzz',
			'zzzzzmtttttmzmzttttttzmmztttttmmttttttmzzzzmtttttzmzmttttttmzmmtttttzzzttttttmzzmttttttttttttttzmzmtttttttttttttttmzmttttttttttttttttmzzzzzzzzzzzzzzzz',
			'zzzzzmtttttzmmtttttttzmmzttttzmmttttttmzzzzmtttttzmzmttttttmzmzttttzmmmmtttttzzzmtttttzmmzttttttmzmtttttttttttttttmzmtttttzmmmmttttttmzzzzzzzzzzzzzzzz',
			'zzzzzmzttttzmmttttttttmmtttttmmmttttttmmmmmmtttttzmzmttttttmzmztttttmmmmtttttzzzmtttttzmmmztttttmzmtttttzmmmmmmmmmmzmtttttzmzzmztttttmzzzzzzzzzzzzzzzz',
			'zzzzzmmtttttmzttttttttmmtttttmzmttttttmmmmmmtttttzmzmttttttmzmztttttttzmmmmmmmzzmtttttzmzmztttttmzmtttttzmmmmmmmmmzzmtttttzmmmmztttttmzzzzzzzzzzzzzzzz',
			'zzzzzzmtttttmzttttttttzmtttttmzmtttttttttttttttttzmzmttttttmzzmtttttttttttzmmzzzmtttttzmmmttttttmzmttttttttttttttmzzmtttttttttttttttzmzzzzzzzzzzzzzzzz',
			'zzzzzzmtttttmttttztttttzttttzmzmtttttttttttttttttzmzmttttttmzzmzttttttttttttmmzzmttttttttttttttzmzmttttttttttttttmzzmtttttttttttttttmmzzzzzzzzzzzzzzzz',
			'zzzzzzmzttttzttttmzttttzttttzmzmtttttttttttttttttzmzmttttttmzzzmmttttttttttttmmzmttttttttttttttmmzmttttttttttttttmzzmttttttttttttttmmzzzzzzzzzzzzzzzzz',
			'zzzzzzmztttttttttmmtttttttttmzzmtttttttttttttttttzmzmttttttmzzzzmmmztttttttttzmzmtttttttttttttmmzzmttttttttttttttmzzmttttttttttttzmmzzzzzzzzzzzzzzzzzz',
			'zzzzzzzmttttttttzmmtttttttttmzzmttttttmmmmmmtttttzmzmttttttmzmmmmmmmmmmtttttttmzmtttttttttttzmmzzzmtttttzmmmmmmmmmzzmtttttzmzttttttmmzzzzzzzzzzzzzzzzz',
			'zzzzzzzmttttttttzmmzttttttttmzzmttttttmzzzzmtttttzmzmttttttmzmzttttmmzmmztttttmzmtttttzmmmmmmmzzzzmtttttzmzzzzzzzzzzmtttttzmmttttttzmzzzzzzzzzzzzzzzzz',
			'zzzzzzzmttttttttmzmztttttttzmzzmttttttmzzzzmtttttzmzmttttttmzmtttttzmmzmztttttmzmtttttzmzzzzzzzzzzmtttttzmmmmmmmmmmzmtttttzmmmttttttmmzzzzzzzzzzzzzzzz',
			'zzzzzzzmztttttttmzzmtttttttzmzzmttttttmzzzzmtttttzmzmttttttmzmttttttzmmmttttttmzmtttttzmzmmmmmmmmzmtttttttttttttttmzmtttttzmzmztttttzmzzzzzzzzzzzzzzzz',
			'zzzzzzzmzttttttzmzzmtttttttmzzzmttttttmzzzzmtttttzmzmttttttmzmmttttttttttttttmmzmtttttzmmmtttttzmmmtttttttttttttttmzmtttttzmzmmttttttmmzzzzzzzzzzzzzzz',
			'zzzzzzzzmttttttmmzzmzttttttmzzzmttttttmzzzzmtttttzmzmttttttmzzmzttttttttttttzmzzmtttttzmtttttttttzmtttttttttttttttmzmtttttzmzzmztttttzmzzzzzzzzzzzzzzz',
			'zzzzzzzzmttttttmzzzmmtttttzmzzzmttttttmzzzzmtttttzzzmttttttmzzmmzttttttttttzmmzzmtttttzzttttttttttmtttttttttttttttmzmtttttzmzzmmttttttmzzzzzzzzzzzzzzz',
			'zzzzzzzzmmmmmmmmzzzzmmmmmmmmzzzmmmmmmmmzzzzmmmmmmmzzmmmmmmmmzzzmmmmzzttzzmmmzzzzmmmmmmmttttzmmztttzmmmmmmmmmmmmmmmmzmmmmmmmmzzzmmmmmmmmzzzzzzzzzzzzzzz',
			'zzzzzzzzmmmmmmmmzzzzmmmmmmmmzzzmmmmmmmmzzzzmmmmmmmzzmmmmmmmmzzzzzzmmmmmmmmzzzzzzmmmmmmmttttzmmztttzmmmmmmmmmmmmmmmmzmmmmmmmmzzzmmmmmmmmmzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmmttttzmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmzttttztttttmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmmtttttttttmmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmmmzttttttzmmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmmzttttttttzmmmmmmmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmztttttttttttmttttmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmmtttttmzttttttttttmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmzttttmmmzttttttttzmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmmmmmtttttttmmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmztttttmmmmztttttttmmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmzttttttttttttttttttmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmzttttttttttttttttzmzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmmmmmmmzzzzmmmmztttttttttzmmtttmmmmmmmmmzzzzzmmmmmmmmmzzzzzmmmmmmmmzzzzmmmmmmmm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmzzzzmttttttzztztttttmmzmmmttttttmzzzmmmztttttzmmmzzzmztttttmzzzzmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmzzzzmttttttmmmztttttmmzzzmttttttmzzmmtttttttttttmmzzmztttttmzzzzmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmzzzzmttttttmzmztttttmzzzzmttttttmzmmtttttttttttttmmzmztttttmzzzzmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmzzzzmttttttmzmztttttmzzzzmttttttmzmztttttzzttttttzmzmztttttmzzzzmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmzzzzmttttttmzmztttttmzzzzmttttttmzmtttttmmmmztttttzzmztttttmzzzzmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmmmmmmttttttmzmztttttmzzzzmttttttmzmtttttzmmmmttttzmzmztttttmmmmmmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmmmmmmttttttmzmztttttmzzzzmttttttmzmttttttttzmmmmmmmzmztttttmmmmmmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttttttttttttttmzmztttttmzzzzmttttttmzmzttttttttttzmmmzzmzttttttttttttttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttttttttttttttmzmztttttmzzzzmttttttmzmmztttttttttttzmmzmzttttttttttttttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttttttttttttttmzmztttttmzzzzmttttttmzzmmztttttttttttzmzmzttttttttttttttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttttttttttttttmzmztttttmzzzzmttttttmzzzmmmzttttttttttmmmzttttttttttttttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmmmmmmttttttmzmztttttmzzzzmttttttmmmmmmmmmmmzttttttzmmztttttmmmmmmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmzzzzmttttttmzmztttttmmzzmmtttttzmzztttttmzmmmtttttzmmztttttmzzzzmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmzzzzmttttttmzzmttttttmmmmztttttzmzztttttmmzmmtttttzmmztttttmzzzzmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmzzzzmttttttmzzmttttttttttttttttmzmmttttttmmmztttttmmmztttttmzzzzmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmzzzzmttttttmzzmzttttttttttttttzmzzmzttttttttttttttmzmztttttmzzzzmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmzzzzmttttttmzzzmzttttttttttttzmmzzmmtttttttttttttmmzmztttttmzzzzmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmtttttmzzzzmttttttmzzzmmzttttttttttzmmzzzzmmttttttttttzmmzzmztttttmzzzzmtttttzm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmmmmmmmzzzzmmmmmmmmzzzzmmmmzzztzzmmmmzzzzzzmmmmzzttzmmmmzzzmmmmmmmmzzzzmmmmmmmm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzmmmmmmmzzzzmmmmmmmmzzzzzzzmmmmmmmmzzzzzzzzzzzmmmmmmmmmzzzzzmmmmmmmmzzzzmmmmmmmm',
			'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz',
		]
	},
	start_button: { //did this by hand, no reference.
		w: 152,
		h: 52,
		d: [
			'zzmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmzz',
			'zmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmz',
			'mmmmnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnmmm',
			'mmnnnnttttttnttnnnnnttttnnttnnttnnnnmm',
			'mnnnnnttnnttnttnnnnttnnttnttnnttnnnnnm',
			'mnnnnnttnnttnttnnnnttnnttnttttttnnnnnm',
			'nnnnnnttttttnttnnnnttttttnnttttnnnnnnn',
			'onnnnnttnnnnnttnnnnttnnttnnnttnnnnnnno',
			'onnnnnttnnnnnttnnnnttnnttnnnttnnnnnnno',
			'oonnnnttnnnnntttttnttnnttnnnttnnnnnnoo',
			'ooonnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnoooo',
			'zooooooooooooooooooooooooooooooooooooz',
			'zzoooooooooooooooooooooooooooooooooozz',
		]
	},
	mossy_stone: { //copied the regular stone bitmap and changed the dark grey for green
		w: 64,
		h: 64,
		d: [
			'ccccbbeeecccbecb',
			'ccbbdeccebbbbdbb',
			'ebbdeccbddbbdeeb',
			'eddecbbbdeddecce',
			'cceecbbdecccebbe',
			'bbbcbbbdccbbbedd',
			'bbbeeddeebbbbbee',
			'bbdecceeeedbbdec',
			'bdeccbeccbedddcc',
			'beccbdcbcbbeecbb',
			'ecbbbdcbbbbdeebb',
			'eebbbdbbbdeceede',
			'ccddddebddccbbee',
			'cbecccbdeccbbbbd',
			'bbecbbbeeebbbbdd',
			'bbbedddecbeeddee',
		]
	},
	brick: { //originally was based off of minecraft stone brick but i tweaked it a bit
		w: 64,
		h: 64,
		d: [
			'0000000000000000',
			'0000000000000000',
			'0bbbbbbbbbbbbbb0',
			'0bbbbaaabbbbaaa0',
			'0bbaaaaaaaaaaaa0',
			'0bbaaaaaaaaaaaa0',
			'0baaaaaaaaaaaaa0',
			'0aaaaaaaaaaaaaa0',
			'0000000000000000',
			'0000000000000000',
			'bbbbbbb00bbbbbbb',
			'aaaaaab00bbbbaaa',
			'aaaaaaa00baaaaaa',
			'aaaaaaa00baaaaaa',
			'aaaaaaa00aaaaaaa',
			'aaaaaaa00aaaaaaa',
		]
	},
	vines: { //manually copied minecraft vines lol(dont even ask)
		w: 64,
		h: 64,
		d: [
			'zzeedzzzzzzzdezz',
			'zzzfedddzzzzefzz',
			'zzzefzzddzzfeezz',
			'fzzdfzzzdeeeedez',
			'ezzzefzzzeddfzde',
			'eezzedzzefzdfzee',
			'ezefedzedezzfezd',
			'zzdeefedzzzfddzz',
			'zzzdfeddzzzeezzz',
			'zzdefedzzzedezzz',
			'zzfdezzezzezefdz',
			'zdedeedzzzdzedzf',
			'eezzedfzzzddefed',
			'dzzzfdededzdfedz',
			'zzzfezzeddezzdzz',
			'zzddezzzzzzzzzez',
		]
	},
	shroom: { //manually copied minecraft mushroomsssssss(and then turned it blue)
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzlllkzzz',
			'zzzzzzzzlmkkjizz',
			'zzzlllklkkkkmiiz',
			'zzlmkkjizjmjiikz',
			'zlkkkkmiiiiiiizz',
			'zkkjmjiikzghzzzz',
			'zzjiiiiizzghzzzz',
			'zzzzghzzzzghzzzz',
			'zzzzghzzzzghzzzz',
		]
	},
	murmurstone_inactive: { //was originally all red, but i changed it to grey with red cracks
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zmzzzzzzzzzzzzoz',
			'zmnzzzzzzzzzznoz',
			'zmnoaaoooaaomnoz',
			'zmnoooaaaooomnoz',
			'zmnoooaooaoomnoz',
			'zmnoooaoooaamnoz',
			'zmnoaaooooaomnoz',
			'zmnoooaaooaomnoz',
			'zmnoooaoaaoomnoz',
			'zmnooaaooaaomnoz',
			'zmnoaooaaooamnoz',
			'zmnooooaoooamnoz',
			'zmnommmmmmmmmnoz',
			'zmnnnnnnnnnnnnoz',
			'zmoooooooooooooz',
		]
	},
	murmurstone_active: { //was originally all blue, but i changed it to grey with blue cracks
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zmzzzzzzzzzzzzoz',
			'zmnzzzzzzzzzznoz',
			'zmnollooollomnoz',
			'zmnooolllooomnoz',
			'zmnooolooloomnoz',
			'zmnooolooollmnoz',
			'zmnolloooolomnoz',
			'zmnooolloolomnoz',
			'zmnooololloomnoz',
			'zmnoolloollomnoz',
			'zmnoloolloolmnoz',
			'zmnoooolooolmnoz',
			'zmnommmmmmmmmnoz',
			'zmnnnnnnnnnnnnoz',
			'zmoooooooooooooz',
		]
	},
	crystal_sharp: { //its called a damper crystal but i didnt mention that anywhere in game because idk. i'm not great at making lore stuff xD
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzrzzzzzzzz',
			'zzzzzzrppzzzzzzz',
			'zzzzzrrpqrzzzzzz',
			'zzzzrrrpqprzzzzz',
			'zzzzrrmmqprzzzzz',
			'zzzzrqqqqppzzzzz',
			'zzzzppqqqppzzzzz',
			'zzzzzppqpppzzzzz',
			'rrqzzppqpppzzprr',
			'prrqzzppqpzzprrp',
			'pqmqqzppqzzppmqp',
			'ppqrpzzppzpqrqpp',
			'zpppqpzzpzpppppz',
			'zzpppppzzzpppzzz',
			'zzzzpppzzzzzzzzz',
		]
	},
	idle_1: { //for ALL of the player sprites, i made the first one by hand, and then simply moved it up and down to get the bobbing animation
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmzzzzz',
			'zzzzzzmmmmmmzzzz',
			'zzzzzzmmtnntzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmoozzzzzzz',
			'zzzzzzoozzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	idle_2: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmzzzzz',
			'zzzzzzmmmmmmzzzz',
			'zzzzzzmmtnntzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmoozzzzzzz',
			'zzzzzzoozzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	idle_3: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmzzzzz',
			'zzzzzzmmmmmmzzzz',
			'zzzzzzmmtnntzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmoozzzzzzz',
			'zzzzzzoozzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	idle_4: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmzzzzz',
			'zzzzzzmmmmmmzzzz',
			'zzzzzzmmtnntzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmoozzzzzzz',
			'zzzzzzoozzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	moving_1: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmzzzzz',
			'zzzzzzmmmmmmzzzz',
			'zzzzzzmmtnntzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzmnoozzzzzzz',
			'zzzzzmoozzzzzzzz',
			'zzzzoozzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	moving_2: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmzzzzz',
			'zzzzzzmmmmmmzzzz',
			'zzzzzzmmtnntzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzmnoozzzzzzz',
			'zzzzzmoozzzzzzzz',
			'zzzzoozzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	moving_3: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmzzzzz',
			'zzzzzzmmmmmmzzzz',
			'zzzzzzmmtnntzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzmnoozzzzzzz',
			'zzzzzmoozzzzzzzz',
			'zzzzoozzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	moving_4: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmzzzzz',
			'zzzzzzmmmmmmzzzz',
			'zzzzzzmmtnntzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzmnoozzzzzzz',
			'zzzzzmoozzzzzzzz',
			'zzzzoozzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	climbing_1: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmmzzzz',
			'zzzzzzmmtmmtzzzz',
			'zzzzzzmmmnnnzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmoozzzzzzz',
			'zzzzzzoozzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	climbing_2: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmmzzzz',
			'zzzzzzmmtmmtzzzz',
			'zzzzzzmmmnnnzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmoozzzzzzz',
			'zzzzzzoozzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	climbing_3: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmmzzzz',
			'zzzzzzmmtmmtzzzz',
			'zzzzzzmmmnnnzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmoozzzzzzz',
			'zzzzzzoozzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	climbing_4: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmmmmzzzz',
			'zzzzzzmmtmmtzzzz',
			'zzzzzzmmmnnnzzzz',
			'zzzzzzmmnooozzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzmmnzzzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmmnoozzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmnoozzzzzz',
			'zzzzzzmoozzzzzzz',
			'zzzzzzoozzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	lantern_spirit: { //manually made this but then realized it looked like a minecraft snowball so i added eyes
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzvvvvzzzzzz',
			'zzzzvvuuuuvvzzzz',
			'zzzvuunnnnuuvzzz',
			'zzvunnnmmnnnuvzz',
			'zzvunmmmmmmnuvzz',
			'zvunkmmkmmmnnuvz',
			'zvunkmmkmmmmnuvz',
			'zvunkmmkmmmmnuvz',
			'zvunnmmmmmmnnuvz',
			'zzvunmmmmmmnuvzz',
			'zzvunnnmmnnnuvzz',
			'zzzvuunnnnuvvzzz',
			'zzzzvvuuuuvvzzzz',
			'zzzzzzvvvvzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
	lantern_spirit_glow: {
		w: 64,
		h: 64,
		d: [
			'zzzzzzzzzzzzzzzz',
			'zzzzzzvvvvzzzzzz',
			'zzzzvvuuuuvvzzzz',
			'zzzvuuxxxxuuvzzz',
			'zzvuxxxwwxxxuvzz',
			'zzvuxwwwwwwxuvzz',
			'zvuxxwwwwwwxxuvz',
			'zvuxwwwwwwwwxuvz',
			'zvuxwwwwwwwwxuvz',
			'zvuxxwwwwwwxxuvz',
			'zzvuxwwwwwwxuvzz',
			'zzvuxxxwwxxxuvzz',
			'zzzvuuxxxxuvvzzz',
			'zzzzvvuuuuvvzzzz',
			'zzzzzzvvvvzzzzzz',
			'zzzzzzzzzzzzzzzz',
		]
	},
};
//}

//custom text/font code(Adapted from Cavan P's Pixel Font){
var drawTxt = function(txt, x, y, s) {
	var bitmap = [];
	pushMatrix();
	translate(x, y);
	switch (txt) {
		case 'A':
			bitmap = [
				' XXX ',
				'XX XX',
				'XX XX',
				'XXXXX',
				'XX XX',
				'XX XX',
				'XX XX'
			];
			break;
		case 'B':
			bitmap = [
				'XXXX ',
				'XX XX',
				'XX XX',
				'XXXX',
				'XX XX',
				'XX XX',
				'XXXX'
			];
			break;
		case 'C':
			bitmap = [
				'  XXX',
				' XX  ',
				'XX   ',
				'XX   ',
				'XX   ',
				' XX  ',
				'  XXX'
			];
			break;
		case 'D':
			bitmap = [
				'XXX  ',
				'XX X ',
				'XX  X',
				'XX  X',
				'XX  X',
				'XX X ',
				'XXX  '
			];
			break;
		case 'E':
			bitmap = [
				'XXXXX',
				'XX   ',
				'XX   ',
				'XXX  ',
				'XX   ',
				'XX   ',
				'XXXXX'
			];
			break;
		case 'F':
			bitmap = [
				'XXXXX',
				'XX   ',
				'XX   ',
				'XXX  ',
				'XX   ',
				'XX   ',
				'XX   '
			];
			break;
		case '':
			bitmap = [
				'     ',
				'     ',
				'     ',
				'     ',
				'     ',
				'     ',
				'     '
			];
			break;
		case 'G':
			bitmap = [
				'  XXX',
				' XX  ',
				'XX   ',
				'XX XX',
				'XX XX',
				' XXXX',
				'  XXX'
			];
			break;
		case 'H':
			bitmap = [
				'XX XX',
				'XX XX',
				'XX XX',
				'XXXXX',
				'XX XX',
				'XX XX',
				'XX XX'
			];
			break;
		case 'I':
			bitmap = [
				'XXXXXX',
				'  XX ',
				'  XX ',
				'  XX ',
				'  XX ',
				'  XX ',
				'XXXXXX'
			];
			break;
		case 'J':
			bitmap = [
				'XXXXX',
				'  XX ',
				'  XX ',
				'  XX ',
				'  XX ',
				'X XX ',
				' XX  '
			];
			break;
		case 'K':
			bitmap = [
				'XX XX',
				'XX XX',
				'XXXX ',
				'XXX  ',
				'XXXX ',
				'XX XX',
				'XX XX'
			];
			break;
		case 'L':
			bitmap = [
				'XX   ',
				'XX   ',
				'XX   ',
				'XX   ',
				'XX   ',
				'XX   ',
				'XXXXX'
			];
			break;
		case 'M':
			bitmap = [
				' XX XX',
				'XX X X',
				'XX X X',
				'XX X X',
				'XX   X',
				'XX   X',
				'XX   X'
			];
			break;
		case 'N':
			bitmap = [
				'XX   X',
				'XXX  X',
				'XX X X',
				'XX X X',
				'XX X X',
				'XX  XX',
				'XX   X'
			];
			break;
		case 'O':
			bitmap = [
				' XXX ',
				'XX XX',
				'XX XX',
				'XX XX',
				'XX XX',
				'XX XX',
				' XXX '
			];
			break;
		case 'P':
			bitmap = [
				'XXXX ',
				'XX XX',
				'XX XX',
				'XXXX ',
				'XX   ',
				'XX   ',
				'XX   '
			];
			break;
		case 'Q':
			bitmap = [
				' XXX ',
				'XX  X',
				'XX  X',
				'XX  X',
				'XXX X',
				'XX XX',
				' XXX X'
			];
			break;
		case 'R':
			bitmap = [
				'XXXX ',
				'XX XX',
				'XX XX',
				'XXXX ',
				'XXXX ',
				'XX XX',
				'XX  X'
			];
			break;
		case 'S':
			bitmap = [
				' XXXX',
				'XX   ',
				'XX   ',
				' XXX ',
				'   XX',
				'   XX',
				'XXXX'
			];
			break;
		case 'T':
			bitmap = [
				'XXXXXX',
				'  XX ',
				'  XX ',
				'  XX ',
				'  XX ',
				'  XX ',
				'  XX '
			];
			break;
		case 'U':
			bitmap = [
				'XX XX',
				'XX XX',
				'XX XX',
				'XX XX',
				'XX XX',
				'XX XX',
				' XXX '
			];
			break;
		case 'V':
			bitmap = [
				'XX XX',
				'XX XX',
				'XX XX',
				'XX XX',
				'XX XX',
				' XXX ',
				'  X  '
			];
			break;
		case 'W':
			bitmap = [
				'XX   X',
				'XX   X',
				'XX   X',
				'XX   X',
				'XX X X',
				'XX X X',
				' XX X '
			];
			break;
		case 'X':
			bitmap = [
				'XX XX',
				'XX XX',
				' XXX ',
				'  X  ',
				' XXX ',
				'XX XX',
				'XX XX'
			];
			break;
		case 'Y':
			bitmap = [
				'XX  XX',
				'XX  XX',
				' XXXX',
				'  XX ',
				'  XX',
				'  XX ',
				'  XX '
			];
			break;
		case 'Z':
			bitmap = [
				'XXXXX',
				'   XX',
				'  XX ',
				' XX  ',
				'XX   ',
				'XX   ',
				'XXXXX'
			];
			break;
		case '.':
			bitmap = [
				'     ',
				'     ',
				'     ',
				'     ',
				'     ',
				'XX ',
				'XX '
			];
			break;
		case ',':
			bitmap = [
				'     ',
				'     ',
				'     ',
				'     ',
				'     ',
				'XX ',
				'XX ',
				' X '
			];
			break;
	}

	for (var col = 0; col < bitmap.length; col++) {
		for (var row = 0; row < bitmap[col].length; row++) {
			if (bitmap[col][row] !== ' ') {
				noStroke();
				rect((row * s), (col * s), s, s);
			}
		}
	}
	popMatrix();
};

var pixelText = function(txt, x, y, s, align) {
	var txt = txt.toUpperCase();
	var space = 0;
	var lineDis = 0;
	if (align === 'center') {
		for (var i = 0; i < txt.length; i++) {
			var c = txt[i];
			if (c !== '\n') {
				drawTxt(c, (space + x) - ((s * 6) * txt.length / 2 - i), lineDis + y, s);
				space += s * 6;
			}
			if (c === '\n') {
				lineDis += s * 9;
				space = 0;
			}
		}
	} else {
		for (var i = 0; i < txt.length; i++) {
			var c = txt[i];
			if (c !== '\n') {
				drawTxt(c, space + x, lineDis + y, s);
				space += s * 6;
			}
			if (c === '\n') {
				lineDis += s * 9;
				space = 0;
			}
		}
	}
};
//}

//player code{

function player() {
	this.x = 340;
	this.y = 559;
	this.spawn = { //players spawn position
		x: 340,
		y: 559,
	};
	this.moving = false; //if the player is moving
	this.velocity = { //players velocity
		x: 0,
		y: 0,
	};
	this.past = { //players past position
		x: 0,
		y: 0,
	};
	this.facing = 1; //direction the player is facing(1 for right, -1 for left)
	this.facing2 = 1; //shall be explained later why i have 2
	this.grav = 0.3; //player gravity
	this.jumped = false; //if the player can jump
	this.airJumped = false; //if the player can double jump
	this.jumpDelay = false; //i use this later so that the jump and double jump dont activate and immediately deplete both jumps
	this.grounded = false; //if the player is on the ground
	this.wasGrounded = false; //if the player was grounded(i shall explain later in detail)
	this.climbing = false; //if the player is climbing
	this.state = 'idle'; //what state the player is in(idle, moving, climbing)
	this.sprite = 0; //which player sprite step to draw
	this.dying = false; //if the player has done an oopsie and is now dying
}

player.prototype.update = function() {
	//updates our past position(this is for collisions)
	this.past.x = this.x;
	this.past.y = this.y;

	//updates player sprite direction(gives it a nice flipping motion when switching directions)
	this.facing = lerp(this.facing, this.facing2, 0.2);

	//applies gravity if the player isnt grounded
	if (!this.grounded) {
		this.velocity.y += this.grav;
	}

	//key interactions
	this.moving = false; //resets this.moving so that the player can return to an idle state if they stop moving
	if (keys[37] || keys[65]) { //if A or left arrow key are pressed, lerp players x velocity to -4, set moving to true, and update the direction the player should be facing to -1(left)
		this.velocity.x = lerp(this.velocity.x, -4, 0.15);
		this.moving = true;
		this.facing2 = -1;
	}
	if (keys[39] || keys[68]) { //if D or right arrow key are pressed, lerp players x velocity to 4, set moving to true, and update the direction the player should be facing to 1(right)
		this.velocity.x = lerp(this.velocity.x, 4, 0.15);
		this.moving = true;
		this.facing2 = 1;
	}
	if (keys[38] || keys[87]) { //if W or up arrow key are pressed then climb/jump depending on what the player should do
		if (this.isClimbing) {
			this.velocity.y = lerp(this.velocity.y, -4, 0.15); //if the player is climbing, simply lerp the y velocity to -4(not as fast as a jump, but not so slow as to be annoying)
		} else {
			//if the player has released the jump key since the last jump then run jump code
			if (!this.jumpDelay) {
				//if the player has not used any of their jumps set the y velocity to -7(jumps about 3 blocks with gravity applied) and update jumped(if the player can use their first jump)
				if (!this.jumped) {
					this.velocity.y = -7;
					this.jumped = true;
				} else {
					//if the player has already jumped once, check if they've jumped twice. if not, set y velocity to -6(less than regular jump but not by much) and update airJumped(if the player can use their second jump)
					if (!this.airJumped) {
						this.velocity.y = -6;
						this.airJumped = true;
					}
				}
			}
		}
		this.jumpDelay = true; //sets jumpDelay to true. this will reset if no jump key is being pressed
	} else {
		//if no jump key is pressed, reset jumpDelay
		this.jumpDelay = false;
		//if the player is also touching vines and isnt on the floor, lerp y velocity to 1(slow desent)
		if (this.isClimbing && !this.grounded) {
			this.velocity.y = lerp(this.velocity.y, 1, 0.15);
		}
	}

	//if the player isnt pressing left or right movement keys then lerp the players x to 0(an object in motion will stay in motion yeah right, its just stopping on its own. i made these physics)
	if (!this.moving) {
		this.velocity.x = lerp(this.velocity.x, 0, 0.5);
	}

	//applies our movement
	this.x += this.velocity.x;
	this.y += this.velocity.y;

	//updates player state(moving, idle, climbing, dying, etc.)
	this.state = 'idle';
	if (this.moving) {
		this.state = 'moving';
	}
	if (this.isClimbing && !this.grounded) {
		this.state = 'climbing';
	}
};

player.prototype.draw = function() {
	this.sprite = floor(frameCount / 10) % 4; //updates which sprite step to draw(changes every 4 frames)
	pushMatrix();
	translate(this.x, this.y);
	scale(this.facing, 1); //scales the horizonal size of the player to match the direction faced
	//loops through the sprite steps of the correct sprite for whichever state the player is in
	switch (this.state) {
		case 'idle':
			switch (this.sprite) {
				case 0:
					image(imgs.idle_1, 0, 0, 40, 40);
					break;
				case 1:
					image(imgs.idle_2, 0, 0, 40, 40);
					break;
				case 2:
					image(imgs.idle_3, 0, 0, 40, 40);
					break;
				case 3:
					image(imgs.idle_4, 0, 0, 40, 40);
					break;
			}
			break;
		case 'moving':
			switch (this.sprite % 4) {
				case 0:
					image(imgs.moving_1, 0, 0, 40, 40);
					break;
				case 1:
					image(imgs.moving_2, 0, 0, 40, 40);
					break;
				case 2:
					image(imgs.moving_3, 0, 0, 40, 40);
					break;
				case 3:
					image(imgs.moving_4, 0, 0, 40, 40);
					break;
			}
			break;
		case 'climbing':
			switch (this.sprite % 4) {
				case 0:
					image(imgs.climbing_1, 0, 0, 40, 40);
					break;
				case 1:
					image(imgs.climbing_2, 0, 0, 40, 40);
					break;
				case 2:
					image(imgs.climbing_3, 0, 0, 40, 40);
					break;
				case 3:
					image(imgs.climbing_4, 0, 0, 40, 40);
					break;
			}
			break;
	}
	popMatrix();
};

var whisper = player.new(); //creates our player(His name is Whisper and he is quite timid)

var death, willDie = false; //death holds the image of when the player dies and willDie holds whether the player will die after this frame is done

//function that kills the player and starts the respawn transition(i had to put this at the end of the world code because it uses draw_world() which isnt defined back in the player code)
function kill_player() {
	whisper.draw(); //draws whisper
	death = get(); //captures the canvas as an image
	//sets the scene to death(transitions only run when the current scene isnt the scene its switching to so i made an extra scene that only shows the moment of death so that the transition will run)
	scene = 'death';
	whisper.dying = true; //if we run this function then whisper is in the process of dying
	transition('game'); //starts our transition back to the game from the death scene
	willDie = false;
}

//camera position(you know what a camera is but if you dont then i'm not explaining)
var cam = {
	x: -whisper.x + width / (2 * zoom),
	y: -whisper.y + height / (1.5 * zoom),
};
//}

//lantern spirit code{
function lantern_spirit(x, y) {
	this.x = x;
	this.y = y;
	//target position
	this.target = {
		x: x,
		y: y,
	};
	//what direction lantern spirit is facing
	this.facing = 1;
	this.facing2 = 1;
}

lantern_spirit.prototype.update = function() {
	//lerps the position towards the target position
	this.x = lerp(this.x, this.target.x, 0.1);
	this.y = lerp(this.y, this.target.y, 0.1);

	//if the target position is too far away from whisper then lerp the target position towards whisper(gives a nice following action without invading personal space too much lol)
	if (dist(this.target.x, this.target.y, whisper.x, whisper.y) > 50) {
		this.target.x = lerp(this.target.x, whisper.x, 0.1);
		this.target.y = lerp(this.target.y, whisper.y, 0.1);
	}

	//updates which way the lantern spirit is facing(towards whisper)
	this.facing2 = (this.x > whisper.x) ? 1 : -1;

	//adds that nice flipping animation when switching directions
	this.facing = lerp(this.facing, this.facing2, 0.07);
};

lantern_spirit.prototype.draw = function() {
	//draws the lantern spirit as well as their glow(no sprites cause i couldnt figure out what a lantern spirit does other than float around)
	pushMatrix();
	translate(this.x, this.y);
	scale(this.facing, 1);
	image(imgs.lantern_spirit_glow, 0, 0, 35, 35);
	image(imgs.lantern_spirit, 0, 0, 20, 20);
	popMatrix();
};


//creates our lantern spirit(her name is hush and she doesnt talk, but she is very nice and loves whisper. dont tell him tho cause things might get awkward)
var hush = lantern_spirit.new(whisper.x - 50, whisper.y);
//}

//world code{
//world data... this is the array that holds ALL the map data. that means block position and type. i did all of this manually, there was no tools(unless a keyboard counts?)
var world_data = [
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaaaaaaaaaaaaaaaaaaaaaaabzzzzzaaaaaaaaazzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaaaaaaaaaaaaaazzzzzaaaaaaaaaaa',
	'aaaaaaaaazzzzzzzaaaaaaaaaaaaaaaazzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaabdzzzzzzaaaaaazzzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzaaaaaaaaaaaaaaazzzzzzzzzzaaaaaaa',
	'aaaaaaaazzzzzzzzzaaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaabddbbbazzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaa',
	'aaaaaazzzzzzzzzzzzaaaaaaaaaaaazzzzzzzzzzzzbaaaaaaaaaaaaaaaaaaaabddbbaaazzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaazzzzzzzzzfzzaaaaaaaaaaaaaaazzzzzzzzzzzzzaaaaa',
	'aaaaaazzzzzzzzzzzzzaaaaaaaaaaazzzzzzzzzzzzbbaaaaaaaaaaaaaaaaaaabddbaaaaazzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaaazzzzzzaazzzzzzaaaaa',
	'aaaaazzzzzzzzzzzzzzaaaaaaaaaaazzzzzzzzzzzzzbbbbbbbbbaazzzzzaaaabddbaaaaaaaaaaaaazzzzzzzzzzzaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaazzzzaaaaa',
	'aaaaazzzzzzzzzezzzzzaaaaaaaaaazzzzzzzzzzzzzbbbbbzzzzzzzzzzzzzabdddaaaaaaaaaaaaaaaazzzzzzzaaaaaaaaaaazzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaazfzaaaaa',
	'aaaaazzzzzzzzaaaezzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzddaaaaaaaaaaaaaaaaaazzzzzaaaaaaaaaaaaaaaazzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaazzzaaaaaaaaaaaaaaaaaa',
	'aaaaaazzzzeaaaaaaezzzzaaaaaazzzzzzzefzzzeezzzzezzeeezzzzgzzzzzddaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaaaaaaazzzaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaeezaaaaaaaazzzzzzaaazzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaazzzzzzzzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaadzzzaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzaaaaaaazzzzzzaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaazzzzzzzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaadzzaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaazzzzeeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaadzzaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaazzaaaaaaaazzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaaaaaaaaaaaaaaaaaaaaaddzzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzdaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaazzzzaaaaadzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaazdzzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzddzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaazzzzzaaaddzeaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaazzdzzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzdzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaazzzzzzzzdzaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaazzzdzzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzdzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaazzzzzzzzdaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaazzzzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaezzzzdzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaazzzzzzzzdzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaazezzzzzfaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaazzzzzzzzdzzaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzaaaazzzzzzzzzzezaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzdbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaazzzzzzzzdzzaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzezaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazdbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaazzzzzzzzdzzzaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzzzzzeezaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazdbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaazzzzzzzzdzzzaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazdbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaazzzzzzzzdzzzzaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzeeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazdbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaazzzzzzzdzzzzaaaaaaaaaaaaaaaaaaaaaaaazzzfzzzzzzzzzzzzzzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazdbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaezzzzzzdzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzdbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaezzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzdbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaezzzzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzdbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaazzeeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzbbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzbbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaaaaaaazzzaaaazzzzaaaaaaaaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaaaaaaazzzzzzzzzzzaaaaaaaaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaaazzzzzzzzaazzzzzzaaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaaaaaazzzzzzzzzzzzzaaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaa',
	'aaaaaaaaaaaazzzzzzzzzzzzzzaaaaaaaaaazzzzzzzzzzzaazzzzzzzaaaaaaaaaaaaaaaazzzzzzzzzzzzzzaaaaaaaaaaaaaaazzzzzzzzzzzzzzzaaaaaaaaaaaaaaaazzzzzzzzzzzzzzaaaaaaaaaaaa',
	'aaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaazzzzzaazzzzzzaazzzzzzzzaaaaaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaaazzzzzzzzzzzzzzzzzaaaaaaaaaaa',
	'aaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaazzzzaaazzzzzzaaazzzzzzzzzaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzddddzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaa',
	'aaaaaaaaazzzzzzzzzzzzzzzzzzzzaazzzzzaaazzzzzaaaazzzzzzzzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzzddddzzzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaaa',
	'aaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzfzaaaazzaaaaaazzzzzzzzzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaazzzzzzzzzzzzzzzzzzzzdddaaaafzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzaaaaazzzzzaaazzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzddaaaaaaaazzzgzzzzzzzzzzzzzzzzzzaaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzdddzddaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaa',
	'aaaaaaazzzzzzzzzzzzzeaaezzzzzzdaaaaaaaaaaaezzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzdddddddddaaaaaaaaazzzzzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaazzzzzzzzzzzzzaaaaezzzzzdaaaaaazzaaaazzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzdddddddaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaazzzzzzzzzzzzzzaaaazzzzzdaaaaaazzzzaaazzzzzzzazzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzddddaaaaaaazzzzzzzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaazzzzzzzzzzzzzzaaaazzzzzdaaaaaazzzzzzzzzzzzzeazzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzdaaaaaaazzzzzzzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaazzzzzzzzzzzzzzaaazzzzzzdaaaaaazzzzzzzzzzzzzaaezzzzzzzzzzaaazzzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzfzaazzzzzzzzzzzgaaaaaaazzzzzzzzzzzzzzzzzzzzzzgaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzgaazzzzzzzaaaaaaaazzzzzzzzzzzeaaazzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzeaaaaaazzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzaaazzzzzzzaaaaaaaazzzzzzzzzzzaaaazzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaazeeaaaaaaaaazzzgzzzzzgaaaaaaaazzzzzzzzzzzzzzzzzzzzzgaaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzaazzzzzzzaaaaaaaaazzzzzzzzzzzaaaazzzzzzaaazzzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaaaaazzzaagzzzzaaaaaaaaagzzzzzzzzzzzzzzzzzzzzaaaaaaaaa',
	'aaaaaaaaazzzzzzzzzzzzazzzzzzzaaaaaaaaaazzzzzzzzzzzaazzzzzzzaaaaazzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaaazzzzaaaazzzgaaaaaaaaaazzzzzzzzzzzzzzzzzzzgaaaaaaaaa',
	'aaaaaaaaazzzzzzzzzzzzazzzzzzaaaaaaaaaaazzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaazzzzzzaaaagzzaaaaaaaaaaagzzzzzzzzzzzzzzzzzzaaaaaaaaaa',
	'aaaaaaaaaazzzzzzzzzzzazzzzzzaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaezzzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaazzzzzzzzaaaagzaaaaaaaaaaaagzzzzzzzzzzzzzzzzgaaaaaaaaaa',
	'aaaaaaaaaaazzzzzzzzzzazzzzzaaaaaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaaaaaaaaaeezzzzzzzzzzzzzzaaaaaaaaaaaaaaaazzzzzzzzzaaaaaaaaaaaaaaaaaaaggzzzzzzzzzzzzggaaaaaaaaaaa',
	'aaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaaaaaaaezzzzzzzzzzzaaaaaaaaaaaaaaaaaazzzzzzzzzaaaaaaaaaaaaaaaaaaaaagggzzzzzzgggaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaagzzzzgaaaaaaaaaaaaaaaaaaaaaaaazzzzzzaaaaaaaaaaaaaaaaaaaaaaaazzzzzzaaaaaaaaaaaaaaaaaaaaaaaazzzzzzaaaaaaaaaaaaaaaaaaaaaaaaggggggaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaddaaaaaaaaaaaaaaaaaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaddaaaaaaaaaaaaaaaaaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaddaaaaaaaaaaaaaaaaaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaddaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaddaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaaaaaaaaazddzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaazzzzzzzzzaaaaaaaaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaaaaaaaadzzzddzzzzaaaaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaaaaaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaaaaaaaddzzzzdzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaa',
	'aaaaaaaaaaaazzzzzzzzzzzzzzaaaaaaaaaaaaaaaazzzzzzzzzzzzzzaaaaaaaaaaaaaaaaddddzzzdzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaazzzzzzzzzzzzzzaaaaaaaaaaaa',
	'aaaaaaaaaaazzzczzzzzzzzczzzaaaaaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaaaaaaaaaddddddddaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaaaaaa',
	'aaaaaaaaaaccccccczzzzcccccccaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaaaddddddaaaaaazzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaa',
	'aaaaaaaaazzzzcczzzzzzzzcczzzzaaaaaaaaaazzzzczzzzzzzzzzczzzzaaaaaaaaaadddddaaazzzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaa',
	'aaaaaaaaazzzzzczzzzzzzzczzzzzaaaaaaaaaazzzcccccccccccccczzzaaaaaaaaaazddaaaazzzzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzczzzzzzzzzzczzzzzaaaaaaaazzdaaaazzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaaaaazzzzzzzzzzzzzzaaazzzzzaaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzdaaazzzzzzaazzzzzzzzaaaaaaaaaddddddaaaaaaaaaaazzzzaaaaaaaazzzzzzzzzzzzaaaaaazzzzaaaaaaaa',
	'aaaaaaazzczzzzczzzzzzzzczzzzczzaaaaaazzzzzzzzzczzzzczzzzzzzzzaaaaaazzzdaaazzzzzaaaaazzzzzzzaaaaaadddddddddddaaaaaaaazzzzzaaaaaazzzzzzzzzzzzzdaaaaazzzzzaaaaaaa',
	'aaaaaaazzczzzzczzzzzzzzczzzzczzaaaaaazzzzzzzzzczzzzczzzzzzzzzaaaaaazzzzaaazzzzzaaaaaaazzzzzzaaaazzzdddzzzdddzzaaaaazzzzzzaaaaaazzzzzzzzzzzzzdaaaazzzzzzaaaaaaa',
	'aaaaaaaccccddcccccccccccccccczzaaaaaazzzzzzzzcczzzzcczzzzzzzzaaaaaazzzzaaazzzzzzaaaaaaaazzzzzzzzzzzzddzzzddzzzzaaazzzzzzzaaaaaazzzzzzzzzzzzzddaaazzzzzzaaaaaaa',
	'aaaaaaazzzzddzcczzzzzzcczzzzzzzaaaaaazzzzcccccccccccccccczzzzaaaaaazzzzaaazzzzzzzzaaaaaaaazzzzzzzzzzzdzzzdzzzzzdddzzzzzzzaaaaaazzzzzzzzzzzzzzddaazzzzzzaaaaaaa',
	'aaaaaaazzzzzdzczzzzzzzzzzzzzzzzaaaaaazzzzzcccczzzzzzcccczzzzzaaaaaazzzzaaazzzzzzzzzzaaaaaaaaaaaazzzzzdzzzdzzzzzzddzzzzzzzaaaaaazzzzzzzzzzzzzzzdazzzzzzzaaaaaaa',
	'aaaaaaaazzzzdzczzzzzzzzzzzzzzzaaaaaaaazzzzzcczzzzzzzzcczzzzzaaaaaaaazzzzaaagzzzzzzzzzaaaaaaaaaaaazzzzdzzzdzzzzzzzdzzzzzzaaaaaaaazzzzzzzzzzzzzzddzzzzzzaaaaaaaa',
	'aaaaaaaazzzzdzczzzzzzzzzzzzzzzaaaaaaaazzzzzzczzzzzzzzczzzzzzaaaaaaaazzzzzaaaazzzzzzzzzaaaaaaaaaaaazzzzzzzdzzzzzzzdzzzzzzaaaaaaaazzzzzzzzzzzzzzddzzzzzzaaaaaaaa',
	'aaaaaaaazzzzzzczzzzzzzzzzzzzzaaaaaaaaazzzzzzczzzzzzzzczzzzzaaaaaaaaazzzzzzaaaaagzzzzzzzaaaaaaaaaaazzzzzzzzzzzzzzzdzzzzzaaaaaaaaazzzzzzzzzzzzzzdzzzzzzaaaaaaaaa',
	'aaaaaaaaazzzzzczzzzzzzzczzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaaazzzzzzaaaaazzzzzzzzaaaaaaaaaaazzzzzzzzzzzzzzdzzzzzaaaaaaaaaazzzzzzzzzzzzzdzzzzzzaaaaaaaaa',
	'aaaaaaaaazzzzzczzzzzzzzczzzzaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaaazzzzzzzzaaazzzzzzzzaaaaaaaaaaagzzzzzzzzzzzzzdzzzzaaaaaaaaaaazzzzzzzzzzzzzzzzzzzaaaaaaaaaa',
	'aaaaaaaaaazzzzcczzzzzzcczzzzaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaaagzzzzzzzzzzzzzzzzzaaaaaaaaaaazzzzzzzzzzzzzzzzzzzaaaaaaaaaa',
	'aaaaaaaaaaacccccczzzzccccccaaaaaaaaaaaaaaezzzzzzzzzzzzzzzzaaaaaaaaaaaaagzzzzzzzzzzzzzzzaaaaaaaaaaaaaaggzzzzzzzzzzzzzzaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaa',
	'aaaaaaaaaaaaaacczzzzzzccaaaaaaaaaaaaaaaaaaaeezzzzzzzzzzzzzaaaaaaaaaaaaaaazzzzzzzzzzfzaaaaaaaaaaaaaaaaaagggzzzzzzzzzaaaaaaaaaaaaazzzzzzzczzzzzzzczzaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaczzzzzzzzcaaaaaaaaaaaaaaaaaaaaaaezzzzzzzzzzaaaaaaaaaaaaaaaaaaazzzzzzaaaaaaaaaaaaaaaaaaaaaaaazzzzzzaaaaaaaaaaaaaaazzzzzzzccgzzzzzgccaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaczzzzzzzzcaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaaadzzzdaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaczzzzzzzzcaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaadddaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaczzzzzzzzcaaaaaaaaaaaaaaaaaaaaaaaaaazzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaadddaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaacczzzzzzccaaaaaaaaaaaaaaaaaaaaaaaaazzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaadddaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaacccczzccccaaaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaadddaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaacczzzzzzccaaaaaaaaaaaaaaaaaaaaaaazzzzeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaaaaaaaaaadddaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaa',
	'aaaaaaaaaaaaaaczzzzzzzzcaaaaaaaaaaaaaaaaaaaaaazzzzzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaazzzzzzaaaaaaaaaaaaazddzzaaaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaa',
	'aaaaaaaaaaaaaaczzzzzzzzcaaaaaaaaaaaaaaaaaaaazzzzzzeaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaaaaaaaazzzzzzzzzzaazzzzzzzaaaaaaaaaaazzzzddzzzzaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzaaaaaaaaa',
	'aaaaaaaaaaaaazczzzzzzzzczaaaaaaaaaaaaaaaaaazzzzzzzaaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzaaaaaaaaaaazzzzzzdzzzzzaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaaa',
	'aaaaaaaaaaaazzczzzzzzzzczzaaaaaaaaaaaaaaaazzzzzzzeaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzaaaaaaaaaaazzzzzzzdzzzzzzaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaaaaaazzzzzzzzzzzzczzzaaaaaaaaaaaaaazzzzzzzzaaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzaaaaaaaaaaazzzzzzzzdzzzzzzzaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaa',
	'aaaaaaaaaazzzzcczzzzzzccczzzzaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzaaaaaaaaaaazzzzzzzzzdzzzzzzzzaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaa',
	'aaaaaaaaacczzccccccccccccczzzzzzzzzzzzzzzzzzzzzzaaaaaaaadddaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaaazzzzzzzzzzdzzzzzzzzzaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaa',
	'aaaaaaaaazzzzzcczzzzzzccczzzzzzzzfzzzzzzzzzzzzzaaaaaaddddddaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaazzzzzzzzzzzzdaaaaaaaaaaaaaaazzzzzzzzzzdzzzzzzzzzaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaa',
	'aaaaaaaazzzzzzczzzzzzzzczzzzzzzzaaazzzzzzzzzzzaaaaazzzddddzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaaazzzzzzzzzzdzzzzaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaa',
	'aaaaaaaazzzzzzczzzzzzzzzzzzzzzzaaaaazzzzzzzzaaaaaazzzzzdddzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzaaaaazzzzzzzdzzzzzzaaaaaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzaaaa',
	'aaaaaaazzzzzzzczzzzzzzzzzzzzzzzaaaaazzzzzzzaaaaaazzzzzzzddzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzccaaaaazzzzzzzzzzzzaaaaaazzzzaaaaaazzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzhzzaaaa',
	'aaaaaaazzzzzzzczzzzzzzzczzzzzzzaaaaaazzzzzzaaaazzzzzzzzzddzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzzaaazzzzzzcczzzaaaaazzzzzzzzzaaaaaazzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzczzaaaa',
	'aaaaaaazzzzzzzczzzzzzzzczzzzzzzaaaaaazzzzzzdaazzzzzzzzzzzdzzzaaaaaazzzzzzzzzzzzzzzzzzzzzfzzzzzzzzzzzzzcczzzzzzaaaaazzzzzzzaaaaazzzzzzzzzzzddzzzzzzzzzzzzzaaaaaaazzzzzccccccccccccccccccccaaaa',
	'aaaaaaazzzzzzzczzzzzzzzczzzzzzzaaaaaazzzzzzdddzzzzzzzzzzzdzzzaaaaaazzzzzzzzazzzzzzzzeeaaaaazzzzzzzzzzzcczzzzzzzzzaaaaazzzzaaaaazzzzzzzzzzzddzaaaaazzzzzaaaaaaaaaaazzzcccccccccccccccccccaaaaa',
	'aaaaaaazzzzzzccczzzzzzccczzzzzzaaaaaazzzzzzddzzzzzzzzzzzzdzzzaaaaaazzzzzzzzaazzzzzzzaaaaaaaaazzzzzzzzzcczzzzzzzzzzzzaaazzzaaaaazzzzzzzzzzzdzzzzaaaaaazzaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaa',
	'aaaaaaaacczzcccccccddcccccccddaaaaaaaazzzzzddzzzzzzzzzzzzdzzaaaaaaaazzzzzzzaazzzzzeaaaaaaaaaaaazzzzzzzcczzzzzzzzzzzzzzzzzaaaaaaazzzzzzzzzzdzzzzzzzaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzzzaaaaaa',
	'aaaaaaaazzzzzccczzzddzccczzzddaaaaaaaazzzzzdzzzzzzzzzzzzzdzzaaaaaaaazzzzzzzaaazzzeaaaaaaaaaaaaaaazzzzzcczzzzzzzzzzzzzzzzzaaaaaaazzzzzzzzzzdzzzzzzzzzzzaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzeaaaaaa',
	'aaaaaaaazzzzzzczzzzdzzzczzzzdaaaaaaaaazzzzzdzzzzzzzzzzzzzzzaaaaaaaaazzzzzzzaaazzzaaaaaaaaaaaaaaaaazzzzcczzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzdzzzzzzzzzzaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaaaazzzzzzzzzzdzzzczzzzdaaaaaaaaaazzzzdzzzzzzzzzzzzzzzaaaaaaaaaazzzzzaaaazzzaaaaaaaaaaaaaaaaazzzzcczzzzzzzzzzzzzzaaaaaaaaaaazzzzzzzzzdzzzzzzzzzzaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaaaazzzzzzzzzzdzzzczzzzaaaaaaaaaaazzzzdzzzzzzzzzzzzzzaaaaaaaaaazzzzzzaaaazzaaaaaaaaaaaaaaaaaaazzzcczzzzzzzzczzzaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaaezzzzzzzzzzzzzzzaaaaaaaa',
	'aaaaaaaaaazzzzczzzzzzzzzzzzzaaaaaaaaaaaazzzdzzzzzzzzzzzzzzaaaaaaaaaazzzzzaaaaazzaaaaaaaaaaaaaaaaaaazzzcczzzzzzzccaaaaaaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaa',
	'aaaaaaaaaaazzzczzzzzzzzzzzzaaaaaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaaaaazzzzzaaaaaazzaaaaaaaaaaaaaaaaaaazzzcczzzzzzaaaaazaaaaaaaaaaaaaaaeezzzzzzzzzzzzeeaaaaaaaaaaaaaaaaaaaaaaaezzzzzaaaaaaaaaaaaa',
	'aaaaaaaaaaaaazczzzzzzzzczaaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaazzzzaaaaaaazzaaaaaaaaaaaaaaaaaaaazzcczzzzaaaaczzzaaaaaaaaaaaaaaaaaeeezzzzzzezeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaazzzzzzaaaaaaaaaaaaaaaaaaaaaaazzzzzzzaaaaaaaaaaaaaazzzzaaaaaaaazzaaaaaaaaaaaaaaaaaaaazzcczzzzzzzzczzzaaaaaaaaaaaaaaaaaaaaeeeeeeaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaazzzzaaaaaaaaazzaaaaaaaaaaaaaaaaaaaazzccaazzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzaaaaaaaaaaaaaaazzzzaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaazzccaaaaazzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzaaaaaaaaaaaaaazzzzaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaazzcczzzaaaaazzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaazzzzaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaazzcczzzzzzaaaaazzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzaaaaaaaaaaaaazzzzaaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaazzcczzzzzzzzzaaazzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaazzzaaaaaaaaaaaazzzzaaaaaaaaaaaaaazzaaaaaaaaaaaaaaaaaaaazzcczzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaaaaaazzzzzzzaaaaaaaazzzzaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaaaazzcczzzzzzzzzzzzzzzzaaaaaaaaaaaaaaaaazzzzaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaaaaaaaazzzzzzzzzzaaazzzzzzaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaaaazzcczzzzzzzzaaaaaazzaaaaaaaaaaaaaazzzzzzzzzzaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaaaaaaazzzzzzzzzzzdddzzzzzaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaaaazzcczzzzzaaaaazzaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaa',
	'aaaaaaaaaaaazzzzzzzzzzzzzzaaaaaaaaaaaaaaaazzzzzzzzzzzzzddzzzzzaaaaaaaaaazzzzzzzzzzzzzzaaaaaaaaaaaaaazzcczzaaaaacczzzzaaaaaaaaaaaaaaazzzzzzzzzzzzzzaaaaaaaaaaaa',
	'aaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaaaaaaaaazzzzzzzzzzzzzzddzzzzaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaaaaaaaazzccdaaazzzcczzzzzaaaaaaaaaaaaazzzzzzzzzzzzzzzzaaaaaaaaaaa',
	'aaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaaazzzzzzzzzzzzzzzzdzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaaaazzccdzzzzzzcczzzzzaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaa',
	'aaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzdzzzaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaaazzzccdzzzzzzcczzzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaa',
	'aaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzdzzzaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaaazzzccdzaazzzcczzzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzdzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzccdzaaaaacczzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzdzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzccdzzzzaacczzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaa',
	'aaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzdzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzccdzzzzzzcczzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzdzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzccdzzzzaacczzzzzzzzzaaaazzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzdzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzccdzaaaaacczzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzccdaaaddzcczzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzccddddzzzcczzzzzzzzzaaaazzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzzzzzzzzzzzzaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzcczzddzzzzczzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaazzzzcczzzdzzzzzzzzzzzzaaaaaaaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaa',
	'aaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzzzaazzzzzzzzzzzzzzzzzzzzzzaaaaaaaaagzzzzzzzzzzzzzzzzzzzzaaaaaaaaazzzzczzzzdzzzzzzzzzzzaaaaaaaaazzzzzzzzzzzzzzzzzzzzzaaaaaaaaa',
	'aaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzzzaaaaaaaaaazzzzzzzzdzzzzzzzzzzzaaaaaaaaaazzzzzzzzzzzzzzzzzzzeaaaaaaaaa',
	'aaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaaagzzzzzzzzzzzzzzzzzzaaaaaaaaaaazzzzzzzzdzzzczzzzzzaaaaaaaaaaazzzzzzzzzzzzzzzzzzzaaaaaaaaaa',
	'aaaaaaaaaazzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzaaaaaaaaaaaagzzzzzzzzzzzzzzzzgaaaaaaaaaaaazzzzzzzzzzzcczzzzzaaaaaaaaaaaazzzzzzzzzzzzzzzzzzaaaaaaaaaa',
	'aaaaaaaaaaazzzzzzzzzzzzzzzzzezzeeeezzzeeezzzzzzzzzzzzzzzzaaaaaaaaaaaaaaggzzzzzzzzzzzzzgaaaaaaaaaaaaaazzczzzzzzzcczzzzaaaaaaaaaaaaaaezzzzzzzzzzzzzzzaaaaaaaaaaa',
	'aaaaaaaaaaaaazzzzzzzzzzzeaaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaaaaaaaggzzzzzzzzgzaaaaaaaaaaaaaaaaaaczzzzzzzcczzaaaaaaaaaaaaaaaaaazzzzzzzzzzzzaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaazzzzzzaaaaaaaaaaaaaaaaaaaaaaaazzzfzzaaaaaaaaaaaaaaaaaaaaaaaaggzzgzaaaaaaaaaaaaaaaaaaaaaaaazzzzzcaaaaaaaaaaaaaaaaaaaaaaaaezzfzzaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
	'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
];

//holds all of our solid blocks(that way we arent wasting time running empty blocks when they dont do anything)
var blocks = [];


//holds all of our empty blocks(i know i just said they dont do anything but they do effect shadows)
var empty_blocks = [];

function block(x, y, collide_type, block_image, active) {
	this.x = x;
	this.y = y;
	this.visual = block_image; //what type of block it is
	this.collide_type = collide_type; //what type of collisions this block has(solid, vines, spike, checkpoint, etc.)
	this.resolvedCollision = null; //used for achieving nearly perfect collisions(i say nearly cause i still havent achieved perfection with them much to my disappointement)
	this.direction = floor(random(2)) * 2 - 1; //flips the block to add variety
	this.active = active; //if the block is activated(only used for murmurstones)
	this.shadow = 0; //block depth(distance from an empty block. for that nice cave like shading)
	this.shadow2 = 0; //distance from Hush(cause duh, lanterns have light)
}

block.prototype.draw = function() {
	//updates distance from Hush
	this.shadow2 = dist(this.x, this.y, hush.x, hush.y) - 200;
	//draws the correct block visual and the block location as well as drawing shadows on blocks that can have them(not mushrooms, vines, or crystals)
	pushMatrix();
	translate(this.x, this.y);
	scale(this.direction, 1);
	switch (this.visual) {
		case 'stone':
			image(imgs.stone, 0, 0, 40, 40);
			rectMode(CENTER);
			fill(0, this.shadow + this.shadow2);
			rect(0, 0, 40, 40);
			rectMode(CORNER);
			break;
		case 'mossy stone':
			image(imgs.mossy_stone, 0, 0, 40, 40);
			rectMode(CENTER);
			fill(0, this.shadow + this.shadow2);
			rect(0, 0, 40, 40);
			rectMode(CORNER);
			break;
		case 'brick':
			image(imgs.brick, 0, 0, 40, 40);
			rectMode(CENTER);
			fill(0, this.shadow + this.shadow2);
			rect(0, 0, 40, 40);
			rectMode(CORNER);
			break;
		case 'vines':
			image(imgs.vines, 0, 0, 40, 40);
			break;
		case 'shroom':
			image(imgs.shroom, 0, 0, 40, 40);
			break;
		case 'sharp crystal':
			image(imgs.crystal_sharp, 0, 0, 40, 40);
			break;
		case 'checkpoint':
			if (this.active) {
				image(imgs.murmurstone_active, 0, 0, 40, 40);
			} else {
				image(imgs.murmurstone_inactive, 0, 0, 40, 40);
			}
			rectMode(CENTER);
			fill(0, this.shadow + this.shadow2);
			rect(0, 0, 40, 40);
			rectMode(CORNER);
			break;
		case 'crown':
			image(imgs.crown, 0, sin(frameCount / 3) * 5, 40, 40);
			break;
	}
	popMatrix();
};

block.prototype.update = function() {
	//applies the correct block collision
	switch (this.collide_type) {
		/**
		 * solid blocks. the next 33 lines took about 8 hours. i redid this too many times to count. if not for my mother i would have gone mad.
		 * however, once completed, i can say the result is satisfactory(not perfect tho, there are still some things that are a little buggy)
		 **/
		case 'solid':
			/** 
			handles collision from one block's perspective
			checks overlap, then resolves x or y collisions 
			**/
			this.resolvedCollision = false;
			//checks if the player is grounded and updates the grounded state appropriately(so the player doesnt snag on the ground)
			if (d(whisper.x, this.x) < 40 && d(whisper.y, this.y) < 42 && whisper.past.y + 40 <= this.y) {
				whisper.grounded = true;
			}
			//check overlap with player
			if (d(whisper.x, this.x) < 30 && d(whisper.y, this.y) < 40) {

				//resolve x collision (left or right)
				if (whisper.past.x + 30 <= this.x || whisper.past.x >= this.x + 30) {
					whisper.velocity.x = 0;
					whisper.x = (whisper.past.x < this.x) ? this.x - 30 : this.x + 30;
					this.resolvedCollision = true;
				}

				//resolve y collision (top), only if x wasnt already handled
				if (whisper.past.y + 40 <= this.y && !this.resolvedCollision) {
					whisper.jumped = false;
					whisper.airJumped = false;
					whisper.velocity.y = 0;
					whisper.y = this.y - 40;
				}

				//resolve y collision (bottom), also only if x wasnt already handled
				if (whisper.past.y >= this.y + 40 && !this.resolvedCollision) {
					whisper.velocity.y = 0;
					whisper.y = this.y + 40;
				}
			}
			break;
			//the rest of the collisions were pretty easy lol
		case 'vines':
			//check overlap with player
			if (d(whisper.x, this.x) < 30 && d(whisper.y, this.y) < 40) {
				whisper.isClimbing = true;
				whisper.airJumped = false;
			}
			break;
		case 'kill':
			//check overlap with player
			if (d(whisper.x, this.x) < 30 && d(whisper.y, this.y) < 40) {
				willDie = true;
			}
			break;
		case 'crown':
			//check overlap with player
			if (d(whisper.x, this.x) < 30 && d(whisper.y, this.y) < 40) {
				//run that outro story!
				if (scene === tran.sc2) {
					transition('outro');
				}
			}
			break;
		case 'checkpoint':
			//if player spawn is this checkpoint, then this checkpoint is the active checkpoint
			if (whisper.spawn.x === this.x && whisper.spawn.y === this.y) {
				this.active = true;
			} else {
				this.active = false;
			}
			//check overlap with player
			if (d(whisper.x, this.x) < 30 && d(whisper.y, this.y) < 40) {
				//set player spawn position
				whisper.spawn.x = this.x;
				whisper.spawn.y = this.y;
			}
			break;
	}
};

//takes our world_data and makes it a world
for (var y = 0; y < world_data.length; y++) {
	var row = world_data[y];
	for (var x = 0; x < row.length; x++) {
		if (row[x] !== '0') {
			switch (row[x]) {
				case 'a':
					blocks.push(block.new(x * 40, y * 40, 'solid', 'stone', false));
					break;
				case 'b':
					blocks.push(block.new(x * 40, y * 40, 'solid', 'mossy stone', false));
					break;
				case 'c':
					blocks.push(block.new(x * 40, y * 40, 'solid', 'brick', false));
					break;
				case 'd':
					blocks.push(block.new(x * 40, y * 40, 'vines', 'vines', false));
					break;
				case 'e':
					blocks.push(block.new(x * 40, y * 40, 'none', 'shroom', false));
					break;
				case 'f':
					blocks.push(block.new(x * 40, y * 40, 'checkpoint', 'checkpoint', false));
					break;
				case 'g':
					blocks.push(block.new(x * 40, y * 40, 'kill', 'sharp crystal', false));
					break;
				case 'h':
					blocks.push(block.new(x * 40, y * 40, 'crown', 'crown', false));
					break;
				case 'z':
					empty_blocks.push({
						x: x * 40,
						y: y * 40
					});
					break;
			}
		}
	}
}

//how many shadows have been loaded
var shadows_loaded = 0;

/**
 * function that sets the shadows for each block based on its distance from the nearest empty block
 * this 100% could be more effecient but my brain was fried when i did this and i'm not all that great when it comes to arrays
 **/
function set_shadows() {
	if (shadows_loaded < blocks.length) {
		var closest = Infinity;
		for (var j = 0; j < empty_blocks.length; j++) {
			var distance_to_empty = dist(blocks[shadows_loaded].x, blocks[shadows_loaded].y, empty_blocks[j].x, empty_blocks[j].y);
			if (distance_to_empty < closest) {
				closest = distance_to_empty;
			}
		}
		blocks[shadows_loaded].shadow = closest * 1.5;
		shadows_loaded++;
	}
}


//draws our world(and updates the blocks/runs their collisions)
function draw_world(updateBlocks) {
	//resets whispers climbing status
	whisper.isClimbing = false;
	//resets whispers grounded status
	whisper.grounded = false;
	//runs the collisions/visuals for each block with a distance to the player of less than a thousand
	for (var i = 0; i < blocks.length; i++) {
		if (d(blocks[i].x, whisper.x) < 400 && d(blocks[i].y, whisper.y) < 400) {
			blocks[i].draw();
			if (updateBlocks) {
				blocks[i].update();
			}
		}
	}
}
//}

//tutorial code{
//tutorial message data(the message and its position)
var messages = [{
		message: '  WAD OR\nARROW KEYS\nTO MOVE',
		x: 400,
		y: 430
	},
	{
		message: 'touch a murmurstone to activate it.\nyou respawn here if you die.\n   only one murmurstone\ncan be active at a time.',
		x: 1865,
		y: 420
	},
	{
		message: '   dont touch\ndamper crystals',
		x: 2332,
		y: 450
	},
	{
		message: 'you can climb vines',
		x: 2532,
		y: 350
	},
	{
		message: '      you can jump twice\n       before landing.  \n  walking off an edge  \ndoes not count as a jump.',
		x: 3400,
		y: 450
	},
];

//function that draws the tutorial messages(i've never done a game with a tutorial before so i didnt try to go crazy with my first one)
function tutorial() {
	for (var i = 0; i < messages.length; i++) {
		fill(255);
		pixelText(messages[i].message, messages[i].x, messages[i].y, 2, 'center');
	}
}
//}

//button code{
//all code is by me but it is reused since i didnt see the need to make a whole new button when i have one that works just fine(only changes are the button visuals)
function button(x, y, w, h, sc) {
	var r; //button size offset
	if (d(mouseX, x) < w / 2 && d(mouseY, y) < h / 2) {
		//if the mouse is clicked while over the button then start a transition to the desired scene
		if (clicked) {
			transition(sc);
		}
		//if the mouse is over the button then set the offset to 2(results in a little button hover indicator)
		r = 2;
	} else {
		//if the mouse isnt over the button then set the offset to 0
		r = 0;
	}
	//draws our button image(only one button in the whole game. idk why i didnt just get rid of sc since its only ever switching to 'game')
	image(imgs.start_button, x, y, w + r * 2, h + r * 2);
}

//}

//story code{
//holds our story data for the intro story(story progress, story lines, etc.)
var story = {
	opacity: 0, //opacity
	fade: 0, //fading in or out?
	prog: 0,
	pressed: false,
	lines: [
		'long ago, deep underground,',
		'there were many voices.',
		'whisper was quieter than the rest.',
		'always listening, never heard.',
		'but one day, he heard a legend.',
		'of a crown left behind in silence.',
		'the crown of the silent monarch.',
		'they say it holds the voice of the forgotten.',
		'and so, with his only friend,',
		'a lantern spirit named hush,',
		'whisper set out into the dark.',
		'to find the crown.',
		'to find his voice.'
	],
	outro_lines: [
		'as whisper reached for the crown,',
		'a hush fell deeper than before.',
		'no rumble, no echo only stillness.',
		'but in that silence, something stirred.',
		'not a sound, but a knowing.',
		'the thoughts were not his…',
		'yet they fit like memories.',
		'ancient, quiet, patient.',
		'they say the voice holds no sound of its own,   ',
		'only the echoes of those...',
		'who dared to speak softly.',
		'it does not shout. it listens.  ',
		'and in its silence,',
		'it reflects all who seek it.',
		'the voice of the forgotten...  ',
		'a power not given, but realized.',
		'the end'
	],
};
//}

//scenes{
//runs the intro(my favorite intro ngl. finally i have more than just letters)
function intro() {
	//while the intro is running set some shadows(if i set them all during the loading scene it would take SO long.)
	for (var i = 0; i < 4; i++) {
		set_shadows();
	}
	background(0, 0, 0);
	image(imgs.logo, 300, 300);
	fill(255);
	pixelText('Presents...', 300, 420, 2, 'center');
	if (tran.opacity < -1000) {
		transition('story');
	}
}

function story_intro() {
	for (var i = 0; i < 4; i++) {
		set_shadows();
	}
	if (keys[32] && !story.pressed) {
		if (story.prog < story.lines.length - 1) {
			story.fade = 5;
			story.opacity = 0;
			story.pressed = true;
		} else {
			transition('menu');
		}
	} else {
		story.pressed = false;
	}
	if (keys[83]) {
		if (scene === tran.sc2) {
			transition('menu');
		}
	}
	background(0, 0, 0);
	fill(255);
	stroke(255);
	if (story.prog === 0) {
		pixelText('press space to continue', 300, 500, 2, 'center');
		pixelText('press s to skip', 300, 520, 2, 'center');
	}
	pixelText(story.lines[story.prog], 300, 300, 2, 'center');
	fill(0, story.opacity);
	noStroke();
	rect(0, 0, 602, 602);
	story.opacity += story.fade;
	if (story.opacity >= 255) {
		story.prog++;
		story.opacity = 254;
		story.fade = -5;
	}
}

function story_outro() {
	for (var i = 0; i < 4; i++) {
		set_shadows();
	}
	if (keys[32] && !story.pressed) {
		if (story.prog < story.outro_lines.length - 1) {
			story.fade = 5;
			story.opacity = 0;
			story.pressed = true;
		}
	} else {
		story.pressed = false;
	}
	if (keys[83]) {
	    story.prog = story.outro_lines.length;
	}
	background(0, 0, 0);
	fill(255);
	stroke(255);
	if (story.prog === 0) {
		pixelText('press space to continue', 300, 500, 2, 'center');
		pixelText('press s to skip', 300, 520, 2, 'center');
	}
	pixelText(story.outro_lines[story.prog], 300, 300, 2, 'center');
	fill(0, story.opacity);
	noStroke();
	rect(0, 0, 602, 602);
	story.opacity += story.fade;
	if (story.opacity >= 255) {
		story.prog++;
		story.opacity = 254;
		story.fade = -5;
	}
}

//loads all them images(except for the title text and intro image)
function load() {
	if (curLoad < Object.keys(imgs).length) {
		for (var i = 0; i < 50; i++) {
			set_shadows();
		}
		background(255, 0);
		var img = imgs[Object.keys(imgs)[curLoad]];
		pixel_art(img.d);
		imgs[Object.keys(imgs)[curLoad]] = get(0, 0, img.w, img.h);
		background(0, 0, 0, 0);
		curLoad++;
		if (curLoad === Object.keys(imgs).length) {
			transition('intro');
		}
	}
	background(0);
	fill(255);
	pixelText('Loading...', 300, 450, 2, 'center');
}

//draws the menu
function menu() {
	for (var i = 0; i < 20; i++) {
		set_shadows();
	}
	background(0, 0, 0);
	pushMatrix();
	scale(zoom);
	translate(cam.x, cam.y);
	draw_world(false);
	whisper.draw();
	hush.draw();
	popMatrix();
	image(imgs.title_text, 290, 115);
	button(300, 500, 152, 52, 'game');
}

//runs the game
function game() {
	for (var i = 0; i < 4; i++) {
		set_shadows();
	}
	if (!whisper.dying) {
		cam.x = lerp(cam.x, -whisper.x + width / (2 * zoom), 0.1);
		cam.y = lerp(cam.y, -whisper.y + height / (2 * zoom), 0.1);
	}
	background(0, 0, 0);
	pushMatrix();
	scale(zoom);
	translate(cam.x, cam.y);
	draw_world(true);
	tutorial();
	whisper.draw();
	hush.draw();
	popMatrix();
	whisper.update();
	hush.update();
	if (willDie) {
		kill_player();
	}
}
//}

function draw() {
	switch (scene) {
		case 'load':
			load();
			break;
		case 'intro':
			intro();
			break;
		case 'story':
			story_intro();
			break;
		case 'outro':
			story_outro();
			break;
		case 'menu':
			menu();
			break;
		case 'game':
			game();
			break;
		case 'death':
			image(death, 300, 300);
			break;
	}
	fill(0, tran.opacity);
	noStroke();
	rect(0, 0, 602, 602);
	tran.opacity += tran.fade;
	if (tran.opacity >= 255) {
		if (scene !== tran.sc2) {
			whisper.x = whisper.spawn.x;
			whisper.y = whisper.spawn.y;
			whisper.dying = false;
			scene = tran.sc2;
		}
		tran.fade = -10;
	}
	if (tran.sc2 === 'outro' && scene !== 'outro') {
		story.prog = 0;
	}
	clicked = false;
}
random();

function mouseClicked() {
	clicked = true;
}

/**
 * Meta Music Maker: (Previously Music Synthesizer )
 * 
 * The moment I saw sound enabled, I knew I had to do this
 * This is far from finished, but I hope you enjoy
 * 
 * I hope to some day use this program to put music in my game
 * https://www.khanacademy.org/computer-programming/space-journey-0309pr/5922406678921216
 * 
 * currently the program is studio phase. So you can save your song and play it back later.
 * 
 * Meta Music Player is in Alpha. Get it here: https://www.khanacademy.org/computer-programming/meta-music-player/5679387804647424
 * If you have bugs using Meta Music Player in your program please report them!
 * 
 * Click to start or stop music (thanks @psp09ful for suggestion)
 * 
 * Author: Y H
 * Date: Feb 27, 2015
 * 
 * Scroll down to choose a song or create meta-sounds.
 * 
 */
 
 /* CHANGE LOG
 * 
 * Sep 27, 2020
 * 
 * Added heavyBeat, rockBeat
 * 
 * Sep 25, 2020
 * 
 * Added coolBeat
 * 
 * Aug 3, 2017
 * 
 * Fixed bug that broke the program
 * 
 * -------
 * 
 * Added the ability to create and use custom sound packs
 * Added the ability to choose the beats per minute
 * Included new song
 * Added beat resolution
 * Added song length setting
 * Added track visualization
 * Added note selection
 * Added 20 track selector
 * Added track browsing via right and left arrow keys
 * Added note display when note is struck
 * Added note presence on tracks
 * Added Song export ability. Exports a note array that you can copy paste into a spinoff
 */ // CHANGE LOG
 
frameRate(30); // force lower minimum framerate 
// (system will automatically choose optimal framerate to match notes per second)
//==============================================================================================
// Choose a Song
//==============================================================================================
var defaultResolution = 4;
var defaultTrackLength = 32;
var defaultBPM = 120;
var defaultArtist = "Unknown";
var defaultAlbum = "M M M";
var DEBUG = false;

// var song = "rockSong"; // leave blank for empty song or choose a song name from the songs object
var song = "funkySong"; // leave blank for empty song or choose a song name from the songs object
//==============================================================================================
// Music Happens Here
//==============================================================================================
var gSongs = {};

    /* 
    Note Format:
    
    single note: "note"
    multiple notes: "note", "note"
    repeat note: "note:<times to repeat>" ie. "note:3"
    
    Track Format:
    
    ["<note1>:<times to repeat note>,<note2>", <loop notes across track length (true/false)>]
    
    For example, to play note1 3 times then play note2, 
    then repeat this sequence for the length of the track (defined with trackLength)
    ["note1:3,note2", true]
    
    Notes/Sounds:
    
    These names are defined below (after songs).
    
    */
    

gSongs.rockSong = {
    title: 'Rock Song',
    album: 'Magic Rock',
    artist: 'Y H',
    trackLength: 32,
    resolution: 4,
    bpm: 120,
    tracks: [
        ['r,b-magic,b-magic,r,b-magic,b-magic,r,b-magic,b-magic,r,r,b-magic,r,b-magic,b-magic,r,b-magic,r,r,b-magic,r,b-magic,b-magic,r,b-magic,b-magic,r,b-magic,r,r,b-magic,r', false],
        ['bass,r,m-clink,r,h-clop,r,r,r,bass,r,m-clink,r,h-clop,r,r,r,bass,r,m-clink,r,h-clop,r,r,r,bass,r,m-clink,r,h-clop,r,r,r', false],
        ['r,r,r,r,laser2a,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,laser3a,r,r,r,r', false],
        ['r,r,r,giant-h,giant-h,giant-y,giant-h,r,r,giant-y,giant-h,giant-y,giant-h,giant-y,r,r,r,giant-h,r,giant-h,giant-h,giant-y,giant-h,r,giant-h,giant-y,giant-h,giant-h,giant-y,giant-h,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,thruster-l,r,r,r,r,r,r,r,r,r,r,r,r,r,thruster-s,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,hit,r,r,r,r,r,r,r,r,r,r,r,r,r,jump1,r,r,r,r,r,r,r,r,r,r,r,r,boom1,r', false],
        ['r,r,m-chime,m-chime,m-chime,m-chime,m-chime,m-chime,m-chime,m-chime,m-chime,r,r,r,r,m-chime,m-chime,m-chime,m-chime,r,r,r,m-chime,r,m-chime,m-chime,m-chime,m-chime,m-chime,m-chime,m-chime,r', false],
        ['r,slosh,slosh,slosh,r,slosh,r,slosh,slosh,slosh,slosh,r,slosh,r,r,r,r,r,slosh,r,slosh,r,slosh,slosh,slosh,r,slosh,r,slosh,slosh,slosh,slosh', false],
        ['coin,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,coin,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false]
    ]
};

gSongs.rockBeat = {
    title: 'Untitled',
    album: 'M M M',
    artist: 'Unknown',
    trackLength: 32,
    resolution: 4,
    bpm: 120,
    tracks: [
        ['bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling,bubbling', false],
        ['r,bass,bass,r,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass,bass', false],
        ['slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,slosh,r,slosh,slosh,slosh,slosh,slosh', false],
        ['giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,r,giantNo,giantNo,giantNo,giantNo,r,giantNo,giantNo,r,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo,giantNo', false],
        ['step-h,step-h,r,step-h,step-h,r,step-h,step-h,r,step-h,step-h,r,step-h,step-h,r,r,step-h,step-h,r,step-h,step-h,r,step-h,step-h,step-h,r,step-h,step-h,r,step-h,step-h,r', false],
        ['h-clop,r,r,r,h-clop,r,r,r,h-clop,r,r,r,h-clop,r,r,r,h-clop,r,r,r,h-clop,r,r,r,h-clop,r,r,r,h-clop,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,laser3a,r,r,r,r,r,r,r,r,r,laser3a,r,r,r,r,laser3a,r,r', false],
        ['r,r,m-clink,r,r,r,r,r,r,r,m-clink,r,r,r,r,r,r,r,m-clink,r,r,r,r,r,r,r,m-clink,r,r,r,r,r', false],
        ['r,r,laser3,laser1,laser2,r,laser1,r,laser4,laser2,laser1,r,r,r,laser1,laser3,r,r,r,laser3,laser2,laser1,laser2,laser1,laser2,laser1,laser2,r,laser2,laser1,r,r', false],
        ['b-swing,r,b-swing,b-swing,r,b-swing,b-swing,r,b-swing,b-swing,r,b-swing,r,r,r,r,r,r,r,b-swing,b-swing,r,b-swing,b-swing,b-swing,b-swing,r,r,r,r,r,r', false],
        ['r,r,h-thud,r,r,r,r,r,r,r,r,h-thud,r,r,r,r,r,r,r,r,h-thud,r,r,r,r,r,r,h-thud,r,h-thud,r,h-thud', false],
        ['r,r,whistle2,whistle2,r,whistle2,whistle2,r,whistle2,r,whistle2,r,r,r,r,r,r,r,r,whistle2,r,whistle2,whistle2,r,whistle2,r,whistle2,r,whistle2,r,r,r', false],
        ['r,r,whistle1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,whistle1,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,b-spell,r,b-spell,r,r,r,r,r,r,r,r,r,b-spell,r,b-spell,r,r,r,b-spell,r,r,r,r,b-spell,r,b-spell,r,r', false],
        ['r,b-magic,b-magic,r,r,b-magic,r,b-magic,r,r,r,b-magic,r,r,r,r,r,r,b-magic,r,b-magic,b-magic,r,r,b-magic,r,b-magic,b-magic,r,b-magic,r,b-magic', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false]
    ]
};

gSongs.heavyBeat = {
    title: 'Untitled',
    album: 'M M M',
    artist: 'Y H',
    trackLength: 32,
    resolution: 4,
    bpm: 120,
    tracks: [
        ['r,r,r,giant-n,r,r,r,r,r,r,r,b-spell,b-spell,r,r,r,r,r,r,giant-n,r,giant-n,r,r,r,r,r,b-spell,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,whistle2,r,r,r,r,r,r,r,r,r,r,r,r,r,whistle2,r,r,r,r,r,r,r', false],
        ['r,h-thud,r,h-thud,r,h-thud,r,r,r,h-thud,r,r,h-thud,h-thud,r,h-thud,r,h-thud,r,r,r,h-thud,h-thud,r,h-thud,r,h-thud,r,r,h-thud,r,h-thud', false],
        ['r,r,r,r,r,r,r,r,hit2,r,r,r,r,r,r,r,r,r,r,hit2,r,r,r,r,r,r,r,r,r,hit2,r,r', false],
        ['hit1,hit1,r,r,r,r,r,r,r,r,hit1,hit1,r,hit1,r,hit1,r,hit1,hit1,r,hit1,hit1,r,r,r,r,r,hit1,r,hit1,hit1,r', false],
        ['r,r,r,r,r,r,r,r,r,b-spell,r,r,r,r,r,r,r,r,r,r,b-spell,r,r,r,r,r,r,r,r,r,r,r', false],
        ['bass,bass,r,r,bass,r,r,r,r,bass,r,bass,r,bass,r,bass,bass,r,bass,bass,r,bass,bass,r,bass,bass,r,bass,bass,r,bass,r', false],
        ['r,r,r,r,r,r,r,r,r,r,m-clink,r,r,r,r,r,r,r,r,r,m-clink,r,r,r,m-clink,r,r,r,boom2,r,r,r', false],
        ['r,r,r,r,r,r,coin,r,r,r,r,r,r,r,r,r,r,r,r,r,r,coin,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,h-clop,r,r,r,r,r,r,r,r,h-clop,r,h-clop,r,r,r,r,h-clop,r,h-clop,r,r,r', false],
        ['r,r,r,r,r,h-splat,r,r,r,r,r,r,r,r,r,r,r,h-splat,r,r,r,r,h-splat,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,step-h,r,r,r,r,step-h,r,r,r,r,r,step-h,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,laser3a,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['swish,swish,r,swish,swish,r,swish,swish,swish,swish,swish,swish,r,swish,swish,r,swish,swish,swish,swish,swish,swish,swish,r,swish,r,swish,swish,swish,r,swish,swish', false],
        ['r,thruster-l,r,thruster-l,thruster-l,r,thruster-l,r,thruster-s,thruster-l,r,r,thruster-l,r,r,r,r,r,thruster-l,r,r,r,r,r,r,r,r,r,r,r,r,thruster-l', false],
        ['r,r,r,r,r,r,r,r,rumble,r,r,r,r,r,rumble,r,r,r,rumble,r,rumble,r,rumble,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,giant-h,giant-h,giant-h,giant-h,giant-h,r,r,r,r,r,giant-h,giant-h,giant-h,giant-h,giant-h', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false]
    ]
};

gSongs.coolBeat = {
    title: 'Untitled',
    album: 'M M M',
    artist: 'Y H',
    trackLength: 32,
    resolution: 4,
    bpm: 120,
    tracks: [
        ['swish,whack,coin,thruster-s,r,r,r,r,swish,whack,coin,thruster-s,r,r,r,r,swish,whack,coin,thruster-s,r,r,r,r,swish,whack,coin,thruster-s,r,r,r,r', false],
        ['r,r,whistle1,r,r,r,r,r,r,r,r,door-o,r,r,r,r,r,r,r,whistle2,r,r,r,r,r,r,laser4,r,r,r,r,r', false],
        ['r,r,r,r,h-thud,r,r,r,r,r,r,h-thud,r,r,r,r,r,r,r,m-chime,r,h-thud,r,r,r,r,r,r,h-thud,r,r,r', false],
        ['r,r,r,rumble,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,rumble,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,h-thud,r,r,r,r,r,r,h-thud,r,r,r,h-thud,r,r,r,r,h-thud,r,r,r,r', false],
        ['r,r,r,r,r,h-clop,r,r,r,r,r,r,r,r,r,h-clop,r,r,r,r,r,r,r,h-clop,r,r,r,r,r,r,r,r', false],
        ['r,giant-y,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,giant-y,giant-y,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false]
    ]
};


gSongs.hipHop = {
    title: 'Hip Hop',
    album: 'M M M',
    artist: 'Y H',
    trackLength: 32,
    resolution: 4,
    bpm: 120,
    tracks: [
        ['giantYah,giantYah,giantYah,giantYah,giantYah,r,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah,giantYah', false],
        ['r,giantNo,giantNo,r,giantNo,giantNo,giantNo,r,giantNo,giantNo,r,giantNo,giantNo,r,giantNo,giantNo,r,giantNo,giantNo,giantNo,r,giantNo,giantNo,r,giantNo,giantNo,r,giantNo,giantNo,r,giantNo,giantNo', false],
        ['r,r,r,r,r,r,r,hit1,r,r,r,r,r,r,r,hit1,r,r,r,r,r,r,r,hit1,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,whack,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,whack', false],
        ['r,r,r,r,r,r,r,swish,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,m-chime,m-chime,m-chime,m-chime,m-chime,m-chime,r,m-chime,m-chime,r,m-chime,r,m-chime,r,m-chime,m-chime,r,m-chime,r,m-chime,m-chime,m-chime,r,m-chime,m-chime,r', false],
        ['r,r,r,r,r,r,r,laser2,door-o,r,r,r,r,r,r,door-o,r,r,r,r,door-o,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,laser2,r,laser2,r,laser2,r,r,laser2,r,r,laser2,r,laser2,r,laser2,r,r,laser2,r,r,r,r,laser2,r,r', false],
        ['r,r,r,whistle2,r,r,r,r,r,whistle1,r,r,r,r,r,r,whistle1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,w-slosh,r,w-slosh,r,r,r,w-slosh,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['m-clink,r,r,r,r,r,r,m-clink,m-clink,m-clink,m-clink,r,m-clink,m-clink,r,m-clink,r,m-clink,r,r,m-clink,r,r,m-clink,m-clink,m-clink,m-clink,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,m-chime,r,r,r,r,r,r,r,m-chime,r,r,r,r,r,r,r,m-chime,r,r,r,r,r,r,r', false],
        ['r,r,r,thud,r,thud,thud,r,thud,thud,r,thud,thud,r,thud,thud,r,thud,r,thud,thud,r,thud,thud,r,thud,thud,r,thud,thud,r,r', false],
        ['r,swish,swish,swish,swish,swish,swish,swish,swish,r,swish,swish,r,swish,swish,r,swish,swish,r,swish,swish,r,swish,swish,r,swish,swish,r,swish,swish,r,swish', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,laser4,laser4,laser3,laser3,r,laser4,laser4,laser4,laser4,laser4,laser4,laser4,laser4,laser4,laser4,laser4,laser4,laser4,laser3,laser4,laser3,laser4,laser4,laser4,laser4,laser4,laser3,laser4,laser4,laser4,laser4', false],
        ['r,r,r,r,thruster-s,r,r,r,r,thruster-s,thruster-s,r,thruster-s,thruster-s,r,thruster-s,thruster-s,r,thruster-s,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false]
    ]
};

gSongs.mildBeat = {
    title: 'Mild Beat',
    album: 'M M M',
    artist: 'Y H',
    trackLength: 32,
    resolution: 8,
    bpm: 240,
    tracks: [
        ['r,r,h-splat,r,h-splat,r,r,r,r,r,r,r,r,r,laser2,h-splat,h-splat,h-splat,r,r,m-chime,r,laser3,b-magic,b-spell,r,r,r,r,r,r,h-splat', false],
        ['r,r,r,bass,bass,bass,r,r,r,r,r,r,r,r,r,r,r,r,bass,bass,bass,r,r,r,jump1,r,r,r,r,r,bubbling,r', false],
        ['laser1a,b-swing,r,r,r,r,r,r,r,r,r,r,r,laser3a,r,r,r,h-thud,r,r,r,r,r,r,r,r,r,coin,r,r,whistle2,r', false],
        ['slosh,r,r,m-clink,r,r,r,r,r,r,r,r,r,hit2,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,rumble,r,r', false],
        ['r,r,giantNo,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,giantNo,r,r,r,r,r,r,giantYah,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r', false]
    ]
};

gSongs.catchySong = {
    title: 'Catchy Song',
    album: 'M M M',
    artist: 'Y H',
    trackLength: 32,
    resolution: 4,
    bpm: 120,
    tracks: [
        ['r,r,r,r,r,r,r,r,h-thud,r,r,r,r,r,r,r,h-thud,r,r,r,r,r,r,r,h-thud,r,r,r,r,r,r,r', false],
        ['r,r,giant-n,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,giant-h,r', false],
        ['giantYah,r,r,r,r,r,r,r,giantYah,r,r,r,giantYah,r,r,r,giantYah,r,r,r,giantYah,r,r,r,giantYah,r,giantNo,r,giantYah,r,r,r', false],
        ['r,r,r,r,r,r,r,r,laser4,jump1,r,r,r,r,r,r,r,r,r,r,laser4,jump1,r,r,r,jump1,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,bubbling,r,r,r,r,r,r,r,r,r,r,bubbling,r,r,r,r,r,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,r,h-splat,r,r,r,r,r,r,h-splat,r,r,r,r,r,r,r,r,h-splat,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,r,coin,r,r,r,r,r,r,coin,r,r,r,r,r,r,r,r,r,coin,r,r,r,r,r,r', false],
        ['b-swing,r,r,r,r,r,r,r,b-swing,r,b-swing,b-swing,b-swing,b-swing,b-swing,r,b-swing,r,r,r,b-swing,r,r,r,r,b-swing,r,r,r,b-swing,r,r', false],
        ['r,r,r,r,r,r,r,r,b-magic,r,r,r,r,r,r,r,r,r,r,r,r,b-magic,r,r,b-magic,r,r,r,r,r,r,r', false],
        ['m-chime,m-chime,r,r,r,r,r,r,r,m-chime,m-chime,r,m-chime,r,m-chime,r,m-chime,m-chime,r,m-chime,m-chime,r,m-chime,r,m-chime,m-chime,r,m-chime,r,m-chime,m-chime,r', false],
        ['bass,r,m-clink,r,bass,r,m-clink,r,bass,r,r,r,bass,r,r,r,bass,r,r,r,bass,r,r,r,bass,r,r,r,bass,r,m-clink,r', false],
        ['b-spell,r,r,r,r,r,b-spell,r,b-spell,b-spell,b-spell,r,b-spell,b-spell,b-spell,b-spell,b-spell,b-spell,r,b-spell,b-spell,r,b-spell,b-spell,b-spell,r,r,r,r,r,r,r', false],
        ['r,r,r,r,r,r,r,giant-y,r,giant-y,giant-y,r,giant-y,giant-y,giant-y,r,r,r,r,r,r,r,giant-y,r,giant-y,giant-y,giant-y,r,giant-y,giant-y,r,r', false],
        ['r,giant-h,r,r,r,r,r,r,giant-h,giant-h,r,giant-h,giant-h,r,giant-h,r,r,r,giant-h,r,r,giant-h,r,giant-h,giant-h,r,giant-h,r,giant-h,r,giant-h,giant-h', false],
        ['r,step-h,step-h,r,step-h,step-h,r,r,r,step-h,step-h,step-h,r,step-h,r,r,r,r,step-h,r,r,r,step-h,r,r,r,step-h,step-h,r,step-h,r,r', false],
        ['r,r,r,r,h-clop,r,r,r,r,r,r,r,h-clop,r,r,r,r,r,r,r,h-clop,r,r,r,r,r,r,r,h-clop,r,r,r', false],
        ['r,r,r,r,r,r,r,r,jump1,r,jump1,jump1,r,r,r,r,r,r,r,r,jump1,r,r,r,jump1,r,jump1,r,r,r,r,r', false],
        ['laser3,r,r,r,laser3,r,r,r,r,laser3,r,laser3,r,laser3,r,r,r,r,laser3,r,laser3,laser3,r,r,r,r,laser3,r,laser3,laser3,r,laser3', false],
        ['r,laser3a,r,r,r,r,r,r,r,laser3a,r,r,r,r,r,laser3a,r,r,r,r,laser3a,r,laser3a,r,r,r,laser3a,r,r,r,r,laser3a', false],
        ['whistle2,r,r,r,r,r,r,r,whistle2,laser4,r,r,r,r,r,laser4,r,r,r,r,r,laser4,r,r,r,laser4,r,whistle2,r,r,r,r', false]
    ]
};
gSongs.funkySong = {
    title: "Giant's Bubble",
    album: "Disco Giant",
    artist: "Y H",
    trackLength: 32,
    resolution: 4,
    bpm: 120,
    tracks: [
        ["hit,r:7", true],
        ["r:4,whack,r:3", true],
        ["r:12,laser1a,r:3", false],
        ["r:7,laser2a", false],
        ["r:28,laser3b,r:2,laser3a", true],
        ["r:15,laser4a", false ],
        ["thud", true],
        ["r:8,giantYah:8", true],
        ["r:16,giantNo:8,r:8", true],
        ["slosh:8,r:8", false],
        ["r:21,bubble:10,r", false],
        ["r:24,swish:8", true]
    ]
};
gSongs.jazzySong = { // new song in progress
    title: "Giant's Magic",
    album: "Disco Giant",
    artist: "Y H",
    trackLength: 32,
    resolution: 4,
    bpm: 120,
    tracks: [
        ["hit,r:7", true],
        ["r:4,whack,r:3", true],
        ["b-magic,r:3,b-magic,r:5", true],
        ["bubbling,r:3,bubbling,r:5", true],
        ["laser1a,r:15", true],
        ["r:6,giantYah:1,r:8", true],
        ["m-clink,r,m-clink,m-clink", true],
    ]
};
// CUSTOM SOUND PACK CREATION ============================================================
// Mix up all the default sounds to create your own custom sound!
// Note that sounds that are too long will lag and possibly throw off the timing of your song
var funkySounds = {
    bass: ["hit1:2", ":30"],
    bubbling: ["w-bubble:40"],
    //
    r: ["r:4"],
    hit: ["hit1:2", "r:2"],
    thud: ["h-thud:4"],
    whack: ["h-whack", "r:3"],
    laser1a: ["r:2", "laser1", "r"],
    laser2a: ["r:3", "laser2"],
    laser3a: ["r", "laser3", "r:2"],
    laser3b: ["laser3", "r:3"],
    laser4a: ["r:3", "laser4"],
    giantYah: ["giant-y:4"],
    giantNo: ["giant-n:4"],
    slosh: ["w-slosh:4"],
    bubble: ["w-bubble:4"],
    swish: ["b-swing:4"],
};
// choose a soundpack
var mySounds = funkySounds;
// these are all the default sounds included on KA
var sounds = {
    "b-magic": "rpg/battle-magic",
    "b-spell": "rpg/battle-spell",
    "b-swing": "rpg/battle-swing",
    "c-jingle": "rpg/coin-jingle",
    "door-o": "rpg/door-open",
    "giant-h": "rpg/giant-hyah",
    "giant-n": "rpg/giant-no",
    "giant-y": "rpg/giant-yah",
    "h-clop": "rpg/hit-clop",
    "h-splat": "rpg/hit-splat",
    "h-thud": "rpg/hit-thud",
    "h-whack": "rpg/hit-whack",
    "m-chime": "rpg/metal-chime",
    "m-clink": "rpg/metal-clink",
    "step-h": "rpg/step-heavy",
    "w-bubble": "rpg/water-bubble",
    "w-slosh": "rpg/water-slosh",
    "boom1": "retro/boom1",
    "boom2": "retro/boom2",
    "coin": "retro/coin",
    "hit1": "retro/hit1",
    "hit2": "retro/hit2",
    "jump1": "retro/jump1",
    "jump2": "retro/jump2",
    "laser1": "retro/laser1",
    "laser2": "retro/laser2",
    "laser3": "retro/laser3",
    "laser4": "retro/laser4",
    "rumble": "retro/rumble",
    "thruster-s": "retro/thruster-short",
    "thruster-l": "retro/thruster-long",
    "whistle1": "retro/whistle1",
    "whistle2": "retro/whistle2"
};
//==============================================================================================
// System Code begins here
//==============================================================================================
// start helper methods ------------------------------------------------------------------------
var debugMsg = function(msg) {
    if (msg && DEBUG) {
        debug(msg);
    }
};
var enumerateObject = function (sourceList) {
    var newSourceList = [];
    for(var k in sourceList) {
        newSourceList.push(k);
    }
    return newSourceList;
};
// Start FPS function
// fps contains the frameRate. call updateFPS in draw() to keep it updated
var fps, fpsStartTime;
var updateFps = function (interval){
    // measure fps every set number of frames. 50 in this case
    if(frameCount % 20 === 0){
        // divide number of sampled frames by actual seconds passed
        fps = round(20 / ((millis() - fpsStartTime)/1000));
        fpsStartTime = millis();
    }
};
// End FPS function
// end helper methods ---------------------------------------------------------------------------
// start graphics methods -----------------------------------------------------------------------
var drawSpeakerFlex = function () {
    var x = 200;//width-60;
    var y = 200;//60;
    var size = 200;//100;
    stroke(255, 255, 255, 20);
    fill(73, 73, 73, 10);
    ellipse(x, y, size, size);
    fill(200, 200, 200, 10);
    ellipse(x, y, size*0.3, size*0.3);
};
// end graphics methods --------------------------------------------------------------------------
// start sound methods ---------------------------------------------------------------------------

var musicLatency = 0;
var songNote = 0;   // current note idx in the song
var activeTrack = 0; // current track that is being recorded to
var playing = false; // whether the song is playing or not

var currentSound = ""; // currently playing sound or sound sequence
var currentTrack = 0;

var repeat = function(item, count) {
    var newItems = [];
    for (var i = 0; i < count; i++) {
        newItems = newItems.concat(item);
    }
    return newItems;
};
var parseSounds = function (sounds) {
    var newSounds = [];
    for (var i = 0; i < sounds.length; ++i) {
        var idx = sounds[i].indexOf(":");
        var sound = sounds[i];
        if (idx !== -1) {
            sound = sounds[i].slice(0, idx);
            var count = sounds[i].slice(idx+1, sounds[i].length);
            var repeated = repeat(sound.split(/\s*\[\,,\|]\s*/), count);
            newSounds = newSounds.concat(repeated);
        }
        else {
            newSounds.push(sounds[i]);    
        }
    }
    return newSounds;
};
var loadMySounds = function() {
    for (var k in mySounds) {
        mySounds[k] = parseSounds(mySounds[k]);
        debugMsg("finished loading mySounds");
    }
};
var soundPlay = function (newSound) {
    //drawSpeakerFlex(); // to resource intensive
    var samples = [newSound];
    if (mySounds[newSound]) {
        samples = mySounds[newSound];
    }
    
    //debug("playing " + samples);
    currentSound = newSound;
    for (var i = 0; i < samples.length; i++) {
            //println("play: " + sounds[mySounds[sSound][i]]);
            var soundName = sounds[samples[i]];
            if (soundName) {
                var sound;
                //debug( sounds + " -newSound: " + newSound + " -samples: " + samples + " -sample: " + samples[i] + " -name:" + soundName + " -sound:" + sound);
                try {
                    sound = getSound(soundName);
                    //debug("play: " + soundName);
                    playSound( sound );
                }
                catch(e) {
                    debug("CAUGHT"  + e);
                    throw "MISSING SOUND FROM" + sounds + " -newSound: " + newSound + " -samples: " + samples + " -sample: " + samples[i] + " -name:" + soundName + " -sound:" + sound;
                }
            }
    }
            
};
// end sound methods ---------------------------------------------------------------------------------------
// start track methods -------------------------------------------------------------------------------------
var Track = function (notes, loop) {
    if (!notes) {
        var emptyTrack = [];
        var i = song.trackLength;
        while(i) {
            emptyTrack.push("r");
            --i;
        }
        notes = emptyTrack;
        loop = "false";
    }
    this.notes = parseSounds(notes);
    // auto track stretch method. not needed now since we assign length concretely
    /*if (this.notes.length > song.trackLength) {
        song.trackLength = this.notes.length;
    }*/
    this.curNote = 0;
    this.loop = loop;
};
var tracks = {
    list: [],
    add: function (notes, loop) {
        this.list.push(new Track(notes, loop));   
    }
};
// end track methods ---------------------------------------------------------------------------------------
// start song methods --------------------------------------------------------------------------------------
var playNextNote = function () {
    for (var i = 0; i < tracks.list.length; i++) {
        var track = tracks.list[i];
        var nextNote = track.notes[track.curNote];
        if (track.curNote < track.notes.length && nextNote) {
            if (nextNote !== "r") {
                debugMsg("here we go " + nextNote);
                soundPlay(nextNote);
                currentTrack = i;
            }
            track.curNote++;
        }
        if (track.curNote === track.notes.length) {
            if (track.loop === true|| songNote === 0) {
                track.curNote = 0;    
            }
        }
    }
    
    songNote++;
    if (songNote >= song.trackLength) {
        songNote = 0;   
    }
};

var lastNoteTime = millis();
var notesPerSecond, noteDuration;
var setSongRate = function() {
    debugMsg("setting song rate");
    notesPerSecond = (song.bpm/60*song.resolution); // controls the song speed
    noteDuration = 1000/notesPerSecond; // 1 second is 1 beat
    updateFps();
    // this method requires a loading sequence
    if (musicLatency > 25 && fps < (notesPerSecond*3)) {
        frameRate(notesPerSecond*3);
    }
};

var songService = function() {
    var duration = millis() - lastNoteTime;
    if (duration >= noteDuration) {
        musicLatency = round(duration - noteDuration);
        lastNoteTime = millis();
        debugMsg("time to play next note");
        playNextNote();
    }
    /*if ( musicLatency > 800 ) {
         // automatically detect high latency and stop playing
        musicLatency = 0;
        togglePlaying();
    }*/
};

var song;
var Song = function (tracks, trackLength, bpm, resolution, title, album, artist) {
    this.title = title?title:"Untitled";
    this.album = album?album:defaultAlbum;
    this.artist = artist?artist:defaultArtist;
    this.trackLength = trackLength?trackLength:defaultTrackLength;
    this.resolution = resolution?resolution:defaultResolution;
    this.bpm = bpm?bpm:defaultBPM;
    this.tracks = tracks;
};

var loadSong = function(newSong) {
    debugMsg("loading song " + newSong);
    song = newSong;
    if (!song) {
        song = new Song();
        if (!song.tracks) {
            song.tracks = new Track();
        }
    }
    
    setSongRate();
    
    tracks.list = [];
    var songTracks = song.tracks;
    var maxTracks = 20;
    for (var i = 0; i < maxTracks; i++) { 
        // songLength more efficient really
        // there should be track browsing instead of 20 buttons. and dynamic track addition
        if (songTracks[i]) {
            tracks.add(songTracks[i][0].split(","), songTracks[i][1]);
        }
        else {
            tracks.add();
        }
    }
    songNote = 0;
    activeTrack = 0;
    debugMsg("finished loading song " + newSong);
    debugMsg(song.tracks);
};

var exportSong = function() {
    var msg = "gSongs." + song.title + millis() + " = {\n" + 
    "    title: '" + song.title + "',\n" +
    "    album: '" + song.album + "',\n" +
    "    artist: '" + song.artist + "',\n" +
    "    trackLength: " + song.trackLength + ",\n" +
    "    resolution: " + song.resolution + ",\n" +
    "    bpm: " + song.bpm + ",\n" +
    "    tracks: [\n"; 
    for (var i = 0; i < tracks.list.length; ++i) {
        msg += "        ['" + tracks.list[i].notes.join(",") + "', " + tracks.list[i].loop + "]";
        if (i < tracks.list.length-1) {
            msg += ",\n";
        }
    }
    msg += "\n    ]\n};";
    println(msg);
};
// end song methods ----------------------------------------------------------------------------------------
// start Song display methods ------------------------------------------------------------------------------
var drawTrack = function() {
    debugMsg("drawing track");
    var i = 0;
    var startX = 10; //0.05 w
    var startY = 370; //0.05 h
    var xPadding = 1;
    var unitW = (380 - (xPadding*(song.trackLength-1))) / song.trackLength; //0.9 w
    var unitH = 20;
    stroke(0);
    //println("pass");
    while(i < song.trackLength) {
        if (tracks.list[activeTrack].notes[i] === "") { // just in case
            tracks.list[activeTrack].notes[i] = "r";
        }
        var color1 = color(66, 66, 66);
        if (i%(song.resolution*2) < song.resolution) {
            color1 = color(102, 102, 102);
        }
        if (i === songNote) {
            stroke(255, 255, 0);
            strokeWeight(2);
        }
        fill(color1);
        if (tracks.list[activeTrack].notes[i] !== "r") {
            fill(lerpColor(color1, color(184, 50, 184), 0.2) );
        }
            
        rect(startX + ((unitW + xPadding)*i), startY - unitH, unitW, unitH);
        stroke(0);
        strokeWeight(1);
        ++i;
    }
};

var drawInfo = function () {
    fill(255, 255, 255, 150);
    textAlign(LEFT);
    text("note: " + songNote + "/" + song.trackLength, 10, 390);
    //putting length on hold till we can get the track to resize
    text("length" + ": " + song.trackLength, 160, 389); 
    text("fps: " + fps, 100, 340);
    text("note duration: " + noteDuration + " ms", 150, 340);
    var condition = (musicLatency < 25);
    fill(255, 255*condition, 255*condition, 150);
    text("latency: " + musicLatency + " ms", 10, 340);
    fill(255, 255, 255, 150);
    text(song.title, 10, 20);
    text(song.album, 10, 35);
    text(song.artist, 10, 50);
    textAlign(CENTER);
    text("bpm", 330, 389);
    text("resolution", 250, 389);
};
// end song display methods --------------------------------------------------------------------------------
// start GUI methods ---------------------------------------------------------------------------------------
var keys = {};
var isSpecialChar = function (char) {
    return (char.search(/^[\w\+\-\= ]/g) === -1);
};
var setKeyboardKey = function(key, boolean) {
    var k = key.toString();
    if (isSpecialChar(k)){
        keys[keyCode] = boolean;
    }
    else {
        keys[k] = boolean;
    }
};
var regions = [];
var IS_rED = 0;
var IS_HOVERED = 2;
var IS_PRESSED = 4;
var IS_FOCUSED = 8;
var IS_DISABLED = 16;
    
/** 
 * x, y, w, h, shape, style, mouseMethods
 * shape: "rectangle" or "circle" // defaults to "rectangle"
 * style: style created with the Style constructor
 * mouseMethods: ?
 */
var Region = function(x, y, w, h, shape) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.stateMask = 0; //default, hover, click, drag
    this.shape = shape;
    if (this.shape === undefined) {
        this.shape = "rectangle";
    }
    
    this.remove = false; // set this to true to have the object removed on next refresh
    this.setEvent = function(eventType, method) {
        this[eventType] = method;
    };
    this.index = regions.length;
    regions.push(this);
};
var mainStyle = {
    global: {
        fill: color(235, 235, 235, 100),
        stroke: color(196, 196, 196),
        textColor: color(179, 179, 179),
        strokeWeight: 1,
        cornerRadius: 2,
    },
    hover: {
        fill: color(245, 245, 245, 100),
        stroke: color(224, 224, 224),
        textColor: color(217, 217, 217),
        strokeWeight: 1.5
    },
    press: {
        fill: color(255, 255, 255, 125),
        stroke: color(224, 224, 224),
        textColor: color(217, 217, 217),
        strokeWeight: 1.5
    },
    focus: {
        stroke: color(227, 227, 227)
    },
    selected: {
        fill: color(252, 28, 252, 125),
        stroke: color(224, 224, 224),
        textColor: color(217, 217, 217),
        strokeWeight: 1.5
    },
    textInput: {
        focus: {
            strokeWeight:3,
            stroke: color(214, 214, 214, 125),
            fill: color(254, 255, 227),
            textColor: color(0, 0, 0)
        }
    }
    
};
var getStyle = function(style, uiObject) {
    var stateMask = uiObject.stateMask;
    var element = uiObject.element;
    var selected = uiObject.selected;
    //println(uiObject.selected);
    var state = "r";
    if (stateMask & IS_HOVERED) {
        state = "hover";
    }
    if (stateMask & IS_PRESSED) {
        state = "press";
    }
    var newStyle = {};
    
    for (var k in style.global) {
        newStyle[k] = style.global[k];
        if (style[state] && style[state][k]) {
            newStyle[k] = style[state][k];
        }
        if (style[element] && style[element][state] && style[element][state][k]) {
            newStyle[k] = style[element][state][k];
        }
        if (stateMask & IS_FOCUSED) {
            if (style.focus && style.focus[k]) {
                newStyle[k] = style.focus[k];
            }
            if (style[element] && style[element].focus && style[element].focus[k]) {
                newStyle[k] = style[element].focus[k];
            }
        }
        if (selected) {
            if (style.selected && style.selected[k]) {
                newStyle[k] = style.selected[k];
            }
            if (style[element] && style[element].selected && style[element].selected[k]) {
                newStyle[k] = style[element].selected[k];
            }
            //background(newStyle.fill);
        }
        /*if (stateMask & IS_DISABLED) {
            if (style.disabled && style.disabled[k]) {
                newStyle[k] = style.disabled[k];
            }
            if (style[element] && style[element].disabled && style[element].disabled[k]) {
                newStyle[k] = style[element].disabled[k];
            }
        }*/
    }
    fill(newStyle.fill);
    stroke(newStyle.stroke);
    strokeWeight(newStyle.strokeWeight);
    return newStyle;
};
var uiRegion = function(element, x, y, w, h, txt) {
    Region.call(this, x, y, w, h, "rectangle");
    this.selected = false;
    this.element = element;
    this.txt = str(txt);
    this.setText = function (txt) {
        this.txt = str(txt);
    };
    this.myStyle = getStyle(mainStyle, this);
    
    this.startDraw = function () {
        this.myStyle = getStyle(mainStyle, this);
        rectMode(CENTER);
        //println(this.myStyle.fill);
        
        fill(this.myStyle.fill);
        rect(this.x, this.y, this.w, this.h, this.myStyle.cornerRadius);
    };
    this.draw = function() {
        this.startDraw();
        this.mainDraw();
        if (!(this.stateMask & IS_DISABLED)) {
            if (this.enabledMethod) {
                this.enabledMethod();
            }
        }
        else if (this.disabledMethod) {
            this.disabledMethod();
        }
    };
};
var Button = function (x, y, w, h, txt) {
    uiRegion.call(this, "button", x, y, w, h, txt);
    this.mainDraw = function() {
        if (this.txt) {
            fill(this.myStyle.textColor);
            textAlign(CENTER);
            text(this.txt, this.x, this.y+6);
        }
    };
};
var TextInput = function (x, y, w, h, maxLength, defaultText) {
    uiRegion.call(this, "textInput", x, y, w, h, defaultText);
    this.caretPos = this.txt.length;
    this.maxLength = maxLength;
    this.mainDraw = function() {
        if (this.txt) {
            fill(this.myStyle.textColor);
            textAlign(LEFT);
            var caret = "|";
            var newText = this.txt.substr(0, this.caretPos) + caret + 
                          this.txt.substr(this.caretPos);
            text(newText, this.x - (this.w/2) +6, this.y+6);
        }
    };
    
    this.keyPressed = function() {
        if (this.stateMask & IS_FOCUSED) {
            if (!isSpecialChar(str(key)) && this.txt.length < this.maxLength){
                this.txt = this.txt.substr(0, this.caretPos) + str(key) + 
                           this.txt.substr(this.caretPos);
                this.caretPos++;
            }
            else if (keyCode === LEFT) {
                if (this.caretPos > 0) {
                    this.caretPos--;
                }
            }
            else if (keyCode === RIGHT) {
                if (this.caretPos < this.txt.length) {
                    this.caretPos++;
                }
            }
            else if (this.txt.length) {
                if (keyCode === BACKSPACE) {
                    this.txt = this.txt.substr(0, this.caretPos-1) + 
                               this.txt.substr(this.caretPos);
                    this.caretPos--;
                }
                if (keyCode === DELETE) {
                    this.txt = this.txt.substr(0, this.caretPos) + 
                               this.txt.substr(this.caretPos + 1);
                }
            }
        }
    };
};
var pointInRegion = function(px, py, r){
    // left aligned rectangle
    /*if (r.shape === "rectangle") {
        if (mouseX >= r.x && mouseX <= r.x + r.w && 
            mouseY >= r.y && mouseY <= r.y + r.h ){
            return true;
        }
    }*/
    // center aligned rectangle
    if (r.shape === "rectangle") {
        if (mouseX >= r.x - r.w/2 && mouseX <= r.x + r.w/2 && 
            mouseY >= r.y - r.h/2 && mouseY <= r.y + r.h/2 ){
            return true;
        }
    }
    return false;
};
var drawRegions = function() {
    pushStyle();
    var newRegions = [];
    for (var i = 0; i < regions.length; ++i) {
        if(regions[i].draw){
            regions[i].draw();
        }
        if(!regions[i].remove) {
            newRegions.push(regions[i]);
        }
    }
    regions = newRegions;
    popStyle();
};
// end gui methods -----------------------------------------------------------------------------------------
/// initialize music ///////////////////////////////////////////
loadMySounds();
loadSong(gSongs[song]);
drawTrack();
// end initialize music ///////////////////////////////////////
// start music GUI methods ---------------------------------------------------------------------------------
var trackButtons = [];
var makeTrackButtons = function (x, y, w, h, px, py, c, r) {
    var j = 0;
    var newtrackButtons = [];
    var updateActiveTrack = function (n) {
        if (n === activeTrack) {
            trackButtons[n].selected = true;
        }
        else {
            trackButtons[n].selected = false;
        }
    };
    var methodUpdateActiveTrack = function (n) {
        return function () {
            var m = n;
            updateActiveTrack(m);
        };
    };
    var methodChangeActiveTrack = function (n) {
        return function () {
            var m = n;
            activeTrack = m;
            updateActiveTrack(m);
        };
    };
    for (var i = 1; i <= c * r; i++) {
        var newButton = new Button(
            x + (((i-1)%c) * (px + w)), 
            y + (j * (py + h)), 
            w, h, i
        );
        // for dynamically added tracks
        //if (tracks.list[i] === undefined) {
        //   tracks.add([], false);
        //}
        newButton.mousePressed = methodChangeActiveTrack(i-1);
        if (i > 0 && i % c === 0) {
            j++;
        }
        newButton.enabledMethod = methodUpdateActiveTrack(i-1);
        newtrackButtons.push(newButton);
    }
    activeTrack = 0;
    newtrackButtons[0].selected = true;
    return newtrackButtons;
};
var soundButtons; // holds the sound libary buttons
var insertSound = function(thisSound) {
    if (!playing) {
        soundPlay(thisSound);
    }
    tracks.list[activeTrack].notes[songNote] = thisSound;
};
var methodInsertSound = function (thisSound) {
    return function () {
        insertSound(thisSound);
    };
};
var methodLightSoundButton = function (thisSound) {
    return function () {
        /*if (thisSound === currentSound && activeTrack === currentTrack) {
            soundButtons[thisSound].selected = true;
        }*/
        if (thisSound === tracks.list[activeTrack].notes[songNote] && thisSound !== "r") {
            soundButtons[thisSound].selected = true;
        }
        else {
            soundButtons[thisSound].selected = false;
        }
    };
};
// x, y, width, height, paddingx, paddingy, columns
var makeSoundButtons = function (x, y, w, h, px, py, c) {
    var soundList = enumerateObject(mySounds).concat(enumerateObject(sounds));
    var newGrid = {};
    var newSound = "";
    this.buttons = [];
    var i = 0;
    var j = 0;
    for (var i = 1; i <= soundList.length; i++) {
        var newSound = soundList[i-1];
        var newButton = new Button(
            x + ((i%c) * (px + w)), 
            y + (j * (py + h)), 
            w, h, newSound
        );
        newButton.mousePressed = methodInsertSound(newSound);
        newButton.enabledMethod = methodLightSoundButton(newSound);
        newGrid[newSound] = newButton;
        //println(newButton.x);
        if (i > 0 && i % c === 0) {
            j++;
        }
    }
    //println(newGrid);
    return newGrid;
};
trackButtons = makeTrackButtons(100, 20, 15, 15, 5, 5, 10, 2);
soundButtons = makeSoundButtons(50, 80, 70, 20, 5, 5, 5);
var playButton = new Button(355, 20, 50, 15, "Play!");
var togglePlaying = function () {
    playing = !playing;
    playButton.txt = playing?"Stop!":"Play!";
};
playButton.mousePressed = function() {
    togglePlaying();
};
var exportButton = new Button(355, 40, 50, 15, "Export!");
exportButton.mousePressed = function() {
    exportSong();
};
// (x, y, w, h, maxLength, defaultText) {
var bpmField = new TextInput(365, 385, 35, 15, 3, song.bpm);
bpmField.onSubmit = function() {
    song.bpm = this.txt;
    setSongRate();
};
bpmField.enabledMethod = function() {
    if ((this.stateMask & IS_FOCUSED) === 0){
        this.setText(song.bpm);
    }
};
var resField = new TextInput(295, 385, 25, 15, 2, song.resolution);
resField.onSubmit = function() {
    song.resolution = this.txt;
    setSongRate();
};
resField.enabledMethod = function() {
    if ((this.stateMask & IS_FOCUSED) === 0){
        this.setText(song.resolution);
    }
};
/*var lengthField = new TextInput(200, 385, 25, 15, 2, str(song.trackLength));
lengthField.onSubmit = function() {
    song.trackLength = this.txt;
    setSongRate(song.bpm, resolution);
};*/
var newSongButton = new Button(115, 385, 70, 15, "New Song!");
newSongButton.mousePressed = function() {
    loadSong("");
};
// end Music GUI methods -----------------------------------------------------------------------------------
var drawGraphics = function() {
        fill(0, 0, 0, 255);
        rect(0, 0, 400, 400);
        var j = 4;
        //while(j){
        //    --j;
            drawSpeakerFlex();
        //}    
        drawTrack();
        drawInfo();
        drawRegions();
};

var draw = function() {
    setSongRate();
    debugMsg('song rate set');
    if(playing) {
        //if (frameCount & 60 === 0) {
            //fill(0, 0, 0, 255);
            //rect(0, 0, 400, 400);
        //}
        debugMsg("begin song");
        songService();
        debugMsg('song service activated ---------- ');
    }
    if (frameCount % 5 === 0) {
    //fill(0, 0, 0, 255);
    //rect(0, 0, 400, 400);
        drawGraphics();
    }
};
var mousePressed = function () {
    for (var i = 0; i < regions.length; ++i) {
        var r = regions[i];
        if (pointInRegion(mouseX, mouseY, r)) {
            if (r.mousePressed) {
                r.mousePressed();  
            }
            r.stateMask |= (IS_PRESSED | IS_FOCUSED);
        }
        else {
            r.stateMask &= ~(IS_PRESSED | IS_FOCUSED);
        }
    }
};
var mouseReleased = function () {
    for (var i = 0; i < regions.length; ++i) {
        var r = regions[i];
        if (pointInRegion(mouseX, mouseY, r)) {
            if (r.mouseReleased) {
                r.mouseReleased();  
            }
        }
        r.stateMask &= ~IS_PRESSED;
    }
};
var mouseMoved = function () {
    for (var i = 0; i < regions.length; ++i) {
        var r = regions[i];
        if (pointInRegion(mouseX, mouseY, r)) {
            if (r.mouseMoved) {
                r.mouseMoved();  
            }
            r.stateMask |= IS_HOVERED;
        }
        else {
            r.stateMask &= ~IS_HOVERED;
        }
    }
};
var keyPressed = function () {
    setKeyboardKey(str(key), true);
    for (var i = 0; i < regions.length; ++i) {
        var r = regions[i];
        if (r.keyPressed && (r.stateMask & IS_FOCUSED)) {
            r.keyPressed();  
        }
        if (keyCode === ENTER && r.onSubmit) {
            r.onSubmit();
        }
    }
    if (keyCode === LEFT) {
        songNote--;
        if (songNote < 0) {
            songNote = song.trackLength-1;
        }
    }
    if (keyCode === RIGHT) {
        songNote++;
        if (songNote === song.trackLength) {
            songNote = 0;
        }
    }
};
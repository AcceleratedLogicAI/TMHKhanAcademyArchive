/**
entry for Primavera Challenge 5

My bigest program so far 2500+ lines of code!(wow)

started 5/17/2021

done 6/5/2021  

i was not able to do everthing i wanted to do in the 1 Challenge so now i have time to add more and work on a few things.

(Note for judges: judge the code first and then go to the link for the full graphic)

{
Go here to see the full graphic:

https://www.khanacademy.org/computer-programming/house-with-some-flowers-pt-2-pixel-art-14/5326174232199168?width=1200&height=500&editor=no

//////////////////////////

Judges (or to see the code),
go here

https://www.khanacademy.org/computer-programming/house-with-some-flowers-pt-2-pixel-art-14/5326174232199168?width=1200&height=500

///////////////////////////

Here is part 1 for comparing: 

https://www.khanacademy.org/computer-programming/house-with-some-flowers-pt-1-pixel-art-13/5585557924560896

} Look in here to get the link to the full graphic.

{

hi this is part two of House with some flowers, i'm going to leave the credits from part 1, because this would not have been made if it were not for these great people.
(  "man, i just realized i run out of ideas fast, thanks guys for giving me ideas"(o_o) 

credit to: = 𝕐𝕖𝕝𝕝𝕠𝕨 = for the idea of sunflowers

credit to: Signora pudding🌻 for the idea to add other flowers and plants

} Credit (Read please)

{
update log:

more trees: 5/17/2021   

more flowers: 6/2/2021

wild grass/plants: 6/1/2021 pt 1 6/2/2021 pt 2

finish path: 6/1/2021

clouds: 6/3/2021

} Update log

**/ 

// colors & pixels
noStroke();
background(146, 183, 252);
var colors = {
    
"w": color(199, 198, 195),// whiteish grey

"b": color(0, 0, 0),// black

"e": color(133, 110, 8),// brown

"y": color(173, 121, 24),// brown2

"t": color(221, 245, 252),// silver

"a": color(255, 230, 0),// yellow

"s": color(48, 37, 37),// light black

"d": color(7, 115, 12),// green

"f": color(158, 93, 29),// brown 3

"g": color(143, 84, 7),// dark brown

"h": color(184, 85, 9),// orangeish brown

"j": color(161, 23, 8),// dark red

"k": color(122, 61, 7),// dark brown 2

"l": color(148, 142, 142),// grey

"z": color(0, 173, 0),// green 2

"x": color(6, 82, 9),// dark green

"c": color(7, 115, 12),// green 1/2

"v": color(5, 122, 5),// green 3 

"1": color(224, 7, 166),// purple/magenta(did i spell it right?)

"2": color(25, 138, 25),// green 4

"3": color(235, 154, 14),// orange

"4": color(181, 181, 181),// light grey

"5": color(178, 8, 204),// purple

"6": color(227, 29, 29),// red

"7": color(237, 232, 237),// white

"-": color(146, 183, 252, 0),// background
};

var logoPixels =[
"---tttttttt-----------------tt",
"--tttttttttt---------------tt",
"--ttty--------------------tt",
"--ttrey------------------tt",
"--tt-yey----------------tt",
"--tt--yey--------------tt",
"--tt---yey------------tt",
"--tt----yey----------tt",
"--tt-----yey--------tt",
"---t------yey------ye",
"-----------yey----ye",
"------------yey--ye",
"-------------ywwwy",
"-------------wyyyw",
"-------------wyyyy",
"-------------wyyyw",
"-------------ywwwy",
"------------yy--yey",
"-----------yy----yey",
"----------yy------yey-----t",
"---------yy--------yey----tt",
"--------yy----------yey---tt",
"-------yy------------yey--tt",
"------yy--------------yeyttt",
"----tyy----------------yett",
"---ttyt-----------------ttt",
"--tttt-------------------",
"-tttt-----------------",
"-ttt-------------------",
"-----------------------",
"",
"",
"",
];

// "sunflowerPixels" to "sun12flowerPixels" are all sunflowers.
var sunflowerPixels =[
"------------a--a",
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun1flowerPixels = [
"------------a--a",
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun2flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun3flowerPixels = [
"------------a--a",
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun4flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun5flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun6flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun7flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun8flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun9flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun10flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun11flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun12flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun13flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];
var sun14flowerPixels = [
"---------a--a--a--a",
"------a-a-a--aa--a-a-a",
"-------a-a-a-aa-a-a-a",
"--------a-a-aaaa-a-a",
"---------a-axxxxa-a",
"-------a--axxxxxxa--a",
"-----aa-aaaxxxxxxaaa-aa",
"-------aaaxxxssxxxaaa",
"-------aaaxxxssxxxaaa",
"-----aa-aaaxxxxxxaaa-aa",
"-------a--axxxxxxa--a",
"---------a-axxxxa-a",
"--------a-a-azza-a-a",
"-------a-a-a-zz-a-a-a",
"----------a--zz--a",
"---------a---zz---a",
"-------------zz",
"-------------zz--z",
"-------------zz-zz",
"-------------zzzz",
"-------------zzz",
"--------zz---zz",
"--------zzz--zz",
"----------zzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz---zzz",
"-------------zz--zzz",
"-------------zz-zzz",
"-------------zzzz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------------zz",
"-------z-----zz",
"-------zz----zz",
"-------zzzz--zz",
"---------zzzzzz",
"-----------zzzz",
"-------------zz",
"-------------zz-----z",
"-------------zz----zz",
"-------------zz--zzzz",
"-------------zzzzzz",
"kkkkkkkkkkkkkzzkkkkkkkkkk",
];

// the house and the ground are together.
var housePixels =[ 
"----------------------------------------------------------------------------------------hh",    
"-------------------------------------------------------------------------------------hhhhhhhh",
"----------------------------------------------------------------------------------hhhhhhffhhhhhh",
"-------------------------------------------------------------------------------hhhhhhffffffffhhhhhh",
"----------------------------------------------------------------------------hhhhhhgggggggggggggghhhhhh",
"-------------------------------------------------------------------------hhhhhhffffffffffffffffffffhhhhhh",
"----------------------------------------------------------------------hhhhhhffffffffffffffffffffffffffhhhhhh",
"-------------------------------------------------------------------hhhhhhgggggggggggggggggggggggggggggggghhhhhh",
"----------------------------------------------------------------hhhhhhffffffffffffffffffffffffffffffffffffffhhhhhh",
"-------------------------------------------------------------hhhhhhffffffffffffffffffffffffffffffffffffffffffffhhhhhh",
"----------------------------------------------------------hhhhhhgggggggggggggggggggggggggggggggggggggggggggggggggghhhhhh",
"-------------------------------------------------------hhhhhhffffffffffffffffffffffffffffffffffffffffffffffffffffffffhhhhhh",
"----------------------------------------------------hhhhhhffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffhhhhhh",
"-------------------------------------------------hhhhhhgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhh",
"----------------------------------------------hhhhhhffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffhhhhhh",
"-------------------------------------------hhhhhhffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffhhhhhh",
"------------------------------------------hhhhgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhh",
"------------------------------------------h---ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff---h",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
"----------------------------------------------gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggg",
"----------------------------------------------yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy",
"----------------------------------------------yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy",
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlldddldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlldddldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddllllldlddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlllllddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlllllddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlllllddllddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddllddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlldddldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlddlldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlldddlldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlldlldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddlldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddldddldddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
"",
"",
"",
"",
"",
"",
];
// the rail is one big piece, it go's over the door.
var railPixels = [
"kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkffffejjajjjjjjjeffffkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk",    
"kfffkfffkettktttktttkttekfffkfffkffffejjajjjjjjjeffffkfffkfffktttkttektttktefkfffkfffk",
"kgggkgggkeeekeeekeeekeeekgggkgggkggggejjjjjjjjjjeggggkgggkgggkeeekeeekeeekeegkgggkgggk",
"kfffkfffkfffkfffkfffkfffkfffkfffkffffejjjjjjjjjjeffffkfffkfffkfffkfffkfffkfffkfffkfffk",
"kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkffffejjjjjjjjjjeffffkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk",
"kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkggggejjjjjjjjjjeggggkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk",
"kfffkfffkfffkfffkfffkfffkfffkfffkffffejjjjjjjjjjeffffkfffkfffkfffkfffkfffkfffkfffkfffk",
"kfffkfffkfffkfffkfffkfffkfffkfffkffffejjjjjjjjjjeffffkfffkfffkfffkfffkfffkfffkfffkfffk",
"kgggkgggkgggkgggkgggkgggkgggkgggkggggejjjjjjjjjjeggggkgggkgggkgggkgggkgggkgggkgggkgggk",
]; 
var patchPixels =[
"hhh",
"hhhhhh",
"ggghhhhhh",
"ffffffhhhhhh",
"fffffffffhhhhhh",
"gggggggggggghhhhhh",
];
var doorPixels = [
"eeeeeeeeeeee",
"ejjjjjjjjjje",
"ejjjjeejjjje",
"ejjjettejjje",
"ejjjettejjje",
"ejjjettejjje",
"ejjjjeejjjje",
"ejjjjjjjjjje",
"ejjajjjjjjje",
"ejjajjjjjjje",
"ejjjjjjjjjje",
"ejjjjjjjjjje",
"ejjjjjjjjjje",
"ejjjjjjjjjje",
"ejjjjjjjjjje",
"ejjjjjjjjjje",
"eeeeeeeeeeee",
];
var WindowPixels = [
"eeeeeeeeeeeeeee",
"ettttttetttttte",
"ettttttetttttte",
"ettttttetttttte",
"ettttttetttttte",
"eeeeeeeeeeeeeee",
"ettttttetttttte",
"ettttttetttttte",
"ettttttetttttte",
"ettttttetttttte",
"eeeeeeeeeeeeeee",
];
var window1Pixels = [
"eeeeeeeeeeeeeee",
"ettttttetttttte",
"ettttttetttttte",
"ettttttetttttte",
"ettttttetttttte",
"eeeeeeeeeeeeeee",
"ettttttetttttte",
"ettttttetttttte",
"ettttttetttttte",
"ettttttetttttte",
"eeeeeeeeeeeeeee",









];
var window2Pixels = [
"ggeee",
"fetete",
"ettette",
"ettette",
"eeeeeee",
"ettette",
"ettette",
"fetete",
"ffeee",
"",
"",
"",
"",
"",
"",
"",
"",
"",
];// window 2 is the top window. 

// rock path
var pathPixels =[
"ccccccccccllccccll",
"ccccccccccllccccll",   
"cclccccllccccccclcccllcllcccccclllcccccccccccclccccccllccccccccccccccccccllccccll",
"cccccccccllcccccccccllcclcccccclllccccllcccclccccccccllclcccccllcccclccccccccccll",
"cclllccccllccccccccccccccccllcccccccccllcccclcccllcccccclcccclcccllclccccclll",
"cclllcclccclllcclcccllcccccllcccccclccccccccccccllccllcccccccccccllcccclcclll",
"ccccccccccclllccclccccccccccccllccclcccccccllccclcccllcccccllccllcccllcccclllcccl",
"lccllcclccccccccclcccccllccclcccccccclcccccllccccclccccllccllccllcccllccccccccccl",
"lccllcccccllcccccccccccllccccccccllccccllccccclccclccccccccccccllcccccccllccccccccll",
"",
"",
"",
"",
"",
"",
"",
"",
"",
];
var PathPixels =[
"cclccccllccccccclcccllcllcccccclllcccccccccccclccccccllccccccccccccccccccllccccll",
"cccccccccllcccccccccllcclcccccclllccccllcccclccccccccllclcccccllcccclccccccccccll",
"cclllccccllccccccccccccccccllcccccccccllcccclcccllcccccclcccclcccllclccccclll",
"cclllcclccclllcclcccllcccccllcccccclccccccccccccllccllcccccccccccllcccclcclll",
"ccccccccccclllccclccccccccccccllccclcccccccllccclcccllcccccllccllcccllcccclllcccl",
"lccllcclccccccccclcccccllccclcccccccclcccccllccccclccccllccllccllcccllccccccccccl",
"lccllcccccllcccccccccccllccccccccllccccllccccclccclccccccccccccllcccccccllccccccccll",
];
var path3Pixels =[
"cclccccllccccccclcccllcllcccccclllcccccccccccclccccccllccccccccccccccccccllccccll",
"cccccccccllcccccccccllcclcccccclllccccllcccclccccccccllclcccccllcccclccccccccccll",
"cclllccccllccccccccccccccccllcccccccccllcccclcccllcccccclcccclcccllclccccclll",
"cclllcclccclllcclcccllcccccllcccccclccccccccccccllccllcccccccccccllcccclcclll",
"ccccccccccclllccclccccccccccccllccclcccccccllccclcccllcccccllccllcccllcccclllcccl",
"lccllcclccccccccclcccccllccclcccccccclcccccllccccclccccllccllccllcccllccccccccccl",
"lccllcccccllcccccccccccllccccccccllccccllccccclccclccccccccccccllcccccccllccccccccll",
];

// trees 
var treePixels =[
"",    
"",  
"-----------------vvv--v",    
"----------vv-vvvvvvvvvvvvv",
"------vvvvvvvvvvvvvvvvvvvvvvv---v",
"---vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv",
"--vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv",
"vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv",
"vvvvvvvvvvvvvvvvvvvvvvvvvvvvkkvvvvvvvv",
"vvvvvvvvvvvvvvvvvvvvvvvv---kkv-vvvvvv",
"-vvvvvvv----kk-vvvvvvvv----kk----vv",
"---vv-------kk--vvkkk----kkk------v",
"-------------kk--kkkk--kkkk",
"-------------kk--kkkkkkkk",
"--------------kk-kkkkkk",
"--------------kk-kkkk",
"---------------kkkkkk----vv",
"---------------kkkkkk---vvvvv",
"-----------------kkkk--vvkvv",
"-----------------kkkk--kk--v",
"-----------------kkkkkk",
"-----------------kkkk",
"-----------------kkkk",
"-----------------kkkk",
"-----------vv----kkkk",
"---------vvvv----kkkk",
"---------vvvkv---kkkk------v",
"----------vv-kk--kkkk-----vvvvv",
"-----------v---kkkkkk---vvvvvv",
"-----------------kkkk-vvvvvvvvvv",
"--------vv-------kkkk---vkvvvv",
"------vvvhkkkkhkkkkkk--kkkk-vv",
"-----vvkkhkkkkhkkkkkkkkkk",
"------vv-h----h--kkkkkk",
"---------h----h--kkkk",
"---------h----h--kkkk",
"---------h----h--kkkk",
"---------h----h--kkkk",
"---------h----h--kkkk",
"---------h----h--kkkk",
"---------h----h--kkkk",
"---------h----h--kkkk----vv",
"---------h----h--kkkk--vvvvvv",
"---------h----h--kkkk--vvvvvvv",
"---------h----h--kkkk--kkkkvv",
"---------h----h--kkkkkkkk-vv",
"---------h----h--kkkkkk---v",
"---------h----h--kkkk",
"--------khkkkkhk-kkkk",
"--------khkkkkhk-kkkk",
"-----------------kkkk",
"-----------------kkkk",
"-----------------kkkk",
"-----------------kkkk",
"-----------------kkkk",
];
var tree1Pixels =[
"",    
"--------------v-vvvv--v",    
"------------vvvvvvvvvvvv-v",
"-----v--vv-vvvvvvvvvvvvvvvvv--v",
"--v-vvvvvvvvvvvvvvvvvvvvvvvvvvvvv",
"vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv",
"vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv",
"-vvvvvv--vvvvv--vkkvv---vkvvv-vvvvv",
"--vvvv----vkk---vkkkk----kk----vv",
"----v-------kk---kkkk---kk",
"-------------kk--kkkk--kk",
"--------------kk-kkkk-kk",
"---------------kkkkkkkk",
"-----------------kkkk",
"-----------------kkkk",
"-----------------k",
];
var tree2Pixels =[
"-----------------v------v",
"------------v-vvvvv--vvvvv",
"----------vvvvvvvvvvvvvvvvv-vv--v",
"---v--vv-vvvvvvvvvvvvvvvvvvvvvvvvv-v",
"--vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv",
"--vvvvvvvvvvvvvvvvvvvvvvvvvvvvv-vvvvvvv",
"---v--vvvvvvvvv-vvvvvvvv-vvvvvv--vvvvv",
"-------vkvvvv----vkkvvv--kvvvv----vvv",
"--------kkkk------kkkkv--kk-v",
"----------kkkk----kkkk---kk",
"------------kkkk--kkkk--kk",
"--------------kkkkkkkk--kk",
"----------------kkkkkk-kk",
"------------------kkkk-kk",
"------------------kkkkkk----v",
"------------------kkkkkk---vvvv",
"------------------kkkk-----vkvvv",
"------------------kkkk----kkvvv",
"------------------kkkkkkkk--v--v",
"------------------kkkk",
"------------------kkkk",
"------------------kkkk",
"---------------------k",
"",
];

// "rosePixels" to "rose13pixels" are the rose bushes. 
var rosePixels =[
"------1-z",
"-----z-z",
"--z-z-z-1",
"---z-z-z-z",
"----z-1---z",
"---z-z-z-z",
"--1---z-z",
"---z-z---1",
"----z-z-z",
"--z--1-z--1",
"---z--z--z",
"--1-z-1-z-z",
"---z-zzz-1",
"----z-z-z",
"kkkkkkkkkkkk",
"",
"",
"",
];
var rose2Pixels =[
"------j-z",
"-----z-z",
"--z-z-z-j",
"---z-z-z-z",
"----z-j---z",
"---z-z-z-z",
"--j---z-z",
"---z-z---j",
"----z-z-z",
"--z--j-z--z",
"---z--z--j",
"--j-z-j-z-z",
"---z-zzz-z",
"----z-z-z",
"-kkkkkkkkkkk",
"",
"",
"",
];
var rose3Pixels =[
"------j-z",
"-----z-z",
"--z-z-z-j",
"---z-z-z-z",
"----z-j---z",
"---z-z-z-z",
"--j---z-z",
"---z-z---j",
"----z-z-z",
"--z--j-z--j",
"---z--z--z",
"--j-z-j-z-z",
"---z-zzz-j",
"----z-z-z",
"kkkkkkkkkkkk",
"",
"",
"",
];
var rose4Pixels =[
"------j-z",
"-----z-z",
"--j-z-z-j",
"---z-z-z-z",
"----z-j---z",
"---z-z-z-z",
"--j---z-j",
"---z-z---z",
"----z-z-z",
"--z--j-z--z",
"---z--z--j",
"--j-z-j-z-z",
"---z-zzz-j",
"----z-z-z",
"-kkkkkkkkkkk",
"",
"",
"",
];
var rose5Pixels =[
"----z",
"---z--1",
"--1----z",
"---z--z",
"--z--1-z",
"-1-z--z-z",
"--z-z--1",
"-z-z--z-z",
"--1--z-z",
"---z--z-",
"kkkkkkkkkkkk",
];
var rose6Pixels =[
"----z",
"---z--j",
"--j----z",
"---z--z",
"--z--j-z",
"-z-z--z-z",
"--j-z--j",
"-z-z--z-z",
"--z--j-z",
"---z--z-",
"kkkkkkkkkkkk",
];
var rose7Pixels =[
"----z",
"---z--1",
"--1----z",
"---z--z",
"--z--1-z",
"-z-z--z-z",
"--1-z--1",
"-z-z--z-z",
"--1--z-z",
"---z--z-",
"kkkkkkkkkkkk",
];
var rose8Pixels =[
"----z",
"---z--j",
"--j----z",
"---z--z",
"--z--j-z",
"-j-z--z-z",
"--z-j--j",
"-z-z--z-z",
"--j--z-z",
"---z--z-",
"kkkkkkkkkkkkk",
];
var rose9Pixels =[
"----z",
"---z--1",
"--1----z",
"---z--z",
"--z--1-z",
"-z-z--z-z",
"--1-z--1",
"-z-z--z-z",
"--z--1-z",
"---z--z-",
"kkkkkkkkkkkk",
];
var rose10Pixels =[
"----z",
"---z--j",
"--j----z",
"---z--z",
"--z--j-z",
"-z-z--z-z",
"--j-z--j",
"-z-z--z-z",
"--j--z-z",
"---z--z-",
"kkkkkkkkkkkk",
];
var rose11Pixels =[
"----z",
"---z--1",
"--1----z",
"---z--z",
"--z--1-z",
"-z-z--z-z",
"--1-z--1",
"-1-z--z-z",
"--z--1-z",
"---z--z-",
"kkkkkkkkkkkkk",
];
var rose12Pixels =[
"----z",
"---z--j",
"--j----z",
"---z--z",
"--z--j-z",
"-j-z--z-z",
"--z-j--j",
"-z-z--z-z",
"--j--z-z",
"---z--z-",
"kkkkkkkkkkkk",
];
var rose13Pixels =[
"----z",
"---z--1",
"--1----z",
"---z--z",
"--z--1-z",
"-z-z--z-z",
"--1-z--1",
"-z-z--z-z",
"--1--z-z",
"---z--z-",
"kkkkkkkkkkkk",
];

// tall grass / wild plants
var grassPixels =[
"-----------------------------------------2--2----2",
"--------------2-2-------------------------2--2--2-2---------------------------------------------------------2",
"-----------2-2-2---------------------------2-2-2-----------------------------2-----------------------2--2--2-2",
"--2-------2-2--2--2-------------------------222----------------------2------2-2-2-------------------2-2-2-2",
"-2-2---------2-2-2-2-------------------------2--------------2----2--2-2-------22------------2----------222",
"---2--2-------222----------------2-------------------------2-2--2--2----------2---------2--2--2---------2",
"-2-2-2-2-------2--------------2-2-2---------------------------2-2-2--------------------2-2-2-2",
"--222--------------------------22------------------------------222------------------------222",
"---2----------------------------2-------------------------------2--------------------------2",
];
var grass2Pixels =[
"-----------------------------------------2--2----2",
"--------------2-2-------------------------2--2--2-2---------------------------------------------------------2",
"-----------2-2-2---------------------------2-2-2-----------------------------2-----------------------2--2--2-2",
"--2-------2-2--2--2-------------------------222----------------------2------2-2-2-------------------2-2-2-2",
"-2-2---------2-2-2-2-------------------------2--------------2----2--2-2-------22------------2----------222",
"---2--2-------222----------------2-------------------------2-2--2--2----------2---------2--2--2---------2",
"-2-2-2-2-------2--------------2-2-2---------------------------2-2-2--------------------2-2-2-2",
"--222--------------------------22------------------------------222------------------------222",
"---2----------------------------2-------------------------------2--------------------------2",
];
var grass3Pixels =[
"-----------------------------------------2--2----2",
"--------------2-2-------------------------2--2--2-2---------------------------------------------------------2",
"-----------2-2-2---------------------------2-2-2-----------------------------2-----------------------2--2--2-2",
"--2-------2-2--2--2-------------------------222----------------------2------2-2-2-------------------2-2-2-2",
"-2-2---------2-2-2-2-------------------------2--------------2----2--2-2-------22------------2----------222",
"---2--2-------222----------------2-------------------------2-2--2--2----------2---------2--2--2---------2",
"-2-2-2-2-------2--------------2-2-2---------------------------2-2-2--------------------2-2-2-2",
"--222--------------------------22------------------------------222------------------------222",
"---2----------------------------2-------------------------------2--------------------------2",
];

/**
i made this litte part here so you know which flower is which color 
 
orange wild flowers will have a "o"
purple wild flowers will have a "p"
yellow wild flower will have a "y"
red wild flowers will have a "r"
**/
// wild flowers
var plantPixels =[
"----33",    
"---3333",    
"---33333",    
"---3333",
"--333333",
"--33333",
"---3zz3",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// o 
var plant2Pixels =[
"----55",    
"---5555",    
"---55555",    
"---5555",
"--555555",
"--55555",
"---5zz5",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// p
var plant3Pixels =[
"----aa",    
"---aaaa",    
"---aaaaa",    
"---aaaa",
"--aaaaaa",
"--aaaaa",
"---azza",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// y
var plant4Pixels =[
"----66",    
"---6666",    
"---66666",    
"---6666",
"--666666",
"--66666",
"---6zz6",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// r
var plant5Pixels =[
"----66",    
"---6666",    
"---66666",    
"---6666",
"--666666",
"--66666",
"---6zz6",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// r
var plant6Pixels =[
"----33",    
"---3333",    
"---33333",    
"---3333",
"--333333",
"--33333",
"---3zz3",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// o
var plant7Pixels =[
"----55",    
"---5555",    
"---55555",    
"---5555",
"--555555",
"--55555",
"---5zz5",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// p
var plant8Pixels =[
"----aa",    
"---aaaa",    
"---aaaaa",    
"---aaaa",
"--aaaaaa",
"--aaaaa",
"---azza",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// y
var plant9Pixels =[
"----55",    
"---5555",    
"---55555",    
"---5555",
"--555555",
"--55555",
"---5zz5",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// p
var plant10Pixels =[
"----33",    
"---3333",    
"---33333",    
"---3333",
"--333333",
"--33333",
"---3zz3",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// o
var plant11Pixels =[
"----66",    
"---6666",    
"---66666",    
"---6666",
"--666666",
"--66666",
"---6zz6",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// r
var plant12Pixels =[
"----55",    
"---5555",    
"---55555",    
"---5555",
"--555555",
"--55555",
"---5zz5",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// p
var plant13Pixels =[
"----66",    
"---6666",    
"---66666",    
"---6666",
"--666666",
"--66666",
"---6zz6",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// r
var plant14Pixels =[
"----aa",    
"---aaaa",    
"---aaaaa",    
"---aaaa",
"--aaaaaa",
"--aaaaa",
"---azza",
"----zz",
"----zz",
"zz--zz--zz",
"-zzzzzzzz",
"---zzzz",
"----zz",
];// y

/**
before the rocks, they were going to be flowers but that did't work out so i changed them to rocks, so it's just mislabled as "flowers". but i guess they still look a little like a bunch of flowers :/ 
**/
// rocks
var flowersPixels =[
"---------4-44w44-w4",
"-------444444444444k4k",
"--4kk4k44w44z444w44444k4",
"-k44444444w4zz44444w4444k",
"w444w444w4444z4444444w444k4",
"z44444444444444w444444zz444",
"kzz44z444w44w44444444w4442zk",
"kkzzz4z4444444w44z224w424zk",
"--kkzzzzw444zw44zzz44zzzzk",
"----kzkkz2z2zk2zkkk2zkkkk",
"-----kk-kkkkk-kkk-kkkkk",
"",
"",
"",
"",
];
var flower2Pixels =[
"---------4-44w44-w4",
"-------444444444444k4k",
"--4kk4k44w444zz4w44444k4",
"-k44444444w444zz444w4444k",
"w444w444w444444444444w444k4",
"z44444444444444w44444444444",
"kzz444444z44w4444444zw4442zk",
"kkzzz4z44z4444w44z224w424zk",
"--kkzzzzw444zw44zzz44zzzzk",
"----kzkkz2z2zk2zkkk2zkkkk",
"-----kk-kkkkk-kkk-kkkkk",
"",
"",
"",
"",
];
var flower3Pixels =[
"---------4-44w44-w4",
"-------44444z444444k4k",
"--4kk4k44w444444w444z4k4",
"-k4444zz44w44444444wz444k",
"w444w44zz444444444444w444k4",
"z44444444444444z44444444444",
"kzz444444w44w4zz44444w4442zk",
"kkzzz4z4444444z44z224w424zk",
"--kkzzzzw444zw44zzz44zzzzk",
"----kzkkz2z2zk2zkkk2zkkkk",
"-----kk-kkkkk-kkk-kkkkk",
"",
"",
"",
"",
];
var rockPixels =[
"---------4-44w44-w4",
"-------44444z444444k4k",
"--4kk4k44w44444zw444z4k4",
"-k4444zz44w4444z444wz444k",
"w444w44zz444444444444w444k4",
"z444z4444444444z44444444444",
"kzz444444w44w4zz44444w4442zk",
"kkzzz4z4444444z44z224w424zk",
"--kkzzzzw444zw44zzz44zzzzk",
"----kzkkz2z2zk2zkkk2zkkkk",
"-----kk-kkkkk-kkk-kkkkk",
"",
"",
"",
"",
];
var rock1Pixels =[
"---------4-44w44-w4",
"-------44444z444444k4k",
"--4kk4k44w444444w444z4k4",
"-k4444zz44w4z444444wz444k",
"w444w44zz444z44444444w444k4",
"z44444444444444z44444444444",
"kzz444444w44w4zz4444zz4442zk",
"kkzzz4z4444444z44z224w424zk",
"--kkzzzzw444zw44zzz44zzzzk",
"----kzkkz2z2zk2zkkk2zkkkk",
"-----kk-kkkkk-kkk-kkkkk",
"",
"",
"",
"",
];

// clouds
var cloudPixels =[
"--------------7",
"----------7777777",
"-----7-77777777777",
"--7--77777777777777777-7",
"--77777777777777777777777",
"--77777777777777777777777",
"---7-77777777777777777--7",
"-----7--77777777777-7",
"---------7-----7",
"",
"",
"",
];
var cloud1Pixels =[
"--------------7",
"----------7777777",
"-----7-77777777777",
"--7--77777777777777777-7",
"--77777777777777777777777",
"--77777777777777777777777",
"---7-77777777777777777--7",
"-----7--77777777777-7",
"---------7-----7",
"",
"",
"",
];



// all var functions 
    
var logo = function(z,x,c){

    for(var v =0; v < logoPixels.length; v ++){

    for(var b =0; b < logoPixels[v].length; b ++){
    
    fill(colors[logoPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};

// all parts of the house
var house = function(z,x,c){

    for(var v =0; v < housePixels.length; v ++){

    for(var b =0; b < housePixels[v].length; b ++){

    fill(colors[housePixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var patch = function(z,x,c){

    for(var v =0; v < patchPixels.length; v ++){

    for(var b =0; b < patchPixels[v].length; b ++){

    fill(colors[patchPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rail = function(z,x,c){

    for(var v =0; v < railPixels.length; v ++){

    for(var b =0; b < railPixels[v].length; b ++){

    fill(colors[railPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var Window = function(z,x,c){

    for(var v =0; v < WindowPixels.length; v ++){

    for(var b =0; b < WindowPixels[v].length; b ++){

    fill(colors[WindowPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var window1 = function(z,x,c){

    for(var v =0; v < window1Pixels.length; v ++){

    for(var b =0; b < window1Pixels[v].length; b ++){

    fill(colors[window1Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var door = function(z,x,c){

    for(var v =0; v < doorPixels.length; v ++){

    for(var b =0; b < doorPixels[v].length; b ++){

    fill(colors[doorPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var window2 = function(z,x,c){

    for(var v =0; v < window2Pixels.length; v ++){

    for(var b =0; b < window2Pixels[v].length; b ++){

    fill(colors[window2Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};

// stone path
var path = function(z,x,c){

    for(var v =0; v < pathPixels.length; v ++){

    for(var b =0; b < pathPixels[v].length; b ++){

    fill(colors[pathPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var Path = function(z,x,c){

    for(var v =0; v < PathPixels.length; v ++){

    for(var b =0; b < PathPixels[v].length; b ++){

    fill(colors[PathPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var path3 = function(z,x,c){

    for(var v =0; v < path3Pixels.length; v ++){

    for(var b =0; b < path3Pixels[v].length; b ++){

    fill(colors[path3Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};

// the trees
var tree = function(z,x,c){

    for(var v =0; v < treePixels.length; v ++){

    for(var b =0; b < treePixels[v].length; b ++){

    fill(colors[treePixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var tree1 = function(z,x,c){

    for(var v =0; v < tree1Pixels.length; v ++){
    
    for(var b =0; b < tree1Pixels[v].length; b ++){

    fill(colors[tree1Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var tree2 = function(z,x,c){

    for(var v =0; v < tree2Pixels.length; v ++){

    for(var b =0; b < tree2Pixels[v].length; b ++){

    fill(colors[tree2Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};

// all the sunflowers
var sunflower = function(z,x,c){

	for(var v =0; v < sunflowerPixels.length; v ++){

	for(var b =0; b < sunflowerPixels[v].length; b ++){

	fill(colors[sunflowerPixels[v][b]]);

	rect(b * z + x , v * z + c , z , z);

}}
};
var sun1 = function(z,x,c){

    for(var v =0; v < sun1flowerPixels.length; v ++){

    for(var b =0; b < sun1flowerPixels[v].length; b ++){

    fill(colors[sun1flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun2 = function(z,x,c){

    for(var v =0; v < sun2flowerPixels.length; v ++){

    for(var b =0; b < sun2flowerPixels[v].length; b ++){

    fill(colors[sun2flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun3 = function(z,x,c){

    for(var v =0; v < sun3flowerPixels.length; v ++){

    for(var b =0; b < sun3flowerPixels[v].length; b ++){

    fill(colors[sun3flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun4 = function(z,x,c){

    for(var v =0; v < sun4flowerPixels.length; v ++){

    for(var b =0; b < sun4flowerPixels[v].length; b ++){

    fill(colors[sun4flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun5 = function(z,x,c){

    for(var v =0; v < sun5flowerPixels.length; v ++){

    for(var b =0; b < sun5flowerPixels[v].length; b ++){

    fill(colors[sun5flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun6 = function(z,x,c){

    for(var v =0; v < sun6flowerPixels.length; v ++){

    for(var b =0; b < sun6flowerPixels[v].length; b ++){

    fill(colors[sun6flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun7 = function(z,x,c){

    for(var v =0; v < sun7flowerPixels.length; v ++){

    for(var b =0; b < sun7flowerPixels[v].length; b ++){

    fill(colors[sun7flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun8 = function(z,x,c){

    for(var v =0; v < sun8flowerPixels.length; v ++){

    for(var b =0; b < sun8flowerPixels[v].length; b ++){

    fill(colors[sun8flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun9 = function(z,x,c){

    for(var v =0; v < sun9flowerPixels.length; v ++){

    for(var b =0; b < sun9flowerPixels[v].length; b ++){

    fill(colors[sun9flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun10 = function(z,x,c){

    for(var v =0; v < sun10flowerPixels.length; v ++){

    for(var b =0; b < sun10flowerPixels[v].length; b ++){

    fill(colors[sun10flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun11 = function(z,x,c){

    for(var v =0; v < sun11flowerPixels.length; v ++){

    for(var b =0; b < sun11flowerPixels[v].length; b ++){

    fill(colors[sun11flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun12 = function(z,x,c){

for(var v =0; v < sun12flowerPixels.length; v ++){

for(var b =0; b < sun12flowerPixels[v].length; b ++){

fill(colors[sun12flowerPixels[v][b]]);

rect(b * z + x , v * z + c , z , z);

}}
};
var sun13 = function(z,x,c){

    for(var v =0; v < sun13flowerPixels.length; v ++){

    for(var b =0; b < sun13flowerPixels[v].length; b ++){

    fill(colors[sun13flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var sun14 = function(z,x,c){

    for(var v =0; v < sun14flowerPixels.length; v ++){

    for(var b =0; b < sun14flowerPixels[v].length; b ++){

    fill(colors[sun14flowerPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};

// all rose bushes
var rose = function(z,x,c){

    for(var v =0; v < rosePixels.length; v ++){

    for(var b =0; b < rosePixels[v].length; b ++){

    fill(colors[rosePixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose2 = function(z,x,c){

    for(var v =0; v < rose2Pixels.length; v ++){

    for(var b =0; b < rose2Pixels[v].length; b ++){

    fill(colors[rose2Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose3 = function(z,x,c){

    for(var v =0; v < rose3Pixels.length; v ++){

    for(var b =0; b < rose3Pixels[v].length; b ++){

    fill(colors[rose3Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose4 = function(z,x,c){

    for(var v =0; v < rose4Pixels.length; v ++){

    for(var b =0; b < rose4Pixels[v].length; b ++){

    fill(colors[rose4Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose5 = function(z,x,c){

    for(var v =0; v < rose5Pixels.length; v ++){

    for(var b =0; b < rose5Pixels[v].length; b ++){

    fill(colors[rose5Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose6 = function(z,x,c){

    for(var v =0; v < rose6Pixels.length; v ++){

    for(var b =0; b < rose6Pixels[v].length; b ++){

    fill(colors[rose6Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose7 = function(z,x,c){

    for(var v =0; v < rose7Pixels.length; v ++){

    for(var b =0; b < rose7Pixels[v].length; b ++){

    fill(colors[rose7Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose8 = function(z,x,c){

    for(var v =0; v < rose8Pixels.length; v ++){

    for(var b =0; b < rose8Pixels[v].length; b ++){

    fill(colors[rose8Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose9 = function(z,x,c){

    for(var v =0; v < rose9Pixels.length; v ++){

    for(var b =0; b < rose9Pixels[v].length; b ++){

    fill(colors[rose9Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose10 = function(z,x,c){

    for(var v =0; v < rose10Pixels.length; v ++){

    for(var b =0; b < rose10Pixels[v].length; b ++){

    fill(colors[rose10Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose11 = function(z,x,c){

    for(var v =0; v < rose11Pixels.length; v ++){

    for(var b =0; b < rose11Pixels[v].length; b ++){

    fill(colors[rose11Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose12 = function(z,x,c){

    for(var v =0; v < rose12Pixels.length; v ++){

    for(var b =0; b < rose12Pixels[v].length; b ++){

    fill(colors[rose12Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rose13 = function(z,x,c){

    for(var v =0; v < rose13Pixels.length; v ++){

    for(var b =0; b < rose13Pixels[v].length; b ++){

    fill(colors[rose13Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};

// tall grass / wild plants
var grass = function(z,x,c){

    for(var v =0; v < grassPixels.length; v ++){

    for(var b =0; b < grassPixels[v].length; b ++){

    fill(colors[grassPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var grass2 = function(z,x,c){

for(var v =0; v < grass2Pixels.length; v ++){

for(var b =0; b < grass2Pixels[v].length; b ++){

fill(colors[grass2Pixels[v][b]]);

rect(b * z + x , v * z + c , z , z);

}}
};
var grass3 = function(z,x,c){

    for(var v =0; v < grass3Pixels.length; v ++){

    for(var b =0; b < grass3Pixels[v].length; b ++){

    fill(colors[grass3Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};

// wild flowers
var plant = function(z,x,c){

    for(var v =0; v < plantPixels.length; v ++){

    for(var b =0; b < plantPixels[v].length; b ++){

    fill(colors[plantPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant2 = function(z,x,c){

    for(var v =0; v < plant2Pixels.length; v ++){

    for(var b =0; b < plant2Pixels[v].length; b ++){

    fill(colors[plant2Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant3 = function(z,x,c){

    for(var v =0; v < plant3Pixels.length; v ++){

    for(var b =0; b < plant3Pixels[v].length; b ++){

    fill(colors[plant3Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant4 = function(z,x,c){

    for(var v =0; v < plant4Pixels.length; v ++){

    for(var b =0; b < plant4Pixels[v].length; b ++){

    fill(colors[plant4Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant5 = function(z,x,c){

    for(var v =0; v < plant5Pixels.length; v ++){

    for(var b =0; b < plant5Pixels[v].length; b ++){

    fill(colors[plant5Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant6 = function(z,x,c){

    for(var v =0; v < plant6Pixels.length; v ++){

    for(var b =0; b < plant6Pixels[v].length; b ++){

    fill(colors[plant6Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant7 = function(z,x,c){

    for(var v =0; v < plant7Pixels.length; v ++){

    for(var b =0; b < plant7Pixels[v].length; b ++){

    fill(colors[plant7Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant8 = function(z,x,c){

    for(var v =0; v < plant8Pixels.length; v ++){

    for(var b =0; b < plant8Pixels[v].length; b ++){

    fill(colors[plant8Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant9 = function(z,x,c){

    for(var v =0; v < plant9Pixels.length; v ++){

    for(var b =0; b < plant9Pixels[v].length; b ++){

    fill(colors[plant9Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant10 = function(z,x,c){

    for(var v =0; v < plant10Pixels.length; v ++){

    for(var b =0; b < plant10Pixels[v].length; b ++){

    fill(colors[plant10Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant11 = function(z,x,c){

    for(var v =0; v < plant11Pixels.length; v ++){

    for(var b =0; b < plant11Pixels[v].length; b ++){

    fill(colors[plant11Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant12 = function(z,x,c){

    for(var v =0; v < plant12Pixels.length; v ++){

    for(var b =0; b < plant12Pixels[v].length; b ++){

    fill(colors[plant12Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant13 = function(z,x,c){

    for(var v =0; v < plant13Pixels.length; v ++){

    for(var b =0; b < plant13Pixels[v].length; b ++){

    fill(colors[plant13Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var plant14 = function(z,x,c){

    for(var v =0; v < plant14Pixels.length; v ++){

    for(var b =0; b < plant14Pixels[v].length; b ++){

    fill(colors[plant14Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};

// rocks
var flowers = function(z,x,c){

    for(var v =0; v < flowersPixels.length; v ++){

    for(var b =0; b < flowersPixels[v].length; b ++){

    fill(colors[flowersPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var flower2 = function(z,x,c){

    for(var v =0; v < flower2Pixels.length; v ++){

    for(var b =0; b < flower2Pixels[v].length; b ++){

    fill(colors[flower2Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var flower3 = function(z,x,c){

    for(var v =0; v < flower3Pixels.length; v ++){

    for(var b =0; b < flower3Pixels[v].length; b ++){

    fill(colors[flower3Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rock = function(z,x,c){

    for(var v =0; v < rockPixels.length; v ++){

    for(var b =0; b < rockPixels[v].length; b ++){

    fill(colors[rockPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var rock1 = function(z,x,c){

    for(var v =0; v < rock1Pixels.length; v ++){

    for(var b =0; b < rock1Pixels[v].length; b ++){

    fill(colors[rock1Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};

// clouds
var cloud = function(z,x,c){

    for(var v =0; v < cloudPixels.length; v ++){

    for(var b =0; b < cloudPixels[v].length; b ++){

    fill(colors[cloudPixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};
var cloud1 = function(z,x,c){

    for(var v =0; v < cloud1Pixels.length; v ++){

    for(var b =0; b < cloud1Pixels[v].length; b ++){

    fill(colors[cloud1Pixels[v][b]]);

    rect(b * z + x , v * z + c , z , z);

}}
};

// size & movement

/**
 1 number (0,_,_); is size
 2 number (_,0,_); is x
 3 number (_,_,0); is y
**/
    house(6,0,90);
    door(6,498,252);
    Window(6,330,252);
    window1(6,642,252);
    window2(6,513,114);
    rail(6,276,300);
    path(6,0,402);
    path3(6, 708, 414);
    Path(6,564,414);
    
    cloud(6, 971, 63);
    
    logo(3,1110,5);
    
    tree(5,0,91);
    tree1(5,259,76);
    tree2(5,615,41);
    
    patch(6, 612,120);

    sunflower(1,845,317);
    sun1(1,870,317);
    sun2(1,895,318);
    sun3(1,920,317);
    sun4(1,945,318);
    sun5(1,970,318);
    sun6(1,995,318);
    sun7(1,1020,318);
    sun8(1,1045,318);
    sun9(1,1070,318);
    sun10(1,1095,318);
    sun11(1,1120,318);
    sun12(1,820,318);
    sun13(1,1145,318);
    sun14(1,1170,318);

// all rose bushes
    rose(3, 455, 367);
    rose2(3, 565, 367);
    rose3(3, 775 , 367);
    rose4(3, 276, 367);
    rose5(3, 311, 379);
    rose6(3, 346, 379);
    rose7(3, 381, 379);
    rose8(3, 416, 379);
    rose9(3, 600, 379);
    rose10(3, 635, 379);
    rose11(3, 670, 379);
    rose12(3, 705, 379);
    rose13(3, 740, 379);

// tall grass
    grass(4, 50, 460);
    grass2(4, 1040, 460);
    grass3(4, 580, 460);

// wild flowers multi color
    plant(1, 212, 483);
    plant2(1, 150, 471);
    plant3(1, 267, 463);
    plant4(1, 76, 461);
    plant5(1, 339, 479);
    plant6(1, 431, 467);
    plant7(1, 615, 478);
    plant8(1, 1140, 472);
    plant9(1, 1063, 461);
    plant10(1, 1007, 481);
    plant11(1, 917, 467);
    plant12(1, 800, 477);
    plant13(1, 736, 471);
    plant14(1, 665, 461);

// rocks
    flowers(2, 967, 380);
    flower2(2, 810, 380);
    flower3(2, 1140, 380);
    rock(2, 888, 380);
    rock1(2, 1050, 380);

    cloud1(6, 810, 43);

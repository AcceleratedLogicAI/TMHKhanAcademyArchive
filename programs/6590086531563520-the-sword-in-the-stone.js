/**









                                                                                   SWORD IN THE STONE
                                                                                  Liam K. x Magma 2021
                                                                                  
                                                                                  
                                                                                  
                                                                                  
                                                                                  
                                                                                  
@Subscribe {
    
    Magma: https://www.khanacademy.org/cs/i/4765015859478528
    Liam K: https://www.khanacademy.org/cs/i/6652809926492160
    
}
    
@Instructions{
    - Arrows or WASD to move.
    - Click to attack
    - E to interact
    - Click to skip logos and story
    - Try to find and beat the boss level to win the game
}

@Credits{
    Liam K - Enemy and Player graphics, Text fonts, block graphics. Gameplay functionality
    
    Magma - Gameplay functionality, some graphics, death, goblins, coins.
    
    Other
    
    KWC - New function
    Levi F - Maggie Logo
    Batuhan - Loop protector escape
    OOPS studios - I modified his loading function
    Google images - some reference images
    
    Testers:
    Levi F
    aquagirl272
    Chromedog
    Cowboi's Fan
}

@About{

    This program took roughly 2 months to make
    
    This program has almost 8000 lines of code
}
**/

var savecode = [
   0, 0, 0, 100, false, false, false, false, [false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false], [false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false],250,200
];

//Global variables
//{
var keys,
    click, 
    scene, 
    blocks, 
    enemies, 
    doors, 
    World,
    levels,
    level, 
    coins, 
    Player, 
    txt,
    particles,
    deadImg;
//}

//Developer Mode
var dev = !true;

//New Function - Probably by KWC
var new_ = (function() {
    var obj = Object.create(this.prototype);
    this.apply(obj, arguments);
    return obj;
});

// Math stuff
var math = (function(){
    Math.rectRect = function(x1,y1,w1,h1,x2,y2,w2,h2){
        return(x1 + w1 > x2 && y1 + h1 > y2 && x1 < x2 + w2 && y1 < y2 + h2);    
    };
    Math.distSq = function(x1,y1,x2,y2){
        return (x2-x1)*(x2-x1) + (y2-y1)*(y2-y1);
    };
    Math.mouseRect = function(x,y,w,h){
        return(mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h);  
    };
})();

// Pixel art text
var Text = (function(){
    var letters = {
        'A':[
            '-xxx-',
            'x---x',
            'x---x',
            'x---x',
            'xxxxx',
            'x---x',
            'x---x',
        ],
        'B':[
            'xxxx-',
            'x---x',
            'x---x',
            'xxxx-',
            'x---x',
            'x---x',
            'xxxx-',
        ],
        'C':[
            '-xxx-',
            'x---x',
            'x----',
            'x----',
            'x----',
            'x---x',
            '-xxx-',
        ],
        'D':[
            'xxxxx-',
            '-x---x',
            '-x---x',
            '-x---x',
            '-x---x',
            '-x---x',
            '-xxxx-',
        ],
        'E':[
            'xxxxx',
            'x----',
            'x----',
            'xxxx-',
            'x----',
            'x----',
            'xxxxx',
        ],
        'F':[
            'xxxxx',
            'x----',
            'x----',
            'xxxx-',
            'x----',
            'x----',
            'x----',
        ],
        'G':[
            '-xxxx',
            'x----',
            'x----',
            'x--xx',
            'x---x',
            'x---x',
            '-xxx-',
        ],
        'H':[
            'x---x',
            'x---x',
            'x---x',
            'xxxxx',
            'x---x',
            'x---x',
            'x---x',
        ],
        'I':[
            'xxx',
            '-x-',
            '-x-',
            '-x-',
            '-x-',
            '-x-',
            'xxx',
        ],
        'J':[
            'xxxxx',
            '--x--',
            '--x--',
            '--x--',
            '--x--',
            '--x--',
            'xx---',
        ],
        'K':[
            'x---x',
            'x--x-',
            'x-x--',
            'xxx--',
            'x--x-',
            'x--x-',
            'x---x',
        ],
        'L':[
            'x----',
            'x----',
            'x----',
            'x----',
            'x----',
            'x----',
            'xxxxx',
        ],
        'M':[
            'x----x',
            'xx--xx',
            'x-xx-x',
            'x----x',
            'x----x',
            'x----x',
            'x----x',
        ],
        'N':[
            'x---x',
            'xx--x',
            'x-x-x',
            'x--xx',
            'x---x',
            'x---x',
            'x---x',
        ],
        'O':[
            '-xxx-',
            'x---x',
            'x---x',
            'x---x',
            'x---x',
            'x---x',
            '-xxx-',
        ],
        'P':[
            'xxxx-',
            'x---x',
            'x---x',
            'xxxx-',
            'x----',
            'x----',
            'x----',
        ],
        'Q':[
            '-xxx-',
            'x---x',
            'x---x',
            'x---x',
            'x-x-x',
            'x--x-',
            '-xx-x',
        ],
        'R':[
            'xxxx-',
            'x---x',
            'x---x',
            'xxxx-',
            'x--x-',
            'x---x',
            'x---x',
        ],
        'S':[
            '-xxx-',
            'x---x',
            'x----',
            '-xxx-',
            '----x',
            'x---x',
            '-xxx-',
        ],
        'T':[
            'xxxxx',
            '--x--',
            '--x--',
            '--x--',
            '--x--',
            '--x--',
            '--x--',
        ],
        'U':[
            'x---x',
            'x---x',
            'x---x',
            'x---x',
            'x---x',
            'x---x',
            '-xxx-',
        ],
        'V':[
            'x---x',
            'x---x',
            'x---x',
            'x---x',
            '-x-x-',
            '-x-x-',
            '--x--',
        ],
        'W':[
            'x-----x',
            'x-----x',
            'x-----x',
            'x-----x',
            'x--x--x',
            'x-x-x-x',
            '-x---x',
        ],
        'X':[
            'x---x',
            'x---x',
            '-x-x-',
            '--x--',
            '-x-x-',
            'x---x',
            'x---x',
        ],
        'Y':[
            'x---x',
            'x---x',
            '-x-x-',
            '--x--',
            '--x--',
            '--x--',
            '--x--',
        ],
        'Z':[
            'xxxxx',
            '----x',
            '---x-',
            '--x--',
            '-x---',
            'x----',
            'xxxxx',
        ],
        'a':[
            '-----',
            '-----',
            '-xxx-',
            '----x',
            '-xxxx',
            'x---x',
            '-xxxx',
        ],
        'b':[
            'x----',
            'x----',
            'xxxx-',
            'x---x',
            'x---x',
            'x---x',
            'xxxx-',
        ],
        'c':[
            '-----',
            '-----',
            '-xxx-',
            'x---x',
            'x----',
            'x----',
            '-xxxx',
        ],
        'd':[
            '----x',
            '----x',
            '-xxxx',
            'x---x',
            'x---x',
            'x---x',
            '-xxxx',
        ],
        'e':[
            '-----',
            '-----',
            '-xxx-',
            'x---x',
            'xxxxx',
            'x----',
            '-xxxx',
        ],
        'f':[
            '--xxx',
            '-x---',
            '-x---',
            'xxxx-',
            '-x---',
            '-x---',
            '-x---',
        ],
        'g':[
            '-----',
            '-----',
            '-xxxx',
            'x---x',
            'x---x',
            'x---x',
            '-xxxx',
            '----x',
            '-xxx-',
        ],
        'h':[
            'x----',
            'x----',
            'x----',
            'x-xx-',
            'xx--x',
            'x---x',
            'x---x',
        ],
        'i':[
            '---',
            '-x-',
            '---',
            'xx-',
            '-x-',
            '-x-',
            'xxx',
        ],
        'j':[
            '---',
            '--x',
            '---',
            '-xx',
            '--x',
            '--x',
            '--x',
            'xx'
        ],
        'k':[
            'x----',
            'x----',
            'x--x-',
            'x-x--',
            'xxx--',
            'x--x-',
            'x--x-',
        ],
        'l':[
            'x-',
            'x-',
            'x-',
            'x-',
            'x-',
            'x-',
            '-x',
        ],
        'm':[
            '-----',
            '-----',
            'xx-x-',
            'x-x-x',
            'x-x-x',
            'x-x-x',
            'x-x-x',
        ],
        'n':[
            '----',
            '----',
            'xxx-',
            'x--x',
            'x--x',
            'x--x',
            'x--x',
        ],
        'o':[
            '-----',
            '-----',
            '-xxx-',
            'x---x',
            'x---x',
            'x---x',
            '-xxx-',
        ],
        'p':[
            '-----',
            '-----',
            'xxxx-',
            'x---x',
            'x---x',
            'x---x',
            'xxxx-',
            'x',
            'x',
        ],
        'q':[
            '-----',
            '-----',
            '-xxxx',
            'x---x',
            'x---x',
            'x---x',
            '-xxxx',
            '----x',
            '----x'
        ],
        'r':[
            '-----',
            '-----',
            'x-xx-',
            'xx---',
            'x----',
            'x----',
            'x----',
        ],
        's':[
            '----',
            '',
            '-xxx',
            'x',
            '-xx',
            '---x',
            'xxx',
        ],
        't':[
            'x--',
            'x',
            'xxx',
            'x',
            'x',
            'x',
            '-xx',
        ],
        'u':[
            '-----',
            '-----',
            'x---x',
            'x---x',
            'x---x',
            'x--xx',
            '-xx-x',
        ],
        'v':[
            '-----',
            '-----',
            'x---x',
            'x---x',
            'x---x',
            '-x-x-',
            '--x--',
        ],
        'w':[
            '-----',
            '-----',
            'x---x',
            'x---x',
            'x-x-x',
            'x-x-x',
            '-x-x-',
        ],
        'x':[
            '-----',
            '-----',
            'x---x',
            '-x-x-',
            '--x--',
            '-x-x-',
            'x---x',
        ],
        'y':[
            '-----',
            '-----',
            'x---x',
            'x---x',
            'x---x',
            'x---x',
            '-xxxx',
            '----x',
            '-xxx',
        ],
        'z':[
            '-----',
            '-----',
            'xxxxx',
            '---x-',
            '--x--',
            '-x---',
            'xxxxx',
        ],
        '.':[
            '-',
            '',
            '',
            '',
            '',
            '',
            'x',
        ],
        ',':[
            '-',
            '',
            '',
            '',
            '',
            '',
            'x',
            'x',
        ],
        ':':[
            '-',
            '',
            'x',
            '',
            '',
            'x',
            '',
            '',
        ],
        '(':[
            '-x',
            'x',
            'x',
            'x',
            'x',
            'x',
            '-x',
        ],
        ')':[
            'x-',
            '-x',
            '-x',
            '-x',
            '-x',
            '-x',
            'x',
        ],
        '0':[
            '-xxx-',
            'x---x',
            'x---x',
            'x-x-x',
            'x---x',
            'x---x',
            '-xxx-',
        ],
        '1':[
            '--x--',
            'xxx--',
            '--x--',
            '--x--',
            '--x--',
            '--x--',
            'xxxxx',
        ],
        '2':[
            '-xxx-',
            'x---x',
            '----x',
            '---x-',
            '--x--',
            '-x---',
            'xxxxx',
        ],
        '3':[
            '-xxx-',
            'x---x',
            '----x',
            '-xxx-',
            '----x',
            'x---x',
            '-xxx-',
        ],
        '4':[
            '---x-',
            '--xx-',
            '-x-x-',
            'x--x-',
            'xxxxx',
            '---x-',
            '---x-',
        ],
        '5':[
            'xxxxx',
            'x----',
            'x----',
            'xxxx-',
            '----x',
            '----x',
            'xxxx-',
        ],
        '6':[
            '-xxx-',
            'x---x',
            'x----',
            'xxxx-',
            'x---x',
            'x---x',
            '-xxx-',
        ],
        '7':[
            'xxxxx',
            '----x',
            '---x-',
            '--x--',
            '--x--',
            '--x--',
            '--x--',
        ],
        '8':[
            '-xxx-',
            'x---x',
            'x---x',
            '-xxx-',
            'x---x',
            'x---x',
            '-xxx-',
        ],
        '9':[
            '-xxx-',
            'x---x',
            'x---x',
            '-xxxx',
            '----x',
            'x---x',
            '-xxx-',
        ],
        '/':[
            '----x',
            '---x-',
            '---x-',
            '--x--',
            '-x---',
            '-x---',
            'x----',
        ],
        '%':[
            '----x',
            '-x-x-',
            '---x-',
            '--x--',
            '-x---',
            '-x-x-',
            'x----',
        ],
        '?':[
            '-xxx-',
            'x---x',
            '----x',
            '---x-',
            '--x--',
            '-----',
            '--x--',
        ],
        '$':[
            '-xxx-',
            'x-x-x',
            'x-x--',
            '-xxx-',
            '--x-x',
            'x-x-x',
            '-xxx-',
        ],
        '+':[
            '---',
            '---',
            '-x-',
            'xxx',
            '-x-',
            '---',
            '---',
        ],
        '!':[
            '-x-',
            '-x-',
            '-x-',
            '-x-',
            '-x-',
            '---',
            '-x-',
        ],
        ' ':[
            '-----',
            '-----',
            '-----',
            '-----',
            '-----',
            '-----',
            '-----',
        ],
    };
    function findwidth(txt,s){
        var w = 0;
        var sz = s/7;
        for(var i = 0; i < txt.length; i ++){
            for(var j = 0; j < txt[i].length; j ++){
                w += letters[txt[i][j]][0].length * sz +sz;
            }
        }
        return(w);
    }
    
    return(
        function(txt,x,y,size,align){
            if(txt !== undefined){
            txt = txt.toString().split('\n');
            var s = size/7;
            for(var i = 0; i < txt.length; i ++){
                var w = 0;
                pushMatrix();
                translate(x-findwidth(txt[i],size)/2+size/2,y-(txt.length*size*1.5)/2);
                if(align){
                    translate(findwidth(txt[i],size)/2+size/2,0);
                }
                scale(3);
        
                for(var j = 0; j < txt[i].length; j ++){
                    var art = letters[txt[i][j]];
                    
                    for(var k = 0; k < art.length; k ++){
                        for(var l = 0; l < art[k].length; l ++){
                            if(art[k][l] === 'x'){
                                
                                rect(~~(w+l*s)/3,~~(i*size*1.5+k*s)/3,(ceil(s)+1)/3,(ceil(s)+1)/3);
                            }
                        }
                    }
                    w += ~~((art[0].length+1) * s);
                }
                popMatrix();
            }
            }  
        }
    );
})();

// Pixel art images
var imgs = (function(){
    return {
        groundTile: {
            pixelSize:4,
            pallet:{
                'a':color(129,99,105),
                'b':color(122, 93, 101),
                'c':color(133, 104, 112),
            },
            art:[
                'bcababcacabcbcb',
                'bbbabacabcbacab',
                'aacbabbacbabbaa',
                'bababcbacacbaca',
                'baacabacabcbabc',
                'babcbcbacbcaaca',
                'abababababbaaba',
                'bcabcbabcababba',
                'aabbaabaabaacbc',
                'bbcbcabcabcbbba',
                'acbaabbabaacacb',
                'acacbacabcabacb',
                'babbaababaaccab',
                'bbcacbcbbaabbaa',
                'acbabcbacbacabc',
            ],
        },
        wallFrontTop: {
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'b':color(75, 68, 79),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'g':color(79, 69, 72),
                'h':color(255,0),
                
            },
            art:[
                'ggggggggggggggg',
                'addaddadddadada',
                'ddaddadadaaadad',
                'dadadadaadddada',
                'ggggggggggggggg',
                'efffeffefffefff',
                'ebbebbfebbfebbf',
                'eeeeebfebbeeebf',
                'efffeeeeebefeee',
                'ebbfeffffebbffe',
                'bbeeebbbeebbfee',
                'eefffebeffeeeff',
                'febbbfebbbfebbb',
                'feeeefebbeeebbb',
                'eefffeeeefffeee',
            ],
            d:function(){
                for(var i = 24; i < 60; i += 4){
                    fill(0,i-24);
                    rect(0,i,60,4);
                }
            }
        },
        WallFrontTopBottom:{
            pixelSize:4,
            pallet:{
                'a':color(75, 68, 79),
                'b':color(48, 52, 59),
                'c':color(88, 77, 94),
                'd':color(255,0),
                'e':color(255,0),
                'f':color(255,0),
            },
            art:[
                'baaacbccbaacbcc',
                'bbbbbaacbabbaac',
                'bccccbacbbcbaac',
                'baaaacbbbaacbbb',
                'bbbbbbcccbacbcc',
                'cbcccbaaabbbbaa',
                'baaacbbbbcccbac',
                'babbbcccbaaacbc',
                'bbccbaacbbbacbb',
                'ccaabaaaccbbbba',
                'bbbbbbbbbbbbbbb',
                'deffeddfedfeedd',
                'edfeffdefdefdfd',
                'dfffedefdefdfee',
                'feddedefddfeefd',
            
            ],
            d:function(){
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(0,i,60,4);
                }
            },  
        },
        bottomRightCorner: {
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'b':color(75, 68, 79),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'g':color(79, 69, 72),
                'h':color(255,0),
                
            },
            art:[
                'gggggaadaghhhhh',
                'addaddaddghhhhh',
                'ddaddadadghhhhh',
                'dadadadaaghhhhh',
                'gggggggggghhhhh',
                'efffeffeffhhhhh',
                'ebbebbfebbhhhhh',
                'eeeeebfebbhhhhh',
                'efffeeeeebhhhhh',
                'ebbfeffffehhhhh',
                'bbeeebbbeehhhhh',
                'eefffebeffhhhhh',
                'febbbfebbbhhhhh',
                'feeeefebbehhhhh',
                'eefffeeeefhhhhh',
            ],
            d:function(){
                for(var i = 24; i < 60; i += 4){
                    fill(0,i-24);
                    rect(0,i,60,4);
                }
            }
        },
        bottomRightCorner2:{
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'b':color(75, 68, 79),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
            },
            art:[
                'gggggddadgjikki',
                'addadadddgjiiij',
                'ddadadadagkikji',
                'daadadaadgijjik',
                'ggggggggggjiijk',
                'efffeffeffkkjik',
                'ebbebbfebbiiikj',
                'eeeeebfebbkijik',
                'efffeeeeebiiikj',
                'ebbfeffffejkkji',
                'bbeeebbbeekiiik',
                'eefffebeffikjki',
                'febbbfebbbjikij',
                'feeeefebbeijiji',
                'eefffeeeefkikij',
            ],
            d:function(){
                for(var i = 24; i < 60; i += 4){
                    fill(0,i-24);
                    rect(0,i,60,4);
                }
            }
        },
        bottomRightCornerBottom:{
            pixelSize:4,
            pallet:{
                'a':color(75, 68, 79),
                'b':color(48, 52, 59),
                'c':color(88, 77, 94),
                'd':color(255,0),
                'e':color(255,0),
                'f':color(255,0),
            },
            art:[
                'baaacbccbaddddd',
                'bbbbbaacbaddddd',
                'bccccbacbbddddd',
                'baaaacbbbaddddd',
                'bbbbbbcccbddddd',
                'cbcccbaaabddddd',
                'baaacbbbbcddddd',
                'babbbcccbaddddd',
                'bbccbaacbbddddd',
                'ccaabaaaccddddd',
                'bbbbbbbbbbddddd',
                'deffeddfedfeedd',
                'edfeffdefdefdfd',
                'dfffedefdefdfee',
                'feddedefddfeefd',
            
            ],
            d:function(){
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(0,i,60,4);
                }
            },  
        },
        bottomRightCornerBottom2:{
            pixelSize:4,
            pallet:{
                'a':color(75, 68, 79),
                'b':color(48, 52, 59),
                'c':color(88, 77, 94),
                'd':color(109,89,95),
                'e':color(112, 83, 91),
                'f':color(123, 94, 102),
            },
            art:[
                'baaacbccbadedef',
                'bbbbbaacbaedfed',
                'bccccbacbbdefef',
                'baaaacbbbaefdee',
                'bbbbbbcccbdffef',
                'cbcccbaaabeeded',
                'baaacbbbbcdfefe',
                'babbbcccbadedfd',
                'bbccbaacbbdeedd',
                'ccaabaaaccefeff',
                'bbbbbbbbbbddfde',
                'deffeddfedfeedd',
                'edfeffdefdefdfd',
                'dfffedefdefdfee',
                'feddedefddfeefd',
            
            ],
            d:function(){
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(0,i,40,4);
                }
            },  
        },
        wallFront : {
            pixelSize:4,
            pallet:{
                'a':color(75, 68, 79),
                'b':color(48, 52, 59),
                'c':color(88, 77, 94),
                'd':color(109,89,95),
                'e':color(112, 83, 91),
                'f':color(123, 94, 102),
            },
            art:[
                'baaacbccbaacbcc',
                'bbbbbaacbabbaac',
                'bccccbacbbcbaac',
                'baaaacbbbaacbbb',
                'bbbbbbcccbacbcc',
                'cbcccbaaabbbbaa',
                'baaacbbbbcccbac',
                'babbbcccbaaacbc',
                'bbccbaacbbbacbb',
                'ccaabaaaccbbbba',
                'bbbbbbbbbbbbbbb',
                'deffeddfedfeedd',
                'edfeffdefdefdfd',
                'dfffedefdefdfee',
                'feddedefddfeefd',
            
            ],
            d:function(){
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(0,i,60,4);
                }
            },  
        },
        barrel:{
            pixelSize:4,
            pallet:{
                'a':color(129,99,105),
                'b':color(122, 93, 101),
                'c':color(133, 104, 112),
                'd':color(153),
                'e':color(136),
                'f':color(50),
                'g':color(78,55,53),
                'h':color(97,64,60),
                'i':color(111,71,67),
            },
            art:[
                'bcabafffffbcbcb',
                'bbbafeeeedfacab',
                'aacfeghiihdfbaa',
                'bafeghhiihhdfca',
                'bafeghiiiihdfba',
                'baffeghhhhdffca',
                'abfggeeeedhhfba',
                'bcfdgiihiihdfba',
                'aafgdiihiidhfbb',
                'bbfggdddddhhfba',
                'acfgiiihiihhfcb',
                'acfgiiihiihhfcb',
                'babfgiihiihfcab',
                'bbcafhhhhhfbbaa',
                'acbabfffffacabc',
            ],
        },
        topBanner:{
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'b':color(75, 68, 79),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(163),
                'j':color(136),
                'k':color(151,56,67),
                'l':color(119,48,56),
                'm':color(226,121,51),
                'n':color(163,80,30),
            },
            art:[
                'ggggggggggggggg',
                'addaddadddadada',
                'ddaddadadaaadad',
                'dadadadaadddada',
                'ggggggggggggggg',
                'efffeffefffefff',
                'ebbebbfebbfebbf',
                'iikmkkkkkkkmkii',
                'jjlnlllllllnljj',
                'eblnkkkkkkknlfe',
                'bblmkkkkkkkmlee',
                'eekmkkkkkkkmkff',
                'fekmkkkkbkkmkbb',
                'fekmkkkkkkkmkbb',
                'eekmkkkkkkkmkee',
            ],
            d:function(){
                for(var i = 24; i < 60; i += 4){
                    fill(0,i-24);
                    rect(0,i,60,4);
                }
            }
        },
        bottomBanner:{
            pixelSize:4,
            pallet:{
                'a':color(75, 68, 79),
                'b':color(48, 52, 59),
                'c':color(88, 77, 94),
                'd':color(109,89,95),
                'e':color(112, 83, 91),
                'f':color(123, 94, 102),
                'm':color(226,121,51),
                'k':color(151,56,67),
            },
            art:[
                'bakmkbkkkkkmkcc',
                'bbkmkkkkkkkmkac',
                'bckmkkkckakmkac',
                'bakmkkkkkakmkbb',
                'bbbmkbkkkbkmkcc',
                'cbcmkbkkkbkmbaa',
                'baaacbbbbckmbac',
                'babbbcccbaaacbc',
                'bbccbaacbbbacbb',
                'ccaabaaaccbbbba',
                'bbbbbbbbbbbbbbb',
                'deffeddfedfeedd',
                'edfeffdefdefdfd',
                'dfffedefdefdfee',
                'feddedefddfeefd',
            
            ],
            d:function(){
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(0,i,60,4);
                }
            },  
        },
        topRightCorner: {
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'b':color(75, 68, 79),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'g':color(79, 69, 72),
                'h':color(255,0)
            },
            art:[
                'gggggggggghhhhh',
                'addaddaddghhhhh',
                'ddaddadadghhhhh',
                'aadadadaaghhhhh',
                'gggggdaadghhhhh',
                'efffgaddaghhhhh',
                'ebbegdaddghhhhh',
                'eeeegadaaghhhhh',
                'efffgdaddghhhhh',
                'ebbfgadadghhhhh',
                'bbeegdaadghhhhh',
                'eeffgdadaghhhhh',
                'febbgddadghhhhh',
                'feeegdaadghhhhh',
                'eeffgaddaghhhhh',
            ],
            d:function(){
                for(var i = 24; i < 60; i += 4){
                    fill(0,i-24);
                    rect(0,i,20,4);
                }
            }
        },
        topRightCorner2: {
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'b':color(75, 68, 79),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
            },
            art:[
                'ggggggggggijkjk',
                'addaddaddgkjikj',
                'ddaddadadgjikji',
                'aadadadaagikjik',
                'gggggdaadgkijkj',
                'efffgaddagkjiki',
                'ebbegdaddgijkjk',
                'eeeegadaagjijij',
                'efffgdaddgkkiji',
                'ebbfgadadgijikj',
                'bbeegdaadgjkiji',
                'eeffgdadagjijkk',
                'febbgddadgjkijk',
                'feeegdaadgijkij',
                'eeffgaddagkjikj',
            ],
            d:function(){
                for(var i = 24; i < 60; i += 4){
                    fill(0,i-24);
                    rect(0,i,20,4);
                }
            }
        },
        rightBottom : {
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'b':color(75, 68, 79),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
            },
            art:[
                'ebbbgaddaghhhhh',
                'eeeegdaddghhhhh',
                'efffgadadghhhhh',
                'ebbbgadaaghhhhh',
                'eeeegdaadghhhhh',
                'feffgaddaghhhhh',
                'ebbbgdaddghhhhh',
                'ebeegadaaghhhhh',
                'eeffgdaddghhhhh',
                'ffbbgadadghhhhh',
                'eeeegdaadghhhhh',
                'ijkigdadaghhhhh',
                'jkijgddadghhhhh',
                'kkjigdaadghhhhh',
                'jkjkgaddaghhhhh',
            ],
            d:function(){
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(0,i,20,4);
                }
            },  
        },
        rightSide:{
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'd':color(168, 137, 131),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
            },
            art:[
                'jkijgaddaghhhhh',
                'ijjkgdaddghhhhh',
                'kkijgadadghhhhh',
                'ijjkgadaaghhhhh',
                'kijigdaadghhhhh',
                'ijkigaddaghhhhh',
                'kiikgdaddghhhhh',
                'kkjigadaaghhhhh',
                'jikjgdaddghhhhh',
                'kijigadadghhhhh',
                'ikjkgdaadghhhhh',
                'ijkigdadaghhhhh',
                'jkijgddadghhhhh',
                'kkjigdaadghhhhh',
                'jkjkgaddaghhhhh',
            ],
        },
        rightSideWall:{
            pixelSize:4,
            pallet:{
                'a':color(75, 68, 79),
                'b':color(48, 52, 59),
                'c':color(88, 77, 94),
                'd':color(178,149,143),
                'e':color(168, 137, 131),
                'f':color(79, 69, 72),
                'g':color(0),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
            },
            art:[
                'baacfededfikjjk',
                'bbbbfeddefjikij',
                'ccccfddedfikiki',
                'aaaafeedefjjijk',
                'bbbbfdeddfkjkjj',
                'bcccfededfjkkji',
                'aaacfdeeefiijkj',
                'abbbfededfkjijk',
                'bccbfdedefkikij',
                'caabfededfijkji',
                'bbbbfeedefjkjii',
                'ggggfeddefijikj',
                'ggggfddedfjkjji',
                'ggggfeedefkiiij',
                'ggggfdeddfijkji',
        
            ],
            d:function(){
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(0,i,20,4);
                }
            },  
        },
        leftSide :{
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'd':color(168, 137, 131),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
            },
            art:[
                'hhhhhgaddagijij',
                'hhhhhgdaddgjkik',
                'hhhhhgadadgkiji',
                'hhhhhgadaagkjij',
                'hhhhhgdaadgikji',
                'hhhhhgaddagjikj',
                'hhhhhgdaddgkjik',
                'hhhhhgadaagjkii',
                'hhhhhgdaddgikkj',
                'hhhhhgadadgjijk',
                'hhhhhgdaadgkkij',
                'hhhhhgdadagjijk',
                'hhhhhgddadgjiki',
                'hhhhhgdaadgikjk',
                'hhhhhgaddagkjij',
            ],
        },
        leftSideWall: {
            pixelSize:4,
            pallet:{
                'a':color(75, 68, 79),
                'b':color(48, 52, 59),
                'c':color(88, 77, 94),
                'd':color(255,0),
                'e':color(178,149,143),
                'f':color(168, 137, 131),
                'g':color(79, 69, 72),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
            },
            art:[
                'kjikgeffegacbcc',
                'jikjgfefegbbaac',
                'kjikgefefgcbaac',
                'jijigfefegacbbb',
                'ikijgefefgacbcc',
                'ijikgeffegbbbaa',
                'ikijgeefegccbac',
                'ijkigffefgaacbc',
                'kijkgeffegbacbb',
                'jkijgfefegbbbba',
                'ijkigfeefgbbbbb',
                'jkjigeefegddddd',
                'ijkjgfeffgddddd',
                'kjikgefefgddddd',
                'jijkgeffegddddd',
            
            ],
            d:function(){
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(36,i,60,4);
                }
            },  
        },
        bottomLeftCorner: {
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'b':color(75, 68, 79),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'g':color(79, 69, 72),
                'h':color(255,0),
                
            },
            art:[
                'hhhhhgddaaggggg',
                'hhhhhgadddadada',
                'hhhhhgdadaaadad',
                'hhhhhgdaadddada',
                'hhhhhgggggggggg',
                'hhhhhffefffefff',
                'hhhhhbfebbfebbf',
                'hhhhhbfebbeeebf',
                'hhhhheeeebefeee',
                'hhhhhffffebbffe',
                'hhhhhbbbeebbfee',
                'hhhhhebeffeeeff',
                'hhhhhfebbbfebbb',
                'hhhhhfebbeeebbb',
                'hhhhheeeefffeee',
            ],
            d:function(){
                for(var i = 24; i < 60; i += 4){
                    fill(0,i-24);
                    rect(0,i,60,4);
                }
            }
        },
        bottomLeftCorner2: {
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'b':color(75, 68, 79),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
            },
            art:[
                'ijjigddaagggggg',
                'jikjgadddadadad',
                'kkikgdadaaadada',
                'ijjigdaadddadad',
                'kikjggggggggggg',
                'jkikffefffeffff',
                'ikjibfebbfebbbf',
                'jikjbfebbeeebbf',
                'kjikeeeebefeeee',
                'ijjiffffebbfffe',
                'kikjbbbeebbfeee',
                'jkikebeffeeefff',
                'ikjifebbbfebbbb',
                'jikjfebbeeebbbb',
                'kjikeeeefffeeee',
            ],
            d:function(){
                for(var i = 24; i < 60; i += 4){
                    fill(0,i-24);
                    rect(16,i,60,4);
                }
            }
        },
        bottomLeftCornerBottom: {
            pixelSize:4,
            pallet:{
                'a':color(75, 68, 79),
                'b':color(48, 52, 59),
                'c':color(88, 77, 94),
                'd':color(255,0),
                'e':color(255,0),
                'f':color(255,0),
            },
            art:[
                'dddddbccbaacbcc',
                'dddddaacbabbaac',
                'dddddbacbbcbaac',
                'dddddcbbbaacbbb',
                'dddddbcccbacbcc',
                'dddddbaaabbbbaa',
                'dddddbbbbcccbac',
                'dddddcccbaaacbc',
                'dddddaacbbbacbb',
                'dddddaaaccbbbba',
                'dddddbbbbbbbbbb',
                'deffeddfedfeedd',
                'edfeffdefdefdfd',
                'dfffedefdefdfee',
                'feddedefddfeefd',
            
            ],
            d:function(){
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(0,i,60,4);
                }
            },  
        },
        bottomLeftCornerBottom2: {
            pixelSize:4,
            pallet:{
                'a':color(75, 68, 79),
                'b':color(48, 52, 59),
                'c':color(88, 77, 94),
                'd':color(109,89,95),
                'e':color(112, 83, 91),
                'f':color(123, 94, 102),
                
            },
            art:[
                'efefbcccbaacbcc',
                'dffdaaacbabbaac',
                'edfebaacbbcbaac',
                'defdbbbbbaacbbb',
                'fddfbccccbacbcc',
                'fefdbaaaabbbbaa',
                'edfebbbbbcccbac',
                'efdeccccbaaacbc',
                'dffdaaacbbbacbb',
                'dedfaaaaccbbbba',
                'defdbbbbbbbbbbb',
                'deffeddfedfeedd',
                'edfeffdefdefdfd',
                'dfffedefdefdfee',
                'feddedefddfeefd',
            
            ],
            d:function(){
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(16,i,60,4);
                }
            },  
        },
        TopLeftCornerBottom: {
            pixelSize:4,
            pallet:{
                'a':color(75, 68, 79),
                'b':color(48, 52, 59),
                'c':color(88, 77, 94),
                'd':color(109,89,95),
                'e':color(112, 83, 91),
                'f':color(123, 94, 102),
                'g':color(255,0),
                'h':color(178,149,143),
                'i':color(168, 137, 131),
                'j':color(79, 69, 72),
            },
            art:[
                'gggggjhhhhjcbcc',
                'gggggjhhiijbaac',
                'gggggjiihijbaac',
                'gggggjhihhjcbbb',
                'gggggjihihjcbcc',
                'gggggjiihijbbaa',
                'gggggjhihhjcbac',
                'gggggjihiijacbc',
                'gggggjhihhjacbb',
                'gggggjhhihjbbba',
                'gggggjihhijbbbb',
                'gggggjhihijeedd',
                'gggggjihihjfdfd',
                'gggggjhihijdfee',
                'gggggjihihjeefd',
            
            ],
            d:function(){
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(40,i,40,4);
                }
            },
        },
        TopLeftCorner: {
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'b':color(75, 68, 79),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'g':color(79, 69, 72),
                'h':color(255,0)
            },
            art:[
                'hhhhhgggggggggg',
                'hhhhhgadddadada',
                'hhhhhgdadaaadad',
                'hhhhhgdaadddada',
                'hhhhhgaddaggggg',
                'hhhhhgadadgefff',
                'hhhhhgdadagebbf',
                'hhhhhgaddageebf',
                'hhhhhgadadgfeee',
                'hhhhhgddadgbffe',
                'hhhhhgadaagbfee',
                'hhhhhgdaddgeeff',
                'hhhhhgadaagebbb',
                'hhhhhgdddagbbbb',
                'hhhhhgdaadgfeee',
            ],
            d:function(){
                for(var i = 24; i < 60; i += 4){
                    fill(0,i-24);
                    rect(40,i,60,4);
                }
            }
        },
        topLeftCorner2: {
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'b':color(75, 68, 79),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
            },
            art:[
                'ijjkggggggggggg',
                'jkikgadddadadaa',
                'kjkjgdadaaadadd',
                'kijigdaadddadaa',
                'ijikgaddagggggg',
                'jkjigadadgeffff',
                'iikjgdadagebbbf',
                'kjjigaddageebbf',
                'jkikgadadgfeeee',
                'ikkjgddadgbfffe',
                'jjikgadaagbfeee',
                'kijigdaddgeefff',
                'kjijgadaagebbbb',
                'jkikgdddagbbbbb',
                'ikjigdaadgfeeee',
            ],
            d:function(){
                for(var i = 24; i < 60; i += 4){
                    fill(0,i-24);
                    rect(40,i,60,4);
                }
            }
        },
        WallFrontTorch:{
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'b':color(75, 68, 79),
                'c':color(112, 97, 101),
                'd':color(168, 137, 131),
                'e':color(48, 52, 59),
                'f':color(88, 77, 94),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(97, 53, 19),
                'j':color(235, 213, 127),
                'k':color(235, 178, 129),
            },
            art:[
                'ggggggggggggggg',
                'addaddadddadada',
                'ddaddadadaaadad',
                'dadadadaadddada',
                'ggggggggggggggg',
                'efffeffefffefff',
                'ebbebbfebbfebbf',
                'eeeeebfebbeeebf',
                'efffeeeeebefeee',
                'ebbfefjffebbffe',
                'bbeeebjbeebbfee',
                'eefffjkekfeeeff',
                'febbbjkkkbfebbb',
                'feeeejjkbeeebbb',
                'eefffekeefffeee',
            ],
            d:function(){
                fill(235, 178, 129,20);
                ellipse(25,50,40,40);
                ellipse(25,50,20,20);
                fill(235, 213, 127,20);
                ellipse(25,50,60,60);
                for(var i = 24; i < 60; i += 4){
                    fill(0,i-24);
                    rect(0,i,60,4);
                }
            }
        },
        WallFrontTorchBottom:{
            pixelSize:4,
            pallet:{
                'a':color(75, 68, 79),
                'b':color(48, 52, 59),
                'c':color(88, 77, 94),
                'd':color(109,89,95),
                'e':color(112, 83, 91),
                'f':color(123, 94, 102),
                'g': color(105, 78, 69),
                'h': color(87, 68, 62),
            },
            art:[
                'baaacgghbaacbcc',
                'bbbbbgghbabbaac',
                'bccccghhbbcbaac',
                'baaaaghhbaacbbb',
                'bbbbbghccbacbcc',
                'cbcccghaabbbbaa',
                'baaachhbbcccbac',
                'babbbcccbaaacbc',
                'bbccbaacbbbacbb',
                'ccaabaaaccbbbba',
                'bbbbbbbbbbbbbbb',
                'deffeddfedfeedd',
                'edfeffdefdefdfd',
                'dfffedefdefdfee',
                'feddedefddfeefd',
            
            ],
            d:function(){
                fill(235, 178, 129,50);
                ellipse(25,-10,40,40);
                ellipse(25,-10,20,20);
                fill(235, 213, 127,20);
                ellipse(25,0,60,60);
                for(var i = 0; i < 44; i += 4){
                    fill(0,i+36);
                    rect(0,i,60,4);
                }
                
            },
        },
        TorchRight:{
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'd':color(168, 137, 131),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
                'l':color(235, 213, 127),
                'm':color(235, 178, 129),
                'n': color(105, 78, 69),
                'o': color(87, 68, 62),
            },
            art:[
                'jjljgaddaghhhhh',
                'iklkgdaddghhhhh',
                'mimlgadadghhhhh',
                'mmmlgadaaghhhhh',
                'jmllgdaadghhhhh',
                'ijligaddaghhhhh',
                'knoogdaddghhhhh',
                'knoogadaaghhhhh',
                'jnnogdaddghhhhh',
                'knnogadadghhhhh',
                'iknogdaadghhhhh',
                'ijnogdadaghhhhh',
                'jkkngddadghhhhh',
                'kkjigdaadghhhhh',
                'jkjkgaddaghhhhh',
            ],
        },
        torchLeft:{
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'd':color(168, 137, 131),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
                'l':color(235, 213, 127),
                'm':color(235, 178, 129),
                'n': color(105, 78, 69),
                'o': color(87, 68, 62),
            },
            art:[
                'hhhhhgaddagilij',
                'hhhhhgdaddgjlik',
                'hhhhhgadadglmjm',
                'hhhhhgadaaglmmm',
                'hhhhhgdaadgllmi',
                'hhhhhgaddagjlkj',
                'hhhhhgdaddgoonk',
                'hhhhhgadaagooni',
                'hhhhhgdaddgonnj',
                'hhhhhgadadgonnk',
                'hhhhhgdaadgonij',
                'hhhhhgdadagonjk',
                'hhhhhgddadgoiki',
                'hhhhhgdaadgikjk',
                'hhhhhgaddagkjij',
            ],
        },
        PlayerPassive1: {
            pixelSize:3,
            pallet:{
                'a':color(255,0),
                'b':color(50),
                'c':color(230, 220, 187),
                'd':color(102, 60, 18),
                'e':color(74, 41, 9),
                'f':color(97, 134, 194),
                'g':color(62, 105, 173),
                'h':color(204, 194, 159),
                'i':color(117, 91, 26),
            },
            art:[
                'aaaaaaaaaaaaaaaaaaaa',
                'aaaaaaddiiiiiaaaaaaa',
                'aaaaaddddddiiiaaaaaa',
                'aaaaeedddddddddadaaa',
                'aaaeeedhhhhhhddddaaa',
                'aaaeeehcccccccddaaaa',
                'aaaeeehccccccccaaaa',
                'aaaehccccbccbccaaaaa',
                'aaaehccccbccbccaaaaa',
                'aaaehhcccccccccaaaaa',
                'aaaaeehccccccccaaaaa',
                'aaaaaehccccccccaaaaa',
                'aaaaaagggggggaaaaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaahcaggfffffaccaaaa',
                'aaahhaggfffffahcaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeaaaaadaaaaaaa',
                'aaaaaaeaaaaadaaaaaaa',
                'aaaaaaeaaaaadaaaaaaa',
                'aaaaaabaaaaabaaaaaaa',
                'aaaaaabbaaaabbaaaaaa',
                
            ],
        },
        PlayerPassive2:{
            pixelSize:3,
            pallet:{
                'a':color(255,0),
                'b':color(50),
                'c':color(230, 220, 187),
                'd':color(102, 60, 18),
                'e':color(74, 41, 9),
                'f':color(97, 134, 194),
                'g':color(62, 105, 173),
                'h':color(204, 194, 159),
                'i':color(117, 91, 26),
            },
            art:[
                'aaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaddiiiiiaaaaaaa',
                'aaaaaaddddddiiiaaaaaa',
                'aaaaaeedddddddddaaaaa',
                'aaaaeeedhhhhhhddddaaa',
                'aaaaeeehcccccccddaaaa',
                'aaaaeeehccccccccaaaaa',
                'aaaaehccccbccbccaaaaa',
                'aaaaehccccbccbccaaaaa',
                'aaaaehhcccccccccaaaaa',
                'aaaaaeehccccccccaaaaa',
                'aaaaaaehccccccccaaaaa',
                'aaaaaagggggggaaaaaaaa',
                'aaahcaggfffffaaaaaaa',
                'aaahhaggfffffaaaaaaa',
                'aaaaaaggfffffaccaaaa',
                'aaaaaaggfffffahcaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeaaaaadaaaaaaa',
                'aaaaaaeaaaaaddaaaaaa',
                'aaaaaaeaaaaaadaaaaaa',
                'aaaaaabaaaaaabaaaaaa',
                'aaaaaabbaaaaabbaaaaa',
                
            ],
        },
        PlayerPassive3 :  {
            pixelSize:3,
            pallet:{
                'a':color(255,0),
                'b':color(50),
                'c':color(230, 220, 187),
                'd':color(102, 60, 18),
                'e':color(74, 41, 9),
                'f':color(97, 134, 194),
                'g':color(62, 105, 173),
                'h':color(204, 194, 159),
                'i':color(117, 91, 26),
            },
            art:[
                'aaaaaaaaaaaaaaaaaaaa',
                'aaaaaddiiiiiaaaaaaa',
                'aaaaddddddiiiaaaaaa',
                'aaaeedddddddddadaaa',
                'aaeeedhhhhhhddddaaa',
                'aaeeehcccccccddaaaa',
                'aaeeehccccccccaaaaa',
                'aaehccccbccbccaaaaa',
                'aaehccccbccbccaaaaa',
                'aaehhcccccccccaaaaa',
                'aaaeehccccccccaaaaa',
                'aaaaehccccccccaaaaa',
                'aaaaaagggggggaaaaaaa',
                'aaaaaaggfffffaccaaaa',
                'aaaaaaggfffffahcaaaa',
                'aaahcaggfffffaaaaaaa',
                'aaahhaggfffffaaaaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeaaaaadaaaaaaa',
                'aaaaaaeaaaaadaaaaaaa',
                'aaaaaaeaaaaadaaaaaaa',
                'aaaaaabaaaaabaaaaaaa',
                'aaaaaabbaaaabbaaaaaa',
                
            ],
        },
        PlayerMotion1:{
            pixelSize:3,
            pallet:{
                'a':color(255,0),
                'b':color(50),
                'c':color(230, 220, 187),
                'd':color(102, 60, 18),
                'e':color(74, 41, 9),
                'f':color(97, 134, 194),
                'g':color(62, 105, 173),
                'h':color(204, 194, 159),
                'i':color(117, 91, 26),
            },
            art:[
                'aaaaaaaaaaaaaaaaaaaa',
                'aaaaaaddiiiiiaaaaaaa',
                'aaaaaddddddiiiaaaaaa',
                'aaaaeedddddddddadaaa',
                'aaaeeedhhhhhhddddaaa',
                'aaaeeehcccccccddaaaa',
                'aaaeeehccccccccaaaa',
                'aaaehccccbccbccaaaaa',
                'aaaehccccbccbccaaaaa',
                'aaaehhcccccccccaaaaa',
                'aaaaeehccccccccaaaaa',
                'aaaaaehccccccccaaaaa',
                'aaaaaagggggggaaaaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaahcaggfffffaccaaaa',
                'aaahhaggfffffahcaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeaaaaadaaaaaaa',
                'aaaaaabaaaaaddaaaaaa',
                'aaaaaabaaaaaadaaaaaa',
                'aaaaaabaaaaaabaaaaaa',
                'aaaaaabbaaaaabbaaaaa',
                
            ],
        },
        PlayerMotion2:  {
            pixelSize:3,
            pallet:{
                'a':color(255,0),
                'b':color(50),
                'c':color(230, 220, 187),
                'd':color(102, 60, 18),
                'e':color(74, 41, 9),
                'f':color(97, 134, 194),
                'g':color(62, 105, 173),
                'h':color(204, 194, 159),
                'i':color(117, 91, 26),
            },
            art:[
                'aaaaaaaaaaaaaaaaaaaa',
                'aaaaaaddiiiiiaaaaaaa',
                'aaaaaddddddiiiaaaaaa',
                'aaaaeedddddddddadaaa',
                'aaaeeedhhhhhhddddaaa',
                'aaaeeehcccccccddaaaa',
                'aaaeeehccccccccaaaa',
                'aaaehccccbccbccaaaaa',
                'aaaehccccbccbccaaaaa',
                'aaaehhcccccccccaaaaa',
                'aaaaeehccccccccaaaaa',
                'aaaaaehccccccccaaaaa',
                'aaaaaagggggggaaaaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaahcaggfffffaccaaaa',
                'aaahhaggfffffahcaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaaeeaaadaaaaaaa',
                'aaaaaaaeeaaadaaaaaaa',
                'aaaaaaeeaaaadaaaaaaa',
                'aaaaabbaaaaabaaaaaaa',
                'aaaaabaaaaaabbaaaaaa',
                
            ],
        },
        PlayerMotion3: {
            pixelSize:3,
            pallet:{
                'a':color(255,0),
                'b':color(50),
                'c':color(230, 220, 187),
                'd':color(102, 60, 18),
                'e':color(74, 41, 9),
                'f':color(97, 134, 194),
                'g':color(62, 105, 173),
                'h':color(204, 194, 159),
                'i':color(117, 91, 26),
            },
            art:[
                'aaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaddiiiiiaaaaaaa',
                'aaaaaaddddddiiiaaaaaa',
                'aaaaaeedddddddddaaaaa',
                'aaaaeeedhhhhhhddddaaa',
                'aaaaeeehcccccccddaaaa',
                'aaaaeeehccccccccaaaa',
                'aaaaehccccbccbccaaaaa',
                'aaaaehccccbccbccaaaaa',
                'aaaaehhcccccccccaaaaa',
                'aaaaaeehccccccccaaaaa',
                'aaaaaaehccccccccaaaaa',
                'aaaaaagggggggaaaaaaa',
                'aaahcaggfffffaaaaaaa',
                'aaahhaggfffffaaaaaaa',
                'aaaaaaggfffffaccaaaa',
                'aaaaaaggfffffahcaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaaeeeaddaaaaaaa',
                'aaaaaaaaaeedaaaaaaaa',
                'aaaaaaaabbeaaaaaaaaa',
                'aaaaaaaababaaaaaaaa',
                'aaaaaaaaaabbaaaaaaaa',
                
            ],
        },
        PlayerMotion4 : {
            pixelSize:3,
            pallet:{
                'a':color(255,0),
                'b':color(50),
                'c':color(230, 220, 187),
                'd':color(102, 60, 18),
                'e':color(74, 41, 9),
                'f':color(97, 134, 194),
                'g':color(62, 105, 173),
                'h':color(204, 194, 159),
                'i':color(117, 91, 26),
            },
            art:[
                'aaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaddiiiiiaaaaaaa',
                'aaaaaaddddddiiiaaaaaa',
                'aaaaaeedddddddddaaaaa',
                'aaaaeeedhhhhhhddddaaa',
                'aaaaeeehcccccccddaaaa',
                'aaaaeeehccccccccaaaa',
                'aaaaehccccbccbccaaaaa',
                'aaaaehccccbccbccaaaaa',
                'aaaaehhcccccccccaaaaa',
                'aaaaaeehccccccccaaaaa',
                'aaaaaaehccccccccaaaaa',
                'aaaaaagggggggaaaaaaa',
                'aaahcaggfffffaaaaaaa',
                'aaahhaggfffffaaaaaaa',
                'aaaaaaggfffffaccaaaa',
                'aaaaaaggfffffahcaaaa',
                'aaaaaaggfffffaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeeaaaaddaaaaaa',
                'aaaaaaaeaaaaddaaaaaa',
                'aaaaaaaeaaaddaaaaaaa',
                'aaaaaaabaabbaaaaaaaa',
                'aaaaaaabbabaaaaaaaaa',
                
            ],
        },
        sword: {
            pixelSize: 1.5,
            pallet:{
                'a':color(255,0),
                'x':color(255, 224, 25),
                'y':color(234, 221, 240),
                'z':color(179, 179, 179),
            },
            art:[
                'aaayaaaaaaaa',
                'aaayaaaaaaaa',
                'aaayyaaaaaaa',
                'aaayyaaaaaaa',
                'aaayyyaaaaaa',
                'aaayyyaaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'xxxxxxxxxxaa',
                'axxxxxxxxaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaaxxaaaaaa',
                'aaaxxxxaaaaa',
                'aaaxxxxaaaaa',
                'aaaaxxaaaaaa',
            ],
        },
        PlayerAttack2:{
            pixelSize:3,
            pallet:{
                'a':color(255,0),
                'b':color(50),
                'c':color(230, 220, 187),
                'd':color(102, 60, 18),
                'e':color(74, 41, 9),
                'f':color(97, 134, 194),
                'g':color(62, 105, 173),
                'h':color(204, 194, 159),
                'i':color(117, 91, 26),
                'y':color(234, 221, 240),
                'z':color(179, 179, 179),
            },
            art:[
                'aaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaddiiiiiaaaaaaaaaaa',
                'aaaaaddddddiiiaaaaaaaaaa',
                'aaaaeedddddddddaaaaaa',
                'aaaeeedhhhhhhddddaaaa',
                'aaaeeehcccccccddyyaaa',
                'aaaeeehccccccccaayyya',
                'aaaehccccbccbccaaaayy',
                'aaaehccccbccbccazzaayy',
                'aaaehhcccccccccaaazaay',
                'aaaaeehccccccccaaaazayy',
                'aaaaaehccccccccaaaaaaay',
                'aaaaaagggggggaaaaaaaaayy',
                'aaaaaaggfffffaaaaaaa',
                'aaahcaggfffffaaaaaaa',
                'aaahhaggfffffaaaaaaa',
                'aaaaaaggfffffccaaaaa',
                'aaaaaaggfffffhcaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeaaaaadaaaaaaa',
                'aaaaaaeaaaaaddaaaaaa',
                'aaaaaaeaaaaaadaaaaaa',
                'aaaaaabaaaaaabaaaaaa',
                'aaaaaabbaaaaabbaaaaa',
                
            ],
        },
        PlayerAttack3:{
            pixelSize:3,
            pallet:{
                'a':color(255,0),
                'b':color(50),
                'c':color(230, 220, 187),
                'd':color(102, 60, 18),
                'e':color(74, 41, 9),
                'f':color(97, 134, 194),
                'g':color(62, 105, 173),
                'h':color(204, 194, 159),
                'i':color(117, 91, 26),
                'y':color(234, 221, 240),
                'z':color(179, 179, 179),
            },
            art:[
                'aaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaddiiiiiaaaaaaaaaaaa',
                'aaaaaddddddiiiaaaaaaaaaaa',
                'aaaaeedddddddddaaaaaa',
                'aaaeeedhhhhhhddddaaaa',
                'aaaeeehcccccccddyyaaa',
                'aaaeeehccccccccaayyya',
                'aaaehccccbccbccaaaayy',
                'aaaehccccbccbccazzaayy',
                'aaaehhcccccccccaaazaay',
                'aaaaeehccccccccaaaazayy',
                'aaaaaehccccccccaaaaaaay',
                'aaaaaagggggggaaaaaaaaaya',
                'aaaaaaggfffffaaaaaaaaaya',
                'aaahcaggfffffaaaaaaaaayaa',
                'aaahhaggfffffaaaaaaaayyaz',
                'aaaaaaggffccfaaaaaaayyaaz',
                'aaaaaaggffhcfaaaaaayyaaz',
                'aaaaaaeedddddaaaaaayaaz',
                'aaaaaaeedddddaaaaaaa',
                'aaaaaaeaaaaadaaaaaaa',
                'aaaaaaeaaaaaddaaaaaa',
                'aaaaaaeaaaaaadaaaaaa',
                'aaaaaabaaaaaabaaaaaa',
                'aaaaaabbaaaaabbaaaaa',
                
            ],
        },
        slime1:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(29,198,137),
                'c':color(20,166,112),
                'd':color(31,217,150),
                'e':color(75, 68, 79),
            },
            art:[
                'aaaaaaaaaa',
                'aaaaaaaaaa',
                'aaddddddaa',
                'adbbbbbbda',
                'dbbbbbbbbd',
                'bbbbbebebb',
                'cbbbbebebb',
                'cbbbbbbbbc',
                'cccbbbbbcc',
                'acccccccca',
            ],
        },
        slime2:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(29,198,137),
                'c':color(20,166,112),
                'd':color(31,217,150),
                'e':color(75, 68, 79),
            },
            art:[
                'aaaaaaaaaa',
                'aaddddddaa',
                'adbbbbbbda',
                'dbbbbbbbbd',
                'dbbbbebebb',
                'bbbbbebebb',
                'cbbbbbbbbb',
                'cbbbbbbbbc',
                'cccbbbbbcc',
                'acccccccca',
            ],
        },
        healthIcon: {
            pixelSize: 3,
            pallet: {
                'a': color(255, 0),
                'b': color(79, 62, 79),
                'c': color(255, 255, 255),
                'd': color(255, 0, 70),
                'e':color(255, 102, 102),
                'f':color(196, 0, 33)
            },
            art: [
                'abbbbaaabbbba',
                'beeedbabdddfb',
                'beccddbddddfb',
                'beceddddddffb',
                'abdddddddffba',
                'aabdddddffbaa',
                'aaabdddffbaaa',
                'aaaabdffbaaaa',
                'aaaaabfbaaaaa',
                'aaaaaabaaaaaa',
            ],
        },
        cobbleBar: {
            pixelSize: 5,
            pallet: {
                'a': color(154),
                'b': color(136),
                'c': color(148),
            },
            art: [
                'bccbbcbbbabcbcbcbabb',
                'bcbbcacbcbbabbbcbabc',
                'cbcbaacbacbcaacacbba',
                'abbccbaabcccbcbcbcbc',
                'bccbccbcbbacbcbcacbb',
                'bcccbcbcbabcccbccbcc',
                'cbbbaabbcabbbcabbbba',
            ],
        },
        door: {
            pixelSize: 2,
            pallet: {
                'a': color(255, 0),
                'b': color(48, 48, 48),
                'c': color(87, 66, 59),
                'd': color(77, 61, 56),
                'e': color(94, 79, 82),
                'f': color(255, 255, 30),
                'g': color(255, 196, 30)
            },
            art: [
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaeeeeeeeeaaaaaaaaa',
                'aaaaaaaeeeebbbbeeeeaaaaaaa',
                'aaaaaeeeebbcccdbbeeeeaaaaa',
                'aaaaeeebbcdcccdccbbeeeaaaa',
                'aaaeeebcccdcccdcccdbeeeaaa',
                'aaaeebdcccdcccdcccdcbeeaaa',
                'aaeebcdcccdcccdcccdccbeeaa',
                'aaeebcdcccdcccdcccdccbeeaa',
                'aaeebcdcccdcccdcccdccbeeaa',
                'aeebccdcccdcccdcccdcccbeea',
                'aeebccdcccdcccdcccdcccbeea',
                'aeebccdcccdcccdcccdcccbeea',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccggccdbee',
                'eebcccdcccdcccdccgffgcdbee',
                'eebcccdcccdcccdccgffgcdbee',
                'eebcccdcccdcccdcccggccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
            ],
        },
        doorLocked:{
            pixelSize: 2,
            pallet: {
                'a': color(255, 0),
                'b': color(48, 48, 48),
                'c': color(87, 66, 59),
                'd': color(77, 61, 56),
                'e': color(94, 79, 82),
                'f': color(100),
                'g':color(150)
            },
            art: [
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaaaaaaaaaaaaaaaaaa',
                'aaaaaaaaaeeeeeeeeaaaaaaaaa',
                'aaaaaaaeeeebbbbeeeeaaaaaaa',
                'aaaaaeeeebbcccdbbeeeeaaaaa',
                'aaaaeeebbcdcccdccbbeeeaaaa',
                'aaaeeebcccdcccdcccdbeeeaaa',
                'aaaeebdcccdcccdcccdcbeeaaa',
                'aaeebcdcccdcccdcccdccbeeaa',
                'aaeebcdcccdcccdcccdccbeeaa',
                'aaeebcdcccdcccdcccdccbeeaa',
                'aeebccdcccdcccdcccdcccbeea',
                'aeebccdcccdcccdcccdcccbeea',
                'aeebccdcccdcccdcccdcccbeea',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdccgggccdbee',
                'eebcccdcccdcccdcggcggcdbee',
                'eebcccdcccdcccdcgccdgcdbee',
                'eebcccdcccdcccdcfffffcdbee',
                'eebcccdcccdcccdcffbffcdbee',
                'eebcccdcccdcccdcffbffcdbee',
                'eebcccdcccdcccdcffbffcdbee',
                'eebcccdcccdcccdcfffffcdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
                'eebcccdcccdcccdcccdcccdbee',
            ],
        },
        black: {
            pixelSize: 50,
            pallet: {
                'a': color(255,0),
            },
            art: [
                'a',
            ],
        },
        wraith1:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(242, 234, 213, 150),
                'c':color(87, 61, 87, 150),
                'd':color(235, 227, 206, 150),
            },
            art:[
                'aaaaaaaadddddaaaa',
                'aaaaaaaddbbbbbaaa',
                'aaaaaadddbbbbbaaa',
                'aaaaadddbbcbbcbaa',
                'aaaaaddbbccbccbaa',
                'aaaaaddbbbbbbbbaa',
                'aaaadddbbbbbbbbaa',
                'aaaadddbbccccbaaa',
                'aaadddbbbcccbbaaa',
                'aaddddbbbbbbbaaaa',
                'adddddbbbbbbbaaaa',
                'addddddbbbbbaaaaa',
                'adddaddbbbbaaaaaa',
                'aadaaddabbbaaaaaa',
                'aaaaadaabbaaaaaaa',
            ],
        },
        wraith2:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(242, 234, 213, 150),
                'c':color(87, 61, 87, 150),
                'd':color(235, 227, 206, 150),
            },
            art:[
                'aaaaaaaadddddaaaa',
                'aaaaaaaddbbbbbaaa',
                'aaaaaaddbbbbbbaaa',
                'aaaaaddbbbcbbcbaa',
                'aaaaaddbbccbccbaa',
                'aaaaaddbbbbbbbbaa',
                'aaaadddbbbbbbbbaa',
                'aaaadddbbccccbaaa',
                'aaadddbbbbbbbbaaa',
                'aaddddbbbbbbbaaaa',
                'adddddbbbbbbbaaaa',
                'dddddddbbbbbaaaaa',
                'ddaadddbbbbaaaaaa',
                'aaadddaabbbaaaaaa',
                'aaaddaabbbaaaaaaa',
            ],
        },
        skeleton1:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(235, 222, 193),
                'c':color(235-20, 222-20, 193-20),
                'd':color(235-70, 222-70, 193-70),
                'e':color(50)
            },
            art:[
                'aeaaaaaaaaeaaaa',
                'aaeaaaaaaaaeaaa',
                'aeeeaaaaaaeeeaa',
                'aeeeaaaaaaeeeaa',
                'aeeeacbbcaeeeaa',
                'aabbabbbbabbaaa',
                'aaababdbdabaaaa',
                'aaaacabbbcaaaaa',
                'aaaaabbbbaaaaaa',
                'aaaaaacbaaaaaaa',
                'aaaaacbbcaaaaaa',
                'aaaaaabbaaaaaaa',
                'aaaaacaacaaaaaa',
                'aaaaacaaacaaaaa',
                'aaaaacaaacaaaaa',
                'aaaaacaaacaaaaa',
            ],
        },
        skeleton2:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(235, 222, 193),
                'c':color(235-20, 222-20, 193-20),
                'd':color(235-70, 222-70, 193-70),
                'e':color(50)
            },
            art:[
                'aeaaaaaaaaeaaaa',
                'aaeaaaaaaaaeaaa',
                'aeeeaaaaaaeeeaa',
                'aeeeaaaaaaeeeaa',
                'aeeeacbbcaeeeaa',
                'aabbabbbbabbaaa',
                'aaababdbdabaaaa',
                'aaaacabbbcaaaaa',
                'aaaaabbbbaaaaaa',
                'aaaaaacbaaaaaaa',
                'aaaaacbbcaaaaaa',
                'aaaaaabbaaaaaaa',
                'aaaaacaacaaaaaa',
                'aaaaaacacaaaaaa',
                'aaaaacaacaaaaaa',
                'aaaacaaacaaaaaa',
            ],
        },
        skeleton3:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(235, 222, 193),
                'c':color(235-20, 222-20, 193-20),
                'd':color(235-70, 222-70, 193-70),
                'e':color(50)
            },
            art:[
                'aeaaaaaaaaeaaaa',
                'aaeaaaaaaaaeaaa',
                'aeeeaaaaaaeeeaa',
                'aeeeaaaaaaeeeaa',
                'aeeeacbbcaeeeaa',
                'aabbabbbbabbaaa',
                'aaababdbdabaaaa',
                'aaaacabbbcaaaaa',
                'aaaaabbbbaaaaaa',
                'aaaaaacbaaaaaaa',
                'aaaaacbbcaaaaaa',
                'aaaaaabbaaaaaaa',
                'aaaaacaacaaaaaa',
                'aaaaaaccaaaaaaa',
                'aaaaacacaaaaaaa',
                'aaaacaacaaaaaaa',
            ],
        },
        skeleton4:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(235, 222, 193),
                'c':color(235-20, 222-20, 193-20),
                'd':color(235-70, 222-70, 193-70),
                'e':color(50)
            },
            art:[
                'aeaaaaaaaaeaaaa',
                'aaeaaaaaaaaeaaa',
                'aeeeaaaaaaeeeaa',
                'aeeeaaaaaaeeeaa',
                'aeeeacbbcaeeeaa',
                'aabbabbbbabbaaa',
                'aaababdbdabaaaa',
                'aaaacabbbcaaaaa',
                'aaaaabbbbaaaaaa',
                'aaaaaacbaaaaaaa',
                'aaaaacbbcaaaaaa',
                'aaaaaabbaaaaaaa',
                'aaaaacaacaaaaaa',
                'aaaaaacaacaaaaa',
                'aaaaaacaccaaaa',
                'aaaaaacacaaaaaa',
            ],
        },
        zombie1:{
            pixelSize:4.5,
            pallet:{
                'a':color(255,0),
                'b':color(108,77,48),
                'c':color(64,107,81,255),
                'd':color(239,187,100),
                'e':color(109,41,45),
                'f':color(77, 58, 45),
                'g':color(44, 82, 58,255),
            },
            art:[
                'aagcccaaaa',
                'aggccccaaa',
                'aggccccaaa',
                'aggdccdaaa',
                'aggccccaaa',
                'ffgceecaaa',
                'ffbfffaaaa',
                'fffbbbfaaa',
                'ffffbbfbba',
                'ffbfcbfbbc',
                'ffbbcbaaac',
                'fffffbaaaa',
                'fbaafbaaaa',
                'fbaafbaaaa',
                'faaaabaaaa',
                'caaaacaaaa',
                'aaaaacaaaa',
            ],
        },
        zombie2:{
            pixelSize:4.5,
            pallet:{
                'a':color(255,0),
                'b':color(108,77,48),
                'c':color(64,107,81,255),
                'd':color(239,187,100),
                'e':color(109,41,45),
                'f':color(77, 58, 45),
                'g':color(44, 82, 58,255),
            },
            art:[
                'aaagcccaaa',
                'aaggccccaa',
                'aaggccccaa',
                'aaggdccdaa',
                'aaggccccaa',
                'fffgceecaa',
                'ffbfffaaaa',
                'fffbbbfaaa',
                'ffffbbfbba',
                'ffbfcbfbbc',
                'ffbbcbaaac',
                'fffffbaaaa',
                'fbaafbaaaa',
                'fbaafbaaaa',
                'faaaabaaaa',
                'caaaacaaaa',
                'caaaaaaaaa',
            ],
        },
        SWO:{
            pixelSize:4.5,
            pallet:{
                'a':color(255,0),
                'b':color(212,7,99),
                'c':color(252,140,140),
                'd':color(0),
            },
            art:[
        'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaddddddddaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaaadccccccccdaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaadcbbbbbbbbcdaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaadcbbdddbbbbbdaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaadbbddaaddbbbdaddddaaaaaaaaddddaaaddddaaaaaaaa',
        'aaaaaadbbccdddadbbddccccdaaaaaadccccdadccccddaaaa',
        'aaaaaadbbbbcccddddadbbbbdaaaadadbbbbddcbbbbccdaaaa',
        'aaaaaadbbbbbbbcccdadbbbbcdaadcddbbbbdcbbddbbbdaaa',
        'aaaaaadbbbbbbbbbbcdadbbbbcddcbcddbbdcbbdadbbbcdaaaa',
        'aaaaaaadbbbbbbbbbbcddbbbbcddcbcddbbdbbbdadbbbbdaaaa',
        'aaaaaaaadddbbbbbbbbcddbbbbdcbbbdcbddbbbdadbbbbdaaa',
        'aaaaaaaaaaadddbbbbbbddbbbbdbbbbdbbddbbbdadbbbbdaa',
        'aaaaaaaaaaaaaaddbbbbdadbbbcbbbbcbdadbbbdadbbbbdaaa',
        'addddddaaaaaaaaadbbbdadbbbbbdbbcbdadbbbdadbbbbdaaaa',
        'dccccccddaaaaaaadbbbdaadbbbddbbbbdadbbbdadbbbbdaaaa',
        'dbbbbbbccdddaaddcbbdaaadbbbddbbbdaaadbbcddbbbdaaaa',
        'dbbbbbbbbcccddccbbdaaaadbbbcdbbbcdaadbbbccbbbdaaa',
        'adbbbbbbbbbbccbbbdaaaaaddbbbddbbbdaaadbbbbdddaaaaaa',
        'aadbbbbbbbbbbbbbdaaaaaaaadddaadddaaaaaddddaaaaaaaaa',
        'aaadddbbbbbbbbbdaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaadddddddddaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        
            ],
        },
        RD:{
            pixelSize:4.5,
            pallet:{
                'a':color(255,0),
                'b':color(212,7,99),
                'c':color(252,140,140),
                'd':color(0),
            },
            art:[
        'aaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaaadddda',
        'aaaaaaaaaaaaaaaadccccd',
        'aaaaaaaaaaaaaaaadbbbbd',
        'aaaaaaaaaaaaaaaadbbbbd',
        'aaaddaaddaaaaaddddbbbd',
        'addccddccdaaadcccdbbbd',
        'dccbbdcbbcdadcbbbcbbbd',
        'dbbbbcbbbbcddbbbbbbbbd',
        'adbbbbbbbbbdcbbdbbbbbd',
        'aadbbbddbbddbbbddbbbbd',
        'aadbbbdadddcbbdaadbbbd',
        'aadbbdaaaadbbbdaadbbbd',
        'aadbbdaaaadbbbcdadbbbd',
        'aadbbdaaaadbbbbdadbbbd',
        'aadbbdaaaadbbbbcdcbbbd',
        'adcbbcdaaaadbbbbcbbbbd',
        'adbbbbdaaaadbbbbbbbbbcd',
        'adbbbbdaaaaadbbbbdbbbbd',
        'aaddddaaaaaaaddddadddd',
            ],
        },
        STO:{
            pixelSize:4.5,
            pallet:{
                'a':color(255,0),
                'b':color(212,7,99),
                'c':color(252,140,140),
                'd':color(0),
            },
            art:[
        'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaa',
        'aaaaaaaaaaa',
        'aaaaaaaaaadddddddd',
        'aaaaaaaaadccccccccdaaaaaaada',
        'aaaaaaaadcbbbbbbbbcdaaaaadcdaaaaa',
        'aaaaaaadcbbdddbbbbbdaaaadcbdaaaaaaaaaaaaaaaa',
        'aaaaaaadbbddaaddbbbdaaddcbbddaaaaddddaaaa',
        'aaaaaaadbbccdddadbbdadccbbbccdaadccccddaaaa',
        'aaaaaaadbbbbcccddddaadbbbbbbbdadcbbbbccdaaaaa',
        'aaaaaaadbbbbbbbcccdaaddbbbbddadcbbddbbbdaaa',
        'aaaaaaadbbbbbbbbbbcdaadbbbbdadcbbdadbbbcdaaaaa',
        'aaaaaaaadbbbbbbbbbbcdadbbbbdadbbbdadbbbbdaaa',
        'aaaaaaaaadddbbbbbbbbcddbbbbdadbbbdadbbbbdaaa',
        'aaaaaaaaaaaadddbbbbbbddbbbbdadbbbdadbbbbdaa',
        'aaaaaaaaaaaaaaaddbbbbddbbbbdadbbbdadbbbbdaaa',
        'aaddddddaaaaaaaaadbbbddbbbbdddbbbdadbbbbdaaaa',
        'adccccccddaaaaaaadbbbddbbbbdcdbbbdadbbbbdaaaaa',
        'adbbbbbbccdddaaddcbbdadbbbbcbddbbcddbbbdaaa',
        'adbbbbbbbbcccddccbbdaaadbbbbdadbbbccbbbdaaa',
        'aadbbbbbbbbbbccbbbdaaaadbbbdaaadbbbbbddaaaaaa',
        'aaadbbbbbbbbbbbbbdaaaaaadddaaaaadddddaaaaaa',
        'aaaaddbbbbbbbbbddaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaddddddddd',
        
            ],
        },
        NE:{
            pixelSize:4.5,
            pallet:{
                'a':color(255,0),
                'b':color(212,7,99),
                'c':color(252,140,140),
                'd':color(0),
            },
            art:[
        'aaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaaaa',
        'aaaaaaaaaaaaaaaaaaa',
        'aaadddadddddaaaaaadddddaaaaa',
        'aadcccdcccccdaaaadcccccddaaa',
        'adcbbbcbbbbbcdaadcbbbbbccdaaaaaaaaaaaaaa',
        'adbbbbbbbbbbbdadcbbbbbbbbcdaaaaaaaaaaaaa',
        'aadbbbbddbbbbdadbbbdddbbbbdaaaaa',
        'aadbbbdaadbbbddcbbdddddbbbdaaaaaaaaaaaaa',
        'aadbbbdaadbbbddbbbcccccbbbdaaaaaaaaaaaaa',
        'aadbbbdaadbbbddbbbbbbbbbbbdaaaaaaaaaaaa',
        'aadbbbdaadbbbddbbbddddddddaaaaaaaaaaaaaa',
        'aadbbbdaadbbbddbbbcdaaaaddaaaaaaaaaaaaaa',
        'aadbbbdaadbbbddbbbbcddddccdaaaaaaaaaaaaa',
        'aadbbbdaadbbbdadbbbbccccbbdaaaaaaaaaaaaa',
        'adcbbbcddcbbbcddbbbbbbbbbdaaaaaaaaaaaaaa',
        'adbbbbbddbbbbbdaddbbbbbbdaaaaaaaaaaaaaaa',
        'aaddddddddddddaaaadddddd',
        
        
            ],
        },
        SHOP:{
            pixelSize:4.5,
            pallet:{
                '-':color(255,0),
                'b':color(212,7,99),
                'c':color(252,140,140),
                'd':color(0),
            },
            art:[
        '---------------------------------------------------------------',
        '---------------------------------------------------------------',
        '---------------------------------------------------------------',
        '---------dddddddd-----ddd--------------------------------------',
        '--------dccccccccd---dcccd-------------------------------------',
        '-------dcbbbbbbbbcd-dcbbbd-------------------------------------',
        '------dcbbdddbbbbbd-dbbbbd-------------------------------------',
        '------dbbdd--ddbbbd--dbbbd-----------dddd-------dd--ddd--------',
        '------dbbccddd-dbbd--dbbbdddddd-----dccccdd----dccddcccd-------',
        '------dbbbbcccdddd---dbbbdcccccd---dcbbbbccd--dcbbccbbbcd------',
        '------dbbbbbbbcccd---dbbbcbbbbbcd-dcbbddbbbd-dcbbbbbbbbbd-----',
        '------dbbbbbbbbbbcd--dbbbbbbbbbbddcbbd-dbbbcddbbbbbddbbbcd-----',
        '-------dbbbbbbbbbbcd-dbbbbddbbbbddbbbd-dbbbbddbbbbd--dbbbd-----',
        '--------dddbbbbbbbbcddbbbd--dbbbddbbbd-dbbbbd-dbbbd--dbbbd-----',
        '-----------dddbbbbbbddbbbd--dbbbddbbbd-dbbbbd-dbbbd--dbbbd-----',
        '--------------ddbbbbddbbbd--dbbbddbbbd-dbbbbd-dbbbd--dbbbd-----',
        '-dddddd---------dbbbddbbbd--dbbbddbbbd-dbbbbd-dbbbd-dcbbbd-----',
        'dccccccdd-------dbbbdcbbbd--dbbbddbbbd-dbbbbd-dbbbddcbbbd------',
        'dbbbbbbccddd--ddcbbddbbbbd--dbbbcddbbcddbbbd--dbbbdcbbbd-------',
        'dbbbbbbbbcccddccbbddcbbbbcddcbbbbddbbbccbbbd--dbbbcbbbd--------',
        '-dbbbbbbbbbbccbbbd-dbbbbbbddbbbbbd-dbbbbddd---dbbbbbdd---------',
        '--dbbbbbbbbbbbbbd---dddddd--ddddd---dddd------dbbbdd-----------',
        '---dddbbbbbbbbbd------------------------------dbbbd------------',
        '------ddddddddd-------------------------------dbbbd------------',
        '---------------------------------------------dcbbbcd-----------',
        '---------------------------------------------dbbbbbd-----------',
        '----------------------------------------------ddddd------------',
        '---------------------------------------------------------------',
        '---------------------------------------------------------------',
        
            ],
        },
        YOUWIN:{
            pixelSize:4.5,
            pallet:{
                '-':color(255,0),
                'b':color(212,7,99),
                'c':color(252,140,140),
                'd':color(0),
            },
            art:[
'------------------------------------------------------------------------------------',
'------------------------------------------------------------------------------------',
'-dddddd----dddddd-------------------------dddddd------------dddddd------------------',
'dccccccd--dccccccd-----------------------dccccccd----------dccccccd-d---------------',
'dbbbbbbd--dbbbbbbd-----------------------dbbbbbbd-----d----dbbbbbbddcd--------------',
'-dbbbbdd---dbbbbd-------------------------dbbbbd-----dcd----dbbbbddcbcd-------------',
'--dbbbcd---dbbbd---------------------------dbbbcd----dbcd---dbbbd-dbbbd-------------',
'--dbbbbd---dbbbd--dddd-----ddd---ddddd-----dbbbbd----dbbcd--dbbd-dddddd--ddd-dddd---',
'---dbbbcd--dbbd--dccccdd--dcccd-dcccccd-----dbbbd---dcbbbd--dbbd-dccccd-dcccdccccd--',
'---dbbbbd--dbbd-dcbbbbccd-dbbbd-dbbbbbd-----dbbbcd--dbbbbd--dbd--dbbbbddcbbbcbbbbcd-',
'----dbbbcddcbd-dcbbddbbbd-dbbbd--dbbbbd------dbbbd--dbbbbcd-dbd--dbbbbddbbbbbddbbbd-',
'----dbbbbdcbbddcbbd-dbbbcddbbbd--dbbbd-------dbbbcddcbbbbbd-dbd---dbbbddbbbbd-dbbbd-',
'-----dbbbcbbd-dbbbd-dbbbbddbbbd--dbbbd--------dbbbddbbdbbbddcbd---dbbbd-dbbbd-dbbbd-',
'-----dbbbbbd--dbbbd-dbbbbddbbbd--dbbbd--------dbbbdcbddbbbcdbbd---dbbbd-dbbbd-dbbbd-',
'------dbbbd---dbbbd-dbbbbddbbbd--dbbbd--------dbbbcbbd-dbbbcbd----dbbbd-dbbbd-dbbbd-',
'------dbbbd---dbbbd-dbbbbddbbbd--dbbbd---------dbbbbbd-dbbbbbd----dbbbd-dbbbd-dbbbd-',
'------dbbbd---dbbbd-dbbbbddbbbd--dbbbd---------dbbbbd---dbbbcd----dbbbd-dbbbd-dbbbd-',
'------dbbbd---dbbbd-dbbbbddbbbcdddbbbd---------dbbbbd---dbbbbd----dbbbd-dbbbd-dbbbd-',
'------dbbbd----dbbcddbbbbddbbbbcccbbbcd--------dbbbbcd---dbbbcd---dbbbcddbbbd-dbbbd-',
'-----dcbbbcd---dbbbccbbbd--dbbbbbbbbbbcd--------dbbbbd---dbbbbd--dcbbbbddbbbcddbbbcd',
'-----dbbbbbd----dbbbbddd---dbbbbbdbbbbbd--------dbbbbd---dbbbbd--dbbbbbddbbbb-dbbbbd',
'------ddddd------dddd-------ddddd-ddddd----------dddd-----dddd----ddddd--dddd--dddd-',


        
            ],
        },
        inthe:{
            pixelSize:150,
            pallet:{
                'a':color(255,0),  
            },
            art:['a',],
            d:function(){
                noStroke();
                fill(255);
                Text('in the', 75,75,25);
                fill(0);
                Text('in the',75,78,25);
            },
        },
        stone:{
            pixelSize:4,
            pallet:{
                '-':color(255,0),
                'b':color(58,63,94),
                'a':color(44,53,77),
                'c':color(104,111,153),
                'd':color(163,167,194),
                'e':color(223,224,232),
                'f':color(64,73,115)
            },
            art:[
                '---------bbbbbb-----------',
                '-------bbccdddcbb---------',
                '------bedddcddddcbb-------',
                '-----bedddddddddddcbb-----',
                '-----beddddddddddddcbb----',
                '-----beddddddddcdddcba----',
                '----bbeddddddddcdccfaaa---',
                '--bbdffedddcddddcfcfffaa--',
                '-bedddfffddfcddcffffcffa--',
                'bedddddfffffffffffdfccaaa-',
                'bceddddddffffffffdddfcfaa-',
                'bccedddddddaffffdddffccaaa',
                'bccceddddddafffedddffccfaa',
                'bcccccdcefccaffcedfffccaaa',
                'bfccccccfcccaffccccfafcfaa',
                'bbffcfcccccccafccccfaafaa-',
                '-bbffffffcfcfaafcfcfaaaa--',
                '---bbbbbbfffaaaaaaaaaa----',
                '---------bbbbaa-----------',
            ],
        },
        swordInStone:{
            pixelSize:2,
            pallet:{
                'a':color(255,0),
                'b':color(255),
                'c':color(22, 40, 51),
                'd':color(178,93,83),
                'e':color(120,60,76),
                'f':color(85,41,53),
                'g':color(195,201,219),
                'h':color(158,148,209),
                'i':color(58,63,94),
                
            },
            art:[
'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaaacccaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaacdddcaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaacdddcaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaacddecaaaaaaaaaaaaaaaaaaaaaaaii',
'aaaaaaaaaaaaaaaaaacedcaaaaaaaaaaaaaaaaaaaaaaaii',
'aaaaaaaaaaaaaaaaaacedccccccccccccccccccccccccii',
'aaaaaaaaaaaaaaaaaceeegbbbbbbbbbbbbbbbbbbbbbbbii',
'aacccaccccccccccceeeeggghggggggggggggggggggggii',
'acdddceefdefdefdeeefgghggggggggggggggggggggggii',
'acfddfeefdefdefdeeefghhhghgggggggggggggggggggii',
'acfffcfffffffffffeefhghggggggggggggggggggggggii',
'aacccacccccccccccfeefhgghggggggggggggggggggggii',
'aaaaaaaaaaaaaaaaacfefhhhhhhhhhhhhhhhhhhhhhhhhii',
'aaaaaaaaaaaaaaaaaaceeccccccccccccccccccccccccii',
'aaaaaaaaaaaaaaaaaacefcaaaaaaaaaaaaaaaaaaaaaaaii',
'aaaaaaaaaaaaaaaaaacefcaaaaaaaaaaaaaaaaaaaaaaaii',
'aaaaaaaaaaaaaaaaacffecaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaacfffcaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaacfffcaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaaacccaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        
            ],
        },
        menuSword:{
            pixelSize:6,
            pallet:{
                'a':color(255,0),
                'b':color(255),
                'c':color(0),
                'd':color(178,93,83),
                'e':color(120,60,76),
                'f':color(85,41,53),
                'g':color(195,201,219),
                'h':color(158,148,209)
            },
            art:[
'aaaaaaaaaaaaaaaaaabbbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaabcccbaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaabcdddcbaaaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaabcdddcbaaaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaabcddecbaaaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaabcedcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
'aaaaaaaaaaaaaaaaabcedccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbb',
'aabbbabbbbbbbbbbbceeegbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccb',
'abcccbccccccccccceeeeggghggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggbbcb',
'bcdddceefdefdefdeeefgghgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggbcb',
'bcfddfeefdefdefdeeefghhhghggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggbcb',
'bcfffcfffffffffffeefhghgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggbcb',
'abcccbcccccccccccfeefhgghggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghcb',
'aabbbabbbbbbbbbbbcfefhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhccb',
'aaaaaaaaaaaaaaaaabceeccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbb',
'aaaaaaaaaaaaaaaaabcefcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
'aaaaaaaaaaaaaaaaabcefcbaaaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaabcffecbaaaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaabcfffcbaaaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaabcfffcbaaaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaabcccbaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
'aaaaaaaaaaaaaaaaaabbba',
        
            ],
        },
        LKmask:{
            pixelSize:100,
            pallet:{
                'a':color(255,0),  
            },
            art:['a',],
            d:function(){
                pushMatrix();
                noStroke();
                background(0);
                translate(-100,-100);
                fill(255);
                rect(105,100,30,10);
                rect(112,100,15,60);
                rect(105,150,55,10);
                quad(160,145,160,150,145,150,145,130);
                stroke(0);
                strokeWeight(1);
                quad(144,124,160,124,188,151,173,151);
                quad(154,125,164,130,188,109,173,109);
                stroke(255,0);
                rect(153,120,12,10);
                noStroke();
                rect(165,150,30,10);
                rect(165,100,30,10);
                rect(145,100,15,25);
                popMatrix();
            }
        },
        LKimg:{
            pixelSize:100,
            pallet:{
                'a':color(255,0),  
            },
            art:['a',],
            d:function(){
                pushMatrix();
                translate(-100,-100);
                noStroke();
                for(var i = -200; i  < 400; i +=1){
                    fill(0, 34+i*2, 255);
                    rect(100,i+60,400,1);
                }
                popMatrix();
                
                var imgasdfa = get(0,0,100,100);
                if(imgasdfa){
                    imgasdfa.mask(imgs.LKmask);
                }
                background(255,0);
                image(imgasdfa,0,0);
                popMatrix();
            }
        },
        spikes:{
            pixelSize:4,
            pallet:{
                'a':color(129,99,105),
                'b':color(122, 93, 101),
                'c':color(133, 104, 112),
                'd':color(150),
                'e':color(175),
                'f':color(200),
                'g':color(57, 61, 79)
                
            },
            art:[
                'bcababcacabcbcb',
                'bcbfbacabcbfcab',
                'aacfabbacbafbaa',
                'bafeecbacafeeca',
                'bafedbacabfedbc',
                'bfeeddbacfeedda',
                'geedddgbgeedddg',
                'bgggggbcagggggb',
                'aabfaabaabafcbc',
                'bbcfcabcabcfbba',
                'acfeebbabafeecb',
                'acfedacabcfedcb',
                'bfeeddbabfeeddb',
                'geedddgbgeedddg',
                'agggggbacggggga',
            ],
        },
        pot:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(62, 60, 77),
                'c':color(82, 69, 74),
                'd':color(120, 84, 85),
                'e':color(125, 100, 95),
                'f':color(202,122,86),
                'g':color(241,188,172),
                'h':color(129,99,105),
                'i':color(122, 93, 101),
                'j':color(133, 104, 112),
                
            },
            art:[
                'hhjijcccccchijih',
                'ijihcffffffchhij',
                'hihcfeddddefcijh',
                'hjicfdccccdgchji',
                'jiccfdbbbbdgccih',
                'hcdcdfddddgfcecj',
                'cddecdffggfcffec',
                'cddedccccccdfffc',
                'cddeeddddddffffc',
                'cddefeeefffggfec',
                'bcddefffffgggfdc',
                'bccddeffffggfdcb',
                'ibccdddffffedcbi',
                'jjbcccddddddcbjh',
                'hijbbccccccbbjij',
                'jhihjbbbbbbhijjh',
            ],
        },
        coin1:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(46, 43, 89),
                'c':color(237, 189, 86),
                'd':color(224, 155, 85),
                'e':color(235, 214, 146)
            },
            art:[
                'aabbbbaa',
                'abeeeeba',
                'bccddceb',
                'bcdccecb',
                'bcdccecb',
                'bdceeccb',
                'abddddba',
                'aabbbbaa',
            ],
        },
        coin2:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(46, 43, 89),
                'c':color(237, 189, 86),
                'd':color(224, 155, 85),
                'e':color(235, 214, 146)
            },
            art:[
                'aaabbaaa',
                'aabcebaa',
                'abccceba',
                'abcdecba',
                'abcdecba',
                'abdcccba',
                'aabdcbaa',
                'aaabbaaa',
            ],
        },
        coin3:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(46, 43, 89),
                'c':color(237, 189, 86),
                'd':color(224, 155, 85),
                'e':color(235, 214, 146)
            },
            art:[
                'aaabbaaa',
                'aabdebaa',
                'aabdebaa',
                'aabdebaa',
                'aabdebaa',
                'aabdebaa',
                'aabdebaa',
                'aaabbaaa',
            ],
        },
        chest:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(152,89,81),
                'c':color(114,52,78),
                'd':color(76,46,85),
                'e':color(88,84,134),
                'f':color(202,122,116),
                'g':color(204, 147, 128),
                'h':color(127,125,160),
                'i':color(162,173,192),
                'j':color(195,195,216),
                'k':color(218,233,254),
                'l':color(228,192,130),
                'm':color(152,89,81),
                'n':color(129,99,105),
                'o':color(122, 93, 101),
                'p':color(133, 104, 112),
            },
            art:[
                'pohhnopnonnohhno',
                'oniibbbbbbbbiion',
                'nbjjggggggggjjbo',
                'obkkllllllllkkbn',
                'pbjjffffffffjjbp',
                'pbjjffffffffjjbn',
                'obiibbbbbbbbiibo',
                'nbiibbbjjbbbiibn',
                'odhhddjddjddhhdp',
                'ndccccjddjccccdo',
                'pdccccciicccccdn',
                'oddccccccccccddn',
                'nddddccccccddddo',
                'pnddddddddddddop',
                'opnpnoponnpnonpo',
                'nonponponopnopon',
            ],
        },
        chestOpen:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(152,89,81),
                'c':color(114,52,78),
                'd':color(76,46,85),
                'e':color(128, 80, 74),
                'f':color(105, 73, 69),
                'h':color(82, 54, 51),
                'g':color(204, 147, 128),
                'i':color(120, 71, 99),
                'j':color(195,195,216),
                'n':color(129,99,105),
                'k':color(97, 56, 89),
                'o':color(122, 93, 101),
                'p':color(133, 104, 112),
            },
            art:[
                'poponopnonnonono',
                'obbbbbbbbbbbbbbn',
                'nbeeeeeeeeeeeebo',
                'obiiiiiiiiiiiibn',
                'pbffffffffffffbp',
                'pbkkkkkkkkkkkkbn',
                'obddddddddddddbo',
                'nbbbbbbbbbbbbbbn',
                'odddddjddjdddddp',
                'ndccccjddjccccdo',
                'pdcccccjjcccccdn',
                'oddccccccccccddn',
                'nddddccccccddddo',
                'pnddddddddddddop',
                'opnpnoponnpnonpo',
                'nonponponopnopon',
            ],
        },
        firespirit1:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(82, 67, 71),
                'c':color(255,121,74),
                'd':color(50),
                'e':color(255,184,122,255),
                'f':color(255,235,185)
            },
            art:[
                'aaaaaaaaabaaaaaa',
                'aaaaabbaaabaaaaa',
                'abbaabcbaaaaaaaa',
                'abcbaabcbabbaaaa',
                'abccbabebabcbaaa',
                'aabccbbcebbccbaa',
                'aaabceccecceccba',
                'bbabceeceeeeeccb',
                'bcbbcceeeeebfbcb',
                'abcceecefefbfbcb',
                'aabbceeffffbfbeb',
                'aaaabceefffffeeb',
                'aabaabceeeffeecb',
                'aaabaabcceeeecba',
                'aaaaaaabbbbbbbaa',
                'aaaaaaaaaaaaaaaa',
            ],
        },
        firespirit2:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(82, 67, 71),
                'c':color(255,121,74),
                'd':color(50),
                'e':color(255,184,122,255),
                'f':color(255,235,185)
            },
            art:[
                'aabaabaaabaaaaaa',
                'aaaabcbaaaabaaaa',
                'abaabccbaabcbaaa',
                'bcbaabcebabcbaaa',
                'bccbbccccbcecbaa',
                'abcceccecccecbaa',
                'aabcceefeceeecba',
                'aaabcfeefeefeecb',
                'abbceeeefffbebcb',
                'abcccefffffbfbcb',
                'aabbbceffffbfbeb',
                'aaaabceefffffeeb',
                'aaaaabceeeffeecb',
                'aabbaabcceeeecba',
                'aaaaaaabbbbbbbaa',
                'aaaaaaaaaaaaaaaa',
            ],
        },
        firespirit3:{
            pixelSize:4,
            pallet:{
                'a':color(255,0),
                'b':color(82, 67, 71),
                'c':color(255,121,74),
                'd':color(50),
                'e':color(255,184,122,255),
                'f':color(255,235,185)
            },
            art:[
                'aaaaaaaaaaaaaaaa',
                'aabbaaabbaabaaa',
                'aabcbabccbaaaaaa',
                'aabccbbcbaabbaaa',
                'aaabceecbabcbaaa',
                'abaabceecbbccbaa',
                'bcbbccefccceccba',
                'bcceecceeeeeeccb',
                'abcceeceefebfbcb',
                'aabbceefeffbfbcb',
                'aaaabceffffbfbeb',
                'aaaabceefffffeeb',
                'aabaabceeeffeecb',
                'aaaaaabcceeeecba',
                'aaaaaaabbbbbbbaa',
                'aaaaaaaaaaaaaaaa',
            ],
        },
        fireboss1:{
            pixelSize:4,
            pallet:{
                '-':color(255,0),
                'a':color(25,15,25),
                'b':color(59, 40, 29),
                'c':color(66, 53, 66),
                'd':color(255,121,74),
                'e':color(255,184,122,255),
                'f':color(255,235,185)
            },
            art:[

                '---------d------d----------',
                '---------d-d-d--d-d--c-----',
                '-----c-----d-dddd---ac-----',
                '-----cc---eddedae-daac-----',
                '-----acc--ddeaaad-dbaac----',
                '----aaaabadadaaaadebaac-d--',
                '-d--aaabebdaaaaaaddbaaace-d',
                '---abaabedeaadadaebaaabed--',
                '-d-aaaabadeaaaaaaeca-abed-d',
                '-edeac-abbedaffadeca-aaddde',
                '--adbc-adbedaaaaecaa--abed-',
                '--edbc-aebdeddeebca---aabee',
                'd-debc-aaaaeadbbaca---aabec',
                'e-deac--aabaeeaacaa--aaaabc',
                'ddebac--aaaaaeabca---a-aaac',
                '-aebaac-aaabbaacaa---a-aaac',
                '-eaaaac--aaaaaaca------aaac',
                '-abaa-c--aaaaaac-------aaa-',
                '-aaac-c--ccc--aa-----------',
                '-aaac----cc---aa-----------',
                '--aac----cc---aaa----------',
                '---------cc----aa-----------',
                '---------cc----aa-----------',
                '---------cc----aa-----------',
                '---------ccc---aaa----------',
                '---------ccc---aaa----------',
                
            ],
        },
        fireboss2:{
            pixelSize:4,
            pallet:{
                '-':color(255,0),
                'a':color(25,15,25),
                'b':color(59, 40, 29),
                'c':color(66, 53, 66),
                'd':color(255,121,74),
                'e':color(255,184,122,255),
                'f':color(255,235,185)
            },
            art:[

                '----------d--d-------------',
                '--------------d------c-----',
                '-----c----d-d-de--e-ac-----',
                '-----cc---d-dedd--daac--d--',
                '-----acc--eddaaadddbdac----',
                '----aaaabadadaaaedebdac--d-',
                '-d--aaabdbeaaaaaadedaaacde-',
                '---abaabeeeaadadadbaaabed--',
                '--eaaaabaddaaaaaaeca-abee-d',
                'd-eaac-abaeeaffadeca-aaedde',
                '-edebc-aaadeaaaaecaa--abead',
                '--eebc-aabadedeebca---aabee',
                'e-ddbc-aaaaadeaeeca---aabac',
                'dedeac--aabaeeeacaa--aaaaac',
                '-debac--aaaaaeabca---a-aaac',
                'deebaac-aaabbaacaa---a-aaac',
                '-eaaaac--aaaaaaca------aaac',
                '-abaa-c--aaaaaac-------aaa-',
                '-aaac-c---cc--aa-----------',
                '-aaac-----cc--aa-----------',
                '--aac-----ccc-aa-----------',
                '-----------cc-aa-----------',
                '-----------cc-aa-----------',
                '-----------cccaa-----------',
                '-----------cccaaa----------',
                '--------------aaa----------',
                
            ],
        },
        fireboss3:{
            pixelSize:4,
            pallet:{
                '-':color(255,0),
                'a':color(25,15,25),
                'b':color(59, 40, 29),
                'c':color(66, 53, 66),
                'd':color(255,121,74),
                'e':color(255,184,122,255),
                'f':color(255,235,185)
            },
            art:[

                '----------d----------------',
                '------------d----d---c-----',
                '-----c---d-ed-d-----ac--d--',
                '-----cc--eddd-d-ed-aac-----',
                '-----aac--eddaaade-baacd---',
                '----aaaabdeadaaaeddadacd-d-',
                '---daaababdaaaaaaeeddaaede-',
                '---dbaabdaeaadaeaeeaaabee--',
                '-d-aaaabadeaaaaaaeca-abde-d',
                '---aac-abaeeaffaedca-aabdae',
                'd-edbc-aaaedaaaaecaa--abeed',
                '--debc-aabadeedebca---aabee',
                'd-eebc-aaaaabdeeaca---aabac',
                'deedac--aabaeeeacaa--aaaaac',
                'eedbac--aaaaaeabca---a-aaac',
                '-debaac-aaabbaacaa---a-aaac',
                '-eaaaac--aaaaaaca------aaac',
                '-abaa-c--aaaaaaa-------aaa-',
                '-aaac-c---ccc-aa-----------',
                '-aaac-----ccccaa-----------',
                '--aac-------ccc-----------',
                '-----------aaccc-----------',
                '----------aaa-cc-----------',
                '----------aa--cc-----------',
                '----------aa--ccc----------',
                '--------------ccc----------',
                
            ],
        },
        fireboss4:{
            pixelSize:4,
            pallet:{
                '-':color(255,0),
                'a':color(25,15,25),
                'b':color(59, 40, 29),
                'c':color(66, 53, 66),
                'd':color(255,121,74),
                'e':color(255,184,122,255),
                'f':color(255,235,185)
            },
            art:[

                '--------------d------------',
                '----------d--d--d----c-----',
                '-----c----ed-ed-e---ac-d---',
                '-----cc----eddedd-daac-----',
                '-----acc--dedaaae-dbaac--d-',
                '----aaaabaeadaaaad-baad--e-',
                '----aaabdbeaaaaaadadaadce--',
                '---abaabaadaadadaeedaabed--',
                'd-daaaabaeeaaaaaadea-abde-d',
                '--deac-abbeeaffadeca-aaeede',
                '-deebc-aabedaaaaecaa--abed-',
                '--debc-abbdeeddeaca---aabee',
                'd-edbc-aaaadebebdca---aabbe',
                'ededdc--aabaedeacaa--aaaabc',
                '-debac--aaaaaeabca---a-aaac',
                'dedbaac-aaabbaacaa---a-aaac',
                '-daaaac--aaaaaaca------aaac',
                '-abaa-c--aaaaaac-------aaa-',
                '-aaac-c--ccc--aa-----------',
                '-aaac----cc---aaa----------',
                '--aac----ccc---aaa---------',
                '----------cc----aa-----------',
                '----------cc---aaa-----------',
                '----------cc---aa------------',
                '----------ccc--aa-----------',
                '----------ccc----------------',
                
            ],
        },
        sign:{
            pixelSize:4,
            pallet:{
                'a':color(129,99,105),
                'b':color(122, 93, 101),
                'c':color(133, 104, 112),
                'd':color(232, 162, 123),
                'e':color(207, 130, 105),
                'f':color(176, 92, 100),
                'g':color(145, 66, 92)
            },
            art:[

                'fffffffffffffff',
                'fdddddddddddddd',
                'fdeeeeeeeeeeefd',
                'fdegggeggeggefd',
                'fdeeeeeeeeeeefd',
                'fdegggegegggefd',
                'fdeeeeeeeeeeefd',
                'fdegeggegeggefd',
                'fdeeeeeeeeeeefd',
                'fdffffffffffffd',
                'fdddddddddddddd',
                'acacbafedcabacb',
                'babbaafedaaccab',
                'bbcacbfedaabbaa',
                'acbabcfedbacabc',
            ],
        },
        darkBlock1:{
            pixelSize:5,
            pallet:{
                'a':color(255,0),
                '1':color(10),
                '2':color(5),
                '3':color(15),
                '4':color(0),
            },
            art:[
                '13142314',
                '24132413',
                '34212434',
                '42124321',
                '24314234',
                '12432414',
                '34214234',
                '11343213',
            ],
        },
        darkBlock2:{
            pixelSize:5,
            pallet:{
                'a':color(255,0),
                '1':color(15),
                '2':color(5),
                '3':color(10),
                '4':color(0),
            },
            art:[
                '13142314',
                '24132413',
                '34212434',
                '42124321',
                '24314234',
                '12432414',
                '34214234',
                '11343213',
            ],
        },
        leftWall2:{
            pixelSize:4,
            pallet:{
                'a':color(178,149,143),
                'd':color(168, 137, 131),
                'g':color(79, 69, 72),
                'h':color(255,0),
                'i':color(109,89,95),
                'j':color(112, 83, 91),
                'k':color(123, 94, 102),
            },
            art:[
                'hhhhgaddagijijj',
                'hhhhgdaddgjkiki',
                'hhhhgadadgkijij',
                'hhhhgadaagkjijk',
                'hhhhgdaadgikjij',
                'hhhhgaddagjikjk',
                'hhhhgdaddgkjikj',
                'hhhhgadaagjkiii',
                'hhhhgdaddgikkji',
                'hhhhgadadgjijkj',
                'hhhhgdaadgkkiji',
                'hhhhgdadagjijik',
                'hhhhgddadgjikik',
                'hhhhgdaadgikjkj',
                'hhhhgaddagkjiji',
            ],
        },
        chainmail:{
            pixelSize:3,
            pallet:{
                'a':color(150),
                'b':color(170),
                'c':color(110),
                'd':color(130),
                'e':color(120)
            },
            art:[
                'cdcdcdc',
                'dcbabab',
                'cdababa',
                'dcbabab',
                'cdababa',
                'cceeeee',
            ]
        },
        leather:{
            pixelSize:3,
            pallet:{
                'a':color(148, 99, 83),
                'b':color(184, 124, 81),
                'c':color(171, 115, 75),
                'd':color(158, 108, 92),
            },
            art:[
                'dadadad',
                'adbcbcb',
                'dacbcbc',
                'adbcbcb',
                'dacbcbc',
                'adbcbcb',
            ]
        },
        shirt:{
            pixelSize:3,
            pallet:{
                'f':color(97, 134, 194),
                'g':color(62, 105, 173),
            },
            art:[
                'ggggggg',
                'ggfffff',
                'ggfffff',
                'ggfffff',
                'ggfffff',
                'ggfffff',
            ]
        },
        circle:{
            pixelSize:6,
            pallet:{
                'b':color(255),
                'a':color(255,0),
            },
            art:[
                'aaaaabbbbbaaaaa',
                'aaabbaaaaabbaaa',
                'aabaaaaaaaaabaa',
                'abaaaaaaaaaaaba',
                'abaaaaaaaaaaaba',
                'baaaaaaaaaaaaab',
                'baaaaaaaaaaaaab',
                'baaaaaaaaaaaaab',
                'baaaaaaaaaaaaab',
                'baaaaaaaaaaaaab',
                'abaaaaaaaaaaaba',
                'abaaaaaaaaaaaba',
                'aabaaaaaaaaabaa',
                'aaabbaaaaabbaaa',
                'aaaaabbbbbaaaaa',
         
            ]
        },
        circleFilled:{
            pixelSize:6,
            pallet:{
                'b':color(255),
                'a':color(255,30),
                'c':color(255,0),
            },
            art:[
                'cccccbbbbbccccc',
                'cccbbaaaaabbccc',
                'ccbaaaaaaaaabcc',
                'cbaaaaaaaaaaabc',
                'cbaaaaaaaaaaabc',
                'baaaaaaaaaaaaab',
                'baaaaaaaaaaaaab',
                'baaaaaaaaaaaaab',
                'baaaaaaaaaaaaab',
                'baaaaaaaaaaaaab',
                'cbaaaaaaaaaaabc',
                'cbaaaaaaaaaaabc',
                'ccbaaaaaaaaabcc',
                'cccbbaaaaabbccc',
                'cccccbbbbbccccc',
         
            ]
        },
        shopMask:{
            pixelSize: 600,
            pallet: {
                'a': color(255,0),
            },
            art: [
                'a',
            ],
            d:function(){
                pushMatrix();
                translate(300,300);
                scale(1.44);
                translate(-325,-300);
                for(var i = 0; i < 8; i ++){
                    for(var j = 0; j < 7; j ++){
                        if(i === 2){
                            image(imgs.leftSide,i*50,j*50,50,50);   
                        }
                        else{
                            image(imgs.groundTile,i*50,j*50,50,50);   
                        }
                    }
                }
                popMatrix();
                var img = get(0,0,400,350);
                
                background(0);
                noStroke();
                fill(255);
                rect(0,0,300,350);
                for(var i = 0; i < 90; i ++){
                    fill(255,map(i,0,90,255,0));
                    rect(i+300,0,1,350);
                }
                var mask = get(0,0,400,350);
                
                if(img){
                    img.mask(mask);
                }   
                background(255,0);
                image(img,0,0);
            },
        },    
        arrowLeft:{
            pixelSize:6,
            pallet:{
                'c':color(255),
                'a':color(255,0),
            },
            art:[
                'aaac',
                'aacc',
                'accc',
                'cccc',
                'accc',
                'aacc',
                'aaac',
                
            ]
        },
        arrowRight:{
            pixelSize:6,
            pallet:{
                'c':color(255),
                'a':color(255,0),
            },
            art:[
                'caaa',
                'ccaa',
                'ccca',
                'cccc',
                'ccca',
                'ccaa',
                'caaa',
                
            ]
        },
        goblin1:{
            pixelSize:3,
            pallet:{
                '-':color(255,0),
                'a':color(119,167,117),
                'b':color(96,149,102),
                'c':color(87, 133, 96),
                'd':color(230,82,83),
                'e':color(189,68,70),
                'f':color(157,58,80),
                'g':color(0)
            },
            art:[
                '-----aaaaa-----',
                '--bbbaaaaacc---',
                '---bbagagac----',
                '----baacaa-----',
                '-----aaaab-----',
                '-----bbbbb-----',
                '----acccccb----',
                '---aabbbbcba---',
                '--abcbbbccbba--',
                '-abbcbbcde-bba-',
                '-ab-ddddef--bb-',
                '----deeffc-----',
                '----ccf--c-----',
                '----bb---bb----',
                '----a-----a----',
                '----aa----aa---',
            ]
        },
        goblin2:{
            pixelSize:3,
            pallet:{
                '-':color(255,0),
                'a':color(119,167,117),
                'b':color(96,149,102),
                'c':color(87, 133, 96),
                'd':color(230,82,83),
                'e':color(189,68,70),
                'f':color(157,58,80),
                'g':color(0)
            },
            art:[
                '-----aaaaa-----',
                '--bbbaaaaacc---',
                '---bbagagac----',
                '----baacaa-----',
                '-----aaaab-----',
                '-----bbbbb-----',
                '----acccccb----',
                '---aabbbbcba---',
                '--abcbbbccbba--',
                '-abbcbbcde-bba-',
                '-ab-ddddef--bb-',
                '----deeffc-----',
                '----ceff-c-----',
                '-----bb--b----',
                '----ab---a----',
                '----a----aa---',
            ]
        },
        goblin3:{
            pixelSize:3,
            pallet:{
                '-':color(255,0),
                'a':color(119,167,117),
                'b':color(96,149,102),
                'c':color(87, 133, 96),
                'd':color(230,82,83),
                'e':color(189,68,70),
                'f':color(157,58,80),
                'g':color(0)
            },
            art:[
                '-----aaaaa-----',
                '--bbbaaaaacc---',
                '---bbagagac----',
                '----baacaa-----',
                '-----aaaab-----',
                '-----bbbbb-----',
                '----acccccb----',
                '---aabbbbcba---',
                '--abcbbbccbba--',
                '-abbcbbcde-bba-',
                '-ab-ddddef--bb-',
                '----deeffc-----',
                '----ceffcc-----',
                '-----bacc-----',
                '----ccaa------',
                '----c--aa-----',
            ]
        },
        goblin4:{
            pixelSize:3,
            pallet:{
                '-':color(255,0),
                'a':color(119,167,117),
                'b':color(96,149,102),
                'c':color(87, 133, 96),
                'd':color(230,82,83),
                'e':color(189,68,70),
                'f':color(157,58,80),
                'g':color(0)
            },
            art:[
                '-----aaaaa-----',
                '--bbbaaaaacc---',
                '---bbagagac----',
                '----baacaa-----',
                '-----aaaab-----',
                '-----bbbbb-----',
                '----acccccb----',
                '---aabbbbcba---',
                '--abcbbbccbba--',
                '-abbcbbcde-bba-',
                '-ab-ddddef--bb-',
                '----deeffc-----',
                '----ceff-bb---',
                '----bb----b---',
                '-----a---aa---',
                '-----aa--a----',
            ]
        },
        scimitar: {
            pixelSize: 1.5,
            pallet:{
                'a':color(255,0),
                'x':color(255, 213, 25),
                'y':color(234, 221, 240),
                'z':color(179, 179, 179),
            },
            art:[
                'ayaaaaaaaaaa',
                'ayyaaaaaaaaa',
                'ayyyyaaaaaaa',
                'ayyyyaaaaaaa',
                'ayyyyyaaaaaa',
                'ayyyyyaaaaa',
                'ayyyyyyaaaaa',
                'ayyyyyyaaaaa',
                'ayyyyyyaaaaa',
                'aayyyyyyaaaaa',
                'aaayyyyyaaaaa',
                'aaayyyyyaaaaa',
                'aaaayyyyaaaaa',
                'aaaayyyyaaaaa',
                'aaaayyyyyaaaaa',
                'aaaayyyyyaaaaa',
                'aaaayyyyaaaaa',
                'aaaayyyyaaaaa',
                'aaaayyyyaaaaa',
                'aaaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'aaayyyyaaaaa',
                'xxxxxxxxxxaa',
                'axxxxxxxxaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaaxxaaaaaa',
                'aaaxxxxaaaaa',
                'aaaxxxxaaaaa',
                'aaaaxxaaaaaa',
            ],
        },
        axe: {
            pixelSize: 1.5,
            pallet:{
                'a':color(255,0),
                'x':color(150, 109, 15),
                'y':color(234, 221, 240),
                'z':color(158, 128, 58),
            },
            art:[
                'aaaaaaaaaayaaa',
                'aaaaaaaaaayyaa',
                'aaaaaaaaayyyyy',
                'aayyaaayyyyyyy',
                'aayyyyyyyyyyyy',
                'aayyyyyyyyyyyy',
                'aayyyyyyyyyyyy',
                'aayyzzyyyyyyyy',
                'aaaazzaayyyyyy',
                'aaaazzaaayyyy',
                'aaaazzaaaayy',
                'aaaazzaaaaya',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaazzaaaaaa',
                'aaaaxxaaaaaa',
                'aaaxxxxaaaaa',
                'aaaxxxxaaaaa',
                'aaaaxxaaaaaa',
            ],
        },
        key:{
            pixelSize:4,
            pallet:{
                '-':color(255,0),
                'b':color(46, 43, 89),
                'd':color(237, 189, 86),
                'c':color(224, 155, 85),
                'e':color(235, 214, 146)
            },
            art:[
                '----bbb------------',
                '--bbcccb-----------',
                '-bcddddcb----------',
                '-bcddddcb----------',
                'bcddddddcbbbbbbbbb-',
                'bcddddddccccccccccb',
                'bcddddddcdddddddddb',
                'bcddddddcbbbbbecbb-',
                '-bcddddcb----bdcb--',
                '-bcddddcb-----bb---',
                '--bbcccb-----------',
                '----bbb------------',
            ],
        },
        flourish:{
            pixelSize:3,
            pallet:{
                '-':color(255,0),
                'b':color(255),
                'c':color(0)
            },
            art:[
'------------------------------------------------------------',
'---bbbbbb-----------------------------------bbbbb----------------',
'--bbbbbbbb------------------------------bbbbbbbbbbbbb------------',
'-bbbccccbbb-------------------------bbbbbbbbccccbbbbbb-----------',
'-bbc-----bbc--------------------bbbbbbbbcccc----ccccbbb----------',
'-bbc-bb--bbc----------------bbbbbbbbcccc------bbbb--cbbc---------',
'-bbc-bbbbbbc------------bbbbbbbbcccc---------bbbbbb--bbc---------',
'-bbc--bbbbc---------bbbbbbbbcccc-------------bbccbbc-bbc---------',
'-bbb--cccc------bbbbbbbbcccc-----------------bbc--cc-bbc---------',
'--bbbbbb----bbbbbbbbcccc---------------------bbb----bbbc---------',
'---bbbbbbbbbbbbbcccc--------------------------bbbbbbbbc----------',
'----cccbbbbbcccc-------------------------------bbbbbbc----------',
'-------ccccc------------------------------------ccccc---',


        
            ],
        },
    };  
})(); 

// Transition between scenes
var Transition = (function(){
    return({
        running:false,
        to:null,
        arr:[
            {x:0,y:0,fade:0},
            {x:200,y:0,fade:0},
            {x:400,y:0,fade:0},
            {x:400,y:200,fade:0},
            {x:400,y:400,fade:0},
            {x:200,y:400,fade:0},
            {x:0,y:400,fade:0},
            {x:0,y:200,fade:0},
            {x:200,y:200,fade:0},
        ],
        ind:0,
        state:1,
        spawnX:0,
        spawnY:0,
        run:function(){
            noStroke();
            if(this.running){
                for(var i = 0; i < this.arr.length; i ++){
                    fill(20,this.arr[i].fade);
                    rect(this.arr[i].x,this.arr[i].y,200,200);
                }  
                if(this.state === 1){
                    for(var i = 0; i < this.ind+1; i ++){
                        if(this.arr[i].fade < 255){
                            this.arr[i].fade += 14;
                        }
                    }   
                    if(this.arr[this.ind].fade > 50 && this.ind < 8){
                        this.ind ++;   
                    }
                    if(this.arr[8].fade >= 255){
                        if(scene === 'play' && this.to !== 'shop'|| scene === 'menu'){
                            World.render(); 
                            Player.x = this.spawnX;
                            Player.y = this.spawnY;
                        }
                        if(this.to === 'shop'){
                            var lvl = level;
                            level = 17;
                            World.render();
                            level = lvl;
                        }
                        if(scene === 'shop'){
                            World.render();
                        }
                        scene = this.to;
                        this.state = 2;
                        this.ind = 0;
                    }
                }
                else if(this.state === 2){
                    
                    for(var i = 0; i < this.ind+1; i ++){
                        this.arr[8-i].fade -= 16;
                    }   
                    if(this.arr[8-this.ind].fade <= 205 && this.ind < 8){
                        this.ind ++; 
                    }
                    if(this.arr[0].fade <= 0 || scene === 'story'){
                        this.running = false;
                        this.arr = [
                            {x:0,y:0,fade:0},
                            {x:200,y:0,fade:0},
                            {x:400,y:0,fade:0},
                            {x:400,y:200,fade:0},
                            {x:400,y:400,fade:0},
                            {x:200,y:400,fade:0},
                            {x:0,y:400,fade:0},
                            {x:0,y:200,fade:0},
                            {x:200,y:200,fade:0},
                        ];
                        this.ind = 0;
                        this.state = 1;
                    }
                }
            }
        },
        
    });
})();

// Particle on movement and death
var Particle = (function(){
    var p = function(config){
        this.x = config.x;
        this.y = config.y;
        
        this.xv = config.xv || 0;
        this.yv = config.yv || 0;
        
        this.w = 20;
        this.h = 20;
        this.deacc = config.deacc || 0.05;
        
        this.r = random(0,360);
        
        this.clr = config.clr;
        this.clr2 = color(red(this.clr)-10,green(this.clr)-10,blue(this.clr)-10);
        this.fade = 255;
        
        this.s = ~~random(3,5);
        this.splicing = false;
    };
    p.prototype.move = function(){
        this.px = this.x;
        this.py = this.y;
        
        this.x += this.xv;
        this.y += this.yv;
        
        if(this.xv > 0){
            this.xv -= this.deacc;
        }
        else{
            this.xv += this.deacc;
        }
        
        if(this.yv > 0){
            this.yv -= this.deacc;   
        }
        else{
            this.yv += this.deacc;   
        }
        
        if(this.xv < 0.2 && this.xv > -0.2){
            this.xv = 0;
        }
        if(this.yv < 0.2 && this.yv > -0.2){
            this.yv = 0;
        }
    };
    p.prototype.display = function(){
        noStroke();
        fill(this.clr,this.fade);
        rect(this.x,this.y,this.s,this.s);
        rect(this.x+this.s,this.y+this.s,this.s,this.s);
        fill(this.clr2,this.fade);
        rect(this.x,this.y+this.s,this.s,this.s);
        rect(this.x+this.s,this.y,this.s,this.s);
        
        if(this.xv === 0 && this.yv === 0){
            this.fade -= 8;
        }
        if(this.fade <= 0){
            this.splicing = true;   
        }
    };
    p.prototype.collide = function(){
        if(blocks[~~(this.y/50)][~~(this.x/50)] !== undefined){
            if(blocks[~~(this.y/50)][~~(this.x/50)].solid&&blocks[~~(this.y/50)][~~(this.x/50)].img !== 'chestOpen'){
                this.xv = -this.xv;
                this.yv = -this.yv;
            }
        }
    };
    
    return p;
})();

// Camera movement
var Camera = (function(){
    var cam = function(){
        this.x = 0;
        this.y = 0;
        this.lerpSpeed = 0.1;
        this.scale = 1;
    };
    cam.prototype.startLink = function(){
        pushMatrix();
    };
    cam.prototype.endLink = function(){
        popMatrix();
    };
    cam.prototype.follow = function(obj){
        this.x = ~~lerp(this.x,-obj.x+width/2 - obj.w/2,this.lerpSpeed);
        this.y = ~~lerp(this.y,-obj.y+height/2 - obj.h/2,this.lerpSpeed);
        
        translate(~~this.x,~~this.y);
        
        translate(obj.x,obj.y);
        scale(this.scale);
        translate(-obj.x,-obj.y);
    };
    cam.prototype.setScale = function(scl){
        this.scale = lerp(this.scale,scl,this.lerpSpeed);
        
    };
    
    return (new_.call(cam));
})();

// Pause game
var Pause = (function(){
    var paused = {
        on:false,
        txt:'Paused',
        y1:-600,
        y2:-600,
    };
    mouseOver = function(){
        paused.on = false;
    };
    mouseOut = function(){
        if(!dev){
            paused.on = true;
            paused.txt = 'Paused';
        }
    };
    paused.run = function(){
        if(scene === 'play'){
            noStroke();
            fill(0,150);
            rect(0,paused.y1,600,600);
            fill(255);
            Text(paused.txt,300,paused.y2,40);
            
            if(paused.on){
                paused.y1 = lerp(paused.y1,0,0.1);
                paused.y2 = lerp(paused.y2,300,0.08);
            }
            else{
                paused.y1 = lerp(paused.y1,-600,0.1);
                paused.y2 = lerp(paused.y2,-600,0.08);
            }
            if(click){
                paused.on = false;   
            }
        }
    };
    return(paused);
})();

// Player object
var Player = (function(){
    var p = function(x,y){
        this.x = x;
        this.y = y;
        
        this.w = 60;
        this.h = 15;
        
        this.xv = 0;
        this.yv = 0;
        this.acc = 0.1;
        
        this.moving = false;
        this.attacking = false;
        this.facing = 1;
        
        this.maxSpeed = 2.5;
        
        this.state = 0;
        
        this.passiveFrames = [
            'PlayerPassive1',
            'PlayerPassive1',
            'PlayerPassive2',
            'PlayerPassive2',
            'PlayerPassive1',
            'PlayerPassive1',
            'PlayerPassive3',
            'PlayerPassive3',
        ];
        this.inMotionFrames = [
            'PlayerMotion1',
            'PlayerMotion2',
            'PlayerMotion3',
            'PlayerMotion4',
        ];
        this.attackFrames = [
            'PlayerPassive2',
            'PlayerAttack2',
            'PlayerAttack3',
        ];
        this.swordY = [0,0,4,4,0,0,-4,-4,-4];
        
        this.phealth = savecode[3];
        this.health = savecode[3];
        this.maxHealth = 100;
        this.heal = 0.2;
        this.armorImg = "black";
        this.swordImg = "sword";
        
        if(savecode[6]){
            this.maxHealth = 120;
            this.heal = 0.25;
            this.armorImg = 'leather';
        }
        if(savecode[7]){
            this.maxHealth = 140;  
            this.heal = 0.3;
            this.armorImg = 'chainmail';
        }
        
        this.damage = 10;
        if(savecode[4]){
            this.damage = 13;   
            this.swordImg = 'scimitar';
        }
        if(savecode[5]){
            this.damage = 18;   
            this.swordImg = 'axe';
        }
        
        this.money = savecode[1];
        this.deaths = savecode[2];
        
        this.hasKey = false;
    }; 
    p.prototype.display = function(){
        if(this.health === 0){
            //annoying
            //println('Dead boi');
        }
        pushMatrix();
        translate(this.x + this.w/2,this.y);
        scale(this.facing,1);
        translate(-this.w/2,0);
        
        if(scene === 'play'){
            if(mouseX < 300){
                this.facing = -1;   
            }
            else{
                this.facing = 1;   
            }
        }
        else{
            this.facing = 1;
        }
    
        
        if(!this.moving && !this.attacking){
            pushMatrix();
                translate(50,20 + this.swordY[this.state]);
                stroke(255, 0, 0);
                strokeWeight(2);
                translate(40.5,7.5);
                rotate(20);
                translate(-40.5,-7.5);
                image(imgs[this.swordImg],0,0);
            popMatrix();
            
            this.state = this.state % this.passiveFrames.length;
            image(imgs[this.passiveFrames[this.state]],0,0); 
            if(frameCount% 20 === 0){
                this.state ++;
            }
        }
        else if(!this.attacking){
            pushMatrix();
                translate(50,20 + this.swordY[this.state]);
                stroke(255, 0, 0);
                strokeWeight(2);
                translate(40.5,7.5);
                rotate(20);
                translate(-40.5,-7.5);
                image(imgs[this.swordImg],0,0);
            popMatrix();
            
            this.state = this.state % this.inMotionFrames.length;
            image(imgs[this.inMotionFrames[this.state]],0,0);
            if(frameCount% 10 === 0){
                this.state ++;
                
            }
        }
        if(this.attacking){
            this.state = this.state % this.attackFrames.length;           
            
            image(imgs[this.attackFrames[this.state]],0,0);
            if(frameCount% 4 === 0){
                this.state ++;
            }
            
            var xs = [-2,-8,-18,-18];
            var ys = [0,4,4,4];
            var rs = [0,40,80,80];
            pushMatrix();
                translate(50 + xs[this.state],20 + ys[this.state]);
                translate(0,30.5);
                rotate(20+rs[this.state]);
                translate(-7.5,-30.5);
                image(imgs[this.swordImg],0,-12);
            popMatrix();
            
            
        }
        image(imgs[this.armorImg], 18, 35.5);
        popMatrix();
        
    };
    p.prototype.move = function(){
        this.px = this.x;
        this.py = this.y;
        this.moving = false;
        
        if(keys[LEFT] ||keys[65]){
            this.xv = min(this.xv,0);
            this.xv -= this.acc;
            this.moving = true;
        }
        else if(keys[RIGHT]||keys[68]){
            this.xv = max(this.xv,0);
            this.xv += this.acc;
            this.moving = true;
        }
        else if(this.xv > 0){
            this.xv -= this.acc;
            this.xv = ~~this.xv;
        }
        else if(this.xv < 0){
            this.xv += this.acc;   
            this.xv = ~~this.xv;
        }
        if(keys[UP] ||keys[87]){
            this.yv = min(this.yv,0);
            this.yv -= this.acc;
            this.moving = true;
        }
        else if(keys[DOWN] || keys[83]){
            this.yv = max(this.yv,0);
            this.yv += this.acc;
            this.moving = true;
        }
        else if(this.yv > 0){
            this.yv -= this.acc;
            this.yv = ~~this.yv;
        }
        else if(this.yv < 0){
            this.yv += this.acc;
            this.yv = ~~this.yv;
        }
        
        this.xv = constrain(this.xv,-this.maxSpeed,this.maxSpeed);
        this.yv = constrain(this.yv,-this.maxSpeed,this.maxSpeed);
        
        if(!Pause.on || Pause.on !== 'Paused'){
            this.x += this.xv;
            this.y += this.yv;
        }
        
        if(this.moving&&frameCount%10 === 0){
            particles.push(new_.call(Particle,{
                x:this.x + random(0,this.w),
                y:this.y + 70,
                xv:random(-1,1),
                yv:random(-0,-0.5),
                clr:color(110, 88, 92),
            }));
        }

    };
    p.prototype.collide = function(obj){
        if(Math.rectRect(this.x+10,this.y+75,this.w-20,5,obj.x,obj.y,obj.w,obj.h)){
            if(this.py +75+ 5 <= obj.y) {
                this.y = obj.y - 5-75;    
            }
            else if(this.px+10 >= obj.x + obj.w) {
                this.x = obj.x+obj.w -10;
            }
            else if(this.px+10  <= obj.x- (this.w-20)) {
                this.x = (obj.x-(this.w-20))-10;
            }
            else if(this.py+75 >= obj.y + obj.h){
                this.y = obj.y+obj.h -75;
            }  
        }
    };
    p.prototype.attack = function(){
        if(click && !this.attacking){
            this.attacking = true;  
            this.state = 0;
            for(var i = 0; i < enemies.length; i ++){
                if(dist(this.x+this.w/2,this.y+15,enemies[i].x+enemies[i].w/2,enemies[i].y + enemies[i].h/2) <= 60 + enemies[i].w/2){
                    if((this.facing === -1 && enemies[i].x + enemies[i].w/2 <= this.x + this.w/2)||(this.facing === 1 && enemies[i].x+enemies[i].w/2 >= this.x+this.w/2)){
                        enemies[i].health -= this.damage;
                    }
                }
            }
        }
        else if(this.attacking&&this.state > 2){
            this.attacking = false;
        }
    };
    p.prototype.healthbar = function(){
        if(scene === 'play'){
            
            for (var i = 0; i < ceil(this.health/20); i++) {
                image(imgs.healthIcon, 25 + (i*45), 25);
            }
            if(this.phealth <= this.health){
                this.health += this.heal;
            }
            this.phealth = this.health;
            this.health = constrain(this.health, 0, this.maxHealth);
            
        }
        
        pushMatrix();
        if(scene === 'play'){
            translate(460,420);   
        }
        fill(255,30);
        rect(20,20,105,30);
        translate((3-this.money.toString().length)*7+2.5,0);
        var img = ['coin1','coin2','coin3','coin2'];
        image(imgs[img[~~((frameCount%40)/10)]],20,20,30,30);
        
        fill(255);
        Text(this.money.toString(),50,40,20,true);
        rect(55,27,2,16);
        popMatrix();
        
    };
    return new_.call(p,savecode[10],savecode[11]);
})();

// Coin object
var Coin = (function(){
    var c = function(config){
        this.x = config.x;
        this.y = config.y;
        
        this.xv = config.xv || 0;
        this.yv = config.yv || 0;
        
        this.w = 20;
        this.h = 20;
        this.deacc = config.deacc || 0.1;
        
        this.state = 0;
        this.frames = ['coin1','coin2','coin3','coin2'];
        this.changeSpeed = 10;
    };
    c.prototype.display = function(){
        if(frameCount % this.changeSpeed === 0){
            this.state ++;
        }
        this.state = this.state % this.frames.length; 
        
        image(imgs[this.frames[this.state]],this.x,this.y,this.w,this.h);
    };
    c.prototype.move = function(){
        this.px = this.x;
        this.py = this.y;
        
        this.x += this.xv;
        this.y += this.yv;
        
        if(this.xv > 0){
            this.xv -= this.deacc;
        }
        else{
            this.xv += this.deacc;
        }
        
        if(this.yv > 0){
            this.yv -= this.deacc;   
        }
        else{
            this.yv += this.deacc;   
        }
        
        if(this.xv < 0.2 && this.xv > -0.2){
            this.xv = 0;
        }
        if(this.yv < 0.2 && this.yv > -0.2){
            this.yv = 0;
        }
    };
    c.prototype.collect = function(){
        if(Math.rectRect(Player.x,Player.y,Player.w, 60, this.x,this.y, this.w, this.h) && this.xv > -0.5 && this.xv < 0.5 && this.yv > -0.5 && this.yv < 0.5){
            this.splicing = true;
            Player.money ++;
        }
    };
    c.prototype.collide = function(obj){
        if(Math.rectRect(this.x,this.y,this.w,this.h,obj.x,obj.y,obj.w,obj.h)){
            if(this.py+this.h <= obj.y) {
                this.yv = -this.yv/3*2;
            }
            else if(this.px >= obj.x + obj.w) {
                this.xv = -this.xv/3*2;
            }
            else if(this.px  <= obj.x- this.w) {
                this.xv = -this.xv/3*2;
            }
            else if(this.py >= obj.y + obj.h){
                this.yv = -this.yv/3*2;
            }  
        }
    };
    c.prototype.goblin = function(obj){
        if (Math.rectRect(obj.x-4,obj.y-4,obj.w+8,obj.h+8,this.x,this.y,this.w,this.h)){
            this.splicing = true;
            obj.coinNum++;
            
        }
    };
    return(c);
})();

// Key Object
var Key = (function(){
    var k = function(config){
        this.x = config.x;
        this.y = config.y;
        this.show = false;
        this.timer = 0;
    };
    k.prototype.display = function(){
        if(this.show){
            pushMatrix();
            translate(this.x,this.y);
            image(imgs.key,0,cos(frameCount)*10,imgs.key.width/2,imgs.key.height/2);
            popMatrix();
            this.timer ++;
        }
    };
    k.prototype.collect = function(){
        if(Math.rectRect(Player.x,Player.y+50,Player.w,20,this.x,this.y,imgs.key.width/2,imgs.key.height/2) && this.timer > 20 && this.show){
            this.show = false;
            Player.hasKey = true;
            for(var i = 0; i < 20; i ++){
                particles.push(new_.call(Particle,{
                    x:this.x ,
                    y:this.y ,
                    xv:random(-1.5,1.5),
                    yv:random(0.5,-1.5),
                    clr:color(255,200,20),
                    deacc:0.05,
                }));
            }
        }
    };
    return (
        new_.call(k,{
            x:null,
            y:null,
        })
    );
})();

// Enemy object
var Enemy = (function(){
    var e = function(config){
        this.x = config.x;
        this.y = config.y;
        
        this.w = config.w;
        this.h = config.h;
        
        this.moveType = config.moveType;
        
        this.speed = 0;
        this.acc = 0.1;
        this.maxSpeed = config.maxSpeed || 2;
        
        this.state = 0;
        this.index = 0;
        
        this.health = config.health;
        this.startHealth = config.health;
        this.damage = config.damage;
        
        this.splicing = false;
        this.killset = config.killset;
        
        this.clr = config.clr;
    
    };
    e.prototype.display = function(){
        pushMatrix();
        translate(this.x + this.w/2,this.y + this.h/2);
        scale(this.facing,1);
        translate(-this.x-this.w/2,-this.y-this.h/2);
        
        if(frameCount % this.changeSpeed === 0){
            this.state ++;
        }
        this.state = this.state % this.frames.length; 
        
        image(imgs[this.frames[this.state]],this.x,this.y,this.w,this.h);
    
        popMatrix();
    };
    e.prototype.collide = function(obj){
        var y = this.h - 5;
        if(Math.rectRect(this.x,this.y+y,this.w,5,obj.x,obj.y,obj.w,obj.h)){
            if(this.py+y+ 5 <= obj.y) {
                this.y = obj.y - 5-y;    
            }
            else if(this.px >= obj.x + obj.w) {
                this.x = obj.x+obj.w;
            }
            else if(this.px  <= obj.x- this.w) {
                this.x = obj.x-this.w;
            }
            else if(this.py+y >= obj.y + obj.h){
                this.y = obj.y+obj.h -y;
            }  
        }
        if(this.moveType === 'goblin' && this.closestCoin){
            if(~~this.px === ~~this.x && ~~this.py === ~~this.y){
                this.closestCoin.ignore = true;
            }   
        }
    };
    e.prototype.moveTowards = function(obj){
        var a = atan2((this.y + this.h/2) - (obj.y + 55),( this.x + this.w/2) - (obj.x + obj.w/2));
        
        if(dist(this.x + this.w/2,this.y+this.h/2,Player.x+Player.w/2,Player.y+55) > 10){
            this.x -= cos(a) * this.speed;
            this.y -= sin(a) * this.speed;
        }
        if(this.speed < this.maxSpeed){
            this.speed += this.acc;   
        }
        this.facing = 1;
        if(Player.x < this.x){
            this.facing = -1;   
        }
    };
    e.prototype.pathFind = function(){
        this.found = false;
        try{
        for(var i  = 0; i < blocks.length; i ++){
            for(var j = 0; j < blocks[i].length; j ++){
                if(blocks[i][j] === undefined){
                    continue;
                }   
                blocks[i][j].checked = false;
                blocks[i][j].counter = 0;
                blocks[i][j].i = i;
                blocks[i][j].j = j;
                if(blocks[i][j].solid){
                    blocks[i][j].counter = 1000;
                    blocks[i][j].checked = true;
                }
            }   
        }
        var start = blocks[~~((Player.y+60)/50)][~~((Player.x+30)/50)];
        if(start !== undefined){
            this.open = [start];
            start.checked = true; 
            for(var i = 0; i < this.open.length; i ++){
                var o = this.open[i];
                var surroundings = [blocks[o.i][o.j-1],blocks[o.i][o.j+1],blocks[o.i-1][o.j],blocks[o.i+1][o.j]];
                for(var j = 0; j < surroundings.length; j ++){
                    
                    if(surroundings[j] === undefined){
                        continue;   
                    }
                    var s = surroundings[j];
                   
                    if(!s.solid && !s.checked){ 
                        s.counter = o.counter + 1;
                        s.checked = true;
                        this.open.push(s);
                    }
                    
                    if(s.i === ~~((this.y+this.h-5)/50) && s.j === ~~((this.x+this.w/2)/50)){
                        this.found = true;
                        i = this.open.length;
                    }
                    
                }
            }
            if(this.found && dist(this.x+this.w/2, this.y+this.h/4*3, Player.x + 30,Player.y + 60) > 10){
                
                var start2 = blocks[~~((this.y+this.h-5)/50)-1][~~((this.x+this.w/2)/50)];
                this.path = [start2];

                for(var i = 0; i < start2.counter; i ++){
                    if(this.path[i] !== undefined){
                        var o = this.path[i];
                        var surroundings =  [blocks[o.i][o.j-1],blocks[o.i][o.j+1],blocks[o.i-1][o.j],blocks[o.i+1][o.j]];
                        
                        for(var j = 0; j < surroundings.length; j ++){
                            if(surroundings[j].counter === o.counter-1){
                                this.path.push(surroundings[j]);
                                break;
                            }
                        }
                    }
                }
                this.path.push(start);
                var p = this.path[this.index];
                if(this.x < p.x && abs(this.x-p.x) >= 3){
                    this.x += this.speed;
                    this.facing = 1;
                }
                else if(this.x > p.x && abs(this.x-p.x)>=3){
                    this.x -=this.speed;
                    this.facing = -1;
                }
                else if(this.y < p.y && abs(this.y-p.y) >= 3){
                    this.y +=this.speed;  
                }
                else if(this.y > p.y && abs(this.y-p.y) >= 3){
                    this.y -=this.speed;
                }
                else{
                    this.index ++;   
                }
                
                if(this.speed < this.maxSpeed){
                    this.speed += this.acc;    
                }
            } 
            else{
                this.speed = 0;   
            }
            }
        }
        catch(err){
            //println(err);    
        }
           
    };
    e.prototype.wander = function(){
        try{
            while(this.target === undefined || this.target.solid ){
                this.target = blocks[~~random(0,blocks[0].length)][~~random(0,blocks.length)]; 
                this.findNewTarget = false;
            }
            var a = atan2(this.y +this.h/2- this.target.y,this.x + this.w/2 - this.target.x);
            this.x -= cos(a)*this.speed;
            this.y -= sin(a)*this.speed;
            
            if(this.speed < this.maxSpeed){
                this.speed += this.acc;    
            }
            
            this.facing = 1;
            if(cos(a) > 0){
                this.facing = -1;   
            }
            if(dist(this.x+this.w/2,this.y+this.h/2,this.target.x,this.target.y) <= (this.w+this.h)/2+30){
                this.target = blocks[~~random(0,blocks[0].length)][~~random(0,blocks.length)]; 
                while(this.target === undefined || this.target.solid){
                    this.target = blocks[~~random(0,blocks[0].length)][~~random(0,blocks.length)]; 
                }
            }
            
            if(this.px === this.x && this.py === this.y){
                while(this.target === undefined || this.target.solid){
                    this.target = blocks[~~random(0,blocks[0].length)][~~random(0,blocks.length)]; 
                }
            }
        }
        catch(e){
        
        }
        
    };
    e.prototype.move = function(){
        this.px = this.x;
        this.py = this.y;
        if(!Pause.on){
            switch(this.moveType){
                case 'moveTowards':
                    this.moveTowards(Player);
                break;
                case 'pathFind':
                    this.pathFind();
                break;
                case 'wander':
                    this.wander();
                break;
                case 'goblin':
                    var d = 10000;
                    var dObj;
                    for(var i = 0; i < coins.length; i++){
                        if(dist(coins[i].x,coins[i].y,this.x,this.y) < d && !coins[i].ignore){
                            d = dist(coins[i].x,coins[i].y,this.x,this.y);
                            dObj = coins[i];
                        }
                    }
                    if(dObj){
                        this.closestCoin = dObj;
                        this.goblin();
                    }
                    else{
                        this.wander();
                    }
                    
                    
            }
        }
        if(frameCount%10 === 0){
            particles.push(new_.call(Particle,{
                x:this.x + random(0,this.w),
                y:this.y + this.h,
                xv:random(-1,1),
                yv:random(-0,-0.5),
                clr:color(110, 88, 92),
            }));
        }
    };
    e.prototype.onDeath = function(){
        this.killset[3] = true;
        for(var i = 0; i < random(0,3); i ++){
            coins.push(new_.call(Coin,{
                x:this.x+this.w/2,
                y:this.y+this.h/2,
                xv:random(4,-4),
                yv:random(4,-4),
            }));
        }
        for(var i = 0; i < 20; i ++){
            particles.push(new_.call(Particle,{
                x:this.x + random(0,this.w),
                y:this.y + random(0,this.h),
                xv:random(-1.5,1.5),
                yv:random(0.5,-1.5),
                clr:this.clr,
                deacc:0.05,
            }));
        }
    };
    return e;
})();

// Slime object
var Slime = (function(){
    /* Note: Inherits from 'Enemy' object.*/
    var s = function(config){
        Enemy.call(this,config);
        this.frames = ['slime1','slime2'];
        this.changeSpeed = 20;
    };
    s.prototype = Object.create(Enemy.prototype);
    s.prototype.onDeath = function(){
        if(this.w > 20){
            this.killset[3] = true;
            for(var i = 0; i < 2; i ++){
                enemies.push(new_.call(s, {
                    x:this.x + this.w/2+random(-this.w/2,this.w/2),
                    y:this.y + this.h/2+random(-this.h/2,this.h/2),
                    w:this.w/2,
                    h:this.h/2,
                    moveType:'moveTowards',
                    health:this.startHealth/2,
                    damage:this.damage/2,
                    killset:this.killset,
                    clr:this.clr
                }));  
            }
        }
        for(var i = 0; i < random(-1,2); i ++){
            coins.push(new_.call(Coin,{
                x:this.x+this.w/2,
                y:this.y+this.h/2,
                xv:random(4,-4),
                yv:random(4,-4),
            }));
        }
        for(var i = 0; i < 20; i ++){
            particles.push(new_.call(Particle,{
                x:this.x + random(0,this.w),
                y:this.y + random(0,this.h),
                xv:random(-1.5,1.5),
                yv:random(0.5,-1.5),
                clr:this.clr,
                deacc:0.05,
            }));
        }
    };
    s.prototype.attack = function(){
        if(Math.rectRect(this.x,this.y,this.w,this.h,Player.x,Player.y+30,Player.w,30)){
            Player.health -= this.damage;
        }
    };
    return s;
})();

// Wraith object
var Wraith = (function(){
    /* Note: Inherits from 'Enemy' object.*/
    var w = function(config){
        Enemy.call(this,config);
        this.frames = ['wraith1','wraith2'];
        this.changeSpeed = 20;
    };
    w.prototype = Object.create(Enemy.prototype);
    w.prototype.attack = function(){
        if(Math.rectRect(this.x,this.y,this.w,this.h,Player.x,Player.y+30,Player.w,30)){
            Player.health -= this.damage;
        }
    };
    return w;
})();

// Skeleton object
var Skeleton = (function(){
    /* Note: Inherits from 'Enemy' object.*/
    var s = function(config){
        Enemy.call(this,config);
        this.frames = ['skeleton1','skeleton2','skeleton3','skeleton4'];
        this.changeSpeed = 7;
    };
    s.prototype = Object.create(Enemy.prototype);
    s.prototype.attack = function(){
        if(Math.rectRect(this.x,this.y,this.w,this.h,Player.x,Player.y+20,Player.w,50)){
            Player.health -= this.damage;
            this.health = 0;
            for(var i = 0; i < 10; i ++){
                particles.push(new_.call(Particle,{
                    x:this.x + random(0,this.w),
                    y:this.y + random(0,this.h),
                    xv:random(-1.5,1.5),
                    yv:random(0.5,-1.5),
                    clr:color(232, 107, 35),
                    deacc:0.05,
                }));
                particles.push(new_.call(Particle,{
                    x:this.x + random(0,this.w),
                    y:this.y + random(0,this.h),
                    xv:random(-1.5,1.5),
                    yv:random(0.5,-1.5),
                    clr:color(230, 185, 37),
                    deacc:0.05,
                }));
            }
        }
    };
    return s;
})();

// Zombie object
var Zombie = (function(){
    var z = function(config){
        Enemy.call(this,config);
        this.frames = ['zombie1','zombie2'];
        this.changeSpeed = 40;
    };
    z.prototype = Object.create(Enemy.prototype);
    z.prototype.attack = function(){
        if(Math.rectRect(this.x,this.y,this.w,this.h,Player.x,Player.y+30,Player.w,30)){
            Player.health -= this.damage;
        }
    };
    z.prototype.move = function(){
        this.px = this.x;
        this.py = this.y;
        if(!Pause.on){
            switch(this.moveType){
                case 'moveTowards':
                    this.moveTowards(Player);
                break;
                case 'pathFind':
                    this.pathFind();
                break;
                case 'wander':
                    this.wander();
                break;
            }
        }
        
        if(dist(this.x+this.w/2,this.y+this.h/2,Player.x + 30, Player.y+60) <= 100){
            this.moveType = 'moveTowards';   
        }
        else {
            this.moveType = 'wander';   
        }
        if(this.moving&&frameCount%10 === 0){
            particles.push(new_.call(Particle,{
                x:this.x + random(0,this.w),
                y:this.y + this.h,
                xv:random(-1,1),
                yv:random(-0,-0.5),
                clr:color(110, 88, 92),
            }));
        }
    };
    return z;
})();

// Goblin object
var Goblin = (function(){
    /* Note: Inherits from 'Enemy' object.*/
    var g = function(config){
        Enemy.call(this,config);
        this.frames = ['goblin1','goblin2','goblin3','goblin4'];
        this.changeSpeed = 10;

        this.isGoblin = true;
        this.moveType = "goblin";
        this.coinNum = 0;
    };
    g.prototype = Object.create(Enemy.prototype);
    g.prototype.goblin = function() {
        var f = this.closestCoin;
        var a = atan2(this.y+this.h/2-f.y+f.h/2,this.x+this.w/2-f.x+f.w/2);
        this.x -= cos(a)*this.speed;
        this.y -= sin(a)*this.speed;
        if(this.speed < this.maxSpeed){
            this.speed += this.acc;   
        }
        f.goblin(this);
    };
    g.prototype.attack = function(){
        if(Math.rectRect(this.x,this.y,this.w,this.h,Player.x,Player.y+30,Player.w,30)){
            Player.health -= this.damage;
        }
    };
    g.prototype.onDeath = function(){
        this.killset[3] = true;
        for(var i = 0; i < this.coinNum + 1; i ++){
            coins.push(new_.call(Coin,{
                x:this.x+this.w/2,
                y:this.y+this.h/2,
                xv:random(4,-4),
                yv:random(4,-4),
            }));
        }
        for(var i = 0; i < 20; i ++){
            particles.push(new_.call(Particle,{
                x:this.x + random(0,this.w),
                y:this.y + random(0,this.h),
                xv:random(-1.5,1.5),
                yv:random(0.5,-1.5),
                clr:this.clr,
                deacc:0.05,
            }));
        }  
    };
    return g;
})();

// Fire spirit
var FireSpirit = (function(){
    var f = function(config){
        Enemy.call(this,config);
        this.frames = ['firespirit1','firespirit2','firespirit3'];
        this.changeSpeed = 7;
        
        this.timer = 400;
    };
    f.prototype = Object.create(Enemy.prototype);
    f.prototype.attack = function(){
        if(Math.rectRect(this.x,this.y,this.w,this.h,Player.x,Player.y+30,Player.w,30)){
            Player.health -= this.damage;
        }
        this.timer --;
        if(this.timer <= 0){
            this.splicing = true;   
        }
    };
    return f;
})();

// Fire boss
var FireBoss = (function(){
    var f = function(config){
        Enemy.call(this,config);
        this.frames = ['fireboss1','fireboss2','fireboss3','fireboss4'];
        this.changeSpeed = 10;
    };
    f.prototype = Object.create(Enemy.prototype);
    f.prototype.attack = function(){
        if(Math.rectRect(this.x,this.y,this.w,this.h,Player.x,Player.y+30,Player.w,30)){
            Player.health -= this.damage;
        }
        if(frameCount % 150 === 0){
            enemies.push(new_.call(FireSpirit,{
                x:random(this.x,this.x+this.w),
                y:random(this.y,this.y + this.h),
                w:40,
                h:40,
                moveType:'moveTowards',
                damage:0.3,
                killset:this.killset,
                health:30,
                clr:color(255,121,74),
            }));
        }
    };
    f.prototype.onDeath = function(){
        this.killset[3] = true;
        for(var i = 0; i < random(0,3); i ++){
            coins.push(new_.call(Coin,{
                x:this.x+this.w/2,
                y:this.y+this.h/2,
                xv:random(4,-4),
                yv:random(4,-4),
            }));
        }
        for(var i = 0; i < 20; i ++){
            particles.push(new_.call(Particle,{
                x:this.x + random(0,this.w),
                y:this.y + random(0,this.h),
                xv:random(-1.5,1.5),
                yv:random(0.5,-1.5),
                clr:this.clr,
                deacc:0.05,
            }));
        }
        Key.x = this.x + this.w/2;
        Key.y = this.y + this.h/2;
        Key.show = true;
    };
    return f;
})();

// Block object
var Block = (function(){
    var b = function(config){
        this.x = config.x;
        this.y = config.y;
        this.w = 50;
        this.h = 50;
        this.img = config.img;
        this.solid = config.solid;
    };
    b.prototype.display = function() {
        image(imgs[this.img],this.x,this.y,this.w,this.h);
    };
    b.prototype.runColl = function(){
        if(this.solid){
            Player.collide(this);   
        }
    };
    return(b);
})();

// Spike object
var Spike = (function(){
    /* Inherits from Block object */
    var s = function(config){
        Block.call(this,config);
    };
    s.prototype = Object.create(Block.prototype);
    s.prototype.runColl = function(){
        if(Math.rectRect(Player.x+10,Player.y+75,Player.w-20,5,this.x+5,this.y+5,this.w-10,this.h-10)){
            Player.health -= 0.2;
        }
    };
    return(s);
})();

// Chest object
var Chest = (function(){
    var c = function(config){
        Block.call(this,config);
        this.solid = true;
    };
    c.prototype = Object.create(Block.prototype);
    c.prototype.runColl = function(){
        Player.collide(this);
        if(Math.rectRect(Player.x-10,Player.y-10,Player.w+20,85,this.x+5,this.y+5,this.w-10,this.h-10)&&this.img === 'chest'){
            //fill(255);
            //Text("Press E to open chest", this.x+this.w/2, this.y, 13);
            txt = {
                t: "Press E to open chest",
                x: this.x+this.w/2,
                y: this.y,
                s: 13
            };
            if(keys[69]){
                this.img = 'chestOpen'; 
                for(var i = 0; i < random(2,4); i ++){
                    coins.push(new_.call(Coin,{
                        x:this.x+this.w/2,
                        y:this.y+this.h/2,
                        xv:random(4,-4),
                        yv:random(4,-4),
                    }));
                }
                for(var i = 0; i < 20; i ++){
                    particles.push(new_.call(Particle,{
                        x:this.x + random(0,this.w),
                        y:this.y + random(0,this.h/2),
                        xv:random(-2,2),
                        yv:random(2,-2),
                        clr:color(105, 41, 6),
                        deacc:0.05,
                    }));
                }
            }
            
        }
    };
    return c;
})();

// Sign object
var Sign = (function(){
    var s = function(config){
        Block.call(this,config);
        this.txt = config.txt;
        this.solid = true;
    };
    s.prototype.display = function(){
        image(imgs[this.img],this.x,this.y,this.w,this.h);
    };
    s.prototype.runColl = function(obj){
        Player.collide(this);
        if(Math.rectRect(Player.x-10,Player.y+20,Player.w+20,75,this.x+5,this.y-5,this.w-10,this.h-10)){
            txt = {
                t: "Press E to read",
                x: this.x+this.w/2,
                y: this.y,
                s: 13
            };
            if(keys[69]){
                Pause.on = true;
                Pause.txt = this.txt;
            }
        }
        else if (Pause.txt !== 'Paused'){
            Pause.on = false;   
        }
    };
    return s;
})();

// Door object
var Door = (function(){
    var d = function(config){
        this.x = config.x;
        this.y = config.y;
        this.w = 50;
        this.h = 70;
        this.img = 'door';
        this.to = config.to;
        
        this.locked = config.locked;
        
        this.spawnX = config.spawnX;
        this.spawnY = config.spawnY;
    };
    d.prototype.display = function() {
        this.img = 'door';
        if(this.locked){
            this.img = 'doorLocked';   
        }
        if(Player.hasKey){
            this.locked = false;   
        }
        image(imgs[this.img],this.x,this.y+16,this.w,this.h);
        noStroke();
        if (Math.rectRect(this.x, this.y, this.w, this.h, Player.x + 10, Player.y, Player.w-20, Player.h+100) && !this.locked) {
            fill(255);
            //Text("Press E to enter door", this.x+this.w/2, this.y-20, 13);
            txt = {
                t: "Press E to enter door",
                x: this.x+this.w/2,
                y: this.y,
                s: 13
            };
            if (keys[69]) {
                level = this.to;
                
                Transition.running = true;
                
                Transition.spawnX = this.spawnX;
                Transition.spawnY = this.spawnY;
                keys = [];
            }
        }
    };
    return d;
})();

//Sword In the Stone Object
var Excalibur = (function(){
    var e = function(config){
        Block.call(this,config);
        this.txt = config.txt;
        this.solid = true;
    };
    e.prototype.display = function(){
        image(imgs.stone,150,125);
        pushMatrix();
        translate(225,45);
        rotate(90);
        image(imgs.swordInStone,0,0);
        popMatrix();
        
    };
    e.prototype.runColl = function(){
        if(Math.rectRect(150,125,100,70,Player.x,Player.y+60,Player.w,20)){
            Transition.running = true;
            Transition.to = 'win';
        }
    };
    
    return e;
})();

// Item in shop
var ShopItem = (function(){
    var s = function(config){
        this.x = config.x;
        this.y = config.y;
        this.img = config.img;
        
        this.price = config.price;
        this.bought = config.bought || false;
        
        this.onBuy = config.onBuy;
        this.name = config.name;
        
        this.opacity = 30;
        
        this.locked = config.locked;
        this.description = config.description;
        
        this.on = false;
        
    };
    s.prototype.display = function(){
        pushMatrix();
        translate(this.x,this.y);
        scale(1/1.44);
        noStroke();
        fill(255,50);
        rect(0,0,150,150);
        fill(255);
        Text(this.name+' ',75,25,14);
        if(this.locked){
            Text('Locked ',75,122,14);  
        }
        if(!this.bought&&!this.locked){
            if(Player.money < this.price){
                Text('Win More $ ',75,122,14);      
            }
            else{
                Text('Buy: $'+this.price+' ',75,122,14); 
            }
        }
        if(this.bought){
            Text('Bought ',75,122,14);
        }
        pushMatrix();
        translate(75+75/2,65);
        scale(0.15);
        translate(-75-75/2,-65);
        Text(this.description+' ',70,65,56);
        popMatrix();
        fill(255,50);
        rect(10,40,50,50);
        imageMode(CENTER);
        
        if(imgs[this.img].width < imgs[this.img].height){
        image(imgs[this.img],35,65,50/imgs[this.img].height*imgs[this.img].width,50);
        }
        else{
            image(imgs[this.img],35,65,40,40/imgs[this.img].width*imgs[this.img].height);
        }
        imageMode(CORNER);
        
        
        stroke(255);
        strokeWeight(2);
        line(20,32,130,32);
        
        fill(255,this.opacity);
        if(this.on){
            this.opacity = lerp(this.opacity,70,0.1);
            if(!this.bought&&!this.locked){
                if(Player.money >= this.price && click){
                    this.bought = true;
                    this.onBuy();
                    Player.money -= this.price;
                }
            }   
        }   
        else{
            this.opacity = lerp(this.opacity,30,0.1);   
        }
        this.on = false;
        rect(10,100,130,40);
        
        popMatrix();
    };
    return s;
})();

// In-game world
var World = (function(){
    var blockTypes = {
        'g':{
            img:'groundTile',
            solid:false,
        },
        'G':{
            img:'groundTile',
            solid:true,
        },
        'T':{
            img:'wallFrontTop',
            solid:true,
        },
        'W':{
            img:'wallFront',
            solid:true
        },
        'B':{
            img:'wallFrontBottom',
            solid:true,
        },
        '}':{
            img:'topRightCorner',
            solid:true,
        },
        ')':{
            img:'rightBottom',
            solid:true,
        },
        'R':{
            img:'rightSide',
            solid:true,
        },
        ']':{
            img:'bottomRightCorner',
            solid:true,
        },
        'L':{
            img:'leftSide',
            solid:true,
        },
        '[':{
            img:'bottomLeftCorner',
            solid:true,
        },
        '(':{
            img:'TopLeftCornerBottom',
            solid:true,
        },
        '{':{
            img:'TopLeftCorner',
            solid:true,
        },
        't':{
            img:'WallFrontTorch',
            solid:true,
        },
        'y':{
            img:'WallFrontTorchBottom',
            solid:true,
        },
        'b':{
            img:'WallFrontTopBottom',
            solid:true,
        },
        'r':{
            img:'TorchRight',
            solid:true,
        },  
        'l':{
            img:'torchLeft',
            solid:true,
        },
        'a':{
            img:'topBanner',
            solid:true,
        },
        'z':{
            img:'bottomBanner',
            solid:true,
        },
        'O':{
            img:'barrel',
            solid:true,
        },
        ';':{
            img:'bottomLeftCornerBottom',
            solid:true,
        },
        "'":{
            img:'bottomRightCornerBottom',
            solid:true,
        },
        '<':{
            img:'topLeftCorner2',
            solid:true,
        },
        '>':{
            img:'topRightCorner2',
            solid:true,
        },
        ',':{
            img:'bottomLeftCorner2',
            solid:true,
        },
        '.':{
            img:'bottomRightCorner2',
            solid:true,
        },
        '_':{
            img:'leftSideWall',
            solid:true,
        },
        '+':{
            img:'rightSideWall',
            solid:true,
        },
        '-':{
            img:'bottomLeftCornerBottom2',
            solid:true,
        },
        ' ':{
            img:'black',
            solid:true,
        },
        '=':{
            img:'bottomRightCornerBottom2',
            solid:true,
        },
        '^':{
            b:function(x,y){
                return(new_.call(Spike,{
                    x:x,
                    y:y,
                    img:'spikes',
                    solid:false,
                }));
            },
        },
        'P':{
            img:'pot',
            solid:true,
        },
        'C':{
            b:function(x,y){
                if(!levels[level].visited){
                    return(new_.call(Chest,{
                        x:x,
                        y:y,
                        img:'chest',
                    }));
                }
                else {
                    return(new_.call(Block,{
                        x:x,
                        y:y,
                        img:'groundTile',
                        solid:false,
                    }));
                }
            },
        },
        '|':{
            img:'leftWall2',
            solid:true,
        },
        'S':{
            b:function(x,y){
                return(new_.call( Excalibur,{
                    x:x,
                    y:y,
                    img:null,
                    solid:true,
                }));
            }
        },
    }; 
    
    var s = savecode[8];
    var v = savecode[9];
    levels = [
        {
            /* Menu Level*/
            level:[
                "           ",
                "           ",
                " {aTaTTTt} ",
                " (zWzWWWy) ",
                " LgggggggR ",
                " LgggggggR ",
                " LgggggggR ",
                " LggggggOR ",
                " LgggggOOR ",
                " [TTTTTTT] ",
                " ;bbbbbbb' ",
                "           ",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                /*
                
                
                [150,310,'wraith',false],
                */
                [400,200,'skeleton',false],
                [100,200,'zombie',false],
                [100,400,'regSlime',false],
                [145,420,'smallSlime',false],
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [150,100,0,100,100],
            ],
            signs:[],
        },
        
        {
            level:[
                "{TTTaTTaTTTTT}",
                "(WWWzWWzWWWWW)",
                "Lggggggggg^ggR",
                "Lggggggggg^ggR",
                "Lggggggggg^ggR",
                "LggggggggggggR",
                "LCggggP<TTTTT]",
                "LCggggP_bbbbb'",
                "LgggggPR",
                "LggggggR",
                "lggggggr",
                "LOgggggR",
                "LOOggggR",
                "[TTTTTT]",
                ";bbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                //[300,200,'goblin',false],
                
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
               [600,0,2,50,50],
               [150,650,5,50,50],
            ],
            signs:[
                ['Welcome to\nthe dungeon.',100,100],  
                //['Open chests for gold',150,250],  
            ],
            visited:v[0],
        },
        {
            level:[
                "{TTTTTaTaTTtTT}",
                "(WWWWWzWzWWyWW)",
                "LggggggCggggggR",
                "LgggggggggggggR",
                "LgggggggggggggR",
                "LgggggggggggggR",
                "LgggggggggggggR",
                "LgggggggggggggR",
                "[TTTTTTTTTTTTT]",
                ";bbbbbbbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [300,100,'zombie',s[0]],
                [350,200,'zombie',s[1]],
                [400,100,'zombie',s[2]],
                [300,200,'goblin',s[3]],
                [350,100,'zombie',s[4]],
                [400,200,'goblin',s[5]],
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [50,0,1,600,50],
                [650,0,3,50,50],
            ],
            signs:[
                ['Zombies and other\ndark creatures\nawait me.',150,100],  
            ],
            visited:v[1],
        },
        {
            level:[
                "{TaTTTTTT}",
                "(WzWWWWWW)",
                "LggggggggR",
                "LggggggggR",
                "LggggggggR",
                "LggggggggR",
                "LggggggggR",
                "LggggggggR",
                "LggggggggR",
                "LggggggggR",
                "LggggggggR",
                "LggggggggR",
                "LggggggggR",
                "LggggggggR",
                "[TTTTTTTT]",
                ";bbbbbbbb'",
                
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [300,400,'regSlime',s[6]],
                [150,450,'regSlime',s[7]],
                [200,400,'wraith',s[8]],
                [500,500,'wraith',s[9]],
                [400,500,'skeleton',s[10]],
                
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [50,0,2,650,50],
                [400,700,7,650,50],
            ],
            signs:[
                ['A darkness now\npossesses Excalibur.\nIt is up to me\nto win it back.',200,450],
            ],
            visited:v[2],
        },
        {//final level
            level:[
                "{atTTta}S",
                "(zyWWyz)",
                "LggGGggR",
                "lggGGggr",
                "LggggggR",
                "lggggggr",
                "[TTTTTT]",
                ";bbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [0,0,'',false],
                
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [200,300,8,50,50],
            ],
            signs:[
                //['',0,0],  
            ],
            visited:v[3],
        },
        {//level 5
            level:[
                "{TTTTTTT}      ",
                "(WWWWWWW)",
                "LgggggggR",
                "Lgg<T>ggR",
                "Lgg_b+ggR",
                "Lgg,T.ggR",
                "Lgg-W=ggR",
                "Lggggggg,TTTTT}",
                "Lgg<T>gg-WWWWW)",
                "Lgg_b+ggggggggR",
                "Lgg,T.ggggggggR",
                "Lgg-W=ggggggggR",
                "LgggggggggggggR",
                "[TTTTTTTTTTTTT]",
                ";bbbbbbbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [250,350,'zombie',s[11]],
                [350,350,'skeleton',s[12]],
                [50,550,'regSlime',s[13]],
                [450,550,'skeleton',s[14]],
                
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [50,650,9,50,50],
                [50,0,1,150,550],
                [650,350,6,50,50],
            ],
            signs:[
                ['When I was young\nmy grandpa would\ntell me stories\nof a magic sword.',350,100],  
            ],
            visited:v[4],
        },
        {
            //level 6
            level:[
                "{TTTTTTTTTTTT}",
                "(WWWWWWWWWWWW)",
                "lggggggggggggr",
                "Lggggggg^ggggR",
                "lCgggggg^gg^gr",
                "Lgggggggggg^gR",
                "lg^^ggg<TTTTT]",
                "Lgggggg_bbbbb'",
                "lggggggr",
                "Lggg^^gR",
                "lggggggr",
                "L^^ggggR",
                "lOOggggr",
                "[TTTTTT]",
                ";bbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [200,400,'wraith',s[15]],
                [300,300,'wraith',s[16]],
                [600,200,'wraith',s[17]],
                [100,100,'wraith',s[18]],
                [400,200,'wraith',s[19]],
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [600,0,7,50,50],
                [50,0,5,650,400],
                [300,650,10,100,50],
            ],
            signs:[
                ['Im not quite sure\nwhy I came here.\n\nDestiny perhaps?',250,150],  
            ],
            visited:v[5],
        },
        {
            level:[
                "{TTTTTTTTTTTTT}",
                "(WWWWWWWWWWWWW)",
                "Lggg^^gggggOggR",
                "LggggggggggOggR",
                "Lggggg^^gggOggR",
                "Lg^^ggggggggggR",
                "LgggggggggggggR",
                "LCgggggPPPggggR",
                "[TTTTTTTTTTTTT]",
                ";bbbbbbbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [300,200,'regSlime',s[20]],
                [400,100,'smallSlime',s[21]],
                [200,300,'regSlime',s[22]],
                [100,300,'goblin',s[23]],
                [250,150,'zombie',s[24]],
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [50,0,6,600,50],
                [650,0,3,400,600],
            ],
            signs:[
                ['The tomb twists\nand turns.\n\nAm I lost?',450,200],
            ],
            visited:v[6],
        },
        {
            level:[
                "{TaTaTaTa}",
                "(WzWzWzWz)",
                "lggggggggr",
                "LggggggggR",
                "LggggggggR",
                "lggggggggR",
                "Lggggggggr",
                "LggggggggR",
                "LggggggggR",
                "lggggggggr",
                "LggggggggR",
                "Lggggggggr",
                "lggggggggR",
                "LggggggggR",
                "[TTTTTTTT]",
                ";bbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [200,200,'fireboss',s[25]],
                
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [250,700,12,250,50],
                [50,0,4,200,200,true],
            ],
            signs:[
                //['',0,0],  
            ],
            visited:v[7],
        },
        {
            //Level 9
            level:[
                "{TtTtTtTT}",
                "(WyWyWyWW)",
                "Lggggggggr",
                "lggggggggR",
                "Lggggggggr",
                "[TTTT>gggR",
                ";bbbb+gggR",
                "     |Pggr",
                "     |gggR",
                "{TtTT.gggr",
                "(WyWW=gggR",
                "LggggggggR",
                "lOgggggggr",
                "LOOggggggR",
                "[TTTTTTTT]",
                ";bbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [50,550,'regSlime',s[26]],
                [350,550,'regSlime',s[27]],
                [350,250,'zombie',s[28]],
                [350,50,'wraith',s[29]],
                
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [50,0,5,50,550],
                [400,700,13,100,50],
            ],
            signs:[
                ['The Fire Demon\nhas no pity on\n the weak...\nor the unlucky.',350,350],  
            ],
            visited:v[8],
        },
        {
            level:[
                "{aTaTTTT}      ",
                "(zWzWWWW)",
                "LggggggCR",
                "lggg^^ggr",
                "LggggggOR",
                "l^^ggggPr",
                "Lggg^^ggR",
                "lOgggggg,atatT}",
                "lOgggggg-zyzyW)",
                "LCg^^gggggggggR",
                "Lgggggggg^^gggR",
                "lgggg^^ggggggPR",
                "LgggggggggCgPPR",
                "[TTTTTTTTTTTTT]",
                ";bbbbbbbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [300,400,'wraith',s[30]],
                [200,500,'regSlime',s[31]],
                [400,600,'zombie',s[32]],
                [200,100,'skeleton',s[33]],
                [200,200,'goblin',s[34]],
                
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [100,0,6,300,550],
                [50,650,14,400,50],
                [650,350,11,50,50],
            ],
            signs:[
                //['',0,0],  
            ],
            visited:v[9],
        },
        {
            //level 11
            level:[
                "{Ttata}       {atatT}",
                "(Wyzyz)       (zyzyW)",
                "LgggggR       |gggggR",
                "Lggggg,TtTtTtT.gggggR",
                "Lggggg-WyWyWyW=gggggR",
                "LOgggggggggggggggggOR",
                "LOOgggggggggggggggOOR",
                "[TTTTTTTTTTTTTTTTTTT]",
                ";bbbbbbbbbbbbbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [800,150,'zombie',s[35]],
                [850,200,'wraith',s[36]],
                [100,150,'zombie',s[37]],
                [150,200,'wraith',s[38]],
                [300,250,'regSlime',s[39]],
                [500,250,'regSlime',s[40]],
                
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [50,0,10,650,400],
                [950,0,12,50,600],
                [500,350,15,400,50],
            ],
            signs:[
               // ['',0,0],  
            ],
            visited:v[10],
        },
        {
            //level 12
            level:[
                "{TtaTTTTT}",
                "(WyzWWWWW)",
                "Lggggggggr",
                "lgggOggOgR",
                "LggggggggR",
                "LgPggggCgr",
                "lOggggOggR",
                "LgggPggggr",
                "LCgggggggR",
                "lOOggggPgR",
                "Lggggggggr",
                "lgggOOgggR",
                "LggggggggR",
                "lggggggggR",
                "[TTTTTTTT]",
                ";bbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [200,500,'wraith',s[41]],
                [100,400,'wraith',s[42]],
                [300,400,'skeleton',s[43]],
                [300,200,'goblin',s[44]],
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [250,0,8,250,600],
                [50,700,11,950,50],
                [400,700,16,550,50],
            ],
            signs:[
                ['This sword is\nmine by birth.\n\nHopefully I\ndont lose it\n through death.',250,450],  
            ],
            visited:v[11],
        },
        {
            //level 13
            level:[
                "{aTaTTTT}      ",
                "(zWzWWWW)",
                "LgggggggR",
                "LggggCggR",
                "lCgCggggR",
                "LgggggggR",
                "lCgggCggR",
                "LggCgggg,TaTaT}",
                "Lggggggg-WzWzW)",
                "lCggggggggggggR",
                "lggggggggCggggr",
                "lCgggCggggggggr",
                "LgggggggggggCgR",
                "[TTTTTTTTTTTTT]",
                ";bbbbbbbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [200,200,'goblin',s[45]],
                [200,400,'goblin',s[46]],
                [100,300,'goblin',s[47]],
                
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [100,0,9,400,600],
                [650,350,14,50,50],
            ],
            signs:[
                ['Slash Royale\n\nThe fixing of all\nmy financial\nproblems.',200,500],  
            ],
            visited:v[12],
        },
        {
            level:[
                "{TaTTTaTTTTTTTTTTTaT}",
                "(WzWWWzWWWWWWWWWWWzW)",
                "LgggggggggggggggggggR",
                "lgggg<TTTTTTTT>gggggr",
                "Lgggg_bbbbbbbb+gggggR",
                "lgggg,TTTTTTTT.gggggr",
                "Lgggg-WWWWWWWW=gggggR",
                "LggggggggggggggggggCR",
                "[TTTTTTTTTTTTTTTTTTT]",
                ";bbbbbbbbbbbbbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [100,200,'regSlime',s[48]],
                [800,300,'regSlime',s[49]],
                [900,200,'regSlime',s[50]],
                [200,300,'goblin',s[51]],
                
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [50,0,13,650,400],
                [400,0,10,50,550],
                [950,0,15,50,50],
            ],
            signs:[
                ['Lost?',50,250],  
            ],
            visited:v[13],
        },
        {
            //level 15
            level:[
                "{TaTTTTTTTTTTTTTTTaT}",
                "(WzWWWWWWWWWWWWWWWzW)",
                "lgggggggggggggggggggr",
                "Lggggg<T>Cg<T>gggOggR",
                "lggOgg_b+gg_b+ggggggr",
                "LggggP,a.Cg,a.ggPgggR",
                "lggggg-z=gg-z=ggggggr",
                "LgggggggggggggggggggR",
                "[TTTTTTTTTTTTTTTTTTT]",
                ";bbbbbbbbbbbbbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [100,200,'zombie',s[52]],
                [800,200,'skeleton',s[53]],
                [400,50,'wraith',s[54]],
                [900,300,'regSlime',s[55]],
                [200,250,'smallSlime',s[56]],
                
            ],
            doors:[
                [50,0,14,950,50],
                [400,0,11,500,250],
                [950,0,16,50,50],
            ],
            signs:[
                ['A wise man\nonce said:\n\nAn apple a day\nwill keep anyone\naway... if you\nthrow it hard\nenough.',200,200],  
            ],
            visited:v[14],
        },
        {
            level:[
                "{TTaTTTtaTtT}",
                "(WWzWWWyzWyW)",
                "lgg^^gggggggR",
                "Lgggggggggg^r",
                "lgggg^^^ggggR",
                "LgggggggggggR",
                "lgggggggg^^gr",
                "Lg^^^gCCggggR",
                "[TTTTTTTTTTT]",
                ";bbbbbbbbbbb'",
            ],
            enemies:[
                /* In the format of [x, y, type, killed] */
                [200,300,'zombie',s[57]],
                [400,250,'zombie',s[58]],
                [100,300,'wraith',s[59]],
                [300,100,'wraith',s[60]],
                
            ],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
                [50,0,15,950,50],
                [550,0,12,400,610],
            ],
            signs:[
                //['',0,0],  
            ],
            visited:v[15],
        },
        
        {
            /* Menu Level*/
            level:[
                "           ",
                "           ",
                " {TTTTTTT} ",
                " (WWWWWWW) ",
                " LgggggggR ",
                " LgggggggR ",
                " LgggggggR ",
                " LgggggggR ",
                " LgggggggR ",
                " [TTTTTTT] ",
                " ;bbbbbbb' ",
                "           ",
            ],
            enemies:[],
            doors:[
                /*In the format of [x, y, nextLevel, spawnX, spawnY] */
            ],
            signs:[],
        },
    ];
    var backs = {
        dark:[
            "darkBlock1","darkBlock2",
        ]
    };
    var back = "dark";
    var Back;
    
    return({
        render: function (){
            blocks = [];
            enemies = [];
            doors = [];
            particles = [];
            coins = [];
            
            var l = levels[level].level;
            for(var i = 0; i < l.length; i ++){
                var b = [];
                for(var j = 0; j < l[i].length; j ++){
                    var type = blockTypes[l[i][j]];
                    if(type.b){
                        b.push(type.b(j*50,i*50)); 
                    }
                    else{
                        b.push(new_.call(Block,{
                            x:j*50,
                            y:i*50,
                            img:type.img,
                            solid:type.solid,
                        }));
                    }
                    
                }
                blocks.push(b);
            }
            
            var e = levels[level].enemies;
            for(var i = 0; i < e.length; i ++){
                if(!e[i][3]){
                    switch(e[i][2]){
                        case 'regSlime':
                            enemies.push(new_.call(Slime,{
                                x:e[i][0],
                                y:e[i][1],
                                w:40,
                                h:40,
                                moveType:'moveTowards',
                                health:50,
                                damage:0.5,
                                killset:e[i],
                                clr:color(20,166,112),
                            }));   
                        break;
                        case 'smallSlime':
                            enemies.push(new_.call(Slime,{
                                x:e[i][0],
                                y:e[i][1],
                                w:20,
                                h:20,
                                moveType:'moveTowards',
                                health:50,
                                damage:0.25,
                                killset:e[i],
                                clr:color(20,166,112),
                            }));   
                        break;
                        case 'wraith':
                            enemies.push(new_.call(Wraith,{
                                x:e[i][0],
                                y:e[i][1],
                                w:60,
                                h:60,
                                moveType:'wander',
                                health:30,
                                damage:0.25,
                                killset:e[i],
                                maxSpeed:1.5,
                                clr:color(242, 234, 213),
                            }));
                        break;
                        case 'skeleton':
                            enemies.push(new_.call(Skeleton,{
                                x:e[i][0],
                                y:e[i][1],
                                w:60,
                                h:60,
                                moveType:'pathFind',
                                damage:20,
                                killset:e[i],
                                maxSpeed:1.5,
                                health:10,
                                clr:color(235, 222, 193),
                            }));
                        break;
                        case 'zombie':
                            enemies.push(new_.call(Zombie,{
                                x:e[i][0],
                                y:e[i][1],
                                w:40,
                                h:60,
                                moveType:'wander',
                                damage:1.5,
                                killset:e[i],
                                maxSpeed:1.5,
                                health:50,
                                clr:color(64,107,81,255),
                            }));
                        break;
                        case 'fireboss':
                            enemies.push(new_.call(FireBoss,{
                                x:e[i][0],
                                y:e[i][1],
                                w:100,
                                h:100,
                                moveType:'wander',
                                damage:2,
                                killset:e[i],
                                health:100,
                                clr:color(43, 14, 5),
                            }));
                        break;
                        case 'goblin':
                            enemies.push(new_.call(Goblin,{
                                x:e[i][0],
                                y:e[i][1],
                                w:60,
                                h:60,
                                moveType:'wander',
                                damage:1.5,
                                killset:e[i],
                                maxSpeed:1,
                                health:20,
                                clr:color(60, 110, 79,255),
                            }));
                        break;
                    }
                }
            }
            
            var d = levels[level].doors;
            for(var i = 0; i < d.length; i ++){
                doors.push(new_.call(Door,{
                    x:d[i][0],
                    y:d[i][1],
                    to:d[i][2],
                    spawnX:d[i][3],
                    spawnY:d[i][4],
                    locked:d[i][5] || false,
                }));
            }
            
            for(var i = 0; i < levels[level].signs.length; i ++){
                var s = levels[level].signs[i];
                blocks[~~(s[2]/50)][~~(s[1]/50)] = new Sign({
                    x: ~~(s[1]/50)*50,
                    y: ~~(s[2]/50)*50,
                    txt:s[0],
                    img:'sign',
                });
            }
            levels[level].visited = true;
        },
        loadFinish: function(){
            Back = (function() {
                background(255);
                var a = backs[back];
                for (var i = 0; i < 30; i++) {
                    for (var j = 0; j < 30; j++) {
                        image(imgs[a[((random() < 0.5) ? 0: 1)]], i*20, j*20);
                    }
                }
                return get();
            }());
        },
        drawBlocksUnder: function(){
            for(var i = ~~((-Camera.y + 600)/50); i >= ~~(-Camera.y/50); i --){
                
                for(var j = ~~((-Camera.x + 600)/50); j >= ~~(-Camera.x/50); j --){
                    if(i >= 0 && i < blocks.length && j >= 0 && j < blocks[i].length){
                    if(~~blocks[i][j].y <= ~~(Player.y/50)*50+75+100){
                        blocks[i][j].display();
                        blocks[i][j].runColl();
                    }
                    }
                }
            }
        },
        drawBlocksAbove: function(){
            for(var i = ~~((-Camera.y + 600)/50); i >= ~~(-Camera.y/50); i --){
                
                for(var j = ~~((-Camera.x + 600)/50); j >= ~~(-Camera.x/50); j --){
                    if(i >= 0 && i < blocks.length && j >= 0 && j < blocks[i].length){
                        if(~~blocks[i][j].y >=~~(Player.y/50)*50+75+50){
                            blocks[i][j].display();
                            blocks[i][j].runColl();
                        }
                    }
                }
            }
        },
        drawEnemiesUnder: function(){
            enemies.sort(function(a,b){
                return((a.y+a.h )- (b.y+b.h));
            });
            for(var i = 0; i < enemies.length; i ++){
                if(~~enemies[i].y <= Player.y + 72 - enemies[i].h){
                    enemies[i].display();

                }        
                if(scene === 'play'){
                    if(!Pause.on){
                        enemies[i].move();
                        enemies[i].attack();
                    }
                    for(var j = ~~(enemies[i].y/50); j <= ~~((enemies[i].y + enemies[i].h)/50); j ++){
                        for(var k = ~~(enemies[i].x/50); k <= ~~((enemies[i].x + enemies[i].w)/50) ; k ++){
                            if(blocks[j][k]!== undefined){
                                if(blocks[j][k].solid&&enemies[i].frames[0] !== 'wraith1'){
                                    enemies[i].collide(blocks[j][k]);
                                    
                                }
                            }
                        }
                    }
                }
                
            }
        },        
        drawEnemiesAbove:function(){
            for(var i = 0; i < enemies.length; i ++){
                if(~~enemies[i].y >= Player.y + 72 - enemies[i].h){
                    enemies[i].display();
                }
            }
        },
        checkEnemiesDead:function(){
            for(var i = 0; i < enemies.length; i ++){
                if(enemies[i].health <= 0){
                    enemies[i].splicing = true;
                    if(enemies[i].onDeath){
                        enemies[i].onDeath();   
                    }
                }   
            }
            for(var i = 0; i < enemies.length; i ++){
                if(enemies[i].splicing){
                    enemies.splice(i,1);   
                }
            }
        },
        renderDoorsUnder:function(){
            for(var i = 0; i < doors.length; i ++){
                if(~~doors[i].y <= Player.y + 72 - doors[i].w){
                    doors[i].display();

                }  
            }   
        },
        renderDoorsAbove:function(){
            for(var i = 0; i < doors.length; i ++){
                if(~~doors[i].y >= Player.y + 72 - doors[i].h){
                    doors[i].display();
                }
            }
        },
        runCoins:function(){

            for(var i = 0; i < coins.length; i ++){
                coins[i].display();
                coins[i].move();
                coins[i].collect();
                for(var j = 0; j < blocks.length; j ++){
                    for(var k = 0; k < blocks[j].length; k ++){
                        if(blocks[j][k].solid){
                            coins[i].collide(blocks[j][k]);   
                        }
                    }
                }
            }
            for(var i = 0; i < coins.length; i ++){
                if(coins[i].splicing){
                    coins.splice(i,1);    
                }
            }   
            
        },
        runParticles:function(){
            for(var i = 0; i < particles.length; i ++){
                particles[i].display();
                particles[i].move();
                particles[i].collide();
            }
            for(var i = 0; i < particles.length; i ++){
                if(particles[i].splicing){
                    particles.splice(i,1);    
                }
            }
        },
        runKey:function(){
            Key.display(); 
            Key.collect();
        },
        back:function(){
            image(Back, 0, 0);
        },
        shadows:function(){
            for(var i = ~~(-Camera.y/25)-1 ; i <= ~~(-Camera.y/25)+24; i ++){
                for(var j = ~~(-Camera.x/25)-1 ; j <= ~~(-Camera.x/25)+24; j ++){
                    var d = Math.distSq(j*25+12,i*25+12,-Camera.x+300,-Camera.y+300);
                    var opac = constrain(map(d,0,62500,0,350), 0, 245);
                    noStroke();
                    fill(20, 20, 20,opac);
                    rect(~~(j*25),~~(i*25),25,25);
                }
            }
        },
        runMap:function(){
            fill(255,30);
            rect(480,480,105,105);
            var y = 0;
            for(var i = 0; i < 16; i ++){
                var lvl = levels[i+1];
                if(!lvl.visited){
                    fill(255,25);   
                }
                else{
                    fill(255,40);
                }   
                if(level === i+1){
                    rect(484+i%4*25+map(Player.x,0,lvl.level[0].length*50,0,20),485+map(Player.y,0,lvl.level.length*50,0,20) + y,3,3);
                }   
                
                rect(485+i%4*25,485 + y,20,20);
                
                if(lvl.visited){
                    
                    for(var j = 0; j < lvl.doors.length; j ++){
                        var n = lvl.doors[j][2];  
                        fill(80);
                        if(n === i+2){
                            
                            rect(505+i%4*25,492.5 + y,5,5);
                        }
                        if(n === i){
                            rect(480+i%4*25,492.5 + y,5,5);
                        }  
                        if(n === i + 5){
                            rect(492.5+i%4*25,505 + y,5,5);
                        }
                        if(n === i - 3){
                            rect(492.5+i%4*25,480 + y,5,5);
                        }
                    }
                }
                if(i%4 === 3){
                    y += 25;   
                }
            }
        },
    });
})();

// Scenes
var Scene = (function(){
    (function() {return this;})().LoopProtector.prototype.leave = function() {};  
    
    blocks = [];
    enemies = [];
    doors = [];
    coins = [];
    particles = [];
    level = savecode[0]; 
    World.render();
    
    smooth();
    size(600,600,1);
    noiseSeed(1);

    noStroke();
    textAlign(CENTER,CENTER);
    
    keys = {};
    click = false;
    scene = 'load';
    
    var swordX = -600;
    
    var swordX2 = 0;
    var swordInd = 0;
    var swords = [
        new_.call(ShopItem, {
            x:0,
            y:200,
            img:'sword',
            price:0,
            bought:true,
            locked:false,
            onBuy:function(){},
            name:'Iron Sword',
            description:'The trusty \nstarter sword',
        }),
        new_.call(ShopItem, {
            x:300,
            y:200,
            img:'scimitar',
            price:25,
            onBuy:function(){
                Player.damage = 13;
                Player.swordImg = 'scimitar';
            },
            bought:savecode[4],
            locked:true,
            name:'Scimitar',
            description:'Slice + Dice\n+3 Damage',
        }),
        new_.call(ShopItem, {
            x:600,
            y:200,
            img:'axe',
            price:50,
            bought:savecode[5],
            locked:true,
            onBuy:function(){
                Player.damage = 18;
                Player.swordImg = 'axe';
            },
            name:'Battle Axe',
            description:'Ever seen\nTWD?\n+5 damage',
            
        }),
    ];
    
    var armorX = 0;
    var armorInd = 0;
    var armors = [
        new_.call(ShopItem, {
            x:0,
            y:325,
            img:'shirt',
            price:0,
            bought:true,
            locked:false,
            onBuy:function(){},
            name:'Shirt',
            description:'Classic blue',
        }),
        new_.call(ShopItem, {
            x:300,
            y:325,
            img:'leather',
            price:25,
            onBuy:function(){
                Player.health += 20;
                Player.maxHealth = 120;
                Player.heal = 0.25;
                Player.armorImg  = 'leather';
            },
            bought:savecode[6],
            locked:true,
            name:'Leather',
            description:'An upgrade\n+20 armor',
        }),
        new_.call(ShopItem, {
            x:600,
            y:325,
            img:'chainmail',
            price:50,
            locked:true,
            bought:savecode[7],
            onBuy:function(){
                Player.maxHealth = 140;
                Player.health += 20;
                Player.heal = 0.3;
                Player.armorImg  = 'chainmail';
            },
            name:'Chainmail',
            description:'Shiny too!\n+40 armor',
            
        }),
    ];
    
    var save_ = function(){
        var a = [];
        var v = [];
        for(var i = 1; i <= 16; i ++){
            var e = levels[i].enemies;   
            for(var j = 0; j < e.length; j ++){
                a.push(e[j][3]);
            }
            v.push(levels[i].visited);
        }
        println(
            'var savecode = [\n' + 
            '   '+level+', '+
            Player.money+', '+
            Player.deaths+', '+
            ~~Player.health+', '+
            swords[1].bought+', '+
            swords[2].bought+', '+
            armors[1].bought+', '+
            armors[2].bought+', ['+
            a+'], ['+
            v+'],\n'+
            ~~Player.x + ', '+
            ~~Player.y +'\n'+
            '];'
        );
    };
    
    World.buttons = function(){
        
        pushMatrix();
        translate(480,10);
        image(imgs.circle,0,0,50,50);
        if(dist(505,35,mouseX,mouseY) < 25){
            image(imgs.circleFilled,0,0,50,50);
            if(click){
                Transition.running = true;
                Transition.to = 'shop';
                swordX = -600;
            }
        }
        fill(255);
        pushMatrix();
        translate(20,26);
        scale(0.2);
        Text('shop',0,0,56);
        popMatrix();
        popMatrix();
        
        pushMatrix();
        translate(540,10);
        image(imgs.circle,0,0,50,50);
        if(dist(565,35,mouseX,mouseY) < 25){
            image(imgs.circleFilled,0,0,50,50);
            if(click){
                save_();   
            }
        }
        fill(255);
        pushMatrix();
        translate(20,26);
        scale(0.2);
        Text('save',0,0,56);
        popMatrix();
        popMatrix();
    };
        
    var curLoad = 0;
    
    keyPressed = function(){
        keys[keyCode] = true;  
    };
    keyReleased = function(){
        keys[keyCode] = false;  
    };
    
    mouseClicked = function(){
        click = true;  
    };
    
    /* text on menu*/
    var curText = 3;
    var ind = 0;
    var txts = ['','(Space to Begin)','LIAM K x MAGMA','(Space to Begin)','Subscribe'];
    var speed = 1;
    
    var LKLogo = (function(){
        var logos = [];
        var logoX = -600;
        var logoParticle = function(x,y,img){
            this.targX = x;
            this.targY = y;
            this.x  = x + cos(random(0,360)) *random(800,1200);
            this.y  = y + sin(random(0,360)) *random(800,1200);
            while(this.x > 0 && this.y > 0 && this.x < 600 && this.y < 600){
                this.x  = x + cos(random(0,360)) *random(600,800);
                this.y  = y + sin(random(0,360)) *random(600,800);
            }
            this.a = atan2(this.targY-this.y,this.targX-this.x);
            this.d = dist(this.x,this.y,this.targX,this.targY);
            this.speed = this.d/150;
            this.img = img;
            
        };  
        logoParticle.prototype.draw = function() {
            if(Transition.arr[1].fade < 100){
                if(this.d < 0){
                    this.x = this.targX;
                    this.y = this.targY;
                    this.speed = 0;
                    this.s = 8;
                }
                else if(Transition.arr[1].fade < 100){
                    this.d -= this.speed;
                    this.s = this.d/10+8;
                }
                this.x += cos(this.a)*this.speed;
                this.y += sin(this.a)*this.speed;
                image(this.img,this.x,this.y,this.s,this.s);
            }
        };
        
        var ind = 0;
        return(function(){
        pushMatrix();
        
        background(0);
        if(ind === 0){
            background(0);
            image(imgs.LKimg,0,0);
            for(var i = 0; i < 100; i += 8){
                for(var j = 0; j < 60; j += 8){
                    logos.push(new_.call(logoParticle,i+250,j+270,get(i,j,8,8))); 
                }
            }   
            ind = 1;
            background(0);
        }
         translate(300,300);
         scale(2);
         translate(-300,-300);
        if(logos[0].d < 0){
            logoX = lerp(logoX,0,0.05);
            fill(0,200,255);
            
            image(imgs.LKimg,250,270);
            
        }
        else{
            for(var i = 0; i < logos.length; i ++){
                logos[i].draw();
            }
        }
        if(logoX > -1 || click){
            Transition.to = 'menu';
            Transition.running = true;
        }
        popMatrix();
         fill(0,200,255);
        Text('Liam K. ',300-logoX,175,30);
        Text('Presents ',300+logoX,425,30);
        });
    })();
    
    var MagmaLogo = (function(){
        
        var x = -600;
        var y = -300;
        var ys = [-300,-300,-300,-300,-300,-300,-300,-300,-300,-300,-300];
        var ind = 0;
        var time = 0;
        
        var mask = function(shp, txture) {
            if (txture.mask) {
                txture.mask(shp);
            }
            background(0, 0);
            image(txture, 0, 0);
            return txture;
        };
        var txt = function() {
            smooth();
            pushMatrix();
            translate(0, 200);
            scale(0.058, -0.058);
            fill(255);
            noStroke();
            beginShape();
            vertex(477, 1443);
            bezierVertex(473, 1440, 470, 1422, 470, 1405);
            bezierVertex(470, 1388, 466, 1349, 461, 1319);
            bezierVertex(456, 1289, 446, 1227, 440, 1180);
            bezierVertex(434, 1133, 425, 1066, 420, 1030);
            bezierVertex(414, 994, 399, 882, 385, 780);
            bezierVertex(321, 308, 323, 316, 296, 291);
            bezierVertex(283, 279, 260, 266, 244, 261);
            bezierVertex(181, 244, 228, 236, 385, 235);
            bezierVertex(516, 234, 550, 236, 550, 247);
            bezierVertex(550, 255, 537, 260, 512, 260);
            bezierVertex(444, 260, 441, 280, 470, 510);
            bezierVertex(474, 546, 483, 620, 489, 674);
            bezierVertex(495, 729, 505, 779, 511, 784);
            bezierVertex(523, 796, 538, 781, 614, 674);
            bezierVertex(672, 593, 773, 454, 845, 355);
            bezierVertex(873, 317, 911, 264, 929, 237);
            bezierVertex(960, 192, 987, 181, 975, 220);
            bezierVertex(963, 259, 1008, 344, 1157, 568);
            bezierVertex(1308, 792, 1326, 817, 1336, 808);
            bezierVertex(1341, 802, 1374, 566, 1389, 424);
            bezierVertex(1393, 380, 1399, 339, 1403, 334);
            bezierVertex(1406, 329, 1402, 311, 1395, 293);
            bezierVertex(1384, 267, 1375, 261, 1346, 258);
            bezierVertex(1326, 256, 1309, 251, 1307, 246);
            bezierVertex(1306, 242, 1495, 237, 1728, 236);
            bezierVertex(2066, 235, 2150, 237, 2150, 247);
            bezierVertex(2150, 254, 2139, 260, 2126, 260);
            bezierVertex(2062, 260, 2053, 300, 2096, 394);
            vertex(2121, 450);
            vertex(2285, 450);
            vertex(2450, 450);
            vertex(2470, 405);
            bezierVertex(2510, 318, 2512, 309, 2495, 284);
            bezierVertex(2487, 272, 2469, 260, 2455, 258);
            bezierVertex(2441, 256, 2430, 251, 2430, 246);
            bezierVertex(2430, 241, 2561, 237, 2725, 236);
            bezierVertex(2955, 235, 3020, 238, 3020, 248);
            bezierVertex(3020, 255, 3006, 260, 2988, 261);
            bezierVertex(2914, 262, 2906, 274, 2743, 600);
            bezierVertex(2555, 980, 2414, 1270, 2406, 1293);
            bezierVertex(2398, 1320, 2370, 1314, 2370, 1285);
            bezierVertex(2370, 1263, 2322, 1145, 2260, 1015);
            bezierVertex(2193, 874, 2130, 738, 2130, 735);
            bezierVertex(2130, 733, 2108, 685, 2081, 628);
            bezierVertex(2054, 571, 2014, 485, 1991, 435);
            bezierVertex(1933, 307, 1926, 297, 1887, 275);
            bezierVertex(1859, 260, 1846, 258, 1824, 265);
            bezierVertex(1769, 285, 1756, 320, 1731, 515);
            bezierVertex(1714, 641, 1701, 736, 1690, 806);
            bezierVertex(1684, 844, 1672, 922, 1665, 980);
            bezierVertex(1657, 1038, 1645, 1128, 1637, 1180);
            bezierVertex(1629, 1232, 1619, 1311, 1615, 1355);
            bezierVertex(1611, 1399, 1606, 1439, 1603, 1443);
            bezierVertex(1598, 1452, 1560, 1422, 1560, 1409);
            bezierVertex(1560, 1405, 1484, 1290, 1391, 1153);
            bezierVertex(1299, 1017, 1190, 854, 1150, 793);
            bezierVertex(1110, 731, 1072, 680, 1064, 680);
            bezierVertex(1057, 680, 1028, 710, 1001, 747);
            bezierVertex(974, 785, 902, 883, 841, 965);
            bezierVertex(780, 1048, 698, 1160, 657, 1215);
            bezierVertex(616, 1270, 562, 1345, 536, 1383);
            bezierVertex(485, 1455, 487, 1453, 477, 1443);
            endShape(CLOSE);
            beginShape();
            vertex(2320, 748);
            bezierVertex(2352, 672, 2380, 609, 2396, 576);
            bezierVertex(2403, 560, 2407, 544, 2404, 539);
            bezierVertex(2397, 527, 2173, 527, 2165, 539);
            bezierVertex(2162, 544, 2173, 577, 2189, 612);
            bezierVertex(2228, 698, 2247, 740, 2259, 773);
            bezierVertex(2275, 814, 2295, 806, 2320, 748);
            endShape(CLOSE);
            beginShape();
            vertex(6124, 1303);
            bezierVertex(6107, 1247, 6049, 1108, 5993, 992);
            bezierVertex(5959, 919, 5930, 857, 5930, 855);
            bezierVertex(5930, 853, 5910, 810, 5886, 758);
            bezierVertex(5862, 707, 5831, 640, 5817, 610);
            bezierVertex(5804, 580, 5775, 519, 5755, 475);
            bezierVertex(5734, 431, 5709, 377, 5699, 355);
            bezierVertex(5677, 306, 5662, 289, 5628, 271);
            bezierVertex(5593, 253, 5555, 263, 5533, 297);
            bezierVertex(5517, 320, 5499, 426, 5460, 715);
            bezierVertex(5455, 754, 5446, 817, 5440, 855);
            bezierVertex(5420, 986, 5409, 1065, 5397, 1169);
            bezierVertex(5385, 1276, 5369, 1305, 5350, 1256);
            bezierVertex(5345, 1242, 5263, 1121, 5167, 988);
            bezierVertex(5072, 854, 4979, 724, 4961, 698);
            bezierVertex(4944, 671, 4923, 650, 4916, 650);
            bezierVertex(4902, 650, 4864, 690, 4797, 776);
            bezierVertex(4776, 803, 4732, 859, 4699, 900);
            bezierVertex(4666, 941, 4627, 991, 4612, 1010);
            bezierVertex(4597, 1029, 4558, 1079, 4524, 1120);
            bezierVertex(4491, 1161, 4451, 1214, 4435, 1238);
            bezierVertex(4420, 1262, 4403, 1277, 4399, 1273);
            bezierVertex(4394, 1268, 4386, 1229, 4381, 1185);
            bezierVertex(4376, 1141, 4362, 1040, 4351, 960);
            bezierVertex(4340, 880, 4326, 781, 4320, 740);
            bezierVertex(4314, 699, 4305, 636, 4300, 600);
            bezierVertex(4295, 564, 4288, 517, 4285, 495);
            bezierVertex(4258, 275, 4254, 267, 4157, 258);
            bezierVertex(4142, 256, 4130, 251, 4130, 245);
            bezierVertex(4130, 239, 4190, 235, 4290, 235);
            bezierVertex(4388, 235, 4451, 239, 4453, 245);
            bezierVertex(4454, 251, 4440, 256, 4423, 258);
            bezierVertex(4369, 263, 4366, 280, 4390, 466);
            bezierVertex(4412, 637, 4417, 660, 4430, 660);
            bezierVertex(4439, 660, 4468, 627, 4542, 534);
            bezierVertex(4568, 502, 4624, 432, 4666, 380);
            bezierVertex(4708, 328, 4755, 266, 4772, 243);
            bezierVertex(4806, 192, 4820, 189, 4820, 230);
            bezierVertex(4820, 247, 4828, 278, 4838, 299);
            bezierVertex(4858, 340, 5093, 675, 5109, 684);
            bezierVertex(5114, 688, 5121, 686, 5124, 681);
            bezierVertex(5128, 676, 5142, 586, 5157, 481);
            bezierVertex(5186, 272, 5185, 260, 5129, 260);
            bezierVertex(5112, 260, 5100, 255, 5100, 248);
            bezierVertex(5100, 238, 5186, 235, 5495, 235);
            bezierVertex(5804, 235, 5890, 238, 5890, 248);
            bezierVertex(5890, 255, 5878, 260, 5861, 260);
            bezierVertex(5803, 260, 5797, 306, 5843, 400);
            vertex(5865, 445);
            vertex(6030, 445);
            vertex(6195, 445);
            vertex(6222, 390);
            bezierVertex(6265, 304, 6257, 260, 6198, 260);
            bezierVertex(6182, 260, 6170, 255, 6170, 248);
            bezierVertex(6170, 232, 6760, 230, 6760, 245);
            bezierVertex(6760, 251, 6748, 256, 6733, 258);
            bezierVertex(6718, 260, 6690, 268, 6672, 276);
            bezierVertex(6643, 290, 6624, 322, 6491, 593);
            bezierVertex(6205, 1173, 6150, 1287, 6150, 1298);
            bezierVertex(6150, 1318, 6130, 1322, 6124, 1303);
            endShape(CLOSE);
            beginShape();
            vertex(6070, 735);
            bezierVertex(6087, 699, 6100, 667, 6100, 665);
            bezierVertex(6100, 662, 6111, 637, 6125, 608);
            bezierVertex(6139, 580, 6150, 550, 6150, 543);
            bezierVertex(6150, 533, 6122, 530, 6030, 530);
            bezierVertex(5921, 530, 5910, 532, 5910, 548);
            bezierVertex(5910, 558, 5914, 570, 5918, 575);
            bezierVertex(5923, 581, 5934, 603, 5943, 625);
            bezierVertex(5977, 713, 6021, 800, 6030, 800);
            bezierVertex(6036, 800, 6054, 771, 6070, 735);
            endShape(CLOSE);
            beginShape();
            vertex(3435, 1270);
            bezierVertex(3424, 1265, 3402, 1261, 3386, 1261);
            bezierVertex(3310, 1259, 3193, 1201, 3114, 1128);
            bezierVertex(3013, 1033, 2971, 923, 2970, 748);
            bezierVertex(2969, 500, 3074, 343, 3303, 251);
            bezierVertex(3352, 231, 3520, 209, 3569, 215);
            bezierVertex(3788, 245, 3930, 294, 4012, 368);
            vertex(4050, 402);
            vertex(4050, 539);
            bezierVertex(4050, 690, 4054, 700, 4107, 700);
            bezierVertex(4127, 700, 4140, 705, 4140, 713);
            bezierVertex(4140, 728, 3642, 730, 3637, 714);
            bezierVertex(3636, 709, 3652, 704, 3672, 702);
            bezierVertex(3697, 700, 3714, 692, 3720, 680);
            bezierVertex(3736, 651, 3731, 401, 3714, 368);
            bezierVertex(3696, 334, 3654, 304, 3610, 296);
            bezierVertex(3563, 287, 3552, 287, 3503, 298);
            bezierVertex(3407, 319, 3362, 379, 3320, 545);
            bezierVertex(3304, 610, 3307, 872, 3326, 944);
            bezierVertex(3359, 1071, 3412, 1144, 3500, 1183);
            bezierVertex(3564, 1211, 3688, 1210, 3752, 1182);
            bezierVertex(3846, 1141, 3910, 1068, 3928, 983);
            bezierVertex(3933, 958, 3942, 944, 3954, 942);
            bezierVertex(3970, 938, 3972, 943, 3968, 976);
            bezierVertex(3965, 998, 3965, 1058, 3969, 1110);
            bezierVertex(3974, 1177, 3973, 1209, 3965, 1218);
            bezierVertex(3935, 1251, 3491, 1295, 3435, 1270);
            endShape(CLOSE);
            popMatrix();
        };
        
        var rand = ~~random(0,20) <= 1;
        if(rand){
            txt = function() {
            smooth();
            pushMatrix();
            translate(0, 200);
            var n = 0.052;
            scale(n, -n);
            fill(255);
            noStroke();
            beginShape();
            vertex(477, 1443);
            bezierVertex(473, 1440, 470, 1422, 470, 1405);
            bezierVertex(470, 1388, 466, 1349, 461, 1319);
            bezierVertex(456, 1289, 446, 1227, 440, 1180);
            bezierVertex(434, 1133, 425, 1066, 420, 1030);
            bezierVertex(414, 994, 399, 882, 385, 780);
            bezierVertex(321, 308, 323, 316, 296, 291);
            bezierVertex(283, 279, 260, 266, 244, 261);
            bezierVertex(181, 244, 228, 236, 385, 235);
            bezierVertex(516, 234, 550, 236, 550, 247);
            bezierVertex(550, 255, 537, 260, 512, 260);
            bezierVertex(444, 260, 441, 280, 470, 510);
            bezierVertex(474, 546, 483, 620, 489, 674);
            bezierVertex(495, 729, 505, 779, 511, 784);
            bezierVertex(523, 796, 538, 781, 614, 674);
            bezierVertex(672, 593, 773, 454, 845, 355);
            bezierVertex(873, 317, 911, 264, 929, 237);
            bezierVertex(960, 192, 987, 181, 975, 220);
            bezierVertex(963, 259, 1008, 344, 1157, 568);
            bezierVertex(1308, 792, 1326, 817, 1336, 808);
            bezierVertex(1341, 802, 1374, 566, 1389, 424);
            bezierVertex(1393, 380, 1399, 339, 1403, 334);
            bezierVertex(1406, 329, 1402, 311, 1395, 293);
            bezierVertex(1384, 267, 1375, 261, 1346, 258);
            bezierVertex(1326, 256, 1309, 251, 1307, 246);
            bezierVertex(1306, 242, 1495, 237, 1728, 236);
            bezierVertex(2066, 235, 2150, 237, 2150, 247);
            bezierVertex(2150, 254, 2139, 260, 2126, 260);
            bezierVertex(2062, 260, 2053, 300, 2096, 394);
            vertex(2121, 450);
            vertex(2285, 450);
            vertex(2450, 450);
            vertex(2470, 405);
            bezierVertex(2510, 318, 2512, 309, 2495, 284);
            bezierVertex(2487, 272, 2469, 260, 2455, 258);
            bezierVertex(2441, 256, 2430, 251, 2430, 246);
            bezierVertex(2430, 241, 2561, 237, 2725, 236);
            bezierVertex(2955, 235, 3020, 238, 3020, 248);
            bezierVertex(3020, 255, 3006, 260, 2988, 261);
            bezierVertex(2914, 262, 2906, 274, 2743, 600);
            bezierVertex(2555, 980, 2414, 1270, 2406, 1293);
            bezierVertex(2398, 1320, 2370, 1314, 2370, 1285);
            bezierVertex(2370, 1263, 2322, 1145, 2260, 1015);
            bezierVertex(2193, 874, 2130, 738, 2130, 735);
            bezierVertex(2130, 733, 2108, 685, 2081, 628);
            bezierVertex(2054, 571, 2014, 485, 1991, 435);
            bezierVertex(1933, 307, 1926, 297, 1887, 275);
            bezierVertex(1859, 260, 1846, 258, 1824, 265);
            bezierVertex(1769, 285, 1756, 320, 1731, 515);
            bezierVertex(1714, 641, 1701, 736, 1690, 806);
            bezierVertex(1684, 844, 1672, 922, 1665, 980);
            bezierVertex(1657, 1038, 1645, 1128, 1637, 1180);
            bezierVertex(1629, 1232, 1619, 1311, 1615, 1355);
            bezierVertex(1611, 1399, 1606, 1439, 1603, 1443);
            bezierVertex(1598, 1452, 1560, 1422, 1560, 1409);
            bezierVertex(1560, 1405, 1484, 1290, 1391, 1153);
            bezierVertex(1299, 1017, 1190, 854, 1150, 793);
            bezierVertex(1110, 731, 1072, 680, 1064, 680);
            bezierVertex(1057, 680, 1028, 710, 1001, 747);
            bezierVertex(974, 785, 902, 883, 841, 965);
            bezierVertex(780, 1048, 698, 1160, 657, 1215);
            bezierVertex(616, 1270, 562, 1345, 536, 1383);
            bezierVertex(485, 1455, 487, 1453, 477, 1443);
            endShape(CLOSE);
            
            
            beginShape();
            vertex(3435, 1270);
            bezierVertex(3424, 1265, 3402, 1261, 3386, 1261);
            bezierVertex(3310, 1259, 3193, 1201, 3114, 1128);
            bezierVertex(3013, 1033, 2971, 923, 2970, 748);
            bezierVertex(2969, 500, 3074, 343, 3303, 251);
            bezierVertex(3352, 231, 3520, 209, 3569, 215);
            bezierVertex(3788, 245, 3930, 294, 4012, 368);
            vertex(4050, 402);
            vertex(4050, 539);
            bezierVertex(4050, 690, 4054, 700, 4107, 700);
            bezierVertex(4127, 700, 4140, 705, 4140, 713);
            bezierVertex(4140, 728, 3642, 730, 3637, 714);
            bezierVertex(3636, 709, 3652, 704, 3672, 702);
            bezierVertex(3697, 700, 3714, 692, 3720, 680);
            bezierVertex(3736, 651, 3731, 401, 3714, 368);
            bezierVertex(3696, 334, 3654, 304, 3610, 296);
            bezierVertex(3563, 287, 3552, 287, 3503, 298);
            bezierVertex(3407, 319, 3362, 379, 3320, 545);
            bezierVertex(3304, 610, 3307, 872, 3326, 944);
            bezierVertex(3359, 1071, 3412, 1144, 3500, 1183);
            bezierVertex(3564, 1211, 3688, 1210, 3752, 1182);
            bezierVertex(3846, 1141, 3910, 1068, 3928, 983);
            bezierVertex(3933, 958, 3942, 944, 3954, 942);
            bezierVertex(3970, 938, 3972, 943, 3968, 976);
            bezierVertex(3965, 998, 3965, 1058, 3969, 1110);
            bezierVertex(3974, 1177, 3973, 1209, 3965, 1218);
            bezierVertex(3935, 1251, 3491, 1295, 3435, 1270);
            endShape(CLOSE);
            
            pushMatrix();
            translate(1300, 0);
            beginShape();
            vertex(3435, 1270);
            bezierVertex(3424, 1265, 3402, 1261, 3386, 1261);
            bezierVertex(3310, 1259, 3193, 1201, 3114, 1128);
            bezierVertex(3013, 1033, 2971, 923, 2970, 748);
            bezierVertex(2969, 500, 3074, 343, 3303, 251);
            bezierVertex(3352, 231, 3520, 209, 3569, 215);
            bezierVertex(3788, 245, 3930, 294, 4012, 368);
            vertex(4050, 402);
            vertex(4050, 539);
            bezierVertex(4050, 690, 4054, 700, 4107, 700);
            bezierVertex(4127, 700, 4140, 705, 4140, 713);
            bezierVertex(4140, 728, 3642, 730, 3637, 714);
            bezierVertex(3636, 709, 3652, 704, 3672, 702);
            bezierVertex(3697, 700, 3714, 692, 3720, 680);
            bezierVertex(3736, 651, 3731, 401, 3714, 368);
            bezierVertex(3696, 334, 3654, 304, 3610, 296);
            bezierVertex(3563, 287, 3552, 287, 3503, 298);
            bezierVertex(3407, 319, 3362, 379, 3320, 545);
            bezierVertex(3304, 610, 3307, 872, 3326, 944);
            bezierVertex(3359, 1071, 3412, 1144, 3500, 1183);
            bezierVertex(3564, 1211, 3688, 1210, 3752, 1182);
            bezierVertex(3846, 1141, 3910, 1068, 3928, 983);
            bezierVertex(3933, 958, 3942, 944, 3954, 942);
            bezierVertex(3970, 938, 3972, 943, 3968, 976);
            bezierVertex(3965, 998, 3965, 1058, 3969, 1110);
            bezierVertex(3974, 1177, 3973, 1209, 3965, 1218);
            bezierVertex(3935, 1251, 3491, 1295, 3435, 1270);
            endShape(CLOSE);
            popMatrix();
            
            pushMatrix();
            scale(10,9.5);
            beginShape();
            vertex(556, 23);
            vertex(567, 27);
            vertex(567, 131);
            vertex(556, 135);
            vertex(609, 135);
            vertex(599, 131);
            vertex(599, 27);
            vertex(609, 23);
            endShape();
            popMatrix();
            
            pushMatrix();
            scale(10,8.9);
            translate(76, 0);
            beginShape();
            vertex(556, 23);
            vertex(567, 29);
            vertex(567, 140);
            vertex(556, 145);
            vertex(657, 145);
            vertex(657, 124);
            vertex(652, 135);
            vertex(599, 135);
            
            vertex(599, 90);
            vertex(623, 90);
            vertex(629, 97);
            vertex(629, 69);
            vertex(623, 74);
            vertex(599, 74);
            
            
            vertex(599, 32);
            vertex(653, 32);
            vertex(657, 45);
            vertex(657, 23);
            endShape();
            popMatrix();
            
            
            popMatrix();
        };
        }
        
        randomSeed(0);
        function magmaF(f) {
            var seed = 3;
            background(0);
            for (var i = 0; i < 200; i++) {
                for (var j = 0; j < 200; j++) {
                    fill(255, noise(i*0.1, j*0.1, seed)*225, 0);
                    if (noise(i*0.05, j*0.05)*205 < (f || 88)) {
                        fill(noise(i*0.05, j*0.05, seed)*159, 40, 5);
                    }
                    noStroke();
                    rect(i*2, j*2, 2, 2);
                }
            }
            filter(BLUR, 1.2);
        }
        
        var MagmaText = (function() {
            background(0);
            txt();
            return get();
        }());
        var MagmaTxture = (function() {
            magmaF();
            return get();
        }());
        var magma = mask(MagmaText, MagmaTxture);
        
        var BlockShape = (function() {
            background(0);
            txt();
            return get();
        }());
        var BlockTxture = (function() {
            background(79, 53, 2);
            return get();
        }());
        var block = mask(BlockShape, BlockTxture);
        
        var Magma = (function() {
            background(255,0);
            pushMatrix();
            translate(30, 80);
            scale(0.8);
            for (var i = 0; i < 13; i++) {
                image(block, i+125, 0);
            }
            image(magma, 125, 0);
            popMatrix();
            return get();
        }());
        
        return(function(){
            
            background(0,0,0);
            if( x <= 0 &&!Transition.running){
                x = lerp(x,1,0.05);
            }
            if(x >= 0){
                y = lerp(y,2,0.1);  
                time ++;
            }
            
            
            imageMode(CENTER);
            image(Magma,300+x,(x <= 0? 400: (ind === 0?400-(300+y)/5:350)));
            imageMode(CORNER);
            if(x >= 0){
                var txt = 'Programming';
                if(rand){
                    txt = '(Magma lol)'; 
                }
                fill(255,100,0);
                for(var i = 0; i < txt.length; i ++){
                    Text(txt[i],160 + i*25+x,335-ys[i],30); 
                }
                
                if(time % 15 === 0){
                    ind ++;   
                }
                for(var i = 0; i < ind; i ++){
                    ys[i] = lerp(ys[i],0,0.1);   
                }
                if(ind >  txt.length+2){
                    x = lerp(x,601,0.05);   
                }
                if (x >= 400){
                    Transition.running = true;
                    Transition.to = 'LKLogo';
                }
            }
            if(click){
                Transition.running = true;
                Transition.to = 'LKLogo';
            }
            
        });
    
    })();
    
    /* Story Variables*/
    var story = ['Thomas didnt know\nwhy he came.','All he knew was that \nthere was something','about this place\nthat called to him.','And after his quest\nwas complete,','Nothing would be the same.','And so here he was,\nready to fight his demons.','With second thoughts\non his mind','He entered the tomb\nof a man long dead.','To claim his birthright,','Excalibur.'];
    
    var fade = 255;
    var index = 0;
    var storySpeed = -6;
    
    var opacity = 0;
    
    var scenes = {
        load:function(){
            if(curLoad < Object.keys(imgs).length ){
                background(255,0);
                noStroke();
                var img = imgs[Object.keys(imgs)[curLoad]];
                for(var i = 0; i < img.art.length; i ++){
                    for(var j = 0; j < img.art[i].length; j ++){
                        fill(img.pallet[img.art[i][j]]);
                        rect(j*img.pixelSize,i*img.pixelSize,ceil(img.pixelSize),ceil(img.pixelSize));
                    }
                }
                if(img.d){
                    img.d();   
                }
                imgs[Object.keys(imgs)[curLoad]] = get(0,0,img.art[0].length*img.pixelSize,img.art.length*img.pixelSize);
                
                curLoad++;
                if(curLoad === Object.keys(imgs).length ){
                    Transition.running = true;
                    Transition.to = 'play';
                    World.loadFinish();
                    
                     if (!dev || savecode[0] === 0) {
                        Transition.running = true;
                        Transition.to = 'MagmaLogo';
                    }
                }
            }
            
            background(0);
            fill(255);
            Text("Loading... ",width/2,height/2,33);
        
        },
        play:function(){
            if(Player.health <= 0){
                deadImg = get();
                scene = 'dead';
            }
            else{
                txt = {};
                
                background(0);
                Camera.startLink();
                Camera.setScale(1);
                Camera.follow(Player);
                
                for (var i = 0; i < 3; i++) {
                    for (var j = 0; j < 3; j++) {
                        pushMatrix();
                        translate(-width + (width*i), -height + (height*j));
                        World.back();
                        popMatrix();
                    }
                }
                
                World.drawBlocksUnder();
                World.renderDoorsUnder();
                World.drawEnemiesUnder();
                
                opacity = 0;
                swordX = -1000;
            
                
                Player.display();
                Player.move();
                Player.attack();
                
                World.drawBlocksAbove();
                World.renderDoorsAbove();
                World.drawEnemiesAbove();
                World.runCoins();
                World.runKey();
                World.checkEnemiesDead();
                
                
                World.runParticles();
                World.shadows();
                
                if (txt.t !== undefined) {
                    noStroke();
                    fill(255);
                    Text(txt.t, txt.x, txt.y, txt.s);
                }
                Camera.endLink();
                
                Player.healthbar();
                if(dev){
                    fill(255);
                    noStroke();
                    text(~~(mouseX -Camera.x)+',' +~~(mouseY - Camera.y),60,560);
                    text('Level: ' + level,60,580);
                    text('Health: '+~~Player.health,60,540);
                }
                
                World.runMap();
                World.buttons();
                Pause.run();
            } 
        },
        menu:function(){
            background(0);
            Camera.startLink();
            Camera.setScale(1.44);
            Camera.follow(Player);
            translate(2,-8);
            Player.facing = -1;
            
            World.back();
            World.drawBlocksUnder();
            World.drawBlocksAbove();
            
            for(var i = 0; i < enemies.length; i ++){
                if(enemies[i].x > 275){
                    enemies[i].facing = -1;   
                }
            }
            World.drawEnemiesUnder();
            
            
            //Player.display();
            World.drawEnemiesAbove();
            World.renderDoorsUnder();
            World.renderDoorsAbove();
            Player.x = 250;
            Player.y = 300;
            Camera.endLink();
            
            pushMatrix();
            translate(swordX,25);
            
            imageMode(CENTER);
            image(imgs.STO,237,350);
            image(imgs.NE,387,346);
            
            image(imgs.menuSword,300,275);
            image(imgs.SWO,240,180);
            image(imgs.RD,394,172);
            
            image(imgs.inthe,300,275);
            imageMode(CORNER);
            popMatrix();
            
            if(!Transition.running){
                swordX = lerp(swordX,0,0.05);
            }
            
            fill(255);
            Text(txts[curText].substring(0,ind), 300,575,20);
            if(frameCount % 8 === 0){
                if(ind >= txts[curText].length+2){
                    speed = -2;   
                }
                else if (ind <= -2){
                    speed = 1;
                    curText ++;
                    curText = curText % txts.length;
                }
                ind += speed;   
                
            }
            
            
            if(keys[32] && !Transition.running){
                Transition.running = true;
                Transition.to = 'story';
                level = 1;
                Transition.spawnX = 200;
                Transition.spawnY = 200;
            }

            
        },
        shop:function(){
            Camera.startLink();
            translate(36,-12);
            translate(300,300);
            scale(1.44);
            translate(-300,-300);
            World.back();
            
            //Cache player coords
            Transition.spawnX = Player.x;
            Transition.spawnY = Player.y;
            
            Player.x = 140;
            Player.y = 250;
            Player.attacking = false;
            Player.moving = false;
            
            for(var i = 0; i < blocks.length; i ++){
                for(var j = 0; j < blocks[i].length; j ++){
                    blocks[i][j].display();   
                }
            }
            
            pushMatrix();
            translate(320+swordX2,0);
            for(var i = 0; i < swords.length; i ++){
                if(Math.mouseRect(372,245,130,40) && swordInd === -i){
                    swords[i].on = true;   
                }
                swords[i].display();  
                if(swords[i-1] !== undefined){
                    if(swords[i-1].bought){
                        swords[i].locked = false;   
                    }
                }   
            }
            popMatrix();
            
            pushMatrix();
            translate(320+armorX,0);
            for(var i = 0; i < armors.length; i ++){
                if(Math.mouseRect(372,426,130,40) && armorInd === -i){
                    armors[i].on = true;   
                }
                armors[i].display();  
                if(armors[i-1] !== undefined){
                    if(armors[i-1].bought){
                        armors[i].locked = false;   
                    }
                }   
            }
            
            popMatrix();
            image(imgs.shopMask,67,200,imgs.shopMask.width/1.44,imgs.shopMask.height/1.44);
            pushMatrix();
            translate(Player.x,Player.y);
            scale(1.5);
            translate(-Player.x,-Player.y);
            Player.display();
            popMatrix();
            
            Camera.endLink();
            pushMatrix();
            translate(150+swordX,25);
            scale(1.1);
            image(imgs.SHOP,0,-30);
            popMatrix();
            
            if(!Transition.running){
                swordX = lerp(swordX,0,0.05);
            }
            
            pushMatrix();
            translate(540,10);
            image(imgs.circle,0,0,50,50);
            if(dist(565,35,mouseX,mouseY) < 25){
                image(imgs.circleFilled,0,0,50,50);
                if(click){
                    Transition.running = true;
                    Transition.to = 'play';
                }
            }
            noStroke();
            fill(255);
            pushMatrix();
            translate(20,26);
            scale(0.2);
            Text('play',0,0,56);
            popMatrix();
            popMatrix();
            
            Player.x = Transition.spawnX;
            Player.y = Transition.spawnY;
            
            image(imgs.arrowLeft,325,200);
            image(imgs.arrowRight,530,200);
             image(imgs.arrowLeft,325,375);
            image(imgs.arrowRight,530,375);
            
            noStroke();
            if(Math.mouseRect(320,195,34,52)){
                fill(255,30);
                rect(320,195,34,52);
                if(click){
                    swordInd ++; 
                    if(swordInd > 0){
                        swordInd = -swords.length + 1;
                    }
                }
            }
            if(Math.mouseRect(525,195,34,52)){
                fill(255,30);
                rect(525,195,34,52);
                if(click){
                    swordInd --; 
                    swordInd = swordInd % swords.length;
                }
            }
            if(Math.mouseRect(320,370,34,52)){
                fill(255,30);
                rect(320,370,34,52);
                if(click){
                    armorInd ++; 
                    if(armorInd > 0){
                        armorInd = -armors.length + 1;
                    }
                }
            }
            if(Math.mouseRect(525,370,34,52)){
                fill(255,30);
                rect(525,370,34,52);
                if(click){
                    armorInd --; 
                    armorInd = armorInd % armors.length;
                }
            }
            
            swordX2 = lerp(swordX2,swordInd*300,0.1);
            armorX = lerp(armorX,armorInd*300,0.1);
            
            Player.healthbar();
        },
        LKLogo:LKLogo,
        MagmaLogo:MagmaLogo,
        story:function(){
            background(0,0,0);
            
            fill(255);
            Text(story[index],300,300,30);
            
            fill(0,fade);
            rect(0,0,600,600);
            
            if(Transition.to !== 'play'){
                fade += storySpeed;
            }
            
            if(fade < -300){
                storySpeed = -storySpeed;   
            }
            if(click && index < story.length-1){
                index ++;   
            }
            if(fade > 355){
                storySpeed = - storySpeed;
                if(index < story.length-1){
                    index ++;
                }
                else{
                    Transition.running = true;
                    Transition.to = 'play';
                }
            }   
        },
        win:function(){
            Camera.startLink();
            translate(36,-12);
            translate(300,300);
            scale(1.44);
            translate(-300,-300);
            World.back();
            
            if(level !== 0){
                level = 0;
                World.render();
            }
            
            for(var i = 0; i < blocks.length; i ++){
                for(var j = 0; j < blocks[i].length; j ++){
                    blocks[i][j].display();   
                }
            }
            World.renderDoorsUnder();
            World.renderDoorsAbove();
            
            World.drawEnemiesUnder();
            World.drawEnemiesAbove();
            Camera.endLink();
            
            imageMode(CENTER);
            image(imgs.YOUWIN,300+swordX,100);
            image(imgs.flourish,300+swordX,380);
            imageMode(CORNER);
            
            if(!Transition.running){
                swordX = lerp(swordX,0,0.05);
            }
            
            pushMatrix();
            translate(300,300);
            scale(0.4);
            fill(20);
            Text('Against all odds you rose to \nthe challenge to do what many \nbefore you had failed.\nExcalibur is now yours.',0-swordX*2,-50,56);
            Text('You had '+Player.deaths + ' deaths',5-swordX*2,370,70);
            fill(255);
            Text('Against all odds you rose to \nthe challenge to do what many \nbefore you had failed.\nExcalibur is now yours.',-5-swordX*2,-55,56);
            Text('You had '+Player.deaths + ' deaths',0-swordX*2,365,70);
            popMatrix();
            
        },
        dead:function(){
            image(deadImg, 0, 0);
            
            fill(255, 0, 0, opacity);
            rect(0, 0, 600, 600);
            fill(255,opacity+105);
            Text("You Died!",300,100,50);
            Text("You were slain by the monsters in\nthis dungeon. Now, your land will be\ndestroyed, and it is all your fault.\nMonsters will live on and forever\nhaunt your people.\n\n\n\nSpace to restart",300,300,20);
            if(keys[32]){
                level = max(savecode[0],1);
                Player.deaths ++;
                var s = savecode[8];
                var a = 0;
                for(var i = 1; i <= 16; i ++){
                    for(var j = 0; j < levels[i].enemies.length; j ++){
                        var e = levels[i].enemies[j];
                        e[3] = savecode[8][a];
                        a++;
                    }
                    levels[i].visited = savecode[9][i-1];
                }
                World.render();
                Player.x = savecode[10];
                Player.y = savecode[11];
                Player.health = Player.maxHealth;
                
                Transition.running = true;
                Transition.to = 'play';
                keys = [];
            }
            opacity = lerp(opacity,150,0.06);
        },
        render:function(){
            scenes[scene]();
            click = false;
            Transition.run();
        },
    };
    return scenes;
})();

// Draw function
draw = function() {
    try{
        Scene.render();
    }
    catch(e){
        if (!e.infiniteLoopNodeType) {
            println(e.stack.slice(0, e.stack.indexOf("at Processing")));
            noLoop();
        }      
    }
};

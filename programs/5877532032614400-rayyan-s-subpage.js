/******************************************************\
*    I MADE A SUBPAGE!                                 *
*        !SUBSCRIBE TO SUPPOURT HUMAN MADE CONTENT!    *
* I may be active again...                             *                     maybe not
*                                                      *
*             ***!PIXEL ART FONT BY CHESTER BANKS!***  *
*   I didn't mean to do joker theme...                 *
* I did make some tweaks to chester banks font         *
\******************************************************/

function pixelize(m, p, x, y, w, h) {pushMatrix();
    w = w || h; h = h || w;for (var j = 0; j < m.length; j++) {
    for (var i = 0, c; i < m[j].length; i++) {c = p[m[j][i]];
    if (c) { fill(c); noStroke(); rect(x + i*w, y + j*h, w, h); }
}}popMatrix();}

var L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ.,\'!;)?0123456789'.split('');
var Size = 5, scene = "M", y = 0, t = 0,x = 0, _t = 0;

var letterCodes =                    [
    ["---", "-.-", "---", "-.-", "-.-", "..-"], // A   0
    ["---", "-.-", "---", "-.-", "---"], // B   1
    ["---", "-..", "-..", "-..", "-..", "---"], // C   2
    ["---", "-.-", "-.-", "-.-", "--."], // D    3
    ["---", "-..", "---", "-..", "---"], // E   4
    ["---", "-..", "---", "-..", "-.."], // F    5
    ["---", "-..", "-.-", "-.-", "---"], // G    6
    ["-.-", "-.-", "---", "-.-", "-.-"], // H   7
    ["---", ".-.", ".-.", ".-.", "---"], // I    8
    [".--", "..-", "..-", "..-", "---"], // J    9
    ["-.-", "-.-", "--.", "-.-", "-.-"], // K    10
    ["-..", "-..", "-..", "-..", "---"], // L    11
    ["-.-", "---", "-.-", "-.-", "-.-"], // M    12
    ["---", "-.-", "-.-", "-.-", "-.-"], // N    13
    ["...", "---", "-.-", "---", "..."], // O    14
    ["---", "-.-", "---", "-..", "-.."], // P   15
    ["---", "-.-", "-.-", "-.-", "---", "..--"], // Q    16
    ["---", "-.-", "--.", "-.-", "-.-"], // R   17
    ["---", "-..", "---", "..-", "---"], // S    18
    ["---", ".-.", ".-.", ".-.", ".-."], // T   19
    ["-.-", "-.-", "-.-", "-.-", "---"], // U   20
    ["-.-", "-.-", "-.-", "-.-", ".-."], // V   21
    ["-.-", "-.-", "-.-", "---", "-.-"], // W 22
    ["-.-", "-.-", ".-.", "-.-", "-.-"], // X    23
    ["-.-", "-.-", "---", "..-", "---"], // Y    24
    ["---", "..-", ".-.", "-..", "---"], // Z    25
    ["...", "...", "...", "...", "-.."], // .    26
    ["...", "...", "...", ".-.", "--."], // ,    27
    [".-.", ".-.", "-..", "...", "..."], // '    28
    [".-.", ".-.", ".-.", "...", ".-."], // !    29
    [".-.", ".-.", "...", ".-.", "--."], // ;    30
    [".-.", "..-", "..-", "..-", ".-."], // )    31
    ["---", "-.-", "..-", ".-", "...", ".-."], // ?    32
    ["---", "-.-", "-.-", "-.-", "---"], // 0
    ["--.", ".-.", ".-.", ".-.", "---"], // 1
    ["---", "..-", "---", "-..", "---"], // 2
    ["---", "..-", "---", "..-", "---"], // 3
    ["-.-", "-.-", "---", "..-", "..-"], // 4
    ["---", "-..", "---", "..-", "---"], // 5
    ["---", "-..", "---", "-.-", "---"], // 6
    ["---", "..-", "..-", "..-", "..-"], // 7
    ["---", "-.-", "---", "-.-", "---"], // 8
    ["---", "-.-", "---", "..-", "---"]  // 9

];

var letter = function(which, x, y)   {
    var lett = [];
    for(var i in L){
        if(which === L[i]){
            lett = letterCodes[i];
        }
    }
    
    noStroke();
    for(var i in lett){
        for(var j in lett[i]){
            if(lett[i][j] === '-'){
                rect((j*Size) + x, (i*Size) + y, Size, Size);
            }
        }
    }
};

var txt = function(txt, x, y)        {
    for(var i = 0; i < txt.length; i ++){
        letter(txt[i].toUpperCase(), x + (i*(Size*3.5)), y);
    }
};

var Colors =                         {
    "a": color(0,0,0),
    "b": color(113,52,52),
    "c": color(255,255,255),
    "d": color(52,101,113),
    "e": color(140,0,255),
    "f": color(10,90,105)
};

var Logo =                           [
    "                                                                                          aaaaa",
    "                   aaaaaa                                                                aaaaaaa",
    "                 aaaaaaaaaaaaaa                                                         aabccaaaa",
    "               aaaaaaaaaaaaaaaaaaaa                                                     abbbccaaa                           aaaa",
    "              aaaaaabbbbbbbbbaaaaaaaa                                                  aabbbccaaa                          aaaaaa                a                                 aa",
    "             aaaaabbbbbcccbbbbbbaaaaaaa               aaaa           aaaa             aabbbcccaaa                         aabbbaa           aaaaaaaa                         aaaaaaaa",
    "           aaaaabbbbccccccccccbbbbbaaaa              aaaaa        aaaaaaaa            aabbbcccaaa                 aaa     abbbbba          aaaaaaaaaa                       aabbccaaaa",
    "          aaaaabbccccccccccccccbbbbbbaaa             aaaaaa       aaaabbbaaa          aabbbccaaa                aaaaaa    abbbbbaa         aaabbbaaaaa                    aaabbccccaaa",
    "        aaaaaabcccccccccccccccccccbbbbaaa           aaaaaaaa      aaabbbbbaa          aabbbccaaa               aaaaaaa    abbbbbaa         aabbbbbbaaaaa                 aaabbbccccaaa",
    "       aaaaabbccccccccaaaaacccccccccbbbaaa         aaabbbaaaa     aaabbbbcaaa         aabbcccaaa              aaabbbaa    abbbbbba         aabbbbbbbaaaa                aaabbbcccccaaa",
    "      aaaabbbcccccccaaaa aaaaacccccccbbbaaaa       aabbbbbaaa     aaabbcccaaa         aabbcccaaa             aaabbbbba    abbbbbba         aabbbccbbbbbaa               aabbbcccccaaa",
    "      aaabbbccccccaaaa     aaaaaaccccccbbaaaa      aabbbbbaaaa    aaabbbcccaaa        aabbcccaaa             aaabbbbbaa   abbcbbba          aabbcccbbbbbaa             aaabbbccccaaa",
    "     aaabbbccccccaaaa        aaaaaacccccbaaaaa     aabbbbbbaaaa   aaabbbccccaaa       aabbcccaa             aaaabbbbcaa   abccbbbaa         aaacccccbbbbba             aaabbcccaaaa",
    "     aaabbbcccccaaaa           aaaaacccccbaaaa     aabbbbbbaaaa   aaaabcccccaaa      aabbccccaa            aaaabbbcccaa  abbcccbbaa         aaaacccccbbbbaa            aabbbcccaaa",
    "     aaabbbcccaaaaa             aaaacccccbaaaa    aaabbcbbbbaaa    aaaaccccccaaa     aabbccccaa            aaabbbcccca   abbcccccaa          aaaaccccbbbbbaa           aabbbcccaa",
    "     aabbbcccaaaaaaa              aaacccccbaaaa   aaabbccbbbbaaa    aaacccccccaaa    aabbcccaaaa          aaabbbccccaa  abbbcccccaa           aaaaccccbbbbbaa          aabbcccaaa",
    "     aabbccccabbbaaaa              aaccccccaaaa   aaabbccccbbaaa     aaaccccccaaaa   aabbcccaaaaaa        aaabbbcccaa   abbccccccaa            aaaacccbbbbbaaa        aaabbcccaa",
    "     aabccccabbbbbaaa              aaacccccaaaa   aaabbcccccccaa     aaaaccccccaaa   aabbcccaaaaaaaa     aaabbbcccaaa  abbbccccccaa             aaaacccbbbbaaaa       aabbbcccaa",
    "     aacccccabbbbccaaa              aaccccccaaa   aaabbccccccccaa      aaccccccaaaa   abbcccaabbbaaa     aaaccccccaa   abbbcccccccaa             aaaccccbbbbaaaa      aabbbccca",
    "     aaacccaabbbccccaa              aaccccccaa   aaaabbccccccccaa       aacccccccaaa aabbcccabbbbcaa     aaacccccaaa  aabbccccccccaa              aacccccbbbbaaaa     aabbbccaa",
    "      aaaaaaabbccccccaa             aaacccccaa   aaaabbcccccccccaa     aaaccccccccaaaabbccccabbbbccaa  aaaaccccccaa   abbbccccccccaa               aacccccbbbbaaa     aabbcccaa",
    "      aaaaaaaacccccccaa              aacccccaa   aaaabbcccccccccaaa a aaaaaccccccccaaabbccccabbbbcccaaaaaaaccccccaa  aabbcccccccccaa               aacccccbbbbbaaa    aabbcccaa",
    "           aaaacccccccaa             aacccccaa   aaaabbcccacccccaaaaaaaaaaaacccccccaaabbcccaaabbbcccaaaaaaccccccaa   abbbcccacccccaa                aacccccbbbbaaa    aabbcccaa",
    "            aaaaccccccaaa            aacccccaa   aaaabbccdaccccccaaaabbbaaaaaccccccaaabbcccaaaabbccccaaaaaccccccaa  aabbcccdacccccaaa               aaccccccbbbbaaa   aabccccaa",
    "              aaaccccccaa            aabccccaa   aaaabbcddadcccccaaabbbbcaaaaaccccccaabccccaaaabbcccccaaaccccccaa   abbbccdaadcccccaa                aaccccccbbbbaa   aacccccaa",
    "               aaccccccaa           aaabccccaa   aaabbccddaacccccbabbbbccaa aaccccccaacccccaaaabbbcccccaacccccca   aabbcccdaadcccccaa                aacccccccbbbbaa aaacccccaa",
    "                aacccccaa         aaabbcccccaa   aaacccccdaacccccbbbbbccca   aaccccccccccccaaaaabbcccccaccccccaa  aacccccdaaaacccccaaa                aacccccccbbbaaaaaacccccaa",
    "                aacccccaa       aaaabccccccca   aaaccccccaaaacccccbbbcccaa    accccccccccccaaaaaabbccccacccccca   aacccccdaaaacccccaa                 aaccccccccbbbaaaaaccccccaa",
    "                aacccccaa     aaaabccccccccaa    aacccccca aaccccccccccaaa    aaccccccccccaaa  aaabbcccccccccaa  aacccccdaaaaacccccaaa  aa            aacccccccccbbaaaaaccccccaa",
    "                aacccccca    aaabbccccccccca     aaccccca   aaccccccccaaa      aacccccccccaa    aabbbcccccccca   aacccccdaaaaacccccaaaaaaaa           aaacccccccccbbaaaaacccccaa",
    "                aaccccccaa aaaabcccccccccca      aaccccbaa aacccccccccaaa      aaaccccccccaa    aaabbcccccccaa  aaccccccaaaaaabccccaabbbbaa           aaaacccccccccbbaaaacccccaa",
    "                 aacccccaaaaabbcccccccccaa       aaccccbaaabcccccccccaaa        aaccccccccaa     aaacccccccca   acccccccaaaaaabbccccbbbcbbaa           aaaccccccccccbbaaacccccaa",
    "                 aacccccaaabbbccccccccaaaa      aaacccccabbccccccccccaa         aaacccccccaa      aacccccccaa  acccccbbaaaaaaabbccccccccccaa           aaacccccacccccbaaabccccaa",
    "                 aacccccaabbcccccccccaaa    a aaaacccccccccccccccccccaa          aaccccccaaa      aaccccccca   accccbbaaaabbbbbcccccccccccaa           aaaccccccacccccbaabccccaaa",
    "                 aacccccabbccccccccaaa      aaaaaacccccccccdddcccccccca          aaccccccaaa      aaccccccaa  acccccbaaabbbbbccccccccccccaaa            aaccccccacccccbaabbccccaa",
    "                 aacccccaccccccccaaaa      aabbbbcccccccccdddddacccccca          aaccccccaaa      aaccccccaaaaaccccccbbbbbcccccccccccccaaaa             aaacccccaacccccbabbccccaa",
    "                 aacccccacccccccaaaa     aaabbbbccccccccdddddaaaacccccaa         aaacccccaaa     aaccccccaaaaaccccccccccccccccccccccccaaaa              aaacccccaacccccbbabccccaaa",
    "                aaacccccaacccccccaa      aaabbcccccccccddddaaaaaacccccca         aaacccccaaa     aaccccccaaaaaccccccccccccccccccccccccaaa               aaacccccaaaccccbbabccccaaa",
    "                aaacccccaaaccccccaa       aaccccccccccdddaaaaaaaaccccccaa        aaacccccaa     aaccccccaaaaacccccccccccccccaaaaacccccaa                aaacccccaaaaccccbbcccccaaa",
    "                aaccccccaaaaccccccaa      aaaccccccccdddaaaa aaaaaccccccaa       aaccccccaa     aaccccccaaaaacccccccccccccaaaaaaacccccca                aaacccccaaaaccccccccccccaa",
    "                aaccccccaaaaccccccaa      aaaaaacccccdaaaa    aaaaccccccaaa      aaccccccaa    aaacccccaaaaacccccccccccaaaaa   aaccccccaa               aaacccccaaaaacccccccccccaa",
    "                aacccccaaaaaacccccca       aaaaccccccaaaa      aaaaccccccaa      accccccaaa   aaaacccccaaaacccccccaaaaaaaaa     aacccccaa               aaacccccaaaaaaccccccccccaa",
    "               aaacccccaa aaaccccccaa      aaaaccccccaaa        aaaccccccaaa    aaccccccaaa   aaaccccccaaacccccccaaaaa          aaccccccaa              aaacccccaaa aaacccccccccaa",
    "               aaaccccca   aaacccccaa       aaccccccaaa          aaacccccddaa   accccccaaaa   aaaccccccaaaccccccaaaa             accccccaa              aaacccccaa   aacccccccccdaa",
    "               aaaccccca    aacccccaaa      aaccccccaaa           aaccddddddaa aaccccccaaa    aaccccccaaaacccccaaa               aacccccdaa             aaacccccaa   aacccccccccdaa",
    "               aaacccccaa   aadcccccaa      aacccccaaaa           aaadddddddaaaaacccccaaaa   aacccccccaaaccccccaa                aaccccddaa            aaaacccccaa    aaccccccccdaa",
    "              aaaccccccaa   aaddcccccaa    aaddccccaaaa            aaaddddddaaaaccccccaaa    aacccccdaaacccccccaa                 aacccdddaa           aaaacccddaa    aaacccccccddaa",
    "              aaacccccca    aaaddccccaaa   aadddcccaaa              aaaddddaaaaaccccddaaa   aacccccdaaaaccccddaaa                 aacccdddaa           aaaaccddda      aaaccccccddaa",
    "              aaacccccaa     aaadcccccaa   aadddccaaaa                aaaaaaaaaccccddaaa   aaccccccdaaaccccdddaa                   aacccddaaa          aaacccddda      aaaccccccddaa",
    "             aaaccccccaa      aadddcccaa   adddcccaaa                  aaa aaaccccdddaaa   aacccccdaaadccccddaaa                   aacccdddaaa         aaacccddda       aaaddccccdaa",
    "             aaaccccccaa      aaadddcccaa aaddddccaaa                       aacccdddaaa   aacccccdaaaacdddddaaa                    aacccdddaaa         aaacccddaa       aaadddccddaaa",
    "             aaccccccaaa       aadddccccaaaadddddaaa                        accccddaaaa   aaccccddaaaaddddddaaa                     aacccddaaaa        aaacccddaa        aaaddcdddaaa",
    "            aaacccccdaaa       aaadddcccaaaadddddaaa                       aacccdddaaa   aadccccdaaaaaaddddaaa                      aacccdddaaaa       aaacccddaa         aaddddddaaa",
    "            aaddcccdaaaa        aaadddcccaaaadddaaa                       aaacccddaaa    aadcccddaaa  aaaaaaaa                      aaccccdddaaa       aacccdddaa         aaaddddaaa",
    "            aaddddddaaa          aadddcccaaaaaaaaa                       aaacccdddaaa   aaddccddaaa    aaaaaa                        aaccccdddaaa      aaddddddaa          aaaaaaaaa",
    "            aadddddaaaa          aaadddcccaaaaaaa                       aaaccccdddaaa   aaddccddaa      aaaa                         aaacccddddaa      aadddddaaa          aaaaaaaa",
    "            aadddddaaaa           aaddddccccaaaa                        aaacccdddaaa   aadddcddaaa        aa                          aaccccdddaaa     aadddddaaa",
    "            aaadddaaaa            aaadddcccddaaa                       aaaccccddaaa    aaddddddaaa                                    aaacdddddaaa    aaadddddaa",
    "            aaaaaaaaa              aaaddddddddaa                      aaaccccdddaaa    aadddddaaaa                                     aaadddddaa     aaaadddaaa",
    "             aaaaaaa               aaaadddddddaa                      aaadcccddaaa     aadddddaaa                                       aaadddaaa      aaaaaaaa",
    "                 aa                 aaaaddddddaa                     aaaddccddaaaa     aadddddaaa                                         aaaaaa         aaaaaa",
    "                                     aaaaadddaaa                    aaadddddddaaa       aadddaaa",
    "                                     aaaaaaaaaaa                   aaadddddddaaa        aaaaaaa",
    "                                         aaaaa                    aaaaddddddaaaa         aaaa"
];

var bg =                             [
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefef",
    "fefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefefefefefefefefefefefefefefefffefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffef",
    "fefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefef",
    "fffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffeffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffef",
    "fefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffef",
    "fffefefefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffeffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffef",
    "fefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffef",
    "fffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffef",
    "fefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffef",
    "fffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefef",
    "fefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffef",
    "fffefffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefef",
    "fefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffef",
    "fffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefff",
    "fefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffef",
    "fffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefef",
    "fefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffef",
    "fffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefff",
    "fefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffef",
    "fffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefff",
    "fefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffef",
    "fffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefff",
    "fefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffef",
    "fffefffefffefffefffefffefffefffffffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefff",
    "fefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffef",
    "fffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefefefff",
    "fefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffef",
    "fffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefff",
    "fefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffef",
    "fffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefff",
    "fefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffef",
    "fffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefff",
    "fefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffffffef",
    "fffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefff",
    "fefffefffefffefffefffefffefffefffefffefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffef",
    "fffefffffffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefff",
    "fefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffef",
    "fffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefff",
    "fefffefffefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffff",
    "fffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefff",
    "fefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffff",
    "fffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefff",
    "fefffefffefffefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffff",
    "fffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefff",
    "fefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefff",
    "fefffefffefffefffefffefffefffffffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffff",
    "fffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefff",
    "fefffefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefff",
    "fefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefff",
    "fefffefffefffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffffffffffffffffffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefff",
    "fefffefffefffefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffefffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefff",
    "fefffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffffffffffffffffffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefff",
    "fefffffffefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffffffffffffffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefff",
    "fffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffffffffffffffffffffffffffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffff",
    "fefffffffefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffefffffffffffffffffffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffffff",
    "fffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffffffffffffffffffffffffffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffff",
    "fefffffffeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffefffffffffffffffffffffffffffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefefefefefefefefefefefefefefefefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "efefefefefefefefffefefefffefefefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffefffffffefffffffefffffffffffffffffffffffffffffffffffffffffffffffff",
    "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"
];

var button1 =                        [
    "          aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "          aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "        aaeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeaa",
    "        aaeeeeecccceeecceeeecceecccccceeeeeeaa",
    "      aaeeeeeecceecceecceeeecceecceeecceeeeeeeaa",
    "      aaeeeeeeceeeeceecceeeecceecceeeeceeeeeeeaa",
    "    aaeeeeeeeecceeeeeecceeeecceecceeecceeeeeeeeeaa",
    "    aaeeeeeeeeeccceeeecceeeecceecccccceeeeeeeeeeaa",
    "    aaeeeeeeeeeeccceeecceeeecceecceeecceeeeeeeeeaa",
    "    aaeeeeeeeeeeeecceecceeeecceecceeeeceeeeeeeeeaa",
    "    aaaaeeeeeeceeeeceecceeeecceecceeeeceeeeeeeaaaa",
    "    aaaaeeeeeecceecceeecceecceeecceeecceeeeeeeaaaa",
    "  ccaaffaaeeeeecccceeeeecccceeeecccccceeeeeeaaffaacc",
    "  ccaaffaaeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeaaffaacc",
    "ccccaaffffaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaffffaacccc",
    "ccccaaffffaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaffffaacccc",
    "ccccccaaffffffffffffffffffffffffffffffffffffffaacccccc",
    "ccccccaaffffffffffffffffffffffffffffffffffffffaacccccc",
    "ccccccccaaffffffffffffffffffffffffffffffffffaacccccccc",
    "ccccccccaaffffffffffffffffffffffffffffffffffaacccccccc",
    "  ccccccaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaacccccccc",
    "  ccccccaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaacccccccc",
    "    cccccccccccccccccccccccccccccccccccccccccccccc",
    "    cccccccccccccccccccccccccccccccccccccccccccccc",
    "      cccccccccccccccccccccccccccccccccccccccccc",
    "      cccccccccccccccccccccccccccccccccccccccccc",
];

var button2 =                        [
    "          aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "          aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "        aaeeeeeeeeeeeeeeccccceeeeeeeeeeeeeeeaa",
    "        aaeeeeeeeeeeeeeccccccceeeeeeeeeeeeeeaa",
    "      aaeeeeeeeeeeeeeecceeeecceeeeeeeeeeeeeeeeaa",
    "      aaeeeeeeeeeeeeeeceeeeecceeeeeeeeeeeeeeeeaa",
    "    aaeeeeeeeeeeeeeeeeeeeeeecceeeeeeeeeeeeeeeeeeaa",
    "    aaeeeeeeeeeeeeeeeeeeeeccceeeeeeeeeeeeeeeeeeeaa",
    "    aaeeeeeeeeeeeeeeeeeeeecceeeeeeeeeeeeeeeeeeeeaa",
    "    aaeeeeeeeeeeeeeeeeeeecceeeeeeeeeeeeeeeeeeeeeaa",
    "    aaaaeeeeeeeeeeeeeeeeeceeeeeeeeeeeeeeeeeeeeaaaa",
    "    aaaaeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeaaaa",
    "  ccaaffaaeeeeeeeeeeeeeeecceeeeeeeeeeeeeeeeeaaffaacc",
    "  ccaaffaaeeeeeeeeeeeeeeecceeeeeeeeeeeeeeeeeaaffaacc",
    "ccccaaffffaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaffffaacccc",
    "ccccaaffffaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaffffaacccc",
    "ccccccaaffffffffffffffffffffffffffffffffffffffaacccccc",
    "ccccccaaffffffffffffffffffffffffffffffffffffffaacccccc",
    "ccccccccaaffffffffffffffffffffffffffffffffffaacccccccc",
    "ccccccccaaffffffffffffffffffffffffffffffffffaacccccccc",
    "  ccccccaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaacccccccc",
    "  ccccccaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaacccccccc",
    "    cccccccccccccccccccccccccccccccccccccccccccccc",
    "    cccccccccccccccccccccccccccccccccccccccccccccc",
    "      cccccccccccccccccccccccccccccccccccccccccc",
    "      cccccccccccccccccccccccccccccccccccccccccc",
];

var button3 =                        [
    "          aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "          aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "        aaeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeaa",
    "        aaeeeccccceeeccccceeeeeecccceeeeeeeccccceeeccccceeeeeeeceeeeecceeeeeeecceeecccceeeaa",
    "      aaeeeecceeecceeceeecceeeccceeccceeeecceeecceeceeecceeeeeccceeeeccceeeeeccceecceecceeeeaa",
    "      aaeeeecceeecceeceeeeceeecceeeecceeecceeeeeceeceeeeceeeeeccceeeececeeeeececeeceeeeceeeeaa",
    "    aaeeeeeecceeecceeceeeeceecceeeeeeccecceeeeeeeeeceeeeceeeeccecceeececceeecceceeceeeeeeeeeeeaa",
    "    aaeeeeeecceeecceeceeecceecceeeeeecceceeeecccceeceeecceeeeceeeceeeceeceeeceeceeccceeeeeeeeeaa",
    "    aaeeeeeecccccceeeccccceeecceeeeeecceceeeeceeceeccccceeeecceeecceeceeccecceeceeeeccceeeeeeeaa",
    "    aaeeeeeecceeeeeeeceecceeecceeeeeeccecceeeeeeceeceecceeeeccccccceeceeececeeeceeeeeecceeeeeeaa",
    "    aaaaeeeecceeeeeeeceeecceeecceeeecceeecceeeecceeceeecceeecceeecceeceeececeeeceeceeeeceeeeaaaacc",
    "    aaaaeeeecceeeeeeeceeeeceeeccceeccceeeecceecceeeceeeeceeeceeeeeceeceeeccceeeceecceecceeeeaaaacc",
    "  ccaaffaaeecceeeeeeeceeeecceeeecccceeeeeeecccceeeeceeeeccecceeeeecceceeeeceeeeceeecccceeeaaffaacc",
    "  ccaaffaaeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeaaffaacc",
    "ccccaaffffaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaffffaacccc",
    "ccccaaffffaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaffffaacccc",
    "ccccccaaffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffaacccccc",
    "ccccccaaffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffaacccccc",
    "ccccccccaaffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffaacccccccc",
    "ccccccccaaffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffaacccccccc",
    "  ccccccaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaacccccc",
    "  ccccccaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaacccccc",
    "    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    "    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    "      cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    "      cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc"    
];

pixelize(bg,Colors,0,0,2.5);                      /* And yes, they must line up */
var BG = get();

background   ( 0 , 0 , 0 , 0 );
pixelize(Logo,Colors,10,130,2);

var Logo = get();

background(0,0,0,0);
pixelize(button1,Colors, 0, 0, 2);
pixelize(button2,Colors,285,0, 2);
pixelize(button3,Colors,104,60,2);

var button1 = get(0, 0, 108, 60);
var button2 = get(285,0,108, 60);
var button3 = get(104,60,200,60);

function mouseClicked() {
if (scene==="M"){
    if (mouseX >= 23 && mouseX <= 115 && mouseY >= 250 && mouseY <= 295)  {
        scene = "S";
    }
    
    if (mouseX >= 283 && mouseX <= 375 && mouseY >= 250 && mouseY <= 295) {
        scene = "H";
    }
    
    if (mouseX >= 107 && mouseX <= 292 && mouseY >= 310 && mouseY <= 355) {
        scene = "P";
    }
}
    if (mouseX >= 150 && mouseX <= 250 &&mouseY >= 365 && mouseY <= 465)  {
            scene="M";
    }
if (scene==="P"){
    if (mouseX >= 26 && mouseX <= 374 && mouseY >= 115 && mouseY <= 164)  {
        println("\nPUMKON GRAPHIC:\n\nhttps://www.khanacademy.org/computer-programming/i/4532843908022272");
}

    if (mouseX >= 89 && mouseX <= 308 && mouseY >= 219 && mouseY <= 263)  {
          println("\nCUBE TEST:\n\nhttps://www.khanacademy.org/computer-programming/i/4707210872864768");
}

    if (mouseX >= 59 && mouseX <= 327 && mouseY >= 170 && mouseY <= 208)  {
        println("\nVORTEX LOGO:\n\nhttps://www.khanacademy.org/computer-programming/i/4534999646060544");
}

    if (mouseX >= 84 && mouseX <= 317 && mouseY >= 268 && mouseY <= 313)  {
        println("\n3D pumkin:\n\nhttps://www.khanacademy.org/computer-programming/i/4837253860671488") ;
}

}
}

draw = function() {
image(BG,0,0,400,400);
    if (scene==="S")    {
    Size=4.5;
    txt('Why you should supscribe?'.substr(0, frameCount/4-t-20), 5, 20);
    Size=5;
    txt('You should sub to be'.substr(0, frameCount/4-t-45), 25, 85);
    txt('the first to see my'.substr(0, frameCount/4-t-65), 30, 120);
    txt('programs! I make'.substr(0, frameCount/4-t-85), 50, 155);
    txt('Games, Pixel art,'.substr(0, frameCount/4-t-105), 50, 190);
    txt('Animations, and more!'.substr(0, frameCount/4-t-125), 20, 225);
    txt('Below you can even'.substr(0, frameCount/4-t-145), 40, 260);
    txt('Request me to make you'.substr(0, frameCount/4-t-165), 10, 295);
    txt('A logo or collaborate!'.substr(0, frameCount/4-t-185), 10, 330);
    fill(0, 0, 0);
    rect(150,365,100,100);
    fill(255,255,255);
    txt('BACK?',160,370);
}
    if (scene==="H")    {
    Size=6.5;
    txt('How to subscribe?'.substr(0, frameCount/4-t-20), 10, 30);
    Size=5;
    txt('All you have to do is'.substr(0, frameCount/4-t-40), 15, 100);
    txt('go to the thread below'.substr(0, frameCount/4-t-60), 10, 140);
    txt('and type anything that'.substr(0, frameCount/4-t-80), 10, 180);
    txt('is three letters or'.substr(0, frameCount/4-t-100), 35, 220);
    txt('less! Now everytime I'.substr(0, frameCount/4-t-120), 20, 260);
    txt('Upload you will be the'.substr(0, frameCount/4-t-140), 10, 300);
    txt('first to know about it'.substr(0, frameCount/4-t-160), 10, 340);
    fill(0, 0, 0);
    rect(150,365,100,100);
    fill(255,255,255);
    txt('BACK?',160,370);
}
    if (scene==="P")    {
    Size=10;
    txt('PROGRAMS'.substr(0, frameCount/4-t-20), 60, 10);
    Size=7;
    txt('Pumkon Graphic'.substr(0, frameCount/4-t-40), 30, 120);
    txt('Vortex Logo'.substr(0, frameCount/4-t-40), 60, 170);
    txt('Cube test'.substr(0, frameCount/4-t-40), 90, 220);
    txt('3d pumkin'.substr(0, frameCount/4-t-40), 90, 270);
    
    Size=5;
    fill(0, 0, 0);
    rect(150,365,100,100);
    fill(255,255,255);
    txt('BACK?',160,370);
}
    if (scene!=="M")    {
            if(y<=389){y+=10;}else{
                x=500;
                _t=frameCount/4+15;
            }}
    else                {
            x=0;t=frameCount/4;
            if(y>=0){y-=10;}
        }    
        image(Logo,y/2+x,y/2-50,400-y,400-y);
        image(button1,5-y,250);
        image(button2,285+y,250);
        image(button3,99,320+y);
}; 
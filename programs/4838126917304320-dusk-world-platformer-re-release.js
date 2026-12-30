        /*
Re-release
*/


/**
-----------------------------------------------------------------



Subscribe to be notified when another game like this comes out!
https://www.khanacademy.org/computer-programming/subscribe-programs-about/6687837239590912




-----------------------------------------------------------------
*/


/*

* Credit to Cool Dude @cooldude1327
* Credit to Xenon for some textures.







*/


smooth();
textFont(createFont('Century Gothic'));
var scene = "logo";

var z3 = 255;
var points = 0;
var playerWon = false;
pushMatrix();
    background(0, 0, 0, 0);
    // background(0, 0, 0);

noStroke();
           var txt = [
           "                 ddddd              ",
           "            dddrrddmmmdd  rg        ",
           "         dddmmmgrrdddmmddddr        ",
           "        grgdmdd mmrgrdmmmddrg       ",
           "      rgddmmm     dd   r drmdgr     ",
           "      gddm        ddg   rr dddg     ",
           "     gdm         dmgd     r ddd     ",
           "    grgg         rgmd      gggrr    ",
           "   rdmmg         dmmg        dmdr   ",
           "   gmm rgg       dggd         dddd  ",
           "  gdm     gg    rrgmmd         rdd  ",
           "  ddg     r g  gdmmmmd          rr  ",
           " dddm     g  ggdmmdmmmd        grdr ",
           " ddd      gr    dmmmmmd       g drd ",
           " rdd      g    dmmmdmmd       g rdd ",
           "ddd       g     rmgmmmd      g  rdr ",
           "ddd       rr    rggggmd   gggggg gdd",
           "dd       r  g rg  gmmgd  g   g   ddr",
           "rd       g   g   mmmggdgg    g   drd",
           "dr      g       dmmmgdg      g   rgd",
           "ddg     g       dmmgmd       r  mdg ",
           "ddd    g        dggmmd        grgdd ",
           " dd   rg        gmmmmd          rdm ",
           " dddrrg          dmmd          mdrr ",
           "  ddr            dmmg          mmr  ",
           "  drm            dggd          dmr  ",
           "   dd            gdmd          ddd  ",
           "   ddm           dmmg         ddd   ",
           "    dmm           rr         dmd    ",
           "     ddmm        rdd        ddm     ",
           "      dddd        dd      ddmd      ",
           "       ddddddd    ddr dddddd        ",
           "         dddddddmmgddrdddd          ",
           "           ddddddrrrrmmdd           ",
           "                mmmddd              "
           ];
           for(var i = 0; i < txt.length; i ++){
               for(var j = 0; j < txt[i].length; j ++){
                   if(txt[i][j] === "g"){
                       fill(19, 36, 0);
                        rect(j*10, i*10, 10, 10);
                   }
                   if(txt[i][j] === "r"){
                       fill(55, 66, 3);
                        rect(j*10, i*10, 10, 10);
                   }
                   if(txt[i][j] === "l"){
                       fill(92, 92, 92);
                        rect(j*10, i*10, 10, 10);
                   }
                   if(txt[i][j] === "m"){
                       fill(48, 48, 48);
                        rect(j*10, i*10, 10, 10);
                   }
                   if(txt[i][j] === "d"){
                       fill(38, 38, 38);
                        rect(j*10, i*10, 10, 10);
                   }
               }
           }
           var logoImg = get(0, 0, 700, 700);
var logo = function(){

    var timtimer = 100;
        //   draw = function(){
          background(0, 0, 0);
          z3 -= 2;
    image(logoImg, -180, -180);
    fill(0, 0, 0, z3);
    rect(-300, -300, 601, 601);
    fill(255, 0, 0);
    textSize(30);
        //   };
};
popMatrix();
























background(0, 0, 0, 0);
var txt = [
           "000000000000",
           "000000000000",
           "000000000000",
           "000000000000",
           "63000008222r",
           "331111222200",
           "73000009222b",
           "000000000000",
           "000000000000",
           "000000000000",
           "000000000000",
           "000000000000",
           "000000000000"
           ];
           for(var i = 0; i < txt.length; i ++){
               for(var j = 0; j < txt[i].length; j ++){
                   var x = 0, y = 0;
                   if(txt[i][j] === "0"){
                       fill(0, 0, 0, 0);
                       rect(j*5+x, i*5+y, 5, 5);
                   }
                   if(txt[i][j] === "1"){
                       fill(92, 49, 0);
                       rect(j*5+x, i*5+y, 5, 5);
                   }
                   if(txt[i][j] === "2"){
                       fill(56, 28, 0);
                       rect(j*5+x, i*5+y, 5, 5);
                   }if(txt[i][j] === "3"){
                       fill(74, 74, 74);
                       rect(j*5+x, i*5+y, 5, 5);
                   }if(txt[i][j] === "4"){
                       fill(0, 0, 0);
                       rect(j*5+x, i*5+y, 5, 5);
                   }if(txt[i][j] === "5"){
                       fill(122, 62, 2);
                       rect(j*5+x, i*5+y, 5, 5);
                   }if(txt[i][j] === "6"){
                       fill(74, 74, 74);
                       rect(j*5+x+2, i*5+y+2, 3, 3);
                   }if(txt[i][j] === "7"){
                       fill(74, 74, 74);
                       rect(j*5+x+2, i*5+y, 3, 3);
                   }if(txt[i][j] === "8"){
                       fill(56, 28, 0);
                       rect(j*5+x+2, i*5+y+2, 3, 3);
                   }if(txt[i][j] === "9"){
                       fill(56, 28, 0);
                       rect(j*5+x+2, i*5+y, 3, 3);
                   }if(txt[i][j] === "r"){
                       fill(56, 28, 0);
                       rect(j*5+x, i*5+y, 3, 3);
                   }if(txt[i][j] === "b"){
                       fill(56, 28, 0);
                       rect(j*5+x, i*5+y+3, 3, 3);
                   }
               }
           }
           var arrowImg = get(0, 0, 58, 58);


background(0 ,0 ,0 ,0);
noStroke();



 var txt6 = [
           "    rrrn   ",
           "   ryynnd  ",
           "  rynnnnnd ",
           "  rynnnnd ",
           "  rnnnnnd  ",
           "  ryn nd   ",
           "   ry    y ",
           "   ryn  nn ",
           "    ryynn  ",
           "     rrn    "
           ];
           for(var i = 0; i < txt6.length; i ++){
               for(var j = 0; j < txt6.length; j ++){
                   if(txt6[i][j] === "n"){
                       fill(255, 51, 0);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt6[i][j] === "y"){
                       fill(219, 110, 0);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt6[i][j] === "r"){
                       fill(255, 142, 0);
                       rect(j*5, i*5, 5, 5);
                       
                   }if(txt6[i][j] === "d"){
                       fill(227, 0, 0);
                       rect(j*5, i*5, 5, 5);
                   }
               }
           }

var fireCrystalSmallImg = get(0, 0, 50, 50);













var txt7 = [
           "    rrrn   ",
           "   ryynnd  ",
           "  rynnnnnd ",
           "  rynnnnd ",
           "  rnnnnnd  ",
           "  ryn nd   ",
           "   ry    y ",
           "   ryn  nn ",
           "    ryynn  ",
           "     rrn    "
           ];
           for(var i = 0; i < txt7.length; i ++){
               for(var j = 0; j < txt7.length; j ++){
                   if(txt7[i][j] === "n"){
                       fill(199, 199, 2);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt7[i][j] === "y"){
                       fill(219, 217, 96);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt7[i][j] === "r"){
                       fill(247, 247, 62);
                       rect(j*5, i*5, 5, 5);
                       
                   }if(txt7[i][j] === "d"){
                       fill(145, 145, 0);
                       rect(j*5, i*5, 5, 5);
                   }
               }
           }

var windCrystalSmallImg = get(0, 0, 50, 50);




background(0, 0, 0, 0);

var txt7 = [
           "    rrrn   ",
           "   ryynnd  ",
           "  rynnnnnd ",
           "  rynnnnd ",
           "  rnnnnnd  ",
           "  ryn nd   ",
           "   ry    y ",
           "   ryn  nn ",
           "    ryynn  ",
           "     rrn    "
           ];
           for(var i = 0; i < txt7.length; i ++){
               for(var j = 0; j < txt7.length; j ++){
                   if(txt7[i][j] !== " "){
                       fill(0, 0, 0);
                       rect(j*10, i*10, 10, 10);
                   }
               }
           }

var endImg = get(0, 0, 100, 100);





background(0, 0, 0, 0);






 var txt6 = [
           "    rrrn   ",
           "   ryynnd  ",
           "  rynnnnnd ",
           "  rynnnnd ",
           "  rnnnnnd  ",
           "  ryn nd   ",
           "   ry    y ",
           "   ryn  nn ",
           "    ryynn  ",
           "     rrn    "
           ];
           for(var i = 0; i < txt6.length; i ++){
               for(var j = 0; j < txt6.length; j ++){
                   if(txt6[i][j] === "n"){
                       fill(66, 66, 66);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt6[i][j] === "y"){
                       fill(74, 73, 74);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt6[i][j] === "r"){
                       fill(84, 84, 84);
                       rect(j*5, i*5, 5, 5);
                       
                   }if(txt6[i][j] === "d"){
                       fill(51, 51, 51);
                       rect(j*5, i*5, 5, 5);
                   }
               }
           }

var earthCrystalSmallImg = get(0, 0, 50, 50);

















var txt7 = [
           "    rrrn   ",
           "   ryynnd  ",
           "  rynnnnnd ",
           "  rynnnnd ",
           "  rnnnnnd  ",
           "  ryn nd   ",
           "   ry    y ",
           "   ryn  nn ",
           "    ryynn  ",
           "     rrn    "
           ];
           for(var i = 0; i < txt7.length; i ++){
               for(var j = 0; j < txt7.length; j ++){
                   if(txt6[i][j] === "n"){
                       fill(52, 72, 247);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt7[i][j] === "y"){
                       fill(106, 152, 242);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt7[i][j] === "r"){
                       fill(168, 182, 224);
                       rect(j*5, i*5, 5, 5);
                       
                   }if(txt7[i][j] === "d"){
                       fill(41, 23, 105);
                       rect(j*5, i*5, 5, 5);
                   }
               }
           }

var iceCrystalSmallImg = get(0, 0, 50, 50);



background(0, 0, 0, 0);



fill(255, 0, 0, 2);
for(var i = 50; i < 700; i ++){
    ellipse(300, 600, i, i);
}

var sunImg = get(0, 0, 600, 600);


background(0, 0, 0, 0);


 var tex9 = [
        " l      d ",
        "l        d",
        "ll      dd",
        " llggggdd ",
        " gggggggg ",
        "ggbgdggbgg",
        "ggbgglgbgg",
        "ggbdgglbgg",
        " gll  lgd ",
        "  d    l  ",
        ];
        for(var i = 0; i < tex9.length; i ++){
            for(var j = 0; j < tex9[i].length; j ++){
                if(tex9[i][j] === "g"){
                    fill(74, 99, 5);
                    rect(j*5, i*5, 5, 5);
                }
                if(tex9[i][j] === "l"){
                    fill(101, 67, 31);
                    rect(j*5, i*5, 5, 5);
                }
                if(tex9[i][j] === "d"){
                    fill(84, 52, 0);
                    rect(j*5, i*5, 5, 5);
                }if(tex9[i][j] === "b"){
                    fill(26, 16, 2);
                    rect(j*5, i*5, 5, 5);
                }
            }
        }
        var beetlemonImg = get(0, 0, 50, 50);












 var tex2 = [
        " ldgldgdd ",
        "dgdgddgdgd",
        "ddbdlgdbdd",
        "glbldglbld",
        "dgbddgdbgd",
        "dgblglgbdl",
        "dlbgldgbld",
        "dldddlggdd",
        "dlglddlgdl",
        " lglllllg ",
        ];
        for(var i = 0; i < tex2.length; i ++){
            for(var j = 0; j < tex2[i].length; j ++){
                if(tex2[i][j] === "g"){
                    fill(74, 99, 5);
                    rect(j*5, i*5, 5, 5);
                }
                if(tex2[i][j] === "l"){
                    fill(94, 94, 94);
                    rect(j*5, i*5, 5, 5);
                }
                if(tex2[i][j] === "d"){
                    fill(64, 64, 64);
                    rect(j*5, i*5, 5, 5);
                }if(tex2[i][j] === "b"){
                    fill(0, 0, 0);
                    rect(j*5, i*5, 5, 5);
                }
            }
        }
        var monmonImg = get(0, 0, 50, 50);
        
        
        
        
        
        
        
        
        
         var tex11 = [
        " ooydddgg ",
        "odbooggcgg",
        "oobyddgcgd",
        "yobogggcgg",
        "oobggggcgg",
        "oobooggcdd",
        "odoogggggg",
        "ooggggdddg",
        "ogggdggggg",
        " ggdddggg ",
        ];
        for(var i = 0; i < tex11.length; i ++){
            for(var j = 0; j < tex11[i].length; j ++){
                if(tex11[i][j] === "g"){
                    fill(54, 54, 54);
                    rect(j*5, i*5, 5, 5);
                }
                if(tex11[i][j] === "d"){
                    fill(209, 146, 0);
                    rect(j*5, i*5, 5, 5);
                }
                if(tex11[i][j] === "y"){
                    fill(54, 54, 54);
                    rect(j*5, i*5, 5, 5);
                }
                if(tex11[i][j] === "c"){
                    fill(255, 0, 0);
                    rect(j*5, i*5, 5, 5);
                }
                 if(tex11[i][j] === "o"){
                    fill(255, 64, 0);
                    rect(j*5, i*5, 5, 5);
                }
                if(tex11[i][j] === "b"){
                    fill(0, 0, 0);
                    rect(j*5, i*5, 5, 5);
                }
            }
        }
        var firemonImg = get(0, 0, 50, 50);
        
        
        
        
        
        background(0, 0, 0, 0);
        // 
        // 
        // 
        // 
        // 
        // 
        // 
        // 
        // 
        // 
        var text7 = [
           "    rrrn   ",
           "   ryynnd  ",
           "  rynnnnnd ",
           "  rynnynddd",
           "  rnndnrndd",
           "  rynndnnyd",
           "   rynnnny ",
           "   rynnndd ",
           "    ryynd  ",
           "     rrn   "
           ];
           for(var i = 0; i < text7.length; i ++){
               for(var j = 0; j < text7.length; j ++){
                   if(text7[i][j] === "n"){
                       fill(79, 46, 13);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(text7[i][j] === "y"){
                       fill(130, 81, 31);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(text7[i][j] === "r"){
                       fill(222, 135, 47);
                       rect(j*5, i*5, 5, 5);
                       
                   }if(text7[i][j] === "d"){
                       fill(64, 36, 5);
                       rect(j*5, i*5, 5, 5);
                   }
               }
           }
           var mysteryMeatImg = get(0, 0, 50, 50);

        // 
        // 
        // 
        // 
        // 
        // 
        // 
        // 
        // 
        
        
         // 
        // 
        // 
        // 
        // 
        // 
        // 
        // 
        // 
        // 
        var text100 = [
           "    rrrn   ",
           "   ryynnd  ",
           "  rynnnnnd ",
           "  rynnynddd",
           "  rnndnrndd",
           "  rynndnnyd",
           "   rynnnny ",
           "   rynnndd ",
           "    ryynd  ",
           "     rrn   "
           ];
           for(var i = 0; i < text100.length; i ++){
               for(var j = 0; j < text100.length; j ++){
                   if(text100[i][j] === "n"){
                       fill(79, 46, 13);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(text100[i][j] === "y"){
                       fill(57, 77, 2);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(text100[i][j] === "r"){
                       fill(173, 99, 24);
                       rect(j*5, i*5, 5, 5);
                       
                   }if(text100[i][j] === "d"){
                       fill(59, 59, 59);
                       rect(j*5, i*5, 5, 5);
                   }
               }
           }
           var moldyMeatImg = get(0, 0, 50, 50);

        // 
        // 
        // 
        // 
        // 
        // 
        // 
        // 
        // 
        
        
        
        
var tex1 = [
                    "0071000271",
                    "1227700700",
                    "0000711701",
                    "1110727000",
                    "0007070110",
                    "1000710000",
                    "0270771022",
                    "1700070000",
                    "7011070110",
                    "1000227000",
                ];
                var colors = [
                    color(97, 97, 97),
                    color(120, 120, 120),
                    color(107, 107, 107),
                    color(84, 84, 84),
                    color(43, 43, 43),
                    color(179, 179, 179),
                    color(41, 41, 41),
                    color(60, 115, 53),
                ];
                
        for(var i = 0; i < tex1.length; i ++){
            for(var j = 0; j < tex1[i].length; j ++){
                fill(colors[tex1[i][j]]);
                rect(j*5, i*5, 5, 5);
            }
        }
var vineStoneImg = get(0, 0, 50, 50);












var tex9 = [
                    "0001000221",
                    "1220000100",
                    "0000111001",
                    "1110221000",
                    "0001000110",
                    "1000010000",
                    "0220111022",
                    "1000000000",
                    "0011000110",
                    "1000221000",
                ];
                var colors = [
                    color(59, 59, 59),
                    color(20, 20, 20),
                    color(97, 97, 97),
                    color(110, 80, 47),
                    color(43, 43, 43),
                    color(143, 86, 36),
                    color(166, 106, 53),
                ];
                
        for(var i = 0; i < tex9.length; i ++){
            for(var j = 0; j < tex9[i].length; j ++){
                fill(colors[tex9[i][j]]);
                rect(j*5, i*5, 5, 5);
            }
        }
        var cinderBlockImg = get(0, 0, 50, 50);














var tex8 = [
                    "0001000221",
                    "0000000100",
                    "0000111001",
                    "1110221000",
                    "0001000110",
                    "1000010000",
                    "0220111022",
                    "1000000000",
                    "0011000110",
                    "1000221000",
                ];
                var colors = [
                    color(56, 56, 56),
                    color(240, 214, 19),
                    color(255, 94, 0),
                    color(110, 80, 47),
                    color(43, 43, 43),
                    color(143, 86, 36),
                    color(166, 106, 53),
                ];
                
        for(var i = 0; i < tex8.length; i ++){
            for(var j = 0; j < tex8[i].length; j ++){
                fill(colors[tex8[i][j]]);
                rect(j*5, i*5, 5, 5);
            }
        }
        var magmaBlockImg = get(0, 0, 50, 50);

























   var tex3 = [
                    "0001000221",
                    "1220010100",
                    "0000011001",
                    "1110221000",
                    "0002000110",
                    "1001110000",
                    "0220111022",
                    "1000000000",
                    "0011000110",
                    "1000221000",
                ];
                var colors = [
                    color(135, 65, 30),
                    color(112, 87, 49),
                    color(143, 111, 75),
                    color(110, 80, 47),
                    color(43, 43, 43),
                    color(143, 86, 36),
                    color(166, 106, 53),
                ];
                
        for(var i = 0; i < tex3.length; i ++){
            for(var j = 0; j < tex3[i].length; j ++){
                fill(colors[tex3[i][j]]);
                rect(j*5, i*5, 5, 5);
            }
        }
        var dirtImg = get(0, 0, 50, 50);
        var txt = [
           "n n n nrn ",
           "rnnynrynnn",
           "rnnnnnynnn",
           "yrynrynnnn",
           "nrnnnrrnyn",
           "nrynnyyryr",
           "nnnnnyrnrn",
           "nnnnnnnynr",
           "rnrynrrnnr",
           "nnnrnrnnnn",
           ];
           for(var i = 0; i < txt.length; i ++){
               for(var j = 0; j < txt.length; j ++){
                   if(txt[i][j] === "n"){
                       fill(255, 100, 0);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt[i][j] === "r"){
                       fill(255, 0, 0);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt[i][j] === "y"){
                       fill(255, 100, 0, 200);
                       rect(j*5, i*5, 5, 5);
                   }
               }
           }
           var lavaImg = get(0, 0, 50, 50);
           
           
           
           
           
           
           
           
           
           
           
           
           
           var txt10 = [
           "nynynrnrnn",
           "rnnynrynnn",
           "rnnnnnynnn",
           "yrynrynnnn",
           "nrnnnrrnyn",
           "nrynnyyryr",
           "nnnnnyrnrn",
           "nnnnnnnynr",
           "rnrynrrnnr",
           "nnnrnrnnnn",
           ];
           for(var i = 0; i < txt10.length; i ++){
               for(var j = 0; j < txt.length; j ++){
                   if(txt10[i][j] === "n"){
                       fill(110, 156, 240);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt10[i][j] === "r"){
                       fill(130, 185, 245);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt10[i][j] === "y"){
                       fill(139, 193, 240);
                       rect(j*5, i*5, 5, 5);
                   }
               }
           }
           var iceBlockImg = get(0, 0, 50, 50);
           
           
           
           
           
           
           
           
           
           
           
           
           background(0, 0, 0, 0);
           
           var txt = [
           "l  l  l  l",
           " m m  m m ",
           "  lmmmmd  ",
           " mbmmmmbm ",
           "lmbmmmmbmd",
           "lmbmmmmbmd",
           " mmmmmmmm ",
           "  lmmmmd  ",
           " m m  m m ",
           "d  d  d  d",
           ];
           for(var i = 0; i < txt.length; i ++){
               for(var j = 0; j < txt.length; j ++){
                   if(txt[i][j] === "l"){
                       fill(189, 205, 240);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt[i][j] === "m"){
                       fill(110, 119, 240);
                       rect(j*5, i*5, 5, 5);
                   }
                   if(txt[i][j] === "d"){
                       fill(79, 79, 227);
                       rect(j*5, i*5, 5, 5);
                   } if(txt[i][j] === "b"){
                       fill(0, 0, 0);
                       rect(j*5, i*5, 5, 5);
                   }
               }
           }
           var icemonImg = get(0, 0, 50, 50);
           
           
           
           
           
           
           
           
           
           
           
           
           
           
           
           
           
           
    background(23, 23, 23, 0);
           
          var txt5 = [
                    " 10101020 ",
                    " 02000010 ",
                    " 02011100 ",
                    " 11020100 ",
                    " 00120011 ",
                    " 00001002 ",
                    " 12011102 ",
                    " 02000000 ",
                    " 01120011 ",
                    " 00021100 ",
                ];
                colors = [
                    color(107, 77, 32),
                    color(97, 68, 27),
                    color(87, 58, 28),
                    color(110, 80, 47),
                    color(43, 43, 43),
                    color(143, 86, 36),
                    color(166, 106, 53),
                ];
            
           for(var i = 0; i < txt5.length; i ++){
            for(var j = 0; j < txt5[i].length; j ++){
                if(txt5[i][j]!==" "){fill(colors[txt5[i][j]]);
                rect(j*5, i*5, 5, 5);}
            }
        }
           var woodImg1 = get(0, 0, 50, 50);
           
           
           
           
           
                  
           background(0, 0, 0, 0);
           
           
           
          var txt4 = [
                    "0101010200",
                    "2020000102",
                    "2020111000",
                    "0110201001",
                    "1001200111",
                    "0000010022",
                    "0120111020",
                    "1020000001",
                    "2011200110",
                    "0000211002",
                ];
                colors = [
                    color(107, 77, 32, 0),
                    color(8, 107, 22),
                    color(4, 82, 2),
                    color(110, 80, 47),
                    color(43, 43, 43),
                    color(143, 86, 36),
                    color(166, 106, 53),
                ];
            
           for(var i = 0; i < txt4.length; i ++){
            for(var j = 0; j < txt4[i].length; j ++){
                fill(colors[txt4[i][j]]);
                rect(j*5, i*5, 5, 5);
            }
        }
           var leafImg1 = get(0, 0, 50, 50);
           
           
           
           
           background(0, 0, 0, 0);
           
           
           
           var txt4 = [
                    "0000000000",
                    "0000000000",
                    "0000003333",
                    "0000033000",
                    "0000330000",
                    "0333300000",
                    "1211211112",
                    "1322122323",
                    "1231211111",
                    "3332112112",
                    // "1123323111",
                    // "1211233331"
                ];
                colors = [
                    color(0, 0, 0, 0),
                    color(82, 49, 0),
                    color(59, 34, 0),
                    color(43, 43, 43),
                    color(110, 80, 47),
                    color(43, 43, 43),
                    color(143, 86, 36),
                    color(166, 106, 53),
                ];
            
           for(var i = 0; i < txt4.length; i ++){
            for(var j = 0; j < txt4[i].length; j ++){
                fill(colors[txt4[i][j]]);
                if(txt4[i][j] === "0"){
                    fill(0, 0, 0, 0);
                }
                rect(j*5, i*5, 5, 5);
            }
        }
           var mouseTrap1Img = get(0, 0, 50, 50);
           
           
           
           
           
           
            background(0, 0, 0, 0);
           
           
           
           var txt4 = [
                    "0000000000",
                    "0000000000",
                    "0333000000",
                    "0003330000",
                    "0000033000",
                    "0000003300",
                    "0211211312",
                    "1322122323",
                    "1231211111",
                    "3332112112",
                    // "1123323111",
                    // "1211233331"
                ];
                colors = [
                    color(0, 0, 0, 0),
                    color(82, 49, 0),
                    color(59, 34, 0),
                    color(43, 43, 43),
                    color(110, 80, 47),
                    color(43, 43, 43),
                    color(143, 86, 36),
                    color(166, 106, 53),
                ];
            
           for(var i = 0; i < txt4.length; i ++){
            for(var j = 0; j < txt4[i].length; j ++){
                fill(colors[txt4[i][j]]);
                if(txt4[i][j] === "0"){
                    fill(0, 0, 0, 0);
                }
                rect(j*5, i*5, 5, 5);
            }
        }
           var mouseTrap2Img = get(0, 0, 50, 50);
           
           
           
           
           
           
           
           
           
            var tex8 = [
                    "7777777777",
                    "7770770177",
                    "0700111071",
                    "1110221000",
                    "0001000110",
                    "1000010000",
                    "0220111022",
                    "1000000000",
                    "0011000110",
                    "1000221000",
                ];
                var colors = [
                    color(135, 65, 30),
                    color(112, 87, 49),
                    color(143, 111, 75),
                    color(110, 80, 47),
                    color(43, 43, 43),
                    color(143, 86, 36),
                    color(166, 106, 53),
                    color(198, 197, 240),
                ];
                
        for(var i = 0; i < tex8.length; i ++){
            for(var j = 0; j < tex8[i].length; j ++){
                fill(colors[tex8[i][j]]);
                rect(j*5, i*5, 5, 5);
            }
        }
        var dirtWithSnowImg = get(0, 0, 50, 50);
           
           
           
           
           
           
           
           
           
           
           
           
           
            var tex9 = [
                    "7777777777",
                    "7770770177",
                    "0700111071",
                    "1110221000",
                    "0001000110",
                    "1000010000",
                    "0220111022",
                    "1000000000",
                    "0011000110",
                    "1000221000",
                ];
                var colors = [
                    color(135, 65, 30),
                    color(112, 87, 49),
                    color(143, 111, 75),
                    color(110, 80, 47),
                    color(43, 43, 43),
                    color(143, 86, 36),
                    color(166, 106, 53),
                    color(166, 147, 53),
                ];
                
        for(var i = 0; i < tex9.length; i ++){
            for(var j = 0; j < tex9[i].length; j ++){
                fill(colors[tex9[i][j]]);
                rect(j*5, i*5, 5, 5);
            }
        }
        var dirtWithDryGrassImg= get(0, 0, 50, 50);
           
           
           
           
           
           
           
           
           
           
           
           var tex4 = [
                    "7777777777",
                    "7770770177",
                    "0700111071",
                    "1110221000",
                    "0001000110",
                    "1000010000",
                    "0220111022",
                    "1000000000",
                    "0011000110",
                    "1000221000",
                ];
                var colors = [
                    color(135, 65, 30),
                    color(112, 87, 49),
                    color(143, 111, 75),
                    color(110, 80, 47),
                    color(43, 43, 43),
                    color(143, 86, 36),
                    color(166, 106, 53),
                    color(0, 156, 2),
                ];
                
        for(var i = 0; i < tex4.length; i ++){
            for(var j = 0; j < tex4[i].length; j ++){
                fill(colors[tex4[i][j]]);
                rect(j*5, i*5, 5, 5);
            }
        }
        var dirtWithGrassImg = get(0, 0, 50, 50);
        
        var tex5  = [
                    "0001000221",
                    "1220000100",
                    "0000111001",
                    "1110221000",
                    "0001000110",
                    "1000010000",
                    "0220111022",
                    "1000000000",
                    "0011000110",
                    "1000221000",
                ];
                var colors = [
                    color(97, 97, 97),
                    color(120, 120, 120),
                    color(107, 107, 107),
                    color(84, 84, 84),
                    color(43, 43, 43),
                    color(179, 179, 179),
                    color(41, 41, 41),
                    color(0, 156, 62),
                ];
                
        for(var i = 0; i < tex5.length; i ++){
            for(var j = 0; j < tex5[i].length; j ++){
                fill(colors[tex5[i][j]]);
                rect(j*5, i*5, 5, 5);
            }
        }
        var stoneImg = get(0, 0, 50, 50);

background(0, 0, 0, 0);

     
        var tex5  = [
                    "7001000227",
                    "1200000000",
                    "0030111300",
                    "1130224340",
                    "0031003440",
                    "1030013440",
                    "0230111342",
                    "1030000340",
                    "0001000440",
                    "7000224447",
                ];
                var colors = [
                    color(166/1.5, 147/1.5, 53),
                    color(166/2, 147/2, 53/2),
                    color(166, 147, 53),
                    color(0, 0, 0),
                    color(255, 0, 0),
                    color(179, 179, 179),
                    color(41, 41, 41),
                    color(166, 147, 53, 0),
                ];
                
        for(var i = 0; i < tex5.length; i ++){
            for(var j = 0; j < tex5[i].length; j ++){
                fill(colors[tex5[i][j]]);
                rect(j*5, i*5, 5, 5);
            }
        }
        var windMonImg = get(0, 0, 50, 50);


background(0, 0, 0, 0);
var pl = [
        " iiiihhhd ",
        "iihhhhhhhd",
        "ihhhhhhhhd",
        "ihbshhsbhd",
        "ihbshhsbhd",
        "jsbshhsbsk",
        "jssssssssk",
        "jssssssssk",
        "jssbbbbssk",
        " jssssssk ",
        ];
        for(var i = 0; i < pl.length; i ++){
            for(var j = 0; j < pl[i].length; j ++){
                if(pl[i][j] === "s"){
                    fill(255, 189, 145);
                    rect(j*5, i*5, 5, 5);
                }if(pl[i][j] === "j"){
                    fill(247, 191, 161);
                    rect(j*5, i*5, 5, 5);
                }if(pl[i][j] === "k"){
                    fill(252, 159, 106);
                    rect(j*5, i*5, 5, 5);
                }
                if(pl[i][j] === "b"){
                    fill(0, 0, 0);
                    rect(j*5, i*5, 5, 5);
                }
                if(pl[i][j] === "h"){
                    fill(87, 87, 87);
                    rect(j*5, i*5, 5, 5);
                }if(pl[i][j] === "i"){
                    fill(107, 105, 107);
                    rect(j*5, i*5, 5, 5);
                }if(pl[i][j] === "d"){
                    fill(64, 64, 64);
                    rect(j*5, i*5, 5, 5);
                }
            }
        }
        var playerImg = get(0, 0, 50, 50);
/**


255, 51, 0
219, 110, 0
255, 162, 0
227, 0, 0



*/
background(0, 0, 0, 0);
var txt = [
           "nnnnnnnnnn",
           "nnnnnnnnnn",
           "nnnnnnnnnn",
           "nnnnnnnnnn",
           "nnnnyynnnn",
           "yrnnnrnnnn",
           "nynnnynnnn",
           "nynynynnnn",
           "nynynynynn",
           "yyyyyyyyyy",
           ];
           for(var i = 0; i < txt.length; i ++){
               for(var j = 0; j < txt.length; j ++){
                   var x = 0, y = 0;
                   if(txt[i][j] === "y"){
                       fill(166, 147, 53);
                       rect(j*5+x, i*5+y, 5, 5);
    
                   }
                   if(txt[i][j] === "r"){
                       fill(166, 147, 53);
                       rect(j*5+x, i*5+y, 5, 5);
    
                   }
               }
           }
           var dryGrassImg = get(0, 0, 50, 50);
           
           
           background(0, 0, 0, 0);
var txt = [
           "0555511110",
           "5512232111",
           "5121131211",
           "5211333121",
           "5333343332",
           "5333343332",
           "5211333121",
           "5121131211",
           "5112232111",
           "0111111110",
           ];
           for(var i = 0; i < txt.length; i ++){
               for(var j = 0; j < txt.length; j ++){
                   var x = 0, y = 0;
                   if(txt[i][j] === "0"){
                       fill(0, 0, 0, 0);
                       rect(j*5+x, i*5+y, 5, 5);
    
                   }
                   if(txt[i][j] === "1"){
                       fill(92, 49, 0);
                       rect(j*5+x, i*5+y, 5, 5);
    
                   }
                   if(txt[i][j] === "2"){
                       fill(56, 28, 0);
                       rect(j*5+x, i*5+y, 5, 5);
    
                   }if(txt[i][j] === "3"){
                       fill(74, 74, 74);
                       rect(j*5+x, i*5+y, 5, 5);
    
                   }if(txt[i][j] === "4"){
                       fill(0, 0, 0);
                       rect(j*5+x, i*5+y, 5, 5);
    
                   }if(txt[i][j] === "5"){
                       fill(122, 62, 2);
                       rect(j*5+x, i*5+y, 5, 5);
    
                   }
               }
           }
           var arrowTrapLeftImg = get(0, 0, 50, 50);

var home = function(){
    textFont(createFont('Century Gothic'));
background(0);
// var colora = color(0, 0, 0, 0);
// var colorb = color(255, 255, 0);
// var colorc = color(255, 100, 0);
// var colord = color(255, 0, 0);
//  noStroke();
//     for(var i = 0; i < 256; i ++){
//         var lerpa = lerpColor(colord, colora, i+1);
//         stroke(lerpa);
//         strokeWeight(1);
//         line(-300, i+45, 600, i+45);
//     } noStroke();
     //dirt background
     for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, -300);}
     for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, -250);}
     for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, -200);}
     for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, -150);}
     for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, -100);}
     for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, -50);}
     for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, 0);}
     for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, 50);}
     for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, 100);}
      for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, 150);}
     for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, 200);}
     for(var i = -300; i < 300; i +=50){
    image(dirtImg, i, 250);}
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(80);
    noStroke();
    text("Dusk World", 0, -100);
    fill(0);
    stroke(0);
    line(-200, -30, 200, -30);
    noStroke();
    image(fireCrystalSmallImg, -300, -290, 100, 100);
    image(iceCrystalSmallImg, 200, -290, 100, 100);
    image(windCrystalSmallImg, 200, 190, 100, 100);
    image(earthCrystalSmallImg, -300, 190, 100, 100);
   
    stroke(0, 0, 0);
    strokeWeight(5);
    fill(0, 107, 0);
    rectMode(CENTER);
    rect(125, 100, 150, 75);
    rect(-125, 100, 150, 75);
    rectMode(CORNER);
    noStroke();
    fill(0, 0, 0);
    textSize(40);
    textAlign(CENTER, CENTER);
    text("HELP", -125, 100);
    text("PLAY", 125, 100);
    mouseClicked = function(){
        if(mouseX < 125+(150/2)+300 && mouseX > 125-(150/2)+300 && mouseY < 100+(75/2)+300 && mouseY > 100-(75/2)+300){
            scene = "game";
        }
        
        if(mouseX < -125+(150/2)+300 && mouseX > -125-(150/2)+300 && mouseY < 100+(75/2)+300 && mouseY > 100-(75/2)+300){
            scene = "help";
        }
    };
};



var help = function(){
    background(0);
    var colora = color(0, 0, 0, 0);
    var colorb = color(255, 255, 0);
    var colorc = color(255, 100, 0);
    var colord = color(255, 0, 0);
     noStroke();
        for(var i = 1; i < 255; i ++){
            var lerpa = lerpColor(colord, colora, i);
            stroke(lerpa);
            strokeWeight(1);
            line(-300, i+45, 600, i+45);
        } noStroke();
        textAlign(CENTER, CENTER);
        textSize(20);
        fill(255, 255, 255);
        text("Use the arrow keys or WASD to\nmove, press E to open your inventory, R to restart,\nclick to throw stones. Collect as many crystals as you can\nwhile fighting off enemies.\nSmall crystals give you health you have lost\nand big ones give you more\nhit power. You cannot win without\ncollecting all the big crystals.\nYou win when you defeat the boss and\ncollect all the crystals in addition to\n the one that is all black with a red\nglow around it.", 0, 0); 
        
        fill(100, 0, 0);
        rectMode(CENTER);
        rect(0, 200, 60, 40);
        fill(255, 255, 255);
        text("PLAY", 0, 200);
        mouseClicked = function(){
        if(mouseX >= 270 && mouseX <= 330 && mouseY >= 480 && mouseY <= 520){
            scene = "game";
        }
                };
        rectMode(CORNER);
};


translate(width/2, height/2);
/**
 * blank level
 * [
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
    ],*/

noStroke();
var XP = 0;
var health = 100;
var hitPower = 1;
var defense = 0;
var reload = 100;
var spawnX = 0;
var spawnY = 0;
var px =spawnX,
py = spawnY,
gravity = 2,
canJump = false,
level = 1,
deaths = 0,
reload = 100,
k = [];
var monmons = [];
var pRedFilm = 0;
var windCrystals = 0;
var earthCrystals = 0;
var fireCrystals = 0;
var iceCrystals = 0;
var mysteryMeat = 0;
var moldyMeat = 0;
var rld = 3;
var monsterSpawn = [
    4000,
    1000,
    4000,
    4000,
    5000
];
var originalSpawn = [
    2500,
    600,
    4000,
    3000,
    5000
];
var fc = false;
/**
 * i - ice crystal (small)
 * f - fire crystal (small)
 * b - dirt w/grass
 * d - dirt w/no grass
 * v - vines
 * s - stone
 * M - fast mon
 * m - mossy stone
 * p - door  
 * g - grass
 * S - dirt w/snow
 * P - dirt w/dry grass
 * D - dry grass
 * w - oak wood
 * o - leaves
 * e - earth crystal (small)
 * W - wind crystal (small)
 * B - beetle mon
 * F - fire crystal (big)
 * I - ice crystal (big)
 * E - earth crystal (big)
 * N - wind crystal (big)
 * c - cinder block
 * a - magma block
 * l - lava
 * C - ice mon
 * x - ice block
 * J - wind mon
 * . - stalagmite
 * R - fire mon
 * ! - boss
 * ? - end crystal
 * % - mouse trap
 * # - arrow trap
*/    
var levels = [[
       "dddbg                                 dd",
       "ddddb                         m       dd",
       "ddddd            mssmsmmmmmmmmmmmm   gdd",
       "dddddg            ssssssssssssmms    bdd",
       "dddddb              mssssmsssmms     ddd",
       "dddddd               sssssssssm    ggbdd",
       "dddddd                msssmsssm   gbdddd",
       "dddddd                 mssmssm    bddddd",
       "ddddddgg                msssm     dddddd",
       "ddddddbbg@               msm      dddddd",
       "ddddddddbggg              m      pdddddd",
       "dddddddddbbbggggggggg   %        sdddddd",
       "ddddddddddddbbbbbbbbbmmmmmmmmmmmmddddddd",
       "ddddddddddddddddddddmmmmdddddddddddddddd",
       "dmmmmmmmmmmmmmmmmmmmmmmmmddddddddddmdddd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd"
    ],[
       "ddd                                   dd",
       "dddg                                  dd",
       "dddbg                                 dd",
       "ddddb                                 dd",
       "ddddd                                gdd",
       "dddddg                               bdd",
       "dddddb                           g   ddd",
       "dddddd                           bgggddd",
       "dddddd                           dbbdddd",
       "dddddd                           ddddddd",
       "ddddddgg                    %      ddddd",
       "ddddddbbg       @          gbg      dddd",
       "ddddddddbggg              gbdbg    ddddd",
       "dddddddddbbbggggggggggggg%bdddbg  dddddd",
       "ddddddddddddbbbbbbbbbbbbbbdddddb gdddddd",
       "ddddddddddddddddddddddddddddddd  bdddddd",
       "dsssssssssssdddddddddddsdddddd   ddddddd",
       "dsssssssssssssssssssssssssss   ssssssssd",
       "dsssssssssssssssssssssssssss  mssssssssd",
       "dsssssssssssssssssssssssss    sssssssssd",
       "dsssssssssssp       e         sssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
    ],[
       "dbd                                   dd",
       "ddd                                   dd",
       "ddd                                   dd",
       "ddd                                   dd",
       "ddd                                   dd",
       "ddd                                   dd",
       "ddd                       g%gggeggggg dd",
       "ddd                 gg%gggbbbbbbbbbbbgdd",
       "dddg                bbbbbbdddddddddddbdd",
       "dddbg            sssdsssssssssssssssssdd",
       "ddddb           ssssssssssssssssssssssss",
       "ddddd      g    sssssssssssssssssssssssd",
       "dddddg@    b      sssssssssssssssssssssd",
       "dddddbg           sssssssssssssssssssssd",
       "ddddddb             sssssssssssssssssssd",
       "dddddd               ssB ssssssBsssssddd",
       "dddddd                ss        sssssssd",
       "ddddddgg               s         ssssssd",
       "ddddddbbg                        sssssss",
       "ddddddddbggg                      psssss",
       "dddddddddbbbggggggggggg        sdsssssdd",
       "ddddddddddddbbbbbbbbbbbddsssssdsdsssdddd",
       "dddddddddddddddddddddddddddssssssssssddd",
       "dsssssssssssdddddddddddsdddddddddddddddd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd"
    ],[
       "ddd                                   dd",
       "ddd                                   dd",
       "ddd                                   dd",
       "dddg                                  dd",
       "dddbg                                 dd",
       "ddddb                                 dd",
       "ddddd                                gdd",
       "dddddg                               bdd",
       "dddddb                               ddd",
       "dddddd                             ggbdd",
       "dddddd                            gbdddd",
       "dddddd               ooo    ooo   bddddd",
       "ddddddgg            ooooo  ooooo  dddddd",
       "ddddddbbg@          ooooo  ooooo  dddddd",
       "ddddddddbggg         owo    owo   dddddd",
       "dddddddddbbbggggggggggwggggggwgg  dddddd",
       "ddddddddddddbbbbbbbbbbdbbbbbbdbb  dddddd",
       "ddddddddddddddddddddmmmmdddddddd  dddddd",
       "dmmmmmmmmmmmmmmmmmmmmmmmmddddddd  dmdddd",
       "dsssssssssssssssssssssssssssssss  sssssd",
       "dsssssssssssssssssssssssssssssss  sssssd",
       "dsssssssssssssssssssssssssss     ssssssd",
       "dssssssssmmmmmmmmmmmmmmmmmm  ssssssssssd",
       "dsssssssm                    ssssssssssd",
       "dssssssmm       m           mssssssssssd",
       "dsssssmp       smm         ssssssssssssd",
       "dsssssssm   M mmm         mssssssssssssd",
       "dsssssssmemmmsmmmmmmmmmmmssssssssssssssd",
       "dsssssssmmmssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd"
    ],[
       "dddg                                  dd",
       "dddbg                                 dd",
       "ddddb                                gdd",
       "ddddd                                bdd",
       "dddddg                               ddd",
       "dddddb                            gg ddd",
       "dddddd                            bbgbdd",
       "dddddd                            dddddd",
       "dddddd    E          ooo    ooo   dddddd",
       "ddddddgg            ooooo  oooog  dddddd",
       "ddddddbbp           ooooo  oooob gdddddd",
       "dddddddddggg    M    owo    owod bdddddd",
       "dddddddddbbbggggggggggwggggggwgdg dddddd",
       "ddddddddddddbbbbbbbbbbdbbbbbbdbdb dddddd",
       "ddddddddddddddddddddmmmmdddddddd  dddddd",
       "dmmmmmmmmmmmmmmmmmmmmmmmmddddddd ddmdddd",
       "dsssssssssssssssssssssssssssssss  sssssd",
       "dssssssssssssssssssssssssssssss   sssssd",
       "dsssssssssssssssssssssssssss    sssssssd",
       "dssssssssssssssssssssssssss  ssssssssssd",
       "dssssssss s        s      s  ssssssssssd",
       "dssssssss       s           sssssssssssd",
       "dssssss@  s    sss         ssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssd"
    ],[
       "ddddg                                          Dddddddd",
       "ddddb                                          Pddddddd",
       "ddddd                                          dddddddd",
       "dddddg                                         dddddddd",
       "dddddb                                         dddddddd",
       "dddddd                                         dddddddd",
       "dddddd   ooo oooooo ooo                        dddddddd",
       "dddddd@ oooooooooooooooo                      Ddddddddd",
       "dddddd  oowooowoowooowoo                      Pdddddddd",
       "ddddddgg owo owoowo owo                       ddddddddd",
       "ddddddbbggwgggwggwgggwgggggggDDDDDDDDDDDDDDDDpddddddddd",
       "ddddddddbbdbbbdbbdbbbdbbbbbbbPPPPPPPPPPPPPPPPdddddddddd",
       "ddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
       "ddddddddddddddddddddddssssddddddddddddddddddddddsssdddd",
       "ddddddddddddddddsssssssssssssssssdddddddddddddssssssssd",
       "dsssssssssssssssssssssssssssssssssssssssssssssssssssssd",
    ],[
       "ddddD                                          Dddddddd",
       "ddddP                                          Pddddddd",
       "ddddd                                          dddddddd",
       "dddddD                                         dddddddd",
       "dddddP                                         dddddddd",
       "dddddd                                         dddddddd",
       "dddddd                                         dddddddd",
       "dddddd@                                      WDdddddddd",
       "dddddd                                        Pdddddddd",
       "ddddddDD         DDDDDDDDDDDDDD  J            ddddddddd",
       "ddddddPPDDDDDDDDDPPPPPPPPPPPPPPDDDDDDDDDDDDDDpddddddddd",
       "ddddddddPPPPPPPPPddddddddddddddPPPPPPPPPPPPPPdddddddddd",
       "ddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
       "ddddddddddddddddddddddssssddddddddddddddddddddddsssdddd",
       "ddddddddddddddddsssssssssssssssssdddddddddddddssssssssd",
       "dsssssssssssssssssssssssssssssssssssssssssssssssssssssd",
       "dsssssssssssssssssssssssssssssssssssssssssssssssssssssd",
       "dsssssssssssssssssssssssssssssssssssssssssssssssssssssd"
    ],[
       "ddddD                                          Dddddddd",
       "ddddP                                          Pddddddd",
       "ddddd                                          dddddddd",
       "dddddD                                         dddddddd",
       "dddddP                                         dddddddd",
       "dddddd                                         dddddddd",
       "dddddd                                         dddddddd",
       "dddddd@                                       Ddddddddd",
       "dddddd                        W               Pdddddddd",
       "ddddddDD                 s    s    s          ddddddddd",
       "ddddddPPDDDDDDDDDDDDDDDDDsDDDDsDDDDsDDDDDDDDDpddddddddd",
       "ddddddddPPPPPPPPPPPPPPPPPsPPPPsPPPPsPPPPPPPPPdddddddddd",
       "dddddddddddddddddddddddddsddddsdddddddddddddddddddddddd",
       "ddddddddddddddddddddddssssddddddddddddddddddddddsssdddd",
       "ddddddddddddddddsssssssssssssssssdddddddddddddssssssssd",
       "dsssssssssssssssssssssssssssssssssssssssssssssssssssssd"
    ],[
       "                                                                      ",
       "                                                                      ",
       "dddd                                                          Dddddddd",
       "dddd                                                          Pddddddd",
       "dddd                                                          dddddddd",
       "dddd                                                          dddddddd",
       "ddddD                                                        Ddddddddd",
       "ddddP                                                        Pdddddddd",
       "ddddd                               J                        ddddddddd",
       "dddddD                                           D           ddddddddd",
       "dddddP                                           P           ddddddddd",
       "dddddd                                      D    W   D       ddddddddd",
       "dddddd                  @                   PDDDDDDDpP       ddddddddd",
       "dddddd            DDDDDD   DDD          D   dPPPPPPPPd       ddddddddd",
       "dddddd            PPPPPPDDDPPP          P   ssssssssss       ddddddddd",
       "ddddddDD         DddddddPPPdddD                 s           dddddddddd",
       "ddddddPPDDDDDDDDDPddddddddddddPDDDDDDDDDDDDDDDDDDDDDDDDDDDDDdddddddddd",
       "ddddddddPPPPPPPPPddddddddddddddPPPPPPPPPPPPPPPPPPPPPPPPPPPPPdddddddddd",
       "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
       "ddddddddddddddddddddddssssddddddddddddddddddddddsssddddddddddddddddddd",
       "ddddddddddddddddsssssssssssssssssdddddddddddddssssssssdddddddddddddddd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssd"
    ],[
       "                                                                      ",
       "                                                                      ",
       "dddd                                                          Dddddddd",
       "dddd                                                          Pddddddd",
       "dddd                                                          dddddddd",
       "dddd                                                          dddddddd",
       "ddddD                                                        Ddddddddd",
       "ddddP                                                        Pdddddddd",
       "ddddd                                                        ddddddddd",
       "dddddD                                                       ddddddddd",
       "dddddP                                                       ddddddddd",
       "dddddd@                                           B          ddddddddd",
       "dddddd                                            B          ddddddddd",
       "dddddd                                                       ddddddddd",
       "dddddd                                                       ddddddddd",
       "ddddddDD                                                    dddddddddd",
       "ddddddPPDDDDDDDDDP            PDDDDDDDDDDDDDDDDDDDDDDDDDDDDDdddddddddd",
       "ddddddddPPPPPPPPPddddddddd    dPPPPPPPPPPPPPPPPPPPPPPPPPPPPPdddddddddd",
       "dddddddddddddddddddddddddddd  dddddddddddddddddddddddddddddddddddddddd",
       "ddddddddddddddddddddddssssddd                pddsssddddddddddddddddddd",
       "ddddddddddddddddsssssssssssssss  dddddddddddddssssssssdddddddddddddddd",
       "dssssssssssssssssssssssssssssss       Wssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssd"
    ],[
       "ddddD                                          Ddddd",
       "ddddP                                          Pdddd",
       "ddddd                                          ddddd",
       "dddddD                                         ddddd",
       "dddddP                                         ddddd",
       "dddddd                                         ddddd",
       "dddddd                  DD  DD                 ddddd",
       "dddddd@             DDDDPP  PPDDD             Dddddd",
       "dddddd           DDDPPPPdd  ddPPPDDD        DDPddddd",
       "ddddddDD        DPPPdddddd  dddddPPPD       PPdddddd",
       "ddddddPPDDDDDDDDPddddddddd   dddddddPDDDDDDDdddddddd",
       "ddddddddPPPPPPPPdddddN dd            PPPPPPPdddddddd",
       "ddddddddddddddddddddd                pdddddddddddddd",
       "ddddddddddddddddddddddssssddddddddddddddddddddssdddd",
       "ddddddddddddddddsssssssssssssssssdddddddddddsssssssd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssd"
    ],[
       "                                                       ",
       "                                                    .  ",
       "dddd                                            .SSSSSS",
       "dddd                                      .  . pSdddddd",
       "dddd                                     xxxxx.xddddddd",
       "dddd                               SSSSSSxxxxxxxxxddddd",
       "dddd                              xddddddxxxxxxxxxxdddd",
       "ddddD                             ddddddddddddddddddddd",
       "ddddP                            .ddddddddddddddddddddd",
       "ddddd                            Sddddddddddddddddddddd",
       "dddddD                           dddddddddddddddddddddd",
       "dddddP                           dddddddddddddddddddddd",
       "dddddd                          Sdddddddddddddddddddddd",
       "dddddd@                         ddddddddddddddddddddddd",
       "dddddd                 DDDDDDDDDddddddddddddddddddddddd",
       "ddddddDDD        DDDDDDPPPPPPPPPddddddddddddddddddddddd",
       "ddddddPPPDDDDDDDDPPPPPPdddddddddddddddddddddddddddddddd",
       "dddddddddPPPPPPPPdddddddddddddddddddddddddddddddddddddd",
       "ddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
       "ddddddddddddddddddddddssssddddddddddddddddddddddsssdddd",
       "ddddddddddddddddsssssssssssssssssdddddddddddddssssssssd",
       "dsssssssssssssssssssssssssssssssssssssssssssssssssssssd",
     ],
    [
        "                                                         C                             ddd",
        "                                                                                       ddd",
        "                                                                                       ddd",
        "                                                                                      Sddd",
        "                                                                          C          ddddd",
        "                                                                                     ddddd",
        "                                                                                    Sddddd",
        "                                                                                    dddddd",
        "                                                                                    dddddd",
        "                                                                                    dddddd",
        "                                                                                   pdddddd",
        "               SSSSSSSSSSSSSSSSSSSSS                   C               i          SSdddddd",
        "              SdddddddddddddddddddddSSSSSxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxdddddddd",
        "          @  Sdddddddddddddddddddddddddddddxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxddddddddddd",
        "           SSddddddddddddddddddddddddddddddddddxxxxxxxxxxxxxxxxxxxxxxxxxxddddddddddddddddd",
        "SSSSSSSSSSSdddddddddddddddddddddddddddddddddddddddddddsssssssssssddddddddddddddddddddddddd",
        "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
        "dddddddddddddddddddddddddddddddddsssssssssdddddddddddddddddddddddddssssssssssssssssddddddd",
        "ddddddddddddddddddddsssssssssssssssssssssssdddddddddddddddddddddddsssssssssssssssddddddddd",
        "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
        "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
    ],[
        "                                                          C          ",
        "                                                         ssssssssssss",
        "                                                        sssssssssssss",
        "                                                      sssssssssssssss",
        "                                                       ssssssssssssss",
        "                                                      sssssssssssssss",
        "SSS                                                      ssssssssssss",
        "ddd                                                     sssssssssssss",
        "dddS                                                   ssssssssssssss",
        "dddd                                                  sssssssssssssss",
        "dddd                                                  sssssssssssssss",
        "ddddS                                                         sssssss",
        "ddddd     @  SSSSSSSSSSSSSSSSSSSSSSSxxxxxxxxxxx               pssssss",
        "ddddd      SSdddddddddddddddddxxxxxxxxxxxxx           SSSSSSSssssssss",
        "dddddSSSSSSddddddddddddddddddddddxxxxxxxx i          Sddddddddddddddd",
        "ddddddddddddddddddddddddddddddddddddddxxxx          Sdddddddddddddddd",
        "dddddddddddddddddddddddddddddddxxxxxxxxxxxxxxxxxxxxSddddddddddddddddd",
        "ddddddddddddddddddddssssssssssxxxxxxxxxxxxxxxxxxxxxdddddddddddddddddd",
        "sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
        "sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
        "sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss"
    ],[
       "dddd                                                           ddddddd",
       "dddd                                                           ddddddd",
       "dddd                                                           ddddddd",
       "dddd                                                           ddddddd",
       "dddd                                                           ddddddd",
       "dddd                             ss                            ddddddd",
       "dddd                            ssss                           ddddddd",
       "dddd                           ssssss                          ddddddd",
       "dddd                          ssssssss                         ddddddd",
       "dddd                         ssssssssss                        ddddddd",
       "dddd                        ssssssssssss                      .ddddddd",
       "dddd                     ..ss   C      ss..                   Sddddddd",
       "dddd                     sss            sss                   dddddddd",
       "dddd                       s     .i.    s                     dddddddd",
       "dddd                             xxx                          dddddddd",
       "ddddS                      ssssssssssssss              .   . pdddddddd",
       "ddddd                      dddddddddddddd            SSSSSSSSSdddddddd",
       "ddddd                    .SddddddddddddddSS        SSdddddddxddddddddd",
       "dddddS                   SddxddddddddddxdddSS      dddddxxxddddddddddd",
       "dddddd                  .dddddddddddddddddddd.    Sddddddddddddddddddd",
       "dddddd                 SSdxxxxxxdddddddddddxdSS SSdddddddddddddddddddd",
       "dddddd@               SddddddddddddddddddddddddSdddddddddddddddddddddd",
       "ddddddSSS.            dddxdddddddddddddddddddddddxdddddxdddddddddddddd",
       "dddddddddSS         SSdddddddddddddddddddddddddddddddddddddddddddddddd",
       "dddddddddddSS   ..  dddxdddddddddddddddxdddddddddddxxxdddddddddddddddd",
       "dddddddddddddSSSSSSSdddddddddddddddddddddddddddddddddddddddddddddddddd",
       "ddddddddddddddddddxxxddddddddddddddddddddddddddddddddddddddddddddddddd",
       "ddddddddddddddddddddddssssdddddddddddddddddddddddddddddddddddddddddddd",
       "ddddddddddddddddssssssssssssssssssddddddddddddssssssssdddddddddddddddd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssd"
    ],//big
    [
       "dddd                                                                 ccccccc",
       "dddd                                                                 aacaccc",
       "dddd                                     ccccccc      cccc           cccccac",
       "dddd                                   cccccaccc      ccccc         acccaccc",
       "dddd                                  cccacccccc      ccccccc       cccccccc",
       "dddd                                 cccccacccccc     cccccccc      ccaccccc",
       "dddd                                ccccccccccc        ccccccccc    cccccccc",
       "dddd                               ccccccacccc         cccccccccc   acccccac",
       "ddddS                             ccccaccccccc         ccccccccccc ccccacccc",
       "ddddd                             cccaaaccccac       ccccccccccccccacccccccc",
       "ddddd                            cccccccccccccc    ccaccccaccccccccccccccccc",
       "dddddS                           ccccccccccccccc   c      cccaaacccccccacccc",
       "dddddd                          Sccaaccccccccccc           ccccccccccccccccc",
       "dddddd                         Sccccccccccccccc            pcccccccccacccccc",
       "dddddd@               SSSSS   Sccccccccccccccccccccccalllllcccaccccccccccccc",
       "ddddddSSS.            dddxdS  sssssssssscccccccccccccccccccccccccccccccccaac",
       "dddddddddSS         Sddddddd   ssssssssscccccccccccccccccccccccccccccccccccc",
       "dddddddddddSS   ..  dddxdddddd            I sssccccccccccccccccccccccccccccc",
       "dddddddddddddSSSSSSSdddddddddddddd           sssssssssdddddddddddddddddddddd",
       "ddddddddddddddddddxxxddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
       "ddddddddddddddddddddddssssdddddddddddddddddddddddddddddddddddddddddddddddddd",
       "ddddddddddddddddssssssssssssssssssddddddddddddssssssssdddddddddddddddddddddd",
       "dssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssd"
    ],[
       "                                            caca      a              ccccccc",
       "                                           cccccc     ca             aacaccc",
       "                                         ccccccc      cccc           cccccac",
       "                                       cccccacca      ccccc         acccaccc",
       "                                      cccacccccc      ccccccc       cccccccc",
       "                                     cccccaccccc      cccacccc      ccaccccc",
       "                                    ccccccccccc    cccccacccccac    cccccccc",
       "                                   ccccccacccccc@  ccccccaaaaaccc   acccccac",
       "                                  ccccacccccccc    ccccccccacccccc ccccacccc",
       "                                accccaaaccccaccc   ccccccccccccccccacccccccc",
       "                                acccccccccccccc    c     caccccccccccccccccc",
       "                                accccccccccccccc          cccaaacccccccacccc",
       "                                accaaccccccccccc           ccccccccccccccccc",
       "    p                          cacccccccccccccc             cccccccccacccccc",
       "    ccc                       acccccccccccccccccllcclllllcc    ccccccccccccc",
       "   cccccccccccccccccccccccccccssssssssssccccccccccccccccccccc  ccccccccccaac",
       "     cccccccccccccccccccccccccccccccccccccccccccccccccccccccc  ccccccccccccc",
       "                              ccccccccccccccccccccccccccccccc  ccccccccccccc",
       "   ccccccccccccccccccccccccc   cccccccccccccccccccccccccccccc  ccccccccccccc",
       "   ccccccccccccccccccccccccccc            f ccccccccccccccccc  ccccccccccccc",
       "   ccccccccccccccccccccccccccccccc           ccc    cccccccc  cccccccccccccc",
       "    cccccccccccccccccccccccccccccccccccccccc                 ccccccccccccccc",
       "     cccccccccccccccccccccccccccccccccccccccc               cccccccccccccccc",
       "      cccccccccccccccccccccccccccccccccccccccccccllcccccclcccccccccccccccccc",
       "a     cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
       "clllllcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
       "ccllcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
       "ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc"
    ],[
       "                                      ccccc",
       "                                      ccccc",
       "                                      ccccc",
       "   a                                  ccccc",
       "   a                                 cccccc",
       "   a                             c   cccccc",
       "   a       cccaccaccccc          cc  cccccc",
       "   c     ccccccccccccc         f c   cccccc",
       "  pc@   cccaacacccRR c        fccc  pcccccc",
       "ccccccaccaaacccccccc       Ffcccccccccccccc",
       " ccccaccccccccccccaaaaccccllllccaaccccccaca",
       "   ccaccclllccaacccccccccccccacccaaaccaaacc",
       "  cccccccaccccccccaaccaaaaccccccccaccccaccc",
       " ccccccccccccccccccccccccaaccccccaaaccaaccc",
    ],[
       "ccc                                                 ccc",
       "ccc                                                 ccc",
       "ccc                                                 ccc",
       "ccc                                        !        ccc",
       "ccc                                                 ccc",
       "ccc                                                 ccc",
       "ccc@                                               pccc",
       "cccc                                             cccccc",
       "cccc                                            ccccccc",
       "ccccc                                           ccccccc",
       "ccccccc                                        cccccccc",
       "cccccccccc                                   cccccccccc",
       "cccccccccccc                                ccccccccccc",
       "ccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
       "ccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
       "ccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
       "ccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
       "ccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
       "ccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    ], [
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                                      ",
       "                ?                     ",
       "cccccccccccccccccccccccccccccccccccccc",
    ],
    ];
   
var ll = level-1;
var playerDead = function(){
   px = spawnX;
   py = spawnY;
   gravity = 2;
   
            playSound(getSound("rpg/step-heavy"));
   };
 
var dirtWithGrass = function(x, y){
    //graphics
    image(dirtWithGrassImg, x, y);
    fill(0, 0, 0, dist(px+25, py+25, x+25, y+25)/1.7);
    rect(x, y, 50, 50);
    //collisions
    //top
if(py+50>y&&py<y+20&&px+50>x+6&&px<x+44){
    canJump = true;
    py = y-50;
    gravity = 2;
}//left
if(px+55>x&&px<x+20&&py+50>y+10&&py<y+40){
    px = x-50;


}//right
if(px<x+55&&px>x+20&&py+50>y+10&&py<y+40){
    
    px = x + 50;
    
}
//bottom
if(py<y+50&&py>y+20&&px+50>x+6&&px<x+44){
    py -= 5;
    py = y + 50;
    gravity = 2;
}

};




var iceBlock = function(x, y){
    //graphics
    image(iceBlockImg, x, y);
    fill(0, 0, 0, dist(px+25, py+25, x+25, y+25)/1.7);
    rect(x, y, 50, 50);
    //collisions
    //top
if(py+50>y&&py<y+20&&px+50>x+6&&px<x+44){
    canJump = true;
    py = y-50;
    gravity = 2;
}//left
if(px+55>x&&px<x+20&&py+50>y+10&&py<y+40){
    px = x-50;


}//right
if(px<x+55&&px>x+20&&py+50>y+10&&py<y+40){
    
    px = x + 50;
    
}
//bottom
if(py<y+50&&py>y+20&&px+50>x+6&&px<x+44){
    py -= 5;
    py = y + 50;
    gravity = 2;
}

};


var mousetraps = [];
var mousetrap = function(x, y){
this.x = x;
this.y = y;
this.sprung = false;
};

mousetrap.prototype.run = function(){
if(this.sprung){image(mouseTrap2Img, this.x, this.y);}
else {image(mouseTrap1Img, this.x, this.y);}


//collide
if(dist(px, py, this.x, this.y) <= 50){
    if(this.sprung === false){
        this.sprung = true;
        health -= 50;
    gravity = -5;
    }
}
};




var oakWood = function(x, y){
image(woodImg1, x, y);
};




var dirtWithSnow = function(x, y){
    //graphics
    image(dirtWithSnowImg, x, y);
    fill(0, 0, 0, dist(px+25, py+25, x+25, y+25)/1.7);
    rect(x, y, 50, 50);
    //collisions
    //top
if(py+50>y&&py<y+20&&px+50>x+6&&px<x+44){
    canJump = true;
    py = y-50;
    gravity = 2;
}//left
if(px+55>x&&px<x+20&&py+50>y+10&&py<y+40){
    
    px = x - 50;


}//right
if(px<x+55&&px>x+20&&py+50>y+10&&py<y+40){
    
   
    px = x + 50;
    
}
//bottom
if(py<y+50&&py>y+20&&px+50>x+6&&px<x+44){
    
    py = y + 50;
    gravity = 2;
}

};



var bighad = {
    fire: false,
    ice: false,
    earth: false,
    wind: false
};









var fireCrystalBig = function(x, y){
if(!bighad.fire){
image(fireCrystalSmallImg, x, y, 100, 100);
}

var d = dist(px+25, py+25, x+50, y+50);

if(d<=75 && bighad.fire === false){
    bighad.fire = true;
    playSound(getSound("rpg/metal-clink"));
    hitPower = 5;
    XP += 30;
}
};










var iceCrystalBig = function(x, y){
if(!bighad.ice){
image(iceCrystalSmallImg, x, y, 100, 100);
}

var d = dist(px+25, py+25, x+50, y+50);

if(d<=75 && bighad.ice === false){
    bighad.ice = true;
    playSound(getSound("rpg/metal-clink"));
    hitPower++;
    XP += 30;
}
};









var earthCrystalBig = function(x, y){
if(!bighad.earth){
image(earthCrystalSmallImg, x, y, 100, 100);
}

var d = dist(px+25, py+25, x+50, y+50);

if(d<=75 && bighad.earth === false){
    bighad.earth = true;
    playSound(getSound("rpg/metal-clink"));
    hitPower++;
    XP += 30;
}
};










var windCrystalBig = function(x, y){
if(!bighad.wind){
image(windCrystalSmallImg, x, y, 100, 100);
}

var d = dist(px+25, py+25, x+50, y+50);

if(d<=75 && bighad.wind === false){
    bighad.wind = true;
    playSound(getSound("rpg/metal-clink"));
    rld+=2;
    XP += 30;
}
};


// var arrowTraps = [];
// var arrowTrap = function(x, y){
// this.x = x;
// this.y = y;
// this.sprung = false;
// };
// arrowTrap.prototype.run = function(){
//     image(arrowTrapLeftImg, this.x, this.y);
// var particle = function(x, y, x2, y2){
//     this.pos = new PVector(x, y);
//     this.life = 1000000000;
//     this.velocity = new PVector(0, 0);
//     this.target = new PVector(x2+x, y2+y);
//     this.accel = PVector.sub(this.target, this.pos);
// };

// particle.prototype.show = function(){
//     //colorMode(HSB);
//     // fill(this.life*2, 255, 255);
//     image(arrowImg, this.pos.x, this.pos.y);
// };

// particle.prototype.move = function(){
//     this.accel.normalize();
//     this.accel.mult(0.3);
//     this.velocity.add(this.accel);
//     this.pos.add(this.velocity);
//     this.life -= 2;
// };

// particle.prototype.isDead = function(){
//     if(this.life <= 0){
//         return true;
//     }
//     else{
//         return false;
//     }
// }; 
// var spr = false;
// var particles = [];
// if(spr){
    
//     particles.push(new particle(this.x, this.y, -2, 0));
// }
// draw = function() {
       
//         if(px === this.x){
//             spr = true;
//         }
    
//     background(0, 0, 0);
//     noStroke();
//     for(var i = particles.length-1; i > -1; i --){
//         var part = particles[i];
//         part.show();
//         part.move();
//         if(part.isDead()){
//             particles.splice(i, 1);
//         }
//     }
// };
// };
var particle = function(x, y, x2, y2){
    this.pos = new PVector(x, y);
    this.life = 1000000000;
    this.velocity = new PVector(0, 0);
    this.target = new PVector(x2+x, y2+y);
    this.accel = PVector.sub(this.target, this.pos);
};

particle.prototype.show = function(){
    //colorMode(HSB);
    // fill(this.life*2, 255, 255);
    image(arrowImg, this.pos.x, this.pos.y);
};

particle.prototype.move = function(){
    this.accel.normalize();
    this.accel.mult(0.3);
    this.velocity.add(this.accel);
    this.pos.add(this.velocity);
    this.life -= 2;
    
    
    for(var i in levels[level-1]){
        for(var j in levels[level-1][i]){
            if(levels[level-1][i][j] !== "M" && levels[level-1][i][j] !== "g" && levels[level-1][i][j] !== "f" && levels[level-1][i][j] !== "v" && levels[level-1][i][j] !== " " && levels[level-1][i][j] !== "M" && levels[level-1][i][j] !== "i" && levels[level-1][i][j] !== "D" && levels[level-1][i][j] !== "w" && levels[level-1][i][j] !== "o"&& levels[level-1][i][j] !== "D" && levels[level-1][i][j] !== "e" && levels[level-1][i][j] !== "W" && levels[level-1][i][j] !== "F" && levels[level-1][i][j] !== "I" && levels[level-1][i][j] !== "E" && levels[level-1][i][j] !== "N" && levels[level-1][i][j] !== "." && levels[level-1][i][j] !== "v"&& levels[level-1][i][j] !== "J" && levels[level-1][i][j] !== "@"&& levels[level-1][i][j] !== "?"&& levels[level-1][i][j] !== "#"&& levels[level-1][i][j] !== "%"){
                var x = j*50;
                var y = i*50;
                    if(this.pos.x+50 > x && this.pos.x < x+50 && this.pos.y+50 > y && this.pos.y < y+50){
                        this.life = 0;
                    }
            }
        }
    }
};

particle.prototype.isDead = function(){
    if(this.life <= 0){
        return true;
    }
    else{
        return false;
    }
}; 
var particles = [];
// if(this.sprung){
    
//     particles.push(new particle(this.x, this.y, -2, 0));
    // for(var monny = 0; monny < particles.length; monny ++){
    //     var Wnd = particles[monny];
    //     Wnd.run();
    // }
// }
// draw = function() {
       
    
    // background(0, 0, 0);
    // noStroke();
    // for(var i = particles.length-1; i > -1; i --){
    //     var part = particles[i];
    //     part.show();
    //     part.move();
    //     if(part.isDead()){
    //         particles.splice(i, 1);
    //     }
    // }
// };

//collide

    //     health -= 50;
    // gravity = -5;
    
var arrowTraps = [];
var arrowTrap = function(x, y){
this.x = x;
this.y = y;
this.time = 0;
this.active = false;
};

arrowTrap.prototype.run = function(){
image(arrowTrapLeftImg, this.x, this.y);
if(dist(px, py, this.x, this.y) <= 300){
    this.active = true;
} //   else{
    // this.active = false;
//}
if(this.active && this.time <= 0){
    this.time = 200;
     particles.push(new particle(this.x, this.y, -2, 0));
}
this.time -= 2;
};

arrowTrap.prototype.activate = function(){
this.active = true;
};
arrowTrap.prototype.deactivate = function(){
this.active = false;
};

var pressurePlate = function(){

};


var dirtWithDryGrass = function(x, y){
    //graphics
    image(dirtWithDryGrassImg, x, y);
    fill(0, 0, 0, dist(px+25, py+25, x+25, y+25)/1.7);
    rect(x, y, 50, 50);
    //collisions
    //top
if(py+50>y&&py<y+20&&px+45>x&&px<x+44){
    canJump = true;
    py = y-50;
    gravity = 0;
}//left
if(px+50>x&&px<x+20&&py+50>y+10&&py<y+40){
    
    px = x - 50;


}//right
if(px<x+50&&px>x+20&&py+50>y+10&&py<y+40){
    
   
    px = x + 50;
    
}
//bottom
if(py<y+50&&py>y+20&&px+50>x+6&&px<x+44){
    
    py -= 5;
    py = y + 50;
    gravity = 2;
}

};











var inventory = function(){
    fill(23, 23, 23);
    rect(0-300, 0-300, 600, 600);
    textAlign(CENTER);
    fill(255, 255, 255);
    textSize(30);
    text("INVENTORY", 0, -height/2+40);
    pushMatrix();
    translate(0, 50);
    fill(255, 255, 255);
     textSize(15);
    image(fireCrystalSmallImg, -width/2, -height/2);
    text(fireCrystals, (-width/2)+48, (-height/2)+15);
    
    image(iceCrystalSmallImg, -width/2+50, -height/2);
    text(iceCrystals, (-width/2)+50+48, (-height/2)+15);
    
    image(earthCrystalSmallImg, -width/2+50+50, -height/2);
    text(earthCrystals, (-width/2)+50+50+48, (-height/2)+15);
    
     image(windCrystalSmallImg, -width/2+50+50+50, -height/2);
    text(windCrystals, (-width/2)+50+50+48+50, (-height/2)+15);
    
    image(mysteryMeatImg, 240, -250);
    image(moldyMeatImg, 240, -150);
    textSize(11.5);
    fill(255, 255, 255);
    text("Mystery Meat", 212, -225);
    text("Moldy Meat", 211, -125);
    textSize(15);
    text(mysteryMeat, 290, -240);
    text(moldyMeat, 290, -140);
    //
    fill(255, 0, 0);
    ellipse(-278+10, 209, 50, 50);
    fill(125, 125, 125);
    rect(-302.5, 175, 605, 2);
    rect(175, -300, 2, 450);
    fill(255, 255, 255);
    textSize(20);
    text("Food", 240, -320);
    textSize(35);
    text("Status Bar", -19, 130);
    text("S", -280+10, 220);
    textSize(20);
    text("XP: " + XP, -200, 220);
    text("Reload Speed: " + rld, -70, 220);
    text("Health: " + health, 70, 220);
    text("HitPower: " + hitPower, 190, 220);
    image(playerImg, -25, -45);
    popMatrix();

};
var stone = function(x, y){
    //graphics
    image(stoneImg, x, y);
    fill(0, 0, 0, dist(px+25, py+25, x+25, y+25)/1.7);
    rect(x, y, 50, 50);
    //collisions
if(py+50>y&&py<y+20&&px+50>x+6&&px<x+44){
    canJump = true;
    py = y-50;
    gravity = 2;
}
if(px+50>x&&px<x+20&&py+50>y+10&&py<y+40){
    px -= 5;
    px = x-50;


}
if(px<x+50&&px>x+20&&py+50>y+10&&py<y+40){
    
    px -= 5;
    px = x + 50;
    
}

if(py<y+50&&py>y+20&&px+50>x+6&&px<x+44){
    
    py -= 5;
    py = y + 50;
    gravity = 2;
}

};








var dirt = function(x, y){
    //graphics
    image(dirtImg, x, y);
    fill(0, 0, 0, dist(px+25, py+25, x+25, y+25)/1.7);
    rect(x, y, 50, 50);
    //collisions
    //top
if(py+50>y&&py<y+20&&px+50>x+6&&px<x+44){
    canJump = true;
    py = y-50;
    gravity = 2;
}//left
if(px+50>x&&px<x+20&&py+50>y+10&&py<y+40){
    px -= 5;
    px = x-50;


}//right
if(px<x+50&&px>x+20&&py+50>y+10&&py<y+40){
    
    px -= 5;
    px = x + 50;
    
}
//bottom
if(py<y+50&&py>y+20&&px+50>x+6&&px<x+44){
    
    py -= 5;
    py = y + 50;
    gravity = 2;
}

};










var cinderBlock = function(x, y){
    //graphics
    image(cinderBlockImg, x, y);
    fill(0, 0, 0, dist(px+25, py+25, x+25, y+25)/1.7);
    rect(x, y, 50, 50);
    //collisions
    //top
if(py+50>y&&py<y+20&&px+50>x+6&&px<x+44){
    canJump = true;
    py = y-50;
    gravity = 2;
}//left
if(px+50>x&&px<x+20&&py+50>y+10&&py<y+40){
    px -= 5;
    px = x-50;


}//right
if(px<x+50&&px>x+20&&py+50>y+10&&py<y+40){
    
    px -= 5;
    px = x + 50;
    
}
//bottom
if(py<y+50&&py>y+20&&px+50>x+6&&px<x+44){
    
    py -= 5;
    py = y + 50;
    gravity = 2;
}

};










var magmaBlock = function(x, y){
    //graphics
    image(magmaBlockImg, x, y);
    fill(0, 0, 0, dist(px+25, py+25, x+25, y+25)/1.7);
    rect(x, y, 50, 50);
    //collisions
    //top
if(py+50>y&&py<y+20&&px+50>x+6&&px<x+44){
    canJump = false;
    py = y-50;
    gravity = -5;
    health-=15;
}//left
if(px+50>x&&px<x+20&&py+50>y+10&&py<y+40){
    px -= 5;
    px = x-50;
    health-=3;


}//right
if(px<x+50&&px>x+20&&py+50>y+10&&py<y+40){
    
    px -= 5;
    px = x + 50;
    health-=3;
    
}
//bottom
if(py<y+50&&py>y+20&&px+50>x+6&&px<x+44){
    
    py -= 5;
    py = y + 50;
    gravity = 2;
    health-=3;
}

};























var vineStone = function(x, y){
    //graphics
    image(vineStoneImg, x, y);
    fill(0, 0, 0, dist(px+25, py+25, x+25, y+25)/1.7);
    rect(x, y, 50, 50);
    //collisions
if(py+50>y&&py<y+20&&px+50>x+6&&px<x+44){
    canJump = true;
    py = y-50;
    gravity = 2;
}
if(px+50>x&&px<x+20&&py+50>y+10&&py<y+40){
    px -= 5;
    px = x-50;


}
if(px<x+50&&px>x+20&&py+50>y+10&&py<y+40){
    
    px -= 5;
    px = x + 50;
    
}

if(py<y+50&&py>y+20&&px+50>x+6&&px<x+44){
    
    py -= 5;
    py = y + 50;
    gravity = 2;
}

};

var paused = false;


var monmon = function(x, y){
            this.x = x;
            this.y = y;
            this.canJump = false;
            this.gravity = 0;
            this.life = 6;
            this.redFilm = 0;
        };
        monmon.prototype.show = function(){
            image(monmonImg, this.x, this.y);
            fill(200, 0, 0, this.redFilm);
            rect(this.x, this.y, 50, 50, 5);
        };
        monmon.prototype.move = function(){
            if(this.x < px){
                this.x += 5;
            }
            if(this.x > px){
                this.x -= 5;
            }
            this.y += this.gravity;
            this.gravity += 0.3;
            if(this.y > py && this.canJump === true){
                this.gravity = -8;
                this.canJump = false;
            }
            this.redFilm -= 10;
        };
        monmon.prototype.x = function(){
            return this.x;
        };
        monmon.prototype.y = function(){
            return this.y;
        };
        monmon.prototype.collide = function(){
            for(var i = 0; i < levels[level-1].length; i ++){
                for(var j = 0; j < levels[level-1][i].length; j++){
                        var y = i*50;
                        var x = j*50;
                    if(levels[level-1][i][j] !== " "  && levels[level-1][i][j] !== "f" && levels[level-1][i][j] !== "M" && levels[level-1][i][j] !== "l" && levels[level-1][i][j] !== "g" && levels[level-1][i][j] !== "i" && levels[level-1][i][j] !== "D" && levels[level-1][i][j] !== "e" && levels[level-1][i][j] !== "W" && levels[level-1][i][j] !== "B" && levels[level-1][i][j] !== "F" && levels[level-1][i][j] !== "I" && levels[level-1][i][j] !== "E" && levels[level-1][i][j] !== "N" && levels[level-1][i][j] !== "." && levels[level-1][i][j] !== "v"&& levels[level-1][i][j] !== "J" && levels[level-1][i][j] !== "@"&& levels[level-1][i][j] !== "?"&& levels[level-1][i][j] !== "o"&& levels[level-1][i][j] !== "w"){
                        if(this.y+50>y&&this.y<y+20&&this.x+50>x+6&&this.x<x+44){
    this.y = y-50;
    this.gravity = 0;
    this.canJump = true;
}
if(this.x+50>x&&this.x<x+20&&this.y+50>y+10&&this.y<y+40){
    this.x -= 5;
    this.x = x-50;


}
if(this.x<x+50&&this.x>x+20&&this.y+50>y+10&&this.y<y+40){
    
    this.x -= 5;
    this.x = x + 50;
    
}

if(this.y<y+50&&this.y>y+20&&this.x+50>x+6&&this.x<x+44){
    this.y -= 5;
    this.y = y + 50;
    this.gravity = 1;
}
                    }
                    if(levels[level-1][i][j] === "l"){
                        if(this.x+50 > x&&this.x < x+50 && this.y+50 > y && this.y < y+50){
    this.monDead = true;
}
                    }
                }
            }
        };
        monmon.prototype.kill = function(){
            if(px+50 > this.x && px < this.x+50 && py+50 > this.y && py < this.y+50){
               gravity = -10;
               health -= 20;
               pRedFilm = 100;
               
            playSound(getSound("rpg/hit-thud"));
            }
        };
        monmon.prototype.thisIsDead = function(){
            if(this.life <= 0){
                return true;
            }
            else{
                return false;
            }
        };
        monmon.prototype.hurt = function(damage){
            this.life -= damage;
            this.redFilm = 100;
            if(this.life <= 0){
                var poop = round(random(0, 1));
             if(poop === 0){
                 mysteryMeat+=5;
             }else if(poop === 1){
                 moldyMeat+=5;
             }
                XP += 15;
            }
        };




var windMons = [];

var windmon = function(x, y){
            this.x = x;
            this.y = y;
            this.canJump = false;
            this.gravity = 0;
            this.life = 10;
            this.redFilm = 0;
        };
        windmon.prototype.show = function(){
            image(windMonImg, this.x, this.y);
            fill(200, 0, 0, this.redFilm);
            rect(this.x, this.y, 50, 50, 5);
        };
        windmon.prototype.move = function(){
            if(this.x < px){
                this.x += 3.5;
            }
            if(this.x > px){
                this.x -= 3.5;
            }
            this.y += this.gravity;
            this.gravity += 0.3;
            if(this.y > py && this.canJump === true){
                this.gravity = -8;
                this.canJump = false;
            }
            this.redFilm -= 10;
        };
        windmon.prototype.x = function(){
            return this.x;
        };
        windmon.prototype.y = function(){
            return this.y;
        };
        windmon.prototype.collide = function(){
            for(var i = 0; i < levels[level-1].length; i ++){
                for(var j = 0; j < levels[level-1][i].length; j++){
                        var y = i*50;
                        var x = j*50;
                    if(levels[level-1][i][j] !== " "  && levels[level-1][i][j] !== "f" && levels[level-1][i][j] !== "M" && levels[level-1][i][j] !== "l" && levels[level-1][i][j] !== "g" && levels[level-1][i][j] !== "i" && levels[level-1][i][j] !== "D" && levels[level-1][i][j] !== "e" && levels[level-1][i][j] !== "W" && levels[level-1][i][j] !== "B" && levels[level-1][i][j] !== "F" && levels[level-1][i][j] !== "I" && levels[level-1][i][j] !== "E" && levels[level-1][i][j] !== "N" && levels[level-1][i][j] !== "." && levels[level-1][i][j] !== "v" && levels[level-1][i][j] !== "o" && levels[level-1][i][j] !== "w"&& levels[level-1][i][j] !== "J" && levels[level-1][i][j] !== "@"&& levels[level-1][i][j] !== "?"){
                        if(this.y+50>y&&this.y<y+20&&this.x+50>x+6&&this.x<x+44){
    this.y = y-50;
    this.gravity = 0;
    this.canJump = true;
}
if(this.x+50>x&&this.x<x+20&&this.y+50>y+10&&this.y<y+40){
    this.x -= 5;
    this.x = x-50;


}
if(this.x<x+50&&this.x>x+20&&this.y+50>y+10&&this.y<y+40){
    
    this.x -= 5;
    this.x = x + 50;
    
}

if(this.y<y+50&&this.y>y+20&&this.x+50>x+6&&this.x<x+44){
    this.y -= 5;
    this.y = y + 50;
    this.gravity = 1;
}
                    }
                    if(levels[level-1][i][j] === "l"){
                        if(this.x+50 > x&&this.x < x+50 && this.y+50 > y && this.y < y+50){
    this.monDead = true;
}
                    }
                }
            }
        };
        windmon.prototype.kill = function(){
            if(px+50 > this.x && px < this.x+50 && py+50 > this.y && py < this.y+50){
               gravity = -10;
               health -= 20;
               pRedFilm = 100;
               
            playSound(getSound("rpg/hit-thud"));
            }
        };
        windmon.prototype.thisIsDead = function(){
            if(this.life <= 0){
                return true;
            }
            else{
                return false;
            }
        };
        windmon.prototype.hurt = function(damage){
            this.life -= damage;
            this.redFilm = 100;
            if(this.life <= 0){
                var poop = round(random(0, 1));
             if(poop === 0){
                 mysteryMeat+=7;
             }else if(poop === 1){
                 moldyMeat+=7;
             }
                XP += 30;
            }
        };






var duhmons = [];
var duhmon = function(x, y){
            this.x = x;
            this.y = y;
            this.canJump = false;
            this.gravity = 0;
            this.life = 250;
            this.redFilm = 0;
        
};
        duhmon.prototype.show = function(){
            image(firemonImg, this.x, this.y, 300, 300);
            fill(200, 0, 0, this.redFilm);
            rect(this.x, this.y, 300, 300, 20);
        };
        duhmon.prototype.move = function(){
            if(this.x < px){
                this.x += 2;
            }
            if(this.x > px){
                this.x -= 2;
            }
            this.y += this.gravity;
            this.gravity += 0.3;
            if(this.y+300 > py+50 && this.canJump === true){
                this.gravity = -8;
                this.canJump = false;
            }
            this.redFilm -= 10;
        
        if(this.gravity > 8){this.gravity = 8;}
        };
        duhmon.prototype.x = function(){
            return this.x;
        };
        duhmon.prototype.y = function(){
            return this.y;
        };
       duhmon.prototype.collide = function(){
            for(var i = 0; i < levels[level-1].length; i ++){
                for(var j = 0; j < levels[level-1][i].length; j++){
                        var y = i*50;
                        var x = j*50;
                    if(levels[level-1][i][j] !== " "  && levels[level-1][i][j] !== "f" && levels[level-1][i][j] !== "M" && levels[level-1][i][j] !== "g" && levels[level-1][i][j] !== "i" && levels[level-1][i][j] !== "D" && levels[level-1][i][j] !== "e" && levels[level-1][i][j] !== "W" && levels[level-1][i][j] !== "B" && levels[level-1][i][j] !== "F" && levels[level-1][i][j] !== "I" && levels[level-1][i][j] !== "E" && levels[level-1][i][j] !== "N" && levels[level-1][i][j] !== "." && levels[level-1][i][j] !== "v" && levels[level-1][i][j] !== "w"&& levels[level-1][i][j] !== "J" && levels[level-1][i][j] !== "@"&& levels[level-1][i][j] !== "?"&& levels[level-1][i][j] !== "!"){
                        if(this.y+300>y&&this.y<y+20&&this.x+300>x+3&&this.x<x+47){
    this.y = y - 300;
    this.gravity = 0;
    this.canJump = true;
}
if(this.x+300>x&&this.x<x+20&&this.y+300>y+10&&this.y<y+44){

    this.x = x-300;


}//problem↓
if(this.x<x+50&&this.x>x+20&&this.y+300>y+10&&this.y<y+44){
    
    this.x = x + 50;
    
}
//problem↑
if(this.y<y+50&&this.y>y+20&&this.x+300>x+6&&this.x<x+50){
  
    this.y = y + 50;
    this.gravity = 1;
}
                    }
                }
            }
        };
        duhmon.prototype.kill = function(){
            if(px+50 > this.x && px < this.x+300 && py+50 > this.y && py < this.y+300){
               gravity = -7;
               health -= 20;
               pRedFilm = 100;
               
            playSound(getSound("rpg/hit-thud"));
            }
        };
        duhmon.prototype.thisIsDead = function(){
            if(this.life <= 0){
                return true;
            }
            else{
                return false;
            }
            
        };
        duhmon.prototype.hurt = function(damage){
            if(this.life <= 0){
                moldyMeat += 5000000000000000;
                mysteryMeat += 500000000000000;
                XP +=5000000000000;
            }
            this.life -= damage;
            this.redFilm = 100;
       
       
        };















var beetlemons = [];
var beetlemon = function(x, y){
            this.x = x;
            this.y = y;
            // this.canJump = false;
            this.gravity = 0;
            this.life = 1;
            this.redFilm = 0;
        };
        beetlemon.prototype.show = function(){
            image(beetlemonImg, this.x, this.y);
            fill(200, 0, 0, this.redFilm);
            rect(this.x, this.y, 50, 50, 5);
        };
        beetlemon.prototype.move = function(){
            if(this.x < px){
                this.x += 3;
            }
            if(this.x > px){
                this.x -= 3;
            }
            if(this.y < py){
                this.y += 2;
            }
            if(this.y > py){
                this.y -= 4;
            }
            // this.y += this.gravity;
            // this.gravity += 0.3;
            // if(this.y > py && this.canJump === true){
            //     this.gravity = -8;
            //     this.canJump = false;
            // }
            this.redFilm -= 10;
        };
        beetlemon.prototype.x = function(){
            return this.x;
        };
        beetlemon.prototype.y = function(){
            return this.y;
        };
        beetlemon.prototype.collide = function(){
            for(var i = 0; i < levels[level-1].length; i ++){
                for(var j = 0; j < levels[level-1][i].length; j++){
                        var y = i*50;
                        var x = j*50;
                    if(levels[level-1][i][j] !== " "  && levels[level-1][i][j] !== "f" && levels[level-1][i][j] !== "M" && levels[level-1][i][j] !== "l" && levels[level-1][i][j] !== "g" && levels[level-1][i][j] !== "i" && levels[level-1][i][j] !== "D" && levels[level-1][i][j] !== "e" && levels[level-1][i][j] !== "W" && levels[level-1][i][j] !== "B" && levels[level-1][i][j] !== "F" && levels[level-1][i][j] !== "I" && levels[level-1][i][j] !== "E" && levels[level-1][i][j] !== "N" && levels[level-1][i][j] !== "." && levels[level-1][i][j] !== "v"&& levels[level-1][i][j] !== "J" && levels[level-1][i][j] !== "@"&& levels[level-1][i][j] !== "?"&& levels[level-1][i][j] !== "o"&& levels[level-1][i][j] !== "w"){
                        if(this.y+50>y&&this.y<y+20&&this.x+50>x+6&&this.x<x+44){
    this.y = y-50;
    this.gravity = 0;
    this.canJump = true;
}
if(this.x+50>x&&this.x<x+20&&this.y+50>y+10&&this.y<y+40){
    this.x -= 5;
    this.x = x-50;


}
if(this.x<x+50&&this.x>x+20&&this.y+50>y+10&&this.y<y+40){
    
    this.x -= 5;
    this.x = x + 50;
    
}

if(this.y<y+50&&this.y>y+20&&this.x+50>x+6&&this.x<x+44){
    this.y -= 5;
    this.y = y + 50;
    this.gravity = 1;
}
                    }
                    if(levels[level-1][i][j] === "l"){
                        if(this.x+50 > x&&this.x < x+50 && this.y+50 > y && this.y < y+50){
    this.monDead = true;
}
                    }
                }
            }
        };
        beetlemon.prototype.kill = function(){
            if(px+50 > this.x && px < this.x+50 && py+50 > this.y && py < this.y+50){
               gravity = -10;
               health -= 7;
               pRedFilm = 100;
               
            playSound(getSound("rpg/hit-thud"));
            }
        };
        beetlemon.prototype.thisIsDead = function(){
            if(this.life <= 0){
                return true;
            }
            else{
                return false;
            }
        };
        beetlemon.prototype.hurt = function(damage){
            this.life -= damage;
            this.redFilm = 100;
            playSound(getSound("rpg/hit-thud"));
            if(this.life <= 0){
            
            var poop = round(random(0, 1));
             if(poop === 0){
                 mysteryMeat++;
             }else if(poop === 1){
                 moldyMeat++;
             }
                XP += 1;
            }
        };












var icemons = [];
var icemon = function(x, y){
            this.x = x;
            this.y = y;
            this.canJump = false;
            this.gravity = 0;
            this.life = 15;
            this.redFilm = 0;
        };
        icemon.prototype.show = function(){
            image(icemonImg, this.x, this.y);
            fill(200, 0, 0, this.redFilm);
            rect(this.x, this.y, 50, 50, 5);
        };
        icemon.prototype.move = function(){
            if(this.x < px){
                this.x += 1.7;
            }
            if(this.x > px){
                this.x -= 1.7;
            }
            this.y += this.gravity;
            this.gravity += 0.3;
            if(this.y > py && this.canJump === true){
                this.gravity = -8;
                this.canJump = false;
            }
            this.redFilm -= 10;
        };
        icemon.prototype.x = function(){
            return this.x;
        };
        icemon.prototype.y = function(){
            return this.y;
        };
        icemon.prototype.collide = function(){
            for(var i = 0; i < levels[level-1].length; i ++){
                for(var j = 0; j < levels[level-1][i].length; j++){
                        var y = i*50;
                        var x = j*50;
                    if(levels[level-1][i][j] !== " "  && levels[level-1][i][j] !== "f" && levels[level-1][i][j] !== "M" && levels[level-1][i][j] !== "l" && levels[level-1][i][j] !== "g" && levels[level-1][i][j] !== "i" && levels[level-1][i][j] !== "D" && levels[level-1][i][j] !== "e" && levels[level-1][i][j] !== "W" && levels[level-1][i][j] !== "B" && levels[level-1][i][j] !== "F" && levels[level-1][i][j] !== "I" && levels[level-1][i][j] !== "E" && levels[level-1][i][j] !== "N" && levels[level-1][i][j] !== "." && levels[level-1][i][j] !== "v" && levels[level-1][i][j] !== "C" && levels[level-1][i][j] !== "o" && levels[level-1][i][j] !== "w"&& levels[level-1][i][j] !== "J" && levels[level-1][i][j] !== "@"&& levels[level-1][i][j] !== "?"){
                        if(this.y+50>y&&this.y<y+20&&this.x+50>x+6&&this.x<x+44){
    this.y = y-50;
    this.gravity = 0;
    this.canJump = true;
}
if(this.x+50>x&&this.x<x+20&&this.y+50>y+10&&this.y<y+40){
    this.x -= 5;
    this.x = x-50;


}
if(this.x<x+50&&this.x>x+20&&this.y+50>y+10&&this.y<y+40){
    
    this.x -= 5;
    this.x = x + 50;
    
}

if(this.y<y+50&&this.y>y+20&&this.x+50>x+6&&this.x<x+44){
    this.y -= 5;
    this.y = y + 50;
    this.gravity = 1;
}
                    }
                    if(levels[level-1][i][j] === "l"){
                        if(this.x+50 > x&&this.x < x+50 && this.y+50 > y && this.y < y+50){
    this.monDead = true;
}
                    }
                }
            }
        };
        icemon.prototype.kill = function(){
            if(px+50 > this.x && px < this.x+50 && py+50 > this.y && py < this.y+50){
               gravity = -7;
               health -= 10;
               pRedFilm = 100;
               
            playSound(getSound("rpg/hit-thud"));
            }
        };
        icemon.prototype.thisIsDead = function(){
            if(this.life <= 0){
                return true;
            }
            else{
                return false;
            }
        };
        icemon.prototype.hurt = function(damage){
            this.life -= damage;
            this.redFilm = 100;
            if(this.life <= 0){
                var poop = round(random(0, 1));
             if(poop === 0){
                 mysteryMeat+=8;
             }else if(poop === 1){
                 moldyMeat+=8;
             }
                XP += 25;
            }
        };

















var firemons = [];
var firemon = function(x, y){
            this.x = x;
            this.y = y;
            this.canJump = false;
            this.gravity = 0;
            this.life = 30;
            this.redFilm = 0;
        };
        firemon.prototype.show = function(){
            image(firemonImg, this.x, this.y);
            fill(200, 0, 0, this.redFilm);
            rect(this.x, this.y, 50, 50, 5);
        };
        firemon.prototype.move = function(){
            if(this.x < px){
                this.x += 3;
            }
            if(this.x > px){
                this.x -= 3;
            }
            this.y += this.gravity;
            this.gravity += 0.3;
            if(this.y > py && this.canJump === true){
                this.gravity = -8;
                this.canJump = false;
            }
            this.redFilm -= 10;
        };
        firemon.prototype.x = function(){
            return this.x;
        };
        firemon.prototype.y = function(){
            return this.y;
        };
        firemon.prototype.collide = function(){
            for(var i = 0; i < levels[level-1].length; i ++){
                for(var j = 0; j < levels[level-1][i].length; j++){
                        var y = i*50;
                        var x = j*50;
                    if(levels[level-1][i][j] !== " "  && levels[level-1][i][j] !== "f" && levels[level-1][i][j] !== "M" && levels[level-1][i][j] !== "l" && levels[level-1][i][j] !== "g" && levels[level-1][i][j] !== "i" && levels[level-1][i][j] !== "D" && levels[level-1][i][j] !== "e" && levels[level-1][i][j] !== "B" && levels[level-1][i][j] !== "F" && levels[level-1][i][j] !== "I" && levels[level-1][i][j] !== "E" && levels[level-1][i][j] !== "N" && levels[level-1][i][j] !== "." && levels[level-1][i][j] !== "v" && levels[level-1][i][j] !== "C" && levels[level-1][i][j] !== "o" && levels[level-1][i][j] !== "W" && levels[level-1][i][j] !== "w" && levels[level-1][i][j] !== "T"&& levels[level-1][i][j] !== "J" && levels[level-1][i][j] !== "@"&& levels[level-1][i][j] !== "?"){
                        if(this.y+50>y&&this.y<y+20&&this.x+50>x+6&&this.x<x+44){
    this.y = y-50;
    this.gravity = 0;
    this.canJump = true;
}
if(this.x+50>x&&this.x<x+20&&this.y+50>y+10&&this.y<y+40){
    this.x -= 5;
    this.x = x-50;


}
if(this.x<x+50&&this.x>x+20&&this.y+50>y+10&&this.y<y+40){
    
    this.x -= 5;
    this.x = x + 50;
    
}

if(this.y<y+50&&this.y>y+20&&this.x+50>x+6&&this.x<x+44){
    this.y -= 5;
    this.y = y + 50;
    this.gravity = 1;
}
                    }
                    if(levels[level-1][i][j] === "l"){
                        if(this.x+50 > x&&this.x < x+50 && this.y+50 > y && this.y < y+50){
    this.monDead = true;
}
                    }
                }
            }
        };
        firemon.prototype.kill = function(){
            if(px+50 > this.x && px < this.x+50 && py+50 > this.y && py < this.y+50){
               gravity = -8;
               health -= 15;
               pRedFilm = 100;
               
            playSound(getSound("rpg/hit-thud"));
            }
        };
        firemon.prototype.thisIsDead = function(){
            if(this.life <= 0){
                return true;
            }
            else{
                return false;
            }
        };
        firemon.prototype.hurt = function(damage){
            this.life -= damage;
            this.redFilm = 100;
            if(this.life <= 0){
                    var poop = round(random(0, 1));
             if(poop === 0){
                 mysteryMeat+=15;
             }else if(poop === 1){
                 moldyMeat+=15;
             }
                XP += 57;
            }
        };

        var endCrystal = function(x, y){
fill(255, 0, 0, 3);
for(var i = 50; i < 200; i ++){
    ellipse(x+50, y+50, i, i);
}
            image(endImg, x, y);
            if(playerWon === false && px+50 > x && px < x+100 && py+50 > y && py < y+100){
                playerWon = true;
            }
        };


//throw
var grenades = [];

var grenade = function(x, y){
    this.pos = new PVector(x, y);
    this.target = new PVector(mouseX+px-(width/2), mouseY+py-(height/2));
    this.accel = PVector.sub(this.target, this.pos);
    this.accel.y += 0.3;
    this.vel = new PVector(0, 0);
    this.gravity = 0;
    this.rotation = 0;
    this.dead = false;
    this.texture = [
        "  2  ",
        " 322 ",
        "23323",
        " 223 ",
        "  3  "
    ];
    this.colors = [
        color(0, 0, 0, 255),
        color(255, 0, 0),
        color(130, 130, 130),
        color(59, 59, 59)
    ];
};

grenade.prototype.show = function(){
    fill(100, 100, 100);
    //ellipse(this.pos.x, this.pos.y, 20, 20);
    pushMatrix();
        translate(this.pos.x, this.pos.y);
        rotate(this.rotation);
        for(var i in this.texture){
            for(var j in this.texture[i]){
                if(this.texture[i][j] !== " "){
                    fill(this.colors[this.texture[i][j]]);
                    rect(j*5-12.5, i*5-12.5, 5, 5);
                }
            }
        }
    popMatrix();
};

grenade.prototype.update = function(){
    this.vel.add(this.accel);
    this.vel.limit(6);
    this.pos.add(this.vel);
    this.vel.y += this.gravity;
    this.gravity += 4;
    this.rotation += 8;
};

grenade.prototype.collide = function(){
    for(var i in levels[level-1]){
        for(var j in levels[level-1][i]){
            if(levels[level-1][i][j] !== "M" && levels[level-1][i][j] !== "g" && levels[level-1][i][j] !== "f" && levels[level-1][i][j] !== "v" && levels[level-1][i][j] !== " " && levels[level-1][i][j] !== "M" && levels[level-1][i][j] !== "i" && levels[level-1][i][j] !== "D" && levels[level-1][i][j] !== "w" && levels[level-1][i][j] !== "o"&& levels[level-1][i][j] !== "D" && levels[level-1][i][j] !== "e" && levels[level-1][i][j] !== "W" && levels[level-1][i][j] !== "F" && levels[level-1][i][j] !== "I" && levels[level-1][i][j] !== "E" && levels[level-1][i][j] !== "N" && levels[level-1][i][j] !== "." && levels[level-1][i][j] !== "v"&& levels[level-1][i][j] !== "J" && levels[level-1][i][j] !== "@"&& levels[level-1][i][j] !== "?"){
                var x = j*50;
                var y = i*50;
                    if(this.pos.x+12.5 > x&&this.pos.x-12.5 < x+50 && this.pos.y+12.5 > y && this.pos.y-12.5 < y+50){
                        this.dead = true;
                        playSound(getSound("rpg/battle-swing"));
                    }
            }
        }
    }
};

grenade.prototype.killMon = function(){
    for(var mon in monmons){
        var x = monmons[mon].x;
        var y = monmons[mon].y;
        if(this.pos.x+12.5 > x&&this.pos.x-12.5 < x+50 && this.pos.y+12.5 > y && this.pos.y-12.5 < y+50){
            x += (this.x-x);
            this.dead = true;
            monmons[mon].hurt(hitPower);
            playSound(getSound("rpg/hit-thud"));
        }
    }for(var mon in beetlemons){
        var x = beetlemons[mon].x;
        var y = beetlemons[mon].y;
        if(this.pos.x+12.5 > x&&this.pos.x-12.5 < x+50 && this.pos.y+12.5 > y && this.pos.y-12.5 < y+50){
            this.dead = true;
            beetlemons[mon].hurt(hitPower);
        }
    }for(var mon in windMons){
        var x = windMons[mon].x;
        var y = windMons[mon].y;
        if(this.pos.x+12.5 > x&&this.pos.x-12.5 < x+50 && this.pos.y+12.5 > y && this.pos.y-12.5 < y+50){
            this.dead = true;
            windMons[mon].hurt(hitPower);
        }
    }for(var mon in icemons){
        var x = icemons[mon].x;
        var y = icemons[mon].y;
        if(this.pos.x+12.5 > x&&this.pos.x-12.5 < x+50 && this.pos.y+12.5 > y && this.pos.y-12.5 < y+50){
            x += (this.x-x);
            this.dead = true;
            icemons[mon].hurt(hitPower);
        }
    }for(var mon in firemons){
        var x = firemons[mon].x;
        var y = firemons[mon].y;
        if(this.pos.x+12.5 > x&&this.pos.x-12.5 < x+50 && this.pos.y+12.5 > y && this.pos.y-12.5 < y+50){
            this.dead = true;
            firemons[mon].hurt(hitPower);
        }}
        for(var mon in duhmons){
        var x = duhmons[mon].x;
        var y = duhmons[mon].y;
        if(this.pos.x+12.5 > x&&this.pos.x-12.5 < x+300 && this.pos.y+12.5 > y && this.pos.y-12.5 < y+300){
            this.dead = true;
            duhmons[mon].hurt(hitPower);
        }
    }
};

grenade.prototype.exploded = function(){
    if(this.dead){
        return true;
    }
    else{
        return false;
    }
};








var fireCrystalSmalls = [];
   var fireCrystalSmall = function(x, y){
    this.x = x;
    this.y = y;
    this.taken = false;
 };
    fireCrystalSmall.prototype.show = function(){
        if(this.taken === false){
            image(fireCrystalSmallImg, this.x, this.y);
        }
    };
    fireCrystalSmall.prototype.take = function(){
    if(dist(px+25, py+25, this.x+25, this.y+25) < 50 && this.taken === false){
        fireCrystals ++;
        health += 20;
        XP += 10;
        this.taken = true;
    }
    };








var iceCrystalSmalls = [];
   var iceCrystalSmall = function(x, y){
    this.x = x;
    this.y = y;
    this.taken2 = false;
 };
    iceCrystalSmall.prototype.show = function(){
        if(this.taken2 === false){
            image(iceCrystalSmallImg, this.x, this.y);
        }
    };
    iceCrystalSmall.prototype.take = function(){
    if(dist(px+25, py+25, this.x+25, this.y+25) < 50 && this.taken2 === false){
        iceCrystals ++;
        XP += 10;
        health += 20;
        this.taken2 = true;
    }
    };
















var earthCrystalSmalls = [];
   var earthCrystalSmall = function(x, y){
    this.x = x;
    this.y = y;
    this.taken = false;
 };
    earthCrystalSmall.prototype.show = function(){
        if(this.taken === false){
            image(earthCrystalSmallImg, this.x, this.y);
        }
    };
    earthCrystalSmall.prototype.take = function(){
    if(dist(px+25, py+25, this.x+25, this.y+25) < 50 && this.taken === false){
        earthCrystals ++;
        XP += 10;
        health += 20;
        this.taken = true;
    }
    };















var windCrystalSmalls = [];
   var windCrystalSmall = function(x, y){
    this.x = x;
    this.y = y;
    this.taken = false;
 };
    windCrystalSmall.prototype.show = function(){
        if(this.taken === false){
            image(windCrystalSmallImg, this.x, this.y);
        }
    };
    windCrystalSmall.prototype.take = function(){
    if(dist(px+25, py+25, this.x+25, this.y+25) < 50 && this.taken === false){
        windCrystals ++;
        health += 20;
        XP += 10;
        this.taken = true;
    }
    };















        
var door = function(x, y){
    var t = [
"   lllg   ",
"  llgggg  ",
" lg    gd ",
"lg      gd",
"l        d",
"l        d",
"l        d",
"l        d",
"l        d",
"l        d"

        ];
        for(var i = 0; i < t.length; i ++){
               for(var j = 0; j < t[i].length; j ++){
                   if(t[i][j] === "g"){
                       fill(84, 84, 84);
                       rect(j*5+x, i*5+y, 5, 5);
    fill(0, 0, 0, dist(px+25, py+25, j*5+2.5+x, i*5+2.5+y)/1.7);
    rect(j*5+x, i*5+y, 5, 5);
            }if(t[i][j] === "l"){
                       fill(107, 107, 107);
                       rect(j*5+x, i*5+y, 5, 5);
    fill(0, 0, 0, dist(px+2.5, py+2.5, j*5+2.5+x, i*5+2.5+y)/1.7);
    rect(j*5+x, i*5+y, 5, 5);
            }if(t[i][j] === "d"){
                       fill(61, 60, 61);
                       rect(j*5+x, i*5+y, 5, 5);
    fill(0, 0, 0, dist(px+25, py+25, j*5+2.5+x, i*5+2.5+y)/1.7);
    rect(j*5+x, i*5+y, 5, 5);
            }
           }
        }
 var d = dist(px+10, py+10, x+10, y+10);
 if(d < 50){
     for(var i in monsterSpawn){
         monsterSpawn[i] = originalSpawn[i];
     }
     windCrystalSmalls.splice(0, windCrystalSmalls.length);
     earthCrystalSmalls.splice(0, earthCrystalSmalls.length);
     monmons.splice(0, monmons.length);
     windMons.splice(0, windMons.length);
     for(var FCS = 0; FCS < fireCrystalSmalls.length; FCS ++){
         fireCrystalSmalls.splice(FCS, 1);
     }for(var ICC = 0; ICC < iceCrystalSmalls.length; ICC ++){
         iceCrystalSmalls.splice(ICC, 1);
     }for(var MTP = 0; MTP < mousetraps.length; MTP ++){
         mousetraps.splice(MTP, 1);
     }for(var ATP = 0; ATP < arrowTraps.length; ATP ++){
         arrowTraps.splice(ATP, 1);
     }
      icemons.splice(0, icemons.length);
      beetlemons.splice(0, beetlemons.length);
      firemons.splice(0, firemons.length);
     level ++;
for(var i = 0; i < levels[level-1].length; i ++){
    for(var j = 0; j < levels[level-1][i].length; j ++){
        if(levels[level-1][i][j] === "M"){
            monmons.push(new monmon(j*50, i*50));
        }
        if(levels[level-1][i][j] === "J"){
            windMons.push(new windmon(j*50, i*50));
        }
        if(levels[level-1][i][j] === "R"){
            firemons.push(new firemon(j*50, i*50));
        }
        if(levels[level-1][i][j] === "B"){
            beetlemons.push(new beetlemon(j*50, i*50));
        }
        if(levels[level-1][i][j] === "C"){
            icemons.push(new icemon(j*50, i*50));
        }
        if(levels[level-1][i][j] === "!"){
            duhmons.push(new duhmon(j*50, i*50));
        }
        if(levels[level-1][i][j] === "@"){
            spawnX = j*50;
            spawnY = i*50;
        }
        if(levels[level-1][i][j] === "f"){
            fireCrystalSmalls.push(new fireCrystalSmall(j*50, i*50));
        }if(levels[level-1][i][j] === "i"){
            iceCrystalSmalls.push(new iceCrystalSmall(j*50, i*50));
        }if(levels[level-1][i][j] === "e"){
            earthCrystalSmalls.push(new earthCrystalSmall(j*50, i*50));
        }if(levels[level-1][i][j] === "W"){
            windCrystalSmalls.push(new windCrystalSmall(j*50, i*50));
        }if(levels[level-1][i][j] === "%"){
            mousetraps.push(new mousetrap(j*50, i*50));
        }if(levels[level-1][i][j] === "#"){
            arrowTraps.push(new arrowTrap(j*50, i*50));
        }
    }
}
     playerDead();
     health = 100;
 }
};
   var lava = function(x, y){
       //graphics
       image(lavaImg, x, y);
       //kill
if(px+50 > x&&px < x+50 && py+50 > y && py < y+50){
    playerDead();
    health = 100;

}
};




var vines = function(x, y){
       //graphics
       var txt0 = [
           "    g     ",
           "    gggg  ",
           "    g     ",
           "    g     ",
           " gggg     ",
           "    g     ",
           "    g     ",
           "    gggg  ",
           "    g     ",
           "    g     "
           ];
           for(var i = 0; i < txt0.length; i ++){
               for(var j = 0; j < txt0.length; j ++){
                 
                   if(txt0[i][j] === "g"){
                       fill(0, 209, 0, 150);
                       rect(j*5+x, i*5+y, 5, 5);
    fill(0, 0, 0, dist(px+25, py+25, j*5+2.5+x, i*5+2.5+y)/1.7);
    rect(j*5+x, i*5+y, 5, 5);
                   }
                   if(txt0[i][j] === "d"){
                       fill(0, 94, 0, 200);
                       rect(j*5+x, i*5+y, 5, 5);
                   }
               }
           }
       
if(px+50 > x&&px < x+50 && py+50 > y && py < y+50){
   canJump = false;
   if(k[UP] || k[87]){
       gravity = -4;
   }
   else{
       gravity = 2;
   }
}
};
   
  
  
  
  
  
  
  var grass = function(x, y){
       //graphics
       var txt = [
           "nnnnnnnnnn",
           "nnnnnnnnnn",
           "nnnnnnnnnn",
           "nnnnnnnnnn",
           "nnnnnynnnn",
           "nrnnnrnnnn",
           "nynnnynnnn",
           "nynynynnnn",
           "nynynynynn",
           "yyyyyyyyyy",
           ];
           for(var i = 0; i < txt.length; i ++){
               for(var j = 0; j < txt.length; j ++){
                   if(txt[i][j] === "y"){
                       fill(0, 156, 2);
                       rect(j*5+x, i*5+y, 5, 5);
    fill(0, 0, 0, dist(px+25, py+25, j*5+2.5+x, i*5+2.5+y)/1.7);
    rect(j*5+x, i*5+y, 5, 5);
                   }
                   if(txt[i][j] === "r"){
                       fill(99, 140, 24);
                       rect(j*5+x, i*5+y, 5, 5);
    fill(0, 0, 0, dist(px+25, py+25, j*5+2.5+x, i*5+2.5+y)/1.7);
    rect(j*5+x, i*5+y, 5, 5);
                   }
               }
           }
        };
  
  
  
  
  
  
  
  
  
  
   var stalagmite = function(x, y){
       //graphics
       var txtt = [
           "d         ",
           "     l    ",
           "          ",
           "  m     l ",
           "     d    ",
           " lm    lm ",
           "lmmm  lmmm",
           "lmmd  lmmd",
           "lmmd llmmd",
           "lmmd llmmd",
           ];
           for(var i = 0; i < txtt.length; i ++){
               for(var j = 0; j < txtt.length; j ++){
                   if(txtt[i][j] === "l"){
                       fill(153, 190, 255);
                       rect(j*5+x, i*5+y, 5, 5);
    fill(0, 0, 0, dist(px+25, py+25, j*5+2.5+x, i*5+2.5+y)/1.7);
    rect(j*5+x, i*5+y, 5, 5);
                   }
                   if(txtt[i][j] === "m"){
                       fill(85, 134, 207);
                       rect(j*5+x, i*5+y, 5, 5);
    fill(0, 0, 0, dist(px+25, py+25, j*5+2.5+x, i*5+2.5+y)/1.7);
    rect(j*5+x, i*5+y, 5, 5);
                   }
                   if(txtt[i][j] === "d"){
                       fill(53, 87, 189);
                       rect(j*5+x, i*5+y, 5, 5);
    fill(0, 0, 0, dist(px+25, py+25, j*5+2.5+x, i*5+2.5+y)/1.7);
    rect(j*5+x, i*5+y, 5, 5);
                   }
               }
           }
           
        };
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
   var dryGrass = function(x, y){
       //graphics
       var txt = [
           "nnnnnnnnnn",
           "nnnnnnnnnn",
           "nnnnnnnnnn",
           "nnnnnnnnnn",
           "nnnnyynnnn",
           "yrnnnrnnnn",
           "nynnnynnnn",
           "nynynynnnn",
           "nynynynynn",
           "yyyyyyyyyy",
           ];
           for(var i = 0; i < txt.length; i ++){
               for(var j = 0; j < txt.length; j ++){
                   if(txt[i][j] === "y"){
                       fill(166, 147, 53);
                       rect(j*5+x, i*5+y, 5, 5);
    fill(0, 0, 0, dist(px+25, py+25, j*5+2.5+x, i*5+2.5+y)/1.7);
    rect(j*5+x, i*5+y, 5, 5);
                   }
                   if(txt[i][j] === "r"){
                       fill(166, 147, 53);
                       rect(j*5+x, i*5+y, 5, 5);
    fill(0, 0, 0, dist(px+25, py+25, j*5+2.5+x, i*5+2.5+y)/1.7);
    rect(j*5+x, i*5+y, 5, 5);
                   }
               }
           }
        };
  
  
  
  
  
  
  
  
 
var game = function(){
        
for(var i = 0; i < levels[level-1].length; i ++){
    for(var j = 0; j < levels[level-1][i].length; j ++){
        if(levels[level-1][i][j] === "M"){
            monmons.push(new monmon(j*50, i*50));
        }if(levels[level-1][i][j] === "R"){
            firemons.push(new firemon(j*50, i*50));
        }
        if(levels[level-1][i][j] === "B"){
            beetlemons.push(new beetlemon(j*50, i*50));
        } 
        if(levels[level-1][i][j] === "C"){
            icemons.push(new icemon(j*50, i*50));
        }
        if(levels[level-1][i][j] === "!"){
            duhmons.push(new duhmon(j*50, i*50));
        }
    }
}
for(var i = 0; i < levels[level-1].length; i ++){
    for(var j = 0; j < levels[level-1][i].length; j ++){
        if(levels[level-1][i][j] === "f"){
            fireCrystalSmalls.push(new fireCrystalSmall(j*50, i*50));
        } 
    }
}
for(var i = 0; i < levels[level-1].length; i ++){
    for(var j = 0; j < levels[level-1][i].length; j ++){
        if(levels[level-1][i][j] === "i"){
            iceCrystalSmalls.push(new iceCrystalSmall(j*50, i*50));
        } 
    }
}

for(var i = 0; i < levels[level-1].length; i ++){
    for(var j = 0; j < levels[level-1][i].length; j ++){
        if(levels[level-1][i][j] === "e"){
            earthCrystalSmalls.push(new earthCrystalSmall(j*50, i*50));
        } 
    }
}

for(var i = 0; i < levels[level-1].length; i ++){
    for(var j = 0; j < levels[level-1][i].length; j ++){
        if(levels[level-1][i][j] === "W"){
            windCrystalSmalls.push(new windCrystalSmall(j*50, i*50));
        } 
        if(levels[level-1][i][j] === "J"){
            windMons.push(new windmon(j*50, i*50));
        }if(levels[level-1][i][j] === "%"){
            mousetraps.push(new mousetrap(j*50, i*50));
        }if(levels[level-1][i][j] === "#"){
            arrowTraps.push(new arrowTrap(j*50, i*50));
        }
    }
}









var paused = false;

keyPressed = function(){
k[keyCode] = true;
if(k[69]){
        if(paused === false){
            paused = true;
        }
        else{
            paused = false;
        }
        }

};
keyReleased = function(){
k[keyCode] = false;
if(k[69]){
        if(paused === false){
            paused = true;
        }
        else{
            paused = false;
        }
        }
};
mouseClicked = function(){
    if(reload >= 99 && paused === false){
        grenades.push(new grenade(px+25, py+25));
        reload = 0;
   }
};
var colora = color(0, 0, 0, 0);
var colorb = color(255, 255, 0);
var colorc = color(255, 100, 0);
var colord = color(255, 0, 0);
var l = level-1;
for(var i = 0; i < levels[l].length; i ++){
    for(var j = 0; j < levels[l][i].length; j ++){
        if(levels[l][i][j] === "@"){
            spawnX = j*50;
            spawnY = i*50;
        }
    }
}
px = spawnX;
py = spawnY;
draw = function() {
    for(var i in monsterSpawn){
        monsterSpawn[i] --;
        if(monsterSpawn[i] < 0){
            monsterSpawn[i] = originalSpawn[i];
            if(monsterSpawn[i] === monsterSpawn[0]){
              for(var j in levels[level-1]){
                  for(var kl in levels[level-1][j]){
                      if(levels[level-1][j][kl] === "M"){
                          monmons.push(new monmon(kl*50, j*50));
                      }
                  }
              }
            }if(monsterSpawn[i] === monsterSpawn[1]){
              for(var j in levels[level-1]){
                  for(var kl in levels[level-1][j]){
                      if(levels[level-1][j][kl] === "B"){
                          beetlemons.push(new beetlemon(kl*50, j*50));
                      }
                  }
              }
            }if(monsterSpawn[i] === monsterSpawn[2]){
              for(var j in levels[level-1]){
                  for(var kl in levels[level-1][j]){
                      if(levels[level-1][j][kl] === "J"){
                          windMons.push(new windmon(kl*50, j*50));
                      }
                  }
              }
            }if(monsterSpawn[i] === monsterSpawn[3]){
              for(var j in levels[level-1]){
                  for(var kl in levels[level-1][j]){
                      if(levels[level-1][j][kl] === "C"){
                          icemons.push(new icemon(kl*50, j*50));
                      }
                  }
              }
            }if(monsterSpawn[i] === monsterSpawn[4]){
              for(var j in levels[level-1]){
                  for(var kl in levels[level-1][j]){
                      if(levels[level-1][j][kl] === "R"){
                          firemons.push(new firemon(kl*50, j*50));
                      }
                  }
              }
            }
        }
    }
        frameRate(90);
    var l = level-1;
    if(gravity > 2.5){
        canJump = false;
    }
    background(0, 0, 0);
    image(sunImg, -300, -300);
    noStroke();
    
    
    // for(var i = 0; i < 256; i ++){
    //     var lerpa = lerpColor(colord, colora, i+1);
    //     stroke(lerpa);
    //     strokeWeight(1);
    //     line(-300, i+45, 600, i+45);
    // }
    
    noStroke();
    pushMatrix();
    translate(-px, -py);
    if((k[RIGHT] || k[68]) && paused === false){
    px+=5;
}
if(k[82] && paused === false){
    playerDead();
    health = 100;

}
if((k[LEFT] || k[65]) && paused === false){
    px-=5;
}
if((k[UP] || k[87])&& canJump && paused === false){
    gravity = -8;
    canJump = false;
}
if(gravity > 15){
    gravity = 15;
}if(paused === false){
py += gravity;
gravity += 0.2;
} 
    for(var i = 0; i < levels[l].length; i ++){
        for(var j = 0; j < levels[l][i].length; j ++)
            {if(levels[l][i][j] === "@"){
                spawnX = j*50;
                spawnY = i*50;
            }if(levels[l][i][j] === "b"){
                dirtWithGrass(j*50, i*50);
            }if(levels[l][i][j] === "p"){
                door(j*50, i*50);
            }if(levels[l][i][j] === "l"){
                lava(j*50, i*50);
            }if(levels[l][i][j] === "v"){
                vines(j*50, i*50);
            }if(levels[l][i][j] === "m"){
                vineStone(j*50, i*50);
            }if(levels[l][i][j] === "d"){
                dirt(j*50, i*50);
            }if(levels[l][i][j] === "s"){
                stone(j*50, i*50);
            }if(levels[l][i][j] === "g"){
                grass(j*50, i*50);
            }if(levels[l][i][j] === "S"){
                dirtWithSnow(j*50, i*50);
            }if(levels[l][i][j] === "P"){
                dirtWithDryGrass(j*50, i*50);
            }if(levels[l][i][j] === "D"){
                dryGrass(j*50, i*50);
            }if(levels[l][i][j] === "w"){
                oakWood(j*50, i*50);
                fill(0, 0, 0, dist(px, py, j*50, i*50)/1.7);
                rect(j*50+5, i*50, 40, 50);
            }if(levels[l][i][j] === "o"){
                image(leafImg1, j*50, i*50);
            }if(levels[l][i][j] === "c"){
               cinderBlock(j*50, i*50);
            }if(levels[l][i][j] === "a"){
               magmaBlock(j*50, i*50);
            }if(levels[l][i][j] === "F"){
               fireCrystalBig(j*50, i*50);
            }if(levels[l][i][j] === "I"){
               iceCrystalBig(j*50, i*50);
            }if(levels[l][i][j] === "E"){
               earthCrystalBig(j*50, i*50);
            }if(levels[l][i][j] === "N"){
               windCrystalBig(j*50, i*50);
            }if(levels[l][i][j] === "."){
               stalagmite(j*50, i*50);
            }if(levels[l][i][j] === "x"){
               iceBlock(j*50, i*50);
            }if(levels[l][i][j] === "?"){
               endCrystal(j*50, i*50);
            }if(levels[l][i][j] === "$"){
               image(arrowTrapLeftImg, j*50, i*50);
            }
        }
    }
    for(var monny = 0; monny < monmons.length; monny ++){
        var Mon = monmons[monny];
        Mon.show();
        if(paused === false){
            Mon.move();
        }
        Mon.collide();
        Mon.kill();
        if(Mon.thisIsDead()){
            monmons.splice(monny, 1);
        }
    }
    for(var monny = 0; monny < beetlemons.length; monny ++){
        var Beet = beetlemons[monny];
        Beet.show();
        if(paused === false){
            Beet.move();
        }
        Beet.collide();
        Beet.kill();
        if(Beet.thisIsDead()){
            beetlemons.splice(monny, 1);
        }
    }
    
     for(var monny = 0; monny < icemons.length; monny ++){
        var Beet = icemons[monny];
        Beet.show();
        if(paused === false){
            Beet.move();
        }
        Beet.collide();
        Beet.kill();
        if(Beet.thisIsDead()){
            icemons.splice(monny, 1);
        }
    }
    
    
    for(var monny = 0; monny < firemons.length; monny ++){
        var Fie = firemons[monny];
        Fie.show();
        if(paused === false){
            Fie.move();
        }
        Fie.collide();
        Fie.kill();
        if(Fie.thisIsDead()){
            firemons.splice(monny, 1);
        }
    }
    
    
    
    for(var monny = 0; monny < windMons.length; monny ++){
        var Wnd = windMons[monny];
        Wnd.show();
        if(paused === false){
            Wnd.move();
        }
        Wnd.collide();
        Wnd.kill();
        if(Wnd.thisIsDead()){
            windMons.splice(monny, 1);
        }
    }
    
    for(var monny = 0; monny < mousetraps.length; monny ++){
        var Wnd = mousetraps[monny];
        Wnd.run();
    }for(var monny = 0; monny < arrowTraps.length; monny ++){
        var Wnd = arrowTraps[monny];
        Wnd.run();
    }
    
    for(var monny = 0; monny < duhmons.length; monny ++){
        var Duh = duhmons[monny];
        Duh.show();
        if(paused === false){
            Duh.move();
        }
        Duh.collide();
        Duh.kill();
        if(Duh.thisIsDead()){
            duhmons.splice(monny, 1);
        }
    }
    
    //particles
     for(var i = particles.length-1; i > -1; i --){
        var part = particles[i];
        part.show();
        part.move();
        if(part.isDead()){
            particles.splice(i, 1);
        }
    }
    //end particles
    
    for(var fic = 0; fic < fireCrystalSmalls.length; fic++){
        var FirC = fireCrystalSmalls[fic];
        FirC.show();
        FirC.take();
    } 
    for(var icc = 0; icc < iceCrystalSmalls.length; icc++){
        var Icc = iceCrystalSmalls[icc];
        Icc.show();
        Icc.take();
    }
     
    for(var eac = 0; eac < earthCrystalSmalls.length; eac++){
        var Eac = earthCrystalSmalls[eac];
        Eac.show();
        Eac.take();
    }
    
    for(var wic = 0; wic < windCrystalSmalls.length; wic++){
        var Wic = windCrystalSmalls[wic];
        Wic.show();
        Wic.take();
    }
    
    
    
    for(var g = 0; g < grenades.length; g++){
        var G = grenades[g];
        G.show();
        G.update();
        G.collide();
        G.killMon();
        if(G.exploded()){
            grenades.splice(g, 1);
        }
    }
    popMatrix();
    pushMatrix();
    translate(-1/2*width, -1/2*height);
    noStroke();
    noFill();
    //
    //
    //health bar
    if(health > 100){health = 100;}
    fill(48, 48, 48);
    rect(0, 0, width, 50);
    strokeWeight(5);
    stroke(0, 0, 0);
    rect(16, 9, 106, 26, 0.5);
    noStroke();
    var hColor = color(255, 0, 0);
    fill(hColor);
    rect(20, 13, health, 20, 0.5);
    fill(255, 0, 0);
    //
    //
    //hit power bar
    stroke(0, 0, 0);
    noFill();
    rect(161, 9, 106, 26, 0.5);
    noStroke();
    fill(0, 0, 150);
    rect(20+(161-16), 13, hitPower*20, 20, 0.5);
    
    
    // reload bar
    stroke(0, 0, 0);
    noFill();
    rect(303, 9, 106, 26, 0.5);
    noStroke();
    fill(0, 150, 0);
    rect(307, 13, reload, 20, 0.5);
    
    popMatrix();
    //Start player graphics
    var pl = [
        " iiiihhhd ",
        "iihhhhhhhd",
        "ihhhhhhhhd",
        "ihbshhsbhd",
        "ihbshhsbhd",
        "jsbshhsbsk",
        "jssssssssk",
        "jssssssssk",
        "jssbbbbssk",
        " jssssssk ",
        ];
        for(var i = 0; i < pl.length; i ++){
            for(var j = 0; j < pl[i].length; j ++){
                if(pl[i][j] === "s"){
                    fill(255, 189, 145);
                    rect(j*5, i*5, 5, 5);
                }if(pl[i][j] === "j"){
                    fill(247, 191, 161);
                    rect(j*5, i*5, 5, 5);
                }if(pl[i][j] === "k"){
                    fill(252, 159, 106);
                    rect(j*5, i*5, 5, 5);
                }
                if(pl[i][j] === "b"){
                    fill(0, 0, 0);
                    rect(j*5, i*5, 5, 5);
                }
                if(pl[i][j] === "h"){
                    fill(87, 87, 87);
                    rect(j*5, i*5, 5, 5);
                }if(pl[i][j] === "i"){
                    fill(107, 105, 107);
                    rect(j*5, i*5, 5, 5);
                }if(pl[i][j] === "d"){
                    fill(64, 64, 64);
                    rect(j*5, i*5, 5, 5);
                }
            }
        }
        fill(250, 0, 0, pRedFilm);
        rect(0, 0, 50, 50, 5);
    noStroke();
    
        if(paused){
            inventory();
        }
    
if(py > 3000 || health <= 0){
    playerDead();
    health = 100;

}
if(reload < 98){
    reload += rld;
}
pRedFilm -= 10;
 if(playerWon){
     points = mysteryMeat+moldyMeat+(XP*2);
     paused = true;
     background(0, 0, 0);
     textAlign(CENTER, CENTER);
     textSize(90);
     text("YOU WIN", 0, 0);
     textSize(30);
     text("XP: "+XP+"\nMeat: "+(mysteryMeat+moldyMeat)+"\nPoints: "+points, 0, 100);
 }
};

    

};
var draw = function() {
   if(scene === "logo"){
         logo();
         
         
    if(z3 < -500){
        scene = "home";
    }
     }
     else if(scene === "home"){
         home();
     }
     
     else if(scene === "help"){
         help();
     }
   
    else if(scene === "game"){
        game();
    }
};
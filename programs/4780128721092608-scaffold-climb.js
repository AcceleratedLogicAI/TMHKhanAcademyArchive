//To get save code, press the EXPORT button, then to use the save code, put it in this array and press the IMPORT button.
//If this does not work you may need to add an extra pair of [] around the array or take away a pair.

var saveCode=[];

//I am open to any bugfixes and/or ideas. (Although I might not add them)
noStroke();
frameRate(60);
smooth();
Array.prototype.sum=function() {
    var addNum=0;
    for(var i=0; i<this.length; i++) {
        addNum+=this[i];
    }
    return addNum;
};
var p={
    x:0,
    y:0,
    xv:0,
    yv:0,
    j:0,
    dj:0,
    fin:false,
    kt:0,
    g:0.75,
    px:0,
    py:0,
    dt:0,
    dx:0,
    dy:0,
};
var topKey={
    y:190,
    yv:0
};
//Text{
var textDis="";
var setText=function() {
    textDis="";
};
var addText=function(t) {
    textDis+=""+t;
};
var addTime=function(num,nps) {
    var NUM=num/nps*100;
    var textAdd="";
    if(NUM>=360000) {
        textAdd+=floor(NUM/360000);
        if(NUM%360000<60000) {
            textAdd+=":0";
        }else{
            textAdd+=":";
        }
    }
    if(NUM>=6000) {
        textAdd+=floor(NUM/6000)%60;
        if(NUM%6000<1000) {
            textAdd+=":0";
        }else{
            textAdd+=":";
        }
    }
    textAdd+=floor(NUM/100)%60;
    if(NUM%100<10) {
        textAdd+=".0"+floor(NUM)%100;
    }else{
        textAdd+="."+floor(NUM)%100;
    }
    textDis+=textAdd;
};
var shortNum=function(num) {
    var textAdd="";
    var tags=["","K","M","B","T","Q","Qi","Sx","Sp","O","N","D","UD","DD","TD","QaD","QiD","SxD","SpD","OD","ND","V","UV","DV","TV","QaV","QiV","SxV","SpV","OV","NV","Tr"];
    var tag=0;
    for(var i=1; i<100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000; i*=1000) {
        if(num>=i&&num<i*1000) {
            textAdd+=floor(num/i*100)/100;
            textAdd+=tags[tag];
        }
        tag++;
    }
    textDis+=textAdd;
};
var displayText=function(x,y) {
    text(textDis,x,y);
};
//}
var textures=[];
var rules=["No Double Jump","Very Slow","Jump To Flip"];
//Levels{
/*
,[
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    "]
*/
var keys=[];
var level=0;
var diff=0;
var levels=[[[
"       H   H        ",
"       H   H        ",
"       H   H        ",
"       H   H        ",
"       H   H        ",
"       00000        ",
"                    ",
"                   F",
"00               000",
" S               S  ",
" S               S  ",
"000              S 0",
"  S              S  ",
"  S              S  ",
"000000           S  ",
"     S           S  ",
"     S         00000",
"     S         S    ",
"     S         S    ",
"  P  S         S    "],[
"H H  H              ",
"H H  H              ",
"H H  H              ",
"H H  H              ",
"H H  H              ",
"H H  H              ",
"H H  K              ",
"H H  #              ",
"H H                 ",
"H H                 ",
"HFH                 ",
"000     0000        ",
"        S  S        ",
"        K  S        ",
"        S  S   0000 ",
"        S  S   S  S ",
"        S  S   S  S ",
"   0000 S  S   S  S ",
"   S  S S  S   S  S ",
"   S  S S  S P !KKKK"],[
"        K   H H  H  ",
"        K   H H  H  ",
"        K   H H  H  ",
"F       H   H H  H  ",
"000000  H   H H  H  ",
"     S  H   H 0000  ",
"     S  H   H H     ",
"     S  H   H H     ",
"     S  K   H H   00",
"     S  K   H H   S ",
"     S      H H   S ",
"     S      000   S ",
"     S            S ",
"00   S            S ",
" S   S            S ",
" S   S            S ",
" S   S            S ",
" S   S 0000       S ",
" S   S S  S       S ",
"KKKKKKKKKKKKKKK  PS "],[
"     H    H         ",
"     H    H         ",
"     H    H         ",
"     H    H         ",
"     H    H         ",
"     K    K         ",
"     000000         ",
"         1          ",
"         1          ",
"        F1         B",
"      0000         0",
"                   S",
"                   S",
"                  00",
"                  S ",
"                  S ",
"                 000",
"                 S  ",
"                 S  ",
"  P  B KKKKKKKKKKKKK"],[
"         H     H H  ",
"         H     H H  ",
"         H     H H  ",
"         H     HFH  ",
"         H     000  ",
"       00000        ",
"       H   H        ",
"       K   H        ",
"0000   K   H        ",
"   S   K   H        ",
"   S   H   K      P ",
"   S   H   K     000",
"   S   0   K     S  ",
"   S             S  ",
"   S             S  ",
"   S       00    S  ",
"   S       SS    S  ",
"   S       SS    S  ",
"   S       SS    S  ",
"KKKKKKKKKKKKKKKKKKKK"],[
"           H        ",
"           H        ",
"           H        ",
"           H        ",
"           F        ",
"           1        ",
"           H        ",
"   000     H        ",
"   S S     H        ",
"   S S     !        ",
"   S S    $1@       ",
"   S S     1        ",
"B  S S     1      00",
"0  S S     1      S ",
"S  S S     1      S ",
"S  S S            S ",
"S  S S           000",
"S  S S           S  ",
"S  S S           S  ",
"SB !KKKKKKKKKKK! SP "],[
"      H   H     H H ",
"      H   H     H H ",
"      H F H     H H ",
"      00000     H H ",
"                H H ",
"                HBH ",
"                000 ",
"                H H ",
"                H H ",
"           !    000 ",
"        0000        ",
"        S  S        ",
"        S  S        ",
"        S  S        ",
"    B   S  S    P   ",
"   000  S  S  000   ",
"   S S  S  S  S S   ",
"   S S  S  S  S S   ",
"   S S  S  S  S S   ",
"KKKKKKKKKKKKKKKKKKKK",0],[
"    HH  H H         ",
"    HH  H H         ",
"    HH  H H         ",
"    HH  H H         ",
"    HH  H H         ",
"    !K  H H         ",
"    K#  H H         ",
"F   HH  H H         ",
"00  HH  H H         ",
" S  H!  H H         ",
" S  KK  H H         ",
" S  #   H H   !     ",
" S      H H  KK     ",
" S      HBH  #S     ",
" S      000  SS     ",
" S           SS     ",
" S           !K     ",
" S           K#    0",
" S           SS    S",
" S     P     SS!KKKK"],[
"    H H  S   H  H   ",
"    H H  S   H  H   ",
"    H H  S   H  H   ",
"    H H  S   H  H   ",
"    H H  !   H  H   ",
"    H H  K   H  H   ",
"    H H  K   H  H   ",
"    H H  #   H  F   ",
"    H H  S   0000   ",
"    H H  K          ",
"    000  S          ",
"         !          ",
"         #          ",
"    000  S          ",
"    S S  K   P      ",
"    S S  S  000     ",
"    S S  S  S S     ",
"    S S  S  S S     ",
"    S S  S  S S     ",
"KKKKKKKKKKKKKKKKKKKK"],[
"      HH     H      ",
"      HH     H      ",
"      HH     H      ",
"      HH     H      ",
"      HH     H      ",
"      HH     H    F ",
"      HH     H    00",
"      HH     H    S ",
"      HH     1    S ",
"      00          S ",
"      HH          S ",
"      HH          S ",
" B    HH          S ",
"000   HH          S ",
"  S   HH          S ",
"  S   00     P    S ",
"  S         000   S ",
"  S         S S   S ",
"  S         S S   S ",
"KKKKKKKKKKKKKKKKKKKK",0],[
"     H  H H    H H  ",
"     H  H H    H H  ",
"     H  H H    H H  ",
"     H  H !    H H  ",
"     H  000    H H  ",
"     K  H H    H H  ",
"  F  K  H H    000  ",
" 000 K  H H         ",
" S S #  H H         ",
" S S H  H H         ",
" S S H  000         ",
" S S H              ",
" S S !              ",
" 000 K              ",
" S S K              ",
" S S K              ",
" S S                ",
" S S      000       ",
" 000      S S       ",
"KKKK!!!KKKKKKKK!  P ",1],[
"  H  H    H         ",
"  H  H    H         ",
"  H  !    H         ",
"  H  K    H         ",
"  H  #    H         ",
"  HF H    H         ",
"  0000    H         ",
"  ####    H         ",
"     H    H  00000  ",
"     H    H  #####  ",
"     H KK H  S   S  ",
"     H 0K H  S   S  ",
"     H gK H  S   000",
"     H SS H  !   S S",
"     000000  #   S S",
"             S   S S",
"             S   S S",
"             K   S S",
"             S   S S",
"     P  !KKKKKK! GGG"],[
"      H        H   H",
"      H        H   H",
"      H        H   H",
"  P   H        H   H",
"00000 H        00000",
"   HS H             ",
"   HS H        G    ",
"   KKKK        0    ",
"   0000             ",
"   gS               ",
"    S         000   ",
" F! S         S S   ",
" 0000         S S   ",
" S  S         S S   ",
" S  S         S S   ",
" S  S         S S   ",
" S  S         S S   ",
" S  S         S S   ",
" S  S         S S   ",
"KKKKKKKKKKKKKKKKKKKK",0],[
"     H    H         ",
"     H    H         ",
"     H    H         ",
"     !    H         ",
"    $1@   H         ",
"    $1@   H         ",
"    $1@   H       F ",
"    $1@ $00000000000",
"    $1@ $1@     S   ",
"     #  $1@     S   ",
"        $1@     S   ",
"        $1@     S   ",
"         #      S   ",
"                P   ",
"              00000 ",
"              S   S ",
"              S   S ",
"              S   S ",
"              S   S ",
"KKKKKKKKKKKKKKKKKKKK",2],[
"        H   H       ",
"        H F H       ",
"        00000       ",
"                    ",
"                   0",
"                    ",
"                    ",
"                    ",
"                    ",
"000000            B ",
"     S           000",
"     S           S  ",
"0000 S           S  ",
"   S S           S  ",
"   S S           S  ",
"   S S           S  ",
"   S 0000        S  ",
"   S S  S        S  ",
"   S S  S        S  ",
"KKKKKKKKKKKK! P !KKK"],[
"000     H    H      ",
" g      000000      ",
"   1    H           ",
"   1    H           ",
" F 1    H    !K!    ",
"0000    H    000    ",
"        H    1      ",
"        H    1      ",
"        1    1      ",
"        1    1      ",
"        1    1      ",
"             1      ",
"          1  1G !   ",
"          1  0000   ",
"    P     1  S  S   ",
"   000    1  S  S   ",
"   S S    1  S  S   ",
"   S S    1  S  S   ",
"   S S    1  S  S   ",
"KKKKKKKKKKKKKKKKKKKK"],[
"     #######KKKKKKKK",
"            HH      ",
"            HH      ",
"F           HH      ",
"0000        !!      ",
"####       $00@     ",
"S  S        ##      ",
"!!!!!!!!!!!!!!!     ",
"000000000000000@    ",
"###############     ",
"                    ",
"                    ",
"                    ",
"       !!!!         ",
"      $0000@        ",
"       ####         ",
"       S  S         ",
"       S  S         ",
"       S  S         ",
"  P  !!!!!!!KKKKKKKK",2],[
"   g    H H H   HH  ",
"        000 H   HH  ",
"   1     b  H   HH  ",
"   1        H   HH  ",
"   1        H   H000",
"   1        H   H   ",
"   1        H   H   ",
"   1        H   H   ",
"   1        KKKKK   ",
"   1                ",
"   1                ",
"   1              G ",
"   1     000     000",
"   1     S S     S  ",
"   1    KKKK     S  ",
" F 1    S  S   !!!!!",
"0001  B S  S   #####",
"S S1 000S  S   S    ",
"S S1 S SS  000 S    ",
"KKK1KKKKKKKKKKKKK P ",1],[
"        H  H        ",
"        H  H        ",
"        H  H        ",
"        H  H        ",
"        K  H        ",
"    F   K  H        ",
"    0   K  !        ",
"    S   K  K        ",
"    S   K  K !      ",
"    S   K  K 000000 ",
"   000  K  K SH H H ",
"    S      K SH H H ",
"    S      K S! 000 ",
"    S      @ S# H H ",
"    S      @ 0  H H ",
"  00000    @ S  H H ",
"    S        S  H H ",
"    S        S  H P ",
"    S        S  000 ",
"!!!!!!!!!!!!!!!!!!!!"],[
"H   H           H   ",
"H   H           H   ",
"0000K           H   ",
"g   K           H   ",
"  F H           H P ",
"000 H           H000",
"    H           HS  ",
"    KKKKKKKKKKKKKS  ",
"     H  000  H   S  ",
"     H       H   S  ",
"     H       H   S  ",
"000  H       H   S  ",
"  S  KKKKKKKKK   S  ",
"  S              S G",
"  S            00000",
"  S            S S  ",
"  S            S S  ",
"  S            S S  ",
"  S            S S  ",
"KKKKKKKKKKKKKKKKKKKK"],[
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"       !!!!!!!      ",
"      10000000@     ",
"      1#######      ",
"      1             ",
"      1             ",
"      1             ",
"      1    !!!!!!!!!",
"      1   $000000000",
"      1    #########",
"      1             ",
"      1           P ",
"  F   1          000",
" 0000 1          S S",
" S  S 1          S S",
"KKKKKKKKKKKKKKKKKKKK",2],[
"K##################K",
"@ H H      H H     $",
"@ H H      H H     $",
"@ H H      H H     $",
"@ 000      H H     $",
"@ H H      H H     $",
"@ H H      H H     $",
"@ G H!     H H     $",
"@ 0000     H H     $",
"@          !!!     $",
"@          ###     $",
"@     0000         $",
"@     ## S         $",
"@     S  S    00000$",
"@     S  S    S   g$",
"@     S  S    S   S$",
"@     S  S!   S   F$",
"@     S 000   S   0$",
"@     S S S   S   S$",
"K P !!!!!!!!!!!!!!!K",1],[
"  H  H    H     H H ",
"  H  H    H     H H ",
"  H  H    H     H H ",
"  H  H    H     K000",
"  H  H    H       H ",
"  H  H    H       H ",
"  H  H    B       K ",
"  H  H    0       KF",
"  H  H    K       #0",
"  H  H    K         ",
"  0000    H         ",
"          K         ",
"          K         ",
"          #  000    ",
"             S S    ",
"     P       S S    ",
"    000      S S    ",
"    S S      S S    ",
"    S S      S S    ",
"KKKKKKKKKKKKKKKKKKKK"],[
"     H  H  H     H  ",
"     H  H  H     H  ",
"     H  H  H     H  ",
"     H  H  H     H  ",
"     H  H  H     000",
"     H  H  H     g  ",
"     !  F  K        ",
"     K00000K        ",
"     # H H #        ",
"         H          ",
"                    ",
"     K00000K        ",
"      S    K        ",
"      S    S        ",
"      S    !        ",
"      S    K        ",
"      S G  K       0",
"      000  K       S",
"      S S  S       S",
"KKKKKKKKKKKKK!!  P S"],[
"      H   H     H   ",
"      H   H     H   ",
"      H   H     H   ",
"      H   H     H   ",
"      H   H     H   ",
"      H   H     H   ",
"      H   H     H   ",
"      H   H     H   ",
"   F  K   H     H   ",
"  000 #   H     H   ",
"  S S     H     H   ",
"  S S     0000000   ",
"  S S     #######   ",
"  S S      H   H    ",
"  S S      00000    ",
"  S S               ",
"  S S               ",
"  SPS       000     ",
"  000       S S     ",
"KKKKKKKKKKKKKKKKKKKK",0],[
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"     0000000000     ",
"     S        S     ",
"     S        S     ",
"     S        S     ",
"     S        S     ",
"     S        S     ",
"  0000  0000  0000  ",
"  S  S  S  S  S  S  ",
"  S  S  S  S  S  S  ",
"P S  S  S  S  S  S  ",2]],[[
"       H   H        ",
"       H   H        ",
"       H   H        ",
"       H   H        ",
"       !!!!!        ",
"      $00000@       ",
"       #####        ",
"                   F",
"00               000",
" S               S  ",
" S               S  ",
"000              S 0",
"  S              S H",
"  S              S 0",
"000000         KKKKK",
"     S         S    ",
"     S         00000",
"     S         S    ",
"     S         S    ",
"  P  S!KKKKKKKKKKKKK"],[
"H H  H              ",
"H H  H              ",
"H H  H              ",
"H H  H              ",
"H H  H              ",
"H H  H              ",
"H H  K              ",
"H H  K              ",
"H H  H              ",
"H H  K              ",
"HFH  K              ",
"000  K  0000        ",
"     #  S  S        ",
"        K  S   !!!! ",
"        K 000 $0000@",
"        K  1   #### ",
"        K  S   S  S ",
"   000000  S   S  S ",
"   S    S  S   S  S ",
"   !!!!!!  S P !KKKK"],[
"        K H H H  H  ",
"        K H H H  H  ",
"        K H H H  H  ",
"F       # H H H  H  ",
"000000  H H H H  !  ",
"     S  H H H 0000@$",
"     S  H H H H  # $",
"     S  H H H H    $",
"     S  K H H H   00",
"     S  K H H H   S ",
"     S  K H H H   S ",
"     S    H 000   S ",
"     S    H       S ",
"00   S    H       S ",
" S   K    !       S ",
" S   K    K       S ",
" S   S    #       S ",
" S   S 0000       S ",
" S   S S  S       S ",
"KKKKKKKKKKKKKKK  PS "],[
"     H    H         ",
"     H    H         ",
"     H    H         ",
"     H    H         ",
"     H    H         ",
"     K!  !K         ",
"     000000         ",
"      #  1          ",
"      H  1          ",
"      K F1         B",
"      0000       000",
"                   S",
"                   S",
"                  00",
"                   S",
"                 ! S",
"                 000",
"                 S  ",
"                 S  ",
"  P  B KKKKKKKKKKKKK"],[
"         H     H H  ",
"         H     H H  ",
"         H     H H  ",
"         H     HFH  ",
"        !!!    000  ",
"       00000    H   ",
"       H   K    H   ",
"       H   K    H   ",
"0000000K   H    H   ",
"    S  K   H    H   ",
"    S  K   K    ! P ",
"    S  H   K    #000",
"    S  0   K     S  ",
"    S            S  ",
"    S      !!    S  ",
"    S     $00@   S  ",
"    S      ##    S  ",
"    S      SS    S  ",
"    S      SS    S  ",
"KKKKKKKKKKKKKKKKKKKK"],[
"           H        ",
"           H        ",
"           H        ",
"           H        ",
"           F        ",
"           1        ",
"     !     K        ",
"   000     K        ",
"   S S     H        ",
"   S S     !        ",
"   S S    $1@       ",
"   S S     1        ",
"B  S S     1    0000",
"00 S S     1    S   ",
" S S S     1    S   ",
" S S S          !   ",
" S S S          0000",
" S S S          S   ",
" S S S          S   ",
" B S!KKKKKKKKKKK! P "],[
"      H   H    H   H",
"      H   H    H   H",
"      F K H    H   H",
"      00000    H   H",
"      H        H   H",
"      H        H   H",
"      H        00000",
"      H         H H ",
"      H         H H ",
"      H    K    000 ",
"      H 0000        ",
"      1 S  S        ",
"        S  S        ",
"   !    S  S        ",
"   000  S  S    P   ",
"   S S  S  S  000   ",
"   S S  S  S  S S   ",
"   S S  S  S  S S   ",
"   S S  S  S  S S   ",
"KKKKKKKKKKKKKKKKKKKK",0],[
"    HH  H H         ",
"    HH  H H         ",
"    HH  H H         ",
"    HH  H H         ",
"    HH  H H         ",
"    !K  H H         ",
"    KK  H H         ",
"F   #H  H H         ",
"00  HH  H H         ",
" S  !K  H H         ",
" S  KK  H H         ",
" S  #   H H  !K     ",
" S      H H  KK     ",
" S      HBH  #S     ",
" S      000  SS     ",
" S           S!     ",
" S           KK  K  ",
" S           K#  K 0",
" S           SS  S S",
" P !KKKKKKKK!SS!KKKK"],[
" H  H H  S   H  H   ",
" H  H H  S   H  H   ",
" H  H H  S   H  H   ",
" H  H H  F   H  H   ",
" H  H H  0   H  H   ",
" H  H H  K   H  H   ",
" H  H H  K   H  H   ",
" H  H H  S   !  !   ",
" H  H H  K  $0000@  ",
" H  H H  K   ####   ",
" H  000  K          ",
" H       K          ",
" H  !!!  S          ",
" H $000@ K          ",
" H  ###  K   P      ",
" 1  S S  S  000     ",
" 1  S S  S  S S     ",
"    S S  S  S S     ",
"    S S  S  S S     ",
"KKKKKKKKKKKKKKKKKKKK"],[
"      HH     H      ",
"      HH     H      ",
"      HH     H      ",
"      HH     H      ",
"      HH     H      ",
"      HH     H    F ",
"      HH     H    00",
"      !H     H    S ",
"      KH     1    S ",
"      00          S ",
"      HH          S ",
"      HH          S ",
" B    HH          S ",
"000   HK          S ",
"  S   HK          S ",
"  S   00     P    S ",
"  S         000   S ",
"  S         S S   S ",
"  S         S S   S ",
"KKKKKKKKKKKKKKKKKKKK",0],[
"     H  H H H  H H  ",
"     H  H H H  H H  ",
"     H  H H H  H H  ",
"     H  H ! H  H H  ",
"     H  000 H  H H  ",
"     K  H H !  H H  ",
"  F  K  H H #  000  ",
" 000 K  H H         ",
" S S K  H H         ",
" S S H  H H         ",
" S S !  000         ",
" S S K   H          ",
" S S K   H          ",
" 0000K   H          ",
" S  SK   H          ",
" S  SK   K          ",
" S  S       $K      ",
" S  S  000  $K      ",
" S 0S  S S  1K      ",
"KKKK!!KKKKKKKKK!  P ",1],[
"  H  H    H         ",
"  H  H    H         ",
"  H  !    H         ",
"  H  K    H         ",
"  H  K    H         ",
"  HF H    H         ",
"  0000    H         ",
"  ####    H   !!!   ",
"     H    H  00000  ",
"     H    H  #####  ",
"     H KK H  S   S  ",
"     H 0K H  S   !!!",
"     H gK 1  S  $000",
"     H SS 1  !   S S",
"     000000  K   S S",
"     ### H   #   S S",
"         K   S   S S",
"         K   K   S S",
"             S   S S",
" P !KKKKK1KKKK!  GGG"],[
"      H        H   H",
"      H        H   H",
"      H        H   H",
"  P   H        H   H",
"00000 H        00000",
"   HS H          #KK",
"   HS H        G    ",
"   KKKK        0    ",
"   0000             ",
"   gS         !!!   ",
"    S         000   ",
" F! S         SKS   ",
" 0000         S#S   ",
" S  S         S S   ",
" S  S         S S   ",
" S  S         S S   ",
" S  S         S S   ",
" S  S         S S   ",
" S  S         S S   ",
"KKKKKKKKKKKKKKKKKKKK",0],[
" H H H   H$1@       ",
" 000 H   H$1@       ",
"     H   H$1@       ",
"     !   H #        ",
"    $1@  H          ",
"    $1@  !          ",
"    $1@ $1@     K F ",
"    $1KKK10000000000",
"    $1@ $1K#########",
"     #  $1@     S   ",
"        $1@     S   ",
"    !   $1@     S   ",
"   $1@   #    K S K ",
"   $1@        K P K ",
"   $1@        00000 ",
"   $1@        S   S ",
"   $1@        S   S ",
"    #         S   S ",
"    S         S   S ",
"KKKKKKKKKKKKKKKKKKKK",2],[
"        H   H   H   ",
"        H F H   H   ",
"        00000  KKK  ",
"          H     #   ",
"          H         ",
"          H         ",
"          H         ",
"          K         ",
"!!  !!    K         ",
"000000    K       B ",
"     S         00000",
"     S         S    ",
"0000 S         S    ",
"   S S         S    ",
"   S S         S    ",
"   S S !!      S    ",
"   S 0000      S    ",
"   S S  S      S    ",
"   S S  S      S    ",
"KKKKKKKKKKKK! PS!KKK"],[
"0000    H    H     H",
" g      000000     H",
"   1    H          H",
"   1    H          H",
" F 1    H    !K!   H",
"0000    H    000   K",
"        H    1##   0",
"        H    1      ",
"        1    1      ",
"        1KK@ 1      ",
"        1    1      ",
"        K    1   K  ",
"        # 1  1G !S  ",
"        ! K  00000  ",
"    P   K K  S   S  ",
"   000  S 1  S   S  ",
"   S S  S 1  S   S  ",
"   S S  S 1  S   S  ",
"   S S  S 1  S   S  ",
"KKKKKKKKKKKKKKKKKKKK"],[
"     #######KKKKKKKK",
"            HH      ",
"            HH      ",
"F     !!    !!      ",
"0000 $11@  $00@     ",
"#### $11@   ##      ",
"S  S $11@           ",
"!!!!!K11K!!!!!!!!!  ",
"000000000000000000@ ",
"######H  H  H#####  ",
"      KKKKKKK       ",
"                    ",
"                    ",
"       !!!!!        ",
"      $00000@       ",
"       #####        ",
"       S 1 S        ",
"       S 1 S        ",
"       S 1 S        ",
"  P  !!!!1!!KKKKKKKK",2],[
"H Hg    H H H   HH  ",
"H H     000 H   HH  ",
"H H1     b  H   HH  ",
"H H1        !   HH  ",
"H H1        #   H000",
"H H1        H   H   ",
"H H1        H   H   ",
"H H1        !!!!!   ",
"H H1        KKKKK   ",
"K K1        #####   ",
"   1     K          ",
"   1     1        G ",
"   1     000     000",
"   1     S S     S  ",
"   1    !KKK     S  ",
" F 1    K# S   !!!!!",
"0001  B S  S   K####",
"S S1 000S  S!  S    ",
"S S1 S SS  000 S    ",
"KKK1KKKKKKKKKKKKK P ",1],[
"        H  H        ",
"        H  H        ",
"        H  H        ",
"        H  H        ",
"        K  H        ",
"    F   K  H        ",
"    0   K  H        ",
"    S   K  K        ",
"    S   K  K !!  !! ",
"    S!  K  K 000000 ",
"   000@ K  K ## H H ",
"    S#  K  K SH H H ",
"    S   K  K S! 000 ",
"    S   #  @ S  H H ",
"    S      @ 0  H H ",
"    000    @ #  H H ",
"    S S      S  H H ",
"    S S      S  H P ",
"    S S      S  000 ",
"!!!!!!!!!!!!!!!!!!!!"],[
"H   H   H H     H   ",
"H   H   H H     H   ",
"0000K   !!!     H   ",
"g   K   ###     H   ",
"  F H           H P ",
"000 H           H000",
"    H           HSH ",
"    KKKKKKKKKKKKKS! ",
"     H  000  H   S# ",
"     H   #   H   S  ",
"     H       H   S  ",
"000  H  !!!  H   S  ",
"  S  KKKKKKKKK   S  ",
"  S              S G",
"  S            00000",
"  S            S S  ",
"  S            S S  ",
"  S            S S  ",
"  S            S S  ",
"KKKKKKKKKKKKKKKKKKKK"],[
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"       !!!!!!!!!    ",
"      1000000000@   ",
"      1KKKKK####    ",
"  KKKK1             ",
"      1             ",
"      1             ",
"      1  !!!!KKKKKKK",
"      1 $00000000000",
"KKKK  1  ###KKKKK###",
"      1             ",
"      1           P ",
"  F   1          000",
" 0000 1    !!!!  S S",
" S  S 1   $0000@ S S",
"KKKKK11KKKKKKKKKKKKK",2],[
"K##################K",
"@ H H      H H     $",
"@ H H      H H     $",
"@ H H      H H     $",
"@ 000      H H     $",
"@ H H      H H     $",
"@ H H      H H     $",
"@ G !!     H H     $",
"@ 0000     H H     $",
"@          !!!     $",
"@          ###     $",
"@     0000@        $",
"@     ## S         $",
"@     S  S    00000K",
"@     S  S    S K g$",
"@     S  S    S   S$",
"@     S  !!   S   F$",
"@     S 000   S K 0$",
"@     S S S   S S S$",
"K P !!!!!!!!!!!!!!!K",1],[
"  H  H    H     H H ",
"  H  H    H     H H ",
"  H  H    H     H H ",
"  H  H    H     K000",
"  H  H    H       H ",
"  H  H    H       ! ",
"  H  H    B       K ",
"  H  H    0       KF",
"  H  H    K       #0",
"  !! H    K         ",
"  0000    H         ",
"          K         ",
"          K         ",
"          K  000    ",
"             S S    ",
"     P       S S    ",
"    000      S S    ",
"    S S      S S    ",
"    S S      S S    ",
"KKKKKKKKKKKKKKKKKKKK"],[
"     H  H  H     H  ",
"     H  H  H     H  ",
"     H  H  H     H  ",
"     H  H  H     H  ",
"     H  H  H     000",
"     H  H  H     g  ",
"     !  F  K        ",
"     K00000K        ",
"     # H H K        ",
"         H #        ",
"        K           ",
"     K00000K        ",
"      S    K        ",
"      S    K        ",
"      S    S        ",
"      S    K        ",
"      S G  K     KK0",
"      000  K       S",
"      S S  S       S",
"KKKKKKKKKKKKKKKK!! P"],[
"       H  H     H   ",
"       H  H     H   ",
"       H  H     H   ",
"       H  H     H   ",
"       H  H     H   ",
"       H  H     H   ",
"       K  H     H   ",
"       H  H     H   ",
"   F   K  H     H   ",
"  000  K  H  !!!H   ",
"  S S     0000000   ",
"  S S      KKK@H#   ",
"  S S      KKK@H    ",
"  S S      00000    ",
"  S S       ####    ",
"  S S               ",
"  P S       000     ",
" 000S       S S     ",
" S SS       S S     ",
"KKKKKKKKKKKKKKKKKKKK",0],[
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"                    ",
"     0000000000     ",
"     S        S     ",
"     S        S     ",
"     S        S     ",
"     S        S     ",
"     S        S     ",
"  0000  0000  0000  ",
"  S  S  S  S  S  S  ",
"  S  S  S  S  S  S  ",
"P S  S  S  S  S  S  ",2]]];
//}
var deaths=[[],[]];
//Functions{
var pointAt=function(x1,y1,x2,y2){
    if(x2-x1===0){
        if(y2<y1){
            return -180;
        }
        else{
            return 0;
        }
    }
    else if(x2<x1){
        var slope=(y2-y1)/(x2-x1);
        return atan(slope)-270;
    }
    else{
        var slope=(y2-y1)/(x2-x1);
        return atan(slope)-90;
    }
};
var spawn=function() {
    for(var i=0; i<20; i++) {
        for(var j=0; j<20; j++) {
            if(levels[diff][level][i][j]==="P") {
                p.x=j*20+10;
                p.y=i*20+15;
                p.xv=0;
                if(p.fin===true) {
                    p.yv=-6;
                }else{
                    p.yv=0;
                }
                p.j=0;
                p.dj=false;
                p.fin=false;
                p.g=0.75;
                p.px=j*20+10;
                p.py=i*20+15;
            }
        }
    }
};
var die=function() {
    p.dx=p.x;
    p.dy=p.y;
    spawn();
    deaths[diff][level]++;
    p.dt=30;
};
var platform=function(x,y,t) {
    image(textures[t],x-10,y-10,20,20);
    for(var i=0; i<=2; i+=0.5) {
    var ppx=(p.x*(2-i)+p.px*i)/2;
    var ppy=(p.y*(2-i)+p.py*i)/2;
    if(ppx>x-15&&ppx<x+15&&ppy>y-15&&ppy<y+15&&p.fin===false) {
        if(dist(ppx,ppy,x,y)<19) {
            if(-pointAt(ppx,ppy,x,y)<45||-pointAt(ppx,ppy,x,y)>315) {
                p.y=y-15;
                if(p.g>0) {
                    p.j=12;
                    p.dj=false;
                    p.kt=2;
                }
                p.yv=0;
                if(p.g<0) {
                    p.j=0;
                }
            }else if(-pointAt(ppx,ppy,x,y)>45&&-pointAt(ppx,ppy,x,y)<135) {
                p.x=x-15;
                p.xv=0;
            }else if(-pointAt(ppx,ppy,x,y)>135&&-pointAt(ppx,ppy,x,y)<225) {
                p.y=y+15;
                if(p.g<0) {
                    p.j=12;
                    p.dj=false;
                    p.kt=2;
                }
                p.yv=0;
                if(p.g>0) {
                    p.j=0;
                }
            }else if(-pointAt(ppx,ppy,x,y)>225&&-pointAt(ppx,ppy,x,y)<315) {
                p.x=x+15;
                p.xv=0;
            }
        }
    }
    }
};
var killer=function(x,y,w,h) {
    fill(255,0,0);
    rect(x-w/2,y-h/2,w,h);
    if(p.x>x-4-w/2&&p.x<x+4+w/2&&p.y>y-4-h/2&&p.y<y+4+h/2&&p.fin===false) {
        die();
    }
};
var drawTree=function(x,y,s,l,col) {
    pushMatrix();
    translate(x,y);
    scale(s);
    fill(col);
    for(var i=0; i<l; i++) {
        triangle(0,i*20,15+i*5,i*15+30+i*6,-15-i*5,i*15+30+i*6);
    }
    fill(100,40,20);
    rect(-5,(l-1)*21+30,10,15);
    popMatrix();
};
var drawCloud=function(x,y,s,S) {
    pushMatrix();
    translate(x,y);
    scale(s);
    fill(255,255,255,100);
    for(var i=0; i<100; i++) {
        var R=sin(i*S+i*(S+i))*12309;
        var D=sqrt(sin(i*S+i*(S+i*i)+S)*64)*5/(1+(abs(R-180)/1000));
        ellipse(sin(R)*D,cos(R)*D,20,20);
    }
    popMatrix();
};
//}
//Textures{
var bgStages=[];
background(255,255,255,0);
fill(240,180,0);
rect(20,0,80,400);
rect(300,0,80,400);
fill(255,200,50);
rect(20,0,20,400);
rect(300,0,20,400);
fill(230,170,0);
rect(80,0,20,400);
rect(360,0,20,400);
fill(240,180,0);
quad(80,20,320,320,320,380,80,80);
quad(320,20,60,320,80,380,320,80);
textures[0]=get(0,0,400,400);
background(255,255,255,0);
fill(150,60,30);
rect(160,0,40,400);
fill(100,50,25);
rect(200,0,40,400);
textures[1]=get(0,0,400,400);
background(255,255,255,0);
fill(120);
rect(0,0,400,60);
rect(0,340,400,60);
fill(80);
rect(0,60,400,280);
textures[2]=get(0,0,400,400);
background(255,255,255,0);
fill(180);
rect(0,0,400,400);
fill(110);
rect(0,20,180,160);
rect(220,20,180,160);
rect(20,220,360,160);
textures[3]=get(0,0,400,400);
background(255,255,255,0);
fill(255,245,0);
rect(20,0,200,100);
rect(0,20,100,360);
rect(20,300,200,100);
rect(140,20,100,360);
rect(200,150,200,100);
rect(340,150,60,210);
rect(260,150,60,190);
fill(255,225,0);
rect(40,20,160,60);
rect(20,40,60,320);
rect(40,320,160,60);
rect(160,40,60,320);
rect(220,170,160,60);
rect(360,170,20,170);
rect(280,170,20,150);
fill(0,0,0,40);
rect(80,100,20,200);
rect(380,150,20,210);
rect(300,250,20,90);
rect(220,20,20,130);
rect(220,230,20,150);
textures[4]=get(0,0,400,400);
background(255,255,255,0);
fill(0,180,0);
rect(0,250,400,150);
for(var i=0; i<5; i++) {
    drawTree(i*80+40,90+sin(i*140+231)*5,2+sin(i*290+123)*0.02,3,color(0,215+sin(i*190)*20,0));
}
bgStages[0]=get(0,0,400,400);
background(255,255,255,0);
fill(0,150,0);
rect(0,250,400,150);
for(var i=0; i<10; i++) {
    drawTree(i*40+20,150+sin(i*140+9741)*25,1.5+sin(i*290+1123)*0.03,3,color(0,215+sin(i*190+2183)*20,0));
}
bgStages[1]=get(0,0,400,400);
background(255,255,255,0);
fill(0,140,0);
rect(0,250,400,150);
for(var i=0; i<20; i++) {
    drawTree(i*20+10,200+sin(i*140+941)*20,1.2+sin(i*290+1163)*0.04,3,color(0,215+sin(i*200+833)*20,0));
}
bgStages[2]=get(0,0,400,400);
background(255,255,255,0);
fill(0,130,0);
rect(0,300,400,100);
for(var i=0; i<32; i++) {
    drawTree(i*12.5+6.25,250+sin(i*140+941)*25,0.9+sin(i*290+1163)*0.05,3,color(0,215+sin(i*200+833)*20,0));
}
bgStages[3]=get(0,0,400,400);
background(255,255,255,0);
fill(150);
beginShape();
for(var i=0; i<=15; i++) {
    vertex(i*26.666,200+sin(i*85)*40);
}
vertex(400,400);
vertex(0,400);
endShape();
bgStages[4]=get(0,0,400,400);
background(255,255,255,0);
fill(130);
beginShape();
for(var i=-1; i<=8; i++) {
    vertex(i*50+25,200+sin(i*74+730)*70+abs(i*i-20)*4);
}
vertex(400,400);
vertex(0,400);
endShape();
fill(225,225,255);
beginShape();
vertex(142,255);
vertex(175,189);
vertex(225,159);
vertex(276,245);
vertex(220,220);
vertex(190,240);
endShape();
bgStages[5]=get(0,0,400,400);
background(255,255,255,0);
fill(255,255,255,100);
bgStages[6]=get(0,0,400,400);
var keyBubble;
background(255,255,255,0);
fill(255);
for(var i=0; i<360; i+=18) {
    ellipse(200+sin(i)*150,200+cos(i)*100,50,50);
}
ellipse(200,200,300,200);
image(textures[4],140,140,120,120);
keyBubble=get(0,0,400,400);
background(255,255,255,0);
for(var i=4; i<=76; i++) {
    for(var j=4; j<=76; j++) {
        var fillCol=275-noise(i/2,j/2,0.3)*80;
        fill(fillCol,fillCol,fillCol,noise(i/6,j/6,0.55)*80-32-max(j-55,0));
        ellipse(i*5,j*5,40,40);
    }
}
var clouds=get(0,0,400,400);
//}
var RELEASE=false;
keyPressed=function() {
    if(keys[keyCode]!==null) {
        keys[keyCode]=true;
    }
};
keyReleased=function() {
    keys[keyCode]=false;
};
mouseReleased=function() {
    RELEASE=true;
};
spawn();
var levelUn=[[],[]];
var times=[[],[]];
var time=0;
var startMillis=0;
for(var j=0; j<levels.length; j++) {
    for(var i=0; i<levels[j].length; i++) {
        levelUn[j][i]=false;
        times[j][i]=999999999999;
        deaths[j][i]=0;
    }
}
levelUn[0][0]=true;
var scroll=[0,0];
var screen="title";
var cutScene=0;
var cutSceneW=[false,false,false];
var CST=0;
var CSV=[0,0,0,0,0,0];
var SCALE=min(width/400,height/400);
var offx=-(width-height)/4;
var offy=(width-height)/4;
draw=function() {
    var MX=mouseX/SCALE+(offx-abs(offx))*1;
    var MY=mouseY/SCALE+(offy-abs(offy))*1;
    var PMY=pmouseY/SCALE+(offy-abs(offy))*1;
    translate(-(offx-abs(offx))/2,-(offy-abs(offy))/2);
    scale(sqrt(SCALE),sqrt(SCALE));
    background(100,200,255);
    cursor(ARROW);
    if(screen==="title") {
    p.x=-9999;
    image(clouds,-150,-150,700,300);
    for(var i=bgStages.length-1; i>=0; i--) {
        var off=0;
        if(i>3) {
            off+=100;
        }
        image(bgStages[i],0,2*(500/(i*i+5))-(i*0.9+(i)/10)*50+off);
    }
    image(textures[0],0,0);
    image(textures[1],25,0,20,65);
    image(textures[1],355,0,20,52);
    image(textures[1],130,90,20,40);
    image(textures[1],250,97,20,40);
    textSize(70);
    textAlign(CENTER,CENTER);
    fill(0);
    pushMatrix();
    translate(200,80);
    rotate(-3);
    text("SCAFFOLD",0,0);
    popMatrix();
    textSize(50);
    pushMatrix();
    translate(200,150);
    rotate(3);
    text("CLIMB",0,0);
    popMatrix();
    textSize(10);
    text("(One of the hardest games on KA)",200,5);
    var buttons=["PLAY","EXPORT","IMPORT","MORE"];
    var screens=["checkScene1","export","import","more"];
    textSize(25);
    for(var i=0; i<4; i++) {
        pushMatrix();
        translate(i*100,350-1/max((dist(MX,MY/4+300,i*100+50.1,400)/3000),0.01));
        image(textures[2],0,0,100,20);
        for(var j=0; j<10; j++) {
            image(textures[0],0,20+j*20,20,20);
            image(textures[0],80,20+j*20,20,20);
        }
        text(buttons[i],50,-9);
        popMatrix();
        if(MX>i*100&&MX<i*100+100&&MY>330-1/max((dist(MX,MY/4+300,i*100+50.1,400)/3000),0.01)) {
            cursor("pointer");
            if(RELEASE) {
                screen=screens[i];
                RELEASE=false;
            }
        }
    }
    fill(255,0,0);
    rect(0,380,400,20);
    }
    if(screen==="export") {
        println("[["+deaths[0]+"],["+deaths[1]+"]],[["+levelUn[0]+"],["+levelUn[1]+"]],[["+times[0]+"],["+times[1]+"]],["+cutSceneW+"]");
        screen="title";
    }
    if(screen==="import") {
        if(saveCode.length===4) {
            deaths=saveCode[0];
            levelUn=saveCode[1];
            times=saveCode[2];
            cutSceneW=saveCode[3];
        }
        screen="title";
    }
    if(screen==="more") {
    p.x=-9999;
    image(clouds,-150,-150,700,300);
    for(var i=bgStages.length-1; i>=0; i--) {
        var off=0;
        if(i>3) {
            off+=100;
        }
        image(bgStages[i],0,2*(500/(i*i+5))-(i*0.9+(i)/10)*50+off);
    }
    image(textures[0],0,0);
    var cutSceneInfo=[["0",[-300,0,160,0,0,0]],["1",[0,0,0,10967,7.14285714,0]],["2",[0,0,0,0,0,0]]];
    textSize(18);
    for(var i=0; i<cutSceneInfo.length; i++) {
        pushMatrix();
        translate(i*100,350-1/max((dist(MX,MY/4+300,i*100+50.1,400)/3000),0.01));
        image(textures[2],0,0,100,20);
        for(var j=0; j<10; j++) {
            image(textures[0],0,20+j*20,20,20);
            image(textures[0],80,20+j*20,20,20);
        }
        text("CutScene "+(i+1),50,-6);
        popMatrix();
        if(MX>i*100&&MX<i*100+100&&MY>330-1/max((dist(MX,MY/4+300,i*100+50.1,400)/3000),0.01)&&cutSceneW[i]===true) {
            cursor("pointer");
            if(RELEASE) {
                CST=0;
                CSV=cutSceneInfo[i][1];
                cutScene=cutSceneInfo[i][0];
                screen="cutScene";
                RELEASE=false;
            }
        }
    }
    fill(255,0,0);
    rect(0,380,400,20);
    fill(255,0,0,150);
    rect(250,0,150,25);
    if(MX>250&&MY<25) {
        cursor("pointer");
        fill(255,0,0);
        rect(250,0,150,25);
        if(RELEASE) {
            screen="title";
        }
    }
    fill(0);
    textSize(22);
    text("Back",325,12.5);
    }
    if(screen==="levels") {
    p.x=-9999;
    image(clouds,-150,-150,700,300);
    for(var i=bgStages.length-1; i>=0; i--) {
        var off=0;
        if(i>3) {
            off+=100;
        }
        image(bgStages[i],0,scroll[0]/440*(500/(i*i+5))-(i*0.9+(i)/10)*50+off);
    }
    for(var k=max(0,floor(scroll[0]/440)-1); k<min(levels[diff].length-1,ceil(scroll[0]/440)+2); k++) {
    pushMatrix();
    scale(0.6);
    translate(-50-sqrt(abs(0-(k*440-scroll[0]))*50),-k*440+scroll[0]+130);
    image(textures[2],0,400,420,20);
    image(textures[2],0,-20,420,20);
    for(var i=0; i<20; i++) {
        image(textures[0],400,i*20,20,20);
    }
    for(var i=0; i<20; i++) {
        for(var j=0; j<20; j++) {
            switch(levels[diff][k][i][j]) {
                case "S":
                image(textures[0],j*20,i*20,20,20);
                if(i<19) {
                    if(levels[diff][k][i+1][j]==="P"||levels[diff][k][i+1][j]==="!"||levels[diff][k][i+1][j]==="B"||levels[diff][k][i+1][j]==="F"||levels[diff][k][i+1][j]==="G"||levels[diff][k][i+1][j]==="@"||levels[diff][k][i+1][j]==="$") {
                        image(textures[0],j*20,i*20+20,20,20);
                    }
                }
                if(i>0) {
                    if(levels[diff][k][i-1][j]==="#"||levels[diff][k][i-1][j]==="g"||levels[diff][k][i-1][j]==="b"||levels[diff][k][i-1][j]==="@"||levels[diff][k][i-1][j]==="$") {
                        image(textures[0],j*20,i*20-20,20,20);
                    }
                }
                break;
                case "H":
                image(textures[1],j*20,i*20,20,20);
                if(i<19) {
                    if(levels[diff][k][i+1][j]==="P"||levels[diff][k][i+1][j]==="!"||levels[diff][k][i+1][j]==="B"||levels[diff][k][i+1][j]==="F"||levels[diff][k][i+1][j]==="G"||levels[diff][k][i+1][j]==="@"||levels[diff][k][i+1][j]==="$") {
                        image(textures[1],j*20,i*20+20,20,20);
                    }
                }
                if(i>0) {
                    if(levels[diff][k][i-1][j]==="#"||levels[diff][k][i-1][j]==="g"||levels[diff][k][i-1][j]==="b"||levels[diff][k][i-1][j]==="@"||levels[diff][k][i-1][j]==="$") {
                        image(textures[1],j*20,i*20-20,20,20);
                    }
                }
                break;
            }
        }
    }
    for(var i=0; i<20; i++) {
        for(var j=0; j<20; j++) {
            switch(levels[diff][k][i][j]) {
                case "0":
                platform(j*20+10,i*20+10,2);
                break;
                case "1":
                platform(j*20+10,i*20+10,3);
                break;
                case "F":
                fill(200,0,255);
                rect(j*20,i*20+10,20,7);
                fill(100);
                rect(j*20+5,i*20+17,10,3);
                if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&&p.g>0) {
                    p.yv=-sqrt(i*20+40)*1.3;
                    p.fin=true;
                }
                break;
                case "B":
                fill(255,255,0);
                rect(j*20,i*20+10,20,7);
                fill(100);
                rect(j*20+5,i*20+17,10,3);
                if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&p.g>0) {
                    p.yv=-13;
                    p.dj=false;
                }
                break;
                case "b":
                fill(255,255,0);
                rect(j*20,i*20+3,20,7);
                fill(100);
                rect(j*20+5,i*20,10,3);
                if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20-5&&p.y<i*20+15&&p.g<0) {
                    p.yv=13;
                    p.dj=false;
                }
                break;
                case "G":
                fill(0,255,255);
                rect(j*20,i*20+10,20,7);
                fill(100);
                rect(j*20+5,i*20+17,10,3);
                if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&&p.g>0) {
                    p.g=-0.75;
                    p.yv=-8;
                    p.dj=false;
                }
                break;
                case "g":
                fill(0,255,255);
                rect(j*20,i*20+3,20,7);
                fill(100);
                rect(j*20+5,i*20,10,3);
                if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20-5&&p.y<i*20+15&&p.g<0) {
                    p.g=0.75;
                    p.yv=8;
                    p.dj=false;
                }
                break;
            }
        }
    }
    for(var i=0; i<20; i++) {
        for(var j=0; j<20; j++) {
            switch(levels[diff][k][i][j]) {
                case "K":
                killer(j*20+10,i*20+10,20,20);
                break;
                case "!":
                killer(j*20+10,i*20+15,20,10);
                break;
                case "#":
                killer(j*20+10,i*20+5,20,10);
                break;
                case "@":
                killer(j*20+5,i*20+10,10,20);
                break;
                case "$":
                killer(j*20+15,i*20+10,10,20);
                break;
            }
        }
    }
    if(levelUn[diff][k]===false) {
        fill(0,0,0,150);
        rect(0,-20,420,440);
        fill(0);
        for(var i=-90; i<=90; i++) {
            ellipse(230+sin(i)*70,200-cos(i)*100,40,40);
        }
        rect(120,200,220,120);
    }
    fill(0);
    textSize(50);
    textAlign(CENTER,CENTER);
    pushMatrix();
    translate(440,200);
    rotate(90);
    if(diff===0) {
        text("Level "+(k+1),0,0);
    }else{
        text("Hard Level "+(k+1),0,0);
    }
    popMatrix();
    popMatrix();
    if(round(scroll[0]/440)===k&&abs(scroll[1])<10&&!mouseIsPressed&&!keys[38]&&!keys[40]) {
        scroll[1]+=(round(scroll[0]/440)*440-scroll[0])/10;
        scroll[1]/=1.1;
    }
    }
    if(MX<200) {
        cursor("grab");
        if(mouseIsPressed) {
            cursor("grabbing");
            if(abs(MY-PMY)<abs(scroll[1])) {
                scroll[1]+=((MY-PMY)*2-scroll[1])/5;
            }else{
                scroll[1]+=((MY-PMY)*2-scroll[1])/1.1;
            }
        }
    }
    if(keys[38]) {
        scroll[1]+=2;
    }
    if(keys[40]) {
        scroll[1]-=2;
    }
    scroll[0]+=scroll[1];
    scroll[1]/=1.05;
    if(scroll[0]<0) {
        scroll[0]=0;
        scroll[1]*=-0.2;
    }
    if(scroll[0]>(levels[diff].length-2)*440) {
        scroll[0]=(levels[diff].length-2)*440;
        scroll[1]*=-0.2;
    }
    if(levelUn[diff][round(scroll[0]/440)]===true) {
        fill(255,0,0,150);
    }else{
        fill(100,100,100,150);
    }
    rect(200,350,200,50);
    if(MX>200&&MY>350) {
        cursor("pointer");
        if(levelUn[diff][round(scroll[0]/440)]===true) {
            fill(255,0,0);
        }else{
            fill(100);
        }
        rect(200,350,200,50);
        if(RELEASE&&levelUn[diff][round(scroll[0]/440)]===true) {
            level=round(scroll[0]/440);
            screen="game";
            spawn();
            startMillis=millis();
        }
    }
    fill(255,0,0,150);
    rect(250,50,150,25);
    if(MX>250&&MY>50&&MY<75) {
        cursor("pointer");
        fill(255,0,0);
        rect(250,50,150,25);
        if(RELEASE) {
            screen="title";
        }
    }
    fill(0);
    textSize(22);
    text("Back",325,62.5);
    setText();
    if(times[diff][round(scroll[0]/440)]===999999999999) {
        addText("No Best Time");
    }else{
        addText("Best: ");
        addTime(times[diff][round(scroll[0]/440)],1000);
    }
    displayText(320,200);
    text("Deaths: "+deaths[diff][round(scroll[0]/440)],320,220);
    if(times[diff].sum()<999999999999) {
        setText();
        addText("Total: ");
        addTime(times[diff].sum(),1000);
        displayText(320,300);
    }
    text("Deaths: "+deaths[diff].sum(),320,320);
    textSize(45);
    text("PLAY!",300,375);
    if(diff===0) {
        fill(255,0,0);
    }else{
        fill(100);
    }
    rect(250,0,75,50);
    if(diff===1) {
        fill(255,0,0);
    }else{
        fill(100);
    }
    rect(325,0,75,50);
    if(MX>250&&MY<50) {
        cursor("pointer");
        if(RELEASE&&levelUn[1][0]===true) {
            if(diff===0) {
                diff=1;
            }else{
                diff=0;
            }
        }
    }
    fill(0);
    textSize(24);
    text("EASY",287.5,25);
    if(levelUn[1][0]===false) {
        fill(0);
        for(var i=-90; i<=90; i++) {
            ellipse(362.5+sin(i)*70/10,25-cos(i)*100/10,4,4);
        }
        rect(351.5,25,22,12);
    }else{
        text("HARD",362.5,25);
    }
    }
    if(screen==="game") {
    image(clouds,-150,-150,700,300);
    for(var i=bgStages.length-1; i>=0; i--) {
        var off=0;
        if(i>3) {
            off+=100;
        }
        image(bgStages[i],0,level*(500/(i*i+5))-(i*0.9+(i)/10)*50+off);
    }
    for(var i=0; i<20; i++) {
        for(var j=0; j<20; j++) {
            switch(levels[diff][level][i][j]) {
                case "S":
                image(textures[0],j*20,i*20,20,20);
                if(i<19) {
                    if(levels[diff][level][i+1][j]==="P"||levels[diff][level][i+1][j]==="!"||levels[diff][level][i+1][j]==="B"||levels[diff][level][i+1][j]==="F"||levels[diff][level][i+1][j]==="G"||levels[diff][level][i+1][j]==="@"||levels[diff][level][i+1][j]==="$") {
                        image(textures[0],j*20,i*20+20,20,20);
                    }
                }
                if(i>0) {
                    if(levels[diff][level][i-1][j]==="#"||levels[diff][level][i-1][j]==="g"||levels[diff][level][i-1][j]==="b"||levels[diff][level][i-1][j]==="@"||levels[diff][level][i-1][j]==="$") {
                        image(textures[0],j*20,i*20-20,20,20);
                    }
                }
                break;
                case "H":
                image(textures[1],j*20,i*20,20,20);
                if(i<19) {
                    if(levels[diff][level][i+1][j]==="P"||levels[diff][level][i+1][j]==="!"||levels[diff][level][i+1][j]==="B"||levels[diff][level][i+1][j]==="F"||levels[diff][level][i+1][j]==="G") {
                        image(textures[1],j*20,i*20+20,20,20);
                    }
                }
                if(i>0) {
                    if(levels[diff][level][i-1][j]==="#"||levels[diff][level][i-1][j]==="g"||levels[diff][level][i-1][j]==="b") {
                        image(textures[1],j*20,i*20-20,20,20);
                    }
                }
                break;
            }
        }
    }
    if(diff===0&&level===0) {
        fill(225,225,225,150);
        rect(0,0,400,50);
        fill(0,0,0,225);
        textAlign(CENTER,CENTER);
        textSize(20);
        text("Arrow keys or WASD to move.",175,15);
        text("Jump while in the air to double jump.",175,35);
    }
    if(p.dt<=0) {
    fill(255,0,255);
    pushMatrix();
    translate(p.x,p.y);
    if(abs(p.xv)>0.1) {
        quad(-5,-5+p.yv*-0.05*p.xv,-5,5+p.yv*-0.05*p.xv,5,5-p.yv*-0.05*p.xv,5,-5-p.yv*-0.05*p.xv);
    }else{
        rect(-5,-5,10,10);
    }
    popMatrix();
    
    if(keys[39]||keys[68]) {
        if(p.yv===0) {
            p.xv+=0.8;
        }else{
            p.xv+=0.4;
        }
    }
    if(keys[37]||keys[65]) {
        if(p.yv===0) {
            p.xv-=0.8;
        }else{
            p.xv-=0.4;
        }
    }
    var swJ=false;
    if(levels[diff][level].length===21) {
        if(levels[diff][level][20]===2) {
            swJ=true;
        }
    }
    if(swJ===false) {
    if((keys[38]||keys[87])&&p.j>0) {
        p.yv=(-4.1-(p.j/12))*(p.g/0.75);
        p.j--;
    }else if(p.kt<0) {
        if(keys[38]!==true&&keys[87]!==true&&p.yv!==0&&p.dj!==null) {
            p.dj=true;
        }
        p.j=-1;
    }
    p.kt--;
    if((keys[38]||keys[87])&&p.dj===true) {
        p.yv=-7*(p.g/0.75);
        p.dj=null;
    }
    }else{
        if(keys[38]||keys[87]) {
            p.g*=-1;
            if(keys[38]) {
                keys[38]=null;
            }else{
                keys[87]=null;
            }
        }
    }
    if(p.yv===0) {
        p.xv/=1.15;
    }else{
        p.xv/=1.075;
    }
    p.px=p.x;
    p.py=p.y;
    p.x+=p.xv;
    p.y+=p.yv;
    p.yv+=p.g;
    }else{
    p.dt-=20/sqrt(dist(p.dx,p.dy,p.x,p.y));
    }
    if(p.g>0) {
        if(p.yv>0) {
            p.yv/=1.05;
        }
    }else{
        if(p.yv<0) {
            p.yv/=1.05;
        }
    }
    if(p.y>395) {
        p.y=395;
        p.yv=0;
        p.j=12;
        p.dj=false;
    }
    if(p.x>395) {
        p.x=395;
        p.xv=0;
    }
    if(p.x<5) {
        p.x=5;
        p.xv=0;
    }
    for(var i=0; i<20; i++) {
        for(var j=0; j<20; j++) {
            switch(levels[diff][level][i][j]) {
                case "0":
                platform(j*20+10,i*20+10,2);
                break;
                case "1":
                platform(j*20+10,i*20+10,3);
                break;
                case "F":
                fill(200,0,255);
                rect(j*20,i*20+10,20,7);
                fill(100);
                rect(j*20+5,i*20+17,10,3);
                if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&&p.g>0) {
                    p.yv=-sqrt(i*20+40)*1.3;
                    p.fin=true;
                    scroll[0]+=440;
                    levelUn[diff][level+1]=true;
                }
                break;
                case "B":
                fill(255,255,0);
                rect(j*20,i*20+10,20,7);
                fill(100);
                rect(j*20+5,i*20+17,10,3);
                if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&p.g>0) {
                    p.yv=-13;
                    p.dj=false;
                }
                break;
                case "b":
                fill(255,255,0);
                rect(j*20,i*20+3,20,7);
                fill(100);
                rect(j*20+5,i*20,10,3);
                if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20-5&&p.y<i*20+15&&p.g<0) {
                    p.yv=13;
                    p.dj=false;
                }
                break;
                case "G":
                fill(0,255,255);
                rect(j*20,i*20+10,20,7);
                fill(100);
                rect(j*20+5,i*20+17,10,3);
                if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&&p.g>0) {
                    p.g=-0.75;
                    p.yv=-8;
                    p.y--;
                    p.dj=false;
                }
                break;
                case "g":
                fill(0,255,255);
                rect(j*20,i*20+3,20,7);
                fill(100);
                rect(j*20+5,i*20,10,3);
                if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20-5&&p.y<i*20+15&&p.g<0) {
                    p.g=0.75;
                    p.yv=8;
                    p.y++;
                    p.dj=false;
                }
                break;
            }
        }
    }
    for(var i=0; i<20; i++) {
        for(var j=0; j<20; j++) {
            switch(levels[diff][level][i][j]) {
                case "K":
                killer(j*20+10,i*20+10,20,20);
                break;
                case "!":
                killer(j*20+10,i*20+15,20,10);
                break;
                case "#":
                killer(j*20+10,i*20+5,20,10);
                break;
                case "@":
                killer(j*20+5,i*20+10,10,20);
                break;
                case "$":
                killer(j*20+15,i*20+10,10,20);
                break;
            }
        }
    }
    if(p.dt>0) {
    fill(255,0,255);
    for(var i=0; i<10; i++) {
        fill(255,0,255,255-i*25.5);
        ellipse(p.x-(p.x-p.dx)*sin(p.dt*3+i),p.y-(p.y-p.dy)*sin(p.dt*3+i),10-i,10-i);
    }
    }
    if(level===levels[diff].length-1) {
        image(textures[4],190,topKey.y-10,20,20);
        topKey.y+=topKey.yv;
        if(p.y>250) {
            topKey.yv+=p.g;
        }else{
            topKey.yv+=-abs(p.g);
        }
        if(topKey.y>190) {
            topKey.y=190;
            topKey.yv*=-0.5;
            if(topKey.yv>-1.5) {
                topKey.yv=0;
            }
        }
        if(topKey.y<-20) {
            topKey.y=190;
            topKey.yv=0;
            levelUn[1][0]=true;
            scroll[0]=0;
            if(cutSceneW[1]===false&&diff===0) {
                screen="cutScene";
                cutScene=1;
                CST=0;
                CSV=[0,0,0,10967,7.14285714,0];
                cutSceneW[1]=true;
            }else if(cutSceneW[2]===false&&diff===1) {
                screen="cutScene";
                cutScene=2;
                CST=0;
                CSV=[0,0,0,0,0,0];
                cutSceneW[2]=true;
            }else{
                screen="levels";
            }
            diff=1;
        }
    }
    if(p.y<-100&&p.fin===false) {
        die();
    }
    if(levels[diff][level].length===21) {
        if(levels[diff][level][20]===0) {
            p.dj=null;
        }else if(levels[diff][level][20]===1) {
            if(p.yv===0) {
                p.xv/=1.15;
            }else{
                p.xv/=1.075;
            }
        }
        fill(225,225,225,150);
        rect(0,0,400,50);
        fill(0,0,0,225);
        textAlign(CENTER,CENTER);
        textSize(30);
        text("Rule: "+rules[levels[diff][level][20]],175,25);
    }
    if(p.y<-5&&p.fin===true&&p.yv>0) {
        times[diff][level]=min(times[diff][level],time-startMillis);
        level++;
        spawn();
        startMillis=millis();
    }
    fill(255,0,0,150);
    rect(350,0,50,50);
    if(MX>350&&MY<50) {
        cursor("pointer");
        fill(255,0,0);
        rect(350,0,50,50);
        if(RELEASE) {
            screen="levels";
        }
    }
    fill(0);
    for(var i=-15; i<=15; i++) {
        ellipse(375+i,25+i,5,5);
        ellipse(375+i,25-i,5,5);
    }
    textSize(25);
    textAlign(RIGHT,CENTER);
    setText();
    addTime(time-startMillis,1000);
    displayText(395,60);
    if(p.fin===false) {
        time=millis();
    }
    }
    if(screen==="checkScene1") {
        CSV=[-300,0,160,0,0,0];
        CST=0;
        cutScene=0;
        if(cutSceneW[cutScene]===false) {
            screen="cutScene";
            cutSceneW[cutScene]=true;
        }else{
            screen="levels";
        }
    }
    if(screen==="cutScene") {
    p.x=-9999;
    if(cutScene===0||cutScene==="0") {
        for(var i=bgStages.length-1; i>=0; i--) {
            var off=0;
            if(i>3) {
                off+=100;
            }
            image(bgStages[i],0,CSV[0]/440*(500/(i*i+5))-(i*0.9+(i)/10)*50+off);
        }
        for(var k=max(0,floor(CSV[0]/440)-1); k<min(levels[diff].length,ceil(CSV[0]/440)+2); k++) {
        pushMatrix();
        scale(0.7);
        translate(85,-k*440+CSV[0]+130);
        image(textures[2],-20,400,440,20);
        image(textures[2],-20,-20,440,20);
        for(var i=0; i<20; i++) {
            image(textures[0],400,i*20,20,20);
            image(textures[0],-20,i*20,20,20);
        }
        for(var i=0; i<20; i++) {
            for(var j=0; j<20; j++) {
                switch(levels[0][k][i][j]) {
                    case "S":
                    image(textures[0],j*20,i*20,20,20);
                    if(i<19) {
                        if(levels[0][k][i+1][j]==="P"||levels[0][k][i+1][j]==="!"||levels[0][k][i+1][j]==="B"||levels[0][k][i+1][j]==="F"||levels[0][k][i+1][j]==="G"||levels[0][k][i+1][j]==="@"||levels[0][k][i+1][j]==="$") {
                            image(textures[0],j*20,i*20+20,20,20);
                        }
                    }
                    if(i>0) {
                        if(levels[0][k][i-1][j]==="#"||levels[0][k][i-1][j]==="g"||levels[0][k][i-1][j]==="b"||levels[0][k][i-1][j]==="@"||levels[0][k][i-1][j]==="$") {
                            image(textures[0],j*20,i*20-20,20,20);
                        }
                    }
                    break;
                    case "H":
                    image(textures[1],j*20,i*20,20,20);
                    if(i<19) {
                        if(levels[0][k][i+1][j]==="P"||levels[0][k][i+1][j]==="!"||levels[0][k][i+1][j]==="B"||levels[0][k][i+1][j]==="F"||levels[0][k][i+1][j]==="G"||levels[0][k][i+1][j]==="@"||levels[0][k][i+1][j]==="$") {
                            image(textures[1],j*20,i*20+20,20,20);
                        }
                    }
                    if(i>0) {
                        if(levels[0][k][i-1][j]==="#"||levels[0][k][i-1][j]==="g"||levels[0][k][i-1][j]==="b"||levels[0][k][i-1][j]==="@"||levels[0][k][i-1][j]==="$") {
                            image(textures[1],j*20,i*20-20,20,20);
                        }
                    }
                    break;
                }
            }
        }
        for(var i=0; i<20; i++) {
            for(var j=0; j<20; j++) {
                switch(levels[0][k][i][j]) {
                    case "0":
                    platform(j*20+10,i*20+10,2);
                    break;
                    case "1":
                    platform(j*20+10,i*20+10,3);
                    break;
                    case "F":
                    fill(200,0,255);
                    rect(j*20,i*20+10,20,7);
                    fill(100);
                    rect(j*20+5,i*20+17,10,3);
                    if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&&p.g>0) {
                        p.yv=-sqrt(i*20+40)*1.3;
                        p.fin=true;
                    }
                    break;
                    case "B":
                    fill(255,255,0);
                    rect(j*20,i*20+10,20,7);
                    fill(100);
                    rect(j*20+5,i*20+17,10,3);
                    if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&p.g>0) {
                        p.yv=-13;
                        p.dj=false;
                    }
                    break;
                    case "b":
                    fill(255,255,0);
                    rect(j*20,i*20+3,20,7);
                    fill(100);
                    rect(j*20+5,i*20,10,3);
                    if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20-5&&p.y<i*20+15&&p.g<0) {
                        p.yv=13;
                        p.dj=false;
                    }
                    break;
                    case "G":
                    fill(0,255,255);
                    rect(j*20,i*20+10,20,7);
                    fill(100);
                    rect(j*20+5,i*20+17,10,3);
                    if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&&p.g>0) {
                        p.g=-0.75;
                        p.yv=-8;
                        p.dj=false;
                    }
                    break;
                    case "g":
                    fill(0,255,255);
                    rect(j*20,i*20+3,20,7);
                    fill(100);
                    rect(j*20+5,i*20,10,3);
                    if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20-5&&p.y<i*20+15&&p.g<0) {
                        p.g=0.75;
                        p.yv=8;
                        p.dj=false;
                    }
                    break;
                }
            }
        }
        for(var i=0; i<20; i++) {
            for(var j=0; j<20; j++) {
                switch(levels[0][k][i][j]) {
                    case "K":
                    killer(j*20+10,i*20+10,20,20);
                    break;
                    case "!":
                    killer(j*20+10,i*20+15,20,10);
                    break;
                    case "#":
                    killer(j*20+10,i*20+5,20,10);
                    break;
                    case "@":
                    killer(j*20+5,i*20+10,10,20);
                    break;
                    case "$":
                    killer(j*20+15,i*20+10,10,20);
                    break;
                }
            }
        }
        if(k===levels[diff].length-1) {
            image(textures[4],190,180,20,20);
            for(var i=0; i<CSV[3]; i+=5) {
                fill(255,0,0,120);
                ellipse(192.5+sin(i)*30+10*noise(i/2,0.111),187.5-cos(i)*30+10*noise(i/2,0.111),10,10);
            }
        }
        popMatrix();
        }
        pushMatrix();
        scale(0.7);
        translate(85,CSV[0]+130);
        fill(0,200,0);
        quad(-20,420,420,420,1400,1000,-1000,1000);
        fill(200,160,80);
        beginShape();
        for(var i=-100; i<100; i++) {
            vertex(200+i*4,500+noise(i/25,0.1)*90);
        }
        for(var i=100; i>-100; i--) {
            vertex(200+i*5,650+noise(i/25,0.2)*100);
        }
        endShape();
        pushMatrix();
        translate(CSV[4],0);
        for(var i=0; i<3; i++) {
            var Is=[0,2,1];
            fill(255*(abs(sin(CSV[2]+Is[i]*90+45))/2+0.5),0,255*(abs(sin(CSV[2]+Is[i]*90+45))/2+0.5));
            quad(25+sin(CSV[2]+Is[i]*90)*30,575-cos(CSV[2]+Is[i]*90)*12,25+sin(CSV[2]+Is[i]*90-90)*30,575-cos(CSV[2]+Is[i]*90-90)*12,25+sin(CSV[2]+Is[i]*90-90)*30,575+60/sqrt(2)-cos(CSV[2]+Is[i]*90-90)*12,25+sin(CSV[2]+Is[i]*90)*30,575+60/sqrt(2)-cos(CSV[2]+Is[i]*90)*12);
        }
        fill(240,0,240);
        quad(25+sin(CSV[2]+0)*30,575-cos(CSV[2]+0)*12,25+sin(CSV[2]+90)*30,575-cos(CSV[2]+90)*12,25+sin(CSV[2]+180)*30,575-cos(CSV[2]+180)*12,25+sin(CSV[2]+270)*30,575-cos(CSV[2]+270)*12);
        popMatrix();
        fill(220);
        beginShape();
        vertex(260,585);
        vertex(270,580);
        vertex(310,575);
        vertex(330,550);
        vertex(360,545);
        vertex(380,545);
        vertex(400,555);
        vertex(410,570);
        vertex(440,580);
        vertex(445,585);
        vertex(450,610);
        vertex(260,610);
        vertex(255,605);
        endShape();
        fill(70,70,100);
        beginShape();
        vertex(315,580);
        vertex(332,556);
        vertex(360,552);
        vertex(378,552);
        vertex(395,560);
        vertex(405,575);
        vertex(355,580);
        endShape();
        fill(40);
        ellipse(300,608,30,30);
        ellipse(400,608,30,30);
        for(var i=1.3; i<4; i++) {
            fill(255,255,255,(CSV[5]-i*10)*50);
            ellipse(200-i*30,590-i*30,10+i*5,10+i*5);
        }
        if(CSV[5]>43) {
            image(keyBubble,-70,320,200,200);
        }
        popMatrix();
        if(CST<20) {
           fill(0,0,0,255-CST*12);
           rect(0,0,400,400);
        }
        if(CST<40) {
            CSV[4]+=3;
        }else{
            CSV[4]+=(175-CSV[4])/15;
        }
        if(CST>80&&CST<130) {
            CSV[5]++;
        }else if(CST>250) {
            CSV[5]--;
        }
        if(CST>300&&CST<350) {
            CSV[2]-=(CST-300)/20;
        }else if(CST>300) {
            CSV[2]+=(45-CSV[2])/20;
        }
        if(CST>400&&CST<691) {
            CSV[1]+=0.2;
        }else if(CST>400&&CST<786) {
            CSV[1]-=0.6;
        }else if(CST>=787) {
            CSV[1]/=1.026;
        }
        CSV[0]+=CSV[1];
        if(CST>1000) {
            CSV[3]+=(360-CSV[3])/10;
        }
        if(CST>1030) {
            fill(0,0,0,(CST-1200)*2);
            rect(0,0,400,400);
        }
        if(CST>1330) {
            if(cutScene===0) {
                screen="levels";
            }else{
                screen="more";
            }
        }
    }else if(cutScene===1||cutScene==="1") {
        var dir=pointAt(20,0,0,CSV[0]);
        if(CST>250&&CST<430) {
            dir=-90;
        }
        if(CST>=430&&CST<520) {
            dir-=(CST-520);
        }
        if((CST<250||CST>520)&&CST<680) {
            image(clouds,-150,-150,700,700*cos(dir)/1.75+300);
        }else if(CST<680) {
            image(clouds,-150,-150,700,700);
        }else{
            image(clouds,-150,-150,700,300);
        }
        if(CST<800) {
        pushMatrix();
        if(CST<250) {
            translate(500,500);
        }else if(CST<430) {
            translate(300*sin(CSV[1])*sqrt(2)+200,-300*cos(CSV[1])*sqrt(2)+200);
        }else{
            translate(-100,-100);
        }
        rotate(CSV[1]);
        for(var i=0; i<17; i++) {
            image(textures[0],-10,-10+i*25,25,25);
        }
        fill(80);
        ellipse(0,300*sqrt(2),80,80);
        fill(100);
        ellipse(0,300*sqrt(2),60,60);
        popMatrix();
        pushMatrix();
        translate(200,200);
        scale(1-CSV[0]/200);
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(-25,-25*sin(dir),10,10*cos(dir));
        image(textures[4],-50,-50*sin(dir),100,100*sin(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(-45,50*sin(dir),50,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(-50,45*sin(dir),5,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(5,45*sin(dir),5,10*cos(dir));
        fill(0,0,0,40);
        rect(5,45*sin(dir),5,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(10,12.5*sin(dir),5,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(15,35*sin(dir),15,10*cos(dir));
        fill(0,0,0,40);
        rect(25,35*sin(dir),5,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(30,12.5*sin(dir),5,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(35,40*sin(dir),15,10*cos(dir));
        fill(0,0,0,40);
        rect(45,40*sin(dir),5,10*cos(dir));
        popMatrix();
        }else{
        pushMatrix();
        translate(400,400);
        scale(CSV[4]);
        translate(-200/CSV[4]-200,-200/CSV[4]-200);
        for(var i=bgStages.length-1; i>=0; i--) {
            var off=0;
            if(i>3) {
                off+=100;
            }
            image(bgStages[i],0,CSV[3]/440*(500/(i*i+5))-(i*0.9+(i)/10)*50+off);
        }
        for(var k=max(0,floor(CSV[3]/440)-1); k<min(levels[diff].length,ceil(CSV[3]/440)+2); k++) {
        pushMatrix();
        scale(0.7);
        translate(85,-k*440+CSV[3]+130);
        image(textures[2],-20,400,440,20);
        image(textures[2],-20,-20,440,20);
        for(var i=0; i<20; i++) {
            image(textures[0],400,i*20,20,20);
            image(textures[0],-20,i*20,20,20);
        }
        for(var i=0; i<20; i++) {
            for(var j=0; j<20; j++) {
                switch(levels[1][k][i][j]) {
                    case "S":
                    image(textures[0],j*20,i*20,20,20);
                    if(i<19) {
                        if(levels[1][k][i+1][j]==="P"||levels[1][k][i+1][j]==="!"||levels[1][k][i+1][j]==="B"||levels[1][k][i+1][j]==="F"||levels[1][k][i+1][j]==="G"||levels[1][k][i+1][j]==="@"||levels[1][k][i+1][j]==="$") {
                            image(textures[0],j*20,i*20+20,20,20);
                        }
                    }
                    if(i>0) {
                        if(levels[1][k][i-1][j]==="#"||levels[1][k][i-1][j]==="g"||levels[1][k][i-1][j]==="b"||levels[1][k][i-1][j]==="@"||levels[1][k][i-1][j]==="$") {
                            image(textures[0],j*20,i*20-20,20,20);
                        }
                    }
                    break;
                    case "H":
                    image(textures[1],j*20,i*20,20,20);
                    if(i<19) {
                        if(levels[1][k][i+1][j]==="P"||levels[1][k][i+1][j]==="!"||levels[1][k][i+1][j]==="B"||levels[1][k][i+1][j]==="F"||levels[1][k][i+1][j]==="G"||levels[1][k][i+1][j]==="@"||levels[1][k][i+1][j]==="$") {
                            image(textures[1],j*20,i*20+20,20,20);
                        }
                    }
                    if(i>0) {
                        if(levels[1][k][i-1][j]==="#"||levels[1][k][i-1][j]==="g"||levels[1][k][i-1][j]==="b"||levels[1][k][i-1][j]==="@"||levels[1][k][i-1][j]==="$") {
                            image(textures[1],j*20,i*20-20,20,20);
                        }
                    }
                    break;
                }
            }
        }
        for(var i=0; i<20; i++) {
            for(var j=0; j<20; j++) {
                switch(levels[1][k][i][j]) {
                    case "0":
                    platform(j*20+10,i*20+10,2);
                    break;
                    case "1":
                    platform(j*20+10,i*20+10,3);
                    break;
                    case "F":
                    fill(200,0,255);
                    rect(j*20,i*20+10,20,7);
                    fill(100);
                    rect(j*20+5,i*20+17,10,3);
                    if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&&p.g>0) {
                        p.yv=-sqrt(i*20+40)*1.3;
                        p.fin=true;
                    }
                    break;
                    case "B":
                    fill(255,255,0);
                    rect(j*20,i*20+10,20,7);
                    fill(100);
                    rect(j*20+5,i*20+17,10,3);
                    if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&p.g>0) {
                        p.yv=-13;
                        p.dj=false;
                    }
                    break;
                    case "b":
                    fill(255,255,0);
                    rect(j*20,i*20+3,20,7);
                    fill(100);
                    rect(j*20+5,i*20,10,3);
                    if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20-5&&p.y<i*20+15&&p.g<0) {
                        p.yv=13;
                        p.dj=false;
                    }
                    break;
                    case "G":
                    fill(0,255,255);
                    rect(j*20,i*20+10,20,7);
                    fill(100);
                    rect(j*20+5,i*20+17,10,3);
                    if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20+5&&p.y<i*20+25&&p.g>0) {
                        p.g=-0.75;
                        p.yv=-8;
                        p.dj=false;
                    }
                    break;
                    case "g":
                    fill(0,255,255);
                    rect(j*20,i*20+3,20,7);
                    fill(100);
                    rect(j*20+5,i*20,10,3);
                    if(p.x>j*20-5&&p.x<j*20+25&&p.y>i*20-5&&p.y<i*20+15&&p.g<0) {
                        p.g=0.75;
                        p.yv=8;
                        p.dj=false;
                    }
                    break;
                }
            }
        }
        for(var i=0; i<20; i++) {
            for(var j=0; j<20; j++) {
                switch(levels[1][k][i][j]) {
                    case "K":
                    killer(j*20+10,i*20+10,20,20);
                    break;
                    case "!":
                    killer(j*20+10,i*20+15,20,10);
                    break;
                    case "#":
                    killer(j*20+10,i*20+5,20,10);
                    break;
                    case "@":
                    killer(j*20+5,i*20+10,10,20);
                    break;
                    case "$":
                    killer(j*20+15,i*20+10,10,20);
                    break;
                }
            }
        }
        if(k===levels[diff].length-1) {
            image(textures[4],190,180,20,20);
        }
        popMatrix();
        }
        popMatrix();
        }
        pushMatrix();
        scale(0.7);
        translate(85,CSV[3]+130);
        fill(0,200,0);
        quad(-20,420,420,420,1400,1000,-1000,1000);
        popMatrix();
        if(CST<800) {
            image(textures[2],0,CSV[0]*20+250,400,100);
        }
        
        if(CST<250) {
            CSV[0]+=CST/190;
        }
        if(CST>=430&&CST<680) {
            CSV[0]-=(CST-430)/190;
            CSV[2]=(CST-430)/190;
            CSV[0]-=0.00001;
        }
        if(CST>=680) {
            if(CSV[0]<=0) {
                CSV[2]*=-0.5;
                CSV[0]=0;
                if(abs(CSV[2])<0.05) {
                    CSV[2]=0;
                }
            }
            CSV[0]+=CSV[2];
            CSV[2]-=0.018;
        }
        if(CST<20) {
           fill(0,0,0,255-CST*12);
           rect(0,0,400,400);
        }
        if(CST>115&&CST<475) {
            CSV[1]++;
        }
        if(CST>800) {
            CSV[4]+=(1-CSV[4])/10;
        }
        if(CST>850&&CST<1135) {
            CSV[5]+=0.2;
        }else if(CST>850&&CST<1218) {
            CSV[5]-=0.6;
        }else if(CST>=1219) {
            CSV[5]/=1.024;
        }
        CSV[3]-=CSV[5];
        if(CST>1030) {
            fill(0,0,0,(CST-1500)*2);
            rect(0,0,400,400);
        }
        if(CST>1630) {
            if(cutScene===1) {
                screen="levels";
            }else{
                screen="more";
            }
        }
    }else if(cutScene===2||cutScene==="2") {
        var dir=pointAt(20,0,0,CSV[0]);
        if((CST<250||CST>520)&&CST<680) {
            image(clouds,-150,-150,700,700*cos(dir)/1.75+300);
        }else{
            image(clouds,-150,-150,700,700);
        }
        if(CST<280) {
        pushMatrix();
        translate(200,200);
        scale(1-CSV[0]/200);
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(-25,-25*sin(dir),10,10*cos(dir));
        image(textures[4],-50,-50*sin(dir),100,100*sin(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(-45,50*sin(dir),50,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(-50,45*sin(dir),5,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(5,45*sin(dir),5,10*cos(dir));
        fill(0,0,0,40);
        rect(5,45*sin(dir),5,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(10,12.5*sin(dir),5,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(15,35*sin(dir),15,10*cos(dir));
        fill(0,0,0,40);
        rect(25,35*sin(dir),5,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(30,12.5*sin(dir),5,10*cos(dir));
        fill(255*sqrt(abs(cos(dir))),245*sqrt(abs(cos(dir))),0);
        rect(35,40*sin(dir),15,10*cos(dir));
        fill(0,0,0,40);
        rect(45,40*sin(dir),5,10*cos(dir));
        popMatrix();
        }else if(CST<316) {
            pushMatrix();
            translate(200,200);
            scale(sin((CST-280)*5));
            for(var i=0; i<3; i++) {
                fill(230,250,255,255-(i*90));
                pushMatrix();
                scale(i+1);
                rotate((CST-200)*(i+1)*3);
                beginShape();
                vertex(0,30);
                vertex(3,3);
                vertex(30,0);
                vertex(3,-3);
                vertex(0,-30);
                vertex(-3,-3);
                vertex(-30,0);
                vertex(-3,3);
                endShape();
                popMatrix();
            }
            popMatrix();
        }
        image(textures[2],0,CSV[0]*20+250,400,100);
        if(CST<300) {
            CSV[0]+=CST/190;
        }
        if(CST<20) {
           fill(0,0,0,255-CST*12);
           rect(0,0,400,400);
        }
        if(CST>316) {
            fill(0,0,0,(CST-443)*2);
            rect(0,0,400,400);
        }
        if(CST>400) {
            fill(255,255,255,(CST-537)*2);
            textSize(30);
            textAlign(CENTER,TOP);
            text("The moral of the story is:\n\n'If it ain't worth trying for,\nwalk home before\nyou die "+(deaths[0].sum()+deaths[1].sum())+" times.'\n\n\n\n\nCredits:\n\nEZezmath9\n(Long list I know)\n\n\nOver a month of development,\nhours of playtesting,\nand a ton of work\nand dedication brought\nyou this magnificent\n(and very hard) game.\n\nAlso the fact that you\nbeat this means that I'm not\nthe only super dedicated\nplatformer on KA",200,CSV[1]+100);
            textSize(50);
            textAlign(CENTER,CENTER);
            text("THANKS\nFOR\nPLAYING!!!",200,CSV[1]+1400);
        }
        if(CST>900&&CST<2100) {
            CSV[1]--;
        }
        if(CST>2245) {
            fill(0,0,0,CST-2245);
            rect(0,0,400,400);
        }
        if(CST>2500) {
            if(cutScene===2) {
                screen="levels";
            }else{
                screen="more";
            }
        }
    }
    CST++;
    }
    times[0].splice(25,1);
    times[1].splice(25,1);
    deaths[0].splice(25,1);
    deaths[1].splice(25,1);
    RELEASE=false;
};
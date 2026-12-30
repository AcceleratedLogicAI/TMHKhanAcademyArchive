//This was made in 2017 when I had no clue how to do anything cool.  Go look at something that's actually good.
//Updated on 7-9-2020 to add this message

//Vars   VVVVVVVVVV
{
var Bground = function(){
var horizon = 247;
var sunSize = 290;
   background(255, 255, 255);
     var sky1 = color(255, 10, 235);
     var sky2 = color(255, 247, 0);
     for (var y = -12 ; y < sunSize ; y++) {
       noStroke();
        fill(lerpColor(sky2,sky1,y/sunSize));
        rect(-8,y,454,114);
}
       };
var pgs =0;
var mousePressed = function(){
    if(mouseIsPressed){
        pgs+=1;
    }
};
var hello = function(hi){
    fill(0);
    textSize(45);
    text(hi,96,50);
};}
//Vars  /\/\/\/\/\/\
//DRAW FUNCTION  VVVVVVV
{
draw= function() {
    if(pgs===0){
        Bground();
        textSize(30);
        fill(0);
        text(" HOW TO SAY, 'HELLO' in\n\n\n\n\n\n     different languages!",32,66);
        textSize(239);
        text("50",94,245);
        textSize(15);
        text("Plus some you KA users came up with!",79,307);
        textSize(28);
        text("CLICK TO BEGIN",85,378);
    }
    if(pgs===1){
    Bground();
    hello("Hello in...\n\nAfrikaans\n\nis...\nGoeie dag");
    }
    if(pgs===2){
    Bground();
    hello("Hello in...\n\nAlbanian\n\nis...\nTungjatjeta");
    }
    if(pgs===3){
        Bground();
        hello("Hello in...\n\nApache\n\nis...\nYatasay");
    }
    if(pgs===4){
        Bground();
        hello("Hello in...\n\nArabic\n\nis...\nAhlan bik");
    }
    if(pgs===5){
        Bground();
        hello("Hello in...\n\nArmenian\n\nis...\nVoghdzuyin");
    }
    if(pgs===6){
        Bground();
        hello("Hello in...\n\nAsturian\n\nis...\nHola");
    }
    if(pgs===7){
        Bground();
        hello("Hello in...\n\nBasque\n\nis...\nKaixo");
    }
    if(pgs===8){
        Bground();
        hello("Hello in...\n\nBatak\n\nis...\nHoras");
    }
    if(pgs===9){
        Bground();
        hello("Hello in...\n\nBelarusian\n\nis...\nPryvitańnie ");
    }
    if(pgs===10){
        Bground();
        hello("Hello in...\n\nBengali \n\nis...\nHello");
    }
    if(pgs===11){
        Bground();
        hello("Hello in...\n\nBlackfoot\n\nis...\nOki");
    }
    if(pgs===12){
        Bground();
        hello("Hello in...\n\nBosnian \n\nis...\nSelam");
    }
    if(pgs===13){
        Bground();
        hello("Hello in...\n\nBreton\n\nis...\nDez-mat");
    }
    if(pgs===14){
        Bground();
        hello("Hello in...\n\nBulgarian\n\nis...\nЗдравейте");
    }
    if(pgs===15){
        Bground();
        hello("Hello in...\n\nBurmese\n\nis...\nMingala ba ");
    }
    if(pgs===16){
        Bground();
        hello("Hello in...\n\nCatalan \n\nis...\nHola");
    }
    if(pgs===17){
        Bground();
        hello("Hello in...\n\nChamorro \n\nis...\nHafa dai ");
    }
    if(pgs===18){
        Bground();
        hello("Hello in...\n\nCherokee\n\nis...\nOh-see-YOH ");
    }
    if(pgs===19){
        Bground();
        hello("Hello in...\n\nChinese \n\nis...\nnÍ hao ");
    }
    if(pgs===20){
        Bground();
        hello("Hello in...\n\nCreole\n\nis...\nBonjou");
    }
    if(pgs===21){
        Bground();
        hello("Hello in...\n\nCroatian \n\nis...\nZdravo ");
    }
    if(pgs===23){
        Bground();
        hello("Hello in...\n\nCzech \n\nis...\nNazdar ");
    }
    if(pgs===24){
        Bground();
        hello("Hello in...\n\nDanish \n\nis...\nHallo ");
    }
    if(pgs===25){
        Bground();
        hello("Hello in...\n\nDutch \n\nis...\nHallo ");
    }
    if(pgs===26){
        Bground();
        hello("Hello in...\n\nEgyptian\n\nis...\nIti");
    }
    if(pgs===27){
        Bground();
        hello("Hello in...\n\nEnga\n\nis...\nKotáka ");
    }
    if(pgs===28){
        Bground();
        hello("Hello in...\n\nFrench \n\nis...\nBonjour ");
    }
    if(pgs===29){
        Bground();
        hello("Hello in...\n\nEsperanto \n\nis...\nSaluton ");
    }
    if(pgs===30){
        Bground();
        hello("Hello in...\n\nEstonian \n\nis...\nTere ");
    }
    if(pgs===31){
        Bground();
        hello("Hello in...\n\nFaroese\n\nis...\nHallo ");
    }
    if(pgs===32){
        Bground();
        hello("Hello in...\n\nThai\n\nis...\nSawdee");
    }
    if(pgs===33){
        Bground();
        hello("Hello in...\n\nFijian \n\nis...\nBula ");
    }
    if(pgs===34){
        Bground();
        hello("Hello in...\n\nFilipino \n\nis...\nHelo ");
    }
    if(pgs===35){
        Bground();
        hello("Hello in...\n\nFinnish\n\nis...\nHei ");
    }
    if(pgs===36){
        Bground();
        hello("Hello in...\n\nFlemish\n\nis...\nGoede morgen ");
    }
    if(pgs===37){
        Bground();
        hello("Hello in...\n\nFrisian \n\nis...\nHoi ");
    }
    if(pgs===38){
        Bground();
        hello("Hello in...\n\nGalician \n\nis...\nOla");
    }
    if(pgs===39){
        Bground();
        hello("Hello in...\n\nGeorgian \n\nis...\nGamardžoba ");
    }
    if(pgs===40){
        Bground();
        hello("Hello in...\n\nGerman \n\nis...\nHallo");
    }
    if(pgs===41){
        Bground();
        hello("Hello in...\n\nGilbertese \n\nis...\nMauri");
    }
    if(pgs===42){
        Bground();
        hello("Hello in...\n\nGreek\n\nis...\nGeia! ");
    }
    if(pgs===43){
        Bground();
        hello("Hello in...\n\nGreenlandic\n\nis...\nInuugujoq ");
    }
    if(pgs===44){
        Bground();
        hello("Hello in...\n\nGujarati\n\nis...\nKem cho");
    }
    if(pgs===45){
        Bground();
        hello("Hello in...\n\nHausa\n\nis...\nSannu");
    }
    if(pgs===46){
        Bground();
        hello("Hello in...\n\nHawaiian\n\nis...\nAloha");
    }
    if(pgs===47){
        Bground();
        hello("Hello in...\n\nHebrew\n\nis...\nShalóm");
    }
    if(pgs===48){
        Bground();
        hello("Hello in...\n\nHindi\n\nis...\nNamasté");
    }
    if(pgs===49){
        Bground();
        hello("Hello in...\n\nHungarian\n\nis...\nSzia");
    }
    if(pgs===50){
        Bground();
        hello("Hello in...\n\nIcelandic\n\nis...\nHalló");
    }
    if(pgs===51){
        Bground();
        hello("Here are some\n\nThat you came\nup with!\n\nKeep Clicking!");
    }
    if(pgs===52){
        Bground();
        hello("Hello in...\n\nRomanian\n\nis...\nBunozewa");
    }
    if(pgs===53){
        Bground();
        hello("Hello in...\n\nAmerica\n\nis...\nHello");
    }
    if(pgs===54){
        Bground();
        hello("Hello in...\n\nSlovak\n\nis...\nAhoj");
    }
    if(pgs===55){
        Bground();
        hello("Hello in...\n\nKorean\n\nis...\n안녕하세요");
    }
    if(pgs===56){
        Bground();
        hello("Hello in \nLojban is coi. ");
    }
    if(pgs===57){
        Bground();
        hello("Japanese:\nKanichiwa ");
    }
    if(pgs===58){
        Bground();
        hello("Hello in \ntelepathy \nis <Hello>");
    }
    if(pgs===59){
        Bground();
        hello("Hello in Pig\n Latin is \nellohay ");
    }
    if(pgs===60){
        Bground();
        hello('Hello in...\n\nJava Script\nis...\ntext("He"+,\n"llo",200,200);');
    }
    if(pgs>=61){
        Bground();
        textSize(25);
        textAlign(CENTER,CENTER);
        fill(0);
        text("KEEP IT UP!!! MY GOAL IS 100 VOTES!!",3,-25,400,400);
    }
};}
//DRAW FUNCTION  /\/\/\/\/\/\
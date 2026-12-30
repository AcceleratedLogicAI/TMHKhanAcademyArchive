//a test in dynaimic frequencies of item rarities, for a game I'm developing in unity.

//{
var start=false;
frameRate(1);
var count=0;
var mouseClicked=function(){
  start=true;  
  
};//}

var common=50;
var uncommon=25;
var rare=12.5;
var valuable=6.25;
var unique=3;

var ci=1;
var unci=1.14;
var ri=1.16;
var vi=1.19;
var ui=1.2;





draw= function() {
    if(start){
    common*=ci;
    uncommon*=unci;
    rare*=ri;
    valuable*=vi;
    unique*=ui;
    
    var total=common+uncommon+rare+valuable+unique;
    common=common/total*400;
    uncommon=uncommon/total*400;
    rare=rare/total*400;
    valuable=valuable/total*400;
    unique=unique/total*400;
    
    if(common<100){
        common=100;}
    
    count++;
    }
    
    background(230, 230, 230);
    fill(168, 168, 168);
    rect(25,400,40,-common);
     fill(38, 189, 98);
    rect(75,400,40,-uncommon);
     fill(61, 57, 184);
    rect(125,400,40,-rare);
     fill(163, 33, 163);
    rect(175,400,40,-valuable);
     fill(255, 221, 0);
    rect(225,400,40,-unique);
    fill(0);
    text(count,10,20);
};



// 500x600

var f = "background,beginShape,bezier,bezierVertex,ellipse,enableContextMenu,endShape,fill,line,noFill,noStroke,popMatrix,pushMatrix,rotate,stroke,strokeWeight,translate,vertex".split(",");
var f2 = {};
for(var i = 0; i < f.length; i++) {
    f2[f[i]] = i;
}



var n = 26;
var l = "abcdefghijklmnopqrstuvwxyz";
var l2 = {};
for(var i = 0; i < l.length; i++) {
    l2[l[i]] = i;
}

function toLetters(n) {
    if(n >= 26) {
        return l[~~(n/26)] + l[n % 26];
    }
    return l[0]+l[n];
}
function toInt(s) {
    return l2[s[0]]*26 + l2[s[1]];
}

println(toInt(toLetters(512)));


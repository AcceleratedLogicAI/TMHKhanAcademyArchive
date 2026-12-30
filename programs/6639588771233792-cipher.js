//Input
var keyword = ""; //No spaces; case-sensitive
var txt = "";
var encrypt = true; //Set false to decrypt

var output = "";
var a = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890,.";
var f = function(c) {
    for (var i = 0; i < a.length; i ++) {
        if (a[i] === c) {
            return i;
        }
    }
};

keyword = keyword.toLowerCase();
for (var i = 0; i < txt.length; i ++) {
    if (f(txt[i]) === undefined) {
        output += txt[i];
        continue;
    }
    var n = (f(txt[i]) + (encrypt ? 1 : -1) * f(keyword[i % keyword.length])% a.length);
    while (n < 0) {
        n += a.length;
    }
    output += a[n];
}

if (keyword === "" || txt === "") {
    println("Use the section labeled Input on the left to insert your text and your key.");
} else {
    println(output);
}



/* jshint ignore:start */
var obj = {
    " ": "~",
    a:"+",
    b:"@",
    c:"#",
    d:"$",
    e:"%",
    f:"^",
    g:"&",
    h:"*",
    i:")",
    j:"(",
    k:"[",
    l:"]",
    m:"<",
    n:"⫛",
    o:"⨞",
    p:"⨁",
    q:"-",
    r:"◵",
    s:"※",
    t:"₸",
    u:"□",
    v:"↻",
    w:"ϙ",
    x:"⫍",
    y:"⨝",
    z:"⫩",
    
};


var encode = function(letter) {
    if (obj[letter] !== undefined) {
        return obj[letter];
    } else {
        return letter
    }
};

var message = "when all eight clues are what you have the answer is what you do not have";
var encodedMessage = "";


for (var i = 0; i < message.length; i ++) {
    encodedMessage += encode(message[i]);
}

println(encodedMessage);
/* jshint ignore:end */

/**
 * Jentacular Gent
 * ANS
**/

// jshint ignore:start

function ANS(freqs, startingCode) {
    startingCode = startingCode || BigInt(1);
    this.freqs = freqs;
    
    this.count = BigInt(0);
    for(let i = 0; i < this.freqs.length; i += 1) {
        this.freqs[i] = BigInt(this.freqs[i]);
        this.count += this.freqs[i];
    }
    this.startingCode = startingCode;
    this.code = startingCode;
}
ANS.prototype.encode = function(symbolIndex, start) {
    if(symbolIndex >= freqs.length) {
        throw new Error("`symbolIndex`");
    }
    if(start) {
        println(this.startingCode + ", " + this.count + ", " + symbolIndex);
        this.code = this.startingCode * this.count;
        for(let i = 0; i < symbolIndex; i += 1) {
            this.code += this.freqs[i];
        }
    }
    else {
        const z = this.code % this.freqs[symbolIndex];
        this.code /= this.freqs[symbolIndex];
        this.code *= this.count;
        this.code += z;
        for(let i = 0; i < symbolIndex; i += 1) {
            this.code += this.freqs[i];
        }
        // this.code = this.code * this.count + z;
    }
};
ANS.prototype.decode = function() {
    let z = this.code % this.count;
    this.code /= this.count;
    let symbolIndex = 0;
    for(let i = 0; i < this.freqs.length; i += 1) {
        if(this.freqs[i] > z) {
            symbolIndex = i;
            break;
        }
        z -= this.freqs[i];
    }
    const newCode = this.code * this.freqs[symbolIndex] + z;
    if(newCode >= this.startingCode * this.count) {
        this.code = newCode;
    }
    return symbolIndex;
};

const freqs = [2, 1, 1, 1, 1, 1, 1, 1, 1, 1];
const ans = new ANS(freqs);
for(let i = Number(freqs.reduce(function(a, b) { return a + b; })); i < 500; i += 1) {
    ans.code = BigInt(i);
    let decoded = "";
    while(ans.code > ans.startingCode) {
        decoded += ans.decode();
    }
    println(i + ": " + decoded);
}

// const message = "13523131642414614635768341462465722460".split("").map(function(x) { return +x; });
// const freqs = Array(Math.max.apply(null, message) + 1).fill(0);
// for(let i = 0; i < message.length; i += 1) {
//     freqs[message[i]] += 1;
// }
// println(freqs);

// const forwardCodes = [];
// let maxLength = 0;
// for(let i = message.length - 1; i >= 0; i -= 1) {
//     forwardCodes.push(ans.code);
//     const l = ans.code.toString().length;
//     if(l > maxLength) {
//         maxLength = l;
//     }
//     ans.encode(message[i], i === message.length - 1);
// }

// println(ans.code);

// let decoded = "";
// let i = 0;
// while(ans.code > ans.startingCode || i < message.length) {
//     decoded += ans.decode();
//     i += 1;
//     const forwardCode = forwardCodes[message.length - i] || "";
//     println(forwardCode + Array(l + 1 - forwardCode.toString().length).fill(" ").join("") + ans.code);
// }

// println(message.join(""));
// println(decoded);


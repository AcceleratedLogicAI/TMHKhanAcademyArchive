//{
var pjsContext = function() {
    return this;
};
pjsContext = pjsContext();
var PJSCodeInjector; 
PJSCodeInjector.prototype.realExec = PJSCodeInjector.prototype.exec;
PJSCodeInjector.prototype.exec = function() {
    PJSCodeInjector.prototype.realExec(arguments);
    Object.constructor("ctx", "with(ctx){\n" + arguments[0].split("ES6_START\n")[1].split("ES6_END")[0] + "\n}")(pjsContext);
};
//}
/*
ES6_START
rect(0, 0, 20, 20);
fill(0);
const test = "template literals";
text(`Multi-
line
strings + ${test}`, 200, 200);
ES6_END
*/
Program.restart();
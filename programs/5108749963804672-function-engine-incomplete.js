//This is the function we are taking the derivative/intagral of
angleMode = "radians";
var zoom = 0.01; //changable
var yzoom = 1/zoom;
var xzoom = 1/zoom;

function f(x){
    var y = sin(x);//random function
    return y;
}

function render(func){//you can change the name
    for(var x = -10000; x<10000; x++){
        var y = func(x/yzoom)*yzoom;
        //point(x+200,200-y);
        line(x*xzoom/100+200,200-y,x*xzoom/100+201,200-func((x+1)/yzoom)*yzoom);
    }
}

function axis(){
    stroke(75, 51, 171);
    strokeWeight(2);
    line(0,200,400,200);
    line(200,0,200,400);
    stroke(0, 0, 0);
    strokeWeight(1);
}

background(255);
axis();
render(f);
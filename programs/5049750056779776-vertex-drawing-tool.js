/**
SUB?
https://www.khanacademy.org/computer-programming/avengers-sub-page/5088508691267584

You can use it, just give credit =)
I'll probably make a bezierVertex next.

Click to make a new vertex
Press space to show you were the next vertex will be.
Press backspace to delete last point. 
Press enter to get code for it (It will delete the previous println)
*/
//{
var vertexes = [];
var click = false;
mouseClicked = function(){
    click = true;
    
};
var keys = [];
keyPressed = function () {
    keys[keyCode] = true;
};
keyReleased = function () {
    keys[keyCode] = false;
};
draw= function() {
    background(255, 255, 255);
    stroke(224, 224, 224);
    strokeWeight(1);
    fill(0, 0, 0);
    var x = 0;
    while(x < width+1){
        text(x, x, 10);
        line(x,0,x,width);
        x+=50;
    }
    var y = 0;
    while (y < height+1){
        text (y, 0, y);
        line(0,y,width,y);
        y+=50;
    
    }
    if(click){
        vertexes.push({
        x: mouseX,
        y: mouseY,
        });
    }//click to make a new vertex
    //{
    stroke(0, 0, 0);
    strokeWeight(1);
    fill(179, 179, 179,150);
    beginShape();
    for (var i = 0; i < vertexes.length;i += 1) {
        vertex(vertexes[i].x, vertexes[i].y);
    }
    if(keys[32]){
        vertex(mouseX,mouseY);
    }//this shows were the users next vertex will be
    endShape();
    for (var i=0;i<vertexes.length;i+=1) {
        strokeWeight(4);
        point(vertexes[i].x, vertexes[i].y);
    }
    //}what appears on canvass
    if (keys[10]) {
        _clearLogs();
        println("/*Credit to Ⓐvenger for this*/\nbeginShape();");
        for (var i=0;i<vertexes.length;i++) {
            println("    vertex("+vertexes[i].x+", "+vertexes[i].y+");");
        }
        println("endShape();");
        if(vertexes.length<2){
            println("Bro that not even a shape XD");
        }
    }//shows the shape's coordinates in the black bar when they press "Enter"
    if (keys[8]){
        keys[8]=false;
        vertexes.splice(-1,1);
    }//delete the last point
    click=false;//make the shap not be constenty drawn. Delete it and you'll know what i mean =)
};
//}code


/**
If you'd like to be notified whenever I make something new, comment nothing more than three charaters in the top comment in the Tips & Thanks. Don't post 'subbed' or anything more than three characters.

New releases every Wednesday (hopefully)!!!
*/
var scene = "logo";

var logo = (function(){
    var lwPos = -100;
    var finalePos = -600;
    var lwPos2 = 500;
    var transparencies1 = 0;
    function s (start, dest, amt){
        return start + ((dest-start)/amt);
    }
    return function(){
    //its a me mario{
        textAlign(CENTER, CENTER);
        pushMatrix();
        scale(1.5);
        background(0, 163, 0);
        fill(255, 255, 255);
        textFont(createFont("Trebuchet MS"), 50);
        pushMatrix();
        translate(200, lwPos);
        rotate((lwPos-200)*2);
        scale((lwPos/400+0.4));
        text('littlewhinging', 0, 0);
        popMatrix();
        textSize(20);
        text('studios', 200, lwPos2-30);
        lwPos = s(lwPos, 200, 8);
        stroke(255, 255, 255);
        strokeWeight(3);
        if (lwPos2 !== 500){
            line(200-(lwPos2-500)/1.4, 170, 200+(lwPos2-500)/1.4, 170);
            line(200-(lwPos2-500)/1.4, 235, 200+(lwPos2-500)/1.4, 235);
        }
        if (lwPos > 199.9){
            lwPos2 = s(lwPos2, 300, 10);
        }
        if (lwPos2 < 300.01){
            transparencies1 = lerp(transparencies1, 255, 0.1);
        }
        if (transparencies1 > 254){
            scene = "menu";
        }
        
        popMatrix();
        
    };
})();
draw = function() {
    logo();
};
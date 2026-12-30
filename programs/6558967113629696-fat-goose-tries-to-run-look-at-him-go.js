//aw you silly goose 



smooth();

var Goose = (function() {
    Goose = function() {
        this.timer = 0;
        this.timer2 = 0;
        this.mouthOpen = 0;
        this.goHonk = false;
    };
    
    var Honks = [];
    var honk = (function() {
        honk = function (x, y, x2, y2) {
            this.x = x;
            this.y = y;
            this.x2 = x2;
            this.y2 = y2;
            this.rot = 0;
            this.endTime = 10;
        };
        
        honk.prototype = {
            display: function() {
                stroke(186, 186, 186);
                line(this.x, this.y, this.x2, this.y2);
            },
            
            update: function() {
                this.rot = atan2(this.y-this.y2, this.x-this.x2);
                this.x -= cos(this.rot)*5;
                this.y -= sin(this.rot)*5;
                
                this.x2 -= cos(this.rot)*2;
                this.y2 -= sin(this.rot)*2;
                this.endTime --;
            },
            
            end: function() {
                return this.endTime <= 0;
            }
        
        };
        return honk;
    })();
    
    Goose.prototype = {
    
        paw: function(x, y, r, r2) {
            pushMatrix();
                translate(x, y);
                rotate(r);
                
                    stroke(189, 117, 0);
                    rect(-2, 41, 3, 20);
         
            
            pushMatrix();
            translate(0, 58);
                rotate(r2);            
                
                    fill(189, 117, 0);
                    beginShape();
                        vertex(1, 1);
                        vertex(15, 5);
                        vertex(15, 6);
                        vertex(-6, 6);
                        vertex(-6, 5);
                        vertex(-3, 2);
                    endShape();
            popMatrix();
                  popMatrix(); 
        },
        
        mouth: function  () {
        
            
            if(this.timer > random(5, 100)) {
                this.mouthOpen = 1; 
            }    
        
            if(this.timer2 === 1) {
                Honks.push(new honk(74, -80, 86, -65));
                Honks.push(new honk(74, -93, 101, -92));
                Honks.push(new honk(74, -107, 96, -125));
            }        
            
            if(this.mouthOpen) {
                
                this.timer2 ++;
                
                if(this.timer2 > 10) {
                    this.timer2 = 0;
                    this.timer = 0;
                    this.mouthOpen = 0;
                }
            }
        
            
            this.timer += 0.8;
            
            if(this.mouthOpen) {
                stroke(163, 103, 0);
                fill(219, 139, 0);
                triangle(33, -102, 57, -103, 32, -94);
                triangle(33, -96, 57, -89, 29, -88);
                
                stroke(186, 186, 186);
                //line(74, -80, 86, -65);
                //line(74, -93, 101, -92);
                //line(74, -107, 96, -125);
                
                
                
            }else {
                stroke(163, 103, 0);
                fill(219, 139, 0);
                triangle(33, -102, 57, -91, 29, -88);        
            }
            
            
            
        },
        
        goose: function(x, y, speed, dir, headR) {
            
            pushMatrix();
            translate(x, y-abs(15*sin(frameCount*speed)));
            scale(dir, 1);
            smooth();
                
                
                /** head **/
                    pushMatrix();
                    translate(0, 0);
                    rotate(2*sin(frameCount*speed)+headR);
                    
                        fill(255, 255, 255);
                        stroke(181, 181, 181);
                        
                        strokeWeight(3);
                        beginShape();
                            vertex(-9, -39);
                            bezierVertex(16, -49, -18, -56, -4, -98);
                            bezierVertex(9, -117, 25, -103, 25, -92);
                            bezierVertex(28, -76, -7, -89, 37, -14);
                        endShape();
                        
                    // this is janky...
                    pushMatrix(); 
                    translate(10, -92);
                    rotate(-headR);
                    
                        arc(0, 0, 30, 30, -165+headR, 62+headR);
                       
                        translate(10, 100);
                        rotate(-16);
                       
                        this.mouth();                        
                        stroke(012);
                        fill(0);
                        ellipse(18, -101, 5, 5);
                      
                        
                        
                        
                        for(var i = 0; i < Honks.length; i++) {
                            Honks[i].display();
                            Honks[i].update();
                            
                            if(Honks[i].end()) {
                                Honks.splice(i, 1);
                            }
                        }
                        popMatrix(); 
                    popMatrix();
              
              
                /** back paw **/
                    
                    this.paw(0, -10*cos(frameCount*speed), -25*sin(frameCount*speed), -20*cos(frameCount*speed)-15);
                    
                    pushMatrix();
                    translate(0, 0);
                    rotate(-15*sin(frameCount*speed));
                    
                        fill(255);
                        stroke(181);
                        arc(0, 24, 36, 45, 0, 180);
                        
                    popMatrix();  
                    
                /** body **/
                
                    stroke(181, 181, 181);
                    strokeWeight(3);
                    fill(255);
                    
                    ellipse(0, 0, 80, 80);
            
                /** tail **/
                    
                    pushMatrix();
                    rotate(-15+5*sin(frameCount*speed*-2));
                    
                        beginShape();
                            vertex(-32, -24);
                            bezierVertex(-43, -9, -43, -12, -58, -27);
                            bezierVertex(-65, -28, -65, 0, -53, 0);
                            bezierVertex(-61, -1, -65, 15, -47, 15);
                            bezierVertex(-52, 25, -55, 25, -28, 28);
                        endShape();
                        
                    popMatrix();
                        
                
                /** paws **/
                
                    this.paw(0, 10*cos(frameCount*speed), 25*sin(frameCount*speed), 20*cos(frameCount*speed)-15);
                    
                    
                    pushMatrix();
                    translate(0, 0);
                    rotate(15*sin(frameCount*speed));
                    
                        fill(255);
                        stroke(181);
                        arc(0, 24, 36, 45, 0, 180);
                        
                    popMatrix();
        
                /** wan- ahem. wing **/
                
                    pushMatrix();
                    rotate(-5+10*sin(frameCount*speed*2));
                    
                        beginShape();
                        vertex(18, -35);
                        bezierVertex(-16, -51, -44, -39, -51, -29);
                        bezierVertex(-47, -24, -40, -26, -38, -26);
                        vertex(-44, -21);
                        bezierVertex(-45, -23, -43, -13, -28, -18);
                        bezierVertex(-10, -5, 6, -13, 13, -18);
                        endShape();
                    
                    popMatrix();
                
            
            popMatrix();
            
        }
    };
return Goose;
})();

var topG = new Goose();


var x = 0;
draw = function() {
    background(237, 237, 237);

    topG.goose(x, 387, 8, 1, 20*sin(frameCount*5)+50);
    
    if(x > width + 100) {
        x = -100;
    }
    x += 8;
    
};

mouseClicked = function() {
    
};

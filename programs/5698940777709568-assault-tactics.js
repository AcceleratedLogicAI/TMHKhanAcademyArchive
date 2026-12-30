/**
 * 
 * WASD to move
 * Z to get into cars
 * X to get out of cars
 * 
 * @Subscribe?
 * https://www.khanacademy.org/computer-programming/sub-to-galaxy-ranger/6490538065739776
 * 
 * 
 * 
 * 
 * A Remix of Strike Tactics:
 * https://striketactics.net/play
*/

//change this for a faster relaod time =P
var reload_time = 10;
var mapSize = 100;
var maxSpeed = 5;

var bullet = [];
var enemy = [];


var enemys_killed = 0;
var particle = [];
var particles = function(c,s){
    for(var i = 0; i < particle.length; i++) {
        pushMatrix();
        
            noStroke();
            fill(c,particle[i].pop);
            ellipse(particle[i].x,particle[i].y,particle[i].size+s, particle[i].size+s);
            

            particle[i].y -= particle[i].speedy;
            particle[i].x += particle[i].speedx;
            
            //particle[i].speedy = lerp(particle[i].speedy, -10, 0.005);
            
            particle[i].pop = lerp(particle[i].pop, 0, 0.01);
            
            if(dist(particle[i].x,particle[i].y,enemy[particle[i].who].x,enemy[particle[i].who].y) >= width/2+100){
                
                particle[i].x = enemy[particle[i].who].x;
                particle[i].y = enemy[particle[i].who].y;
                particle[i].size = random(20,50);
                particle[i].pop = 255;
                particle[i].speedy = random(0.5, 1.5);
                particle[i].speedx = random(0.5, 1.5); 
            }
            
        popMatrix();
    }
};


//player constructer
{
var key_pressed = [];
keyPressed = function(){
    key_pressed[keyCode] = true;
};
keyReleased = function(){
    key_pressed[keyCode] = false;
};


  
var reload = reload_time;
var player_x = 300;
var player_y = 300;
var player_TurretAngle = 0;
var player_TankAngle = 45;
var player_health = 353;
var speed = 450;
var player_moveAngle = 0;

var player = function(x,y){
    pushMatrix();
    translate(x,y);
    
    //tank
    {
        
        //health bar
        {
            noStroke();  
            fill(255, 0, 0);
            rect(-100,-60,200,7);  
            
            fill(0, 255, 13);
            rect(-100,-60,player_health,7);
        }
        
        //tank
        {
            pushMatrix();    
            rotate(player_TankAngle);
            
            
            noStroke();  
            fill(0, 89, 94);
            rect(-53,-30,70,60);
            
            fill(0, 184, 194);
            rect(-40,-25,80,50);
            ellipse(-45, 0, 50, 50);
            ellipse(45, 0, 220, 50);
            
            popMatrix(); 
        }
        
        //turret
        {
            pushMatrix();   
            noStroke();
                
            player_TurretAngle = atan2(mouseY-height/2, mouseX-width/2);    
            
            noStroke();
            
            fill(0, 214, 200);
            
            rotate(player_TurretAngle);
            rect(0-(reload/(reload_time/10)), -3.5, 35, 7);
            
            fill(110, 255, 245);
            rect(-10, 11.0, 34, 5);
            
            fill(0, 255, 238);
            ellipse(0, 0, 25, 25);
            
            rect(-10, 8.7, 20, 10);
            
            
            popMatrix();
        }
    }
        
    //movement
    {
        if(key_pressed[87]){
            speed = lerp(speed,maxSpeed, 0.1);
        }
        else if(key_pressed[83]){
            speed = lerp(speed,-maxSpeed, 0.1);
        }
        else{
            speed = lerp(speed,0, 0.1);
        }
        
        if(key_pressed[65]){
            //player_x = player_x -speed;
            player_TankAngle -= maxSpeed/2;
        }
        else if(key_pressed[68]){
            //player_x = player_x +speed;
            player_TankAngle += maxSpeed/2;
        }


        player_moveAngle = atan2(player_TankAngle -height/2,  player_TankAngle -height/2);
        
        player_x+= cos(player_TankAngle) * speed;
        player_y+= sin(player_TankAngle) * speed;
        
        player_y = round(constrain(player_y, 0, (mapSize+1)*150));
        player_x = round(constrain(player_x, 0, (mapSize+1)*150));
    }
    
    //shooting stuff
    {
    
    //if the key is pressed and it's reloaded
    if(mouseIsPressed && mouseButton === LEFT && reload <= 0){
        
    //make a bullet!
    bullet.push({
        x: round(player_x+cos(player_TurretAngle)*40),
        y: round(player_y+sin(player_TurretAngle)*40),
        angle: player_TurretAngle,
        speed: maxSpeed*7,
        hitsomething: false,
        bulletsAge: 0,
        damage: 25,
   });
   
    //re-setting the relaoding process
    reload = reload_time;
    
    }

    
    
    //reloading
    reload -= 1;
    
}

    //constrianing reload
    reload = constrain(reload, 0, reload_time);
    
    //constrianing health
    player_health = constrain(player_health, 0, 100);
    
    popMatrix();
};

}
 
//bullets
{
var bullets = function(){
    
    for(var i = 0; i < bullet.length; i++){
    pushMatrix();
     
    //bullet graphics
    {
    
    //only draws it if it hasn't hit anything
    if(bullet[i].hitsomething === false){
    pushMatrix();
    translate(bullet[i].x, bullet[i].y);
    rotate(bullet[i].angle);
    noStroke();    
    fill(255, 234, 0);
    ellipse(0, 0, 100, 5);
    popMatrix();
    }

    }
    
    
    //making it move
    bullet[i].x+= cos(bullet[i].angle) * bullet[i].speed;
    bullet[i].y+= sin(bullet[i].angle) * bullet[i].speed;
    
    //hitting none alive objects
    {
    if(bullet[i].x < 0||bullet[i].x > (mapSize+1)*150 ||bullet[i].y < 0||bullet[i].y > (mapSize+1)*150){
        bullet[i].hitsomething = true;
    }
    
    //collisions with cans
    {
        
    }
    }
    
    //player getting shot
    {

        if(dist(player_x, player_y, bullet[i].x, bullet[i].y) <= 35 &&  bullet[i].bulletsAge > 1 && bullet[i].hitsomething === false){
            
            bullet[i].hitsomething = true;
            player_health -=bullet[i].damage;
        }
    }
    
    
    bullet[i].bulletsAge +=1;
    
    popMatrix();
    }
    
};     
}
   
//enemy
{
for(var i = 0; i < 10; i += 0.05) {

    enemy.push(
        {
            x: random(0,mapSize*150), 
            y: random(0,mapSize*150), 
            enemyColor: color(round(random(50,255)/255)*255, round(random(50,255)/255)*255, round(random(50,255)/255)*255),
            angle: random(0,360),
            turretAngle: random(0,360),
            speed: random(2,maxSpeed),
            reload: random(0,reload_time),
            reload_time: random(25, 40),
            shooting: false,
            health: 100,
        }
    );
}
var enemys = function(){
    
    for(var i = 0; i < enemy.length; i++){
    pushMatrix();
     
    //tank graphics
    {
        pushMatrix();
        translate(enemy[i].x,enemy[i].y);
    
    
        noStroke(); 
        
        //tank
        {
            if(enemy[i].health > 0){
                //health bar
        {
            noStroke();  
            fill(255, 0, 0);
            rect(-35,-60,70,7);  
            
            fill(0, 255, 13);
            rect(-35,-60,enemy[i].health/1.4,7);
        }
                
                //tank
                {
                    pushMatrix();    
                    rotate(enemy[i].angle);
                    
                    
                    noStroke();  
                    fill(enemy[i].enemyColor);
                    rect(-35,-30,70,60);
                    fill(0, 0, 0, 200-(enemy[i].health));
                    rect(-35,-30,70,60);
                    
                    fill(enemy[i].enemyColor);
                    rect(-40,-25,80,50);
                    fill(0, 0, 0, 160-(enemy[i].health));
                    rect(-40,-25,80,50);
                    
                    popMatrix(); 
                }
                
                //turret
                {
                    pushMatrix();   
                    rotate(enemy[i].turretAngle);
                    noStroke();
                    
                    fill(enemy[i].enemyColor);
                    rect(0-(enemy[i].reload/(enemy[i].reload_time/10)), -3.5, 35, 7);
                    ellipse(0, 0, 25, 25);
                    
                    fill(0, 0, 0, 100-(enemy[i].health));
                    rect(12.4, -3.5, 22.6-(enemy[i].reload/(enemy[i].reload_time/10)), 7);
                    ellipse(0, 0, 25, 25);
                    popMatrix();
                }
        }
            else{
                {
                //tank
                {
                    pushMatrix();    
                    rotate(enemy[i].angle);
                    
                    
                    noStroke();  
                    fill(102, 54, 0);
                    rect(-35,-30,70,60);
                    fill(0, 0, 0, 100);
                    rect(-35,-30,70,60);
                    
                    fill(102, 54, 0);
                    rect(-40,-25,80,50);
                    fill(0, 0, 0, 60);
                    rect(-40,-25,80,50);
                    
                    popMatrix(); 
                }
                
                //turret
                {
                    pushMatrix();   
                    rotate(enemy[i].turretAngle);
                    noStroke();
                    
                    fill(102, 54, 0);
                    rect(0-(enemy[i].reload/(enemy[i].reload_time/10)), -3.5, 35, 7);
                    ellipse(0, 0, 25, 25);
                    popMatrix();
                }
                

        }
            }
        }
        

        //color stuff
        {
        if(enemy[i].enemyColor === -16777216){
            enemy[i].enemyColor = color(round(random(50,255)/255)*255, round(random(50,255)/255)*255, round(random(50,255)/255)*255);
        }
        else if(enemy[i].enemyColor === -1){
            enemy[i].enemyColor = color(round(random(50,255)/255)*255, round(random(50,255)/255)*255, round(random(50,255)/255)*255); 
        }
        else{
        fill(enemy[i].enemyColor);    
        }    
        }
    
    popMatrix();
    }
    
    //if alive
    if(enemy[i].health > 0){
        
    //movement
    {
    
    if(enemy[i].shooting === false){
        if(enemy[i].x >=(mapSize)*150){
        enemy[i].angle -= 1;
    }
        else if(enemy[i].x <= 150){
        enemy[i].angle -= 1;
    }
        else if(enemy[i].y >=(mapSize)*150){
        enemy[i].angle -= 1;
    }
        else if(enemy[i].y <= 150){
        enemy[i].angle -= 1;
    }
    
        
    enemy[i].x+= cos(enemy[i].angle) * enemy[i].speed;
    enemy[i].y+= sin(enemy[i].angle) * enemy[i].speed;   
    }
    
    }
    
    //attacking
    {
        //attacking player
        {
            
            //shooting
            {
            if(dist(enemy[i].x,enemy[i].y,player_x,player_y) <= 400){
                enemy[i].shooting = true; 
                enemy[i].turretAngle  = atan2(player_y-enemy[i].y, player_x-enemy[i].x);   
            }
            
            else{
                enemy[i].shooting = false; 
            }
        }
            
            //coming towards
            {
                if(dist(enemy[i].x,enemy[i].y,player_x,player_y) <= 600 && dist(enemy[i].x,enemy[i].y,player_x,player_y) >= 350){
                    enemy[i].angle  = atan2(player_y-enemy[i].y, player_x-enemy[i].x); 
                }
            }
        }
        
        
    }
    
    //shooting
    {
    
    
    //it's reloaded
    if(enemy[i].reload <= 0 && enemy[i].shooting){
        
    //make a bullet!
    bullet.push({
        x: round(enemy[i].x+cos(enemy[i].turretAngle)*40),
        y: round(enemy[i].y+sin(enemy[i].turretAngle)*40),
        angle: enemy[i].turretAngle,
        speed: maxSpeed*2,
        hitsomething: false,
        bulletsAge: 0,
        damage: 5,
   });   
   
    //re-setting the relaoding process
    enemy[i].reload = enemy[i].reload_time;
    
    }

    //reloading
    enemy[i].reload -= 1;
    //println(enemy[i].reload);
}

    
    }

    //getting shot
    {
    for(var n = 0; n < bullet.length; n++){
        
    if(dist(enemy[i].x, enemy[i].y, bullet[n].x, bullet[n].y) <= 35 &&  bullet[n].bulletsAge > 1 && bullet[n].hitsomething === false){
            
            bullet[n].hitsomething = true;
            enemy[i].health -=bullet[n].damage;
        }    
    }
    }
    
    //collisons
    {
        //player collisons
        {
        if(dist(enemy[i].x,enemy[i].y,player_x,player_y) <= 60){
            
            player_x+= cos(atan2(player_y-enemy[i].y, player_x-enemy[i].x)) * maxSpeed/2;
            player_y+= sin(atan2(player_y-enemy[i].y, player_x-enemy[i].x)) * maxSpeed/2;
            
            enemy[i].x-= cos(atan2(player_y-enemy[i].y, player_x-enemy[i].x)) * maxSpeed/2;
            enemy[i].y-= sin(atan2(player_y-enemy[i].y, player_x-enemy[i].x)) * maxSpeed/2;
        }
        }
        
        for(var n = 0; n < enemy.length; n++){
            
            if(n === i){}
            else if(dist(enemy[i].x,enemy[i].y,enemy[n].x,enemy[n].y) <= 60){

            
                enemy[i].x+= cos(atan2(enemy[i].y-enemy[n].y, enemy[i].x-enemy[n].x)) * enemy[i].speed;
                enemy[i].y+= sin(atan2(enemy[i].y-enemy[n].y, enemy[i].x-enemy[n].x)) * enemy[i].speed;
                enemy[n].x-= cos(atan2(enemy[i].y-enemy[n].y, enemy[i].x-enemy[n].x)) * enemy[n].speed;
                enemy[n].y-= sin(atan2(enemy[i].y-enemy[n].y, enemy[i].x-enemy[n].x)) * enemy[n].speed;

        }
        }
        
    }
    
    //explosion
    {
    if(enemy[i].health > -50 && enemy[i].health < 0){
        
        for(var n = 0; n < 25; n++) {
            particle.push({
                x: enemy[i].x,
                y: enemy[i].y,
                size: random(20,50),
                pop: 255,
                speedy: random(-1, 1),
                speedx: random(-1, 1),
                who: i,
            });
            
            //println(n);
        }
        enemy.push(
        {
            x: random(0,mapSize*150), 
            y: random(0,mapSize*150), 
            enemyColor: color(round(random(50,255)/255)*255, round(random(50,255)/255)*255, round(random(50,255)/255)*255),
            angle: random(0,360),
            turretAngle: random(0,360),
            speed: random(2,maxSpeed),
            reload: random(0,reload_time),
            reload_time: random(25, 40),
            shooting: false,
            health: 100,
        }
    );
        enemy[i].health = -100;
    }    
    }

    //constrianing reload
    enemy[i].reload = constrain(enemy[i].reload, 0, enemy[i].reload_time);
    

    //enemy[i].health = constrain(enemy[i].health, 0, 100);
            
    enemy[i].x = constrain(enemy[i].x, 0, (mapSize+1)*150);
    enemy[i].y = constrain(enemy[i].y, 0, (mapSize+1)*150);
    
    if(enemy[i].health <= 0){
    enemys_killed = i;
    }
    popMatrix();
    }
    
};    
}

var miniMap = function(x,y,s) {
    pushMatrix();
    translate(x,y);
    scale(s);

    strokeWeight(1);
    stroke(0, 0, 0);
    fill(255, 255, 255);
    rect(0, 0, 100, 100);
    
    noStroke();
    fill(0, 255, 0);
    ellipse(player_x/(mapSize*1.58),player_y/(mapSize*1.58), 3, 3);
    
    
    for(var i = 0; i < enemy.length; i++){
        if(enemy[i].health > 0){
            fill(255, 0, 0);
        }else{
            fill(102, 54, 0);    
        }
        ellipse(enemy[i].x/(mapSize*1.58),enemy[i].y/(mapSize*1.58), 3, 3);
    }
    
    
    fill(0, 0, 0);
    for(var i = 0; i < bullet.length; i++){
        if(bullet[i].hitsomething === false){
        ellipse(bullet[i].x/(mapSize*1.58),bullet[i].y/(mapSize*1.58), 1, 1);
        }
    }
    
    pushMatrix();
    scale(1/(mapSize+12));
    particles(color(135, 135, 135),10);
    particles(color(255, 149, 0),0);
    
    popMatrix();
    
    popMatrix();
};

draw = function() {
    background(255, 255, 255);
    
    pushMatrix();
    translate(-player_x+width/2, -player_y+height/2);
    //translate(-enemy[0].x+width/2, -enemy[0].y+height/2);
    
    //grid
    for (var j = 0; j < mapSize+1; j+=1) {
        for (var i = 0; i < mapSize+1; i+=1) {
            stroke(200, 200, 200);
            strokeWeight(4);
            fill(255, 255, 255);
            rect(i*150, j*150, 150, 150);
        }
    }
    
    
    
    player(player_x, player_y);
    enemys();
    bullets();
    particles(color(135, 135, 135),10);
    particles(color(255, 255, 255),0);
    player_health += 0.01;
    
    //println(keyCode);
    popMatrix();
    miniMap(0,0,width/400);
    //println(enemys_killed);
    
    fill(0, 0, 0);
    textSize(20);
    text(round(this.__frameRate)+"\nEnemy tanks: "+enemy.length,200,25);
    
    
    
};
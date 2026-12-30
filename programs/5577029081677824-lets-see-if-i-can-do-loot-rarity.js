
//gun rarity, represent number of times each can be added to the array of possibilities, lower is better
var common = ["MP5", "M9", "MAC10", "M870", "M1100", "OT-38", "G18C", "M93R", "2x Scope"];//1, always added. 5 is the loot weight each of these carry.
var uncommon = ["M416", "AK47", "UMP-9", "MP220", "60 Yellow ammo", "60 Blue ammo", "60 Red ammo", "60 Green ammo", "5 Bandages", "1 Soda", "2 Grenades", "4x Scope"];//3, 
var rare = ["FAMAS", "Groza", "SPAS-12", "1 Pill", "1 Medkit", "2 MIRV Grenades"];//10
var epic = ["MK12SPR", "Mosin-Nagant", "M39 EMR", "Sagia-12", "VSS", "DP-28", "8x Scope"]; //25
var mythic = ["Scout Elite", "Vector", "SV-98", "QBB-97", "SCAR-H"]; //75
var legend = ["M134", "PKP Penecheg", "M249", "15x Scope"]; //250

// after the array of possibilites is generated, it takes a random number and gets the array value at that number
function getWorldLoot(){
    var loot = [];
    for(var i = 0; i < common.length; i ++){
        loot.push(common[i]);
    }
    
    for(var i = 0; i < uncommon.length; i ++){
        if(round(random(5)) === 2){
            loot.push(uncommon[i]);
        }
    }
    
    for(var i = 0; i < rare.length; i ++){
        if(round(random(25)) === 4){
            loot.push(rare[i]);
        }
    }
    
    
    for(var i = 0; i < epic.length; i ++){
        if(round(random(50)) === 9){
            loot.push(epic[i]);
        }
    }
    
    for(var i = 0; i < mythic.length; i ++){
        if(round(random(500)) === 19){
            loot.push(mythic[i]);
        }
    }
    
    for(var i = 0; i < legend.length; i ++){
        if(round(random(1000)) === 199){
            loot.push(legend[i]);
        }
    }
    
    var outLoot = loot[floor(random(loot.length))];
    
    return outLoot;
}

var loot = getWorldLoot();

// formatting, making it display in text
textFont(createFont('Trebuchet MS'), 30);
textAlign(CENTER, CENTER);
fill(0, 0, 0);
text(loot, 200, 200);
textSize(15);
text("Click or restart\nto generate more", 200, 300);

// if you click, do it again
function mouseReleased(){
    textSize(30);
    background(255, 255, 255);
    loot = getWorldLoot();
    text(loot, 200, 200);
}

//done!
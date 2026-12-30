/**
 *
 * Made by: Galaxy Ranger
 * 
 * @SUBSCRIBE
 * Sub in T&T
 * 
 * @APPLIICATION
 * 
 * 1.how long have you been here at khan?
 * -your answer-
 * 
 * 2.what is your best program?
 * -your best program link-
 * thanks =)
 * 3.what job would you like (graphics, game, etc)?
 * -your answer-
 * 
 * 4.what programing language(s) are you good at (JS, HTML, etc)?
 * -your answer-
 * 
 * 5. how active are you (1-7 days a week & 1-24 hours a day)?
 * -your answer-
 * 
 * 6. what do you want you passwrod to be?
 * -your answer-
 * 
 * 
 * 
*/



var our_members = [
    {
    username: "Galaxy Ranger",  
    password: "Password",
    job: "Graphics dev",
    skill_level: "Advanced",
    profile_link: "https://www.khanacademy.org/profile/CedricMCA/projects",
    active: true,
    },
    {
    username: "Astro",  
    password: "Password",
    job: "graphics/js/web dev",
    skill_level: "Advanced",
    profile_link: "https://www.khanacademy.org/profile/kaid_4391100538307580650220212",
    active: true,
    },
    {
    username: "The Chicken Lord",  
    password: "Iamabanana",
    job: "Graphics & CSS",
    skill_level: "Advanced",
    profile_link: "https://www.khanacademy.org/profile/kaid_6137073592662588829612688",
    active: true,
    },
    {
    username: "HSstudent16",  
    password: "\u202edrowssaP", 
    job: "Game mechanics",
    skill_level: "Advanced",
    profile_link: "https://www.khanacademy.org/profile/kaid_1123757839545756257758948",
    active: true,
    },
    {
    username: "XRWatkins",  
    password: "xiaosaurus7", 
    job: "JS & SQL",
    skill_level: "Advanced",
    profile_link: "https://www.khanacademy.org/profile/kaid_287255995013641113247464",
    active: true,
    },
    {
    username: "Winter Falcon",  
    password: "Password",
    job: "Graphics, Game dev",
    skill_level: "Advanced",
    profile_link: "https://www.khanacademy.org/profile/kaid_701855056246665520276831",
    active: true,
    },
    {
    username: "TMH",  
    password: "Password",
    job: "graphics & game dev",
    skill_level: "Intermediate",
    profile_link: "https://www.khanacademy.org/profile/kaid_523988888981336150053758/",
    active: "",
    },
    {
    username: "THE PLAGUE",  
    password: "Password",
    job: "Ideas and Tester",
    skill_level: "Intermediate",
    profile_link: "https://www.khanacademy.org/profile/kaid_580436855128982818280912",
    active: "",
    },
    {
    username: "LIL TYLER",  
    password: "Password", 
    job: "Code Organizer & Tester",
    skill_level: "Intermediate",
    profile_link: "unknown",
    active: "",
    },
    {
    username: "TEXAN7",  
    password: "Password",
    job: "Game & Graphics dev",
    skill_level: "Intermediate",
    profile_link: "https://www.khanacademy.org/profile/kaid_538721915064557726889314",
    active: "",
    },
    {
    username: "Sparkle Wolf",
    password: "Password",
    job: "Graphics-Designer",
    skill_level: "Intermediate",
    profile_link: "https://www.khanacademy.org/profile/kaid_490733484445561441832728",
    active: "",
    },
    {
    username: "Addison",  
    password: "Password",
    job: "Game tester",
    skill_level: "Intermediate",
    profile_link: "https://www.khanacademy.org/profile/kaid_307253494732113319906984/discussion",
    active: true,
    },
    {
    username: "Samurai Warrior",  
    password: "Password", 
    job: "Graphics dev",
    skill_level: "Intermediate",
    profile_link: "https://www.khanacademy.org/profile/kaid_333534297788735128142174",
    active: true,
    },
    {
    username: "Fire_Galaxy_Bloom",  
    password: "Password", 
    job: "HTML/Interaction",
    skill_level: "Intermediate",
    profile_link: "https://www.khanacademy.org/profile/kaid_952132573123087407122272",
    active: "",
    },
    {
    username: "LilFoxCoder",  
    password: "Password",
    job: "Html",
    skill_level: "Intermediate",
    profile_link: "https://www.khanacademy.org/profile/LilFoxCoder/",
    active: true,
    },
    {
    username: "Kendra Walters",  
    password: "Password",
    job: "Graphics-Designer",
    skill_level: "Familiar",
    profile_link: "https://www.khanacademy.org/profile/kaid_253504727823910475668598/discussion",
    active: true,
    },
    {
    username: "PandaProgram",  
    password: "Password",
    job: "PJS & HTML",
    skill_level: "Familiar",
    profile_link: "https://www.khanacademy.org/profile/kaid_740849243583436106357148",
    active: "",
    },
    {
    username: "Galaxy Ranger",  
    password: "Password",
    job: "Graphics dev",
    skill_level: "Familiar",
    profile_link: "https://www.khanacademy.org/profile/kaid_307253494732113319906984",
    active: "",
    },
    {
    username: "Boogle",  
    password: "Password",
    job: "Game dev",
    skill_level: "Familiar",
    profile_link: "https://www.khanacademy.org/profile/kaid_6124248961738102959071776",
    active: true,
    },
    {
    username: "Fluffy",  
    password: "hurricanelights",
    job: "Tester",
    skill_level: "Familiar",
    profile_link: "https://www.khanacademy.org/profile/fluffytail5000/projects",
    active: true,
    },
    {
    username: "Reflex",  
    password: "Password",
    job: "Graphics & Animations",
    skill_level: "Beginner",
    profile_link: "https://www.khanacademy.org/profile/kaid_66224682886095078267924",
    active: true,
    },
    {
    username: "Magma",  
    password: "Password",
    job: "Editor",
    skill_level: "Beginner",
    profile_link: "https://www.khanacademy.org/profile/MagmaProgramming",
    active: false,
    },
    {
    username: "Fade",  
    password: "Password",
    job: "Graphics-Designer",
    skill_level: "Beginner",
    profile_link: "https://www.khanacademy.org/profile/kaid_183396682773276269128769",
    active: "",
    },
    {
    username: "MrCode",  
    password: "Password",
    job: "Graphics-Designer",
    skill_level: "Beginner",
    profile_link: "https://www.khanacademy.org/profile/kaid_7742740551122624383077903",
    active: true,
    },
    {
    username: "Blackcatgame77",  
    password: "Password",
    job: "Game dev",
    skill_level: "Beginner",
    profile_link: "https://www.khanacademy.org/profile/kaid_430386865734721459501448/projects",
    active: "",
    },
    {
    username: "lctx573",  
    password: "Password",
    job: "games and animations",
    skill_level: "Beginner",
    profile_link: "https://www.khanacademy.org/profile/kaid_570835570294245362758072/projects",
    active: "",
    },
    {
    username: "blazing-fish",  
    password: "Password", 
    job: "JS Coder",
    skill_level: "Beginner",
    profile_link: "https://www.khanacademy.org/profile/kaid_933555836951569031836871",
    active: "",
    },
    {
    username: "Clara",  
    password: "Password", 
    job: "JS Ideas and testing",
    skill_level: "Beginner",
    profile_link: "https://www.khanacademy.org/profile/kaid_315137898193864138207596",
    active: "",
    },
    {
    username: "wolfy",  
    password: "Password", 
    job: "Pixal artist",
    skill_level: "Beginner",
    profile_link: "https://www.khanacademy.org/profile/kaid_334969572096914670304926",
    active: "",
    },
    {
    username: "Neviya",  
    password: "Password",
    job: "Graphics dev",
    skill_level: "Beginner",
    profile_link: "https://www.khanacademy.org/profile/kaid_77371691759831788114177",
    active: "",
    },
];

//avatars
{
var Dracko_seed = function(x,y,size){
pushMatrix();  
translate(-360, -225);
translate(x, y);
scale(size);


//dark
{
noStroke();
fill(22, 0, 148);
ellipse(248,144,107,95);
noFill();
stroke(22, 0, 148);
strokeWeight(4);
bezier(300, 142, 298, 95, 252, 105, 242, 77);
}

//light
{
noStroke();
fill(27, 0, 204);
ellipse(243,144,96,78);
ellipse(246,128,87,64);
ellipse(245,134,92,72);
triangle(242, 70, 245, 102, 225, 100); 
triangle(243, 85, 278, 105, 213, 104); 
noFill();
stroke(27, 0, 204);
strokeWeight(3);
arc(274, 68, 67, 66, 114, 175 ); 
bezier(196, 143, 193, 105, 241, 95, 240, 72); 
bezier(290, 147, 293, 91, 248, 113, 241, 71);
}

//eyes
{
                                
noStroke();                      
fill(22, 0, 148);                 
ellipse(256,156,10,10);                
ellipse(223,161,10,10);                         
fill(255, 255, 255);                          
ellipse(257,155,4,4);                       
ellipse(224,160,4,4);                   
}
popMatrix();
};
var Dracko_seedling = function(x,y,size){
    
pushMatrix();  
translate(-360, -225);
translate(x, y);
scale(size);


//dark
{
noStroke();
fill(22, 0, 148);
ellipse(106,220,73,67);
translate(-51, 57);
bezier(153, 195, 189, 200, 219, 134, 147, 126); 
bezier(151, 115, 244, 89, 184, 68, 222, 10); 
}

//light
{
noStroke();
translate(+51, -57);
fill(27, 0, 204);
ellipse(105,217,57,58);
ellipse(97,220,54,58);
ellipse(103,231,35,35);
translate(-51, 57);
triangle(147, 125, 171, 135, 129, 145);
triangle(149, 97, 152, 139, 140, 137); 
bezier(153, 85, 139, 206, 95, 156, 147, 126);
bezier(154, 190, 180, 190, 201, 137, 147, 126); 
bezier(143, 128, 122, 91, 138, 42, 222, 11);
stroke(22, 0, 148);
fill(22, 0, 148);
bezier(151, 117, 148, 79, 180, 35, 221, 14);
noFill();
stroke(22, 0, 148);
strokeWeight(2);
arc(169, 121, 38, 32, 201, 268);
arc(169, 123, 38, 32, 201, 268);
arc(169, 125, 38, 32, 201, 268);
stroke(19, 2, 168);
strokeWeight(2);

}

//inbetween dark and light
{
fill(18, 0, 184);
bezier(172, 107, 125, 119, 190, 5, 206, 51); 
bezier(172, 107, 229, 87, 204, 20, 186, 45); 
}

//feet
{

noStroke();
rotate(-26);
fill(20, 2, 184);
ellipse(77, 249, 25, 12);
fill(20, 2, 140);
ellipse(75, 250, 25, 9);
rotate(+26);
fill(20, 2, 212);
ellipse(132, 202, 25, 14);
fill(16, 0, 122);
ellipse(132, 204, 25, 10);
}


//eyes
{
scale(0.7);
translate(+-25, 90);                                
noStroke();                      
fill(22, 0, 148);                 
ellipse(256,156,10,10);                
ellipse(223,161,10,10);                         
fill(255, 255, 255);                          
ellipse(257,155,4,4);                       
ellipse(224,160,4,4);                   
}

popMatrix();
};
var Dracko_sapling = function(x,y,size){

pushMatrix();   
translate(x, y);
scale(size +0.2);
translate(-280, -165);

//dracko
{
//left leg
{
//toes
noStroke();
fill(25, 5, 230);
ellipse(209,197,15,10);
ellipse(205,201,15,10);
//leg
noStroke();
fill(27, 0, 204);
quad(202, 197, 229, 202, 245, 175, 225, 175);
ellipse(215,200,30,13);
//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
line(223, 202, 238, 180);
noStroke();
fill(22, 0, 148);
triangle(215, 205, 223, 195, 222, 206);



} 

//left wing
{

noStroke();
fill(20, 5, 165);
triangle(290, 130, 300, 145, 310, 120); 
quad(275, 165, 290, 155, 300, 145, 290, 130);

noFill();
stroke(22, 0, 148);
strokeWeight(6);
line(290, 130, 275, 160); 
line(290, 130, 310, 120);  
}

//tail 
{
    
//inbetween dark and light part of tail 
noFill();
stroke(18, 0, 184);
strokeWeight(5);
bezier(213, 165, 215, 200, 270, 165, 325, 190);
bezier(260, 160, 340, 145, 395, 205, 315, 230);
bezier(310, 185, 348, 190, 332, 235, 250, 237); 
bezier(349, 184, 359, 220, 332, 235, 250, 237); 
noStroke();
fill(18, 0, 184);
triangle(335, 225, 300, 233, 344, 195); 
triangle(350, 180, 332, 225, 348, 210); 
quad(300, 157, 350, 180, 356, 202, 332, 207);
quad(300, 157, 346, 176, 346, 196, 268, 160);
quad(220, 181, 303, 183, 346, 193, 268, 160);
quad(220, 181, 303, 183, 346, 193, 208, 151);
}

//tail shading
{
//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
arc(310,196,82,63,-35,76);
strokeWeight(4);
noStroke();
fill(22, 0, 148);
triangle(291, 235, 319, 232, 319, 223);
triangle(323, 162, 344, 173, 340, 181);

}

//tail spike
{
noStroke();
fill(115, 100, 255);
triangle(237, 240, 256, 229, 261, 242); 
fill(94, 84, 209);
triangle(237, 240, 256, 235, 261, 242); 
}

//right leg
{
//toe
fill(25, 5, 230);
ellipse(290,212,15,10);
//leg
noStroke();
fill(27, 0, 204);
ellipse(265,179,20,10);
quad(260, 210, 290, 210, 275, 180, 255, 180);
ellipse(275,210,30,15);

//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
line(285, 211, 271, 179);
noStroke();
fill(22, 0, 148);
triangle(264, 173, 271, 188, 274, 175);

//toes
noStroke();
fill(25, 5, 230);
ellipse(260,213,10,10);
ellipse(272,215,10,10);
ellipse(284,215,10,10);
} 

//head
{
//light
noStroke();
fill(27, 0, 204);
quad(210, 115, 270, 115, 290, 140, 190, 140);
quad(215, 170, 265, 170, 286, 150, 194, 150);
ellipse(240,160,64,30);
ellipse(240,142,100,40);
ellipse(215,125,25,35);
ellipse(265,125,25,35);

//dark
noStroke();
fill(18, 0, 184);
quad(215, 170, 265, 170, 286, 150, 194, 150);
ellipse(240,160,64,30);
noFill();
stroke(18, 0, 184);
strokeWeight(5);
arc(240,135,153,30,55,125);
noStroke();

//more light stuff
noStroke();
fill(27, 0, 204);
ellipse(240,145,60,10);
}

//eyes
{

noStroke();
fill(255, 255, 255);
ellipse(210,130,30,30);
ellipse(270,130,30,30);
fill(0, 0, 0);
ellipse(213,132,25,25);
ellipse(268,132,25,25);
}

//right wing
{

noStroke();
fill(20, 5, 165);
triangle(300, 130, 315, 150, 335, 145); 
quad(280, 165, 295, 165, 315, 150, 300, 130);

noFill();
stroke(22, 0, 148);
strokeWeight(6);
line(300, 130, 280, 160); 
line(300, 130, 334, 145);  
line(300, 130, 310, 150); 
}

}

//dracko shading
{


//head shading
{
//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
arc(218,140,128,69,30,66);
line(279, 151, 268, 161);
line(230, 171, 245, 171);
noStroke();
fill(22, 0, 148);
triangle(280, 145, 290, 144, 280, 155);
triangle(213, 168, 228, 166, 228, 175);
}






}

popMatrix();    
};
var Dracko_tree = function(x,y,size){

pushMatrix();    
translate(x, y);
scale(size +0.3);
translate(-275, -195);
//dracko
{
//left leg behind body
{
translate(0,25);
//toes
noStroke();
fill(25, 5, 230);
ellipse(209,197,15,10);
ellipse(205,201,15,10);
//leg
noStroke();
fill(20, 5, 165);
quad(202, 197, 229, 202, 245, 175, 225, 175);
ellipse(215,200,30,13);
translate(0,-25);

//left front leg shading
{
noFill();
stroke(22, 0, 148);
strokeWeight(8);
line(235, 206, 224, 226);
strokeWeight(4);
noStroke();
fill(22, 0, 148);
triangle(217, 231, 222, 225, 228, 228);
}



} 

//left wing
{
noStroke();
fill(18, 0, 184);
triangle(215, 145, 175, 189, 265, 155); 
quad(240, 180, 280, 185, 260, 155, 210, 150);

noFill();
stroke(22, 0, 148);
strokeWeight(6);
line(176, 186, 226, 130); 
 
}

//body and tail
{
//light part of body and tail
noStroke();
fill(27, 0, 204);
bezier(215, 170, 230, 245, 280, 231, 295, 200); 
bezier(340, 165, 330, 245, 290, 225, 275, 225); 
ellipse(280,216,80,25);
ellipse(242,170,52,40);
ellipse(258,190,30,30);
ellipse(295,202,30,21);
noFill();
stroke(27, 0, 204);
strokeWeight(5);
arc(287,145,110,100,25,100);
arc(302,140,110,110,75,130);
arc(310,125,110,170,113,150);


}

//body shading
{
//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
arc(296,187,75,75,15,76);
arc(284,191,110,75,111,123);
line(300, 225, 267, 226);
line(333, 194, 338, 169);
strokeWeight(4);
noStroke();
fill(22, 0, 148);
triangle(243, 220, 251, 225, 256, 219);

}

//tail spike
{
noStroke();
fill(115, 100, 255);
triangle(325, 169, 341, 155, 346, 175); 
fill(94, 84, 209);
triangle(335, 172, 341, 155, 346, 175);
}


//right leg in front of body
{
translate(70,45);
scale(0.9);
//toe
fill(25, 5, 230);
ellipse(290,212,15,10);
//leg
noStroke();
fill(18, 0, 184);
ellipse(265,179,20,10);
quad(260, 210, 290, 210, 275, 180, 255, 180);
ellipse(275,210,30,15);
//right front leg shading
{
noFill();
stroke(22, 0, 148);
strokeWeight(8);
line(272, 181, 285, 210);
strokeWeight(4);
noStroke();
fill(22, 0, 148);
triangle(263, 175, 272, 176, 280, 211);
}
//toes
fill(25, 5, 230);
ellipse(260,213,10,10);
ellipse(272,215,10,10);
ellipse(284,215,10,10);
scale(1.1);
translate(-70,-40);
} 

//left leg in front of body
{
translate(0,25);
//toe
fill(25, 5, 230);
ellipse(290,212,15,10);
//leg
noStroke();
fill(18, 0, 184);
ellipse(265,179,20,10);
quad(260, 210, 290, 210, 275, 180, 255, 180);
ellipse(275,210,30,15);
//left front leg shading
{
noFill();
stroke(22, 0, 148);
strokeWeight(8);
line(269, 180, 287, 211);
strokeWeight(4);
noStroke();
fill(22, 0, 148);
triangle(260, 174, 272, 177, 268, 187);
}
//toes
fill(25, 5, 230);
ellipse(260,213,10,10);
ellipse(272,215,10,10);
ellipse(284,215,10,10);
translate(0,-25);
} 

//head
{
//light
noStroke();
fill(27, 0, 204);
quad(210, 115, 270, 115, 290, 140, 190, 140);
quad(215, 170, 265, 170, 286, 150, 194, 150);
ellipse(240,160,64,30);
ellipse(240,142,100,40);
ellipse(215,125,25,35);
ellipse(265,125,25,35);

//dark
noStroke();
fill(18, 0, 184);
quad(215, 170, 265, 170, 286, 150, 194, 150);
ellipse(240,160,64,30);
noFill();
stroke(18, 0, 184);
strokeWeight(5);
arc(240,135,153,30,55,125);
noStroke();

//more light stuff
noStroke();
fill(27, 0, 204);
ellipse(240,145,60,10);
}

//eyes
{

noStroke();
fill(255, 255, 255);
ellipse(210,130,30,30);
ellipse(270,130,30,30);
fill(0, 0, 0);
ellipse(213,132,25,25);
ellipse(268,132,25,25);
}

//right wing
{

noStroke();
fill(18, 0, 184);
triangle(315, 145, 326, 176, 368, 190); 
fill(20, 5, 165);
quad(275, 190, 300, 195, 330, 180, 315, 145);

noFill();
stroke(22, 0, 148);
strokeWeight(6);
line(314, 143, 275, 188); 
line(314, 143, 370, 188);   
line(314, 143, 328, 177);  
}

}

//dracko shading
{

//head shading
{
//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
arc(218,140,128,69,30,66);
line(279, 151, 268, 161);
line(230, 171, 245, 171);
noStroke();
fill(22, 0, 148);
triangle(280, 145, 290, 144, 280, 155);
triangle(213, 168, 228, 166, 228, 175);
}


}

popMatrix();    
};
var Dracko_ultimate = function(x,y,size){

pushMatrix();    
translate(x, y);
scale(size + 0.5);
translate(-190, -225);

//dracko
{
//right leg behind the gecko
{
//toe
noStroke();
fill(27, 0, 204);
ellipse(260,276,15,10);
ellipse(258,269,15,10);
//right leg behind the gecko
noStroke();
fill(18, 0, 184);
quad(263, 275, 239, 275, 235, 240, 265, 225);
ellipse(251,274,24,17);
}

//left leg behind the gecko
{
//toes
fill(25, 5, 230);
ellipse(174,263,15,10);
ellipse(175,268,15,10);
//leg
noStroke();
fill(18, 0, 184);
ellipse(165,265,30,20);
quad(150, 265, 180, 265, 185, 230, 145, 230);


}

//right wing
{
noStroke();
fill(20, 5, 165);
triangle(339, 215, 265, 179, 300, 155); 
fill(18, 0, 184);
quad(300, 155, 220, 210, 180, 215, 215, 175);

noFill();
stroke(22, 0, 148);
strokeWeight(6);
line(300, 156, 205, 218); 
line(300, 156, 339, 213); 
}

//inbetween dark and light part of body
{
fill(18, 0, 184);
noStroke();
ellipse(240,180,55,100);
ellipse(233,215,80,55);
quad(215, 165, 265, 165, 273, 215, 208, 225);
quad(187, 234, 200, 254, 250, 240, 208, 225);
ellipse(190,225,120,50);
}

//left front leg
{
//toe
fill(25, 5, 230);
ellipse(141,271,15,10);
//leg
noStroke();
fill(27, 0, 204);
ellipse(130,253,25,30);
ellipse(130,268,30,20);
ellipse(150,226,40,30);
ellipse(135,237,20,15);
quad(125, 235, 175, 230, 145, 250, 117, 245);
quad(146, 256, 144, 264, 116, 250, 115, 268);
bezier(120, 275, 100, 230, 155, 215, 133, 229); 
bezier(135, 270, 160, 245, 140, 240, 155, 215);
//left front leg shading
{
//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
arc(172,275,70,84,188,274);

}
//toes
noStroke();
fill(25, 5, 230);
ellipse(118,274,10,10);
ellipse(129,277,10,10);
ellipse(140,274,10,10);
}

//right front leg
{
//toe
fill(25, 5, 230);
ellipse(215,277,15,10);
//leg
noStroke();
fill(27, 0, 204);
ellipse(200,258,30,50);
ellipse(200,275,30,20);
quad(185, 275, 215, 277, 225, 230, 185, 230);
//right front leg shading
{
//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
arc(188,225,66,94,-19,13);
line(220, 233, 212, 281);
noStroke();
fill(22, 0, 148);
triangle(217, 195, 223, 207, 215, 210);
}
//toes
fill(25, 5, 230);
ellipse(188,281,10,10);
ellipse(200,283,10,10);
ellipse(212,282,10,10);
}

//tail
{
noStroke();
fill(27, 0, 204);
triangle(105, 207, 159, 210, 132, 228); 
triangle(148, 214, 107, 209, 99, 186); 
triangle(94, 161, 119, 215, 97, 199); 
triangle(123, 208, 107, 209, 90, 161); 
triangle(116, 213, 106, 198, 165, 212);
noFill();
stroke(27, 0, 204);
strokeWeight(5);
bezier(130, 225, 70, 200, 110, 150, 75, 150); 
bezier(150, 208, 89, 200, 110, 150, 75, 150); 
noStroke();
fill(115, 100, 255);
triangle(62, 147, 85, 145, 76, 156); 
fill(94, 84, 209);
triangle(77, 147, 85, 145, 76, 156); 
fill(27, 0, 204);
ellipse(81,151,5,5);
}

//tail Shading
{
noFill();
stroke(22, 0, 148);
strokeWeight(7);
arc(144,160,95,91,112,171); 
line(130, 204, 147, 209);
noStroke();
fill(22, 0, 148);
triangle(91, 153, 94, 168, 104, 174);
triangle(160, 205, 150, 207, 148, 214);
}

//body
{
    
noStroke();
fill(27, 0, 204);
quad(135, 240, 195, 235, 200, 200, 145, 211);
ellipse(185,215,75,30);
ellipse(210,220,30,55);
noFill();
stroke(27, 0, 204);
strokeWeight(5);
bezier(206, 197, 165, 210, 190, 200, 158, 207);
}

//left wing
{
noStroke();
fill(18, 0, 184);
triangle(45, 215, 100, 195, 135, 140); 
quad(135, 140, 200, 210, 165, 215, 100, 195);

noFill();
stroke(22, 0, 148);
strokeWeight(6);
line(135, 143, 197, 205); 
line(135, 143, 44, 213); 
line(135, 143, 100, 193); 
}

//head
{
//light
noStroke();
fill(27, 0, 204);
quad(210, 115, 270, 115, 290, 140, 190, 140);
quad(215, 170, 265, 170, 286, 150, 194, 150);
ellipse(240,160,64,30);
ellipse(240,142,100,40);
ellipse(215,125,25,35);
ellipse(265,125,25,35);

//dark
noStroke();
fill(18, 0, 184);
quad(215, 170, 265, 170, 286, 150, 194, 150);
ellipse(240,160,64,30);
noFill();
stroke(18, 0, 184);
strokeWeight(5);
arc(240,135,153,30,55,125);
noStroke();

//more light stuff
noStroke();
fill(27, 0, 204);
ellipse(240,145,60,10);
}

//eyes
{

noStroke();
fill(255, 255, 255);
ellipse(210,130,25,25);
ellipse(270,130,25,25);
fill(0, 0, 0);
ellipse(213,132,20,20);
ellipse(268,132,20,20);
}
}

//dracko shading
{
//fill(22, 0, 148); 

//body shading
{
//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
arc(233,208,75,60,15,76);
arc(230,202,75,75,15,76);
line(245, 237, 227, 242);
line(263, 161, 269, 214);
line(163, 243, 180, 245);
strokeWeight(4);
line(245, 237, 224, 244);
noStroke();
fill(22, 0, 148);
triangle(220, 249, 226, 247, 225, 237);
triangle(180, 249, 185, 250, 185, 242);
triangle(153, 245, 162, 246, 163, 239);

}

//head shading
{
//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
arc(218,140,128,62,30,56);
line(279, 151, 268, 161);
line(230, 166, 250, 166);
noStroke();
fill(22, 0, 148);
triangle(280, 145, 290, 144, 280, 155);
triangle(213, 168, 228, 161, 231, 171);
}

//right front leg shading
{
//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
arc(188,225,66,94,-19,13);
line(220, 233, 214, 270);
noStroke();
fill(22, 0, 148);
triangle(217, 195, 223, 207, 215, 210);
fill(27, 0, 204);
ellipse(208, 212, 18, 31);
}

//left front leg shading
{
//shading
noFill();
stroke(22, 0, 148);
strokeWeight(8);
arc(172,275,70,84,221,282);

}

//legs behind dracko
{
noFill();
stroke(22, 0, 148);
strokeWeight(8);
line(180, 246, 175, 268);   
line(260, 232, 259, 273); 
}




}

popMatrix();    
};
}

//vars
{
var logged_in = false;
    
var username_type = "Username";
var password_typt = "Password";
var membersScroll = 0;
var projectsScroll = 0;
var programsScroll = 0;
var foundersScroll = 0;
var slide_num = 6;
var projects_num = 1;
var page = 6; 
var y = year();
var f = createFont("sans-serif");
//color(125, 125, 125);
var Background = color(255, 255, 255);
var color1 = color(115,115,115);
}

//stuff
{
var gecko_Icon = function(x,y,size){

pushMatrix();    
translate(-370, -160);
translate(x, y);
scale(size);


//light
{
noStroke();
fill(27, 0, 204);
quad(210, 115, 270, 115, 290, 140, 190, 140);
quad(215, 170, 265, 170, 286, 150, 194, 150);
ellipse(240,160,64,30);
ellipse(240,142,100,40);
ellipse(215,125,25,35);
ellipse(265,125,25,35);

}

//dark
{
//head
noStroke();
fill(22, 0, 148);
quad(215, 170, 265, 170, 286, 150, 194, 150);
ellipse(240,160,64,30);
noFill();
stroke(22, 0, 148);
strokeWeight(5);
arc(240,135,153,30,55,125);
noStroke();

}

//more light stuff
{
noStroke();
fill(27, 0, 204);
ellipse(240,145,60,10);
}

//eyes
{

noStroke();
fill(255, 255, 255);
ellipse(210,130,25,25);
ellipse(270,130,25,25);
fill(0, 0, 0);
ellipse(213,132,20,20);
ellipse(268,132,20,20);
}

/*
//mouth
noStroke();
fill(95, 0, 0);
ellipse(240,147,50,10);

//tongue
fill(195, 0, 0);
bezier(255, 145, 275, 150, 250, 200, 245, 150); 
fill(175, 0, 0);
ellipse(250,150,15,10);
ellipse(254,149,15,10);
ellipse(250,147,15,10);

*/

popMatrix();    
};

var button = function(x, y, w, h,textm,textS, were){
    pushMatrix();
    
    fill(115, 115, 115);
    if(page === were){
    fill(5, 5, 195);    
    }
    
    //mouse is pressed
    if(mouseX > x && mouseX < x + w && mouseY > y-20 && mouseY < y + h ){
    noStroke();
    fill(5, 5, 195);
    if(mouseIsPressed){
    
    page = were;    
    }
    
    }
    
    //button
    {
    noStroke();
    rect(x,y,w,h);
    
    textAlign(CENTER);
    textSize(textS);
    text(textm,x +w/2,y+h-5);
    
}
    
    
    popMatrix();  
};

var member_card = function(number,x,y,w,h,username,rank,job,profile,avatar,active){
    pushMatrix();
    //rectMode(CENTER);
    translate(x+90,y + membersScroll+20);

    
    //rect
    {
    //original color
    noFill();
    
    //size change
    if(mouseX > x +100 && mouseX < x + w +100 && mouseY > y + membersScroll +160 && mouseY < y + membersScroll + h +160){
    noFill();
    w = w +20;
    translate(-10,0);
    }
    
    strokeWeight(3);
    stroke(150, 150, 150);
    if(username_type === username){
    stroke(110, 224, 255);    
    }
    rect(10,160,w,h, 2);
    rect(15,165,65,65,2);
    
    if(active === true){
    noStroke();
    fill(0, 190, 250);
    rect(285,170,20,10);
    }
    else if(active === false){
    noStroke();
    fill(255, 0, 0);
    rect(285,170,20,10);
    }
    else{
    noStroke();
    fill(153, 153, 153);
    rect(285,170,20,10);   
    }
    
    }
    
    //subpage link stuff
    {
    if(mouseIsPressed && mouseX > x +100 && mouseX < x + w +100 && mouseY > y + membersScroll +160 && mouseY < y + membersScroll + h +160){
    
    println("\n\n\n\n" +username +"'s Profile:\n"+profile+"\n\n");
    
    }
    }
    
    //text
    {
    fill(0, 0, 0);
    textSize(19);
    textAlign(LEFT);
    text(username, 85, 185);
    textSize(17);
    text("Skill level: "+ rank, 85, 205);
    text("Job: "+ job, 85, 225);
    }
    
        
    if (keyIsPressed && keyCode === DOWN) {
        membersScroll -= 0.5;
    }  

    if (keyIsPressed && keyCode === UP) {
        membersScroll += 0.5;
    }  
    
    if(keyIsPressed && keyCode === UP && membersScroll > 0){
        membersScroll -= 0.5;
    }
    
    if(keyIsPressed && keyCode === DOWN && membersScroll < -our_members.length*75){
        membersScroll += 0.5;
    }
    
    //Avatar
    {
    if(rank === "Beginner"){
    Dracko_seed(331,381,0.3);

    }
    if(rank === "Familiar"){
    Dracko_seedling(375,373,0.3); 
    }
    if(rank === "Intermediate"){
    Dracko_sapling(50,195,0.15);
    }
    if(rank === "Advanced"){
    Dracko_tree(50,205,-0.006);    
    }
    if(rank === "Expert"){
    Dracko_ultimate(48,205,-0.29);
    
}
    }

    
    
    popMatrix();
};
var Founders_card = function(number,x,y,w,h,username,size,rank,about,profile,place,activity){
    pushMatrix();
    //rectMode(CENTER);
    translate(0,0);
    translate(x,y + foundersScroll);
    for (var i = number -1; i < number ; i+=1) {
    var a = i *135;
    translate(0,a);
    
    }

    //rect
    {
    //original color
    fill(255, 255, 255);
    stroke(150, 150, 150);
    //color change
    if(mouseX > x +10 && mouseX < x + w +10 && mouseY > number*135 + foundersScroll +20 + y && mouseY < number*135 + foundersScroll + h +25+y){
    fill(165, 165, 165);
    stroke(85, 85, 85);
    w = w +40;
    translate(-20,0);
    if(mouseIsPressed){
    println("\n\n\n\n" +username +"'s Profile:\n"+profile+"\n\n");
    }
    }
    
    strokeWeight(3);
    rect(10,160,w,h,5);
    rect(15,165,65,65,2);
    noStroke();
    fill(0, 0, 0,30);
    quad(210, 160, 250, 160, 90, 285, 52, 285);
    quad(260, 160, 273, 160, 120, 285, 102, 285);

    }
    
    //activity stuff
    {
    fill(0, 0, 0);
    textSize(19);
    text("Activity:", 205, 242);

    if(activity === 0){
    fill(0, 0, 0);
    textSize(14);
    text("?", 276, 241);
    noFill();
    stroke(0, 0, 0);
    strokeWeight(2);
    rect(273,229,15,15);
    }
    if(activity === 1){
    fill(0, 255, 0);
    }
    if(activity === 2){
    fill(255, 255, 0);    
    }
    if(activity === 3){
    fill(255, 0, 0);    
    }
    if(activity > 0){
    stroke(0, 0, 0);
    strokeWeight(2);
    rect(273,229,15,15);
    }
    }
    
    //text
    {
    fill(0, 0, 0);
    textSize(size);
    text(username, 85, 195);
    textSize(19);
    text(place, 85, 222);
    textSize(15);
    text("BIO:\n"+ about, 20, 246);

    }
    
    //controls
    {    
    if (keyIsPressed && keyCode === DOWN) {
        foundersScroll = foundersScroll - 1.0;
    }  

    if (keyIsPressed && keyCode === UP) {
        foundersScroll = foundersScroll + 1.0;
    }  
    
    if(keyIsPressed && keyCode === UP && foundersScroll > 0){
        foundersScroll = foundersScroll - 1.0;
    }
    
    if(keyIsPressed && keyCode === DOWN && foundersScroll < -2555){
        foundersScroll = foundersScroll + 1.0;
    }
    }
    
    //Avatar
    {
    if(rank === 1){
    Dracko_seed(331,381,0.3);

    }
    if(rank === 2){
    Dracko_seedling(375,373,0.3); 
    }
    if(rank === 3){
    Dracko_sapling(50,195,0.15);
    }
    if(rank === 4){
    Dracko_tree(50,205,-0.006);    
    }
    if(rank === 5){
    Dracko_ultimate(48,205,-0.29);
    
}
    }
    
    popMatrix();
};

var projects = function(number,y,w,h,name,textsize,started,link){
    pushMatrix();
    translate(0,0);
    translate(0,y + projectsScroll -40);
    for (var i = number -1; i < number ; i+=1) {
    var a = i *60;
    translate(0,a);
    
    }

    //rect
    {
    //original color
    fill(255, 255, 255);
    
    //color change
if(mouseX > 130 && mouseX < 130 + 250 +10 && mouseY > number*60 + projectsScroll +130 && mouseY < number*60 + projectsScroll + 55 +130){
    fill(255, 255, 255);
    
    if(mouseIsPressed){
        
        println("\nlink:\n" + link + "\n\n\n");
    }
    }
    
    stroke(115,115,115);
    strokeWeight(3);
    rect(130,170,250,55,2);
    
    }
    
    //text
    {
    textAlign(CENTER);    
    fill(115,115,115);
    textSize(textsize);
    text(name, 250, 205);
    textSize(12.5);
    text("Started: "+started, 250, 220);
    }
    
    //controls
    {    
    if (keyIsPressed && keyCode === DOWN) {
        projectsScroll = projectsScroll - 2;
    }  

    if (keyIsPressed && keyCode === UP) {
        projectsScroll = projectsScroll + 2;
    }  
    
    if(keyIsPressed && keyCode === DOWN && projectsScroll < 45){
        projectsScroll = projectsScroll + 2;
    }
    
    if(keyIsPressed && keyCode === UP && projectsScroll > 205){
        projectsScroll = projectsScroll - 2;
    }
    
    
    }
    

    textAlign(CENTER);
    popMatrix();
};
var programs = function(number,y,w,h,name,textsize,date,link){
    pushMatrix();
    translate(0,0);
    translate(0,y + programsScroll -40);
    for (var i = number -1; i < number ; i+=1) {
    var a = i *60;
    translate(0,a);
    
    }

    //rect
    {
    //original color
    fill(255, 255, 255);
    
    //color change
if(mouseX > 130 && mouseX < 130 + 250 +10 && mouseY > number*60 + programsScroll +130 && mouseY < number*60 + programsScroll + 55 +130){
    fill(255, 255, 255);
    
    if(mouseIsPressed){
        
        println("\nlink:\n" + link + "\n\n\n");
    }
    }
    
    stroke(115,115,115);
    strokeWeight(3);
    rect(130,170,250,55,2);
    
    }
    
    //text
    {
    textAlign(CENTER);    
    fill(115,115,115);
    textSize(textsize);
    text(name, 250, 200);
    textSize(16);
    text(date, 250, 220);

    }
    
    //controls
    {    
    if (keyIsPressed && keyCode === DOWN) {
        programsScroll = programsScroll - 2;
    }  

    if (keyIsPressed && keyCode === UP) {
        programsScroll = programsScroll + 2;
    } 
    
    if(keyIsPressed && keyCode === DOWN && programsScroll < 45){
        programsScroll = programsScroll + 2;
    }
    
    if(keyIsPressed && keyCode === UP && programsScroll > 205){
        programsScroll = programsScroll - 2;
    }
    
    
    }
    

    textAlign(CENTER);
    popMatrix();
};
var Cursor1 = function(x,y){
noStroke();
fill(0, 20, 245);
triangle(x +-2, y +0, x +0, y +25, x +6, y +15);
fill(0, 15, 200);
triangle(x +-2, y +0, x +20, y +15, x +6, y +15);
};
var button_square = function(x, y, h, w, textm, textS, were){

    
    //button
    {
    strokeWeight(3);
    stroke(0, 68, 255);
    noFill();
    rect(x,y,w,h,1);
    
}
    
    //mouse is pressed
    if(mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h ){
    noStroke();
    fill(0, 0, 0,50);
    rect(x,y,w,h,2); 
  
    if(mouseIsPressed && textm === "LOG OUT"){
    logged_in = false;
    page = were; 
    }
    else if(mouseIsPressed){
    page = were; 
    }
    
    }
    
    //text
    {
    textAlign(CENTER,CENTER);
    textSize(textS);
    fill(0, 68, 255);
    text(textm,x +w/2,y+h/2+1);
    }
};
}

//pages
{
var login_page = function(){
background(255, 255, 255);
    
//text
{
textSize(50);
textAlign(CENTER,CENTER);
fill(0, 0, 0);
textSize(15);
text("Hover over the text rects to type", width/2 +0, height/2-88); 

fill(0, 16, 156);
textSize(25);
text("DRACKO", width/2, height/2-117); 
gecko_Icon(257,15,1.5);
}


//username typing thing
{

fill(255, 255, 255);
noFill();
stroke(115, 115, 115);
strokeWeight(4);
rect(width/2 -115,height/2-60,230,40,15);

textSize(25);
textAlign(CENTER);

if(mouseX > width/2 -115 && mouseX < width/2 -115 +230 && mouseY > height/2-60 && mouseY < height/2-60+40){
noStroke();
fill(255, 255, 255,25);
rect(width/2 -115,height/2-60,230,40,15);
    
frameRate(20);
if(round(frameCount/10)%2 === 0){
    fill(115, 115, 115);
} else{
    fill(115, 115, 115, 0);
}
text("|", textWidth(username_type)/2 +width/2+5,height/2 -32);
}

fill(115, 115, 115);
text(username_type, width/2,height/2 -31);

} 

//password typing thing
{
fill(255, 255, 255);
noFill();
stroke(115, 115, 115);
strokeWeight(4);
rect(width/2 -115,height/2,230,40,15);

textSize(25);
textAlign(CENTER);

if(mouseX > width/2 -115 && mouseX < width/2 -115+230 && mouseY > height/2  && mouseY < height/2 +40){
    
noStroke();
fill(255, 255, 255,25);
rect(width/2 -115,height/2,230,40,15);
    
frameRate(20);
if(round(frameCount/10)%2 === 0){
    fill(115, 115, 115);
} else{
    fill(115, 115, 115, 0);
}
text("|", textWidth(password_typt)/2 +width/2 +4,height/2 +29);
}



fill(115, 115, 115);
text(password_typt, width/2,height/2 +30);


}

//clear button
{
    
strokeWeight(5);
stroke(190, 0, 0);
fill(190, 0, 0);
if(mouseX > width/2 -115 && mouseX < width/2 -115+60 && mouseY > height/2+60 && mouseY < height/2 +125){

strokeWeight(5);
stroke(225, 0, 0);
fill(225, 0, 0);
}

textSize(90);
textAlign(CENTER);
text("×", width/2 -85, height/2+124);

noFill();
rect( width/2-115, height/2+60, 60, 60, 10);  




}

//guest login button
{
strokeWeight(5);
stroke(0, 165, 210);
fill(0, 165, 210);

if(mouseX > width/2 -40 && mouseX < width/2 -40+80 && mouseY > height/2+60 && mouseY < height/2 +125){
strokeWeight(5);
stroke(0, 185, 210);
fill(0, 185, 210);
}

textSize(20);
textAlign(CENTER);
text("GUEST\nLOGIN", width/2, height/2+85);

noFill();
rect( width/2-40, height/2+60, 80, 60, 10);  





}

//continue button
{
    
strokeWeight(5);
stroke(0, 185, 45);
fill(0, 185, 45); 

if(mouseX > width/2 +50 && mouseX < width/2 +110 && mouseY > height/2+60 && mouseY < height/2 +125){
    
strokeWeight(5);
stroke(0, 200, 50);
fill(0, 200, 50); 

}

textSize(90);
textAlign(CENTER);
text(">", width/2 +81, height/2+123);

noFill();
rect(width/2 +50, height/2+60, 60, 60, 10);






}


};
var home_page = function(){
    
    //background
    {
    background(Background);
    fill(255, 255, 255);
    noStroke();
    noStroke();
}
    
    //slid
    {
    Dracko_ultimate(250,300);  
    }
    
    //text
    {
    textAlign(CENTER); 
    
    textFont(f,50);
    fill(15, 10, 125);
    text("Welcome",250,410);
    textFont(f,25);
    text(username_type,250,440);
    if(username_type === "Guest"){
        
    }
    else{
    textFont(f,15);
    text("Please check out the projects page and help finish a program.\nThank you =)",9,317,120,400);    
    }
    }
    
};
var projects_page = function(){

    background(Background);
    
    fill(255, 255, 255);
    textAlign(CENTER); 
    text("Arrow keys\n to move projects\n up and down",250,142);
    textAlign(LEFT);

    //projects
    {
    projects(1,60,305,255,"Ninja Rush",25,"?/?/2019","https://www.khanacademy.org/computer-programming/ninja-rush-wip/4759085062766592");
    
    projects(2,60,305,255,"Ember Island",25,"?/?/2022","https://www.khanacademy.org/computer-programming/a-game-wip/5489850556923904");
    
    projects(3,60,305,255,"Plateformer",25,"6/22/2022","https://www.khanacademy.org/computer-programming/plateformer/6431807822675968");
    }
    
};
var programs_page = function(){

    background(Background);
    
    fill(255, 255, 255);
    textAlign(CENTER); 
    text("Arrow keys\n to move projects\n up and down",250,142);
    textAlign(LEFT);

    //programs
    {
    programs(1,60,305,255,"Camp fire stories",25,"11/5/2021","https://www.khanacademy.org/computer-programming/camp-fire-stories/4895810654257152");
    }
    
};
var join_page = function(){

    background(Background);
    
    //join text
    {
    textSize(20);
    fill(color1);
    textAlign(CENTER);
    text("To join please answer the questions in the code, \nand comment it in the joining thread in T&T", 250, 185);

    }
    

    
};
var about_page = function(){
    background(Background);
    
    //about text
    {
    textSize(20);
    textAlign(CENTER);
    fill(color1);
    text("Team Dracko was founded in 2019, in 2021\nit was stoped and started up again in 2022\nTeam Dracko is a group of graphic designers\nand game devolopers.\n\nWe currently have "+ our_members.length +" members,\nbut we are constantly looking out for new recruits! \nConsider joining Team Dracko!\n\n\n*Please read over our list of requirements \n  before considering an application*", 250, 160);

    }
    
};
var member_page = function(){

    background(Background);
    textAlign(CENTER); 
    textFont(f,15);
    fill(255, 255, 255);
    text("Arrow keys\n to go \nUp and Down", 445, 200);
    textAlign(LEFT);
    
    //Members
    {
    //image(getImage("avatars/leaf-blue"), 100, 100);
    //Members();
    var y = -95;
    var number = -1;
    for(var i=0; i<our_members.length;i++) {

    y+=80;
    number++;
    member_card(number,0,y,300,75,our_members[i].username,our_members[i].skill_level,our_members[i].job,our_members[i].profile_link,our_members[i].avatar,our_members[i].active);

}
  
    
    }
    


    
};
}

draw = function() { 

    switch(page) {
        case 0: home_page();break; 
        case 1: projects_page();break;
        case 2: programs_page();break;
        case 3: join_page();break;
        case 4: about_page();break;
        case 5: member_page();break;
        case 6: login_page();break;
    }
    
    //copy right stuff
    {
    noStroke();
    textAlign(CENTER);
    fill(115, 115, 115);
    rect(0,460,500,40);
    textSize(17);
    fill(255, 255, 255);
    text("© "+ y + " TeamDracko By: Galaxy Ranger ©", 255, 485);
    textAlign(LEFT);
    }
    
    //Taskbar
    {
    if(page === 6){}
    else{
    stroke(115, 115, 115);
    strokeWeight(4);
    fill(255, 255, 255);
    rect(-3,-3,506,136);   
    textAlign(LEFT); 
    
    textFont(f,65);
    fill(5, 5, 195);
    text("T        D", 2, 65);
    textFont(f,50);
    text(" EAM      RACKO", 29, 65);
    textAlign(LEFT);
    
    //buttons
    {
    button(15, 120, 70, 4, "HOME", 14, 0);
    button(95, 120, 70, 4, "PROJECTS", 11.5, 1);
    button(175, 120, 70, 4, "PROGRAMS", 10.5, 2);
    button(255, 120, 70, 4, "JOIN", 13, 3);
    button(340, 120, 70, 4, "ABOUT", 13, 4);
    button(420, 120, 70, 4, "MEMBERS", 11.5, 5);
    button_square(435, 5, 20, 60, "LOG OUT", 11.9, 6, 255, 255, 255);
    
    }
    }
}

    //Cursor Stuff
    {
    cursor("none");
    Cursor1(mouseX,mouseY);
    }
    
    
};
   

mouseClicked = function(){
    
//clear button
if(mouseX > width/2 -115 && mouseX < width/2 -115+60 && mouseY > height/2+60 && mouseY < height/2 +125){
username_type = "Username";
password_typt = "Password";
}  

//guest button
if(mouseX > width/2 -40 && mouseX < width/2 -40+80 && mouseY > height/2+60 && mouseY < height/2 +125){
page = 0;
username_type = "Guest";
}

//enter button
if(mouseX > width/2 +50 && mouseX < width/2 +110 && mouseY > height/2+60 && mouseY < height/2 +125 && logged_in === false){
    
for (var i = 0; i < our_members.length; i+=1) {
    var p = i * 1;
  
if(username_type === our_members[p].username && password_typt === our_members[p].password){
logged_in = true; 
page = 0;
}
} 


}





};
 
//typing stuff
{
keyPressed = function(){
    
    //username
    if(mouseX > width/2 -115 && mouseX < width/2 -115 +230 && mouseY > height/2-60 && mouseY < height/2-60+40 && page === 6){

    
        username_type = username_type+key.toString();
        if(keyCode === BACKSPACE){
            username_type=username_type.slice(0,-2);
        } else if(keyCode === SHIFT){
            username_type=username_type.slice(0,-1);
        } else if(keyCode === ALT){
            username_type=username_type.slice(0,-1);
        } else if(keyCode === CONTROL){
            username_type=username_type.slice(0,-1);
        } else if(keyCode === ENTER){
            username_type=username_type.slice(0,-1);
        } else if(keyCode === LEFT){
            username_type=username_type.slice(0,-1);
        } else if(keyCode === RIGHT){
            username_type=username_type.slice(0,-1);
        } 
    }
    
    //password
    if(mouseX > width/2 -115 && mouseX < width/2 -115+230 && mouseY > height/2  && mouseY < height/2 +40 && page === 6){
        

        
        password_typt = password_typt+key.toString();
        if(keyCode === BACKSPACE){
            password_typt=password_typt.slice(0,-2);
        } else if(keyCode === SHIFT){
            password_typt=password_typt.slice(0,-1);
        } else if(keyCode === ALT){
            password_typt=password_typt.slice(0,-1);
        } else if(keyCode === CONTROL){
            password_typt=password_typt.slice(0,-1);
        } else if(keyCode === ENTER){
            password_typt=password_typt.slice(0,-1);
        }else if(keyCode === LEFT){
            password_typt=password_typt.slice(0,-1);
        } else if(keyCode === RIGHT){
            password_typt=password_typt.slice(0,-1);
        }
    }
    
};
} 


 

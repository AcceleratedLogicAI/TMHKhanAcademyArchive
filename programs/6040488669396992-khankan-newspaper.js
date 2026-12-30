var TopGuide = function(){
    
    noStroke();

fill(219, 144, 4);

rect(3, 3, 577, 100);

textSize(50);

fill(3, 0, 0);

text("KhanKan!", 175, 70);

};

var Text = function(){
    
    stroke(255, 255, 255);
    
    strokeWeight(3);
    
    fill(3, 3, 3);

rect(50, 175, 485, 305);

fill(252, 252, 252);

textSize(30);

text("KhanKan! Is out!", 170, 215);

textSize(25);

text("KhanKan! Is released we are the newest KA Newspaper! The site is completely made out of PJS and we are hiring! The sign-up is in the T&T (Tip & Thanks) we are hiring at all different postitions so sign-up!", 75, 255, 450, 600);

};

draw = function() {
    
    background(3, 3, 3);
    
    Text();
    
    TopGuide();
    
};

//Alright. So lets start with the basics



//This is a Constructor function. It must be defined with a name that starts with a capital letter:
var Example = function(x, y, width, height, name/*These are the paremeters. They can be anything*/){
    //So let's start with the new keyword, this. Here's how you use it:
    this.x = x;
    //Alright, so you define this.oneOfTheParemetersNames as that paremeter and you do the same for the rest like this:
    this.y = y;
    this.width = width;
    this.height = height;
    //Of course, sometimes you can change the paremeters a little bit. I'll explain what this does a bit later in the tutorial:
    this.name = "Name: "+name;
    //You can also define this as a function with paremeters or no paremeters, as well as an array or object
    this.circle = function(xc, yc, widthc, heightc){
        fill(255, 0, 0);
        ellipse(xc, yc, widthc, heightc);
    };
};













/**Alright, so that was a constructor function. But how do we actually use that thing?
 * Well, that's what this section of the tutorial is going to explain
 * This is a method:
 **/
 //Okay, so what exactly is this thing. Well this is a method to the constructor function we just made. You shouldn't put paremeters in a method unless the paremeter is specific to that method and that paremeter is not mentioned in the constructor function
Example.prototype.iCantThinkOfAName = function(){
    //Put whatever code you want here. For this example, this function is just going to have one circle
    //And yeah, we can call that function from earlier
    this.circle(this.x, this.y, this.width, this.height);
    //Alright, so here we are going back to the constructor function, using the paremeters it stored with the this keyword, and using them again here
    //So, remember that name paremeter that we changed back in the constructor function. Well, we are going to use that here. Try removing the "Name: "+ and see what happens
    textAlign(CENTER, CENTER);
    fill(0, 0, 0);
    textSize(this.width/10);
    text(this.name, this.x, this.y);
};
//Alright, so that's methods. And yes, a constructor function can have more than one method. Lets make another one:
Example.prototype.party = function(){
    if(mouseIsPressed === true && mouseX > this.x-(this.width/2) && mouseX < this.x+(this.width/2) && mouseY > this.y-(this.height/2) && mouseY < this.y+(this.height/2)){
        fill(random(0, 255), random(0, 255), random(0, 255));
        ellipse(this.x, this.y, this.width, this.height);
        textAlign(CENTER, CENTER);
        fill(0, 0, 0);
        textSize(this.width/10);
        text(this.name, this.x, this.y);
    }
};


















//This is a new keyword, new. Here's how we use it:
var x = new Example(200, 200, 200, 200, "Sir Bobkins");
//So we define the variable as new and then the constructor functions name and then all the paremeters. Try changing some of the paremeters. Maybe change the x coordinate, or the name? Now, let's actually use this thing. Also, you can input a function, object, or array in the new like this:
var z = new Example([200, 200], {x:200, y: 200}, function(){});
//Of course, our methods in this program are not meant to be inputed with a function, so we are not going to use it



//We're putting this in a draw loop so it runs forever
draw = function() {
    background(255, 255, 255);
    x.iCantThinkOfAName();
    //There we go. Now, how does this work. Well first of all, x is storing all the paremters     that we have. Then we call the method iCantThinkOfAName and give those paremeters to the     constructor function. Then we change those paremeters like we did with name, or we don't       change them, and finally, they go to the method in which we use the this keyword to access     them, and we finally run the method to draw our beautiful circle. Alright, there are         things that I skipped that are not that important, like how a method can have 2 constructor     function, but again, they are not that important. You can watch the KA tutorials to learn     about them if you like. Alright, so now we are done. Thanks for using this tutorial


    //And lastly, lets call the other method
    x.party();
};
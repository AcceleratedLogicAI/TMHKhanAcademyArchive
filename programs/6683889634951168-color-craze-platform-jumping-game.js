/**
 *    FAQ   
 * 
 * Q: You're back?
 * 
 * A: No. I already moved on from this place. I might occassionally do something for no reason but it's not really likely. I'm right now focusing on moving on to off-KA projects
 * 
 * Q: What are you up to?
 * 
 * A: Nothing much. Right now studying game design in a university in Tokyo. So I guess I need to graduate first.
 * 
 * Q: About the DUMMY thing...
 * 
 * A: Not important. If you're curious you can check out the link in the code to KWC's answer. But if I were to make this game now I definitely wouldn't put it.
 * 
 * Q: Will you finish working on this game?
 * 
 * A: No.
 * 
 * Q: What about NIGHTMARE?
 * 
 * A: Also no.
 * 
*/

//If the program is taking so long to load for some reason, try spam clicking the 'Restart' button or reloading the page

//BIG THANKS TO M.GH FOR FIXING THE LETTER "r"
//AND ALSO TO TALHA MUHIB FOR THE GAME NAME


setup = function() {
  
  //https://www.khanacademy.org/computer-programming/peppermint-falls-chalet/5061077834006528?qa_expand_key=ag5zfmtoYW4tYWNhZGVteXJvCxIIVXNlckRhdGEiTHVzZXJfaWRfa2V5X2h0dHA6Ly9ub3VzZXJpZC5raGFuYWNhZGVteS5vcmcvZWZhNjYzMDRlMzZmMjA3ODc3NjY0MTFhZmVlYWFmM2EMCxIIRmVlZGJhY2sYgICAwMWBlgoM
  
  //Confirm defenition of "__env__.DUMMY" (a no-op function) You can also learn what it means by copy-pasting the link above (make sure you copy the WHOLE link)
  if (!this.DUMMY) { this.DUMMY = this.draw || function() {}; }
  
  //reset draw and setup
  this.draw = this.DUMMY;
  this.setup = this.DUMMY;
  
  this.program = null; //de-reference "program" if it's already in __env__ to free memory.
  this.program = {};
  
  this.key = void 0; //reset key (void takes a value and returns undefined)
  
  this.program.main = function(pjs) {
    
    /**Width & Height*/
    var width = pjs.width,
    height = pjs.height,
    
    /**MODE Constants*/
    PConst = pjs.PConstants,
    CORNER = PConst.CORNER,
    CENTER = PConst.CENTER,
    TOP = PConst.TOP,
    ROUND = PConst.ROUND,
    BEVEL = PConst.BEVEL,
    LINES = PConst.LINES,
    SQUARE = PConst.SQUARE,
    BASELINE = PConst.BASELINE,
    PROJECT = PConst.PROJECT,
    
    /**Blur Filter Constant*/
    BLUR = PConst.BLUR,
    
    /**Keyboard Constants*/
    LEFT = PConst.LEFT,
    RIGHT = PConst.RIGHT,
    UP = PConst.UP,
    DOWN = PConst.DOWN, 
    
    /**Conversion From Degree To Radian*/
    DEG_TO_RAD = Math.PI/180,
    
    /**Math Object*/
    Math = pjs.Math,
    
    /**Execution Variables*/
    funcs = [], //array storing the funtions to be executed
    
    /**Current Page Variable*/
    page = null,
    scenes = null,
    
    /**Array Containging Switch Buttons*/
    switchButtons = [], //defined to be able to control switchButtons automatically
    
    /**Mouse Click Detection Variables*/
    mouse = {
      x: 0,
      y: 0,
      clicked: false,
      rightClicked: false,
    },
    
    /**Object Holding Keys Info (is/are (a) key(s) pressed or released?)*/
    keys = {},
    
    /**Fonts & Text Settings*/
    calibri = pjs.createFont("Calibri"),
    calibriBold = pjs.createFont("Calibri Bold"),
    
    /**Transition Animation*/
    trans = {
      active: false, //is the transition active?
      out: false, //is it fade in or out?
      fade: 255, //transperancy
      next: "", //the next page
      func: null //the function that needs to run during the transition if needed
    },
    
    /**Increment (Decrement) Loop Closure*/
    //Can anyone PLEASE come up with a better name?
    //the reason this exists is because I'm too lazy to write loops
    incLoop = (function() {
      
      var i; //define variable for loop
      
      return function(start, limit, inc, func) {
        
        i = start; //set initial value
        
        //these two conditions prevent the while loop to run forever
        
        if (inc === 0) { return; } //do nothing if inc is equal to 0
        
        //make sure that if the starting number is less than the limit, inc is positive, and if the starting number is larger than the limit, inc is negative
        if ((start < limit && inc < 0) || (start > limit && inc > 0)) { inc = -inc; }
        
        //set the limit
        while (start < limit ? i < limit : i > limit) {
          
          func(i); //run function that should be in the code
          
          i += inc; //increment loop
        }
        
      };
      
    })(),
    
    /**Random Function*/
    //get random number between min inclusive and max exclusive (it basically replaces pjs.random)
    random = function(min, max) {
      
      //set min and max's default to 0
      min = min || 0; 
      max = max || 0;
      
      //in case max is somehow less than min, treat max as min
      //Math.random returns a number between 0 inclusive and 1 exclusive
      var ans = Math.random() * Math.abs(max - min) + (min < max ? min : max);
      
      //if somehow the answer is equal to max (or min, if max is somehow less than min), return min instead
      return (ans === (min < max ? max : min)) ? (min < max ? min : max): ans;
    },
    
    /**Lerp Function*/
    lerp = function(num1, num2, amount) { return (num2 - num1) * amount + num1; },
    
    /**Cosine Function*/
    cos = function(degrees) { return Math.cos(degrees * DEG_TO_RAD); },
    
    /**Sine Function*/
    sin = function(degrees) { return Math.sin(degrees * DEG_TO_RAD); },
    
    /**Constrain a number between two values*/
    constrain = function(value, min, max) {
      
      //return the maximum number if value hits or exceeds the limit
      if (value >= max) { return max; } 
      else if (value <= min) { return min; } //same thing for the minimum
      else { return value; } //otherwise do nothing to the value
    };
    
    /*********************************Allocating Memory**********************************/
    
    //More info: https://www.khanacademy.org/computer-programming/pooled-particle-emitters/6708812203900928?qa_expand_key=ag5zfmtoYW4tYWNhZGVteXJvCxIIVXNlckRhdGEiTHVzZXJfaWRfa2V5X2h0dHA6Ly9ub3VzZXJpZC5raGFuYWNhZGVteS5vcmcvZWZhNjYzMDRlMzZmMjA3ODc3NjY0MTFhZmVlYWFmM2EMCxIIRmVlZGJhY2sYgICdvN2fpgkM
    //https://www.khanacademy.org/computer-programming/particle-animation-without-leak/4726558531551232
    
    //makes a new instance of an object
    pjs.DUMMY.constructor.prototype.makeNewInst = function() {
      
      var obj = Object.create(this.prototype);
      this.apply(obj, arguments);
      
      return obj;
    };
    
    //Function that bind an object pool
    var allocate = function(ctor, initial_size) {
      
      //if the constructor already has the pool attached to it, expand the pool and exit
      if (ctor.usingPool) {
        
        ctor.expandPool(initial_size);
        return;
      }
      
      var pool = [], //this is the pool that stores the objects 
      idx = 0; //index of the object that we want to use
      
      ctor.expandPool = function(newSize) {
        
        if (newSize <= pool.length) { return; } //if the new size for the pool is less or equals the length of the pool, do nothing
        
        var n = 0,
        howMany = newSize - pool.length; //how many objects should be added?
        
        while (n < howMany) {
            
          //add one instance of the class to the pool without the constructor being called on it yet
          pool.push(
            Object.create(ctor.prototype)
          );
          
          n ++;
        }
        
      };
      
      ctor.makeNewInst = function() {
        
        //if all objects are used, expand the pool
        if (idx >= pool.length) {  ctor.expandPool(idx + 1); }
        
        var obj = pool[idx];
        obj.pool_idx = idx ++; //set object's pool index to the current index and add 1 to the current one
        obj.inPool = false; //is the object "active"?
        
        ctor.apply(obj, arguments);
        
        return obj;
      };
      ctor.prototype.destroy = function() {
        
        //if destroy is called somehow on an object that's already in pool, do nothing and exit
        if (this.inPool) { return; }
        
        //swap between the last object in the pool and this object
        var end_obj = pool[--idx]; //make a copy of the end object
        
        pool[idx] = this; //put this object in the end object's place
        pool[this.pool_idx] = end_obj; //put the end object in this object's place
        
        //change the objects' pool indices
        end_obj.pool_idx = this.pool_idx; 
        this.pool_idx = idx; 
        this.inPool = true; //the object is returned into the pool
      };
      ctor.expandPool(initial_size);
      ctor.usingPool = true; //the object now has a pool attached to it
    },
    
    /************************************************************************************/
    
    
    /****************************Game Variables & Functions******************************/
    
    //main game objects (and arrays)
    g, 
    player, 
    Platform, platforms, 
    Coin, coins,
    danger, 
    PowerUp, GiveTry, Shield, Magnet, powerups,
    
    //loop through arrays that holds objects
    objLoop = function(arr, dead, specialFunc, dFunc) {
      
      //loop through the array
      for (var i = arr.length - 1; i >= 0; i --) {
        
        arr[i].draw(); //draw element
        
        if (specialFunc) { specialFunc(arr[i]); } //call any special function if it's defined
        
        if (arr[i][dead]) {
          
          if (dFunc) { dFunc(); } //call any special function when the element is destroyed
          
          arr[i].destroy(); //return it back to the pool
          arr[i] = null; //dereference current element to prevent any further usage
          arr.splice(i, 1); //remove element
        }
      }
      
    },
    
    //a closure that returns animation function
    animate = function(imgs, speed) {
      
      //set the limit and animation variable
      var limit = imgs.length, anim = 0, fr;
      
      return function(x, y, w, h) {
        
        //make sure animation is updated once each iteration of "draw()"
        if (fr !== pjs.frameCount) {
          //go to the next image each "speed" frames
          if (pjs.frameCount % speed === 0) {
            anim ++;
            
            //reset to first image when it gets to the last image
            if (anim === limit) { anim = 0; }
          }
          fr = pjs.frameCount;
        }
        
        //draw image
        pjs.image(imgs[anim], x, y, w, h);
      };
      
    },
    
    animateCoin, //animation for coins
    
    //rotatePoint function just uses the formula that finds the coordinates after rotating them around origin, I got it from a Math fascicle (or whatever it's called) I use in school
    //x coordinate of A(x, y) after being rotated d degrees around the origin (0, 0):
    //x * cos(d) - y * sin(d)
    //y coordinate:
    //x * sin(d) + y * cos(d)
    //if the point is not around the origin, then the initial coordinates can be added to the result
    rotatePoint = function(x, y, degree, xOff, yOff) {
      
      //xOff and yOff are basically the initial coordinates of the point
      xOff = xOff || 0; //offset (translate) x
      yOff = yOff || 0; //offset (translate) y
      
      return {x: xOff + (x * cos(degree) - y * sin(degree)), y: yOff + (x * sin(degree) + y * cos(degree))};
    },
    
    //detects collision between a circle and a polygon
    cirPolyCollide = (function() {
      
      //variables used in the collision detection
      var ix, iy, jx, jy,
      dx, dy, 
      cx, cy, 
      vx, vy, 
      t, 
      nx, ny, nd, 
      inside = false;
      
      return function(cir, poly) {
        
        var nodesNum = poly.nodes.length;
        inside = false;
        
        //if polygon's nodes is null, do nothing
        if (poly.nodes === null) { return; }
        
        //loop through the nodes
        for (var i = 0, j = nodesNum - 1; i < nodesNum; j = i++) {
          
          ix = poly.nodes[i].x; //the x coordinate of a point on the polygon
          iy = poly.nodes[i].y; //the y coordinate of a point on the polygon
          jx = poly.nodes[j].x; //the x coordinate of the next point on the polygon
          jy = poly.nodes[j].y; //the y coordinate of the next point on the polygon
          
          dx = jx - ix; //the line segment's x difference
          dy = jy - iy; //the line segment's y difference
          
          cx = cir.x + cir.s / 2; //x coordinate of the center of the circle
          cy = cir.y + cir.s / 2; //y coordinate of the center of the circle
          
          vx = cx - ix; //the difference between the x center the circle and one line endpoint
          vy = cy - iy; //the difference between the y center of the circle and one line endpoint
          
          /* 
            t is the ratio of the distance between one endpoint of the line to the line's length
            The line segment from the new point's coordinates (ix + dx * t, iy + dy * t) to the center of the circle should be perpendicular to the polygon's line segment
            The slope is (y2 - y1) / (x2 - x1), the perpendicular slope is negative reciprocal of the other, or -(x2 - x1) / (y2 - y1). This means that the new line segment's slope is equal to -dx / dy
            
            (iy + dy * t - cy) / (ix + dx * t - cx) = -dx / dy
            iy - cy is equal to -vy, and ix - cx is equal to -vx
            (dy * t - vy) / (dx * t - vx) = -dx / dy
            
            Using the cross multiplication method, the equation ends up with this
            dy * (dy * t - vy) = -dx * (dx * t - vx)
            dy * (dy * t - vy) + dx * (dx * t - vx) = 0
            
            Use the distributive property to be able to work with t
            (dy * dy * t) - (vy * dy) + (dx * dx * t) - (vx * dx) = 0
            (dy * dy + dx * dx) * t - (vy * dy + vx * dx) = 0
            (dy * dy + dx * dx) * t = (vy * dy + vx * dx)
            t = (vy * dy + vx * dx) / (dy * dy + dx * dx)
            
          */
          t = (vy * dy + vx * dx) / (dy * dy + dx * dx);
          t = t < 0 ? 0 : t > 1 ? 1 : t; //keep it between 1 and 0
          
          nx = t * dx - vx; //the x difference between the new point and the circle's center
          ny = t * dy - vy; //the y difference between the new point and the circle's center
          nd = nx * nx + ny * ny; //the distance between the new point and the circle's center
          
          //check if the line is colliding with the circle
          if (nd < cir.s * cir.s / 4) { return true; } 
          
          //check if the circle is between the line and it's on the right side
          //if there are odd number of lines in the left side, then the circle is inside the polygon
          if (nx < 0 && (iy < cy) !== (jy < cy)) { inside = !inside; }
          
        }
        
        return inside; //return result
      };
      
    })(),
    
    /************************************************************************************/
    
    
    /*******************************Collision Object*************************************/
    
    collision = {
      square: {
        rectangle: function(square, rec) {
          
          return (square.x + square.s > rec.x && square.y + square.s > rec.y && square.x < rec.x + rec.w && square.y < rec.y + rec.h); //check if certain points of the square are inside the rectangle
        },
        circle: function(cir, sqr) { return cirPolyCollide(cir, sqr); } //collide circle with square, treating the square like any random polygon (because it rotates)
      },
      circle: {
        circle: (function() {
          
          var disX, disY, dis;
          
          return function(cir1, cir2) {
            
            //calculate x and y distance
            disX = cir2.x - cir1.x;
            disY = cir2.y - cir1.y;
            
            return (disY*disY + disX*disX < (cir1.s / 2 + cir2.s / 2) * (cir1.s / 2 + cir2.s / 2));
          };
          
        })(),
      },
      triangle: {
        circle: function(cir, tri) { return cirPolyCollide(cir, tri); } //collide circle with triangle
      },
      hexagon: {
        circle: function(cir, hxgon) { return cirPolyCollide(cir, hxgon); } //collide circle with hexagon
      }
    },
    
    /************************************************************************************/
    
    
    /***********************************Custom Font**************************************/
    
    CustomFont = (function() {
      
      //Credit to Berg to most of this function
      //Profile: https://www.khanacademy.org/profile/kaid_119019902152621622818502
      var upper_case = function(char) {
        var U_CASE = /[A-Z]/; //a regular expression containing all capital words
        return U_CASE.test(char); //is the character upper case?
      },
      
      //draw font letters (and characters)
      drawCharacter = function(character) {
        
        //draw the letter
        switch (character) {
            case "A":
              pjs.line(2, 30, 15, 1);
              pjs.line(28, 30, 15, 1);
              pjs.line(5, 20, 25, 20);
            break;
            case "B":
              pjs.line(7, 1, 5, 30); 
              pjs.arc(10, 8, 22, 14, -98, 90);
              pjs.arc(10, 22, 32, 16, -97, 108);
            break;
            case "C":
              pjs.arc(17, 15, 30, 29, 49, 308);
            break;
            case "D":
              pjs.line(4, 1, 4, 31);
              pjs.arc(10, 17, 36, 31, -126, 112);
            break;
            case "E":
              pjs.line(6, 1, 5, 30);
              pjs.line(5, 30, 24, 30);
              pjs.line(5, 15, 23, 15);
              pjs.line(6, 1, 25, 1);
            break;
            case "F":
              pjs.line(4, 1, 4, 30);
              pjs.line(4, 15, 18, 15);
              pjs.line(4, 1, 24, 1);
            break;
            case "G":
              pjs.arc(17, 16, 27, 30, 46, 301);
              pjs.line(21, 17, 27, 17);
              pjs.line(27, 25, 27, 18);
            break;
            case "H":
              pjs.line(4, 1, 4, 31);
              pjs.line(3, 15, 28, 15);
              pjs.line(26, 1, 26, 31);
            break;
            case "I":
              pjs.line(10, 1, 10, 30);
              pjs.line(3, 1, 17, 1);
              pjs.line(3, 31, 17, 31);
            break;
            case "J":
              pjs.bezier(18, 1, 37, 35, 5, 38, 7, 23);
              pjs.line(9, 1, 28, 1);
            break;
            case "K":
              pjs.line(7, 1, 7, 31);
              pjs.line(24, 1, 9, 15);
              pjs.line(27, 31, 7, 15);
            break;
            case "L":
              pjs.line(6, 1, 6, 31);
              pjs.line(7, 31, 26, 31);
            break;
            case "M":
              pjs.line(6, 1, 3, 31);
              pjs.line(6, 1, 15, 21);
              pjs.line(24, 1, 15, 21);
              pjs.line(24, 1, 27, 31);
            break;
            case "N":
              pjs.line(6, 1, 6, 31);
              pjs.line(6, 1, 24, 31);
              pjs.line(24, 1, 24, 31);
            break;
            case "O":
              pjs.ellipse(15, 17, 25, 31);
            break;
            case "P":
              pjs.line(6, 1, 6, 31); 
              pjs.bezier(5, 19, 39, 25, 35, -8, 4, 3);
            break;
            case "Q":
              pjs.ellipse(15, 16, 27, 30);
              pjs.line(18, 28, 30, 30);
            break;
            case "R":
              pjs.line(6, 1, 5, 31); 
              pjs.arc(8, 10, 36, 16, -98, 97);
              pjs.line(25, 30, 6, 16);
            break;
            case "S":
              pjs.bezier(26, 9, 19, -8, -16, 7, 16, 17);
              pjs.bezier(3, 24, 10, 44, 41, 23, 16, 17);
            break;
            case "T":
              pjs.line(15, 1, 15, 31);
              pjs.line(3, 2, 28, 2);
            break;
            case "U":
              pjs.bezier(4, 20, 2, 36, 28, 36, 26, 20);
              pjs.line(4, 1, 4, 20);
              pjs.line(26, 1, 26, 20);
            break;
            case "V":
              pjs.line(2, 1, 15, 31);
              pjs.line(28, 1, 15, 31);
            break;
            case "W":
              pjs.line(2, 1, 6, 30);
              pjs.line(15, 5, 6, 30);
              pjs.line(15, 5, 24, 30);
              pjs.line(28, 1, 24, 30);
            break;
            case "X":
              pjs.line(4, 1, 26, 31);
              pjs.line(26, 1, 4, 31);
            break;
            case "Y":
              pjs.line(2, 1, 12, 17);
              pjs.line(23, 1, 12, 17);
              pjs.line(12, 17, 12, 30);
            break;
            case "Z":
              pjs.line(4, 1, 25, 1);
              pjs.line(5, 30, 26, 30);
              pjs.line(26, 1, 5, 30);
            break;
            case "a":
              pjs.bezier(16, 30, -6, 35, 1, 10, 14, 17);
              pjs.bezier(16, 17, 14, 29, 17, 25, 16, 32);
            break;
            case "b":
              pjs.line(4, 0, 5, 29);
              pjs.bezier(5, 28, 25, 40, 12, -4, 4, 20);
            break;
            case "c":
              pjs.bezier(16, 28, -6, 41, 2, 7, 16, 18);
            break;
            case "d":
              pjs.line(16, 0, 16, 29);
              pjs.bezier(16, 28, -3, 36, 2, 7, 16, 18);
            break;
            case "e":
              pjs.bezier(4, 23, 0, 17, 16, 10, 18, 23);
              pjs.bezier(3, 23, 2, 28, 7, 33, 17, 29);
              pjs.line(3, 23, 18, 23);
            break;
            case "f":
              pjs.line(2, 7, 2, 30);
              pjs.line(1, 16, 7, 16);
              pjs.arc(5.5, 8, 6, 13, 180, 355);
            break;
            case "g":
              pjs.ellipse(10, 22, 13, 17);
              pjs.bezier(17, 15, 22, 66, -2, 47, 3, 37);
            break;
            case "h":
              pjs.line(3, 2, 3, 29);
              pjs.bezier(17, 30, 20, 11, 3, 7, 3, 30);
            break;
            case "i":
              pjs.line(5, 20, 5, 29);
              pjs.ellipse(5, 11, 1, 1);
            break;
            case "j":
              pjs.bezier(7, 19, 12, 33, 5, 48, 1, 35);
              pjs.ellipse(5, 10, 1, 1);
            break;
            case "k":
              pjs.line(5, 2, 5, 30);
              pjs.line(15, 5, 7, 20);
              pjs.line(19, 30, 7, 20);
            break;
            case "l":
              pjs.line(5, 0, 5, 30);
            break;
            case "m":
              pjs.line(4, 14, 4, 30);
              pjs.bezier(10, 30, 10, 6, 1, 18, 4, 30);
              pjs.bezier(17, 30, 20, 6, 8, 18, 10, 30);
            break;
            case "n":
              pjs.line(3, 17, 3, 30);
              pjs.bezier(18, 31, 20, 11, 2, 11, 4, 30);
            break;
            case "o":
              pjs.ellipse(10, 22, 14, 15);
            break;
            case "p":
              pjs.line(4, 18, 4, 44); 
              pjs.bezier(4, 30, 21, 38, 24, 12, 4, 18);
            break;
            case "q":
              pjs.line(17, 18, 17, 38); 
              pjs.ellipse(11, 20, 12, 15);
            break;
            case "r":
              pjs.line(4, 18, 4, 30);
              pjs.bezier(18, 19, 14, 14, 4, 13, 4, 30);
            break;
            case "s":
              pjs.bezier(16, 18, 12, 8, -5, 20, 10, 22);
              pjs.bezier(4, 26, 3, 34, 24, 33, 10, 22);
            break;
            case "t":
              pjs.line(4, 2, 4, 30);
              pjs.line(0, 13, 10, 14);
            break;
            case "u":
              pjs.bezier(4, 16, 3, 38, 16, 31, 16, 16);
              pjs.line(16, 16, 16, 30);
            break;
            case "v":
              pjs.line(4, 15, 10, 30);
              pjs.line(16, 15, 10, 30);
            break;
            case "w":
              pjs.line(2, 15, 6, 30);
              pjs.line(10, 15, 6, 30);
              pjs.line(10, 15, 14, 30);
              pjs.line(18, 15, 14, 30);
            break;
            case "x":
              pjs.line(3, 15, 17, 30);
              pjs.line(17, 15, 3, 30);
            break;
            case "y":
              pjs.bezier(4, 18, 0, 36, 21, 29, 15, 17);
              pjs.bezier(15, 19, 21, 45, 5, 50, 3, 39);
            break;
            case "z":
              pjs.line(4, 15, 15, 15);
              pjs.line(5, 30, 15, 30);
              pjs.line(16, 15, 5, 30);
            break;
            case ".":
              pjs.ellipse(5, 30, 2, 2);
            break;
            case "!":
              pjs.line(5, 0, 4, 21);
              pjs.ellipse(4, 30, 2, 2);
            break;
            case "?":
              pjs.bezier(6, 16, 25, 4, -1, -5, 3, 8);
              pjs.line(6, 16, 5, 25);
              pjs.ellipse(5, 30, 2, 2);
            break;
            case ",":
              pjs.line(4, 26, 2, 32);
            break;
            case "'":
              pjs.line(6, 2, 4, 11);
            break;
            case "/":
              pjs.line(3, 30, 17, 0);
            break;
            case "-":
              pjs.line(8, 20, 2, 20);
            break;
            case ":":
              ellipse(5, 13, 2, 2);
              ellipse(5, 29, 2, 2);
            break;
            case "0":
              ellipse(10, 15, 17, 28);
            break;
            case "1":
              line(7, 2, 7, 28);
              line(7, 2, 3, 8);
            break;
            case "2":
              bezier(5, 10, 7, -8, 31, 5, 4, 28);
              line(4, 28, 18, 28);
            break;
            case "3":
              bezier(4, 8, 10, -9, 27, 11, 11, 15);
              bezier(4, 26, 10, 36, 27, 20, 11, 15);
            break;
            case "4":
              line(15, 1, 15, 28);
              line(15, 1, 2, 20);
              line(19, 17, 2, 20);
            break;
            case "5":
              line(4, 3, 15, 3);
              line(4, 3, 5, 12);
              bezier(4, 26, 16, 33, 22, 9, 5, 12);
            break;
            case "6":
              bezier(9, 28, -6, 27, 1, 3, 14, 2);
              ellipse(9, 20, 15, 16);
            break;
            case "7":
              line(17, 2, 2, 3);
              line(18, 2, 6, 28);
            break;
            case "8":
              ellipse(10, 7, 12, 11);
              ellipse(10, 20, 14, 16);
            break;
            case "9":
              ellipse(9, 8, 13, 15);
              line(11, 29, 16, 8);
            break;
        }
      },
      
      //The font characters
      chars = "AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz.,!?'/-:0123456789", 
      font = {
        white: {},
        black: {}
      }, //font object that stores all character images
      loaded = false,
      img, //a character's image
      curChar = 0, //current character
      col = 0, //current font's color (0 is black, 1 is white)
      
      loadCustomFont = (function() {
        
        var letterWidth; //the width of the letter
        
        return function(character) {
          
          //Upper case letters (with exception of 'I')
          if (upper_case(character) && character !== "I") {
            
            letterWidth = 32;
            
          } else if (character === "f" || character === "i" || character === "j" || character === "l" || character === "t" || character === " " || character === "." || character === "," || character === "'" || character === "!" || character === "-") { //check for certain thin characters
            
            letterWidth = 12;
            
          } else { //the rest of the characters
            
            letterWidth = 22;
          }
          
          //draw character
          background(0, 0, 0, 0);
          
          pushMatrix();
          translate(0, 1);
          drawCharacter(character);
          popMatrix();
          
          img = pjs.get(0, 0, letterWidth, 72); //turn into an image
          return img;
        };
        
      })();
      
      return {
        load: function() {
          
          if (!loaded) {
            
            //draw characters, and add them to the appropriate object
            pjs.noFill();
            pjs.strokeWeight(3);
            pjs.stroke(col === 1 ? 255 : 0);
            
            font[col === 1 ? "white" : "black"][chars.charAt(curChar)] = loadCustomFont(chars.charAt(curChar));
            curChar ++; //go to next character
            
            //check if all font characters are loaded
            if (curChar === chars.length) {
              
              //if only one color is loaded (black), load the other color, otherwise loading is complete
              if (col === 1) { loaded = true; } else { col ++; curChar = 0; }
            }
          } else {
            
            //de-reference "img"
            img = null;
            
            //go to menu
            trans.next = "logo";
            trans.active = true;
          }
            
        },
        text: (function() {
           
          var t, //used later in splitting a sentence to an array containing the letters (even spaces)
          txtLine, 
          space, //space between words
          lineDis, //distance between lines
          n, l; //while loop variables
          
          return function(string, x, y, col) {
            
            if (typeof string !== "string") { string += ""; } //turn numbers to strings
            
            txtLine = string.split("\n"); //make an array of multiple lines (if \n is not used, it'll return an array containing the whole sentence)
            space = 0;
            lineDis = 0;
            n = 0;
            col = col || "black";
            
            pjs.pushMatrix();
            
            pjs.translate(x, y);
            pjs.scale(this.scaleText / 22);
            
            //loop through lines
            while (n < txtLine.length) {
              
              t = txtLine[n].split(""); //split them to arrays containing letters
              space = 0; //reset spacing
              l = 0; //reset loop
              
              //loop through letters
              while (l < t.length) {
                
                if (upper_case(t[l]) && t[l] !== "T" && t[l] !=="Y" && t[l] !== "I") { //check if the letter is upper case (with exception of some letters)
                  
                  pjs.image(font[col][t[l]], l * 22 + space, lineDis);
                  space += 10; //increase space
                  
                } else if (t[l] === "f" || t[l] === "i" || t[l] === "j" || t[l] === "l" || t[l] === "t" || t[l] === " " || t[l] === "." || t[l] === "," || t[l] === "'" || t[l] === "!" || t[l] === "-" || t[l] === "1" || t[l] === ":") { //check for certain thin letters (or spaces, punctuation marks, etc.)
                  
                  if (t[l] !== " ") { 
                    
                    pjs.image(font[col][t[l]], l * 22 + space, lineDis); 
                  }
                  
                  space -= 10; //decrease space
                  
                  
                } else if (chars.includes(t[l])) { //the rest of the letters
                  
                  pjs.image(font[col][t[l]], l * 22 + space, lineDis);
                }
                
                l ++;
              }
              
              lineDis += 48 * this.scaleText / 10; //increase line distance when we get to the next line
              
              n ++;
            }
            
            popMatrix();
          };
          
        })(),
        textSize: function(s) { this.scaleText = s; },
        scaleText: 22
      };
      
    })(),
    
    /************************************************************************************/
    
    
    /************************************Graphics****************************************/
    
    //A closure that returns the object that stores graphics (credit to KWC)
    Graphics = (function() {
      
      var cache = Object.create(null), //make a dictionary to store cached graphics
      img, //a variable
      imgs_to_load = [], //an array containing the names of the images
      del = [], //array of images (and maybe functions) that I don't want
      onloadcomplete, //a function to run when the loading is complete
      cur_load = 0, //the current index of the imgs_to_load array
      
      stars = (function() {
        
        var sx, sy, ss, n, j;
        
        return function(x, y, s, num, rangeX, rangeY, trans, col) {
          
          trans = trans || 10; //set default value for transperancy
          col = col || color(255); //set default value for color
          
          pushMatrix();
          translate(x, y); //translate to the desired x and y positions
          noStroke();
          
          scale(s/20); //resize shape
          
          //make glowing stars
          incLoop(0, num, 1, function(i) {
            
            //random star positions
            sx = random(rangeX);
            sy = random(rangeY);
            
            //draw star and glow
            pjs.fill(255, 150);
            for (n = 0; n < 4; n ++) { pjs.ellipse(sx, sy, n, n); }
            
            pjs.fill(col, trans); //(I think this is the glow part)
            for (j = 0; j < 10; j ++) { pjs.ellipse(sx, sy, j, j); }
          });
          
          popMatrix();
        };
      })(),
      
      spaceLight = function(x, y, s, g, col, trans) {
        
        pjs.noStroke();
        
        //draw translucent ellipses over and over while increasing their size
        incLoop(0, trans, 1,
        function(i) {
          
          pjs.fill(col, trans + i * - 1.3);
          pjs.ellipse(x, y, i * g + s + 2, i * g + s);
        });
        
      },
      
      bubble = (function() {
        
        //list of colors for bubbles
        var cols = [ pjs.color(255, 186, 255), pjs.color(30, 255, 5), pjs.color(213, 255, 5), pjs.color(255, 117, 214) ];
        
        return function(x, y, s) {
          
          pjs.noStroke();
          pjs.fill(227, 255, 254, 180);
          
          pjs.ellipse(x, y, s, s); //bubble
          
          pjs.stroke(255, 150);
          pjs.noFill();
          pjs.strokeWeight(5 * s / 40);
          
          pjs.arc(x, y, s - 10 * s / 30, s - 10 * s / 30, 163, 298);
          
          pjs.stroke(cols[Math.floor(random(cols.length))], 50); //add random color
          pjs.strokeWeight(5 * s / 30);
          pjs.arc(x, y, s - 10 * s / 30, s - 10 * s / 30, -2, 80);
          
        };
        
      })(),
      
      bush = (function() {
        
        var s, ss, sss, n;
        
        return function(x, y, range, num, d) {
          
          num = num || 60; //set default for num
          d = d || 0; //set fedault for d
          
          incLoop(0, num, 1, function(i) {
            
            n = (i * 360 / num); //I think this is to make sure it forms a circle
            
            pjs.pushMatrix();
            
            //translate to the desired location and rotate
            pjs.translate(x, y);
            pjs.rotate(i);
            
            pjs.noStroke();
            
            //random sizzes
            s = random(5, 10);
            ss = random(10, 25);
            sss = random(2, 20);
            
            //draw the bush
            pjs.fill(17 - d, 128 - d, 54 -d );
            pjs.ellipse(cos(n) * random(range - 40), sin(n) * random(range - 40), s, ss);
            pjs.fill(11 - d, 156 -d , 59 - d);
            pjs.ellipse(cos(n) * random(range), sin(n) * random(range), sss, ss);
            pjs.fill(42 - d, 115 - d, 65 - d);
            pjs.ellipse(cos(n) * random(range), cos(n) * random(range), sss, s);
            pjs.fill(17 - d, 171 - d, 63 - d);
            pjs.ellipse(cos(n) * random(range), cos(n) * random(range), sss, s);
            
            pjs.popMatrix();
            
          });
        };
      })(),
      
      candy = function(c, x, y, s, r, showStick) {
        
        pjs.pushMatrix();
        
        //translate to desired place and rotate
        pjs.translate(x, y);
        pjs.rotate(r);
        pjs.scale(s/400);
        
        pjs.noStroke();
        
        //check if candy should be drawn with a stick or not
        if(showStick) {
          pjs.fill(255, 255, 255, 75);
          pjs.rect(-15, 170, 30, 600);
        }
        
        //draw candy
        pjs.fill(c);
        pjs.ellipse(0, 0, 400, 400);
        
        for(var i = 0; i < 15; i++) { pjs.ellipse(i * 6, 0, 10, 10); }
        
        pjs.fill(255, 255, 255, 13);
        pjs.ellipse(30, 30, 340, 340);
        
        for(var i = 0; i < 15; i++) {
          pjs.fill(c, 20);
          pjs.ellipse(i * 28 - 200, 15 + sin(i * 13) * 32, 40, 40);
            
          pjs.fill(255, 255, 255, 5);
          pjs.ellipse(i * 28 - 198, 17 + sin(i * 13) * 32, 35, 35);
        }
        
        pjs.popMatrix();
    },
      
      factories = {
        
        //graphics factories
        "default": function() {
          
          pjs.background(246);
          
          pjs.noStroke();
          pjs.fill(g.cols[0], 100);
          pjs.pushMatrix();
          pjs.translate(122, 346);
          pjs.scale(6.9);
          pjs.rotate(11);
          pjs.beginShape();
          
          pjs.vertex(7.5, -13);
          pjs.vertex(-7.5, -13);
          pjs.vertex(-15, 0);
          pjs.vertex(-7.5, 13);
          pjs.vertex(7.5, 13);
          pjs.vertex(15, 0);
          
          pjs.endShape(CLOSE);
          
          pjs.popMatrix();
          
          //square
          pjs.translate(71, 85);
          pjs.rotate(26);
          
          pjs.fill(g.cols[3], 100);
          pjs.rect(0, 0, 178, 178);
          
          pjs.resetMatrix();
          
          //tirangle
          pjs.fill(g.cols[2], 100);
          pjs.triangle(178, 310, 214, 72, 415, 196);
          
          //circle
          pjs.fill(g.cols[1], 100);
          pjs.ellipse(292, 335, 185, 185);
          
          img = [];
          img[0] = pjs.get(0, 50, 400, 400);
          img[1] = pjs.get(0, 0, width, height);
          
          return img;
          
        },
        seaBack: function() {
          
          pjs.background(91, 188, 207);
          pjs.noStroke();
          pjs.fill(255, 244, 196, 80);
          pjs.quad(171, 0, 231, 0, 265, 500, 98, 500);
          pjs.quad(382, 0, 329, 0, 327, 500, 455, 500);
          pjs.quad(127, 0, 60, 0, -12, 500, 126, 500);
          
          pjs.filter(BLUR, 2);
          
          return pjs.get(0, 0, width, height);
        },
        seaGround: function() {
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(66, 28, 0);
          
          pjs.beginShape();
          
          pjs.vertex(0, 401);
          pjs.bezierVertex(135, 380, 300, 396, 400, 405);
          pjs.vertex(400, 500);
          pjs.vertex(0, 500);
          
          pjs.endShape();
          
          pjs.noStroke();
          
          pjs.fill(89, 92, 32);
          pjs.beginShape();
          
          pjs.curveVertex(-36, 390);
          pjs.curveVertex(380, 411);
          pjs.curveVertex(320, 430);
          pjs.curveVertex(407, 440);
          pjs.curveVertex(311, 460);
          pjs.curveVertex(353, 491);
          pjs.curveVertex(3, 513);
          pjs.curveVertex(20, 456);
          pjs.curveVertex(-49, 434);
          pjs.curveVertex(77, 396);
          pjs.curveVertex(380, 411);
          pjs.curveVertex(371, 386);
          
          pjs.endShape();
          
          pjs.fill(179, 153, 111, 200);
          pjs.beginShape();
          
          pjs.curveVertex(19, 390);
          pjs.curveVertex(370, 412);
          pjs.curveVertex(316, 429);
          pjs.curveVertex(279, 444);
          pjs.curveVertex(417, 450);
          pjs.curveVertex(347, 467);
          pjs.curveVertex(420, 487);
          pjs.curveVertex(103, 490);
          pjs.curveVertex(186, 456);
          pjs.curveVertex(91, 434);
          pjs.curveVertex(227, 415);
          pjs.curveVertex(144, 400);
          pjs.curveVertex(159, 392);
          pjs.curveVertex(370, 412);
          pjs.curveVertex(524, 532);
          
          pjs.endShape();
          
          pjs.fill(87, 67, 46, 180);
          pjs.beginShape();
          
          pjs.curveVertex(-36, 383);
          pjs.curveVertex(181, 402);
          pjs.curveVertex(118, 415);
          pjs.curveVertex(431, 432);
          pjs.curveVertex(252, 452);
          pjs.curveVertex(255, 467);
          pjs.curveVertex(205, 484);
          pjs.curveVertex(297, 499);
          pjs.curveVertex(-97, 522);
          pjs.curveVertex(45, 485);
          pjs.curveVertex(68, 463);
          pjs.curveVertex(-41, 448);
          pjs.curveVertex(-9, 433);
          pjs.curveVertex(28, 414);
          pjs.curveVertex(181, 402);
          pjs.curveVertex(524, 532);
          
          pjs.endShape();
          
          pjs.fill(17, 43, 1);
          pjs.beginShape();
          
          pjs.curveVertex(200, 478);
          pjs.curveVertex(342, 429);
          pjs.curveVertex(342, 380);
          pjs.curveVertex(349, 333);
          pjs.curveVertex(337, 320);
          pjs.curveVertex(339, 301);
          pjs.curveVertex(322, 311);
          pjs.curveVertex(330, 347);
          pjs.curveVertex(326, 373);
          pjs.curveVertex(337, 399);
          pjs.curveVertex(329, 410);
          pjs.curveVertex(329, 429);
          pjs.curveVertex(325, 383);
          
          pjs.endShape();
          
          pjs.fill(33, 79, 5);
          pjs.beginShape();
          
          pjs.curveVertex(200, 478);
          pjs.curveVertex(329, 429);
          pjs.curveVertex(307, 400);
          pjs.curveVertex(322, 380);
          pjs.curveVertex(307, 348);
          pjs.curveVertex(323, 320);
          pjs.curveVertex(325, 298);
          pjs.curveVertex(302, 322);
          pjs.curveVertex(290, 347);
          pjs.curveVertex(305, 373);
          pjs.curveVertex(291, 385);
          pjs.curveVertex(303, 410);
          pjs.curveVertex(284, 429);
          pjs.curveVertex(325, 383);
          
          pjs.endShape();
          
          pjs.fill(5, 77, 35);
          pjs.beginShape();
          
          pjs.curveVertex(200, 478);
          pjs.curveVertex(231, 429);
          pjs.curveVertex(233, 400);
          pjs.curveVertex(264, 380);
          pjs.curveVertex(257, 348);
          pjs.curveVertex(277, 320);
          pjs.curveVertex(255, 298);
          pjs.curveVertex(253, 322);
          pjs.curveVertex(227, 347);
          pjs.curveVertex(245, 373);
          pjs.curveVertex(215, 385);
          pjs.curveVertex(211, 410);
          pjs.curveVertex(198, 429);
          pjs.curveVertex(285, 383);
          
          pjs.endShape();
          
          pjs.fill(196, 196, 196);
          pjs.ellipse(216, 416, 19, 15);
          pjs.ellipse(234, 416, 19, 15);
          pjs.ellipse(234, 425, 33, 15);
          pjs.ellipse(334, 416, 22, 16);
          pjs.ellipse(317, 415, 20, 21);
          pjs.ellipse(287, 426, 20, 16);
          
          
          pjs.fill(148, 148, 148);
          pjs.ellipse(226, 426, 23, 15);
          pjs.ellipse(209, 423, 20, 23);
          pjs.ellipse(349, 423, 39, 18);
          
          pjs.fill(219, 219, 219);
          pjs.ellipse(204, 429, 30, 15);
          pjs.ellipse(319, 427, 44, 15);
          
          pjs.fill(148);
          pjs.ellipse(301, 423, 20, 23);
          
          return pjs.get(0, 0, width, height);
        },
        seaMiddle: function() {
          
          pjs.background(0, 0, 0, 0);
          pjs.fill(51, 21, 0);
          
          pjs.beginShape();
          
          pjs.vertex(0, 65);
          pjs.vertex(77, 103);
          pjs.vertex(79, 108);
          pjs.vertex(70, 105);
          pjs.vertex(74, 113);
          pjs.vertex(60, 111);
          pjs.vertex(67, 118);
          pjs.vertex(8, 91);
          pjs.vertex(60, 251);
          pjs.vertex(41, 253);
          pjs.vertex(0, 122);
          
          pjs.endShape();
          
          pjs.fill(74, 31, 0);
          
          pjs.quad(1, 428, -5, 260, 254, 216, 195, 420);
          
          pjs.fill(0, 0, 0);
          
          pjs.beginShape();
          
          pjs.vertex(195, 421);
          pjs.vertex(122, 426);
          pjs.vertex(132, 416);
          pjs.vertex(133, 399);
          pjs.vertex(136, 395);
          pjs.vertex(146, 379);
          pjs.vertex(165, 375);
          pjs.vertex(166, 393);
          pjs.vertex(184, 386);
          pjs.vertex(196, 392);
          pjs.vertex(212, 361);
          
          pjs.endShape();
          
          pjs.beginShape();
          
          pjs.vertex(233, 289);
          pjs.vertex(226, 282);
          pjs.vertex(215, 284);
          pjs.vertex(207, 286);
          pjs.vertex(201, 294);
          pjs.vertex(193, 304);
          pjs.vertex(192, 316);
          pjs.vertex(189, 326);
          pjs.vertex(198, 335);
          pjs.vertex(200, 343);
          pjs.vertex(196, 353);
          pjs.vertex(204, 360);
          pjs.vertex(213, 357);
          pjs.vertex(216, 343);
          
          
          pjs.endShape();
          
          bubble(67, 200, 44);
          bubble(85, 229, 32);
          bubble(124, 137, 38);
          bubble(92, 137, 21);
          bubble(139, 104, 17);
          bubble(119, 283, 25);
          bubble(250, 185, 23);
          bubble(334, 180, 40);
          bubble(249, 308, 28);
          bubble(295, 236, 37);
          bubble(121, 236, 27);
          bubble(311, 262, 33);
          bubble(281, 277, 21);
          bubble(266, 338, 20);
          bubble(261, 277, 36);
          
          pjs.noStroke();
          pjs.strokeJoin(BEVEL);
          
          pjs.fill(230, 171, 7);
          pjs.ellipse(25, 393, 20, 20);
          pjs.ellipse(17, 393, 20, 20);
          pjs.ellipse(38, 393, 20, 20);
          pjs.ellipse(48, 391, 20, 20);
          pjs.ellipse(67, 393, 20, 20);
          pjs.ellipse(71, 394, 91, 20);
          pjs.ellipse(80, 389, 20, 20);
          pjs.ellipse(108, 394, 20, 20);
          
          pjs.strokeWeight(10);
          
          pjs.stroke(255, 204, 0, 20);
          pjs.noFill();
          
          incLoop(0, 16, 1, 
          function(i) { pjs.arc(59, 418, 93 + i * 3, 32 + i * 3, 201, 334); });
          
          
          pjs.stroke(255, 214, 92);
          pjs.fill(161, 79, 11);
          
          pjs.beginShape();
          
          pjs.vertex(20, 400);
          pjs.vertex(5, 391);
          pjs.vertex(5, 440);
          pjs.vertex(17, 447);
          
          pjs.endShape();
          
          pjs.rect(20, 400, 100, 50);
          
          return pjs.get(0, 0, width, height);
        },
        seaLights: function() {
          
          pjs.background(0, 0, 0, 0);
          
          pjs.noStroke();
          pjs.fill(255, 248, 219, 80);
          pjs.quad(257, 0, 294, 0, 307, 420, 195, 420);
          pjs.arc(251, 420, 112, 69, 0, 180);
          pjs.quad(131, 0, 160, 0, 163, 438, 23, 438);
          pjs.arc(93, 438, 140, 56, 0, 180);
          
          pjs.filter(BLUR);
          
          return pjs.get(0, 0, pjs.width, pjs.height);
        },
        sea: function() {
          
          var seaBack = cache.seaBack,
          seaGround = cache.seaGround,
          seaMiddle = cache.seaMiddle,
          seaLights = cache.seaLights;
          
          pjs.image(seaBack, 0, 0);
          pjs.image(seaGround, 0, 0);
          pjs.image(seaMiddle, 0, 0);
          pjs.image(seaLights, 0, 0);
          
          pjs.noStroke();
          pjs.fill(46, 140, 255, 40);
          pjs.rect(0, 0, width, height);
          
          img = [pjs.get(0, 50, 400, 400),  pjs.get(0, 0, 400, 500)];
          
          return img;
        },
        bushes: function() {
          
          var bushImgs = [];
          
          pjs.background(0, 0, 0, 0);
          bush(147, 145, 145, 120, 85);
          
          bushImgs.push(pjs.get(0, 0, 300, 300));
          
          pjs.background(0, 0, 0, 0);
          bush(149, 145, 145, 180, 12);
          
          bushImgs.push(pjs.get(0, 0, 300, 300));
          
          pjs.background(0, 0, 0, 0);
          bush(149, 145, 145, 180, 40);
          
          bushImgs.push(pjs.get(0, 0, 300, 300));
          
          pjs.background(0, 0, 0, 0);
          bush(46, 49, 40, 18, 40);
          
          bushImgs.push(pjs.get(0, 0, 300, 300));
          
          return bushImgs;
        },
        forestBack: function() {
          
          var bushes = cache.bushes;
          
          pjs.background(22, 61, 10);
          pjs.noStroke();
          
          incLoop(0, 200, 1,
          function(i) {
            
            pjs.fill(pjs.lerpColor(pjs.color(97, 102, 255),  pjs.color(235, 253, 255), i / 300));
            pjs.rect(0, i + 200, 400, 1);
          });
          
          pjs.fill(22, 61, 10);
          
          incLoop(20, 400, 40,
          function(i) { pjs.ellipse(i, 203, 50, 24); });
          
          pjs.fill(51, 42, 28);
          pjs.quad(212, 411, 250, 411, 259, 157, 237, 158);
          pjs.quad(143, 411, 176, 411, 174, 156, 143, 158);
          pjs.quad(107, 411, 137, 411, 132, 160, 110, 158);
          pjs.quad(23, 411, 71, 411, 81, 152, 53, 158);
          
          pjs.fill(19, 48, 12);
          pjs.bezier(31, 396, 200, 325, 400, 404, 400, 399);
          pjs.fill(92, 128, 70, 100);
          pjs.bezier(26, 402, 215, 331, 400, 404, 215, 399);
          pjs.fill(9, 33, 0, 100);
          pjs.bezier(187, 402, 215, 331, 400, 404, 307, 399);
          
          pjs.fill(79, 73, 48);
          pjs.quad(-23, 411, 45, 411, 38, 157, -8, 158);
          pjs.quad(98, 411, 133, 411, 105, 157, 73, 158);
          pjs.quad(174, 411, 217, 411, 180, 157, 154, 158);
          pjs.quad(303, 411, 254, 411, 281, 157, 311, 158);
          
          pjs.image(bushes[0], -21, -141, 467, 400);
          pjs.image(bushes[1], -200, -133, 400, 389);
          
          pjs.filter(BLUR, 2);
          
          return pjs.get(0, 0, 400, 500);
        },
        ground: function() {
          
          pjs.background(0, 0, 0, 0);
          pjs.fill(16, 59, 2);
          
          pjs.beginShape();
          
          pjs.vertex(0, 400);
          pjs.bezierVertex(135, 380, 300, 396, 400, 400);
          pjs.vertex(400, 500);
          pjs.vertex(0, 500);
          
          pjs.endShape();
          
          pjs.fill(109, 145, 74);
          pjs.beginShape();
          
          pjs.curveVertex(-36, 390);
          pjs.curveVertex(171, 390);
          pjs.curveVertex(342, 411);
          pjs.curveVertex(239, 418);
          pjs.curveVertex(358, 440);
          pjs.curveVertex(198, 460);
          pjs.curveVertex(353, 491);
          pjs.curveVertex(3, 513);
          pjs.curveVertex(20, 456);
          pjs.curveVertex(-49, 434);
          pjs.curveVertex(57, 402);
          pjs.curveVertex(171, 390);
          pjs.curveVertex(371, 386);
          
          pjs.endShape();
          
          pjs.fill(56, 69, 40, 230);
          pjs.beginShape();
          
          pjs.curveVertex(56, 389);
          pjs.curveVertex(164, 404);
          pjs.curveVertex(157, 420);
          pjs.curveVertex(291, 428);
          pjs.curveVertex(227, 459);
          pjs.curveVertex(358, 524);
          pjs.curveVertex(-62, 495);
          pjs.curveVertex(129, 467);
          pjs.curveVertex(-47, 418);
          pjs.curveVertex(164, 404);
          pjs.curveVertex(589, 476);
          
          pjs.endShape();
          
          pjs.fill(65, 128, 60, 230);
          pjs.beginShape();
          
          pjs.curveVertex(19, 390);
          pjs.curveVertex(370, 412);
          pjs.curveVertex(316, 429);
          pjs.curveVertex(279, 444);
          pjs.curveVertex(410, 450);
          pjs.curveVertex(270, 467);
          pjs.curveVertex(315, 487);
          pjs.curveVertex(103, 490);
          pjs.curveVertex(186, 456);
          pjs.curveVertex(91, 434);
          pjs.curveVertex(227, 415);
          pjs.curveVertex(144, 400);
          pjs.curveVertex(159, 392);
          pjs.curveVertex(370, 408);
          pjs.curveVertex(524, 532);
          
          pjs.endShape();
          
          pjs.fill(87, 158, 77, 180);
          pjs.beginShape();
          
          pjs.curveVertex(-36, 383);
          pjs.curveVertex(181, 402);
          pjs.curveVertex(118, 415);
          pjs.curveVertex(431, 432);
          pjs.curveVertex(252, 452);
          pjs.curveVertex(255, 467);
          pjs.curveVertex(205, 484);
          pjs.curveVertex(297, 499);
          pjs.curveVertex(-97, 522);
          pjs.curveVertex(45, 485);
          pjs.curveVertex(68, 463);
          pjs.curveVertex(-41, 448);
          pjs.curveVertex(-9, 433);
          pjs.curveVertex(28, 414);
          pjs.curveVertex(181, 402);
          pjs.curveVertex(524, 532);
          
          pjs.endShape();
          
          return pjs.get(0, 0, 400, 500);
        },
        trees: function() {
          
          var bushes = cache.bushes;
          
          pjs.background(0, 0, 0, 0);
          
          pjs.noStroke();
          
          pjs.fill(74, 51, 29);
          pjs.beginShape();
          pjs.vertex(400, 500);
          pjs.vertex(400, 155);
          pjs.bezierVertex(384, 135, 368, 69, 310, 25);
          pjs.bezierVertex(319, 63, 369, 100, 349, 118);
          pjs.bezierVertex(338, 119, 291, 80, 246, 111);
          pjs.bezierVertex(321, 102, 382, 156, 375, 225);
          pjs.bezierVertex(341, 226, 307, 154, 168, 202);
          pjs.bezierVertex(420, 153, 306, 497, 315, 500);
          
          pjs.endShape();
          
          pjs.image(bushes[3], 162, 145);
          pjs.image(bushes[2], 147, -74, 350, 350);
          
          pjs.fill(242, 178, 133, 14);
          pjs.beginShape();
          
          pjs.curveVertex(480, 359);
          pjs.curveVertex(334, 222);
          pjs.curveVertex(340, 297);
          pjs.curveVertex(343, 403);
          pjs.curveVertex(330, 508);
          pjs.curveVertex(377, 459);
          pjs.curveVertex(406, 483);
          pjs.curveVertex(417, 381);
          pjs.curveVertex(401, 225);
          pjs.curveVertex(377, 252);
          pjs.curveVertex(334, 222);
          pjs.curveVertex(338, 238);
          
          pjs.endShape();
          
          pjs.fill(23, 9, 5, 50);
          pjs.beginShape();
          
          pjs.curveVertex(521, 398);
          pjs.curveVertex(358, 254);
          pjs.curveVertex(353, 317);
          pjs.curveVertex(343, 454);
          pjs.curveVertex(350, 467);
          pjs.curveVertex(373, 405);
          pjs.curveVertex(391, 454);
          pjs.curveVertex(424, 355);
          pjs.curveVertex(395, 274);
          pjs.curveVertex(373, 319);
          pjs.curveVertex(358, 254);
          pjs.curveVertex(297, 245);
          
          pjs.endShape();
          
          pjs.pushMatrix();
          
          pjs.translate(400*0.6, 159);
          pjs.scale(-0.6, 0.6);
          
          pjs.fill(59, 43, 27);
          pjs.beginShape();
          pjs.vertex(400, 500);
          pjs.vertex(400, 155);
          pjs.bezierVertex(384, 135, 368, 69, 310, 25);
          pjs.bezierVertex(319, 63, 369, 100, 349, 118);
          pjs.bezierVertex(338, 119, 291, 80, 246, 111);
          pjs.bezierVertex(321, 102, 382, 156, 375, 225);
          pjs.bezierVertex(341, 226, 307, 154, 168, 202);
          pjs.bezierVertex(420, 153, 306, 497, 315, 500);
          
          pjs.endShape();
          
          pjs.image(bushes[2], 143, -95, 421, 430);
          
          pjs.fill(242, 179, 106, 14);
          pjs.beginShape();
          
          pjs.curveVertex(480, 359);
          pjs.curveVertex(334, 222);
          pjs.curveVertex(340, 297);
          pjs.curveVertex(343, 403);
          pjs.curveVertex(330, 508);
          pjs.curveVertex(377, 459);
          pjs.curveVertex(406, 483);
          pjs.curveVertex(417, 381);
          pjs.curveVertex(401, 225);
          pjs.curveVertex(377, 252);
          pjs.curveVertex(334, 222);
          pjs.curveVertex(338, 238);
          
          pjs.endShape();
          
          pjs.fill(31, 20, 8, 70);
          pjs.beginShape();
          
          pjs.curveVertex(521, 398);
          pjs.curveVertex(358, 277);
          pjs.curveVertex(353, 317);
          pjs.curveVertex(343, 454);
          pjs.curveVertex(350, 470);
          pjs.curveVertex(373, 422);
          pjs.curveVertex(391, 454);
          pjs.curveVertex(424, 355);
          pjs.curveVertex(395, 282);
          pjs.curveVertex(373, 299);
          pjs.curveVertex(358, 277);
          pjs.curveVertex(297, 245);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
          pjs.fill(133, 133, 133);
          pjs.beginShape();
          
          pjs.vertex(0, 427);
          pjs.bezierVertex(48, 424, 92, 425, 87, 474);
          pjs.vertex(0, 474);
          
          pjs.endShape();
          
          pjs.fill(184, 184, 184, 100);
          pjs.beginShape();
          
          pjs.vertex(-12, 439);
          pjs.bezierVertex(7, 431, 88, 417, 71, 463);
          pjs.bezierVertex(64, 478, 27, 439, 0, 459);
          
          pjs.endShape();
          
          return pjs.get(0, 0, 400, 500);
          
        },
        forest: function() {
          
          var forestBack = cache.forestBack,
          ground = cache.ground,
          trees = cache.trees;
          
          pjs.image(forestBack, 0, 0);
          pjs.image(ground, 0, 0);
          pjs.image(trees, 0, 0);
          
          img = [pjs.get(0, 50, 400, 400),  pjs.get(0, 0, 400, 500)];
          
          return img;
        },
        planet1: function() {
          
          var planetMask = (function() {
            
            var i, j;
            
            for (i = 0; i < 20; i ++) {
              
              for (j = 0; j < 20; j ++) {
                
                var n = pjs.noise(i/20, j);
                var t = pjs.map(n, 0, 1, 0, 105);
                pjs.stroke(t+9*i/2-10, t+9*i, t+i*14);//
                pjs.point(i, j);
              }
              
            }
            
            return pjs.get(0, 0, 20, 20);
            
          })(),
          
          planetShape = (function() {
            
            background(0);
            noStroke();
            fill(255);
            ellipse(92, 68, 120, 120);
            
            return pjs.get(5, 6, 150, 150);
            
          })();
          
          pjs.translate(1, 29);
          pjs.rotate(-24);
          pjs.image(planetMask, 0, 0, 200, 200);
          pjs.resetMatrix();
          
          planetMask = pjs.get(0, 0, 150, 150);
          
          planetMask.mask(planetShape);
          
          return planetMask;
          
        },
        planet2: function() {
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          
          for (var i = 0; i < 20; i ++) {
            pjs.fill(255, 89, 136, 10 - 10*i/20);
            pjs.ellipse(50, 50, 50 + i * 3, 50 + i * 3);
          }
          
          for (var i = 0; i < 80; i ++) {
            pjs.fill(255, 16 - 16*i/80);
            pjs.ellipse(50, 50, i/2, i/2);
          }
          
          img = pjs.get(0, 0, 100, 100);
          
          return img;
        },
        spaceLights: function() {
          
          pjs.background(0,0,0,0);
          
          var lightS = [
            [4,7,6,5,7,16,5],
            [2,3,2,2,4,3,3],
            [4,2,1,3,4,2,3],
            [0,1,2,2,0,0,1],
          ];
          incLoop (0, 6, 1,
          function(i) {
            spaceLight(cos(i * 20) * -90 + 110, cos(i * 11) * 49 + 12, lightS[2][i], lightS[0][i], pjs.color(51, 255, 207), 10);
            spaceLight(cos(i * 23) * 107 + 72, cos(i * 7) * 44 + 15, lightS[2][i], lightS[0][i], pjs.color(87, 193, 255), 9);
            spaceLight(cos(i * 19) * -68 + 120, cos(i * 8) * 64 - 11, lightS[1][i], 10, pjs.color(250, 130, 216), 10);
            spaceLight(cos(i * 21) * -39 + 115, cos(i * 126) * 42, lightS[2][i], 7, pjs.color(12, 214, 245), 9);
            spaceLight(cos(i * 2) * 89 + 93, cos(i * 7) * 64 + 20, lightS[3][i], 2, pjs.color(143, 125, 250), 7);
          });
          
          pjs.filter(BLUR,2);
          
          return pjs.get(4, 10, 152, 51);
        },
        glowingStar: function() {
          
          pjs.background(0, 0, 0, 0);
          spaceLight(394, 122, 162, 22, color(56, 252, 255), 19);
          
          pjs.filter(BLUR,4);
          
          return pjs.get(0, 0, width, height);
          
        },
        space: function() {
          
          var spaceLights = cache.spaceLights,
          
          glowingStar = cache.glowingStar,
          
          planet1 = cache.planet1;
          
          pjs.background(2, 2, 13);
          
          pjs.image(planet1, 0, 140, 100, 100);
          
        //   var gradient = ctx.createLinearGradient(205, 364, 270, 299),
        //   col = 'rgb(102, 255, 153)';
        //   gradient.addColorStop(0, 'black');
        //   gradient.addColorStop(1, col);
          
        //   ctx.beginPath();
          
        //   ctx.fillStyle = gradient;
        //   ctx.arc(308, 381, 40, 0, Math.PI*2);
        //   ctx.fill();
          
          pjs.image(cache.planet2, 200, 310, 160, 160);
          
          pjs.filter(BLUR);
          
          stars(width / 2, 0, 22, 15, width / 2, height / 2, Math.round(random(10, 39)), pjs.color(0, 255, 196));
          stars(0, 0, 22 / 1.5, 60, width * 1.5, height * 1.5, 9, pjs.color(0, 217, 255));
          stars(05, 0, 11, 50, width * 2, height * 2, 14, pjs.color(255, 255, 255));
          
          pjs.image(spaceLights, 0, 0, width, height);
          
          pjs.noStroke();
          
          incLoop(0, 34, 1, function(i) {
            
            pjs.fill(125, 181, 255, 40 - i * 1.5);
            pjs.ellipse(394, 122, 35 + i * 3, 35 + i * 3);
          });
          
          pjs.image(glowingStar, 0, 0);
          
          img = [pjs.get(0, 50, 400, 400),  pjs.get(0, 0, 400, 500)];
          
          return img;
        },
        candyBkg: function() {
          
          pjs.background(255, 168, 249);
          
          pjs.noStroke();
          incLoop(0, 15, 1, 
          function(i) {
            
            pjs.fill(190, 10, 255, 29.5);
            pjs.ellipse(random(400), i * random(100), 200, 200);
            pjs.fill(104, 61, 224, 12.5);
            pjs.ellipse(random(400), random(400), 200, 200);
          });
          
          pjs.filter(BLUR, 3);
          
          img = pjs.get(0, 0, 400, 500);
          
          return img;
        },
        lollipopExpress: function() {
          
          pjs.background(0, 0, 0, 0);
          
          //wheel stick
          var wheelStick = function(x1, y1, x2, y2, light, s, col) {
            
            col = col || pjs.color(255, 56, 202);
            s = s || 6;
            pjs.stroke(col);
            pjs.strokeWeight(s);
            pjs.line(x1, y1, x2, y2);
            
            if (light === "y") {
              
              pjs.stroke(255, 255, 255, 30);
              pjs.strokeWeight(s - 6 < 2 ? 2 : s - 6);
              pjs.line(x1, y1 - 1, x2, y2 - 1);
              
            } else if (light) {
              
              pjs.stroke(255, 255, 255, 80);
              pjs.strokeWeight(s - 4);
              pjs.line(x1 - 1, y1, x2 - 1, y2);
            }
            
          };
          
          var wheelCandy = function(x, y, s) {
            
            pjs.fill(250, 0, 163);
            pjs.ellipse(x, y, s, s);
            pjs.fill(255, 255, 255, 70);
            pjs.ellipse(x - 1, y - 2, s - 2, s - 3);
          };
          
          //Lollipop Express
          var LO = function(x, y, w, h, r) {
            
            pjs.pushMatrix();
            
            pjs.translate(x, y);
            pjs.rotate(r);
            pjs.scale(w/400, h/400);
            
            //Shadow
            pjs.noStroke();
            
            pjs.fill(38, 22, 48);
            pjs.quad(294, 91, 337, 124, 31, 117, 36, 65);
            pjs.ellipse(307, 110, 21, 31);
            pjs.ellipse(273, 110, 16, 30);
            pjs.ellipse(247, 112, 22, 32);
            pjs.ellipse(206, 110, 20, 31);
            pjs.ellipse(176, 111, 27, 38);
            pjs.ellipse(213, 112, 24, 36);
            
            pjs.fill(68, 27, 92);
            pjs.quad(334, 91, 337, 124, 247, 110, 248, 76);
            pjs.quad(182, 81, 186, 125, 233, 111, 229, 75);
            
            //Funnel
            pjs.fill(222, 17, 140);
            pjs.rect(15, -78, 40, 50);
            pjs.arc(35, -77.7, 40, 4, 180, 360);
            pjs.fill(247, 87, 255, 20);
            
            incLoop(0, 6, 1, 
            function(i) {
              pjs.rect(15, -78, 19+i, 50);
              pjs.arc(35, -78.2, 40, 4, 173, 261+i*10);
            });
            
            //Coal Car
            pjs.fill(255, 71, 197);
            pjs.beginShape();
            pjs.vertex(246, 6);
            pjs.vertex(244, 90);
            pjs.vertex(339, 94);
            pjs.vertex(332, 46);
            pjs.vertex(311, 42);
            pjs.bezierVertex(288, 15, 276, 6, 246, 6);
            pjs.endShape();
            pjs.fill(199, 50, 134);
            pjs.quad(246, 6, 244, 90, 221, 87, 217, 10);
            
            //Control Cabin
            pjs.fill(230, 28, 203);
            pjs.beginShape();
            pjs.vertex(155, -9);
            pjs.vertex(186, -16);
            pjs.vertex(244, -5);
            pjs.vertex(243, 9);
            pjs.vertex(237, 12);
            pjs.vertex(232, 89);
            pjs.vertex(183, 86);
            pjs.vertex(182, 80);
            pjs.vertex(183, 79);
            pjs.vertex(155, -9);
            pjs.endShape();
            
            pjs.fill(238, 56, 255);
            pjs.quad(186, -16, 244, -5, 243, 9, 185, -2);
            pjs.fill(241, 110, 255);
            pjs.quad(186, -16, 151, -11, 156, 1, 185, -2);
            
            pjs.fill(217, 37, 142);
            pjs.beginShape();
            
            pjs.vertex(243, 9);
            pjs.vertex(238, 12);
            pjs.vertex(185, 3);
            pjs.vertex(176, 3);
            pjs.vertex(166, -1);
            pjs.vertex(183, -1);
            
            pjs.endShape();
            
            //Body
            pjs.fill(255, 76, 192);
            pjs.beginShape();
            pjs.vertex(15, -39);
            pjs.vertex(55, -30);
            pjs.vertex(165, -6);
            pjs.vertex(177, 6);
            pjs.vertex(175, 50);
            pjs.vertex(44, 26);
            pjs.endShape();
            
            //Bottom of Body
            pjs.fill(219, 0, 150);
            pjs.beginShape();
            pjs.vertex(175, 46);
            pjs.vertex(185, 47.5);
            pjs.vertex(190, 86);
            pjs.vertex(50, 71);
            pjs.vertex(30, 24);
            pjs.vertex(175, 46);
            pjs.endShape();
            
            //Wheels
            pjs.stroke(167, 30, 235);
            pjs.strokeWeight(3);
            pjs.fill(95, 37, 143);
            pjs.ellipse(260, 114, 22, 32);
            pjs.ellipse(283, 114, 20, 30);
            pjs.ellipse(316, 114, 18, 28);
            pjs.ellipse(336, 114, 16, 26);
            pjs.strokeWeight(4);
            pjs.ellipse(195, 114, 30, 40);
            pjs.ellipse(225, 114, 27, 37);
            pjs.strokeWeight(5);
            pjs.ellipse(40, 100, 45, 70);
            pjs.ellipse(-29, 100, 48, 70);
            pjs.ellipse(160, 100, 40, 70);
            pjs.ellipse(117, 97, 45, 77);
            pjs.ellipse(72, 100, 45, 70);
            
            //wheel 1
            wheelStick(72, 90, 72, 69, true);
            wheelStick(72, 131, 72, 110, true);
            wheelStick(88, 118, 78, 105);
            wheelStick(56, 118, 66, 106, true);
            wheelStick(87, 80, 77, 95, true);
            wheelStick(56, 80, 66, 94);
            
            //wheel 2
            wheelStick(117, 87, 117, 65,true);
            wheelStick(117, 107, 117, 129, true);
            wheelStick(132, 116, 123, 103);
            wheelStick(132, 75, 122, 91, true);
            wheelStick(102, 75, 112, 90);
            wheelStick(102, 116, 113, 103, true);
            
            //wheel 3
            wheelStick(160, 90, 160, 71, true);
            wheelStick(160, 110, 160, 129, true);
            wheelStick(165, 105, 173, 115);
            wheelStick(164, 96, 173, 85, true);
            wheelStick(155, 96, 146, 85);
            wheelStick(156, 105, 147, 115, true);
            
            //wheel 4
            wheelStick(203, 125, 199, 119);
            wheelStick(203, 104, 199, 111, true);
            wheelStick(187, 104, 192, 111);
            wheelStick(187, 126, 192, 119, true);
            
            //wheel 5
            wheelStick(267, 123, 263, 118, false, 4);
            wheelStick(253, 123, 257, 118, true, 4);
            wheelStick(253, 105, 257, 110, false, 4);
            wheelStick(267, 105, 263, 110, true, 4);
            
            //wheel 6
            wheelStick(285, 117, 288, 121, false, 4);
            wheelStick(285, 111, 288, 105, true, 4);
            wheelStick(281, 111, 278, 105, false, 4);
            wheelStick(281, 117, 278, 121, true, 4);
            
            //wheel 7
            wheelStick(314, 117, 312, 121, true, 4);
            wheelStick(318, 117, 321, 121, false, 4);
            wheelStick(318, 111, 321, 107, true, 4);
            wheelStick(314, 111, 311, 107, false, 4);
            
            //wheel 8
            wheelStick(337, 115, 341, 121, false, 3);
            wheelStick(335, 113, 332, 108, false, 3);
            wheelStick(335, 116, 333, 121, true, 3);
            wheelStick(337, 113, 341, 108, true, 3);
            
            //wheel 9
            wheelStick(233, 123, 229, 118, false, 5);
            wheelStick(218, 123, 222, 118, true, 5);
            wheelStick(218, 105, 222, 110, false, 5);
            wheelStick(232, 105, 228, 110, true, 5);
            
            //the candies in the middle of the wheels
            pjs.noStroke();
            wheelCandy(72, 100, 10);
            wheelCandy(117, 97, 10);
            wheelCandy(160, 100, 10);
            wheelCandy(195, 114, 6);
            wheelCandy(260, 114, 5);
            wheelCandy(283, 114, 4);
            wheelCandy(316, 114, 4);
            wheelCandy(336, 114, 4);
            wheelCandy(225, 114, 6);
            
            wheelStick(57, 84, 97, 102, false, 10, pjs.color(115, 31, 184));
            wheelStick(102, 104, 232, 107, "y", 10, pjs.color(115, 31, 184));
            wheelStick(341, 120, 254, 118, "y", 6, pjs.color(105, 31, 176));
            
            //Bottom of Front
            pjs.fill(209, 0, 178);
            pjs.noStroke();
            pjs.beginShape();
            pjs.vertex(65, 28);
            pjs.vertex(46, 130);
            pjs.vertex(-63, 129);
            pjs.vertex(-46, 43);
            pjs.vertex(-38, 44);
            pjs.vertex(-36, 42);
            pjs.vertex(46, 25);
            pjs.endShape();
            
            pjs.strokeWeight(12);
            pjs.stroke(255, 255, 255, 70);
            pjs.line(-24, 60, -35, 113);
            pjs.line(0, 60, -10, 113);
            pjs.line(24, 60, 14, 113);
            
            //Front
            pjs.noStroke();
            pjs.fill(255, 214, 254);
            pjs.ellipse(0, 7, 100, 100);
            
            pjs.fill(247, 40, 164);
            pjs.stroke(247, 40, 164);
            pjs.strokeWeight(3);
            incLoop(0, 10, 1, 
            function(i) {
              
              pjs.pushMatrix();
              pjs.translate(0, 7);
              pjs.rotate(i*36);
              pjs.beginShape();
              
              pjs.vertex(3, 9);
              pjs.bezierVertex(-2, 16, 1, 23, 2, 25);
              pjs.bezierVertex(6, 33, 5, 42, 2, 50);
              pjs.bezierVertex(4, 50, 12, 48, 14, 47);
              pjs.bezierVertex(18, 34, 0, 28, 3, 9);
              pjs.endShape();
              
              pjs.popMatrix();
            });
            
            pjs.noStroke();
            pjs.fill(255, 194, 255, 70);
            for (var i = 1; i < 4; i ++) {
              
              pjs.ellipse(0, 7, i*30-7, i*30-7);
            }
            
            pjs.popMatrix();
            
          };
          
          LO(70, 240, 300, 300, -2);
          
          img = pjs.get(0, 0, 400, 500);
          
          return img;
        },
        candyland: function() {
          
          pjs.image(cache.candyBkg, 0, 0);
          
          incLoop(0, 19, 1, function(i) {
            candy(pjs.color(random(90, 185), 0, random(200), 65), random(400), random(500), random(10, 25), random(360), true);
            
            candy(pjs.color(random(0, 255), 175, 170, 65), random(0, 400), random(500), random(10, 25), random(360));
          });
          
          //Candy Hill
          var candyHill = function(c, x, y, w, h) {
            
            pjs.pushMatrix();
            
            pjs.translate(x, y);
            pjs.scale(w/400, h/400);
            
            pjs.noStroke();
            pjs.fill(c);
            pjs.beginShape();
            
            pjs.vertex(0, 0);
            pjs.bezierVertex(20, -12, 40, -8, 50, -12);
            pjs.bezierVertex(70, -15, 80, -8, 106, -5);
            pjs.bezierVertex(130, -2, 126, -1, 128, 0);
            pjs.vertex(0, 0);
            
            pjs.endShape();
            
            incLoop(0, 10, 1, function(i) {
              
              pjs.fill(255, 138, 138, i * -2 + 17);
              pjs.ellipse(61, -6, i * 10 + 35, i * 2 + 5);
            });
            
            incLoop(0, 6, 1, 
            function(i) {
              
              candy(pjs.color(random(90, 185), 0, random(200), 65), random(20, 100), random(-8, 0), random(3, 7), random(360), true);
                
              candy(pjs.color(random(0, 255), 175, 170, 65), random(20, 100), random(-6, 0), random(3, 6), random(360));
            });
            
            pjs.popMatrix();
          };
          
          var bridge = function(x, y, w, h, r) {
            
            pjs.pushMatrix();
            pjs.translate(x, y);
            pjs.scale(w/400, h/400);
            pjs.rotate(r);
            
            pjs.noStroke();
            pjs.fill(255, 176, 212);
            pjs.quad(0, 0, 400, -6, 400, 40, 0, 86);
            
            pjs.fill(224, 27, 132);
            pjs.beginShape();
            
            pjs.vertex(400, 79);
            pjs.vertex(148, 99);
            pjs.bezierVertex(361, 86, 356, 151, 359, 185);
            pjs.vertex(400, 185);
            
            pjs.endShape();
            
            pjs.fill(255, 117, 172);
            
            pjs.beginShape();
            
            pjs.vertex(0, 86);
            pjs.vertex(400, 40);
            pjs.vertex(400, 145);
            pjs.bezierVertex(370, 65, 131, 86, 77, 185);
            pjs.vertex(0, 185);
            
            pjs.endShape();
            
            pjs.fill(250, 113, 250);
            pjs.quad(0, 53, 0, 17, 400, -1, 400, 16);
            
            pjs.stroke(199, 20, 121);
            pjs.strokeWeight(3);
            pjs.line(0, 37, 400, 8);
            pjs.line(0, 30, 400, 4);
            
            pjs.stroke(140, 5, 77);
            pjs.strokeWeight(7);
            pjs.line(0, 53, 400, 16);
            pjs.strokeWeight(5);
            pjs.line(0, 17, 400, -1);
            
            pjs.popMatrix();
            
          };
          
          //Smoke
          var smoke = function(x, y, w, h, r) {
            
            pjs.pushMatrix();
            
            pjs.translate(x, y);
            pjs.rotate(r);
            pjs.scale(w/400, h/400);
            
            pjs.noStroke();
            incLoop(0, 30, 1, 
            function(i) {
              
              pjs.fill(245, 166, 245, 100);
              pjs.ellipse(random(200, 250), random(40, 360), random(30, 50), random(30, 50));
            });
            
            pjs.popMatrix();
            
          };
          
          candyHill(pjs.color(212, 91, 164), 400, 500, -800, 1505);
          candyHill(pjs.color(199, 44, 176), 0, 500, 859, 1462);
          candyHill(pjs.color(186, 48, 240), 320, 266, -122, 518);
          candyHill(pjs.color(163, 42, 155), 302, 256, -122, 518);
          candyHill(pjs.color(115, 0, 138), 274, 267, 137, 452);
          bridge(0, 315, 400, 400);
          smoke(40, 95, 100, 100, 0, random(30, 60));
          pjs.image(cache.lollipopExpress, 0, 0);
          
          pjs.fill(246, 150, 255, 50);
          pjs.rect(0, 0, width, height);
          
          img = [pjs.get(0, 50, 400, 400),  pjs.get(0, 0, 400, 500)];
          
          return img;
        },
        title: function() {
          
          pjs.background(0, 0, 0, 0);
          
          //the outline
          pjs.fill(255);
          
          pjs.noStroke();
          pjs.ellipse(115, 115, 95, 95);
          
          pjs.strokeWeight(63);
          pjs.stroke(255);
          pjs.strokeCap(ROUND);
          pjs.strokeJoin(ROUND);
          
          //the big C
          pjs.arc(94, 118, 130, 170, 56, 121);
          pjs.arc(94, 118, 130, 170, 235, 299);
          pjs.strokeCap(SQUARE);
          pjs.arc(94, 118, 130, 170, 121, 178);
          
          pjs.arc(94, 118, 130, 170, 178, 235);
          
          pjs.strokeCap(ROUND);
          pjs.strokeWeight(40);
          //o and e
          pjs.ellipse(162, 89, 57, 64);
          
          pjs.noFill();
          pjs.arc(354, 179, 56, 56, 36, 336);
          pjs.line(333, 184, 379, 168);
          
          //l and z
          pjs.bezier(222, 22, 213, 76, 200, 130, 235, 121);
          
          pjs.beginShape();
          pjs.vertex(272, 152);
          pjs.vertex(319, 156);
          pjs.vertex(271, 205);
          pjs.vertex(319, 210);
          pjs.endShape();
          
          //o and a
          pjs.fill(255);
          pjs.ellipse(278, 89, 55, 64);
          
          pjs.ellipse(224, 189, 53, 57);
          pjs.bezier(252, 153, 247, 180, 251, 200, 256, 210);
          
          //r's
          pjs.noFill();
          pjs.beginShape();
          pjs.vertex(380, 61);
          pjs.bezierVertex(373, 58, 362, 56, 347, 58);
          pjs.bezierVertex(314, 65, 333, 120, 335, 122);
          pjs.endShape();
          
          pjs.fill(255);
          pjs.beginShape();
          pjs.vertex(204, 152);
          pjs.bezierVertex(198, 149, 187, 147, 173, 149);
          pjs.bezierVertex(142, 156, 159, 211, 162, 216);
          pjs.endShape();
          
          //the big C
          pjs.noFill();
          pjs.strokeWeight(35);
          pjs.stroke(g.cols[3]);
          pjs.arc(94, 118, 130, 170, 56, 121);
          
          pjs.stroke(g.cols[0]);
          pjs.arc(94, 118, 130, 170, 235, 299);
          
          pjs.strokeCap(SQUARE);
          pjs.stroke(g.cols[2]);
          pjs.arc(94, 118, 130, 170, 121, 178);
          
          pjs.stroke(g.cols[1]);
          pjs.arc(94, 118, 130, 170, 178, 235);
          
          pjs.strokeCap(ROUND);
          pjs.stroke(g.cols[0]);
          pjs.strokeWeight(15);
          
          //o and e
          pjs.ellipse(162, 89, 57, 64);
          
          pjs.arc(354, 179, 56, 56, 36, 336);
          pjs.line(333, 184, 379, 168);
          
          //l and z
          pjs.stroke(g.cols[1]);
          pjs.bezier(222, 22, 213, 76, 200, 130, 235, 121);
          
          pjs.beginShape();
          pjs.vertex(272, 152);
          pjs.vertex(319, 156);
          pjs.vertex(271, 205);
          pjs.vertex(319, 210);
          pjs.endShape();
          
          //o and a
          pjs.stroke(g.cols[2]);
          pjs.ellipse(278, 89, 55, 64);
          
          pjs.ellipse(224, 189, 53, 57);
          pjs.bezier(252, 153, 247, 180, 251, 200, 256, 210);
          
          //r's
          pjs.stroke(g.cols[3]);
          
          pjs.beginShape();
          pjs.vertex(380, 61);
          pjs.bezierVertex(373, 58, 362, 56, 347, 58);
          pjs.bezierVertex(314, 65, 333, 120, 335, 122);
          pjs.endShape();
          
          pjs.beginShape();
          pjs.vertex(206, 152);
          pjs.bezierVertex(200, 149, 189, 147, 175, 149);
          pjs.bezierVertex(144, 156, 161, 211, 164, 216);
          pjs.endShape();
          
          img = pjs.get(0, 0, 400, 240);
          
          return img;
        },
        thumbnailGraphic: function() {
          
          pjs.background(0, 0, 0, 0);
          
          //stars (starry night)
          stars(-17, 0, 20, 34, 182, 217, 9, pjs.color(0, 255, 213));
          
          //bushes (forest)
          bush(343, 260, 71, 66, 30);
          bush(268, 236, 37, 47, 12);
          bush(282, 282, 37, 47, 46);
          bush(370, 238, 43, 47, 26);
          bush(317, 221, 17, 25, 21);
          
          //bubbles (sea)
          bubble(20, 300, 14);
          bubble(59, 334, 28);
          bubble(140, 290, 48);
          bubble(136, 349, 20);
          bubble(120, 334, 36);
          bubble(194, 353, 28);
          bubble(6, 276, 19);
          
          //candies and background (candyland)
          pjs.noStroke();
          pjs.fill(255, 148, 248, 210);
          pjs.ellipse(240, 51, 110, 129);
          pjs.fill(237, 109, 231, 170);
          pjs.ellipse(368, 88, 113, 117);
          
          incLoop(0, 9, 1, 
          function(i) {
            
            candy(pjs.color(random(90, 185), 0, random(200), 105), random(190, 400), random(140), random(7, 15), random(360), true);
            candy(pjs.color(random(0, 255), 175, 170, 85), random(200, 400), random(140), random(10, 25));
          });
          
          img = pjs.get(0, 0, 400, 400);
          
          return img;
          
        },
        thumbnail: function() {
          
          var drawSmokyArc = function(x, y, w, h, start, end, color) {
            
            pjs.fill(color, 40);
            pjs.noStroke();
            
            incLoop(start, end, 0.5,
            function(i) {
              
              pjs.ellipse(x + Math.cos(DEG_TO_RAD * i) * w, y + Math.sin(DEG_TO_RAD * i) * h, Math.random() * 80 + 10, Math.random() * 80 + 10);
              
            });
          };
          
          pjs.background(255);
          noStroke();
          
          //candyland! (background)
          pjs.fill(248, 168, 255);
          pjs.ellipse(303, 82, 258, 245);
          
          //forest
          pjs.fill(34, 128, 23);
          pjs.ellipse(298, 302, 290, 271);
          pjs.fill(31, 24, 17);
          pjs.quad(310, 400, 317, 286, 333, 220, 349, 400);
          pjs.quad(379, 400, 370, 270, 394, 220, 400, 400);
          pjs.fill(46, 37, 23);
          pjs.quad(319, 400, 303, 249, 280, 277, 273, 400);
          
          //little circle in the forest
          pjs.stroke(255);
          pjs.strokeWeight(3);
          pjs.fill(g.cols[1]);
          pjs.ellipse(332, 346, 30, 30);
          
          pjs.strokeWeight(8);
          pjs.stroke(166, 23, 23);
          pjs.line(320, 340, 341, 340);
          
          pjs.noFill();
          pjs.bezier(340, 378, 329, 362, 349, 352, 340, 339);
          
          pjs.noStroke();
          pjs.fill(87, 82, 47);
          pjs.quad(385, 400, 371, 251, 347, 220, 340, 400);
          
          //under the sea
          pjs.fill(122, 200, 255);
          pjs.ellipse(76, 310, 246, 280);
          
          //starry night
          pjs.fill(43, 49, 89);
          pjs.ellipse(92, 87, 294, 245);
          
          //dream land (cover)
          pjs.fill(248, 168, 255);
          pjs.arc(294, 82, 227, 245, 128, 271);
          pjs.fill(205, 106, 230, 120);
          pjs.ellipse(320, 53, 160, 188);
          pjs.fill(240, 101, 194, 200);
          pjs.ellipse(251, 113, 114, 127);
          
          drawSmokyArc(171, 310, 14, 96, -51, 59, pjs.color(122, 200, 255)); //sea
          drawSmokyArc(315, 204, 141, 18, 230, 307, pjs.color(46, 173, 29)); //forest
          drawSmokyArc(100, 122, 139, 96, 44, 145, pjs.color(43, 49, 89)); //space
          drawSmokyArc(301, 82, 106, 122.5, 148, 225, pjs.color(248, 168, 255)); //candyland
          
          pjs.image(cache.thumbnailGraphic, 0, 0);
          
          pjs.strokeJoin(ROUND);
          
          //a little square in the space
          pjs.pushMatrix();
          pjs.translate(46, 38);
          pjs.rotate(27);
          
          pjs.fill(g.cols[0]);
          pjs.strokeWeight(14);
          pjs.stroke(255);
          
          pjs.rect(0, 0, 15, 15);
          pjs.strokeWeight(8);
          pjs.stroke(g.cols[0]);
          pjs.rect(0, 0, 15, 15);
          
          pjs.noStroke();
          pjs.fill(255, 100);
          pjs.ellipse(7, -3, 38, 41);
          pjs.fill(g.cols[0]);
          pjs.ellipse(7.5, 12, 23, 12);
          pjs.strokeWeight(2);
          pjs.stroke(255);
          pjs.noFill();
          pjs.arc(7, -3, 38, 41, 129, 401);
          
          pjs.popMatrix();
          
          pjs.strokeWeight(2);
          pjs.bezier(0, 20, 15, 43, 32, 4, 36, 45);
          
          //a little hexagon in candyland
          pjs.stroke(255);
          pjs.strokeWeight(3);
          pjs.fill(g.cols[2]);
          
          pjs.pushMatrix();
          pjs.translate(275, 74);
          pjs.rotate(22);
          pjs.beginShape();
          
          pjs.vertex(7.5, -13);
          pjs.vertex(-7.5, -13);
          pjs.vertex(-15, 0);
          pjs.vertex(-7.5, 13);
          pjs.vertex(7.5, 13);
          pjs.vertex(15, 0);
          
          pjs.endShape(CLOSE);
          
          pjs.stroke(255, 87, 135);
          pjs.fill(255, 87, 135);
          pjs.triangle(-12, -6, -16, -16, -7, -12);
          pjs.triangle(4, -13, 0, -22, -7, -12);
          
          pjs.fill(255, 115, 194);
          noStroke();
          pjs.ellipse(-5, -12, 10, 9);
          
          pjs.popMatrix();
          
          //little triangle in the sea
          pjs.pushMatrix();
          
          pjs.translate(40, 316);
          pjs.rotate(-32);
          pjs.fill(g.cols[3]);
          pjs.stroke(255);
          pjs.triangle(0, -15, -15, 15, 15, 15);
          
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(1, 7, 18, 11);
          
          pjs.strokeWeight(6);
          pjs.stroke(255, 213, 0);
          pjs.line(-7, 4, -7, -6);
          
          pjs.popMatrix();
          
          //lighten background
          pjs.noStroke();
          pjs.fill(255, 255, 255, 30);
          pjs.rect(0, 0, 400, 400);
          
          pjs.image(cache.title, 0, 60);
          
          img = pjs.get(0, 0, 400, 400);
          
          return img;
        },
        platform1: function() {
          
          pjs.background(0, 0, 0, 0);
          pjs.stroke(255);
          pjs.strokeWeight(3);
          pjs.fill(g.cols[0]);
          pjs.rect(1.5, 1.5, 50, 15, 3);
          
          img = pjs.get(0, 0, 54, 19);
          
          return img;
        },
        platform2: function() {
          
          pjs.background(0, 0, 0, 0);
          pjs.stroke(255);
          pjs.strokeWeight(3);
          pjs.fill(g.cols[1]);
          pjs.rect(1.5, 1.5, 50, 15, 3);
          
          img = pjs.get(0, 0, 54, 19);
          
          return img;
        },
        platform3: function() {
          
          pjs.background(0, 0, 0, 0);
          pjs.stroke(255);
          pjs.strokeWeight(3);
          pjs.fill(g.cols[2]);
          pjs.rect(1.5, 1.5, 50, 15, 3);
          
          img = pjs.get(0, 0, 54, 19);
          
          return img;
        },
        platform4: function() {
          
          pjs.background(0, 0, 0, 0);
          pjs.stroke(255);
          pjs.strokeWeight(3);
          pjs.fill(g.cols[3]);
          pjs.rect(1.5, 1.5, 50, 15, 3);
          
          img = pjs.get(0, 0, 54, 19);
          
          return img;
        },
        forestPlatform1: function() {
          
          pjs.background(0, 0, 0, 0);
          
          pjs.strokeWeight(2);
          pjs.stroke(20, 110, 6);
          
          pjs.noFill();
          
          pjs.bezier(49, 0, 38, 26, 16, -1, 0, 18);
          pjs.bezier(54, 16, 38, 4, 16, 34, 0, 7);
          pjs.bezier(49, 21, 29, -2, 25, 18, 11, 0);
          
          pjs.fill(20, 110, 6);
          pjs.ellipse(1, 11, 10, 6);
          pjs.ellipse(23, 7, 7, 6);
          
          img = pjs.get(0, 0, 54, 19);
          
          return img;
          
        },
        forestPlatform2: function() {
          
          pjs.background(0, 0, 0, 0);
          
          pjs.strokeWeight(2);
          pjs.stroke(24, 112, 8);
          
          pjs.noFill();
          
          pjs.bezier(49, 0, 38, 26, 16, -1, 0, 6);
          pjs.bezier(49, 21, 29, -2, 25, -4, 3, 16);
          
          pjs.fill(20, 110, 6);
          pjs.ellipse(19, 10, 4, 6);
          pjs.ellipse(4, 4, 6, 3);
          pjs.ellipse(46, 13, 9, 6);
          
          img = pjs.get(0, 0, 54, 19);
          
          return img;
          
        },
        forestPlatform3: function() {
          
          pjs.background(0, 0, 0, 0);
          
          pjs.strokeWeight(2);
          pjs.stroke(35, 143, 13);
          
          pjs.noFill();
          
          pjs.bezier(53, 1, 55, 4, 16, 17, 0, 6);
          pjs.bezier(54, 10, 29, 17, 25, -4, 3, 13);
          
          pjs.fill(34, 143, 13);
          pjs.ellipse(40, 10, 4, 6);
          pjs.ellipse(12, 12, 3, 7);
          pjs.ellipse(46, 13, 9, 6);
          
          img = pjs.get(0, 0, 54, 19);
          
          return img;
          
        },
        coin1: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          pjs.background(0, 0, 0, 0);
          pjs.fill(255, 213, 0);
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 36, 36);
          pjs.stroke(255, 100);
          pjs.ellipse(20, 20, 34, 34);
          
          pjs.noStroke();
          pjs.beginShape();
          pjs.vertex(21.2, 2.5);
          pjs.bezierVertex(19.2, 2.3, 7.2, 2.6, 3.3, 14.8);
          pjs.endShape();
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
          
        },
        coin2: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 33, 36);
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(20.4, 20, 33.0, 34.7);
          pjs.stroke(255, 100);
          pjs.ellipse(20.5, 20, 32.2, 34.1);
          
          noStroke();
          
          pjs.fill(255, 246, 145, 200);
          pjs.beginShape();
          
          pjs.vertex(4.2, 19.5);
          pjs.bezierVertex(4.6, 8.4, 15.1, -0.4, 27.0, 4.1);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
          
        },
        coin3: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(19, 20, 28, 37.0);
          
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 28, 36);
          
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(20.5, 20, 28.0, 36.0);
          
          pjs.stroke(255, 100);
          pjs.ellipse(20.5, 20, 26.9, 35);
          
          pjs.noStroke();
          
          pjs.fill(255, 246, 145, 180);
          pjs.beginShape();
          
          pjs.vertex(6.8, 23.8);
          pjs.bezierVertex(3.8, 9.6, 18.1, -5.8, 30.4, 6.8);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
        },
        coin4: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(18, 20, 25, 37.0);
          
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 24, 36);
          
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(20.5, 20, 24.0, 35.6);
          
          pjs.stroke(255, 100);
          pjs.ellipse(20.5, 20, 23.2, 35);
          
          pjs.noStroke();
          
          pjs.fill(255, 246, 145, 180);
          pjs.beginShape();
          
          pjs.vertex(9.3, 26.7);
          pjs.bezierVertex(4.5, 5.2, 23.6, -8.0, 31.2, 11.8);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
        },
        coin5: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(17.5, 20, 20, 37.0);
          pjs.quad(20.4, 1.5, 20.4, 38.5, 17.3, 38.5, 16.8, 1.5);
          
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 18, 36);
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(20.5, 20, 18.5, 35.9);
          pjs.stroke(255, 100);
          pjs.ellipse(20.5, 20, 17.5, 35);
          
          pjs.fill(255, 246, 145, 180);
          pjs.noStroke();
          pjs.beginShape();
          
          pjs.vertex(29.2, 14.0);
          pjs.bezierVertex(27.9, 8.7, 26.2, 4.7, 23.2, 2.7);
          pjs.vertex(12.2, 12.0);
          pjs.bezierVertex(10.9, 16.8, 11.0, 23.7, 12.1, 27.4);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
        },
        coin6: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(16, 20, 13, 37.0);
          pjs.quad(19.7, 1.5, 19.7, 38.5, 15.9, 38.5, 16.1, 1.5);
          
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 13, 36);
          
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(20.5, 20, 13.3, 35.9);
          
          pjs.stroke(255, 100);
          pjs.ellipse(20.5, 20, 12.3, 35);
          
          pjs.fill(255, 246, 145, 180);
          pjs.noStroke();
          pjs.beginShape();
          
          pjs.vertex(27.2, 22.9);
          pjs.bezierVertex(27.3, 15.7, 26.2, 10.7, 26.0, 10.3);
          pjs.vertex(14.0, 18.5);
          pjs.bezierVertex(13.6, 20.1, 13.9, 26.1, 15.1, 31.0);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
        },
        coin7: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(16, 20, 9, 37.0);
          pjs.quad(19.7, 1.5, 19.7, 38.5, 15.9, 38.5, 16.1, 1.5);
          
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 9, 36);
          
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(20.5, 20, 9.1, 35.9);
          
          pjs.stroke(255, 100);
          pjs.ellipse(20.5, 20, 8.1, 34.8);
          
          pjs.fill(255, 246, 145, 180);
          pjs.noStroke();
          
          pjs.beginShape();
          
          pjs.vertex(24.0, 31.0);
          pjs.bezierVertex(25.2, 24.8, 24.9, 20.5, 24.9, 18.9);
          pjs.vertex(16.1, 25.4);
          pjs.bezierVertex(16.4, 28.3, 16.3, 30.4, 18.1, 35.5);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
        },
        coin8: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(16, 20, 4, 37.0);
          pjs.quad(19.7, 1.5, 19.7, 38.5, 15.9, 38.5, 16.1, 1.5);
          
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 4, 36);
          
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(20.5, 20, 4.3, 35.9);
          
          pjs.stroke(255, 100);
          pjs.ellipse(20.5, 20, 3.4, 34.5);
          
          pjs.fill(255, 246, 145, 180);
          pjs.noStroke();
          pjs.beginShape();
          
          pjs.vertex(18.7, 31.9);
          pjs.bezierVertex(19.5, 39.4, 21.6, 41.6, 22.3, 27.9);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
        },
        coin9: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          
          pjs.quad(17.5, 1.5, 22.5, 1.5, 22.5, 38.5, 17.5, 38.5);
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
        },
        coin10: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(24, 20, 4, 37.0);
          pjs.quad(24.1, 1.5, 23.7, 38.5, 19.4, 38.5, 20.1, 1.5);
          
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 4, 36);
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(19.5, 20, 4.3, 35.9);
          pjs.stroke(255, 100);
          pjs.ellipse(19.5, 20, 3.4, 34.5);
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
        },
        coin11: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(24, 20, 9, 37.0);
          pjs.quad(24.1, 1.5, 23.8, 38.5, 19.0, 38.5, 19.5, 1.5);
          
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 9, 36);
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(19.5, 20, 9.1, 35.9);
          pjs.stroke(255, 100);
          pjs.ellipse(19.5, 20, 8.1, 34.8);
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
          
        },
        coin12: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(24, 20, 13, 37.0);
          pjs.quad(23.4, 1.5, 23.9, 38.5, 19.8, 38.5, 19.9, 1.5);
          
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 13, 36);
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(19.5, 20, 13.3, 35.9);
          pjs.stroke(255, 100);
          pjs.ellipse(19.5, 20, 12.3, 35);
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
        },
        coin13: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(22.5, 20, 20, 37.0);
          pjs.quad(22.2, 1.5, 20.4, 38.5, 19.5, 38.5, 19.4, 1.5);
          
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 18, 36);
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(19.5, 20, 18.5, 35.9);
          pjs.stroke(255, 100);
          pjs.ellipse(19.5, 20, 17.5, 35);
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
          
        },
        coin14: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(22, 20, 25, 37.0);
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 24, 36);
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(19.5, 20, 24.0, 35.6);
          pjs.stroke(255, 100);
          pjs.ellipse(19.5, 20, 23.2, 35);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
        },
        coin15: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.noStroke();
          pjs.fill(255, 245, 56);
          pjs.ellipse(21, 20, 28, 37.0);
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 28, 36);
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(19.5, 20, 28.0, 36.0);
          pjs.stroke(255, 100);
          pjs.ellipse(19.5, 20, 26.9, 35);
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
          
        },
        coin16: function() {
          
          pjs.pushMatrix();
          pjs.scale(0.5);
          
          pjs.background(0, 0, 0, 0);
          pjs.stroke(255, 245, 56);
          pjs.strokeWeight(1);
          pjs.ellipse(20, 20, 33, 36);
          pjs.noStroke();
          pjs.fill(255, 213, 0);
          pjs.ellipse(19.6, 20, 33.0, 34.7);
          pjs.stroke(255, 100);
          pjs.ellipse(19.5, 20, 32.2, 34.1);
          
          noStroke();
          
          pjs.fill(255, 246, 145, 200);
          pjs.beginShape();
          
          pjs.vertex(6.1, 10.3);
          pjs.bezierVertex(6.9, 6.7, 15.1, 2.0, 18.7, 2.8);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 20, 20);
          
          return img;
          
        },
        coins: function() {
          
          pjs.background(0, 0, 0, 0);
          
          pjs.noStroke();
          pjs.fill(255, 206, 10);
          pjs.ellipse(25.5, 13, 20, 4);
          pjs.quad(15.5, 9, 15.5, 13, 35.5, 13, 35.5, 9);
          
          pjs.strokeWeight(1);
          pjs.stroke(255, 213, 0);
          pjs.fill(255, 234, 0);
          pjs.ellipse(25, 9, 20, 4);
          
          pjs.pushMatrix();
          pjs.translate(13, 6);
          pjs.rotate(-13);
          
          pjs.noStroke();
          pjs.fill(255, 206, 10);
          pjs.ellipse(0, 4, 21, 4);
          pjs.quad(-10.5, 0, -10.5, 4, 10.5, 4, 10.5, 0);
          
          pjs.strokeWeight(1);
          pjs.stroke(255, 213, 0);
          pjs.fill(255, 234, 0);
          pjs.ellipse(0, 0, 20, 4);
          
          pjs.popMatrix();
          
          img = pjs.get(0, 0, 38, 16);
          
          return img;
          
        },
        magnet: function() {
          
          pjs.background(0, 0, 0, 0);
          
          pjs.stroke(255);
          pjs.noFill();
          pjs.strokeWeight(12);
          
          pjs.arc(17, 16, 18, 21, 180, 360);
          
          pjs.beginShape();
          
          pjs.vertex(8, 15.2);
          pjs.vertex(8, 26);
          
          pjs.endShape();
          
          pjs.beginShape();
          
          pjs.vertex(26, 15.2);
          pjs.vertex(26, 26);
          
          pjs.endShape();
          
          pjs.stroke(194, 194, 194);
          
          pjs.strokeCap(SQUARE);
          pjs.strokeWeight(7);
          
          pjs.arc(17, 16, 18, 21, 180, 360);
          
          pjs.stroke(255, 110, 110);
          
          pjs.beginShape();
          
          pjs.vertex(8, 15.2);
          pjs.vertex(8, 29);
          
          pjs.endShape();
          
          pjs.beginShape();
          
          pjs.vertex(26, 15.2);
          pjs.vertex(26, 29);
          
          pjs.endShape();
          
          pjs.fill(255, 50);
          pjs.noStroke();
          pjs.beginShape();
          
          pjs.vertex(4.6, 22);
          pjs.bezierVertex(3.5, 10.1, 7, 7.1, 8.6, 5.5);
          pjs.bezierVertex(13.9, 0.5, 19.2, 0, 21.6, 2.8);
          pjs.vertex(17.1, 8.9);
          pjs.bezierVertex(13.3, 9.2, 12.1, 12.2, 11.6, 14.4);
          pjs.endShape();
          
          pjs.strokeCap(ROUND);
          
          img = pjs.get(0, 0, 33, 33);
          
          return img;
          
        },
        giveTry: function() {
          
          pjs.background(0, 0, 0, 0);
          
          pjs.rectMode(CENTER);
          pjs.noStroke();
          
          pjs.fill(255, 255, 255);
          pjs.rect(16, 18, 14, 32, 5);
          pjs.rect(16, 18, 32, 14, 5);
          pjs.fill(255, 89, 89);
          pjs.rect(16, 18, 8, 26, 3);
          pjs.rect(16, 18, 26, 8, 3);
          
          pjs.rectMode(CORNER);
          
          img = pjs.get(0, 0, 33, 34);
          
          return img;
        },
        shield: function() {
          
          pjs.background(0, 0, 0, 0);
          
          pjs.stroke(255);
          pjs.fill(255);
          pjs.strokeWeight(8);
          
          pjs.beginShape();
          
          pjs.vertex(17, 5);
          pjs.bezierVertex(15, 6, 12, 12, 3, 12);
          pjs.bezierVertex(3, 19, 5, 28, 17, 32);
          
          pjs.endShape();
          
          pjs.pushMatrix();
          pjs.translate(33, 1);
          pjs.scale(-1, 1);
          
          pjs.beginShape();
          
          pjs.vertex(16, 4);
          pjs.bezierVertex(14, 5, 11, 11, 2, 11);
          pjs.bezierVertex(2, 18, 4, 27, 16, 31);
          
          pjs.endShape();
          
          pjs.strokeJoin(BEVEL);
          pjs.stroke(84, 255, 158);
          pjs.fill(9, 224, 138);
          pjs.strokeWeight(3);
          
          pjs.beginShape();
          
          pjs.vertex(16, 4);
          pjs.bezierVertex(14, 5, 11, 11, 2, 11);
          pjs.bezierVertex(2, 18, 4, 27, 16, 31);
          
          pjs.endShape();
          
          pjs.pushMatrix();
          pjs.translate(31, 1);
          pjs.scale(-1, 1);
          
          pjs.beginShape();
          
          pjs.vertex(16, 4);
          pjs.bezierVertex(14, 5, 11, 11, 2, 11);
          pjs.bezierVertex(2, 18, 4, 27, 16, 31);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
          pjs.noStroke();
          
          pjs.fill(255, 50);
          pjs.beginShape();
          
          pjs.vertex(13.1, 6.6);
          pjs.bezierVertex(10.1, 8.9, 7.5, 10.5, 3.1, 10.5);
          pjs.vertex(18.8, 33.0);
          pjs.bezierVertex(21.5, 31.9, 24.5, 30.3, 27.2, 27.4);
          
          pjs.endShape();
          
          img = pjs.get(0, 0, 34, 36);
          
          return img;
        },
        flameLight: function() {
          
          pjs.background(0, 0, 0, 0);
          
          pjs.fill(255, 186, 102, 3);
          pjs.noStroke();
          
          incLoop(0, 40, 1, function(i) {
            
            pjs.ellipse(160, 160, i*8, i*8);
          });
          
          img = pjs.get(0, 0, 320, 320);
          
          return img;
        },
      };
      
      return {
        
        //graphics factories
        get: function(img_name) {
          
          //if the image is alredy in "cache", just return the image
          if (img_name in cache) { return cache[img_name]; }
          
          return (cache[img_name] = factories[img_name]()); //get image and store it in "cache"
          
        }, 
        setLoadQueue: function(arr, func, delArr) {
          
          //specify images to load, and the function that should be run once loading is complete
          imgs_to_load = arr;
          onloadcomplete = func;
          del = delArr;
        }, 
        loadNext: function() {
          
          if (cur_load < imgs_to_load.length) {
            
            this.get(imgs_to_load[cur_load]);
            
            //de-reference the factory that draws the image
            factories[imgs_to_load[cur_load]] = null; 
            
            cur_load ++;
            
          } else {
            
            //run "onloadcomplete" once the loading has finished if it's a function then set it to "undefined"
            if (typeof onloadcomplete === "function") { 
              
              onloadcomplete();
              onloadcomplete = void 0;
            }
            
            imgs_to_load.length = 0; //empty array
            cur_load = 0; //reset current loading index
            img = null; //de-reference "img"
            
            //de-reference all images (and maybe functions) that are inside "del"
            incLoop(0, del.length, 1,
            function(i) {
              cache[del[i]] = null;
            });
            
          }
          
        }
      };
      
    })();
    
    /************************************************************************************/
    
    
    /**********************************Main Game Object**********************************/
    
    g = {
      keys: true, //keys or mouse?
      theme: "default", //overall design theme
      title: null, //game title image
      bkgs: {}, //backgrounds
      difficulty: 1, //difficulty level (number of colors)
      difCount: (function() {
        
        var ballPos = 0, //ball's position
        level = 0, //current (or previous) level
        i; //used in loop
        
        return function() {
          
          //detect level change
          if (level !== this.difficulty) {
            
            ballPos = 50 * (this.difficulty - 2) / 2; //update ballPos's position
            
            level = this.difficulty; //set level to the current difficulty
          }
          
          ballPos = 50 * (this.difficulty - 1) / 2 - ballPos > 0.1 ? lerp(ballPos, 50 * (this.difficulty - 1) / 2, 0.05) : ballPos; //move ball's position smoothly unless the difference between the required position and the current position is very small
          
          pjs.ellipseMode(CENTER);
          pjs.strokeWeight(5);
          stroke(237, 237, 237);
          
          CustomFont.textSize(10);
          
          //draw balls
          incLoop(0, this.difficulty, 1,
          function(i) {
            
            pjs.fill(g.cols[i]);
            ellipse(width/2 + i * 50 - ballPos, 450, 40, 40);
            CustomFont.text(i + 1, width/2 + i * 50 - ballPos - (i === 0 ? 2.5 : 5), 440, "white");
            
          });
          
        }; 
        
      })(), //draw balls to show the game's current level
      started: false, 
      addPlatform: (function() {
        
        var platformX, platformY, //x and y positions for platforms (and powerups)
        
        //previous x and y positions for platforms (used to avoid overlapping)
        previousPlatformX, previousPlatformY,
        
        powerup_type, //checks the current powerup type
        previous_powerup_type; //checks the previous powerup type
        
        return function() {
          
          //choose random x position for the platform and a fixed y position
          platformX = Math.floor(random(37)) * 10;
          platformY = -20;
          
          //if the y-distance between the platform and the previous one is too short, change platform's x position
          if (Math.abs(previousPlatformY - platformY) < 70) {
            
            if (platformX > width / 2) { platformX -= 70; } else { platformX += 70; }
          }
          
          //if the x-distance between the platform and the previous one is too short, change platform's x position depending on its current position (is the platform on the left or right side?)
          if (Math.abs(previousPlatformX - platformX) < 70) {
            
            if (platformX > width / 2) { platformX -= 200; } else { platformX += 200; }
          }
          
          //set previous platform positions
          previousPlatformX = platformX;
          previousPlatformY = platformY;
          
          //add a new platform
          platforms.push(Platform.makeNewInst(platformX, platformY, Math.floor(random(g.difficulty))));
          
          //add powerups from time to time (10%) if the number of (to be) visible powerups is less than 2
          if (random(100) > 90 && powerups.length < 2) {
            
            previous_powerup_type = powerup_type; //set previous powerup's type
            powerup_type = Math.floor(random(3)); //determines which powerup to choose
            
            //if powerups array is empty, (no visible powerups in the canvas) then unconditionally add a powerup, otherwise check if the previous powerup type is different from the current powerup type
            if ((powerups.length === 0) ? true : (previous_powerup_type !== powerup_type)) {
              
              //player's "tries" limit is 5
              if (powerup_type === 0 && player.tries < 5) {
                
                //add powerup that gives a try
                powerups.push(GiveTry.makeNewInst(platformX + ((platformX > width / 2) ? -100 : 100), platformY - 40));
                
              } else if (powerup_type === 1 && player.shieldT < 5) { //check if player's sheild timer is about to end or player isn't using shield at all
                
                //add shield powerup
                powerups.push(Shield.makeNewInst(platformX + ((platformX > width / 2) ? -100 : 100), platformY - 40));
                
              } else if (powerup_type === 2 && player.magnetT < 5) { //check if player's magnet timer is about to end or player isn't using magnet at all
                
                //add magnet powerup
                powerups.push(Magnet.makeNewInst(platformX + ((platformX > width / 2) ? -100 : 100), platformY - 40));
              }
            }
          }
          
          //add coins
          if (frameCount % 2 === 0) {
            
            coins.push(Coin.makeNewInst(platformX + ((platformX > width / 2) ? -random(10, 50) : random(10, 50)), platformY - 40));
          }
          
        };
        
      })(), //add a new platform (along with other things)
      reset: function() {
        
        //arrange platforms depending on wether the game tutorial mode is on
        platforms = g.tutorial.on ? 
        (g.tutorial.fourPlatforms ? 
        [
          Platform.makeNewInst(175, 380, -1),
          Platform.makeNewInst(random(150), random(200, 240), 0),
          Platform.makeNewInst(random(140), 270, 0),
          Platform.makeNewInst(random(150, 300), random(80, 140), Math.floor(random(g.difficulty))), 
          Platform.makeNewInst(random(width - 100), 50, Math.floor(random(g.diffficulty)))
          ] : 
        [
          Platform.makeNewInst(175, 380, -1),
          Platform.makeNewInst(175, 130, 0),]) :
        [
          Platform.makeNewInst(175, 380, -1),
          Platform.makeNewInst(random(150), random(200, 240), 0),
          Platform.makeNewInst(random(140), 270, 0),
          Platform.makeNewInst(random(150, 300), random(80, 140), Math.floor(random(2))), 
          Platform.makeNewInst(random(width - 100), 50, Math.floor(random(2)))];
        
        player.reset(); //reset player data
        
        this.started = false; //reset game status
        this.difficulty = g.tutorial.on ? 1 : 2; //reset dificulty
        
        danger.y = height; //dangerous object's y position
        
        powerups = []; //reset powerups
        coins = []; //reset coins
      },
      bkg: null, //game background
      tutorial: (function () {
        
        //tutorial messages (each mode has its own message)
        var messages = {
          keys: [
            "Press UP arrow key when ready.",
            "You can only jump on platforms that\nhave the player's color. You can\nswitch between colors by pressing\nthe corresponding number keys",
            "The number of colors increases as\nyour score increases. The hardest\nlevel has four colors. If you jump on\nthe wrong platform 3 times, you lose.",
            "Can you do it?",
            "Use LEFT and RIGHT arrow\nkeys to move.",
            "Collect coins to buy backgrounds,\naccessories, and power-up\nupgrades.",
            "There are dangerous objects that fall\nfrom the top, try to dodge them",
            "Ready?"
          ],
          mouse: [
            "Left-click the mouse when ready.",
            "You can only jump on platforms that\nhave the player's color. You can\nswitch between colors by left-\nor right-clicking the mouse.\nBy left-clicking, you go to the next\ncolor, by right-clicking, you go to the\nprevious one.",
            "The number of colors increases as\nyour score increases. The hardest\nlevel has four colors. If you jump on\nthe wrong platform 3 times, you lose.",
            "Can you do it?",
            "The player moves with\nyour mouse.",
            "Collect coins to buy backgrounds,\naccessories, and power-up upgrades.",
            "There are dangerous objects that fall\nfrom the top, try to dodge them",
            "Ready?"]
        }, //game messages that appear (or should appear) in the screen
        curMessage = 0, //current message's index
        pCount = 0, //platform count
        colorTrans = 255,
        platformX, platformY, //x and y positions for platforms (and powerups)
        
        //previous x and y positions for platforms (used to avoid overlapping)
        previousPlatformX, previousPlatformY;
        
        return {
          update: function() {
            
            //write current tutorial text
            CustomFont.textSize(11);
            CustomFont.text(messages[(g.keys ? "keys" : "mouse")][curMessage], 40, 180, "black");
            //navigation control text
            if (curMessage > 0 && (curMessage === 3 ? (pCount >= 2) : true)) {
              
              CustomFont.textSize(8);
              CustomFont.text("Press SPACE to advance.", 40, 390, "black");
              
            } else if (curMessage === 3) { 
                
                //set countdown
                if (pCount < 2) {
                  
                  CustomFont.text(2 - pCount + " blocks to go.", 100, 390, "black");
                }
            }
            
            //special cases
            if (curMessage === 3 && player.lose && pCount < 3) { pCount = 0; } //reset platform count
            else if (curMessage >= 3 && pCount > 1) { g.difficulty = 2; } //increase game difficulty
            //let dangerous objects fall
            if (curMessage === (messages[(g.keys ? "keys" : "mouse")].length - 1)) {
              
              this.throwDangerousObj = true;
            }
            
            if (curMessage === 3) {
              pjs.stroke(0);
              pjs.strokeWeight(2);
              pjs.line(300, 450, 380, 450);
              pjs.line(300, 450, 320, 435);
              pjs.line(300, 450, 320, 465);
              CustomFont.textSize(9);
              CustomFont.text("These circles\nrepresent the\ncolors and their\ncorresponding\nnumber keys", 253, 340, "black");
            }
            
            this.navigate(); //navigate through the tutorial
          },
          navigate: function() {
            
            //only run this when the game is on
            if (g.started && (curMessage === 3 ? (pCount >= 2) : true)) {
              
              //go to the next message when the SPACE key is pressed or it's the first message, and it's not the last message
              if ((keys[32] && (curMessage < messages[(g.keys ? "keys" : "mouse")].length - 1)) || (curMessage === 0)) {
                
                curMessage ++;
                
                if (curMessage === 4) { pCount = 0; this.move = true; }
                
              } else if (keys[32]) {
                
                //if it's the last message, go to the game and end tutorial
                trans.active = true;
                trans.next = "game";
                trans.func = function() { g.tutorial.done(); g.reset(); };
              }
              
              keys[32] = false; //prevents double pressing
            }
            
          },
          addPlatform: function() {
            
            if (curMessage >= 3) { pCount ++; }
            
            if (curMessage < 4) {
              
              //add one platform in the middle (and make sure the color changes in the fourth platform)
              platforms.push(Platform.makeNewInst(width/2 - 25, -20, (pCount === 3 ? 1 : Math.floor(random(g.difficulty)))));
              
            } else {
              
              //add 3 new platforms to the array
              if (pCount < 3 && curMessage >= 4) {
                
                //platforms should be one on the left side, and one on the right side
                platforms.push(Platform.makeNewInst(75, -20, 0));
                platforms.push(Platform.makeNewInst(275, -20, 0));
                
              } else {
                
                this.fourPlatforms = true;
                
                //choose random x position for the platform and a fixed y position
                platformX = Math.floor(random(37)) * 10;
                platformY = Math.floor(random(-60, -20));
                
                //if the y-distance between the platform and the previous one is too short, change platform's x position
                if (Math.abs(previousPlatformY - platformY) < 60) { platformY -= 40; }
                
                //if the x-distance between the platform and the previous one is too short, change platform's x position depending on its current position (is the platform on the left or right side?)
                if (Math.abs(previousPlatformX - platformX) < 60) {
                  
                  if (platformX > width / 2) {
                    
                    platformX -= 100; 
                    
                  } else {
                    platformX += 100;
                    
                  }
                }
                
                //set previous platform positions
                previousPlatformX = platformX;
                previousPlatformY = platformY;
                
                //add a new platform
                platforms.push(Platform.makeNewInst(platformX, platformY, Math.floor(random(g.difficulty))));
                
                if (curMessage >= 5) {
                  
                  //add coins
                  if (frameCount % 2 === 0) {
                    
                    coins.push(Coin.makeNewInst(platformX + ((platformX > width / 2) ? -random(50) : random(50)), platformY - 40));
                  }
                }
                
              }
              
            }
            
          },
          done: function() {
            
            this.move = true;
            this.spp = false;
            this.on = false;
            this.fourPlatforms = false;
            this.throwDangerousObj = false;
            this.curMessage = 0;
            switchButtons[1].on = false;
            
            pCount = 0;
          },
          move: false,
          fourPlatforms: false,
          throwDangerousObj: false,
          on: true
        };
        
      })(),
      paused: false,
      cols: [
        pjs.color(97, 171, 255), //blue (color 1)
        pjs.color(255, 89, 180), //pink (color 2)
        pjs.color(245, 196, 71), //yellow (color 3)
        pjs.color(56, 224, 112) //green (color 4)
      ], 
      update: function() {
        
        pjs.ellipseMode(CORNER); //draw ellipse from corner (for collision and other purposes)
        
        //draw platforms
        objLoop(platforms, "offScreen", 
        function(ele) { player.collide(ele); }, 
        function() { 
          if (g.tutorial.on) { //if it's in tutorial mode, add platforms in a special way
            
            g.tutorial.addPlatform();
            
          } else { g.addPlatform(); } //if not, just add blocks normally
        });
        
        //draw powerups
        objLoop(powerups, "finished",
        function(ele) { ele.action(); });
        
        //draw coins and make them attract to the player when magnet is used
        objLoop(coins, "remove",
        function(ele) {  if (player.magnetT > 0) { ele.magnet = true; } });
        
        //draw and udate player
        player.draw();
        player.update();
        
        //run tutorial here
        if (this.tutorial.on) { this.tutorial.update(); }
        
        //draw dangerous object only if it's visible
        if (danger.y < height) {
          
          danger.draw();
          
        } else if (frameCount % 100 === 0 && random(5) > 4.2 && (player.score > 2000 || this.tutorial.throwDangerousObj)) {
          
          //throw dangerous object if it's not visible and the frameCount is divisible by 100, with possibility 4.2/5
          danger.throwObj();
        }
        
        //level up if the player has reached a certain limit
        if (player.score > 8000 && player.score < 16000) {
          
          this.difficulty  = 3;
          
        } else if (player.score > 16000) {
          
          this.difficulty = 4;
        }
        
        this.difCount(); //show current game difficulty
        
        //run this if the game is paused
        if (this.paused) {
          
          pjs.noStroke();
          pjs.fill(0, 180);
          pjs.rect(0, 0, width, height);
          
          CustomFont.textSize(12);
          CustomFont.text("Paused", 150, 100, "white");
          CustomFont.text("Click or press P to continue.", 55, 160, "white");
          
          pjs.noLoop(); //stop the draw loop
          
        }
        
      },
	};
	
	/************************************************************************************/
    
    
	/***********************************Player Object************************************/
	
	player = {
      x: 0, //player's x coordinate
      y: 0, //player's y coordinate
      s: 30, //player's size
      yVel: 0, //player's y velocity
      xVel: 0, //player's x velocity
      rot: 0, //how much the player rotates
      col: 0, //player's current color
      canJump: false, //if it's true, the player can jump
      jumping: false, //is the player jumping?
      firstJump: true,
      tries: 3, //player's tries\chances
      triesTotal: 3, //total tries, increases in case of powerups
      hit: false, //did the player get hit? (or jumped for a third time on a wrong platform?)
      lose: false, //did the player lose?
      score: 0, //player's score
      highscore: 0, //player's highscore
      coins: 0, //how many coins does the player gain?
      coinsTotal: 0, //how many coins does the player have?
      
      gravity: 0.14, //gravity
      shieldT: 0, //shield timer
      magnetT: 0, //magnet timer
      shieldFlicker: false, //is the shield flickering?
      pArr: [], //particles
      particles: function() {
        
        pjs.strokeWeight(2);
        
        for (var i = 0; i < this.pArr.length; i += 5) {
          
          //make fill color more transparent than the stroke
          pjs.fill(g.cols[player.col], this.pArr[i + 3]);
          pjs.stroke(g.cols[player.col], this.pArr[i + 3] + 10);
          
          pjs.pushMatrix();
          
          pjs.translate(this.pArr[i], this.pArr[i + 1]);
          
          //draw particle depending on the current shape of the player
          if (this.curChar === "square") {
            
            //rotate and draw particle 
            pjs.rotate(this.pArr[i + 4]);
            pjs.rect(0, 0, 8, 8);
            
          } else if (this.curChar === "circle") {
            
            //draw particle (circles don't need to rotate)
            pjs.ellipse(0, 0, 8, 8);
            
          } else if (this.curChar === "triangle") {
            
            //draw and rotate particle
            pjs.rotate(this.pArr[i + 4]);
            pjs.triangle(0, 8, 4, 0, 8, 8);
            
          } else if (this.curChar === "hexagon") {
              
              //rotate and draw particle 
              pjs.rotate(this.pArr[i + 4]);
              
              pjs.beginShape();
              pjs.vertex(2.5, -4);
              pjs.vertex(-2.5, -4);
              pjs.vertex(-5, 0);
              pjs.vertex(-2.5, 4);
              pjs.vertex(2.5, 4);
              pjs.vertex(5, 0);
              pjs.endShape(CLOSE);
              
          }
          
          pjs.popMatrix();
          
          //update particles
          this.pArr[i] -= this.xVel;
          this.pArr[i + 1] -= this.yVel * 1.1; //particle's y position
          this.pArr[i + 3] -= this.pArr[i + 2]; //particle's transparency
          this.pArr[i + 4] += this.pArr[i + 2] / 2; //particle's rotate angle
          
          //if the rotating angle is more than 360 degrees, reset to 0
          if (this.pArr[i + 4] >= 360) { this.pArr[i + 4] -= 360; }
          
          if (g.started && (Math.abs(this.yVel) > 0.5 || Math.abs(this.xVel) > 0.5)) {
            
            //if the particle is fully transparent, reset particle data
            if (this.pArr[i + 3] < 0) {
              
              this.pArr[i] = random(this.x, this.x + 30); //particle's x position
              this.pArr[i + 1] = random(this.y, this.y + 30); //particle's y position
              this.pArr[i + 2] = random(5, 8); //particle's fading speed
              this.pArr[i + 3] = random(50, 120); //particle's transparency
            }
          }
          
        }
      },
      nodes: null,
      char: {
        square: function(col) {
          
          //player's nodes (verticies) which are rotatable
          player.nodes = [
            rotatePoint(-player.s / 2 + 7, -player.s / 2 + 7, player.rot, player.x + player.s / 2, player.y + player.s / 2),
            rotatePoint(player.s / 2 - 7, -player.s / 2 + 7, player.rot, player.x + player.s / 2, player.y + player.s / 2),
            rotatePoint(player.s / 2 - 7, player.s / 2 - 7, player.rot, player.x + player.s / 2, player.y + player.s / 2),
            rotatePoint(-player.s / 2 + 7, player.s / 2 - 7, player.rot, player.x + player.s / 2, player.y + player.s / 2),
          ];
          
          //draw player
          pjs.strokeWeight(14);
          pjs.strokeJoin(ROUND);
          pjs.stroke(255);
          
          pjs.quad(player.nodes[0].x, player.nodes[0].y, player.nodes[1].x, player.nodes[1].y, player.nodes[2].x, player.nodes[2].y, player.nodes[3].x, player.nodes[3].y);
          
          pjs.strokeWeight(8);
          pjs.fill(col);
          pjs.stroke(col);
          
          pjs.quad(player.nodes[0].x, player.nodes[0].y, player.nodes[1].x, player.nodes[1].y, player.nodes[2].x, player.nodes[2].y, player.nodes[3].x, player.nodes[3].y);
          
        },
        circle: function(col) {
          
          //draw player
          pjs.stroke(255);
          pjs.strokeWeight(3);
          pjs.fill(col);
          
          pjs.ellipse(player.x, player.y, player.s, player.s);
        },
        triangle: function(col) {
          
          //the player's nodes (verticies), which are rotatable
          player.nodes = [
            rotatePoint(-player.s / 2, player.s / 2 - 2, player.rot, player.x + player.s / 2, player.y + player.s / 2),
            rotatePoint(0, -player.s / 2, player.rot, player.x + player.s / 2, player.y + player.s / 2),
            rotatePoint(player.s / 2, player.s / 2 - 2, player.rot, player.x + player.s / 2, player.y + player.s / 2),
          ];
          
          //draw player
          pjs.stroke(255);
          pjs.strokeWeight(3);
          pjs.strokeJoin(ROUND);
          pjs.fill(col);
          
          pjs.triangle(player.nodes[0].x, player.nodes[0].y, player.nodes[1].x, player.nodes[1].y, player.nodes[2].x, player.nodes[2].y);
        },
        hexagon: function(col) {
          
          //player's nodes (verticies) which are rotatable
          player.nodes = [
            rotatePoint(-player.s / 2 + 7.5, -player.s / 2 + 2, player.rot, player.x + player.s / 2, player.y + player.s / 2),
            rotatePoint(-player.s / 2, 0, player.rot, player.x + player.s / 2, player.y + player.s / 2),
            rotatePoint(-player.s / 2 + 7.5, player.s / 2 - 2, player.rot, player.x + player.s / 2, player.y + player.s / 2),
            rotatePoint(player.s / 2 - 7.5, player.s / 2 - 2, player.rot, player.x + player.s / 2, player.y + player.s / 2),
            rotatePoint(player.s / 2, 0, player.rot, player.x + player.s / 2, player.y + player.s / 2),
            rotatePoint(player.s / 2 - 7.5, -player.s / 2 + 2, player.rot, player.x + player.s / 2, player.y + player.s / 2)
            
          ];
          
          //draw player
          pjs.stroke(255);
          pjs.strokeWeight(3);
          pjs.strokeJoin(ROUND);
          pjs.fill(col);
          
          
          pjs.beginShape();
          
          pjs.vertex(player.nodes[0].x, player.nodes[0].y);
          pjs.vertex(player.nodes[1].x, player.nodes[1].y);
          pjs.vertex(player.nodes[2].x, player.nodes[2].y);
          pjs.vertex(player.nodes[3].x, player.nodes[3].y);
          pjs.vertex(player.nodes[4].x, player.nodes[4].y);
          pjs.vertex(player.nodes[5].x, player.nodes[5].y);
          
          pjs.endShape(CLOSE);
        }
      }, //character design object
      curChar: "square", //player's current character design
      accessories: {
        ribbon: function() {
          
          pjs.ellipseMode(CENTER);
          pjs.strokeWeight(1);
          pjs.stroke(240, 87, 163);
          pjs.strokeJoin(ROUND);
          pjs.fill(255, 125, 214);
          
          pjs.beginShape();
          
          pjs.vertex(2, -10);
          pjs.bezierVertex(9, -8, 13, -8, 17, -10);
          pjs.bezierVertex(19, -14, 18, -21, 15, -24);
          pjs.bezierVertex(13, -26, 3, -20, 2, -10);
          
          pjs.endShape();
          
          pjs.beginShape();
          
          pjs.vertex(-2, -10);
          pjs.bezierVertex(-5, -6, -9, -4, -13, -3);
          pjs.bezierVertex(-17, -3, -18, -17, -16, -18);
          pjs.bezierVertex(-13, -19, -2, -17, -2, -10);
          
          pjs.endShape();
          
          pjs.noFill();
          pjs.bezier(4, -14, 6, -16, 11, -19, 14, -18);
          pjs.bezier(4, -12, 6, -12, 9, -11, 11, -13);
          pjs.bezier(-2, -12, -7, -14, -12, -17, -14, -14);
          pjs.bezier(-1, -11, -4, -10, -7, -8, -8, -9);
          
          pjs.fill(255, 125, 214);
          pjs.ellipse(0, -12, 10, 11);
          
        },
        hat: function() {
          
          pjs.rectMode(CORNER);
          pjs.ellipseMode(CENTER);
          
          pjs.fill(0);
          pjs.noStroke();
          
          pjs.pushMatrix();
          pjs.translate(-5, -29);
          rotate(57);
          pjs.rect(0, 0, 16, 18, 5);
          pjs.ellipse(16, 9, 7, 37);
          pjs.popMatrix();
        },
        headband: function() {
          
          pjs.strokeWeight(8);
          pjs.stroke(166, 23, 23);
          
          if (this.curChar === "triangle") {
            
            pjs.line(-6, -7, 7, -7);
            
            pjs.noFill();
            pjs.bezier(13, 20, 5, 8, 19, 4, 9, -4);
            
          } else {
            
            pjs.noFill();
            pjs.line(-13, -7, 14, -7);
            pjs.bezier(15, 20, 8, 8, 18, 4, 15, -4);
          }
        },
        flower: function() {
          
          pjs.fill(255);
          pjs.stroke(232, 232, 232);
          pjs.ellipseMode(CENTER);
          pjs.strokeWeight(1);
          for (var i = 0; i < 11; i ++) {
            
            pjs.pushMatrix();
            
            pjs.translate(-3, -12);
            pjs.rotate(i*360/11);
            
            pjs.beginShape();
            
            pjs.vertex(-1, -3);
            pjs.bezierVertex(-1.9, -6, -1.9, -9, 0, -12);
            pjs.bezierVertex(1.9, -9, 1.9, -6, 1, -3);
            
            pjs.endShape();
            
            pjs.popMatrix();
            
          }
          
          pjs.stroke(240, 188, 31);
          pjs.fill(255, 199, 56);
          
          pjs.ellipse(-3, -12, 7, 7);
          
        },
        bowtie: function() {
          
          pjs.ellipseMode(CENTER);
          pjs.strokeWeight(1);
          pjs.stroke(209, 23, 23);
          pjs.fill(252, 38, 38);
          
          pjs.beginShape();
          
          pjs.vertex(2, 3);
          pjs.bezierVertex(7, 5, 15, 8, 17, 4);
          pjs.bezierVertex(19, -1, 18, -6, 16, -7);
          pjs.bezierVertex(11, -9, 3, -4, 3, -1);
          
          pjs.endShape();
          
          pjs.beginShape();
          
          pjs.vertex(-2, 3);
          pjs.bezierVertex(-5, 7, -13, 9, -14, 8);
          pjs.bezierVertex(-17, 7, -18, -2, -16, -5);
          pjs.bezierVertex(-13, -6, -2, -4, -2, 3);
          
          pjs.endShape();
          
          pjs.ellipse(0, 1, 6, 6);
        },
        goggle: function() {
          
          pjs.ellipseMode(CENTER);
          pjs.stroke(49, 55, 120);
          pjs.strokeWeight(2);
          
          pjs.fill(85, 97, 230);
          pjs.ellipse(0, 0, 35, 18);
          pjs.rect(8, -17, 7, 14, 3);
          
          pjs.noStroke();
          pjs.ellipse(9, -2, 13.2, 10);
          
          pjs.fill(71, 189, 204);
          pjs.ellipse(0, 0, 24, 11);
          
          pjs.fill(255, 80);
          pjs.ellipse(-0.5, -0.3, 21, 9);
        },
      },
      curAcsr: 0,
      availableAcsr: ["none", "ribbon", "flower", "hat", "bowtie", "goggle", "headband"], //this used to be the array that holds only accessories that are accessible
      shopMode: false,
      draw: (function() { 
        
        var magnetCir = [130, 80]; //animated rings around the player
        
        return function() {
          
          //draw player's particles
          this.particles();
          
          //draw player here
          this.char[this.curChar](g.cols[player.col]);
          if (g.started) { this.rot += 3; } //rotate player
          
          if (this.curAcsr > 0 && !this.shopMode) {
            
            pjs.pushMatrix();
            
            pjs.translate(this.x + this.s / 2 /*+ this.accessories[this.curAcsr].off[0]*/, this.y + this.s / 2 /*+ this.accessories[this.curAcsr].off[1]*/);
            pjs.rotate(this.rot);
            
            this.accessories[this.availableAcsr[this.curAcsr]](this.curChar);
            
            pjs.popMatrix();
          }
          
          pjs.ellipseMode(CENTER);
          
          //draw shield bubble(?)
          if (this.shieldT > 0) {
            
            //draw shield only if shieldFlicker property is false, so if it's true, the shield disappears
            if (!this.shieldFlicker) {
              
              pjs.strokeWeight(7);
              pjs.fill(173, 255, 255, 140);
              pjs.stroke(0, 153, 230, 70);
              
              pjs.ellipse(this.x + this.s / 2, this.y + this.s / 2, this.s * 2 + 20, this.s * 2 + 20);
              
              pjs.noStroke();
              
              pjs.fill(255, 255, 255, 60);
              pjs.beginShape();
              
              pjs.vertex(this.x + this.s / 2 + 12, this.y + this.s / 2 - 38);
              pjs.bezierVertex(this.x + this.s / 2 + 8, this.y + this.s / 2 - 40, this.x + this.s / 2 - 8, this.y + this.s / 2 - 41, this.x + this.s / 2 - 14, this.y + this.s / 2 - 37);
              pjs.bezierVertex(this.x + this.s / 2 - 30, this.y + this.s / 2 - 20, this.x + this.s / 2 - 37.6, this.y + this.s / 2 - 2, this.x + this.s / 2 - 39, this.y + this.s / 2 + 6);
              pjs.bezierVertex(this.x + this.s / 2 - 38, this.y + this.s / 2 + 17.7, this.x + this.s / 2 - 29.5, this.y + this.s / 2 + 27, this.x + this.s / 2 - 29, this.y + this.s / 2 + 27);
              pjs.bezierVertex(this.x + this.s / 2 - 18, this.y + this.s / 2, this.x + this.s / 2 - 10, this.y + this.s / 2 - 14, this.x + this.s / 2 + 12, this.y + this.s / 2 - 38);
              
              pjs.endShape();
            }
            
            this.shieldT --; //decrease timer
            
            //if it's almost over, let the shield flicker
            if (this.shieldT < 80) { 
              
              if (pjs.frameCount % 8 === 0) { this.shieldFlicker = !this.shieldFlicker; }
            }
            
          } else {
            
            this.shieldFlicker = false; //if the shield is not used, reset shieldFlicker property
          }
          
          //draw magnet bubble
          if (this.magnetT > 0) {
            
            pjs.noFill();
            pjs.strokeWeight(6);
            pjs.stroke(222, 222, 222, 80);
            pjs.ellipse(this.x + this.s / 2, this.y + this.s / 2, magnetCir[0], magnetCir[0]);
            pjs.ellipse(this.x + this.s / 2, this.y + this.s / 2, magnetCir[1], magnetCir[1]);
            pjs.strokeWeight(2);
            pjs.stroke(222, 222, 222, 180);
            pjs.ellipse(this.x + this.s / 2, this.y + this.s / 2, magnetCir[0], magnetCir[0]);
            pjs.ellipse(this.x + this.s / 2, this.y + this.s / 2, magnetCir[1], magnetCir[1]);
            
            magnetCir[0] --;
            magnetCir[1] --;
            
            if (magnetCir[0] <= this.s) {
              magnetCir[0] = 130;
            }
            if (magnetCir[1] <= this.s) {
              magnetCir[1] = 130;
            }
            
            this.magnetT --; //decrease timer
          }
          
        }; 
      })(),
      update: function() {
        
        //run this only if the game has started
        if (g.started) {
          
          //run this only in "keys" mode
          if (g.keys) {
            
            //change the player's color
            var numKey = +(pjs.key === undefined ? 1 : pjs.key.toString()); //convert key to number
            //check whether the key pressed is a number and that it's not larger than the color array's length
            if (!isNaN(numKey) && numKey <= g.difficulty && numKey > 0) {
              
              this.col = numKey - 1;
            }
            
            //player movement (in the tutorial, move only when player has reached the moving tutorial)
            if (g.tutorial.on ? g.tutorial.move : true) {
              
              //if left/A key is pressed but right/D key isn't, move player left
              if ((keys[LEFT] && !keys[RIGHT]) || (keys.a && !keys.d)) {
                
                this.xVel -= 0.8;
              }
              
              //if right/D key is pressed but left/A key isn't, move player right
              else if ((keys[RIGHT] && !keys[LEFT]) || (keys.d && !keys.a)) {
                
                this.xVel += 0.8;
              }
            }
            
          } else { //run this only in "mouse" mode
            
            //change player's color only if the game has started, the reason it's before the code that starts the game is to prevent the first mouse click to change the player's color
            if (mouse.clicked && !g.paused) {
              
              //if the mouse is clicked, add one to the color index, unless if it's equal to the max number of available colors then in this case reset the color index
              if (this.col === g.difficulty - 1) { this.col = 0; } else { this.col ++; }
              
            } else if (mouse.rightClicked) { //if the user right clicks, subtract one from the color index, unless if it's equal to 0 then in this case set color index to the max number of available colors
              
              if (this.col === 0) { this.col = g.difficulty - 1;} else { this.col --; }
            }
            
            //(in the tutorial, move only when player has reached the moving tutorial)
            if (g.tutorial.on ? g.tutorial.move : true) {
              
              this.x = Math.round(lerp(this.x, mouse.x, 0.5)); //follow the cursor smoothly
            }
            
          }
          
        }
        
        //start game when ready (if the game is in key mode, press up key, otherwise click the canvas)
        if (g.keys ? (keys[UP] || keys.w) : mouse.clicked && !g.paused) { g.started = true; }
        
        this.xVel = constrain(this.xVel, -6, 6);
        this.x += Math.round(this.xVel); //increase x by its velocity
        
        if (this.xVel > 0) { this.xVel -= 0.3; }
        if (this.xVel < 0) { this.xVel += 0.3; }
        
        //if the player's x coordinate is out of the canvas, let the player appear from the other side
        if (this.x + this.s < 0) { this.x = width; }
        if (this.x > width) { this.x = -this.s; }
        
        //jump!
        if (this.canJump) {
          
          this.canJump = false; //the player is in the air, so it can't jump
          this.yVel = -6.9; //set negative velocity (since it's jumping)
        }
        
        this.y += this.yVel; //increase y by its velocity
        this.yVel += this.gravity; //decrease(?) y velocity by gravity
        
        this.jumping = this.yVel < 0 && (g.tutorial.on ? true : !this.firstJump); //if player's velocity is negative and the platform is high enough, as well as it's not the player's first jump in the non-tutorial mode, the player is jumping and objects will move
        
        this.y = (this.y < 120 && !this.hit) ? 120 : this.y; //the player can't go higher than 120
        
        if (this.yVel >= 8) { this.yVel = 8; } //set maximum y velocity
        
      
        if (this.y > height) { this.lose = true; } //if the player falls out of the canvas or all of its tries are gone, the player loses
      
        //increase score depending on player progress then round it (if it's not in the tutorial mode)
        if (!g.tutorial.on && !this.hit) { this.progressInc(this, "score", false); }
        this.score = Math.round(this.score);
        
        //if the player loses, set high score, reset collected coins and go to lose page
        if (this.lose) {
          
          if (!g.tutorial.on) {
            this.highscore = this.score > this.highscore ? this.score : this.highscore;
            trans.active = true;
            trans.next = "lose";
            //add coins to total coins
            trans.func = function() { player.coinsTotal += player.coins; player.coins = 0; };
          } else {
            trans.active = true;
            trans.next = "game";
            trans.func = function() { g.reset(); };
          }
        }
      },
      collide: function(platform) {
        
        //check platform and player collision
        if (collision.square.rectangle(this, platform) && !this.hit) {
          
          //check whether the player is not jumping and the player hasn't lost
          if (!this.jumping && !this.lose) {
            
            //check whether the game has started (e.g. the player is ready)
            if (g.started) {
              
              //if the color of the platform is not the player's color, and the player is not in shield mode, lose one try
              if (this.col !== platform.col && platform.col !== -1 && this.shieldT <= 0 && !this.lose) {
                
                this.tries --;
                
                if (this.tries === 0) {
                  this.hit = true;
                }
                
              }
              
              this.canJump = true; //the player jumps
              
              //If the player lands on a different block, set this.firstJump to false, because it's no longer a first jump (unless the player is jumping on the same black platform)
              if (this.firstJump && platform.col !== -1) { this.firstJump = false; }
              
            } else {
              
              this.y = platform.y - this.s; //the player reset
              this.yVel = 0; //reset y velocity
            }
          }
          
        }
      
      },
      reset: function() {
        
        //reset player data
        this.x = width / 2 - this.s / 2; //x position
        this.y = height / 2 + 100; //y position
        this.rot = 0; //rotating angle
        this.yVel = 0; //y velocity
        this.xVel = 0; //x velocity
        this.score = 0; //player's game score
        this.shieldT = 0; //player's shield powerup timer
        this.magnetT = 0; //player's magnet powerup timer
        this.triesTotal = 3; //player's total tries
        this.tries = this.triesTotal; //player's chances and tries
        this.col = 0; //player's current color
        this.firstJump = true; //it's the next game's player's first jump
        
        this.nodes = null; //dereference the nodes array
        
        //reset particles
        this.pArr = [];
        
        incLoop(0, 15, 1,
        function() {
          player.pArr.push(random(width / 2 - 30 / 2, width / 2 + 30 / 2), random(height / 2 + 100, height / 2 + 130), random(5, 8), random(50, 120), random(360));
        });
        
        this.hit = false; //the player is not hit
        this.lose = false; //the game is not lost anymore
        
      },
      progressInc: function(obj, prop, opp) {
        
        opp = opp || true; //set true as default value for opp (which stands for opposite)
        prop = prop || "y"; //set default property to "y"
        
        //it happens only when the player is jumping and moving upwards, and when the player is not hit by anything
        if (this.jumping && !this.hit) {
          
          if (opp) {
            
            obj[prop] -= this.y < 45 ? this.yVel * 2.2 : this.yVel * 1.5;
            
          } else {
            
            obj[prop] += !this.lose ? (this.y < 45 ? -Math.round(this.yVel * 1.3) : -Math.round(this.yVel * 1.1)) : 0;
          }
        }
      }, //increase a specific object property's value by the player's game progress
      changeShape: function() {
        
        pjs.pushMatrix();
        
        //move the whole set into the middle
        pjs.translate(200, 300);
        pjs.ellipseMode(CENTER);
        
        //draw triangle
        pjs.pushMatrix();
        pjs.translate(-100, 0);
        
        pjs.stroke(255);
        pjs.strokeWeight(3);
        
        pjs.fill(g.cols[1]);
        pjs.triangle(0, -20, 20, 20, -20, 20);
        
        pjs.popMatrix();
        
        //draw square
        pjs.pushMatrix();
        pjs.translate(-31, 0);
        
        pjs.strokeWeight(14);
        pjs.strokeJoin(ROUND);
        pjs.stroke(255);
        
        pjs.quad(-14, -14, 14, -14, 14, 14, -14, 14); 
        
        pjs.strokeWeight(8); 
        pjs.stroke(g.cols[0]);
        pjs.fill(g.cols[0]);
        
        pjs.quad(-14, -14, 14, -14, 14, 14, -14, 14); 
        
        pjs.popMatrix();
        
        //draw circle
        pjs.pushMatrix();
        
        pjs.translate(33, 0);
        
        pjs.stroke(255);
        pjs.strokeWeight(3);
        pjs.fill(g.cols[2]);
        pjs.ellipse(4, 0, 40, 40);
        
        pjs.popMatrix();
        
        //draw hexagon
        pjs.pushMatrix();
        
        pjs.translate(100, 0);
        pjs.scale(0.9);
        
        pjs.fill(g.cols[3]);
        
        pjs.beginShape();
        
        pjs.vertex(12, -20.5);
        pjs.vertex(-12, -20.5);
        pjs.vertex(-24, 0);
        pjs.vertex(-12, 20.5);
        pjs.vertex(12, 20.5);
        pjs.vertex(24, 0);
        
        pjs.endShape(CLOSE);
        
        pjs.popMatrix();
        
        pjs.popMatrix();
        
        //check if the mouse is inside the area
        if (mouse.y > 275 && mouse.y < 325 && mouse.x > 70 && mouse.x < 330) {
          
          pjs.cursor("pointer"); //make the cursor a pointer
          
          //if mouse is clicked, change shape depending on the click location
          if (mouse.clicked) {
            
            if (mouse.x < 125) {
              this.curChar = "triangle";
              
            } else if (mouse.x < 200) {
              this.curChar = "square";
              
            } else if (mouse.x < 270) {
              this.curChar = "circle";
              
            } else {
              this.curChar = "hexagon";
              
            }
            
          }
        }
        
        //text indicating selected shape
        CustomFont.textSize(8);
        
        if (this.curChar === "triangle") {
          
          CustomFont.text("Selected!", 70, 255, "black");
          
        } else if (this.curChar === "square") {
          
          CustomFont.text("Selected!", 135, 255, "black");
          
        } else if (this.curChar === "circle") {
          
          CustomFont.text("Selected!", 207, 255, "black");
          
        } else {
          
          CustomFont.text("Selected!", 268, 255, "black");
        }
        
      }, //too lazy to write better code, deal with it
    };
    
    /************************************************************************************/
    
    
    /*************************************Platform OOP***********************************/
    
    Platform = function(x, y, col) {
       
      this.x = x; //platform's x coordinate
      this.y = y; //platform's y coordinate
      this.col = col; //its color
      this.decorate = Math.floor(random(100)) > 50 && this.decoration[g.theme] !== null ? Math.floor(random(this.decoration[g.theme].length)) : null;
      this.offScreen = false; //is the platform visible?
    };
    Platform.prototype.w = 50; //width
    Platform.prototype.h = 15; //height
    Platform.prototype.draw = function() {
      
      //draw platform, if this.col is -1, then draw a black platform (starter block), otherwise draw the platform image depending on this.col
      if (this.col === -1) {
        
        pjs.fill(0);
        pjs.stroke(255);
        pjs.strokeWeight(3);
        
        pjs.rect(this.x, this.y, this.w, this.h, 3);
        
      } else {
        
        pjs.image(this.imgs[this.col], this.x - 1.5, this.y - 1.5);
      }
      
      //if the decoration of the theme isn't equal to null (default theme), draw a random image from the decoration array at 50% chance
      
      if (this.decoration[g.theme] !== null && this.decorate !== null) {
        
        if (this.decoration[g.theme].length !== 0) {
          
          pjs.image(this.decoration[g.theme][this.decorate], this.x, this.y);
        }
      }
      //move platform with player's y velocity while going upwards)
      player.progressInc(this);
      
      
      //check whether the platform's y position is larger than the height of the canvas
      this.offScreen = this.y > height;
      
    };
    
    allocate(Platform, 4); //bind pool
    
    platforms = []; //array containing platforms
    
    /************************************************************************************/
    
    
    /*************************************Coin OOP***************************************/
    
    Coin = function(x, y) {
      
      this.x = x; //x position
      this.y = y; //y position
      this.remove = false; //can the coin be removed?
      this.magnet = false; //is the coin collected by magnet?
      
    };
    Coin.prototype.s = 20; //size
    Coin.prototype.draw = function() {
      
      //draw coin
      animateCoin(this.x, this.y, this.s, this.s);
      
      pjs.ellipseMode(CORNER);
      
      player.progressInc(this); //move the coin while jumping
      
      //check whether it collides with the player through the game
      if (collision[player.curChar].circle(this, player) && !player.hit) {
        
        player.coins ++; //add a coin
        this.remove = true; //remove coin
        
      } else if (this.y > height) { //check whether it gets out of the canvas
        
        this.remove = true; //remove it
      }
      
      //if the player has the magnet, make the coin "follow" the player
      if (this.magnet) {
        
        var coinAng = atan2(player.y - this.y, player.x - this.x); //atan2 "[c]alculates the angle from a specified point to the coordinate origin as measured from the positive x-axis." (quoted from the documentation) 
        
        //use sine and cosine to follow the player depending on the angle
        this.y += pjs.sin(coinAng) * Math.abs(player.y - this.y)/5;
        this.x += pjs.cos(coinAng) * Math.abs(player.x - this.x)/5;
      }
      
    };
    
    allocate(Coin, 4); //bind pool
    coins = []; //array containing the coins
    
    //display number of coins the player has
    var numDisplay = function(data, col, y, img) {
      
      //if there's an image next to the text, offset the text
      var x,
      n = (typeof img === "string") ? 31 : 0; 
      
      return function() {
        
        //the shape get longer the more money you have
        x = (player[data] + "").length * 13 + (typeof img === "string" ? 43 : 10);
        
        //draw bar
        pjs.noStroke();
        pjs.fill(255);
        pjs.rect(0, y, x, 38);
        pjs.fill(g.cols[col]);
        pjs.rect(0, y + 4, x, 30);
        pjs.stroke(255);
        pjs.strokeWeight(4);
        pjs.arc(x, y + 19, 34, 34, -90, 90);
        
        //display text
        CustomFont.textSize(13);
        CustomFont.text(player[data], 15 + n, y + 8, "white");
        
        //draw image next to it if needed
        if (typeof img === "string") { image(Graphics.get(img), 3, y + 8); }
      };
      
    },
    
    //number display functions
    scoreNumDisplay = numDisplay("score", 0, 12),
    coinsTotalNumDisplay = numDisplay("coinsTotal", 3, 12, "coins"),
    coinsNumDisplay = numDisplay("coins", 2, 54, "coins");
    
    /************************************************************************************/
    
    
    /**********************************Dangerous Object**********************************/
    
    danger = {
        x: player.x, //set its x position to player's x coordinate
        y: height, //y position
        s: 30, //size
        speed: Math.round(random(3, 5)), //its speed
        timer: 0, //timer, used to give some time before falling
        draw: function() {
          
          pjs.fill(252, 118, 0);
          
          //give the object some time before falling
          if (this.timer < 150) { 
            
            pjs.textFont(calibriBold, 40);
            pjs.text("!", this.x, this.y + 70); //give warning
            
            this.timer ++; //increase timer
            
          } else {
            
            //draw dangerous object
            pjs.noStroke();
            pjs.ellipse(this.x, this.y, this.s, this.s);
            
            this.y += this.speed;
            
            player.progressInc(this); //move object in the opposite direction of the player
            
            if (collision[player.curChar].circle(this, player) && player.shieldT <= 0) { player.hit = true; } //if the player collides with it without a shield, the player is hit and falls. (i.e. loses)
            
          }
          
        },
        throwObj: function() {
          
          this.x = player.x;  //set its x position to the player's
          this.y = -this.s; //set y position to the top
          this.speed = Math.round(random(3, 5)); //randomize speed
          this.timer = 0; //reset timer
        }
    };
    
    /************************************************************************************/
    
    
    /************************************Power Up OOP************************************/
    
    PowerUp = function(x, y) {
      
      this.x = x; //power-up's x coordinate
      this.y = y; //power-up's y coordinate
      this.finished = false; //is its effect finished?
      this.taken = false; //is it taken?
    };
    PowerUp.prototype.s = 30; //width
    PowerUp.prototype.h = 30; //height
    PowerUp.prototype.draw = function() {
      
      //draw powerup only if it's not taken
      if (!this.taken) {
        
        if (this.img) { pjs.image(this.img, this.x - 1, this.y - 1); }
      }
      
      player.progressInc(this); //move powerup as player goes up
    };
    PowerUp.prototype.action = function() {
      
      //if the powerup collides with the player while playing, then the powerup is taken
      if (collision[player.curChar].circle(this, player) && !player.hit) {
        
        this.taken = true;
      }
      
      //if the player has taken the powerup, let it do its work
      if (this.taken) {
        
        this.active();
        
        this.finished = true; //the powerup has finished its job
      
      } else if (this.y > height) {
        
        this.finished = true; //if the powerup is out of the canvas, the powerups is no longer available
      }
      
    };
    
    //gives player a try
    GiveTry = function(x, y) {
      
      PowerUp.call(this, x, y); //chain Powerup to GiveTry object
    };
    GiveTry.prototype = Object.create(PowerUp.prototype); //inherit from "PowerUp"
    GiveTry.prototype.active = function() {
      
      if (player.tries >= 3 && player.triesTotal < 5) {
        
        player.tries ++; //give the player a try
        player.triesTotal ++; //expand the number of tries
        
      } else {
        
        player.tries ++; //give the player a try
      }
    };
    
    //protects the player for a while
    Shield = function(x, y) { 
      
      PowerUp.call(this, x, y); //chain Powerup to Shield object
    };
    Shield.prototype = Object.create(PowerUp.prototype); //inherit from "PowerUp"
    Shield.prototype.TIMELIMIT = 350; //set time limit
    Shield.prototype.active = function() {
      
      player.shieldT = this.TIMELIMIT; //activate player's shield timer
      player.shieldFlicker = false; //no flickering occurs, in case the shild is taken before
    };
    
    //attracts coins for the player
    Magnet = function(x, y) {
      
      PowerUp.call(this, x, y); //chain Powerup to Magnet object
    };
    Magnet.prototype = Object.create(PowerUp.prototype); //inherit from "PowerUp"
    Magnet.prototype.TIMELIMIT = 350; //set time limit
    Magnet.prototype.active = function() {
      
      player.magnetT = this.TIMELIMIT; //activate player's magnet timer
    };
    
    //bind pool
    allocate(GiveTry, 1);
    allocate(Shield, 1);
    allocate(Magnet, 1);
    
    powerups = []; //array containing the platforms
    
    /************************************************************************************/
    
    
    /************************************Button OOP**************************************/
    
    var Button = function(x, y, w, h, col, symbol, type, onbtnclick) {
      
      this.x = x; //the buton's x position
      this.y = y; //y position
      this.w = w; //width and original width
      this.h = h; //height and original height
      this.s = 1; //scale
      
      this.col = col; //color
      this.type = type || 0; //its type (circle or semi-rectangle)
      
      this.mouseIn = false; //is the mouse in?
      
      this.symbol = symbol; //button's symbol (if there's any)
      
      this.onbtnclick = onbtnclick; //function that's run when button is clicked
    };
    Button.prototype.draw = function(onbtnclick, arg) {
      
      pjs.pushMatrix();
      pjs.translate(this.x, this.y);
      pjs.scale(this.s);
      
      //draw button depending on its type; 0 is circle, 1 is a rectangle with rounded corners (or whatever it's called)
      if (this.type === 0) {
        
        pjs.fill(this.col);
        pjs.stroke(255);
        pjs.strokeWeight(this.w > 80 ? 5 : 3); //change strokeweight depending on size
        pjs.ellipseMode(CENTER); //draw ellipse from center
        pjs.ellipse(0, 0, this.w, this.h);
        
      } else if (this.type === 1) {
        
        pjs.noStroke();
        pjs.rectMode(CENTER);
        pjs.ellipseMode(CENTER);
        pjs.fill(255);
        pjs.rect(0, 0, this.w, this.h + 5);
        pjs.fill(this.col);
        pjs.rect(0, 0, this.w + 5, this.h - 3);
        pjs.stroke(255);
        pjs.strokeWeight(4);
        pjs.arc(-this.w/2, 0, this.h, this.h, 90, 270);
        pjs.arc((this.w + 1)/2, 0, this.h, this.h, -90, 90);
        pjs.rectMode(CORNER);
      }
      
      //if symbol is defined, draw symbol
      if (typeof this.symbol === "function") { pjs.fill(255); pjs.noStroke(); this.symbol(); }
      
      //check mouse collision depending on the button's shape type
      if ((pjs.dist(mouse.x, mouse.y, this.x, this.y) < this.w / 2 && this.type === 0) || (this.type === 1 && (mouse.x > this.x - this.w /2  && mouse.x < this.x + this.w / 2 && mouse.y > this.y - this.h / 2 && mouse.y < this.y + this.h / 2 || dist(this.x - this.w / 2, this.y, mouse.x, mouse.y) < this.h / 2 || dist(this.x + this.w / 2, this.y, mouse.x, mouse.y) < this.h / 2))) { 
        
        this.mouseIn = true;
        
      } else { this.mouseIn = false; }
      
      //run this when the cursor and the button are colliding
      if (this.mouseIn) {
        
        pjs.cursor("pointer"); //make the cursor a pointer
        
        this.s = 1.1; //make buttons bigger
        
        //if a function to be run is defined while the code is running, then call that function. Otherwise the function should be already defined
        if (mouse.clicked) { 
          
          if (typeof onbtnclick === "function") { onbtnclick(arg); }
          else { this.onbtnclick(); }
        }
        
      } else { this.s = 1; } //reset button size
      
      popMatrix();
      
    };
    
    //object that stores buttons
    var buttons = {
      shop: {
        left:  Button.makeNewInst(30, 250, 50, 50, g.cols[1], 
        function(){ pjs.triangle(12, -17, 12, 17, -18, 0); }, 0),
        right: Button.makeNewInst(370, 250, 50, 50, g.cols[1], 
        function(){ pjs.triangle(-12, -17, -12, 17, 18, 0); }, 0),
        bkg: Button.makeNewInst(100, 300, 100, 100, g.cols[2], 
        function() {
          pjs.triangle(17, -21, -2, 25, 36, 25);
          
          pjs.beginShape();
          pjs.vertex(-9, -34);
          pjs.vertex(7, -5);
          pjs.vertex(-5, 25);
          pjs.vertex(-37, 25);
          pjs.endShape();
        }, 0, 
        function() {
          trans.next = "bkgShop";
          trans.active = true;
        }),
        acsr: Button.makeNewInst(300, 300, 100, 100, g.cols[0],
        function () {
          
          //draw hanger
          pjs.stroke(255);
          pjs.strokeWeight(3);
          pjs.noFill();
          
          pjs.arc(0, -21, 14, 14, 73, 292);
          
          pjs.line(0, -14, 0, -8);
          
          pjs.arc(0, -3, 14, 9, 232, 307);
          
          pjs.strokeJoin(ROUND);
          pjs.beginShape();
          pjs.vertex(-4, -7);
          pjs.vertex(-37, 13);
          pjs.vertex(37, 13);
          pjs.vertex(4, -7);
          pjs.endShape();
        }, 0, 
        function() {
          trans.next = "acsrShop";
          player.shopMode = true;
          player.x = 0;
          player.y = 0;
          trans.active = true;
        }), 
        back: Button.makeNewInst(width / 6, 420, 60, 60, g.cols[3], 
        function() {
        
          //draw back arrow
          pjs.rect(-5, -8, 23, 16);
          pjs.triangle(-1, -17, -1, 17, -19, 0);
          
        }, 0,
        function() {
          
          player.shopMode = false;
          trans.next = "shop";
          trans.active = true;
        }),
      },
      buy: {
        bkg: [
          Button.makeNewInst(340, 320, 50, 45,  pjs.color(168, 210, 255), null, 1),
          Button.makeNewInst(740, 320, 50, 45,  pjs.color(168, 210, 255), null, 1),
          Button.makeNewInst(1140, 320, 50, 45,  pjs.color(168, 210, 255), null, 1),
          Button.makeNewInst(1540, 320, 50, 45,  pjs.color(168, 210, 255), null, 1),
          Button.makeNewInst(1940, 320, 55, 45,  pjs.color(168, 210, 255), null, 1)
        ], //background item buttons
        accessories: [
          Button.makeNewInst(340, 320, 50, 45,  pjs.color(168, 210, 255), null, 1),
          Button.makeNewInst(740, 320, 50, 45,  pjs.color(168, 210, 255), null, 1),
          Button.makeNewInst(1140, 320, 50, 45,  pjs.color(168, 210, 255), null, 1),
          Button.makeNewInst(1540, 320, 50, 45,  pjs.color(168, 210, 255), null, 1),
          Button.makeNewInst(1540, 320, 50, 45,  pjs.color(168, 210, 255), null, 1),
          Button.makeNewInst(1540, 320, 50, 45,  pjs.color(168, 210, 255), null, 1),
          Button.makeNewInst(1540, 320, 50, 45,  pjs.color(168, 210, 255), null, 1)
        ] //accessories item buttons
      },
      menu: {
        play: Button.makeNewInst(width / 2, 300, 130, 130, g.cols[0], 
        function() { pjs.triangle(-30, -40, -30, 40, 40, 0); }, 0,
        function() { 
          trans.next = "game"; 
          trans.active = true; 
          trans.func = function() { g.reset(); };
        }),
        
        shop: Button.makeNewInst(width / 5, 380, 90, 90, g.cols[1], 
        function() {
          
          pjs.ellipse(-11.5, 1.4, 40, 19);
          
          pjs.beginShape();
          
          pjs.vertex(-31.5, 10);
          pjs.bezierVertex(-27, 15, -14.7, 16.6, -11.5, 16.5);
          pjs.bezierVertex(-8.3, 16.6, 6, 15, 8.5, 9.5);
          pjs.vertex(8.5, 5.5);
          pjs.bezierVertex(6, 11, -1, 13, -11.5, 12.7);
          pjs.bezierVertex(-17.8, 13, -29, 11, -31.5, 5.4);
          
          pjs.endShape();
          
          pjs.pushMatrix();
          pjs.translate(13, 1);
          pjs.rotate(24);
          
          pjs.fill(g.cols[1]);
          pjs.ellipse(-8, 4.6, 31, 26);
          
          pjs.fill(255);
          
          pjs.ellipse(0, 0.3, 40, 19);
          
          pjs.beginShape();
          
          pjs.vertex(-20, 9);
          pjs.bezierVertex(-17.5, 14.5, -3.2, 16.1, 0, 16);
          pjs.bezierVertex(3.2, 16.1, 17.5, 14.5, 20, 9);
          pjs.vertex(20, 5);
          pjs.bezierVertex(17.5, 10.5, 2.5, 12.5, 0, 12.2);
          pjs.bezierVertex(-2.2, 12.5, -17.5, 10.5, -20, 5);
          
          pjs.endShape();
          
          pjs.popMatrix();
          
        }, 0,
        function() { trans.next = "shop"; trans.active = true; trans.func = function() { g.reset(); }; }),
        
        settings: Button.makeNewInst(4 * width / 5, 380, 90, 90, g.cols[2],
        function() {
          
          pjs.noFill();
          pjs.strokeWeight(12);
          pjs.stroke(255);
          pjs.ellipse(0, 0, 35, 35);
          
          pjs.noStroke();
          
          pjs.rotate(31);
          
          for (var i = 0; i < 8; i ++) {
            pjs.fill(255);
            pjs.rotate(45);
            pjs.quad(-9, -18, 9, -18, 6, -30, -6, -30);
          }
          
        }, 0,
        function() {
          trans.next = "settings";
          trans.active = true;
        }),
        
        back: Button.makeNewInst(width / 6, 420, 60, 60, g.cols[3], 
        function() {
          
          //draw back arrow
          pjs.rect(-5, -8, 23, 16);
          pjs.triangle(-1, -17, -1, 17, -19, 0);
          
        }, 0,
        function() { trans.next = "menu"; trans.active = true; }),
        
        retry: Button.makeNewInst(width / 4, 360, 120, 120, g.cols[2],
        function() {
          
          //draw retry symbol
          pjs.stroke(255);
          pjs.noFill();
          pjs.strokeWeight(20);
          pjs.strokeCap(SQUARE);
          
          pjs.arc(0, 0, 60, 60, 111, 392);
          
          pjs.noStroke();
          pjs.fill(255);
          
          pjs.triangle(12, 1, 16, 35, 46, 20);
          
        }, 0,
        function() {
          trans.next = "game";
          trans.active = true;
          trans.func = function() { g.reset(); };
        }),
        home: Button.makeNewInst(width * 3 / 4, 360, 120, 120, g.cols[0],
        function() {
          
          //draw house
          pjs.fill(255);
          pjs.noStroke();
          
          pjs.rect(-41, -7, 20, 41);
          pjs.rect(-38, -7, 39, 15);
          pjs.rect(-3, -7, 44, 41);
          
          pjs.triangle(-41, -6, 0, -38, 41, -6);
          
        }, 0,
        function() {
          trans.next = "menu";
          trans.active = true;
        })
      }
    },
    
    /************************************************************************************/
    
    
    /*********************************Switch Button OOP**********************************/
    
    SwitchButton = function(x, y, w, h, func, on) {
      
      this.x = x; //x position
      this.y = y; //y position
      this.func = func; //what should the switch enable/disable/do?
      this.on = (on !== undefined ? on : false); //default 
      this.ballX = this.on ? this.w : 1;
      
    };
    //width and height are the same for all switch buttons
    SwitchButton.prototype.w = 42;
    SwitchButton.prototype.h = 32;
    
    SwitchButton.prototype.draw = function() {
      
      //draw white stroke around the switch
      pjs.noStroke();
      pjs.fill(255);
      pjs.rect(this.x, this.y - 2, this.w, this.h + 4);
      
      //draw switch
      //change the switch's color smoothly depending on the ball position
      pjs.fill(pjs.lerpColor(pjs.color(227, 227, 227), pjs.color(127, 204, 255), this.ballX/this.w));
      pjs.rect(this.x, this.y + 2, this.w + 5, this.h - 4);
      pjs.stroke(255);
      pjs.strokeWeight(4);
      pjs.arc(this.x, this.y + this.h / 2, this.h, this.h, 90, 270);
      pjs.arc(this.x + this.w + 1, this.y + this.h / 2, this.h, this.h, -90, 90);
      
      //draw ball
      //change the switch's color smoothly depending on the ball position
      pjs.noStroke();
      pjs.fill(pjs.lerpColor(pjs.color(227-30), pjs.color(0, 153, 255), this.ballX/this.w));
      pjs.ellipse(this.x +  this.ballX, this.y + this.h / 2, this.h - 10, this.h - 10);
      
      //detect collision
      if (mouse.x > this.x && mouse.x < this.x + this.w && mouse.y > this.y && mouse.y < this.y + this.h || dist(this.x, this.y + this.h / 2, mouse.x, mouse.y) < this.h/2 || dist(this.x + this.w, this.y + this.h / 2, mouse.x, mouse.y) < this.h/2) {
        
        if (mouse.clicked) { this.anim = true; } //set "anim" to true when the switch is clicked
      }
      
      if (this.anim) {
        
        //run this when the switch is "off", it seems I have flipped the code. Oh, well.
        if (!this.on) {
          
          this.ballX += (this.w - this.ballX) * 0.2; //move ball smoothly to the other side
          
          if (this.w - this.ballX < 0.6) { this.ballX = this.w; } //if the distance between the ball position and the target is so close, just set the ball position to the target
          
          //once the animation is complete, set "on" to false and end animation
          if (this.ballX === this.w) { this.anim = false; this.on = true; }
          
        } else {
          
          this.ballX += (1 - this.ballX) * 0.2; //move ball smoothly to the other side
          
          if (this.ballX - 1 < 0.6) { this.ballX = 1; } //if the distance between the ball position and the target is so close, just set the ball position to the target
          
          //once the animation is complete, set "on" to false and end animation
          if (this.ballX === 1) { this.anim = false; this.on = false; }
        }
      } else {
        
        this.ballX = this.on ? this.w : 1;
        
      }
      
      this.func(this.on); //run function that disables/enables/does something
      
    };
    
    switchButtons = [
      SwitchButton.makeNewInst(40, 80, 50, 50, function(n) { g.keys = n; }, true),
      SwitchButton.makeNewInst(40, 150, 50, 50, function(n) { g.tutorial.on = n; }, true)
    ];
    
    /************************************************************************************/
    
    
    /***************************************SHOP*****************************************/
    
    var ShopItem = function(preview, name, price, itemNo, fil) {
      
      this.preview = preview; //preview image
      this.name = name; //the real image
      this.price = price; 
      this.bought = false;
      this.fil = fil || pjs.color(255); //fill color of the item box
      this.x = 75 + (itemNo - 1) * 400; //specify x position based on the item's number
      this.selected = (itemNo === 1); //select the first item
    };
    ShopItem.prototype.draw = function() {
      
      //draw item box
      pjs.strokeWeight(4);
      pjs.stroke(255);
      pjs.fill(this.fil);
      
      pjs.rect(this.x, 60, 250, 300, 20);
      
      //draw preview image (if image is null, draw a graphic)
      if (this.preview !== null) {
        
        pjs.image(this.preview, this.x + 50, 70, 150, 150);
        
      } else {
        
        if (g.theme === "forest") { pjs.fill(114, 196, 115); }
        else if (g.theme === "sea") { pjs.fill(169, 235, 242); }
        else if (g.theme === "candyland") { pjs.fill(245, 166, 244); }
        else if (g.theme === "space") { pjs.fill(29, 31, 59); }
        else { pjs.fill(246); }
        
        pjs.rect(this.x + 50, 70, 150, 150);
        
        pjs.pushMatrix();
        
        pjs.translate(this.x + 95, 120);
        pjs.scale(2);
        pjs.ellipseMode(CORNER); //change ellipseMode for display
        
        player.char[player.curChar](g.cols[player.col]); //draw character
        
        pjs.ellipseMode(CENTER); //reset ellipseMode
        
        if (this.name > 0) {
          
          pjs.translate(player.s / 2, player.s / 2);
          player.accessories[player.availableAcsr[this.name]]();
        }
        
        pjs.popMatrix();
      }
      
    };
    ShopItem.prototype.buy = function(items) {
      
      //if the coins are not enough to buy an item, do nothing
      if (player.coinsTotal < this.price & !this.bought) { return; }
      
      //deselect all items
      incLoop(0, items.length, 1, 
      function(j) { items[j].selected = false; });
      
      //if the item is alredy bought select the item and do nothing
      if (this.bought) {
        
        this.selected = true;
        return;
      }
      
      //select and buy item
      player.coinsTotal -= this.price;
      this.bought = true;
      this.selected = true;
    
    }; 
    
    var drawShop = function(items, type) {
      
      //variables used later
      var i, 
      dir = 0, anim = [],
      moveItem = false, firstItem = false, lastItem = false,
      
      //buy item
      buyItem = function(items) { items[i].buy(items); };
      
      return function() {
        
        //loop through shop items
        for (i = 0; i < items.length; i ++) {
          
          //draw only the visible item card
          if (items[i].x + 300 > 0 && items[i].x < 400) {
            
            items[i].draw();
            
            //if an item is selected, change its button color
            if (items[i].selected) {
              
              buttons.buy[type][i].col = pjs.color(86, 227, 100);
              
              //change the game theme
              if (type === "bkg") { g.theme = items[i].name; }
              if (type === "accessories") { player.curAcsr = items[i].name; }
              
            } else {
              
              buttons.buy[type][i].col = pjs.color(168, 210, 255); //if the button is deselected, change its color to normal
            }
            
            //set `firstItem` and `lastItem` to true or false depending on the current visible item index
            if (i === 0) { firstItem = true; } else { firstItem = false; }
            if (i === items.length - 1) { lastItem = true; } else { lastItem = false; }
          }
          
          //move item if the player has mouse.clicked the button and the card is in its place
          if (moveItem && (!anim[i] || Math.abs(anim[i] - items[i].x) <= 1)) {
            
            anim[i] = items[i].x + dir; //set the target for the item's next x position
          }
          
          //run animation if the x target is set
          if (anim[i]) {
          
            items[i].x = (Math.abs(anim[i] - items[i].x) > 0.1) ? Math.round(lerp(items[i].x, anim[i], 0.3)) : anim[i]; //move the item until it reaches its new position
          }
          
          //If an item can't be bought, set its button's color red
          if (player.coinsTotal < items[i].price && !items[i].bought) {
            
            buttons.buy[type][i].col = pjs.color(255, 102, 102);
          }
          
          buttons.buy[type][i].draw(buyItem, items); //draw item buttons
          buttons.buy[type][i].x = items[i].x + 180; //set item buttons x position
          
          //if the item is not bought yet, display its price
          if (!items[i].bought && items[i].price !== 0) {
            
            pjs.pushMatrix();
            pjs.translate(items[i].x + 150, 307);
            pjs.scale(buttons.buy[type][i].s);
            
            pjs.image(items[i].coinImg, -10, 3);
            
            CustomFont.textSize(13);
            CustomFont.text(items[i].price, 28, 0, "white");
            pjs.popMatrix();
          }
          
        }
        
        moveItem = false; //prevents the item box's animation from going on forever
        
        //draw buttons to browse through the shop, set the limits at the first and last item
        if (!firstItem) {
          buttons.shop.left.draw(function() { moveItem = true; dir = 400;  });
        }
        if (!lastItem) {
          buttons.shop.right.draw(function() { moveItem = true; dir = -400; });
        }
        
      };
      
    },
    bkgShop, accessoryShop;
    
    /************************************************************************************/
    
    
    /**************************************LOGO******************************************/
    
    /*The code is messy and this could've been better. I copied this whole thing from another program and was too lazy to change anything*/
    
    //load fonts for logo
    var boldItalic = pjs.createFont("Times New Roman Bold Italic"),
    italic = pjs.createFont("Times New Roman Italic"),
    font = pjs.createFont("Times New Roman");
    
    //glowing text function
    var glowText = function (txt, x, y, size, col, isItalic, isBold, txtBoxW, txtBoxH) {
    
      var choosenFont; 
      
      //choose the appropriate font depending on "isItalic" and "isBold"
      if (isItalic && isBold) { choosenFont = boldItalic; } else if (isItalic) { choosenFont = italic; } else { choosenFont = font; }
    
      //set text font
      pjs.textFont(choosenFont, size);
      pjs.fill(255);
    
      //checks if text's box width is undefined, if it is, then there's no width and height specified for the text
      if (txtBoxW === undefined) {
        
        //text
        pjs.text(txt, x, y);
        
        //draw glow by using for loop, this basically draws one translucent text in the left, right, above and bottom.
        pjs.fill(col, 40);
        
        incLoop(0, 4, 1, function(i) {
          
          pjs.text(txt, x + cos(i * 90) * 2, y + sin(i * 90) * 2);
        });
        
      } else {
        
        //in case txtBoxH is not defined, set its default value to textBoxW
        txtBoxH = txtBoxH || txtBoxW;
        
        //write text, this time text's width and height are specified
        text(txt, x, y, txtBoxW, txtBoxH);
        
        //draw glow by using for loop, this basically draws one translucent text in the left, right, above and bottom.
        pjs.fill(col, 40);
        
        incLoop(0, 4, 1, function(i) {
          
          pjs.text(txt, x + cos(i * 90) * 2.5, y + sin(i * 90) * 2.5, txtBoxW, txtBoxH);
        });
      }
    
    },
    
    //draw logo
    logoText = function(x, y, px, py) {
        
      //px and py are the coordinates of "programming" text, if they're not defined, their default is "andlelight"'s  x coordinate and a bit lower than the y coordinate
      px = px || x;
      py = py || y + 60;
        
      //The big C
      glowText("C", x-112, y-3, 143, pjs.color(255, 238, 217), true, true);
      
      //"andlelight" part
      glowText("an", x - 80, y, 57, pjs.color(0, 217, 255), true);
      glowText("dl", x - 29, y, 57, pjs.color(252, 0, 143), true);
      glowText("eli", x + 20, y, 57, pjs.color(255, 230, 0), true);
      glowText("ght", x + 86, y, 57, pjs.color(68, 255, 0), true);
      
      //"programming" part
      glowText("programming", px, py, 40, pjs.color(255, 183, 76), true);
    
    },
    
    //draw and animate flame
    flame = {
      x: 200,
      y:103,
      size: 17,
      speed: 2,
      n: 0.4,
      f: floor(random(1,4)),
      light: null,
      draw: function(animX, animY){
        
        //set default values for animX and animY when they're not defined
        animX = animX || 0;
        animY = animY || 0;
        
        pjs.noStroke();
        pjs.pushMatrix();
        pjs.translate(this.x, this.y);
        pjs.scale(this.size/20);
        
        //the orange part of the flame
        pjs.fill(255, 169, 41, 150);
        
        pjs.beginShape();
        
        pjs.vertex(0 + animX, 33 + animY);
        pjs.bezierVertex(-10 + animX, 35 + animY, -26 + animX, 21 + animY, sin(pjs.millis() / this.speed) * this.n * this.f + animX, animY + sin(pjs.millis() / 10)*2);
        pjs.bezierVertex(26 + animX, 21 + animY, 10 + animX, 35 + animY, animX, 33 + animY + sin(pjs.millis() / 10));
        
        pjs.endShape();
        
        //draw the white-ish part of the flame
        pjs.fill(255, 251, 232, 150);
        
        pjs.beginShape();
        
        pjs.vertex(animX, 33 + animY);
        pjs.bezierVertex(4 + animX, 35 + animY, -17 + animX, 27 + animY, sin(pjs.millis() / this.speed) * this.n * this.f + animX, 11 + animY + sin(pjs.millis() / 10)*3);
        pjs.bezierVertex(17 + animX, 27 + animY, -4 + animX, 35 + animY, animX, 33 + animY);
        
        pjs.endShape();
        
        pjs.popMatrix();
        
        //animate flame
        //ceil() rounds to the upper number, it basically does the opposite of floor()
        this.n = Math.ceil(this.n * 1000 + 0.0001 * 1000) / 1000;
        
        if (this.n > 1) { this.n = 0.1; }
      }
    },
    
    logoTimer = 0, //literally just a timer
    
    //draw the whole logo
    drawLogo = function(x, y, flip) {
    
      pjs.background(5, 5, 5);
      
      pjs.image(flame.light, sin(pjs.millis() / flame.speed) * flame.n * flame.f + 40 , sin(pjs.millis() / 10) * 4 - 40);
      
      pjs.pushMatrix();
      pjs.translate(x, y); 
        
      //if flip is true, flip the image
      if (flip) { pjs.scale(-1, 1); }

      //candle thread
      pjs.noFill();
      pjs.strokeWeight(2);
      pjs.stroke(43, 24, 18);
      pjs.arc(0, -58, 3, 11, -80, 70);
      
      /*Candle Holder (Back)*/
      //the holder
      pjs.noStroke();
      pjs.fill(41, 41, 41);
      pjs.ellipse(0, 30, 62, 8);
      
      /*The candle*/
      //candle wax
      pjs.fill(255, 226, 168);
      
      pjs.beginShape();
      
      pjs.vertex(-7, 38);
      pjs.bezierVertex(-2, -12, -20, -59, 3, -53);
      pjs.bezierVertex(10, -62, 17, -54, 12, -23);
      pjs.bezierVertex(10, -20, 10, 14, 12, 35);
      
      pjs.endShape(); 
      
      //shadow
      pjs.fill(46, 19, 7, 11);
      
      incLoop(0, 6, 1, function(i) {
        
        beginShape();
        
        vertex(2 + i * 2, 30);
        bezierVertex(1 + i * 2, 0, -16 + i * 2, -65, 3, -53);
        bezierVertex(10, -62, 17, -54, 12, -23);
        bezierVertex(10, -20, 10, 14, 13, 34);
        
        endShape();
      });
      
      /*Candle Holder (front)*/
      pjs.rectMode(CENTER); //control rect from the center
      
      pjs.fill(5);
      pjs.beginShape();
      
      pjs.vertex(-31, 30);
      pjs.bezierVertex(-28, 33, 11, 36, 31, 30);
      pjs.bezierVertex(13, 57, -33, 42, -31, 30);
      
      pjs.endShape();
      
      pjs.rect(0, 51, 16, 17);
      pjs.arc(0, 66, 46, 15, 180, 360);
      
      //candle holder's handle
      pjs.noFill();
      pjs.stroke(5);
      pjs.strokeWeight(5);
      pjs.bezier(25, 29, 13, 4, 96, 30, 8, 57);
      
      pjs.noStroke();
      pjs.fill(5);
      pjs.ellipse(28, 33, 11, 11);
      
      pjs.popMatrix();
      
      pjs.rectMode(CORNER); //restore default rectMode setting
      
      flame.draw(); //draw the flame
      
      logoText(200, 383); //draw logo text
      
      logoTimer ++; //increase timer
      
    };
    
    
    /************************************************************************************/
    
    //set image loading queue
    Graphics.setLoadQueue(["seaBack", "seaGround", "seaMiddle", "seaLights", "bushes", "forestBack", "ground", "trees", "planet1", "planet2", "spaceLights", "glowingStar", "default", "candyBkg", "lollipopExpress", "forest", "space", "sea", "candyland", "title", "thumbnailGraphic", "thumbnail", "platform1", "platform2", "platform3", "platform4", "coin1", "coin2", "coin3", "coin4", "coin5", "coin6", "coin7", "coin8", "coin9", "coin10", "coin11", "coin12", "coin13", "coin14", "coin15", "coin16", "coins", "magnet", "giveTry", "shield", "flameLight"],
    
    //run this after the loading is complete
    function() {
      
      //assign images to variables
      g.bkgs["default"] = Graphics.get("default");
      g.bkgs.sea = Graphics.get("sea");
      g.bkgs.space = Graphics.get("space");
      g.bkgs.forest = Graphics.get("forest");
      g.bkgs.candyland = Graphics.get("candyland");
      
      g.title = Graphics.get("title");
      
      flame.light = Graphics.get("flameLight");
      
      //background shop items
      bkgShop = drawShop([
        ShopItem.makeNewInst(g.bkgs["default"][0], "default", 0, 1, pjs.color(224, 222, 201)),
        ShopItem.makeNewInst(g.bkgs.sea[0], "sea", 100, 2, pjs.color(184, 230, 255)),
        ShopItem.makeNewInst(g.bkgs.space[0], "space", 300, 3, pjs.color(87, 88, 153)),
        ShopItem.makeNewInst(g.bkgs.forest[0], "forest", 500, 4, pjs.color(130, 217, 130)),
        ShopItem.makeNewInst(g.bkgs.candyland[0], "candyland", 1000, 5, pjs.color(255, 181, 255)),
      ], "bkg");
      
      accessoryShop = drawShop([
        ShopItem.makeNewInst(null, 0, 0, 1, pjs.color(209, 206, 182)),
        ShopItem.makeNewInst(null, 1, 20, 2, pjs.color(250, 165, 241)),
        ShopItem.makeNewInst(null, 2, 20, 3, pjs.color(250, 224, 165)),
        ShopItem.makeNewInst(null, 3, 40, 4, pjs.color(133, 133, 133)),
        ShopItem.makeNewInst(null, 4, 40, 5, pjs.color(240, 125, 125)),
        ShopItem.makeNewInst(null, 5, 50, 6, pjs.color(87, 146, 235)),
        ShopItem.makeNewInst(null, 6, 50, 7, pjs.color(235, 89, 89))
      ], "accessories");
      
      //set images and speed for coin animation
      animateCoin = animate([
        Graphics.get("coin1"),
        Graphics.get("coin2"),
        Graphics.get("coin3"),
        Graphics.get("coin4"),
        Graphics.get("coin5"),
        Graphics.get("coin6"),
        Graphics.get("coin7"),
        Graphics.get("coin8"),
        Graphics.get("coin9"),
        Graphics.get("coin10"),
        Graphics.get("coin11"),
        Graphics.get("coin12"),
        Graphics.get("coin13"),
        Graphics.get("coin14"),
        Graphics.get("coin15"),
        Graphics.get("coin16"),
      ], 3);
      
      //set platform images
      Platform.prototype.imgs = [
        Graphics.get("platform1"),
        Graphics.get("platform2"),
        Graphics.get("platform3"), 
        Graphics.get("platform4")
      ];
      
      Platform.prototype.decoration = {
        "default": null,
        sea: [],
        space: [],
        forest: [
          Graphics.get("forestPlatform1"),
          Graphics.get("forestPlatform2"),
          Graphics.get("forestPlatform3")
        ],
        candyland: []
      };
      
      Magnet.prototype.img = Graphics.get("magnet"); //set magnet's image
      GiveTry.prototype.img = Graphics.get("giveTry"); //set giveTry's image
      Shield.prototype.img = Graphics.get("shield"); //set shield's image
      
      //set coins image used in shop
      ShopItem.prototype.coinImg = Graphics.get("coins");
      
      page = scenes.loadCustomFont;
    },
    //list all images (and maybe functions) that I don't want to use anymore
    ["seaBack", "seaGround", "seaMiddle", "seaLights", "bushes", "forestBack", "ground", "trees", "planet1", "spaceLights", "glowingStar", "candyBkg", "lollipopExpress"]);
    
    //game scenes
    scenes = {
      loadGraphics: function() {
        
        //load graphics
        Graphics.loadNext(); 
        
        //loading screen
        pjs.background(0, 0, 0);
        pjs.fill(255);
        pjs.textFont(calibri, 30);
        pjs.textAlign(CENTER, CENTER);
        pjs.text("Loading Graphics...", width / 2, height / 2);
        
        
      },
      loadCustomFont: function() {
        
        //load custom font
        CustomFont.load(); 
        
        //loading screen
        pjs.background(0, 0, 0);
        pjs.textFont(calibri, 30);
        pjs.fill(255);
        pjs.text("Loading Font...", width / 2, height / 2);
        
      },
      logo: function() {
        
        //draw the logo
        drawLogo(200, 190);
        
        if (logoTimer > 300 || mouse.clicked) {
          trans.active = true;
          trans.next = "menu";
        }
        
      },
      menu: function() {
        
        //draw selected background, and add transparent screen over it
        pjs.image(g.bkgs[g.theme][1], 0, 0);
        pjs.fill(170, 30);
        pjs.rect(0, 0, width, height);
        
        //draw title
        pjs.image(g.title, 0, 0);
        
        //draw the buttons
        buttons.menu.play.draw();
        buttons.menu.shop.draw();
        buttons.menu.settings.draw();
        
        //get the thumbnail image
        if (pjs.key !== undefined && pjs.key.toString() === "r") {
          
          pjs.image(Graphics.get("thumbnail"), 0, 0, 400, 500);
        }
      },
      settings: function() {
        
        //draw background
        pjs.image(g.bkgs[g.theme][1], 0, 0);
        pjs.fill(200, 160);
        pjs.rect(0, 0, width, height);
        
        //draw switches
        incLoop(0, switchButtons.length, 1, function(i) {
          switchButtons[i].draw();
        });
        
        //text after the switches
        CustomFont.textSize(14);
        CustomFont.text("control: " + (g.keys ? "keys" : "mouse"), 150, 80);
        CustomFont.text("tutorial: " + (g.tutorial.on ? "on" : "off"), 150, 150);
        
        //option to change shape of player
        player.changeShape();
        
        buttons.menu.back.draw(); //back button
      },
      shop: function() {
        
        pjs.image(g.bkgs[g.theme][1], 0, 0);
        pjs.noStroke();
        pjs.fill(200, 130);
        pjs.rect(0, 0, width, height);
        
        buttons.shop.bkg.draw();
        buttons.shop.acsr.draw();
        buttons.menu.back.draw();
        
        coinsTotalNumDisplay();
        
      },
      bkgShop: function() {
        
        pjs.noStroke();
        pjs.image(g.bkgs[g.theme][1], 0, 0);
        pjs.fill(200, 130);
        pjs.rect(0, 0, width, height);
        
        bkgShop();
        buttons.shop.back.draw();
        coinsTotalNumDisplay();
      },
      acsrShop: function() {
        
        pjs.noStroke();
        pjs.image(g.bkgs[g.theme][1], 0, 0);
        pjs.fill(200, 130);
        pjs.rect(0, 0, width, height);
        
        accessoryShop();
        buttons.shop.back.draw();
        coinsTotalNumDisplay();
      },
      game: function() { 
        
        pjs.image(g.bkgs[g.theme][1], 0, 0); //draw background
        
        //lower the background's contrast
        pjs.noStroke();
        pjs.fill(255, 30);
        pjs.rect(0, 0, width, height);
        
        scoreNumDisplay(); //display score data
        coinsNumDisplay(); //display coin data
        
        //draw tries
        for (var i = 0; i < player.triesTotal; i ++) {
          
          pjs.pushMatrix();
          
          translate(23 + i * 37, 120);
          pjs.strokeWeight(14);
          pjs.stroke(255);
          pjs.strokeCap(PROJECT);
          
          pjs.beginShape(LINES);
          
          pjs.vertex(-6, -6);
          pjs.vertex(6, 6);
          pjs.vertex(6, -6);
          pjs.vertex(-6, 6);
          
          pjs.endShape();
          
          pjs.strokeWeight(9);
          pjs.stroke(i < (player.triesTotal - player.tries) ? pjs.color(216, 39, 39) : pjs.color(100)); //change color depending on the number of tries
          
          pjs.beginShape(LINES);
          
          pjs.vertex(-6, -6);
          pjs.vertex(6, 6);
          pjs.vertex(6, -6);
          pjs.vertex(-6, 6);
          
          pjs.endShape();
          
          pjs.popMatrix();
        }
        pjs.strokeCap(ROUND);
        
        g.update(); //update game
        
      },
      lose: function() {
        
        //draw selected background, and add transparent screen over it
        pjs.image(g.bkgs[g.theme][1], 0, 0);
        pjs.fill(170, 50);
        pjs.rect(0, 0, width, height);
        
        CustomFont.textSize(20);
        CustomFont.text("Game Over!", 90, 50, "black");
        
        CustomFont.textSize(14);
        CustomFont.text("Score: " + player.score + "\nHigh Score: " + player.highscore + "\nCoins Total: " + player.coinsTotal, 30, 120, "black");
        
        buttons.menu.retry.draw();
        buttons.menu.home.draw();
        
        
      }
    };
    
    page = scenes.loadGraphics; //set current page to loading graphics
    
    //check if the program has started or not
    var startProgram = false;
    
    //add functions 
    funcs.push(function() { pjs.textAlign(CENTER, CENTER); }); //align text to center
    funcs.push(function() { mouse.x = pjs.mouseX; mouse.y = pjs.mouseY; }); //set mouse coordinates
    funcs.push(function() { 
      
      pjs.cursor("default");
      
      //start program when user clicks
      if (startProgram) { 
        
        try { page(); } catch(e) { println(e); pjs.noLoop(); } //stop program if error occurs
      } else {
        
        pjs.background(246);
        
        pjs.noStroke();
        pjs.fill(g.cols[0], 100);
        pjs.pushMatrix();
        pjs.translate(122, 346);
        pjs.scale(6.9);
        pjs.rotate(11);
        pjs.beginShape();
        
        pjs.vertex(7.5, -13);
        pjs.vertex(-7.5, -13);
        pjs.vertex(-15, 0);
        pjs.vertex(-7.5, 13);
        pjs.vertex(7.5, 13);
        pjs.vertex(15, 0);
        
        pjs.endShape(CLOSE);
        
        pjs.popMatrix();
        
        //square
        pjs.translate(71, 85);
        pjs.rotate(26);
        
        pjs.fill(g.cols[3], 100);
        pjs.rect(0, 0, 178, 178);
        
        pjs.resetMatrix();
        
        //tirangle
        pjs.fill(g.cols[2], 100);
        pjs.triangle(178, 310, 214, 72, 415, 196);
        
        //circle
        pjs.fill(g.cols[1], 100);
        pjs.ellipse(292, 335, 185, 185);
        
        pjs.fill(255, 100);
        pjs.rect(0, 0, width, height);
        
        pjs.fill(0);
        
        pjs.textFont(calibri);
        pjs.textSize(29);
        pjs.text("Click to Start The Game", width / 2, height / 2 );
        pjs.textSize(14);
        pjs.text("This screen's sole purpose is to prevent lag whenever I'm editing.\nIt's only here for convinience and it pretty much does nothing.", width / 2, height / 2 + 50);
        
        if (mouse.clicked) { startProgram = true; }
      }
      
    }); //run current scene
    funcs.push(function() {
      
      if (trans.active) { 
		
		//draw the square that covers the canvas
		pjs.noStroke();
		pjs.rectMode(CORNER);
		
		pjs.fill(0, 255 - trans.fade);
		pjs.rect(0, 0, width, height);
		
		if (!trans.out) { //if the transition is in, fade in
          
          trans.fade -= 8; //fade in
            
          if (trans.fade < 1) {
            
            page = scenes[trans.next]; //go to the next page
            
            trans.fade = 1; //stop fading
            if (typeof trans.func === "function") { trans.func(); }
            trans.out = true; //transition is out now
          }
          
		} else {
          
          trans.fade += 8; //fade out
          
          //reset data
          if (trans.fade >= 255) {
            
            trans.fade = 255; //stop transition
            trans.active = trans.out = false; //transition is over
            trans.func = null; //reset function
          }
          
		}
		
      } 
      
    }); //transition
    funcs.push(function() { 
        
        if (mouse.clicked) { mouse.clicked = false; }
        if (mouse.rightClicked) { mouse.rightClicked = false; } 
    }); //set mouse.clicked and mouse.rightClicked to false at the end
    
    //execute all functions, catch errors for each one
    pjs.draw = function() { funcs.forEach(function(ele) { try { ele(); } catch(e) { pjs.noLoop(); pjs.println(e); } }); };
    
    pjs.mouseReleased = function() { 
      
      //check left click
      if (pjs.mouseButton === LEFT) {
        
        mouse.clicked = true; 
        
      } else if (pjs.mouseButton === RIGHT) { //check right click 
        
        mouse.rightClicked = true;
      }
      
      //unpause fame if the game is paused
      if (g.paused) { pjs.loop(); g.paused = false; }
      
    }; //check mouse click
    
    pjs.keyPressed = function() { 
      
      //if the key is a special key, use "keyCode"
      if (pjs.key.code === 65535) {
        
        keys[pjs.keyCode] = true;
        
      } else if (pjs.key.code === 32 || pjs.key.code === 6) { //if the key is hard to be represented as a property of an object, use "key.code"
        
        keys[pjs.key.code] = true;
      
      } else { //if it's a normal character, use "key"
        
        keys[pjs.key.toString()] = true; 
      }
      
    }; //check which key(s) is/are pressed
    
    pjs.keyReleased = function() { 
      
      //check if the key "p" is pressed
      if (keys.p) {
        
        if (g.paused) { pjs.loop(); } //continue draw loop if the game is paused
        g.paused = !g.paused; //pause/unpause game
      }
      
      //if the key is a special key, use "keyCode"
      if (pjs.key.code === 65535) {
        
        keys[pjs.keyCode] = false;
        
      } else if (pjs.key.code === 32 || pjs.key.code === 6) { //if the key is hard to be represented as a property of an object, use "key.code"
        
        keys[pjs.key.code] = false;
      
      } else { //if it's a normal character, use "key"
        
        keys[pjs.key.toString()] = false; 
      }
      
    }; //check which key(s) is/are released 
    
    //if mouse is out, pause the game
    pjs.mouseOut = function() { if (!pjs.mouseIsPressed) { g.paused = true; } };
  };
  
  //execute program and println error if there's one
  try{ this.program.main(this); } catch(e) { println(e); }

};

setup(); //invoke "setup"




//I'm losing motivation help


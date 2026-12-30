/**
 * Logo Design: Astro@astro.ka
 * Code Refactor + Animation: CanonRouge24@CanonRouge24
 * Produced as part of The Clash of Code (CoC) 2024 team competition
 * 
 * -----------------------------------------------------------------
 * 
 * CODE WRITTEN OUTSIDE OF THE CONTEXT OF THIS CONTEST WAS USED:
 * (I highly recommend you check out both; they're really cool :) )
 * 
 * @Credit: Tachyon@noyhcaT "Wayyyy Better Masking", 2022
 *  Link: https://www.khanacademy.org/computer-programming/i/5313434120404992
 *  Description:
 *    The intro makes use of masking to animate a transition between
 *    the logo and the main program. Implementing a mask in the
 *    standard `get()` + `mask()` is an order of magnitude slower
 *    than is possible with the Canvas's native compositions, I've
 *    opted to use them in order to avoid "feel-bad" lag on lower
 * end systems (school Chromebooks).
 * 
 * @Credit: CanonRouge24@CanonRouge24's "Orange Leaf Homepage"
 *  Link: https://www.khanacademy.org/computer-programming/orange-leaf-homepage/6034284362022912
 *  Description:
 *    I yoinked some wavey, animated text code I wrote a long time
 *    ago to slap in the intro.
 * 
 * ----------------------------------------------------------------
 * 
 * What was learned from creating this (yes, even "advanced" coders
 * learn things too):
 *    Did you know that `pushStyle()` and `popStyle()` exist, and
 *    that it only applies to text and color settings, but not
 *    `imageMode()`? (Don't take my word on anything other than
 *    `imageMode()` though, I haven't tested them. The point is
 *    that `[push/pop]Style()` do a lot less than you might expect.
 * 
 *    To that end, I imposed a fake imageMode that also captures
 *    the previous mode so that it could be restored properly. This
 *    is only possible with access to the Processing instance (once
 *    again with the canvas externals usage, or something of that
 *    ilk). The current image mode is stored in a global variable
 *    `this.currentImageMode` (only accessible through `this` value
 *    manipulation)
 **/
var TeamAviatorLogo = (function createTeamAviatorLogo ()
{
  var canvas = (function() {
    var instances = this.Processing.instances[0];
    
    (function CaptureImageMode ()
    {
      var $imageMode = instances.imageMode,
      
          instantiated = 0 || instantiated,
          
          allowedImageModes = [0, 1, 3];

      // CORNER: 0, CORNERS: 1, CENTER: 3
      // If we take it to be a 2-bit binary number, the truth table corresponds with that of the conditional ("imply")
      // Translating into logic gates is !(A) || B, where A is the 2's place and B is the 1's place.
      if (!(instantiated))
      {
        instances.imageMode = (function (MODE)
        {
          if (allowedImageModes.includes(MODE))
          {
            $imageMode(MODE);
            this.currentImageMode = MODE;
          }
        }).bind(this);
        
        ++instantiated;
      }
      
    })();
    
    return this.Processing.instances[0].externals.canvas;
  })(),
  
      ctx = canvas.getContext('2d'),
  
      layer = (function() {
    //Methods from: https://stackoverflow.com/a/7141590
    var otx = createGraphics(canvas.width, canvas.height, P2D).externals.context; //old ctx
    var ntx = createGraphics(canvas.width, canvas.height, P2D).externals.context; //new ctx
    
    var fillrule = 'nonzero',
        pf = fillrule; // past fillrule?
    
    function colorToCss(r, g, b, a) {
      if (typeof r !== 'number') { return r; }
      var c = color.apply(this, arguments);
      r = red(c);
      g = ', ' + green(c);
      b = ', ' + blue(c);
      a = ', ' + (alpha(c) / 255);
      return (a.length ? 'rgba(' : 'rgb(') + r + g + b + a + ')';
    }
    
    return {
      /* Creating layers and sub-layers (nested) */
      push: function(r) { pf = fillrule; ctx.save(); },
      pop: function(r) { fillrule = pf; ctx.restore(); },
      reset: function() {
        ctx.globalAlpha = 1.0;
        ctx.globalCompositeOperation = "source-over";
        ctx.filter = 'none';
      },
      
      /* Clipping Certain Layers */
      begin: function() {
        /* get the ctx and copy the canvas onto the other canvas */
        otx.clearRect(0, 0, otx.canvas.width, otx.canvas.height);
        otx.drawImage(canvas, 0, 0);
        
        /* clear canvases */
        ntx.clearRect(0, 0, ntx.canvas.width, ntx.canvas.height);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      },
      
      close: function(INVISIBLE) {
        /* redraw canvas(es) */
        if (!INVISIBLE) { ntx.drawImage(canvas, 0, 0); }
        ctx.drawImage(otx.canvas, 0, 0);
        if (!INVISIBLE) { ctx.drawImage(ntx.canvas, 0, 0); }
      },
      
      clip: function() { ctx.globalCompositeOperation = "source-atop"; },
      
      /* Beta stuff */
      cut: function() { ctx.globalCompositeOperation = "destination-out"; },
      
      fill: function() {
        ctx.fillStyle = colorToCss.apply(this, arguments);
        ctx.fill(fillrule);
      },
      stroke: function() {
        ctx.strokeStyle = colorToCss.apply(this, arguments);
        ctx.stroke();
      },
      alpha: function(a) { ctx.globalAlpha = a / 255; },
      
      //https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Compositing/Example
      blendMode: function(MODE) { ctx.globalCompositeOperation = MODE; },
      
      //https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/filter
      filter: function(fn) { ctx.filter = (ctx.filter === 'none' || fn === 'none' || !fn ? '' : ctx.filter) + fn; },
      
      /*
      TODO
      get: function(x, y, w, h) {
        if (arguments.length === 2) {
          throw { message: 'Please use "get(x, y)" instead of "layer.get(x, y)". "get" is much faster in this case.'};
        }
        if (arguments.length > 2) {
          buf.canvas.width = w; buf.canvas.height = h || w;
        } else {
          buf.canvas.width = canvas.width;
          buf.canvas.height = canvas.height;
        }
        buf.clearRect(0, 0, buf.canvas.width, buf.canvas.height);
        buf.drawImage(canvas, -x, -y);
        return buf;
      },
      */
    };
  })(/Tachyon/ + typeof "Tools" | Date(2022)),
  
      colors = {
      "red": color(205, 55, 41),
      "blue": color(25, 44, 51),
      "background": color(250, 250, 250)
    },
  
      // Cache various sizes of the static images
      staticImages = (function manageStaticImages ()
      {
        var images = this.Reflect.construct(this.Map, []);
  
        function makeStaticImage (size)
        {
          var osb = createGraphics(width * size, height * size, P2D);
          osb.background(0, 0);
  
          osb.pushMatrix();
            osb.translate((width * size) >> 1, (height * size) >> 1);
            osb.scale(size);
    
            /* Large circular ring */
    
            // Full circle
            osb.fill(colors.background);
            osb.stroke(colors.blue);
            osb.strokeWeight(14);
    
            osb.ellipse(14, -1, 185, 185);
    
    
            // Quad-like shape to cutout bottom left and top right of circle
            osb.noStroke();
    
            osb.beginShape();
              osb.vertex(109, -34);
              osb.bezierVertex(105, -48, 90, -66, 84, -72);
              osb.vertex(72, -66);
              osb.vertex(-74, 5);
              osb.vertex(-84, 13);
              osb.bezierVertex(-89, 63, -32, 91, -42, 88);
              osb.vertex(-11, 82);
              osb.vertex(95, -27);
              osb.vertex(109, -34);
            osb.endShape();
    
    
            /* Flying stripes */
    
            osb.strokeWeight(1);
            osb.strokeJoin(ROUND);
    
    
            // Top long (on the left side)
            osb.fill(colors.red);
            osb.stroke(colors.red);
            
            osb.quad(-61, 5, -54, 14, -136, 57, -149, 50);
            
            
            // Upper long (on the left side)
            osb.fill(colors.red);
            osb.stroke(colors.red);
            
            osb.quad(-59, 34, -57, 38, -125, 73, -129, 70);
            
            
            // Lower long (on the left side)
            osb.fill(colors.blue);
            osb.stroke(colors.blue);
            
            osb.quad(-33, 43, -30, 56, -119, 99, -133, 91);
            
            
            // Bottom long (on the left side)
            osb.fill(colors.red);
            osb.stroke(colors.red);
            
            osb.quad(4, 56, 12, 66, -62, 101, -75, 94);
    
    
            osb.fill(colors.red);
            osb.stroke(colors.red);
            
            // Bottom short (on the right side)
            osb.beginShape();
              osb.vertex(63, 59);
              osb.vertex(51, 64);
              osb.vertex(54, 68);
              osb.vertex(63, 63);
              osb.vertex(63, 59);
            osb.endShape();
    
            // Lower short (on the right side)
            osb.beginShape();
              osb.vertex(79, 36);
              osb.vertex(59, 46);
              osb.vertex(62, 51);
              osb.vertex(79, 42);
              osb.vertex(79, 36);
            osb.endShape();
    
            // Upper short (on the right side)
            osb.beginShape();
              osb.vertex(67, 31);
              osb.vertex(63, 27);
              osb.vertex(86, 16);
              osb.vertex(87, 21);
              osb.vertex(67, 31);
            osb.endShape();
    
            // Top short (on the right side)
            osb.fill(colors.blue);
            osb.stroke(colors.blue);
    
            osb.beginShape();
              osb.vertex(88, -1);
              osb.vertex(75, 6);
              osb.vertex(78, 9);
              osb.vertex(88, 4);
              osb.vertex(88, -1);
            osb.endShape();
    
    
            /* Rocket ship */
            osb.fill(colors.blue);
            osb.noStroke();
    
            osb.beginShape();
              osb.vertex(108, -71);
              osb.bezierVertex(130, -78, 146, -80, 151, -80);
              osb.bezierVertex(144, -71, 125, -56, 108, -46);
              osb.bezierVertex(91, -36, 88, -36, 76, -14);
              osb.vertex(61, -5);
              osb.vertex(43, 59);
              osb.vertex(28, 68);
              osb.vertex(11, 20);
              osb.vertex(24, 6);
              osb.bezierVertex(3, 16, -7, 25, -10, 28);
              osb.vertex(6, 23);
              osb.vertex(-1, 51);
              osb.vertex(-21, 61);
              osb.vertex(-28, 29);
              osb.bezierVertex(-26, 26, 29, -10, 57, -28);
              osb.bezierVertex(38, -21, -19, 16, -46, 34);
              osb.vertex(-55, 20);
              osb.bezierVertex(-43, 11, 13, -24, 40, -40);
              osb.bezierVertex(29, -39, -22, -8, -46, 8);
              osb.vertex(-66, -15);
              osb.vertex(-50, -25);
              osb.vertex(-15, -15);
              osb.vertex(-3, -22);
              osb.vertex(-25, -21);
              osb.vertex(-54, -45);
              osb.vertex(-40, -54);
              osb.vertex(32, -46);
              osb.vertex(59, -56);
              osb.vertex(66, -56);
              osb.vertex(43, -33);
              osb.bezierVertex(76, -41, 102, -55, 111, -61);
              osb.bezierVertex(102, -56, 73, -46, 59, -42);
              osb.bezierVertex(84, -68, 93, -74, 115, -68);
              osb.bezierVertex(115, -69, 111, -71, 108, -71);
            osb.endShape();
          osb.popMatrix();
  
          return osb.get();
        }
  
        return {
          get: function (size)
          {
            var potentialImage = images.get(size);
  
            if (potentialImage !== undefined)
            {
              return potentialImage;
            }
  
            // Else, create new one and add to cache
            var image = makeStaticImage(size);
            
            images.set(size, image);
            return image;
          }
        };
      })(),
  
      AnimateStars = (function AnimateStars ()
      {
        /* Data about how to draw the stars in their default position for a logo */
        var STAR_DATA = [
          {
            x: -101.1,
            y: -5,
            color: colors.blue,
            scale: 1
          },
    
          {
            x: -20.77,
            y: -63.8,
            color: colors.red,
            scale: 0.7
          },
    
          {
            x: 11.57,
            y: -69.5,
            color: colors.red,
            scale: 1.3
          },
    
          {
            x: 43.91,
            y: -63.8,
            color: colors.red,
            scale: 0.7
          },
    
          {
            x: 128.9,
            y: 25,
            color: colors.blue,
            scale: 1
          }
        ];
    
        /* Draw a star with the given parameters */
        function drawStar (x, y, size, color)
        {
          pushMatrix();
            translate(x, y);
            scale(size);
            
            fill(color);
            noStroke();
            
            beginShape();
              for (var i = 0; i < 10; ++i)
              {
                var radius = 5 * ((i + 1) & 1) + 7;
                vertex(radius * cos(36 * i - 18), radius * sin(36 * i - 18));
              }
            endShape(CLOSE);
          popMatrix();
        }
    
        /* Handle drawing the static variation of the logo's stars */
        function drawStaticStars (logoX, logoY, logoSize)
        {
          STAR_DATA.forEach(
            function (star)
            {
              drawStar(logoX + star.x * logoSize, logoY + star.y * logoSize, star.scale * logoSize, star.color);
            }
          );
        }
    
        /**
        * Ease from 0 to 1 in a sinusoidal manner
        * @param x float: [0, 1], represents the progress of the ease animation
        * @source https://easings.net/#easeInOutSine
        */
        function easeInOutSine (x) {
          return -(Math.cos(Math.PI * x) - 1) / 2;
        }
    
        /* Handle drawing the global animation variation of the logo's stars */
        var animateConsistentStars = (function ()
        {
            // Frames between start of each subsequent star
          var FRAME_DELTA = 15,
    
            // Duration of a single star's animation frame count
            FRAME_ANIMATION_LENGTH = 60,
    
            // Whether to make the FRAME_CYCLE_COOLDOWN a random value between 1 and 5x the FRAME_ANIMATION_LENGTH
            RANDOM_CYCLE_COOLDOWN = false,
    
            // Frames between end of last star's animation and start of first
            FRAME_CYCLE_COOLDOWN = 125,
    
            // Create animation data for each of the stars
            STAR_TIMING_DATA = Array(STAR_DATA.length).fill().map(
              function (_, i)
              {
                return {
                  // Reference to appropriate star data
                  star: STAR_DATA[i],
    
                  // Frame count at which the star's animation begins
                  timingStartOffset: FRAME_DELTA * i,
    
                  // [0, FRAME_ANIMATION_LENGTH] frames progress of the animation
                  progress: 0,
                  
                  scale: -1
                };
              }
            ),
    
            // Current frame timer count
            timer = 0,
            
            // Only update the animation state once per frame
            lastUpdatedFrame = 0;
    
    
          function update ()
          {
            // Only update once for the current frame
            if (frameCount === lastUpdatedFrame)
            {
              return;
            }
            
            // Else
            lastUpdatedFrame = frameCount;
            
            ++timer;
    
            // Update the animation of each star
            STAR_TIMING_DATA.forEach(
              function (star) {
    
                // Begin animating a given star
                if (timer > star.timingStartOffset)
                {
                  if (star.progress < FRAME_ANIMATION_LENGTH)
                  {
                    ++star.progress;
                  }
                  
                  star.scale = 2 * (0.5 - easeInOutSine(star.progress / FRAME_ANIMATION_LENGTH));
                }
              }
            );
            
            // Reset once cycle is complete
            if (timer > STAR_TIMING_DATA[STAR_TIMING_DATA.length - 1].timingStartOffset + FRAME_ANIMATION_LENGTH + FRAME_CYCLE_COOLDOWN)
            {
              timer = 0;
              
              if (RANDOM_CYCLE_COOLDOWN)
              {
                FRAME_CYCLE_COOLDOWN = floor(random(1, 6)) * FRAME_CYCLE_COOLDOWN;
              }
              
              STAR_TIMING_DATA.forEach(
                function (data) {
                  data.progress = 0;
                  data.scale = -1;
                }
              );
            }
          }
    
          function _draw (x, y, size)
          {
            update();
            
            STAR_TIMING_DATA.forEach(
              function (data)
              {
                var star = data.star;
                
                pushMatrix();
                  translate(x + star.x * size, y + star.y * size);
                  scale(data.scale, 1);
                
                  drawStar(0, 0, size * star.scale, star.color);
                popMatrix();
              }
            );
          }
    
          return _draw;
        })();
    
    
        return {
          drawStaticStars: drawStaticStars,
          drawConsistentStars: animateConsistentStars,
        };
      })(),
      
      /**
      * Text that wiggles up and down to a sine/cosine wave.
      * 
      * @param {String} message | text to wiggle
      * 
      * @param {Number} x | horizontal center of the text
      * 
      * @param {Number} y | horizontal center of the text
      * 
      * @param {PJScolor} color | color to fill the text
      * 
      * @param {Object} font | { "fontName": string, "fontSize": Number }
      * 
      * @param {Number} strength | how many pixels to wiggle?
      * 
      * @param {Number} rate | how fast?
      * 
      * @param {Number} offset in degrees in the trig function between letters
      * 
      * @source Me, about 3 years ago or something
      **/
      WaveText = (function () {
      
        function WaveText (message, x, y, fill, font, strength, rate, offset)
        {
          this.message = message;
          this.messageArray = message.split("");
          this.x = x;
          this.y = y;
          this.fill = fill;
          
          this.font = createFont(font.fontName, font.fontSize);
          textFont(this.font);
          this.messageWidth = textWidth(message);
          
          this.strength = strength;
          this.rate = rate;
          this.offset = offset;
          
          // the animation for the first character, the others are derived anyway.
          this.animationFirst = 0;
        }
        
        WaveText.prototype.play = function ()
        {
          textFont(this.font);
          fill(this.fill);
          this.animationFirst = (this.animationFirst + this.rate) % 360;
          
          this.messageArray.forEach(
            function (char, i)
            {
              var normalPrevWidth = textWidth(this.message.slice(0, i)),
                  charX = this.x - this.messageWidth / 2 + textWidth(char) / 2 + normalPrevWidth,
                  charY = this.y + this.strength * Math.sin(Math.PI * (this.animationFirst + (i * this.offset)) / 180);
  
              text(char, charX, charY);
            },
            this
          );
        };
        
        return WaveText;
      })(),
      
      AnimateIntro = (function AnimateIntro ()
      {
            // Start time of the intro
        var time = 0,
        
            // Time elapsed since the start of the intro
            elapsed = 0,
        
            // Duration of intro
            LENGTH = 2500,
            
            // Duration of transition out of intro (after LENGTH has elapsed)
            TRANSITION_LENGTH = 3000,
        
            // Logo's fade in transparency
            opacity = 255,
            
            // Starting radius of the mask circle
            MASK_MAX_RADIUS = sqrt(width * width + height * height),
            
            // Current radius of the masking circle
            maskRadius = MASK_MAX_RADIUS,
            
            // Image of mask from osb
            maskImage,
            
            // Cache program's user-defined functions
            $draw,
            
            $mouseClicked, $mousePressed, $mouseReleased,
            $mouseMoved, $mouseDragged, $mouseOver, $mouseOut,
            
            $keyPressed, $keyReleased, $keyTyped,
            
            noop = function () {},
            
            // Instantiate "Team Aviator" wavy text at the bottom of the intro.
            waveTitle = new WaveText( // {
              "Team Aviator",     // message
              width / 2,          // x
              7 * height / 8,     // y
              color(colors.blue), // color
              {                   // font
                fontName: "Arial Black",
                fontSize: 48
              },
              10,                 // strength
              2,                  // rate
              25                  // offset
            ); // }
        
        /**
        * Ease from 0 to 1 in a quadratic manner
        * @param x float: [0, 1], represents the progress of the ease animation
        * @source https://easings.net/#easeInOutSine
        */
        function easeInQuad (x)
        {
          return x * x;
        }
        
        function exit ()
        {
          draw = $draw;
          
          mouseClicked = $mouseClicked;
          mousePressed = $mousePressed;
          mouseReleased = $mouseReleased;
          mouseMoved = $mouseMoved;
          mouseDragged = $mouseDragged;
          mouseOver = $mouseOver;
          mouseOut = $mouseOut;
          
          keyPressed = $keyPressed;
          keyReleased = $keyReleased;
          keyTyped = $keyTyped;
        }
        
        function reset ()
        {
          // Impose our own draw function over the actual one
          $draw = draw;
          draw = _draw;
          
          // Capture all the other interaction functions and replace with noops for the duration of the intro.
          $mouseClicked = mouseClicked || noop;
          $mousePressed = mousePressed || noop;
          $mouseReleased = mouseReleased || noop;
          $mouseMoved = mouseMoved || noop;
          $mouseDragged = mouseDragged || noop;
          $mouseOver = mouseOver || noop;
          $mouseOut = mouseOut || noop;
          
          $keyPressed = keyPressed;
          $keyReleased = keyReleased;
          $keyTyped = keyTyped;
          
          mouseClicked = mousePressed = mouseReleased = mouseMoved = mouseDragged = mouseOver = mouseOut = keyPressed = keyReleased = keyTyped = noop;
          
          time = 0;
          elapsed = 0;
          opacity = 255;
          maskRadius = MASK_MAX_RADIUS;
        }
        
        
        function update ()
        {
          if (opacity > 1)
          {
            opacity = lerp(opacity, 0, 0.01);
            return;
          }
          
          // Else
          // Initialize time
          if (time === 0)
          {
            time = millis();
            return;
          }
          
          // Else
          // Determine 5 seconds
          elapsed = millis() - time;
          
          if (elapsed < LENGTH)
          {
            return;
          }
          
          // Else
          // Quit and change the draw function back to normal
          if (maskRadius < 1e-3)
          {
            exit();
            return;
          }
          
          // Else
          // Update state
          
          
          maskRadius = (1 - easeInQuad((elapsed - LENGTH) / TRANSITION_LENGTH)) * MASK_MAX_RADIUS;
        }
        
        var _draw = (function ()
        {
          background(255);
          
          update();
          
          $draw();
          
          layer.begin();
            layer.push();
              background(0, 0);
              ellipse(width / 2, height / 2, maskRadius, maskRadius);
            layer.pop();
            
            layer.push();
              layer.clip();
              
              background(255);
              
              var userImageMode = this.currentImageMode;
              imageMode(CENTER);
              
              var staticImage = staticImages.get(1);
              image(staticImage, width / 2, height / 2);
              
              imageMode(userImageMode);
              
              AnimateStars.drawConsistentStars(width / 2, height / 2, 1, frameCount);
              
              pushStyle();
                // Animate and draw the wavy title text
                textAlign(CENTER, CENTER);
                waveTitle.play();
                
                // Animate a fading rect to provide the illusion of the intro fading in.
                rectMode(CENTER);
                fill(255, opacity);
                
                rect(width / 2, height / 2, width, height);
              popStyle();
            layer.pop();
          layer.close();
          
        }).bind(this);
        
        return {
          reset: reset
        };
      })();

  return {
    drawStaticLogo: function (x, y, size)
    {
      var staticImage = staticImages.get(size);
      image(staticImage, x, y);
      AnimateStars.drawStaticStars(x, y, size);
    },
    
    drawAnimatedLogo: function (x, y, size)
    {
      var staticImage = staticImages.get(size);
      image(staticImage, x, y);
      AnimateStars.drawConsistentStars(x, y, size);
    },
    
    // drawIntro: function (x, y, size)
    // {
      
    // },
    
    initialize: function ()
    {
      AnimateIntro.reset();
    }
  };
})();


/* ---- Code Demonstration with Menu ---- */
smooth();
imageMode(CENTER);

/**
* Text that wiggles up and down to a sine/cosine wave.
* 
* @param {String} message | text to wiggle
* 
* @param {Number} x | horizontal center of the text
* 
* @param {Number} y | horizontal center of the text
* 
* @param {PJScolor} color | color to fill the text
* 
* @param {Object} font | { "fontName": string, "fontSize": Number }
* 
* @param {Number} strength | how many pixels to wiggle?
* 
* @param {Number} rate | how fast?
* 
* @param {Number} offset in degrees in the trig function between letters
* 
* @source Me, about 3 years ago or something
**/
var WaveText = (function () {

  function WaveText (message, x, y, fill, font, strength, rate, offset)
  {
    this.message = message;
    this.messageArray = message.split("");
    this.x = x;
    this.y = y;
    this.fill = fill;
    
    this.font = createFont(font.fontName, font.fontSize);
    textFont(this.font);
    this.font.messageWidth = textWidth(message);
    
    this.strength = strength;
    this.rate = rate;
    this.offset = offset;
    
    // the animation for the first character, the others are derived anyway.
    this.animationFirst = 0;
  }
  
  WaveText.prototype.play = function ()
  {
    textFont(this.font);
    fill(this.fill);
    this.animationFirst = (this.animationFirst + this.rate) % 360;
    
    this.messageArray.forEach(
      function (char, i)
      {
        var normalPrevWidth = textWidth(this.message.slice(0, i)),
            charX = this.x - this.font.messageWidth / 2 + textWidth(char) / 2 + normalPrevWidth,
            charY = this.y + this.strength * Math.sin(Math.PI * (this.animationFirst + (i * this.offset)) / 180);
        
        
        
        text(char, charX, charY);
      },
      this
    );
  };
  
  return WaveText;
})();

var DEMO_MAIN_MENU = new WaveText( // {
  "Hello World, How's it going!", // message
  width / 2,     // x
  height / 2,    // y
  color(0),      // color
  {              // font
    fontName: "Mononoki Nerd Font Mono",
    fontSize: 24
  },
  5,             // strength
  15,            // rate
  10             // offset
), // }

DEMO_BACKGROUND_IMAGE = (function RandomCircleBackground ()
{
  var osb = createGraphics(width, height, P2D);
  
  osb.noStroke();
  
  for (var i = 0; i < 500; ++i)
  {
    var r = random(50, 75);
    
    osb.fill(random(0, 255), random(0, 255), random(0, 255), random(100, 200));
    osb.ellipse(random(0, width), random(0, height), r, r);
  }
    
  return osb.get();
})();

function draw ()
{
  background(255);
  
  image(DEMO_BACKGROUND_IMAGE, width / 2, height / 2);
  DEMO_MAIN_MENU.play();
}

TeamAviatorLogo.initialize();

random(); // Prompt "Restart" button to show up

<!DOCTYPE html>
<html>
  <head>
  <!--  
  I made an AI capable of playing simple games. This AI is not hard-coded to play flappy bird or any specific game
  
  So I took the concept of my previous projects on neural networks and genetic algorithms to make a neuroevolution program. Basically theres a bunch of dots that have to learn how to play flappy bird, and each have their own brain. The pipes they have to jump through are completely randomized. The dots don't recieve any information about the pipes that a human coudn't see with their own eyes. After all of them fail, it makes a new generation of dots by taking the brains from the previous dots that did the best, and it mutates the brains slightly to add more variation to the program. Since only the best survive, the dots will get better and better at playing the game
  
  The dots dont start with any knowledge of flappy bird and do not know how to play at all. However, they learn it very fast and after a minute or so they usually can get scores in the hundreds
  
  Use the speed slider to train the dots faster. The red dot is a copy of the one that got the high score
  
  You can try to play it yourself using the button at the bottom, use spacebar to jump
  
  The thing in the top left is the brain structure of the current smartest bird. You can edit the structure from the variables section at line 100
  
  Go to line 100 for all of the variables that you can change and the dots will still adapt to go the farthest
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  -->
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
    <style>
      body{
        overflow: hidden; /* Hide scrollbars */
        visibility: hidden;
      }
      
    </style>
    <title>Self-Learning AI</title>
    <meta charset="UTF-8">
    <script src="https://cdn.jsdelivr.net/gh/KY246/files@latest/p5-ka.js"></script>
    <script language="javascript" type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/0.6.0/addons/p5.dom.min.js"></script>
  </head>
  <body>
    <div id='canvascontainer'></div>
    <p>
      speed: <input id="speedSlider" type="range" min="1" max="30" value="1"> <span id="speed">1</span>
      <br/> ai score: <span id="hs">0</span>
      <br/> ai high score: <span id="ahs">0</span>
      <br/> player score: <span id="ps">0</span>
      <br/> player high score: <span id="phs">0</span>
      <br/> generation: <span id="gen">1</span>
      <br/> Go to line 100 in the code for variables you can change
    </p>
    <p>
      <button id="Try">try it yourself</button>
    </p>
    <script>
        
    </script>
    <script type="application/javascript">
    
    (() => {
    
    
    
    
    
    
    
    
    //you can mess around with these, if it start glitching and going extra fast just reload the program until its fixed
    let gravity = 0.4;
    let lift = -7;
    let birdSize = 5;
    let pipeWidth = 30;
    let pipeGapSpace = 90;
    let spacing = 60;
    let pipeSpeed = 5;
    let totalPopulation = 250;
    
    
    //this is the brain structure of the dots, as long as this array isnt empty you can change the numbers, add more numbers, or decrease the length as much as you want, generally if the neural network is bigger then it will be smarter, but it will take a lot longer to train
    //the numbers are the amount of neurons in each column, and the length of the array is the amount of columns. The array excludes the 6 neurons on the left because those need to stay constant
    let network = [8, 2]; /*<--brain structure*/
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    //neural network {
    let i;
    class ActivationFunction {
        constructor(func, dfunc) {
            this.func = func;
            this.dfunc = dfunc;
        }
    }
    
    let sigmoid = new ActivationFunction(
        (function(x) {return 1 / (1 + Math.exp(-x))}),
        (function(y) {return y * (1 - y)})
    );
    
    let tanh = new ActivationFunction(
        (function(x) {return Math.tanh(x)}),
        (function(y) {return 1 - (y * y)})
    );
    
    let a;
    let preNodes = [];
    let nodes = [];
    let errors = [];
    let targets;
    let gradients = [];
    let deltas = [];
    let who_t;
    let hidden_errors;
    let hidden_gradient;
    let inputs_T;
    let weight_ih_deltas;
    let nn;
    
    class NeuralNetwork {
        constructor(inNodes) {
            if (inNodes instanceof NeuralNetwork) {
                a = inNodes;
                this.allNodes = a.allNodes;
                this.weights = [];
                this.bias = [];
                
                for(let i = 0; i < a.weights.length; i++) {
                    this.weights[i] = a.weights[i].copy();
                }
                
                for(let i = 0; i < a.bias.length; i++) {
                    this.bias[i] = a.bias[i].copy();
                }
            } else {
                this.allNodes = inNodes;
                this.weights = [];
                this.bias = [];
                
                for(let i = 1; i < this.allNodes.length; i++) {
                    this.weights[i - 1] = new Matrix(this.allNodes[i], this.allNodes[i - 1]);
                    this.weights[i - 1].randomize();
                }
                
                for(let i = 1; i < this.allNodes.length; i++) {
                    this.bias[i - 1] = new Matrix(this.allNodes[i], 1);
                    this.bias[i - 1].randomize();
                }
            }
            
            this.setLearningRate(0.1);
            this.setActivationFunction();
            
            
        }
        
        predict(input_array) {
            preNodes = [];
            preNodes.length = this.allNodes.length;
            
            preNodes[0] = Matrix.fromArray(input_array);
            for(let i = 1; i < preNodes.length; i++) {
                preNodes[i] = Matrix.multiply(this.weights[i - 1], preNodes[i - 1]);
                preNodes[i].add(this.bias[i - 1]);
                preNodes[i].map(this.activation_function.func);
            }
            
            this.allNodes = preNodes;
            
            return preNodes[preNodes.length - 1].toArray();
        }
        
        setLearningRate(learning_rate) {
            this.learning_rate = learning_rate;
        }
        
        setActivationFunction(func = sigmoid) {
            this.activation_function = func;
        }
        
        train(input_array, target_array) {
            nodes = [];
            nodes.length = this.allNodes.length;
            nodes[0] = Matrix.fromArray(input_array);
            for(let i = 1; i < nodes.length; i++) {
                nodes[i] = Matrix.multiply(this.weights[i - 1], nodes[i - 1]);
                nodes[i].add(this.bias[i - 1]);
                nodes[i].map(this.activation_function.func);
            }
            
            errors = [];
            errors.length = nodes.length - 1;
            
            targets = Matrix.fromArray(target_array);
            errors[errors.length - 1] = Matrix.subtract(targets, nodes[nodes.length - 1]);
            
            deltas.length = nodes.length - 1;
            gradients.length = nodes.length - 1;
            
            for(let i = nodes.length - 1; i >= 1; i--) {
                gradients[i - 1] = Matrix.map(nodes[i], this.activation_function.dfunc);
                gradients[i - 1].multiply(errors[i - 1]);
                gradients[i - 1].multiply(this.learning_rate);
                
                deltas[i - 1] = Matrix.multiply(gradients[i - 1], Matrix.transpose(nodes[i - 1]));
                
                
                this.weights[i - 1].add(deltas[i - 1]);
                this.bias[i - 1].add(gradients[i - 1]);
                if(i > 1) {
                    errors[i - 2] = Matrix.multiply(Matrix.transpose(this.weights[i - 1]), errors[i - 1]);
                    console.log(errors[i - 2]);
                }
            }
            
        }
        
        
        copy() {
            return new NeuralNetwork(this);
        }
        
        mutate(func) {
            for(let i = 0; i < this.weights.length; i++) {
                this.weights[i].map(func);
            }
            for(let i = 0; i < this.bias.length; i++) {
                this.bias[i].map(func);
            }
        }
    }
    //}
    
    
    
    
    //matrix library {
    
    let m;
    let arr;
    let val;
    let matrix;
    
    class Matrix {
        constructor(rows, cols) {
            this.rows = rows;
            this.cols = cols;
            this.data = Array(this.rows).fill().map(() => Array(this.cols).fill(0));
        }
        
        copy() {
            m = new Matrix(this.rows, this.cols);
            for (let i = 0; i < this.rows; i++) {
                for (let j = 0; j < this.cols; j++) {
                    m.data[i][j] = this.data[i][j];
                }
            }
            return m;
        }
        
        static fromArray(arr) {
            return new Matrix(arr.length, 1).map((e, i) => arr[i]);
        }
        
        static subtract(a, b) {
            if (a.rows !== b.rows || a.cols !== b.cols) {
                console.log('Columns and Rows of A must match Columns and Rows of B.');
                return;
            }
            
            // Return a new Matrix a-b
            return new Matrix(a.rows, a.cols)
                .map((_, i, j) => a.data[i][j] - b.data[i][j]);
        }
        
        toArray() {
            arr = [];
            for (let i = 0; i < this.rows; i++) {
                for (let j = 0; j < this.cols; j++) {
                    arr.push(this.data[i][j]);
                }
            }
            return arr;
        }
        
        randomize() {
            return this.map(e => Math.random() * 2 - 1);
        }
        
        add(n) {
            if (n instanceof Matrix) {
                if (this.rows !== n.rows || this.cols !== n.cols) {
                    console.log('Columns and Rows of A must match Columns and Rows of B.');
                    return;
                }
                return this.map((e, i, j) => e + n.data[i][j]);
            } else {
                return this.map(e => e + n);
            }
        }
        
        static transpose(matrix) {
            return new Matrix(matrix.cols, matrix.rows)
                .map((_, i, j) => matrix.data[j][i]);
        }
        
        static multiply(a, b) {
            // Matrix product
            if (a.cols !== b.rows) {
                console.log('Columns of A must match rows of B.');
                return;
            }
            
            return new Matrix(a.rows, b.cols)
                .map((e, i, j) => {
                // Dot product of values in col
                let sum = 0;
                for (let k = 0; k < a.cols; k++) {
                    sum += a.data[i][k] * b.data[k][j];
                }
                return sum;
            });
        }
        
        multiply(n) {
            if (n instanceof Matrix) {
                if (this.rows !== n.rows || this.cols !== n.cols) {
                    console.log('Columns and Rows of A must match Columns and Rows of B.');
                    return;
                }
                
                // hadamard product
                return this.map((e, i, j) => e * n.data[i][j]);
            } else {
                // Scalar product
                return this.map(e => e * n);
            }
        }
        
        map(func) {
            // Apply a function to every element of matrix
            for (let i = 0; i < this.rows; i++) {
                for (let j = 0; j < this.cols; j++) {
                    val = this.data[i][j];
                    this.data[i][j] = func(val, i, j);
                }
            }
            return this;
        }
        
        static map(matrix, func) {
            // Apply a function to every element of matrix
            return new Matrix(matrix.rows, matrix.cols)
                .map((e, i, j) => func(matrix.data[i][j], i, j));
        }
        
        print() {
            console.table(this.data);
            return this;
        }
        
        serialize() {
            return JSON.stringify(this);
        }
        
        static deserialize(data) {
            if (typeof data == 'string') {
                data = JSON.parse(data);
            }
            matrix = new Matrix(data.rows, data.cols);
            matrix.data = data.data;
            return matrix;
        }
    }
    //}
    
    
    
    
    //pipes {
    
    let centery;
    
    class Pipe {
        constructor() {
            
            centery = random(pipeGapSpace, height - pipeGapSpace);
            
            this.top = centery - pipeGapSpace / 2;
            this.bottom = height - (centery + pipeGapSpace / 2);
            this.x = width;
            this.w = pipeWidth;
            this.speed = pipeSpeed;
            this.counted = false;
        }
        
        hits(bird) {
            if((bird.y - bird.r) < this.top || (bird.y + bird.r) > (height - this.bottom)) {
                if ((bird.x + bird.r) > this.x && (bird.x - bird.r) < this.x + this.w) {
                    return true;
                }
            }
            return false;
        }
        
        show(bird) {
            noStroke();
            fill(50, 255, 50);
            rect(this.x, 0, this.w, this.top);
            rect(this.x, height - this.bottom, this.w, this.bottom);
            if(this.x + this.w < bird.x - bird.r && !this.counted) {
                if(toggleTry) {
                    realScore++;
                }else {
                    playerScore++;
                }
                this.counted = true;
            }
        }
        
        update() {
            this.x -= this.speed;
        }
        
        offscreen() {
            if (this.x < -this.w) {
                return true;
            } else {
                return false;
            }
        }
    }
    //}
    
    
    
    
    //main loop code {
    
    let speedSlider;
    let speedSpan;
    
    let activeBirds = [];
    let allBirds = [];
    let pipes = [];
    let playerPipes = [];
    let counter = 0;
    let playerCounter = 1;
    
    let highScoreSpan;
    let allTimeHighScoreSpan;
    let generationSpan;
    let generation = 1;
    let realScore = 0;
    let realHighScore = 0;
    
    let highScore = 0;
    
    let bird;
    let bestBird;
    
    let tryItSpan;
    let toggleTry = true;
    
    let playerScoreSpan;
    let playerHighScoreSpan;
    
    let player;
    let playerScore = 0;
    let playerHighScore = 0;
    let startPlayer = false;
    let canJump = false;
    
    let cycles;
    let tempHighScore;
    let tempBestBird;
    let s;
    let actionSum = 0;
    let brainInput = [];
    
    window.setup = function(){
        let canvas = createCanvas(600, 400);
        canvas.parent('canvascontainer');
        
        speedSlider = select('#speedSlider');
        speedSpan = select('#speed');
        highScoreSpan = select('#hs');
        allTimeHighScoreSpan = select('#ahs');
        playerScoreSpan = select('#ps');
        playerHighScoreSpan = select('#phs');
        generationSpan = select('#gen');
        
        tryItSpan = document.getElementById('Try');
        tryItSpan.addEventListener("click", toggleState);
        for (let i = 0; i < totalPopulation; i++) {
            bird = new Bird(0, color(255, 255, 0));
            activeBirds[i] = bird;
            allBirds[i] = bird;
        }
    }
    
    function toggleState() {
        toggleTry = !toggleTry;
        player = new Bird(0, color(255, 255, 0));
        startPlayer = false;
        player.y = height/2;
        player.velocity = 0;
        playerPipes = [];
        playerCounter = 1;
        playerScore = 0;
        
        if (!toggleTry) {
            tryItSpan.textContent = "continue training";
        } else {
            tryItSpan.textContent = "try it yourself";
        }
    }
    
    var keys = [];
    window.keyPressed = function() {
        keys[keyCode] = true;
    };
    window.keyReleased = function() {
        keys[keyCode] = false;
    };
    
    window.draw = function() {
        background(0);
        frameRate(60);
        
        if(toggleTry) {
            cycles = speedSlider.value();
            speedSpan.html(cycles);
            
            
            for (let n = 0; n < cycles; n++) {
                for (let i = pipes.length - 1; i >= 0; i--) {
                    pipes[i].update();
                    if (pipes[i].offscreen()) {
                        pipes.splice(i, 1);
                    }
                }
                for (let i = activeBirds.length - 1; i >= 0; i--) {
                    bird = activeBirds[i];
                    bird.think(pipes);
                    bird.update();
    
                    for (let j = 0; j < pipes.length; j++) {
                        if (pipes[j].hits(activeBirds[i])) {
                            activeBirds.splice(i, 1);
                            break;
                        }
                    }
                    
                    if (bird.bottomTop()) {
                        activeBirds.splice(i, 1);
                    }
                    
                }
                
                if (counter % spacing == 0) {
                    pipes.push(new Pipe());
                }
                counter++;
            }
            
            tempHighScore = 0;
            tempBestBird = null;
            for (let i = 0; i < activeBirds.length; i++) {
                s = activeBirds[i].score;
                if (s > tempHighScore) {
                    tempHighScore = s;
                    tempBestBird = activeBirds[i];
                }
            }
            
            if (tempHighScore > highScore) {
                highScore = tempHighScore;
                bestBird = tempBestBird;
            }
            
            if(realHighScore < realScore) {
                realHighScore = realScore;
            }
            
            highScoreSpan.html(realScore);
            allTimeHighScoreSpan.html(realHighScore);
            generationSpan.html(generation);
            
            for (let i = 0; i < activeBirds.length; i++) {
                activeBirds[i].show();
            }
            if (activeBirds.length == 0) {
                nextGeneration();
                bestBird.c = color(255, 0, 0);
                activeBirds[activeBirds.length - 1] = bestBird.copy();
                generation++;
                realScore = 0;
            }
            
            for (let i = 0; i < pipes.length; i++) {
                pipes[i].show(tempBestBird);
            }
        }else {
            
            if(keys[32]) {
                startPlayer = true;
                if(canJump) {
                    canJump = false;
                    player.up();
                }
            }else {
                canJump = true;
            }
            
            if(startPlayer) {
                for (let i = playerPipes.length - 1; i >= 0; i--) {
                    playerPipes[i].update();
                    if (playerPipes[i].offscreen()) {
                        playerPipes.splice(i, 1);
                    }
                }
                for (let j = 0; j < playerPipes.length; j++) {
                    if (playerPipes[j].hits(player)) {
                        player.y = height/2;
                        player.velocity = 0;
                        playerPipes = [];
                        playerCounter = 1;
                        startPlayer = false;
                        playerScore = 0;
                        break;
                    }
                }
                
                if (player.bottomTop()) {
                    player.y = height/2;
                    player.velocity = 0;
                    playerPipes = [];
                    playerCounter = 1;
                    startPlayer = false;
                    playerScore = 0;
                }
                
                
                if (playerCounter % spacing == 0) {
                    playerPipes.push(new Pipe());
                }
                playerCounter++;
                if(playerScore > playerHighScore) {
                    playerHighScore = playerScore;
                }
                
                playerScoreSpan.html(playerScore);
                playerHighScoreSpan.html(playerHighScore);
                
                player.update();
            }
            player.show();
            for (let i = 0; i < playerPipes.length; i++) {
                playerPipes[i].show(player);
            }
        }
        
        if(tempBestBird != null) {
            push();
            translate(510, 60);
            scale(0.3);
            
            for(var i = 0; i < tempBestBird.brain.allNodes.length; i++) {
                for(var x = 0; x < tempBestBird.brain.allNodes[i].rows; x++) {
                    if(i > 0) {
                        strokeWeight(1);
                        for(var m = 0; m < tempBestBird.brain.allNodes[i - 1].rows; m++) {
                            stroke(tempBestBird.brain.weights[i - 1].toArray()[m]*255, 255 - tempBestBird.brain.weights[i - 1].toArray()[m]*255, 0);
                            line(i*((width/1.1)/tempBestBird.brain.allNodes.length) - (tempBestBird.brain.allNodes.length - 1)*(((width/ 1.1)/2)/tempBestBird.brain.allNodes.length), x*((height/1.1)/tempBestBird.brain.allNodes[i].rows) - (tempBestBird.brain.allNodes[i].rows - 1)*(((height/1.1)/2)/tempBestBird.brain.allNodes[i].rows), (i - 1)*((width/1.1)/tempBestBird.brain.allNodes.length) - (tempBestBird.brain.allNodes.length - 1)*(((width/ 1.1)/2)/tempBestBird.brain.allNodes.length), m*((height/1.1)/tempBestBird.brain.allNodes[i - 1].rows) - (tempBestBird.brain.allNodes[i - 1].rows - 1)*(((height/1.1)/2)/tempBestBird.brain.allNodes[i - 1].rows));
                        }
                    }
                }
            }
            
            for(var i = 0; i < tempBestBird.brain.allNodes.length; i++) {
                for(var x = 0; x < tempBestBird.brain.allNodes[i].rows; x++) {
                    fill(255 - (tempBestBird.brain.allNodes[i].toArray()[x] > 0.5)*255, (tempBestBird.brain.allNodes[i].toArray()[x] > 0.5)*255, 0);
                    noStroke();
                    ellipse(i*((width/1.1)/tempBestBird.brain.allNodes.length) - (tempBestBird.brain.allNodes.length - 1)*(((width/ 1.1)/2)/tempBestBird.brain.allNodes.length), x*((height/1.1)/tempBestBird.brain.allNodes[i].rows) - (tempBestBird.brain.allNodes[i].rows - 1)*(((height/1.1)/2)/tempBestBird.brain.allNodes[i].rows), 25, 25);
                }
            }
            
            pop();
        }
    }
    
    let index;
    let r;
    
    function poolSelection(birds) {
        index = 0;
        
        r = random(1);
        
        while (r > 0) {
            r -= birds[index].fitness;
            index += 1;
        }
        
        index -= 1;
        
        if(birds[index] !== bestBird) {
            birds[index].c = color(255, 255, 0);
        }
        return birds[index].copy();
    }
    
    function resetGame() {
        counter = 0;
        pipes = [];
    }
    
    function nextGeneration() {
        resetGame();
        normalizeFitness(allBirds);
        activeBirds = generate(allBirds);
        allBirds = activeBirds.slice();
    }
    
    let newBirds;
    
    function generate(oldBirds) {
        newBirds = [];
        for (let i = 0; i < oldBirds.length; i++) {
            bird = poolSelection(oldBirds);
            
            bird.c = color(255, 255, 0);
            newBirds[i] = bird;
        }
        return newBirds;
    }
    
    let sum;
    
    function normalizeFitness(birds) {
        for (let i = 0; i < birds.length; i++) {
            birds[i].score = pow(birds[i].score, 2);
        }
        
        sum = 0;
        for (let i = 0; i < birds.length; i++) {
            sum += birds[i].score;
        }
        for (let i = 0; i < birds.length; i++) {
            birds[i].fitness = birds[i].score / sum;
        }
    }
    //}
    
    
    
    
    //bird {
    let offset;
    let newx;
    let birdInputs;
    let action;
    let closest;
    let record;
    let diff;
    let close;
    
    function mutate(x) {
        if (random(1) < 0.2) {
            offset = randomGaussian() * 0.1;
            newx = x + offset;
            return newx;
        } else {
            return x;
        }
    }
    
    class Bird {
        constructor(brain, c) {
            this.x = width/3;
            this.y = height/2;
            this.r = birdSize;
            this.c = c;
            
            this.gravity = gravity;
            this.lift = lift;
            this.velocity = 0;
            
            if (brain instanceof NeuralNetwork) {
                this.brain = brain.copy();
                if(this.c != bestBird.c) {
                    this.brain.mutate(mutate);
                }
            } else {
                brainInput[0] = 6;
                for(let i = 0; i < network.length; i++) {
                    brainInput[i + 1] = network[i];
                }
                
                this.brain = new NeuralNetwork(brainInput);
            }
            
            this.score = 0;
            this.fitness = 0;
        }
        
        copy() {
            return new Bird(this.brain, this.c);
        }
        
        show() {
            fill(this.c);
            noStroke();
            if(this.c != bestBird.c) {
                ellipse(this.x, this.y, this.r * 2, this.r * 2);
            }else {
                ellipse(this.x, this.y, this.r * 2 + 1, this.r * 2 + 1);
            }
        }
        
        think(pipes) {
            closest = null;
            record = Infinity;
            for (let i = 0; i < pipes.length; i++) {
                diff = (pipes[i].x + pipes[i].w/2) - (this.x - this.r);
                if (diff > 0 && diff < record) {
                    record = diff;
                    closest = pipes[i];
                }
            }
            close = 1;
            if(closest === null) {
                close = 0;
            }
            
            if (closest != null) {
                birdInputs = [];
                birdInputs[0] = map(closest.x, this.x, width, 0, 1);
                birdInputs[1] = map(closest.top, 0, height, 0, 1);
                birdInputs[2] = map(closest.bottom, 0, height, 0, 1);
                birdInputs[3] = map(this.y, 0, height, 0, 1);
                birdInputs[4] = map(this.velocity, -5, 5, 0, 1);
                birdInputs[5] = map(close, 0, 1, 0, 1);
                
                action = this.brain.predict(birdInputs);
                
                actionSum = 0;
                for(let i = 0; i < action.length; i++) {
                    actionSum += action[i];
                }
                actionSum /= action.length;
                
                if(actionSum > 0.5) {
                    this.up();
                }
            }else {
                birdInputs = [];
                birdInputs[0] = map(0, this.x, width, 0, 1);
                birdInputs[1] = map(0, 0, height, 0, 1);
                birdInputs[2] = map(0, 0, height, 0, 1);
                birdInputs[3] = map(this.y, 0, height, 0, 1);
                birdInputs[4] = map(this.velocity, -5, 5, 0, 1);
                birdInputs[5] = map(close, 0, 1, 0, 1);
                
                action = this.brain.predict(birdInputs);
                
                actionSum = 0;
                for(let i = 0; i < action.length; i++) {
                    actionSum += action[i];
                }
                actionSum /= action.length;
                
                if(actionSum > 0.5) {
                    this.up();
                }
            }
        }
        
        up() {
            this.velocity = this.lift;
        }
        
        bottomTop() {
            return (this.y > height || this.y < 0);
        }
        
        update() {
            this.velocity += this.gravity;
            this.y += this.velocity;
            this.score++;
        }
    }
    //}
    
    
    
    
    })()
    </script>
  </body>
</html>
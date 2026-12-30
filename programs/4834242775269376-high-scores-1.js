/**

High Scores Example # 1
Gray Wolf, December 2021

@Summary
This example shows how to setup a highscores screen with the high scores sorted by highest to lowest.

Try changing soem of the scores to see the sorting in action.

@Game_Examples
This makes up part of my game examples. I'm hoping to make a bunch of small programs that focus on just one or two items that form some part of a game.

All of my game examples can be found in my subpage under the Tutorials section (see subscribe link at the bottom of the comments).

@Subscribe
Want to be notified when I create a new program? Sub here:
https://www.khanacademy.org/cs/gray-wolf/4876588413698048

**/

//list of all the high scores (in any order)
var highscores = [
    {
        name: "Daredevil",
        score: 88
    },
    {
        name: "Wolverine",
        score: 36
    },
    {
        name: "Black Panther",
        score: 27
    },
    {
        name: "Storm",
        score: 22
    },
    {
        name: "Elektra",
        score: 18
    },
    {
        name: "Deadpool",
        score: 170
    },
    {
        name: "Doctor Strange",
        score: 31
    },
    {
        name: "Star Lord",
        score: 27
    },
    {
        name: "Ant-Man",
        score: 26
    },
    {
        name: "Wasp",
        score: 386
    }
];

//sorts the high scores by highest score
highscores.sort(function(a, b) {
    return b.score - a.score;
});

//displays the scoreboard
var scoreboard = function() {
    //I put everything within pushStyle/popStyle so that it
    //doesn't change any of the styling (textAlign for example)
    //in the rest of the program
    pushStyle();
    
        //heading
        textAlign(CENTER, TOP);
        textSize(40);
        fill(20);
        text("High Scores", 300, 40);

        //names and scores
        textAlign(RIGHT);
        textSize(20);
        fill(20);

        //loop through each of the high scores
        //note that the y value is increased by i * 35
        //this will move each score down 35 pixels
        for(var i = 0; i < highscores.length; i++) {
            text(highscores[i].name, 335, 125 + i * 35);
            text(highscores[i].score, 395, 125 + i * 35);
        }
    
    popStyle();
};

//run the scoreboard
scoreboard();


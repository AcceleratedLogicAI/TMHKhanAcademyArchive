/**
 
*Music class*

Teacher: Does anyone have a song to sing?

You: MEMEMEMEMEMEMEMEEMEMEMEMEME!! CHOOSE ME!

Teacher: I love your enthusiasim. Let's hear it!

You: Ahem...

You: BUM BUM BUM DOO DOO DOO DOO DOO... NEVER GONNA GIVE YOU UP, NEVER GONNA LET YOU DOWN NEVER GONNA RUN AROUND AND DESERT YOU! NVER GONNA MIKE YOU CRY, NEVER GONNA SAY GOODBYE. NEVER GONNA TELL A LIE, AND HURT YOU! I-I-I-I-I-I JUST WANNA TELL YOU HOW I'M FEELING, YOU KNOW THE RULES, AND SO DO I-I-I-I-I...

**/



//looooop! with text
fill(133, 133, 133);
textFont(createFont("segoe script"),22);
var message = "I will not rickroll the class again";
var y = 15;
while (y < 500) {
    text(message, 5, y);
    y += 35;
}

//pencil
fill(237, 215, 173);
beginShape();
vertex(261,305);
vertex(246,225);
vertex(312,295);
vertex(309,314);
endShape(CLOSE);
fill(255, 251, 0);
beginShape();
vertex(259,303);
vertex(276,279);
vertex(302,281);
vertex(326,318);
vertex(409,447);
vertex(333,428);
endShape(CLOSE);
line(358,415,277,278);
fill(66, 66, 66);
arc(247,227,42,44,406,439);

// ... done!

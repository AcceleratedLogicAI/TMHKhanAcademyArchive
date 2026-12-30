var y_position = 200;
var y_velocity = -0.5; // (Starts moving upward)
var gravity_constant = 0.001;

var time_between_loops = 0;
var loop_time = millis(); // (this function gives the milliseconds since the page loaded)
var previous_loop_time = loop_time;

var draw = function() {
    // Calculate the time between loops
    previous_loop_time = loop_time;
    loop_time = millis(); 
    time_between_loops = loop_time - previous_loop_time;
    // Update the position
    y_position = y_position + y_velocity * time_between_loops;
    // Draw the new position immediately
    background(255,255,255);
    fill(24, 217, 69);
    ellipse(200,y_position,20,20);
    // Update the movement
    y_velocity = y_velocity + gravity_constant * time_between_loops;
};
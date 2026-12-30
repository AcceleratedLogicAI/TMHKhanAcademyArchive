var V = [0, 0, 0, 1, 3, 3, 3, 4, 4];
var Q = [null, -4, -2, -2, -2, 0, 1, 1, 1];
var evaluateBackwards = function(){
    var S = [];
    var examiningV = true;
    //iterate backwards through list
    for(var i = V.length-1; i>0; i--){
        //first examine v
        if(examiningV){
            if(V[i-1]!==V[i]){
                S[i-1] = "Sell";
                 //switch to examining q
                examiningV = false;
            }
            else{
                 S[i-1] = "None";
            }
        }
       
        else{
            if(Q[i-1]!==Q[i]){
                S[i-1] = "Buy";
                examiningV = true;
            }
            else{
                 S[i-1] = "None";
            }
        }
    }
    return S;
};
println(evaluateBackwards());

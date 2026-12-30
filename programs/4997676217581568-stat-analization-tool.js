

random();

var data = [3,1,7,8,2,3,1,4,2,3,2,4,1,2,4,5,5,2,3,6];

function mean(arr) {
    
    var total = 0;
    
    for(var i = 0;i < arr.length;i++){
        total+=arr[i];
    }
    
    return total/arr.length;
    
}

function median(arr) {
    var nd = arr.sort(function(a, b) {
    return a - b;
});
    
    if(nd.length/2 !== round(nd.length/2)){
        return nd[nd.length/2-0.5];
    }
    else{
        var num1 = nd[nd.length/2];
        var num2 = nd[nd.length/2-1];
        
        return (num1+num2)/2;
    }
    
}

function mode(arr) {
    
}

function range(arr) {
    
    var big;
    var low;
    
    
    for(var i = 0;i < arr.length;i++){
        var n = arr[i];
        
        if(big === undefined){
            big = n;
        }
        else if(big < n){
            big = n;
        }
        
        if(low === undefined){
            low = n;
        }
        else if(low > n){
            low = n;
        }
    }
    
    return big-low;
    
}

function variance(arr) {
    var m = mean(arr);
    
    var total = 0;
    
    for(var i = 0;i < arr.length;i++){
        total+=pow(abs(arr[i]-m),2);
    }
    
    
    return total/arr.length;
}

function standardDeviation(arr) {
    return sqrt(variance(arr)).toFixed(1);
}

function order(arr) {
    var narr = arr.sort(function(a, b) {
    return a - b;
});

    return narr;
}

function sumary(arr){
    
    //finding min and max
    var big;
    var low;
    
    for(var i = 0;i < arr.length;i++){
        var n = arr[i];
        
        if(big === undefined){
            big = n;
        }
        else if(big < n){
            big = n;
        }
        
        if(low === undefined){
            low = n;
        }
        else if(low > n){
            low = n;
        }
    }
    
    //median
    var med = median(arr);
    
    //quartiles
    var half1 = [];
    var half2 = [];
    
    var q1;
    var q2;
    
    //even
    if(arr.length/2 !== round(arr.length/2)){
        for(var i = 0;i < arr.length;i++){
            if(arr[i] > med){
                half2.push(arr[i]);
                
            }
            else{
                half1.push(arr[i]);
            }
        }
    }
    //odd
    else{
        for(var i = 0;i < arr.length;i++){
            if(arr.indexOf(arr[i]) > arr.indexOf(med)){
                half2.push(arr[i]);
                
            }
            else{
                half1.push(arr[i]);
            }
        }
    }
    
    println(half1);
    
    q1 = median(half1);
    q2 = median(half2);
    
    return low + "," +
            q1 + "," +
            med + "," +
            q2 + "," +
            big;
    
}


println("analyzing "+order(data)+" which has "+data.length+" terms.");
println("mean = "+mean(data));
println("median = "+median(data));
println("range = "+range(data));
println("variance = "+variance(data));
println("standard deviation = "+standardDeviation(data));

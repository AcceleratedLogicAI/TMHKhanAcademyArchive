var groups = [];
var sorting = function(a, b) {
  return a - b;
};
var sortinga = function(a, b) {
  return a[1] - b[1];
};
var sortingfa = function(a, b) {
  return b[1] - a[1];
};
var sortingfb = function(a, b) {
  return b[0] - a[0];
};

function findInGroups(note) {
  for(var i = 0; i < groups.length; i++) {
    for(var j = 0; j < groups[i].length; j++) {
      if(groups[i][j] === note) {
        return [i, j];
      }
    }
  }
  return [-1, -1];
}


var distinct, frets = 5, unChartedNotes = [];
var maxNotes = 2;
function mergable(notes, a, b) {
  distinct = [];
  for(var i = 0; i < a.length; i++) {
    if(distinct.indexOf(notes[a[i]][1]) < 0) {
      distinct.push(notes[a[i]][1]);
    }
  }
  for(var i = 0; i < b.length; i++) {
    if(distinct.indexOf(notes[b[i]][1]) < 0) {
      distinct.push(notes[b[i]][1]);
    }
  }
  if(distinct.length > frets) {
    return false;
  }
  //println(distinct.length);
  return true;
}

// jshint ignore:start
var JSON = eval('JSON');
// jshint ignore:end
function chartNotesAtom(unChartedNotes, frets) {
  var chartedNotes = [];
  var gaps = [];
  for(var i = 1; i < unChartedNotes.length; i++) {
    gaps.push([i, unChartedNotes[i][0] - unChartedNotes[i - 1][0]]);
  }
  
  gaps.sort(sortinga);

  groups = [];

  for(var i = 0; i < gaps.length; i++) {
    var index = gaps[i][0];
    var group1 = findInGroups(index - 1)[0];
    var group2 = findInGroups(index)[0];
    if(group2 >= 0) {
      if(group1 >= 0) {
        if(mergable(unChartedNotes, groups[group1], groups[group2])) {
          groups[group1] = groups[group1].concat(groups[group2]);
          groups.splice(group2, 1);
        }
      } else {
        if(mergable(unChartedNotes, groups[group2], [index - 1])) {
          groups[group2].push(index - 1);
        } else {
          groups[groups.length] = [index - 1];
        }
      }
    } else if(group1 >= 0) {
      if(mergable(unChartedNotes, groups[group1], [index])) {
        groups[group1].push(index);
      } else {
        groups[groups.length] = [index];
      }
    } else {
      groups[groups.length] = [index - 1, index];
    }
  }

  distinct = [];

  for(var g = 0; g < groups.length; g++) {
    distinct.push([]);
    for(var i = 0; i < groups[g].length; i++) {
      if(distinct[g].indexOf(unChartedNotes[groups[g][i]][1]) < 0) {
        distinct[g].push(unChartedNotes[groups[g][i]][1]);
      }
    }
  }
  //if less than frets note range group, shift
  for(var g = 0; g < groups.length; g++) {
    var d = 0;
    var gd = 1;
    while(distinct[g].length < frets) {
      if(g - gd > 0 && d < groups[g - gd].length) {
        if(distinct[g].indexOf(unChartedNotes[groups[g - gd][groups[g - gd].length - 1 - d]][1]) < 0) {
          distinct[g].push(unChartedNotes[groups[g - gd][groups[g - gd].length - 1 - d]][1]);
        }
      }

      if(g + gd < groups.length - 1 && distinct[g].length < frets) {
        if(d < groups[g + gd].length) {
          if(distinct[g].indexOf(unChartedNotes[groups[g + gd][d]][1]) < 0) {
            distinct[g].push(unChartedNotes[groups[g + gd][d]][1]);
          }
        }
      }
      d++;
      if((g - gd < 0 || d >= groups[g - gd].length) && (g + gd >= groups.length - 2 || d >= groups[g + gd].length)) {
        gd++;
        d = 0;
      }
      if(g - gd < 0 && g + gd >= groups.length) {
        distinct[g].push(Infinity);
      }
    }
    distinct[g].sort(sorting);
  }

  for(var i = 0; i < unChartedNotes.length; i++) {
    var group = findInGroups(i);
    try {
      chartedNotes.push(distinct[group[0]].indexOf(unChartedNotes[groups[group[0]][group[1]]][1]));
    } catch (e) {
      println(e);
      println(i);
      println(group);
    }
  }

  //println(chartedNotes);
  groups.sort(sortinga);

  var lastMin = 0;
  //var lastMax = Math.max(...groups[0]);
  var maxvf = function(a, b) {
    return Math.max(a, b);
  };
  var lastMax = groups[0].reduce(maxvf);

// try and improve transitions
for(var i = 1; i < groups.length; i++) {
  var minv = lastMax + 1;
  //var max = Math.max(...groups[i]);
  var maxv = groups[i].reduce(maxvf);

  var realChange = Math.min(1, Math.max(-1, unChartedNotes[lastMax][1] - unChartedNotes[minv][1]));
  var crntChange = Math.min(1, Math.max(-1, chartedNotes[lastMax] - chartedNotes[minv]));

  var fixable = true;

  var chartedNotesBuffer = JSON.stringify(chartedNotes);

  clean:
    while(realChange !== crntChange && fixable) {
      realChange = Math.min(1, Math.max(-1, unChartedNotes[lastMax][1] - unChartedNotes[minv][1]));
      crntChange = Math.min(1, Math.max(-1, chartedNotes[lastMax] - chartedNotes[minv]));
      if(realChange === crntChange) {
        continue clean;
      }

      var bottomOut = false;
      var topOut = false;
      if(realChange < crntChange) {
        var extra = 0;
        for(var j = 0; j < frets + extra; j++) {
          if(chartedNotes[lastMax - j] === 0) {
            bottomOut = true;
          }
          if(chartedNotes[minv + j] === frets - 1) {
            topOut = true;
          }

          if((lastMax - j > 0 && chartedNotes[lastMax - j - 1] === chartedNotes[lastMax - j]) ||
            (lastMax + j + 1 < chartedNotes.length - 1 && chartedNotes[lastMax + j + 1] === chartedNotes[lastMax + j])) {
            extra++;
          }

          if(!bottomOut && lastMax - j >= 0 &&
            chartedNotes[lastMax - j - 1] + 1 !== chartedNotes[lastMax - j] &&
            chartedNotes[lastMax - j - 1] - 1 !== chartedNotes[lastMax - j] &&
            chartedNotes[lastMax - j - 1] !== chartedNotes[lastMax - j]) {
            for(var k = 0; k <= j; k++) {
              chartedNotes[lastMax - k]--;
            }
            continue clean;
          }
          if(!topOut && minv + j <= maxv &&
            chartedNotes[minv + j + 1] - 1 !== chartedNotes[minv + j] &&
            chartedNotes[minv + j + 1] + 1 !== chartedNotes[minv + j] &&
            chartedNotes[minv + j + 1] !== chartedNotes[minv + j]) {
            for(var k = 0; k <= j; k++) {
              chartedNotes[minv + k]++;
            }
            continue clean;
          }
        }
      }
      if(realChange > crntChange) {
        for(var j = 0; j < frets; j++) {
          if(chartedNotes[lastMax - j] === frets - 1) {
            bottomOut = true;
          }
          if(chartedNotes[minv + j] === 0) {
            topOut = true;
          }
          if(!bottomOut && lastMax - j >= 0 &&
            chartedNotes[lastMax - j - 1] - 1 !== chartedNotes[lastMax - j] &&
            chartedNotes[lastMax - j - 1] + 1 !== chartedNotes[lastMax - j] &&
            chartedNotes[lastMax - j - 1] !== chartedNotes[lastMax - j]) {
            for(var k = 0; k <= j; k++) {
              chartedNotes[lastMax - k]++;
            }
            continue clean;
          }
          if(!topOut && minv + j <= maxv &&
            chartedNotes[minv + j + 1] + 1 !== chartedNotes[minv + j] &&
            chartedNotes[minv + j + 1] - 1 !== chartedNotes[minv + j] &&
            chartedNotes[minv + j + 1] !== chartedNotes[minv + j]) {
            for(var k = 0; k <= j; k++) {
              chartedNotes[minv + k]--;
            }
            continue clean;
          }
        }
      }


      bottomOut = false;
      topOut = false;
      if((realChange === 0 || crntChange === 0) && realChange < crntChange) {
        for(var j = 0; j < frets; j++) {
          if(chartedNotes[lastMax - j] === 0) {
            bottomOut = true;
          }
          if(chartedNotes[minv + j] === frets - 1) {
            topOut = true;
          }
          if(!bottomOut && lastMax - j >= 0 &&
            chartedNotes[lastMax - j - 1] + 1 !== chartedNotes[lastMax - j] &&
            chartedNotes[lastMax - j - 1] !== chartedNotes[lastMax - j]) {
            for(var k = 0; k <= j; k++) {
              chartedNotes[lastMax - k]--;
            }
            continue clean;
          }
          if(!topOut && minv + j <= maxv &&
            chartedNotes[minv + j + 1] - 1 !== chartedNotes[minv + j] &&
            chartedNotes[minv + j + 1] !== chartedNotes[minv + j]) {
            for(var k = 0; k <= j; k++) {
              chartedNotes[minv + k]++;
            }
            continue clean;
          }
        }
      }
      if((realChange === 0 || crntChange === 0) && realChange > crntChange) {
        for(var j = 0; j < frets; j++) {
          if(chartedNotes[lastMax - j] === frets - 1) {
            bottomOut = true;
          }
          if(chartedNotes[minv + j] === 0) {
            topOut = true;
          }
          if(!bottomOut && lastMax - j >= 0 &&
            chartedNotes[lastMax - j - 1] - 1 !== chartedNotes[lastMax - j] &&
            chartedNotes[lastMax - j - 1] !== chartedNotes[lastMax - j]) {
            for(var k = 0; k <= j; k++) {
              chartedNotes[lastMax - k]++;
            }
            continue clean;
          }
          if(!topOut && minv + j <= maxv &&
            chartedNotes[minv + j + 1] + 1 !== chartedNotes[minv + j] &&
            chartedNotes[minv + j + 1] !== chartedNotes[minv + j]) {
            for(var k = 0; k <= j; k++) {
              chartedNotes[minv + k]--;
            }
            continue clean;
          }
        }
      }
      fixable = false;
    }

  if(realChange !== crntChange) {
    chartedNotes = JSON.parse(chartedNotesBuffer);
    if(realChange === 0) {
      var k = 1;
      var diffs = [0, 0];
      while(minv + k < chartedNotes.length && chartedNotes[minv + k] === chartedNotes[minv]) {
        k++;
      }
      diffs[0] = Math.abs(chartedNotes[minv] - chartedNotes[minv + k]);

      k = 0;
      while(lastMax - k >= 0 && chartedNotes[lastMax - k] === chartedNotes[lastMax]) {
        k++;
      }
      diffs[1] = Math.abs(chartedNotes[lastMax] - chartedNotes[lastMax - k]);

      k = 0;
      if(diffs[0] < diffs[1]) {
        var val = chartedNotes[minv];
        while(minv + k < chartedNotes.length && chartedNotes[minv + k] === val) {
          chartedNotes[minv + k] = chartedNotes[lastMax];
          k++;
        }
      } else {
        var val = chartedNotes[lastMax];
        while(lastMax - k >= 0 && chartedNotes[lastMax - k] === val) {
          chartedNotes[lastMax - k] = chartedNotes[minv];
          k++;
        }
      }
    }
  }

  lastMin = minv;
  lastMax = maxv;
}

  return chartedNotes;
}
var oneGroup;
var one;
function chartNotes(unChartedNotes, unChartedNotesOne, frets){
    one = chartNotesAtom(unChartedNotesOne, frets);

    oneGroup = groups.slice();
    var oneDistinct = distinct.slice();
    
    var ans = chartNotesAtom(unChartedNotes, frets);
    
    var tgroups = groups.slice();
    groups = oneGroup;
    function q(v){return unChartedNotes[v][1];}
    function a(v){return v.map(q);}
    //println(groups.map(a).join('\n'));
    var myGroups = groups.map(a);
    
    var j = 0;
    for(var i = 0; i < unChartedNotes.length; i++){
        while(unChartedNotesOne[j][0] < unChartedNotes[i][0]){
            j++;
        }
        while(i+1 < unChartedNotes.length && unChartedNotesOne[j][0] === unChartedNotes[i+1][0]){
            i++;
        }
        
        ans[i] = one[j];
        if(i>0&&unChartedNotes[i-1][0] === unChartedNotes[i][0]){
            //if(myGroups[findInGroups(i)[0]].indexOf(unChartedNotes[i-1])>=0){
                //ans[i-1] = groups
            //}
            //if(oneDistinct[findInGroups(j)[0]].indexOf(unChartedNotes[i][1]) >= 0){
                ans[i-1] = -1;//oneDistinct[findInGroups(j)[0]].indexOf(unChartedNotes[i][i-1]);
            //}
            /*
            else if(unChartedNotes[i][1]-unChartedNotes[i-1][1] < 5){
                ans[i-1] = Math.max(0, one[j]-1);
            }
            else{
                ans[i-1] = Math.max(0, one[j]-2);
            }
            if(ans[i] === ans[i-1]){
                if(ans[i]===0){ans[i]=1;}
                else{ans[i]=ans[i]-1;}
            }*/
        }
    }
    groups=tgroups;
    return ans;
}

var currentMidi = {
  tracks: [{
    "channel": 0,
    "controlChanges": {
      "7": [{
        "number": 7,
        "ticks": 0,
        "time": 0,
        "value": 0.7874015748031497
      }],
      "10": [{
        "number": 10,
        "ticks": 0,
        "time": 0,
        "value": 0.5039370078740157
      }],
      "91": [{
        "number": 91,
        "ticks": 0,
        "time": 0,
        "value": 0
      }],
      "93": [{
        "number": 93,
        "ticks": 0,
        "time": 0,
        "value": 0
      }],
      "121": [{
        "number": 121,
        "ticks": 0,
        "time": 0,
        "value": 0
      }]
    },
    "pitchBends": [],
    "instrument": {
      "family": "piano",
      "number": 0,
      "name": "acoustic grand piano",
      "percussion": false
    },
    "name": "Piano",
    "notes": [{
        "duration": 0.23645833333333333,
        "durationTicks": 227,
        "midi": 62,
        "name": "D4",
        "ticks": 0,
        "time": 0,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333333,
        "durationTicks": 227,
        "midi": 74,
        "name": "D5",
        "ticks": 0,
        "time": 0,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333333,
        "durationTicks": 227,
        "midi": 63,
        "name": "D#4",
        "ticks": 240,
        "time": 0.25,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333333,
        "durationTicks": 227,
        "midi": 75,
        "name": "D#5",
        "ticks": 240,
        "time": 0.25,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333337,
        "durationTicks": 455,
        "midi": 65,
        "name": "F4",
        "ticks": 480,
        "time": 0.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333337,
        "durationTicks": 455,
        "midi": 68,
        "name": "G#4",
        "ticks": 480,
        "time": 0.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333337,
        "durationTicks": 455,
        "midi": 77,
        "name": "F5",
        "ticks": 480,
        "time": 0.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333326,
        "durationTicks": 455,
        "midi": 65,
        "name": "F4",
        "ticks": 960,
        "time": 1,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333326,
        "durationTicks": 455,
        "midi": 68,
        "name": "G#4",
        "ticks": 960,
        "time": 1,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333326,
        "durationTicks": 455,
        "midi": 72,
        "name": "C5",
        "ticks": 960,
        "time": 1,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333326,
        "durationTicks": 455,
        "midi": 65,
        "name": "F4",
        "ticks": 1440,
        "time": 1.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333326,
        "durationTicks": 455,
        "midi": 68,
        "name": "G#4",
        "ticks": 1440,
        "time": 1.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333326,
        "durationTicks": 455,
        "midi": 72,
        "name": "C5",
        "ticks": 1440,
        "time": 1.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333335,
        "durationTicks": 455,
        "midi": 65,
        "name": "F4",
        "ticks": 1920,
        "time": 2,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333335,
        "durationTicks": 455,
        "midi": 68,
        "name": "G#4",
        "ticks": 1920,
        "time": 2,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333335,
        "durationTicks": 455,
        "midi": 72,
        "name": "C5",
        "ticks": 1920,
        "time": 2,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 77,
        "name": "F5",
        "ticks": 2400,
        "time": 2.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.9489583333333331,
        "durationTicks": 911,
        "midi": 65,
        "name": "F4",
        "ticks": 2400,
        "time": 2.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.9489583333333331,
        "durationTicks": 911,
        "midi": 68,
        "name": "G#4",
        "ticks": 2400,
        "time": 2.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333333,
        "durationTicks": 683,
        "midi": 72,
        "name": "C5",
        "ticks": 2640,
        "time": 2.75,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333335,
        "durationTicks": 455,
        "midi": 65,
        "name": "F4",
        "ticks": 3360,
        "time": 3.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333335,
        "durationTicks": 455,
        "midi": 68,
        "name": "G#4",
        "ticks": 3360,
        "time": 3.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333335,
        "durationTicks": 455,
        "midi": 72,
        "name": "C5",
        "ticks": 3360,
        "time": 3.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333304,
        "durationTicks": 455,
        "midi": 66,
        "name": "F#4",
        "ticks": 3840,
        "time": 4,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333304,
        "durationTicks": 455,
        "midi": 72,
        "name": "C5",
        "ticks": 3840,
        "time": 4,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333304,
        "durationTicks": 455,
        "midi": 74,
        "name": "D5",
        "ticks": 3840,
        "time": 4,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 67,
        "name": "G4",
        "ticks": 4320,
        "time": 4.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 75,
        "name": "D#5",
        "ticks": 4320,
        "time": 4.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333337,
        "durationTicks": 683,
        "midi": 67,
        "name": "G4",
        "ticks": 4560,
        "time": 4.75,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333337,
        "durationTicks": 683,
        "midi": 70,
        "name": "A#4",
        "ticks": 4560,
        "time": 4.75,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333304,
        "durationTicks": 455,
        "midi": 67,
        "name": "G4",
        "ticks": 5280,
        "time": 5.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333304,
        "durationTicks": 455,
        "midi": 70,
        "name": "A#4",
        "ticks": 5280,
        "time": 5.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333304,
        "durationTicks": 455,
        "midi": 66,
        "name": "F#4",
        "ticks": 5760,
        "time": 6,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333304,
        "durationTicks": 455,
        "midi": 72,
        "name": "C5",
        "ticks": 5760,
        "time": 6,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 67,
        "name": "G4",
        "ticks": 6240,
        "time": 6.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 75,
        "name": "D#5",
        "ticks": 6240,
        "time": 6.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333337,
        "durationTicks": 683,
        "midi": 67,
        "name": "G4",
        "ticks": 6480,
        "time": 6.75,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333337,
        "durationTicks": 683,
        "midi": 70,
        "name": "A#4",
        "ticks": 6480,
        "time": 6.75,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333304,
        "durationTicks": 455,
        "midi": 58,
        "name": "A#3",
        "ticks": 7200,
        "time": 7.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333304,
        "durationTicks": 455,
        "midi": 63,
        "name": "D#4",
        "ticks": 7200,
        "time": 7.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.47395833333333304,
        "durationTicks": 455,
        "midi": 70,
        "name": "A#4",
        "ticks": 7200,
        "time": 7.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 59,
        "name": "B3",
        "ticks": 7680,
        "time": 8,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 63,
        "name": "D#4",
        "ticks": 7680,
        "time": 8,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 71,
        "name": "B4",
        "ticks": 7680,
        "time": 8,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333329,
        "durationTicks": 683,
        "midi": 60,
        "name": "C4",
        "ticks": 8160,
        "time": 8.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333329,
        "durationTicks": 683,
        "midi": 63,
        "name": "D#4",
        "ticks": 8160,
        "time": 8.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333329,
        "durationTicks": 683,
        "midi": 69,
        "name": "A4",
        "ticks": 8160,
        "time": 8.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333329,
        "durationTicks": 683,
        "midi": 72,
        "name": "C5",
        "ticks": 8160,
        "time": 8.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 59,
        "name": "B3",
        "ticks": 8880,
        "time": 9.25,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 63,
        "name": "D#4",
        "ticks": 8880,
        "time": 9.25,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 69,
        "name": "A4",
        "ticks": 8880,
        "time": 9.25,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 71,
        "name": "B4",
        "ticks": 8880,
        "time": 9.25,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 60,
        "name": "C4",
        "ticks": 9120,
        "time": 9.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 63,
        "name": "D#4",
        "ticks": 9120,
        "time": 9.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 69,
        "name": "A4",
        "ticks": 9120,
        "time": 9.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 72,
        "name": "C5",
        "ticks": 9120,
        "time": 9.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 63,
        "name": "D#4",
        "ticks": 9600,
        "time": 10,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 69,
        "name": "A4",
        "ticks": 9600,
        "time": 10,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 73,
        "name": "C#5",
        "ticks": 9600,
        "time": 10,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333329,
        "durationTicks": 683,
        "midi": 65,
        "name": "F4",
        "ticks": 10080,
        "time": 10.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333329,
        "durationTicks": 683,
        "midi": 68,
        "name": "G#4",
        "ticks": 10080,
        "time": 10.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.7114583333333329,
        "durationTicks": 683,
        "midi": 74,
        "name": "D5",
        "ticks": 10080,
        "time": 10.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 65,
        "name": "F4",
        "ticks": 10800,
        "time": 11.25,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 68,
        "name": "G#4",
        "ticks": 10800,
        "time": 11.25,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.23645833333333321,
        "durationTicks": 227,
        "midi": 73,
        "name": "C#5",
        "ticks": 10800,
        "time": 11.25,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 65,
        "name": "F4",
        "ticks": 11040,
        "time": 11.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 68,
        "name": "G#4",
        "ticks": 11040,
        "time": 11.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 74,
        "name": "D5",
        "ticks": 11040,
        "time": 11.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 65,
        "name": "F4",
        "ticks": 11520,
        "time": 12,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 68,
        "name": "G#4",
        "ticks": 11520,
        "time": 12,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 70,
        "name": "A#4",
        "ticks": 11520,
        "time": 12,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 63,
        "name": "D#4",
        "ticks": 12000,
        "time": 12.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 67,
        "name": "G4",
        "ticks": 12000,
        "time": 12.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4739583333333339,
        "durationTicks": 455,
        "midi": 75,
        "name": "D#5",
        "ticks": 12000,
        "time": 12.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.2489583333333325,
        "durationTicks": 239,
        "midi": 69,
        "name": "A4",
        "ticks": 12480,
        "time": 13,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.2489583333333325,
        "durationTicks": 239,
        "midi": 70,
        "name": "A#4",
        "ticks": 12720,
        "time": 13.25,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.2489583333333325,
        "durationTicks": 239,
        "midi": 71,
        "name": "B4",
        "ticks": 12960,
        "time": 13.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.2489583333333325,
        "durationTicks": 239,
        "midi": 72,
        "name": "C5",
        "ticks": 13200,
        "time": 13.75,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.2489583333333325,
        "durationTicks": 239,
        "midi": 73,
        "name": "C#5",
        "ticks": 13440,
        "time": 14,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.2489583333333325,
        "durationTicks": 239,
        "midi": 74,
        "name": "D5",
        "ticks": 13680,
        "time": 14.25,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.9489583333333336,
        "durationTicks": 911,
        "midi": 75,
        "name": "D#5",
        "ticks": 13920,
        "time": 14.5,
        "velocity": 0.7086614173228346
      },
      {
        "duration": 0.4989583333333325,
        "durationTicks": 479,
        "midi": 75,
        "name": "D#5",
        "ticks": 14880,
        "time": 15.5,
        "velocity": 1
      },
      {
        "duration": 0.4989583333333325,
        "durationTicks": 479,
        "midi": 79,
        "name": "G5",
        "ticks": 14880,
        "time": 15.5,
        "velocity": 1
      },
      {
        "duration": 0.4989583333333325,
        "durationTicks": 479,
        "midi": 87,
        "name": "D#6",
        "ticks": 14880,
        "time": 15.5,
        "velocity": 1
      }
    ],
    "endOfTrackTicks": 15360
  }]
};
var settings = {
  tracks: [true]
};

var patternLength = 4;
var measure = [];
var groups = [];
var preview = {
  scale: 2,
  speed: 32,
  ppq: 480,
  time: 0.15700000000000008,
  leadingSeconds: 4
};
var minimumSustain = 1;

var Min = Infinity;
var Max = 0;

var distinctNotes = [];
var songLength = 0;
for(var i = 0; i < currentMidi.tracks.length; i++) {
  if(settings.tracks[i]) {
    for(var note = 0; note < currentMidi.tracks[i].notes.length; note++) {
      var midValue = currentMidi.tracks[i].notes[note].hasOwnProperty('altmidi') ? currentMidi.tracks[i].notes[note].altmidi : currentMidi.tracks[i].notes[note].midi;
      if(distinctNotes.indexOf(midValue) < 0) {
        distinctNotes.push(midValue);
      }
      if(currentMidi.tracks[i].notes[note].ticks > songLength) {
        songLength = currentMidi.tracks[i].notes[note].ticks;
      }
    }
  }
}
distinctNotes.sort(sorting);

unChartedNotes = [];
var notesString = '';
for(var i = 0; i < currentMidi.tracks.length; i++) {
  if(settings.tracks[i]) {
    for(var note = 0; note < currentMidi.tracks[i].notes.length; note++) {
      unChartedNotes.push([
        currentMidi.tracks[i].notes[note].ticks, //0
        distinctNotes.indexOf(currentMidi.tracks[i].notes[note].hasOwnProperty('altmidi') ? currentMidi.tracks[i].notes[note].altmidi : currentMidi.tracks[i].notes[note].midi), //1
        currentMidi.tracks[i].notes[note].durationTicks / preview.ppq <= minimumSustain ? 0 : currentMidi.tracks[i].notes[note].durationTicks, //2
        currentMidi.tracks[i].notes[note].time, //3
        currentMidi.tracks[i].notes[note].name, //4
        currentMidi.tracks[i].notes[note].velocity, //5
        currentMidi.tracks[i].notes[note].duration, //6
        currentMidi.tracks[i].notes[note].durationTicks, //7
        currentMidi.tracks[i].notes[note].midi, //8
        i, //9
        note //10
      ]);
      if(currentMidi.tracks[i].notes[note].ticks > songLength) {
        songLength = currentMidi.tracks[i].notes[note].ticks;
      }
    }
  }
}

var uns = function(a, b) {
  return a[0] + a[8] / 128 - b[0] - b[8] / 128;
};

unChartedNotes.sort(uns);
for(var i = 1; i < unChartedNotes.length; i++) {
  if(unChartedNotes[i - 1][0] === unChartedNotes[i][0] && unChartedNotes[i - 1][8] === unChartedNotes[i][8]) {
    unChartedNotes[i - 1][2] = max(unChartedNotes[i - 1][2], unChartedNotes[i][2]);
    unChartedNotes[i - 1][5] = max(unChartedNotes[i - 1][5], unChartedNotes[i][5]);
    unChartedNotes[i - 1][6] = max(unChartedNotes[i - 1][6], unChartedNotes[i][6]);
    unChartedNotes[i - 1][7] = max(unChartedNotes[i - 1][7], unChartedNotes[i][7]);
    unChartedNotes.splice(i, 1);
    i--;
  }
}

for(var i = 0; i < unChartedNotes.length - 1; i++) {
  if(unChartedNotes[i][0] === unChartedNotes[i + 1][0] && unChartedNotes[i][1] === unChartedNotes[i + 1][1]) {
    if(unChartedNotes[i][1] < unChartedNotes[i + 1][1]) {
      unChartedNotes.splice(i, 1);
    } else {
      unChartedNotes.splice(i + 1, 1);
    }
    i--;
  }
}

var unChartedNotesOne = unChartedNotes.slice();

for(var i = 0; i < unChartedNotesOne.length - 1; i++) {
  var notes = [
    [i, unChartedNotesOne[i][1]]
  ];
  while(i < unChartedNotesOne.length - 1 && unChartedNotesOne[i][0] === unChartedNotesOne[i + 1][0]) {
    i++;
    notes.push([i, unChartedNotesOne[i][1]]);
  }
  if(notes.length > 1) {
    notes.sort(sortingfa);
    for(var j = 0; j < 1; j++) {
      notes.splice(0, 1);
    }
    notes.sort(sortingfb);
    for(var j = 0; j < notes.length; j++) {
      unChartedNotesOne.splice(notes[j][0], 1);
      if(notes[j][0] <= i) {
        i--;
      }
    }
  }
}
for(var i = 0; i < unChartedNotes.length - 1; i++) {
  var notes = [
    [i, unChartedNotes[i][1]]
  ];
  while(i < unChartedNotes.length - 1 && unChartedNotes[i][0] === unChartedNotes[i + 1][0]) {
    i++;
    notes.push([i, unChartedNotes[i][1]]);
  }
  if(notes.length > maxNotes) {
    notes.sort(sortingfa);
    for(var j = 0; j < maxNotes; j++) {
      notes.splice(0, 1);
    }
    notes.sort(sortingfb);
    for(var j = 0; j < notes.length; j++) {
      unChartedNotes.splice(notes[j][0], 1);
      if(notes[j][0] <= i) {
        i--;
      }
    }
  }
}

var chartedNotes = chartNotes(unChartedNotes, unChartedNotesOne, frets);

var cls = [color(255, 0, 0), color(255, 128, 0), color(220, 220, 0), color(0, 200, 0), color(0, 100, 200), color(200, 0, 255), color(0)];

//println(chartedNotes);

//println(currentMidi.tracks[0].notes);

var sc = 1 / 8;
draw = function() {
  background(255);

  stroke(128);
  pushMatrix();
  scale(1, -1);
  translate(0, -600 - mouseY * 10 + 200);
  strokeWeight(9);
  for(var i = 0; i < unChartedNotes.length; i++) {
    if(i > 0) {
      strokeWeight(1);
      //line(50+(unChartedNotes[i-1][1])*35,track.notes[i-1].ticks*sc,50+(unChartedNotes[i][1])*35,track.notes[i].ticks*sc);
    }
    strokeWeight(9);
    point(150 + (unChartedNotes[i][1]) * 15, currentMidi.tracks[0].notes[unChartedNotes[i][10]].ticks * sc);
    //println(i+': '+track.notes[i].midi+'\n');
  }
  popMatrix();

  pushMatrix();
  scale(1, -1);
  translate(0, -600 - mouseY * 10 + 200);
  strokeWeight(1);
  stroke(0);
  for(var i = 0; i < 5; i++) {
    line(50 + i * 15, 0, 50 + i * 15, 7000);
  }
  for(var i = 0; i < 50; i++) {
    line(150 + i * 15, 0, 150 + i * 15, 7000);
  }
  for(var i = 0; i < 7000; i += preview.ppq * sc * patternLength) {
    line(0, i, 600, i);
  }
  strokeWeight(9);
  for(var i = 0; i < unChartedNotes.length; i++) {
    stroke(255, 0, 0);
    if(i > 0) {
      strokeWeight(1);
      //line(50+(chartedNotes[i-1])*35,track.notes[i-1].ticks*sc,50+(chartedNotes[i])*35,track.notes[i].ticks*sc);
    }
    stroke(0);
    //stroke(cls[findInGroups(i)[0] % 7]);
    strokeWeight(9);
    point(50 + (chartedNotes[i]) * 15, currentMidi.tracks[0].notes[unChartedNotes[i][10]].ticks * sc);
    //println(i+': '+track.notes[i].midi+'\n');
  }
  var t = groups.slice();
  groups = oneGroup;
  for(var i = 0; i < unChartedNotesOne.length; i++) {
    stroke(255, 0, 0);
    if(i > 0) {
      strokeWeight(1);
    }
    stroke(cls[findInGroups(i)[0] % 7]);
    strokeWeight(9);
    point(50 + (one[i]) * 15, currentMidi.tracks[0].notes[unChartedNotesOne[i][10]].ticks * sc);
  }
  groups = t;
  popMatrix();
};
//*/

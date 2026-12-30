// Press a character on keyboard (case sensitive) to jump to that letter! Or use the Grid View/Select button

// To see it in use without editor...
// https://www.khanacademy.org/computer-programming/dialogue-box/4850336374636544
// To save your new characters, press the print all button, copy all text from the terminal, paste into the 'data' array below, replacing the old data. 

/*** DATA/FUNCTIONS REQUIRED TO DRAW FONTS OUTSIDE THIS PROGRAM *****/
// This is the pixel data for the 62 alpha numeric characters, plus 22 symbols.
// To render the characters all that is required is this data and the GlyphRenderer function, and the function to convert between characters and indicies.
// -1048577,-3933213,
// 1111630872,202514721,
var data = [
1514284056,405029466,134744190,405293064,1010843774,1010975234,37896764,1010958908,2114455560,1078478920,37896764,2118139964,1648509500,1010843740,135270416,2118271492,1111638588,471999038,973210172,1010975302,2118271719,1013334594,564240894,-64871874,-2134818244,1011007872,-1044266372,2093138369,606118399,-6216644,606085232,-6183876,-1904065988,1010991232,1042424439,1998725666,134752830,1042941960,-2105392072,-33422846,1615874116,1145325648,539042111,2015371296,-1987475063,-861234807,1246118631,-415079854,1094787612,472006977,1650213088,-664518078,1109661703,405029442,2119192035,-62766783,956383804,505495630,269488184,-23948784,1111630872,-415088062,605295628,-415088094,-1986417972,-913733239,137642727,-415096300,336070684,-415088094,270615039,-8223736,505562682,15426,1682195576,4210776,1077953592,14404,1279542332,263220,1115570238,15426,1881153568,14368,939803704,3818564,1682195524,4210776,269488184,1048624,67388472,262172,674244644,8228,269488184,12304,-1987475063,48077,1145324612,22628,1111630872,1582146,1148731456,5792836,572391938,1713698,1077952576,23650,939803704,14400,269489180,1052732,1145324606,68,572789784,16962,1229539711,219,336081986,16930,436471856,8738,135275644,31812,402659352,404232216,0,1819026432,620709960,303234852,1006926864,540192,271009159,-509418488,1250200690,943998009,0,269488128,269486086,101191696,134746208,1611663368,1998334537,4794908,1040713728,2056,4144,0,2113929216,126,12336,0,270540864,67635216,1579008,6168,530432,6168,537921540,264208,8289792,32382,67637280,2101256,134742024,471998980,-1430486658,8159930
    ];

// renders 8x8 fonts, at x,y, with scale factor. 0 = 8 pixels, 1 = 16, 2 = 32
function GlyphRenderer(data, x, y, sf) {
    if (sf === undefined || isNaN(sf) || sf < 0) { sf = 0; }
    pushMatrix();
    translate(x, y);
    scale(pow(2, sf));
    for (var i = 0; i < 32; ++i) {
        // high
        if (data.high & 1 <<(31-i) ) {
            point(i%8, (i/8)|0);
        }
        // low
        if (data.low & 1 <<(31-i) ) {
            point(i%8, (i/8)|0 + 4);
        }
    }
    popMatrix();
}

// takes a char as argument, returns the index in the character array of that letter. 0 = 0, A = 10, a = 36 etc, returns -1 if not valid character
function charToIndex(char) {
    var uni = char.charCodeAt(0); 
    if (uni >= 48 && uni <= 57) {
        return uni - 48;    
    } else if (uni >= 65 && uni <= 90) {
        return uni - 65 + 10;
    } else if (uni >= 97 && uni <= 122) {
        return uni - 97 + 26 + 10;    
    } else if (uni >= 33 && uni <= 47) {
        return uni - 33 + 26 + 26 + 10;    
    } else if (uni >= 58 && uni <= 64) {
        return uni - 58 + 26 + 26 + 10 + 15;    
    }
    return -1;
}
/*************************************************************************/

// An alternative font
var serif8 =  [
1514284056,405029466,134744190,405293064,1010843774,1010975234,37896764,1010958908,2114455560,1078478920,37896764,2118139964,1648509500,1010843740,135270416,2118271492,1111638588,471999038,973210172,1010975302,2118271719,1013334594,564240894,-64871874,-2134818244,1011007872,-1044266372,2093138369,606118399,-6216644,606085232,-6183876,-1904065988,1010991232,1042424439,1998725666,134752830,1042941960,-2105392072,-33422846,1615874116,1145325648,539042111,2015371296,-1987475063,-861234807,1246118631,-415079854,1094787612,472006977,1650213088,-664518078,1109661703,405029442,2119192035,-62766783,956383804,505495630,269488184,-23948784,1111630872,-415088062,605295628,-415088094,-1986417972,-913733239,137642727,-415096300,336070684,-415088094,270615039,-8223736,505562682,15426,1682195576,4210776,1077953592,14404,1279542332,263220,1115570238,15426,1881153568,14368,939803704,3818564,1682195524,4210776,269488184,1048624,67388472,262172,674244644,8228,269488184,12304,-1987475063,48077,1145324612,22628,1111630872,1582146,1148731456,5792836,572391938,1713698,1077952576,23650,939803704,14400,269489180,1052732,1145324606,68,572789784,16962,1229539711,219,336081986,16930,436471856,8738,135275644,31812,402659352,404232216,0,1819026432,620709960,303234852,1006926864,540192,271009159,-509418488,1250200690,943998009,0,269488128,269486086,101191696,134746208,1611663368,1998334537,4794908,1040713728,2056,4144,0,2113929216,126,12336,0,270540864,67635216,1579008,6168,530432,6168,537921540,264208,8289792,32382,67637280,2101256,134742024,471998980,-1430486658,8159930
]; 
var squareFont = [
707928638,4071974,134744072,530488,135274558,1843716,1040319038,4063746,1040450564,2368548,1006764604,4071456,1042424382,4071456,135270416,4063748,1042424382,4071970,1040319038,4071970,1042424354,4071970,1042424382,3941412,538976318,4071456,572663356,3941922,1008738366,4071456,1008738336,4071456,639771198,4071456,1042424354,2236962,134744126,4065288,69477436,4064260,1042556450,2236962,539107902,2105376,707404322,4074026,707142178,2236978,572662334,4071970,1042292768,4071970,574490638,4071970,1042818082,4071970,1040319038,4071456,134744072,4065288,572662334,2236962,606873656,2236966,707406398,2236962,135537186,2236948,1040319038,2236962,135274558,4063748,137898044,56,540812348,32,1008738364,0,137898044,8,674766908,56,270012432,28,674760760,60,540551208,32,1052688,16,526360,8,942160932,32,134744072,24,707404322,62,1009001508,0,1009001532,0,337383440,60,674760716,56,470814736,16,540804156,60,1007686684,16,606348350,36,640432176,34,573188670,34,605558820,36,470025244,20,135274552,56,402659352,404232216,0,1819026432,620709960,303234852,1006926864,540192,271009159,-509418488,1250200690,943998009,0,943200256,269488158,504369168,134744184,2013792264,1796483592,535060,1040713728,2056,4144,0,2113929216,126,12336,0,270540864,67635216,1579008,6168,530432,6168,537921540,264208,8289792,32382,67637280,2101256,134742024,471998980,-1430486658,8159930
]; 
var magneto = [
    1111630872,202514721,134744072,470025220,204488958,946102786,107045182,2130838536,1157564424,846340644,130279036,2137014398,1329799740,102244390,1058549856,2139194118,1115849848,236003710,1040980000,505635682,2144522850,67766802,-429694082,-33344714,-1061101441,1047969984,828531832,-66965199,-1061134273,1042681968,1846071536,1065321640,-966378484,506684352,1070896228,134877714,67373176,1061261938,134768752,1061479524,2029578446,-248372120,811655423,236526395,1841926803,-1068478101,1549552840,657929268,1664497180,-58313117,880304352,-66897613,991085823,472269659,2119748807,-66964895,149193848,522396432,134779120,2139399400,1094795836,-500750559,842284056,-231262415,-1431681980,-917923414,405062851,-1021107176,624493374,-237825243,1871218800,2131180560,-959514880,32454,1742863872,808466031,1279278848,64572,-859015424,101072454,-826245376,15974,810043504,202964856,1713318936,65331,-554244352,1616928966,405814784,202113048,408469088,202113036,-824772864,1617060452,1623260160,808464480,-611151104,46811,-862413312,39148,1819031552,15976,1718419392,65074,1277959948,15942,741084672,6323750,739015680,1587216,538983936,1060988,-858982656,26214,1748506624,51140,-690553856,60203,405554688,26168,1820077628,13926,811630080,31768,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213,-1048577,-3933213
    ];

// 8 x 8 editor grid. IT looks like we cant do simple 64 bit integer bitwise, since only 54 bits can be represented precisely. So we need two integers per character
var mono = createFont("monospace", 10);
var smallFont = createFont("serif", 14);
var largeFont = createFont("monospace", 40);
var lmbDown = false;

function Button(name, func, x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.name = name;
    this.func = func;
    this.mouseOver = false;
    this.butDown = false;
    this.active = true; // check click
    this.disabled = false; // greyed out;
    this.display = true;
    this.once = false;
    this.fill = color(200, 200, 200);
    this.mOverFill = color(168, 168, 168);
    this.pressFill = color(115, 109, 109);
}
Button.prototype.action = function() {
    if (this.func) {
        this.func(this.name);
    }
};
Button.prototype.checkPoint = function(x, y) {
    if (this.x > x || this.x + this.w < x) {
        return false; 
    }
    if (this.y > y || this.y + this.h < y) {
        return false;
    }
    return true;    
};
Button.prototype.checkMouseover = function() {
    if (this.checkPoint(mouseX, mouseY)) {
        this.mouseOver = true;  
    }
};
Button.prototype.checkInteraction = function() {
    if (!this.once) {
        
        if (lmbDown) {
            this.once = true;
            if (this.checkPoint(mouseX, mouseY)) {
                this.butDown = true;
            } else {
                this.butDown = false;
            }
        } 
    }
};
Button.prototype.checkRelease = function() {
    if (!lmbDown) {
        this.once = false;
        if (this.butDown && this.checkPoint(mouseX, mouseY)) {
            this.action();     
        } 
        this.butDown = false;
    }
};
Button.prototype.reset = function() {
    this.mouseOver = false;
};
Button.prototype.run = function() {
    if (this.active) {
        this.checkMouseover();
        this.checkRelease();
        this.checkInteraction();
        this.draw();
    }
    this.reset();
};
Button.prototype.draw = function() {
    if (this.mouseOver) {
        if (lmbDown) {
            fill(this.pressFill);
        } else {
            fill(this.mOverFill);
        }
    } else {
        fill(this.fill);
    }
    stroke(0);
    rect(this.x, this.y, this.w, this.h);
    textAlign(CENTER, CENTER);
    fill(0);
    textFont(smallFont);
    text(this.name, this.x+5, this.y+5, this.w-10, this.h-10);
};

// Editor grid
function Grid() {
    
    this.undoStack = [];
    this.redoStack = [];
    this.maxUndo = 50;
    this.curUndo = 0;
   
    this.dataL = 0;
    this.dataH = 0;
    this.cellSize = 32;
    this.w = this.cellSize * 8;
    this.x = (width - this.w)/2;
    this.y = (height - this.w)/2;
    this.once = false;
    
    this.TOGGLEMODE = 0;
    this.PAINTMODE = 1;
    this.ERASEMODE = 2;
    this.mode = this.TOGGLEMODE;
    
    this.painting = false;
    this.tempState = null; // used to store before state
    this.drawGridlines = true;
    
    this.cellToggleMode = function() { this.mode = this.TOGGLEMODE; };
    this.paintMode = function() { this.mode = this.PAINTMODE; };
    this.eraseMode = function() { this.mode = this.ERASEMODE; };
    
    this.toggleGridlines = function () { this.drawGridlines = !this.drawGridlines; };
    
    this.undo = function() {
        if (this.undoStack.length) {
            
            this.redoStack.push(this.getData());
            this.setData(this.undoStack.pop());
            ++this.curUndo;
        } 
    };
    
    this.redo = function() {
        if (this.curUndo) {
           
            this.undoStack.push(this.getData());
            this.setData(this.redoStack.pop());
            --this.curUndo;
        }
    };
    
    this.saveState = function(data) {
        
        if (this.undoStack.length >= this.maxUndo) {
            this.undoStack.splice(0, 1);
        } 
        this.undoStack.push(data);
        this.redoStack = [];
        this.curUndo = 0;
        //println(this.undoStack.length+" items on undo stack");
    };
    
    this.resetStates = function() {
        this.curUndo = 0;
        this.undoStack = [];
        this.redoStack = [];
    };
}
Grid.prototype.setData = function(data) {
    // can we check width of data? 
    this.dataL = data.low;
    this.dataH = data.high;
};
Grid.prototype.getData = function() {
    return { low:this.dataL, high:this.dataH };
};
Grid.prototype.draw = function() {
    if (this.drawGridlines) {
        stroke(0);
        strokeWeight(1);
    } else {
        noStroke();    
    }
    // highbits
    for (var i = 0; i < 32; ++i) {
        if ( this.dataH & 1 <<(31-i)) {
            fill(0);
        } else {
            fill(255);
        }
        rect(
            (i % 8) * this.cellSize + this.x, 
            floor(i / 8) * this.cellSize + this.y, 
            this.cellSize, 
            this.cellSize
        );    
    }
    // low bits
    for (var i = 0; i < 32; ++i) {
        if ( this.dataL & 1 <<(31-i)) {
            fill(0);
        } else {
            fill(255);
        }
        rect(
            (i % 8) * this.cellSize + this.x, 
            floor(i / 8) * this.cellSize + this.y + (4*this.cellSize), 
            this.cellSize, 
            this.cellSize
        );    
    }
};
Grid.prototype.toGridRef = function(x, y) {
    // subtract left and top edge
    
    var r, c;
    var ox = x - this.x;
    var oy = y - this.y;
    
    r = oy / this.cellSize | 0;
    c = ox / this.cellSize | 0;
    
    return {row:r, col:c};
};
Grid.prototype.gridRefToBit = function(ref) {
    return 31 - ((ref.row%4) * 8 + ref.col);    
};
Grid.prototype.checkInteraction = function() {
    
    if (this.mode === this.TOGGLEMODE) {
        if (!this.once) {
            if (lmbDown) {
                var data = this.getData();
                this.once = true;
                if (mouseX > this.x && mouseX < this.x + this.w && mouseY > this.y && mouseY < this.y + this.w) {
                    var ref = this.toGridRef(mouseX, mouseY);
                    
                    // get mask for int
                    var basemask = (1 << this.gridRefToBit(ref));

                    // flip bit in high int
                    if (ref.row < 4) {
                        
                        this.dataH =   this.dataH ^ basemask;
                    } else { // flip bit in low int
                        this.dataL =   this.dataL ^ basemask;
                    }
                    
                    this.saveState(data);
                }
            }
        }    
    } else {
        if (lmbDown) {
            
            if (mouseX > this.x && mouseX < this.x + this.w && mouseY > this.y && mouseY < this.y + this.w) {
                if (!this.painting) {
                    this.painting = true;
                    this.tempState = this.getData();
                }
                var ref = this.toGridRef(mouseX, mouseY);
                
                var basemask = (1 << this.gridRefToBit(ref));
                
                // flip bit in high int
                if (ref.row < 4) {
                    var step = (~basemask) & this.dataH;
                    if (this.mode === this.PAINTMODE) {
                        step = step | basemask;    
                    }
                    this.dataH = step;
                } else { // flip bit in low int
                    var step = (~basemask) & this.dataL;
                    if (this.mode === this.PAINTMODE) {
                        step = step | basemask;    
                    }
                    this.dataL = step;
                }              
            }
        }
    }
};
Grid.prototype.checkRelease = function() {
    if (!lmbDown) {
        this.once = false;
        if (this.butDown && this.checkPoint(mouseX, mouseY)) {
            this.action();     
        } 
        this.butDown = false;
        
        if (this.painting) {
            this.painting = false;
            this.saveState(this.tempState);
            this.tempState = null;
        }
    }
};

function indexToChar(idx) {
    if (idx < 10) {
        return String.fromCharCode(48 + idx);    
    } else if (idx < 36) {
        return String.fromCharCode(65-10+idx);    
    } else if (idx < 62) {
        return String.fromCharCode(97-36+idx);
    } else if (idx < 77) {
        return String.fromCharCode(33-62+idx);
    } else {
        return String.fromCharCode(58-77+idx);    
    }
}

function Main() {
    this.clipboard = null;
    this.grid = new Grid();
    
    this.currentChar = 10;
    this.MAX_IDX = 83; // 84 characters
    this.chars = [];
    var empty = function() {this.low= -1048577; this.high=-3933213;};
    for (var i = 0; i <= this.MAX_IDX; ++i) {
        this.chars[i] = new empty();   // new is needed here, as otherwise each object in the array is just a pointer to a single char.
    }
    
    this.undo = function() {
        this.grid.undo();
    };
    this.redo = function() {
        this.grid.redo();
    };
    this.greyButtons = function() {
        this.selectToggleModeButton.fill = color(200);
        this.selectPaintModeButton.fill = color(200);
        this.selectEraseModeButton.fill = color(200);
    };
    this.storeCurrent = function() {
        var data = this.grid.getData();
        this.chars[this.currentChar] =  { low:data.low, high:data.high };  
    };
    this.loadCurrent = function() {
        var data = this.chars[this.currentChar];
        this.grid.setData(data);
    };
    this.decCurrentChar = function() {
        this.storeCurrent();
        if (this.currentChar > 0) {
            --this.currentChar;    
            this.loadCurrent();
            this.grid.resetStates();
        }
    };
    this.incCurrentChar = function() {
        this.storeCurrent();
        if (this.currentChar < this.MAX_IDX) {
            ++this.currentChar;    
            this.loadCurrent();
            this.grid.resetStates();
        }
    };
    this.printGridData = function() {
        var d= this.grid.getData();
        println(d.low + ", " + (d.high));    
    };
    this.printAll = function() {
        this.storeCurrent();
        var a = [];
        for (var i = 0; i < 84; ++i) {
            a.push(this.chars[i].low);    
            a.push(this.chars[i].high);    
        }
        println("");
        println("");
        println(a);
    };
    this.cellToggleMode = function() {
        this.grid.cellToggleMode();
        this.greyButtons();
        this.selectToggleModeButton.fill = color(0, 255, 0);
        this.selectToggleModeButton.mOverFill = color(0, 212, 18);
        this.selectToggleModeButton.pressFill = color(0, 166, 11);
    };
    this.paintMode = function() {
        this.grid.paintMode();
        this.greyButtons();
        this.selectPaintModeButton.fill = color(0, 255, 0);
        this.selectPaintModeButton.mOverFill = color(0, 212, 18);
        this.selectPaintModeButton.pressFill = color(0, 166, 11);
    };
    this.eraseMode = function() {
        this.grid.eraseMode();
        this.greyButtons();
        this.selectEraseModeButton.fill = color(0, 255, 0);
        this.selectEraseModeButton.mOverFill = color(0, 212, 18);
        this.selectEraseModeButton.pressFill = color(0, 166, 11);
    };
    this.allClear = function() {
        this.grid.saveState(this.grid.getData());
        this.grid.setData({low:0, high:0});  
    };
    this.allFill = function() {
        this.grid.saveState(this.grid.getData());
        this.grid.setData({low:0xffffffff, high:0xffffffff});  
    };
    this.gridToggle = function() {
        this.gridView = !this.gridView;
        if (this.gridView) {
            this.storeCurrent();
        }
    };
    this.copy = function() {
        this.clipboard = this.grid.getData();
    };
    this.paste = function() {
        if (this.clipboard) { 
            this.grid.saveState(this.grid.getData());
            this.grid.setData(this.clipboard); }
    };
    
    // prints all chars in C format 2d byte array
    // having issues with numbers being interpreted as negative...
    this.binFix = function(string) {
        if (string.length % 8 === 0) {
            return string;    
        }
        
        var nr = 8 - (string.length % 8);
        
        var output = "";
        for (var i = 0; i < nr; ++i) {output += "0";}
        output += string;
        return output;
    };
    this.printAlt = function() {
        var string = "byte characters[84][8] = { ";
        var tmpl = "";
        var tmpd = "";
        // convert each letter into individual bytes
        // data.length/2   11=B
        for (var i = 0; i < data.length/2; ++i) { 
            
            tmpl = "{";
            
            var low = this.chars[i].low;    // Lower 4 rows
            var high = this.chars[i].high;  // Upper 4 rows

            for (var j = 0; j < 4; ++j) {
                var mask = 255 << (3 - j) * 8;
                var row =  mask & high; 
                var r2 = (row >> (3 - j) * 8) & 255;
                // convert to binary
                tmpd = "B";
                tmpd += this.binFix(r2.toString(2));
                tmpd += ", ";
                tmpl += tmpd;
            }
            
            for (var j = 0; j < 4; ++j) {
                var mask = 255 << (3 - j) * 8;
                var row =  mask & low; 
                var r2 = (row >> (3 - j) * 8) & 255;
                // convert to binary
                tmpd = "B";
                tmpd += this.binFix(r2.toString(2));
                tmpd += ", ";
                tmpl += tmpd;
            }
            
            tmpl += "}, ";
            string += tmpl;
        }
        
        string += "};";
        println(string);
        
    };
    
    this.undoButton = new Button("Undo", this.undo.bind(this), 4, 128, 50, 40);
    this.redoButton = new Button("Redo", this.redo.bind(this), 63, 128, 50, 40);
    this.copyButton = new Button("Copy", this.copy.bind(this), 4, 182, 50, 40);
    this.pasteButton = new Button("Paste", this.paste.bind(this), 63, 182, 50, 40);
    this.toggleGridlinesButton = new Button("Toggle Gridlines", this.grid.toggleGridlines.bind(this.grid), 4, 236, 110, 40);
    this.activateGridViewButton = new Button("Grid View/Select", this.gridToggle.bind(this), 4, 290, 110, 40);
    this.deactivateGridViewButton = new Button("Return", this.gridToggle.bind(this), 4, 350, 109, 40);
    this.decButton = new Button("Previous", this.decCurrentChar.bind(this), 4, 344, 90, 40);
    this.incButton = new Button("Next", this.incCurrentChar.bind(this), 103, 344, 90, 40);
    this.printGridButton = new Button("Print Grid", this.printGridData.bind(this), 203, 344, 90, 40);
    this.printAllButton = new Button("Print All", this.printAll.bind(this), 302, 344, 90, 40);
    this.printAltButton = new Button("Print Alt.", this.printAlt.bind(this), 402, 344, 90, 40);
    this.selectToggleModeButton = new Button("Cell Toggle", this.cellToggleMode.bind(this), 385, 72, 110, 40);
    this.selectPaintModeButton = new Button("Cell Paint", this.paintMode.bind(this), 385, 128, 110, 40);
    this.selectEraseModeButton = new Button("Cell Erase", this.eraseMode.bind(this), 385, 182, 110, 40);
    this.allClearButton = new Button("Clear All", this.allClear.bind(this), 385, 236, 110, 40);
    this.allFillButton = new Button("Fill All", this.allFill.bind(this), 385, 290, 110, 40);
    this.selectToggleModeButton.fill = color(0,255,0);
    this.selectToggleModeButton.mOverFill = color(0, 212, 18);
    this.selectToggleModeButton.pressFill = color(0, 166, 11);
    this.selectPaintModeButton.mOverFill = color(0, 212, 18);
    this.selectPaintModeButton.pressFill = color(0, 166, 11);
    this.selectEraseModeButton.mOverFill = color(0, 212, 18);
    this.selectEraseModeButton.pressFill = color(0, 166, 11);

    // Grid view setup
    this.gridView = false;
    this.once = false;
    this.gridIndex = -1;
    this.leftOffset = 3;
    this.topOffset = 8;
    this.perRow = 12;
    this.spacingX = 10;
    this.spacingY = 15;
    this.power = 2;
    this.glyphSize = pow(2, this.power) * 8;
    this.highlightExtraWidth = 16;
    this.spreadX = (this.spacingX+this.glyphSize);
    this.spreadY = (this.spacingY+this.glyphSize);
    this.labelOffset = 6;
    this.totalWidth = this.perRow * this.spreadX;
    this.totalHeight = 7 * this.spreadY;
}
Main.prototype.drawRibbon = function() {
    var cur = this.currentChar;
    var charSize = 32;
    var spacing = 4;
    var nrChars = floor( (width - spacing) / (charSize+spacing) );
    
    var midPoint = nrChars % 2 === 0 ? nrChars/2 : nrChars/2 + 1 | 0;
    var spread = midPoint - 1;
    
    // draw current in middle
    stroke(255, 0, 0);
    GlyphRenderer(this.grid.getData(), width/2-(charSize/2), 10, 2);
    
    // determine number of characters to the left and right of current char
    var nrLeft = min(this.currentChar, spread);
    var nrRight = min(this.MAX_IDX - this.currentChar, spread);
    
    stroke(0, 0, 0);
    for (var i = 0; i < nrLeft; ++i) {
        GlyphRenderer(this.chars[this.currentChar - i-1], 
        width/2 -(charSize+spacing) - (i*(charSize+spacing)) - (charSize/2) , 10, 2);
    }
    for (var i = 0; i < nrRight; ++i) {
        GlyphRenderer(this.chars[this.currentChar + i+1], 
        width/2 +(charSize+spacing) + (i*(charSize+spacing)) - (charSize/2)  , 10, 2);
    }
    
    // Triangle pointing to middle of ribbon (current character)
    noFill();
    triangle(width/2, 45, width/2 - 20, 60, width/2 + 20, 60);
};
Main.prototype.currentLetterDisplay = function() {
    fill(255);
    rect(4, 72, 110, 40);
    fill(0);
    textAlign(CENTER, CENTER);
    textFont(smallFont);
    text("Current", -21, 42, 110, 92);
    textFont(largeFont);
    text(indexToChar(this.currentChar), 41, 24, 110, 100);
};
Main.prototype.setAllChars = function(arr) {

    for (var i = 0; i < arr.length/2; ++i) {
        this.chars[i].low = arr[i*2];
        this.chars[i].high = arr[i*2+1];
    }
   this.grid.setData(this.chars[this.currentChar]);
};
Main.prototype.drawGridView = function() {
    background(250, 250, 242);
    // draw current mouse position
    noStroke();
    fill(161, 161, 161);
    
    var mx = mouseX - this.leftOffset;
    var my = mouseY - this.topOffset;
    if (mx >= 0 && mx < this.totalWidth && my >= 0 && my < this.totalHeight)     {
        var c = mx / this.spreadX | 0;
        var r = my / this.spreadY | 0;
        this.gridIndex = this.perRow * c + r;
        rect(this.leftOffset+this.spreadX*c-this.highlightExtraWidth/2, 
        this.topOffset+this.spreadY*r-this.highlightExtraWidth/2, 
        this.glyphSize+this.highlightExtraWidth, 
        this.glyphSize+this.highlightExtraWidth+this.labelOffset);
        
    }
    
    // draw glyphs, with monospace font labels
    textAlign(CENTER, CENTER);
    textFont(mono);
    fill(0);
    stroke(0);
    for (var i = 0; i < 84; ++i) {
        text(indexToChar(i), 
            (i % this.perRow) * this.spreadX+this.leftOffset + this.glyphSize/2, 
            ((i/this.perRow)|0)*this.spreadY + this.glyphSize + this.topOffset + this.labelOffset);
        GlyphRenderer({low:this.chars[i].low, high:this.chars[i].high}, 
            (i % this.perRow) * this.spreadX+this.leftOffset, 
            ((i/this.perRow)|0)*this.spreadY + this.topOffset,this.power);    
    }
    
    
    
    
    
};
Main.prototype.checkInteraction = function() {
    if (!this.once) {
        if (lmbDown) {
            var mx = mouseX - this.leftOffset;
            var my = mouseY - this.topOffset;
            if (mx >= 0 && mx <= this.totalWidth && my >= 0 && my <= this.totalHeight)     {    
                this.once = true;
            }
            
        }
    }
};
Main.prototype.checkRelease = function() {
    if (!lmbDown) {
        if (this.once) {
            var mx = mouseX - this.leftOffset;
            var my = mouseY - this.topOffset;
            if (mx >= 0 && mx <= this.totalWidth && my >= 0 && my <= this.totalHeight)     {    
                    var c = mx / this.spreadX | 0;
                    var r = my / this.spreadY | 0;
                    var gridIndex = this.perRow * r + c;
                    this.storeCurrent(); 
                    this.currentChar = gridIndex;
                    this.loadCurrent();
                    this.gridToggle();
            }
            this.once = false;
        }
    }
};
Main.prototype.run = function() {
   
    if (this.gridView) {
        this.drawGridView();
        this.deactivateGridViewButton.run();
        this.checkRelease();
        this.checkInteraction();
        
    } else {
         background(251, 244, 252);
        this.undoButton.run();  
        this.redoButton.run();  
        this.copyButton.run();
        this.pasteButton.run();
        this.toggleGridlinesButton.run();
        this.activateGridViewButton.run();
        this.decButton.run();  
        this.incButton.run();  
        this.printGridButton.run();
        this.printAllButton.run();
        this.printAltButton.run();
        this.selectToggleModeButton.run();
        this.selectPaintModeButton.run();
        this.selectEraseModeButton.run();
        this.allClearButton.run();
        this.allFillButton.run();
        this.grid.draw();
        this.grid.checkInteraction();
        this.grid.checkRelease();
        this.drawRibbon();
        this.currentLetterDisplay();
    }
};

var update;

mousePressed = function() {
    if (mouseButton === LEFT) {
        lmbDown = true;
    }
    update();
    loop();
};

mouseReleased = function() {
    lmbDown = false;
    noLoop();
    update();
};

mouseMoved = function() { update(); };

// character at 32 px, plus gap of 4 px

var main = new Main();
main.setAllChars(data);
var count =3;

update = function() {
    
    main.run();
    fill(122, 122, 122);
    noStroke();
    var a = -180 + frameCount % 60 * 360 / 60;
    arc(width - 15, height - 6, 10, 10, -180, a);
    if (count) {
        --count;
        noLoop();
    }
};

update();
noLoop();

keyPressed = function() {
    
    var idx = charToIndex(String.fromCharCode(key.code));
    if (idx > -1) {
        main.storeCurrent();
        main.currentChar = idx;
        main.loadCurrent();
        update();
    }
};

draw = function() {
    update();
    
};

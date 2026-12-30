

// Unity Engine on KA. By Mushy Avocado
// Demo program: https://www.khanacademy.org/computer-programming/unity-pjs-edition/6174871636066304
var isEditor = isEditor || false; // Do not change
var Unity = (function() {
    
    // Input module
    var Input = (function() {
        
        var listeners = {};
        var isCaptured = false;
        
        // Stops subsequent event listeners from executing
        function capture() {
            isCaptured = true;
        }
        
        function on(event, callback, thisValue) {
            if (!listeners[event]) {
                listeners[event] = [];
            }
            var listener = {
                event: event,
                callback: callback,
                thisValue: thisValue,
            };  
            listeners[event].push(listener);
            return listener;
        }
        
        function off(listener) {
            if (listeners[listener.event]) {
                var index = listeners[listener.event].indexOf(listener);
                if (index > -1) {
                    listeners[listener.event].splice(index, 1);   
                }
            }
        }
        
        function emit(event, arg1, arg2, arg3, etc) {
            var callbacks = listeners[event];
            if (callbacks) {
                var args = Array.prototype.slice.call(arguments, 1);
                isCaptured = false;
                for (var i = 0; i < callbacks.length; i++) {
                    callbacks[i].callback.apply(callbacks[i].thisValue || null, args);
                    if (isCaptured) {
                        break;
                    }
                }
            }
        }
        
        function inputFunction(name) {
            return function(data) {
                emit(name, data);
            };
        }
        
        mousePressed = inputFunction("mousePressed");
        mouseClicked = inputFunction("mouseClicked");
        mouseReleased = inputFunction("mouseReleased");
        mouseOver = inputFunction("mouseOver");
        mouseMoved = inputFunction("mouseMoved");
        mouseOut = inputFunction("mouseOut");
        keyPressed = inputFunction("keyPressed");
        keyReleased = inputFunction("keyReleased");
        keyTyped = inputFunction("keyTyped");
        touchStart = inputFunction("touchStart");
        touchEnd = inputFunction("touchEnd");
        touchMove = inputFunction("touchMove");
        mouseDragged = inputFunction("mouseDragged");
        
        var keyboard = [];
        var keysDown = [];
        
        var keyCodes = {
            "0": 48,
            "1": 49,
            "2": 50,
            "3": 51,
            "4": 52,
            "5": 53,
            "6": 54,
            "7": 55,
            "8": 56,
            "9": 57,
            "backspace": 8,
            "tab": 9,
            "enter": 13,
            "shift": 16,
            "ctrl": 17,
            "alt": 18,
            "pausebreak": 19,
            "capslock": 20,
            "esc": 27,
            "space": 32,
            "pageup": 33,
            "pagedown": 34,
            "end": 35,
            "home": 36,
            "leftarrow": 37,
            "uparrow": 38,
            "rightarrow": 39,
            "downarrow": 40,
            "print_screen":44,
            "insert": 45,
            "delete": 46,
            "a": 65,
            "b": 66,
            "c": 67,
            "d": 68,
            "e": 69,
            "f": 70,
            "g": 71,
            "h": 72,
            "i": 73,
            "j": 74,
            "k": 75,
            "l": 76,
            "m": 77,
            "n": 78,
            "o": 79,
            "p": 80,
            "q": 81,
            "r": 82,
            "s": 83,
            "t": 84,
            "u": 85,
            "v": 86,
            "w": 87,
            "x": 88,
            "y": 89,
            "z": 90,
            "leftwindowkey": 91,
            "rightwindowkey": 92,
            "selectkey": 93,
            "numpad0": 96,
            "numpad1": 97,
            "numpad2": 98,
            "numpad3": 99,
            "numpad4": 100,
            "numpad5": 101,
            "numpad6": 102,
            "numpad7": 103,
            "numpad8": 104,
            "numpad9": 105,
            "multiply": 106,
            "add": 107,
            "subtract": 109,
            "decimalpoint": 110,
            "divide": 111,
            "f1": 112,
            "f2": 113,
            "f3": 114,
            "f4": 115,
            "f5": 116,
            "f6": 117,
            "f7": 118,
            "f8": 119,
            "f9": 120,
            "f10": 121,
            "f11": 122,
            "f12": 123,
            "numlock": 144,
            "scrolllock": 145,
            "semicolon": 186,
            "equalsign": 187,
            "comma": 188,
            "dash": 189,
            "period": 190,
            "forwardslash": 191,
            "graveaccent": 192,
            "openbracket": 219,
            "backslash": 220,
            "closebracket": 221,
            "singlequote": 222  
        };
        
        function Key(keyCode) {
            this.keyCode = typeof keyCode === "string" ? keyCodes[keyCode] : keyCode;
            this.pressed = false;
            this.justReleased = false;
            this.justPressed = false;
            keyboard.push(this);
        }
        
        var keyPress = false;
        var keyType = false;
        var keyCode2 = 0;
        
        on("keyTyped", function() {
            keyType = true; 
        });
        
        on("keyPressed", function() {
            keyPress = true;
            keyCode2 = keyCode;
            keysDown[keyCode] = true;
        });
        
        on("keyReleased", function() {
            keysDown[keyCode] = false;
        });
        
        var click = false;
        
        on("mouseReleased", function() {
            click = true;
        });
        
        function update() {
            click = false;
            keyboard.forEach(function(key) {
                if (keysDown[key.keyCode]) {
                    key.justPressed = !key.pressed;
                    key.pressed = true;   
                }
                if (!keysDown[key.keyCode]) {
                    key.justReleased = key.pressed;
                    key.pressed = false;   
                }
            });
            keyPress = false;
            keyType = false;
        }
        
        random();
        return {
            addKey: function(keyCode) {
                return new Key(keyCode);
            },
            update: update,
            on: on,
            off: off,
            capture: capture,
            get click() {
                return click;  
            },
            set click(value) {
                click = value;
            },
            get keyPress() {
                return keyPress;  
            },
            get keyType() {
                return keyType;  
            },
            get keyCode() {
                return keyCode2;  
            },
        };
    })();
    
    var ctrl = Input.addKey("ctrl");
    var toggleEditorKey = Input.addKey("forwardslash");
    
    var thumbnail = "";
    var thumbnailPassword = "thumbnail";
    
    function drawLogo(x, y, size) {
        pushMatrix();
        
        translate(x, y);
        scale(size);
        
        var slope = sin(30) / cos(30);
        
        fill(128);
        noStroke();
        
        quad(0, 0, -10, -10 * slope, 0, -20 * slope, 10, -10 * slope);
        
        fill(76);
        quad(0, 0, -10, -10 * slope, -10, 10 * slope, 0, 20 * slope); 
        
        fill(0);
        quad(0, 0, 10, -10 * slope, 10, 10 * slope, 0, 20 * slope); 
        
        var offsetY = 4;
        var whitespaceSize = 4.5;
        
        fill(255);
        quad(0, -offsetY * slope, -whitespaceSize, (-whitespaceSize - offsetY) * slope, 0, (-whitespaceSize * 2 - offsetY) * slope, whitespaceSize, (-whitespaceSize - offsetY) * slope);
        
        rect(-1, -offsetY - 8, 2, 7);
        
        rotate(-120);
        
        quad(0, -offsetY * slope, -whitespaceSize, (-whitespaceSize - offsetY) * slope, 0, (-whitespaceSize * 2 - offsetY) * slope, whitespaceSize, (-whitespaceSize - offsetY) * slope);
        
        rect(-1, -offsetY - 8, 2, 7);
        rotate(-120);
        
        quad(0, -offsetY * slope, -whitespaceSize, (-whitespaceSize - offsetY) * slope, 0, (-whitespaceSize * 2 - offsetY) * slope, whitespaceSize, (-whitespaceSize - offsetY) * slope);
        
        rect(-1, -offsetY - 8, 2, 7);
        
        popMatrix();
    
    }
    
    Input.on("keyTyped", function() {
        thumbnail += key.toString();
        if (thumbnail === thumbnailPassword) {
            background(255);
            drawLogo(width / 2, height / 2, 20);
            noLoop();
        }
    });
    
    var gameObjects = [];
    var selectedGameObject = null;
    var selectedComponent = null;
    var components = {};
    var sceneName = "Unnamed";
    var scenes = {};
    var customInspectors = {};
    var console = (function() { return this.console; })();
    var GameObject;
    var gameObjectNames = {};
    var currentScene = null;
    
    // Theme
    var themes = {
        dark: {
            main: color(240),
            dark: color(100),
            accent: color(150),
        },
    };
    var theme = themes.dark;

    function loadScene(id) {        
        if (!scenes[id]) {
            println("Cannot load scene " + id + ": it has not been created.");
            return;
        }
        function destroyComponent(comp) {
            if (typeof comp.destroy === "function") {
                comp.destroy();
            }
        }
        while (gameObjects.length > 0) {
            gameObjects.pop().components.forEach(destroyComponent);
        }
        sceneName = id;
        var data = scenes[id];
        currentScene = id;
        data.forEach(function(go) {
            try {
                var gameObject = new GameObject(go.name);
                go.components.forEach(function(compData) {
                    if (components[compData._name]) {
                        Object.assign(gameObject.addComponent(components[compData._name]), compData);
                    }
                });
                gameObject.awake();
            } catch(e) {
                console.error(e);
                println(e);
            }
        });   
    }

    var JSON = (function() { 
        return this.JSON;
    })();
    
    // For writing menus easily
    var Inspector = (function() {
        
        // Converts camelCase to spaces and proper capitalization.
        function formatCamelCase(input) {
            if (input.length > 1) {
                var result = input.replace(/([A-Z])/g, ' $1').toLowerCase();
                result = result.charAt(0).toUpperCase() + result.slice(1);
                
                return result;
            } else {
                return input;   
            }
        }
        
        var openInspector = null;
        var selectedLayout = null;
        var currentLayout = null;
        var selectedTextboxValue = null;
        var isCapturing = false;
        
        var scrollUp = Input.addKey("uparrow");
        var scrollDown = Input.addKey("downarrow");
        
        Input.on("mouseClicked", function() {
            if (isCapturing) {
                Input.capture();   
            }
        });
        
        Input.on("mousePressed", function() {
            if (isCapturing) {
                Input.capture();   
            }
        });
        
        Input.on("mouseReleased", function() {
            if (isCapturing) {
                Input.capture();   
            }
        });
        
        Input.on("mouseDragged", function() {
            if (isCapturing) {
                Input.capture();   
            }
        });
        
        function Layout(x, y, width, height, createLayout) {
            this.currentY = 0;
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.createLayout = createLayout;
            this.spacing = 10;
            this.textboxIndex = 0;
            this.selectedTextboxIndex = -1;
            this.previousSelectedTextboxIndex = -1;
            this.scrollY = 0;
        }
        
        Layout.prototype.horizontalLine = function() {
            strokeWeight(3);
            stroke(theme.accent);
            line(this.x + 10, this.currentY + 20, this.x + this.width - 10, this.currentY + 20);
            this.currentY += 35;
        };
        
        // Serializes a boolean property
        Layout.prototype.boolean = function(status, message) {
            stroke(theme.accent);
            strokeWeight(2);
            noFill();
            if (status) {
                fill(theme.light);
            }
            rect(this.x + 30, this.currentY + 15, 15, 15, 3);
            fill(theme.light);
            textSize(15);
            textAlign(LEFT, TOP);
            text(message, this.x + 75, this.currentY + 15);
            var hover = mouseX > 30 && mouseX < this.width - 30 && mouseY > this.currentY + 15 && mouseY < this.currentY + 30;
            this.currentY += 25;
            if (hover) {
                cursor(HAND);
                if (Input.click) {
                    return !status;   
                }
            }
            return status;
        };
        
        // Serializes a string property
        Layout.prototype.string = function(value, message) {
            if (mouseX > this.x + 30 && mouseX < this.x + this.width - 30 && mouseY > this.currentY + 15 && mouseY < this.currentY + 35) {
                if (Input.click) {
                    this.selectedTextboxIndex = this.textboxIndex;   
                }
                cursor(TEXT);
            }
            
            var isSelected = selectedLayout === this && this.selectedTextboxIndex === this.textboxIndex;
            
            fill(theme.light);
            textSize(15);
            textAlign(LEFT, TOP);
            text(message, this.x + 30, this.currentY + 15);
            
            stroke(theme.accent);
            strokeWeight(2);
            noFill();
            rect(this.x + 140, this.currentY + 15, this.width - 170, 20, 3);
            
            textAlign(LEFT, CENTER);
            textSize(12);
            
            text(value.substring(value.length - 20, value.length) + (isSelected && millis() % 1000 < 500 ? "|" : ""), this.x + 150, this.currentY + 15 + 10);
            
            if (isSelected && Input.keyType) {
                if (Input.keyCode !== BACKSPACE) {
                    value += key.toString();
                } else {
                    value = value.slice(0, -1);   
                }
            }
            
            this.currentY += 35;
            this.textboxIndex++;
            
            return value;
        };
        
        // Serializes a number property
        Layout.prototype.number = function(value, message) {
            
            if (mouseX > this.x + 30 && mouseX < this.x + this.width - 30 && mouseY > this.currentY + 15 && mouseY < this.currentY + 35) {
                if (Input.click) {
                    this.previousSelectedTextboxIndex = this.selectedTextboxIndex;
                    this.selectedTextboxIndex = this.textboxIndex; 
                    selectedTextboxValue = JSON.stringify(value);
                }
                cursor(TEXT);
            }
            
            var wasSelected = this.previousSelectedTextboxIndex === this.textboxIndex;
            var isSelected = selectedLayout === this && this.selectedTextboxIndex === this.textboxIndex;
            
            fill(theme.light);
            textSize(15);
            textAlign(LEFT, TOP);
            text(message, this.x + 30, this.currentY + 15);
            
            stroke(theme.accent);
            strokeWeight(2);
            noFill();
            rect(this.x + 140, this.currentY + 15, this.width - 170, 20, 3);
            
            textAlign(LEFT, CENTER);
            textSize(12);
            
            text((selectedTextboxValue !== null && isSelected ? selectedTextboxValue : value) + (isSelected && millis() % 1000 < 500 ? "|" : ""), this.x + 150, this.currentY + 15 + 10);
            
            if (isSelected && Input.keyType) {
                if (Input.keyCode !== BACKSPACE) {
                    try {
                        selectedTextboxValue += key.toString();
                    } catch(e) {
                        
                    }
                } else {
                    if (selectedTextboxValue === null) {
                        selectedTextboxValue = "";   
                    } else {
                        selectedTextboxValue = selectedTextboxValue.slice(0, -1);   
                    }
                }
            }
            
            this.currentY += 35;
            this.textboxIndex++;
            
            var ret;
            if (isSelected) {
                try {
                    ret = JSON.parse(selectedTextboxValue);
                } catch(e){ 
                    ret = value;   
                }
            }
            return ret === 0 || ret ? ret : value;
        };
        
        // Adds a header
        Layout.prototype.header = function(message) {
            fill(theme.light);
            textSize(15);
            textAlign(CENTER, CENTER);
            text(message, this.x + this.width / 2, this.currentY + 25);
            this.currentY += 40;
        };
        
        // Creates a function
        Layout.prototype.button = function(message) {
            fill(theme.accent);
            noStroke();
            var width = this.width - 50;
            var x = this.x + (this.width - width) / 2;
            var y = this.currentY + 10;
            var height = 30;
            rect(x, y, width, height, 5);
            fill(theme.light);
            textSize(15);
            textAlign(CENTER, CENTER);
            text(message, x + width / 2, y + height / 2);
            this.currentY += height + this.spacing;
            var hover = mouseX > x && mouseX < x + width && mouseY > y && mouseY < y + height;
            if (hover) {
                cursor(HAND);
                return Input.click;
            }
            return false;
        };
        
        Layout.prototype.disabledButton = function(message) {
            stroke(theme.accent);
            fill(theme.dark);
            strokeWeight(3);
            var width = this.width - 50;
            var x = this.x + (this.width - width) / 2;
            var y = this.currentY + 10;
            var height = 30;
            rect(x, y, width, height, 5);
            fill(theme.accent);
            textSize(15);
            textAlign(CENTER, CENTER);
            text(message, x + width / 2, y + height / 2);
            this.currentY += height + this.spacing;
            var hover = mouseX > x && mouseX < x + width && mouseY > y && mouseY < y + height;
            if (hover) {
                cursor("not-allowed");
            }
            return false;  
        };
        
        var hasWarnedScroll = false;
        
        Layout.prototype.draw = function() {
            if (Input.click) {
                this.selectedTextboxIndex = -1;   
            }
            this.currentY = this.y - this.scrollY;
            this.textboxIndex = 0;
            fill(theme.dark);
            stroke(theme.accent);
            strokeWeight(3);
            rect(this.x, this.y, this.width, this.height);
            if (mouseX > this.x && mouseX < this.x + this.width && mouseY > this.y && mouseY < this.y + this.height) {
                selectedLayout = this;   
            }
            this.createLayout(this);
            if (selectedLayout === this) {
                if (scrollUp.pressed) {
                    this.scrollY -= 3;   
                } 
        }
            if (this.currentY + this.scrollY > this.y + this.height) {
                if (!hasWarnedScroll) {
                    hasWarnedScroll = true;
                    println("Use the arrow keys to scroll");
                }
                if (selectedLayout === this) {
                    if (scrollUp.pressed) {
                        this.scrollY -= 1.5;   
                    } 
                    if (scrollDown.pressed) {
                        this.scrollY += 3;       
                    }
                }
            }
            this.scrollY = constrain(this.scrollY, 0, max(this.currentY + this.scrollY - this.height + 100, 0));
        };
        
        function CustomInspector(createLayout) {
            Layout.call(this, 0, 0, 300, height, createLayout);
        }
        
        CustomInspector.prototype = Object.create(Layout.prototype);
        
        // Serializes an object. Only serializes strings, numbers, and booleans
        function fromObject(object, header) {
            return new CustomInspector(function(layout) {
                if (header) {
                    layout.header(header);
                }
                Object.keys(object).forEach(function(key) {
                    if (key === "constructor" || key === "__id") {
                        return;   
                    }
                    var value = object[key];
                    var label = formatCamelCase(key);
                    if (key.startsWith("_")) {
                        return;   
                    }
                    switch(typeof value) {
                        case "number":
                            object[key] = layout.number(value, label);
                            break;
                        case "boolean":
                            object[key] = layout.boolean(value, label);
                            break;
                        case "string":
                            object[key] = layout.string(value, label);
                            break;
                        
                    }
                });
            });
        }
        
        return {
            open: function(inspector) {
                openInspector = inspector;  
            },
            draw: function() {
                isCapturing = !!selectedLayout;
                selectedLayout = null; 
                if (openInspector) {
                    openInspector.draw();   
                }
            },
            Layout: Layout,
            CustomInspector: CustomInspector,
            fromObject: fromObject,
            get openInspector() {
                return openInspector;  
            },
        };
        
    })();
    
    // Saving data
    var Save = (function() {
        
        function getSaveString() {
            return JSON.stringify(gameObjects.map(function(go) {
                return {
                    name: go.name,
                    components: go.components.map(function(comp) {
                        var compData = Object.assign({}, comp);
                        Object.keys(compData).forEach(function(key) {
                            if (typeof compData[key] !== "string" && typeof compData[key] !== "number") {
                                delete compData[key];
                            }
                        });
                        delete compData.gameObject;
                        return compData;
                    }),
                };
            }));
        }
        
        return {
            log: function() {
                _clearLogs();
                println("Unity.scene('" + sceneName + "', " + getSaveString() + ");");  
            },
        };
        
    })();
    
    Input.on("keyReleased", function(e) {
        if (toggleEditorKey.pressed) {
            if (isEditor) {
                Inspector.open(new Inspector.CustomInspector(function(layout) {
                    layout.header("Are you sure you want to exit?");
                    layout.header("Unsaved changes will be lost.");
                    if (layout.button("Yes")) {
                        isEditor = !isEditor;
                        Program.restart(); 
                    } 
                    if (layout.button("Cancel")) {
                        Inspector.open(null);   
                    }
                }));
            } else {
                isEditor = !isEditor;
                Program.restart();
            }
        }
    });
    
    var selectComponentMenu;
    var addComponentMenu = new Inspector.CustomInspector(function(layout) {
        layout.header("Select a component to add");
        Object.entries(components).forEach(function(entry) {
            var name = entry[0];
            var comp = entry[1];
            if (layout.button(name)) {
                selectedGameObject.addComponent(comp);
                Inspector.open(selectComponentMenu);
            }
        });
    });
    
    var removeComponentMenu = new Inspector.CustomInspector(function(layout) {
        layout.header("Select a component to remove");
        selectedGameObject.components.forEach(function(comp, i) {
            if (layout.button(comp._name)) {
                selectedGameObject.components.splice(i, 1);
                Inspector.open(selectComponentMenu);
            }
        });
    });
    
    selectComponentMenu = new Inspector.CustomInspector(function(layout) {
        if (selectedGameObject.components.length > 0) {
            layout.header("Select a component to edit");
            selectedGameObject.components.forEach(function(comp) {
                if (layout.button(comp._name)) {
                    selectedComponent = comp;
                    if (customInspectors[comp._name]) {
                        Inspector.open(customInspectors[comp._name]);
                    } else {
                        Inspector.open(Inspector.fromObject(comp, comp._name));   
                    }
                }
            });
            layout.horizontalLine();
        }
        
        layout.header("Modify game object");
        
        selectedGameObject.name = layout.string(selectedGameObject.name, "Name");
        
        var index = gameObjects.indexOf(selectedGameObject);
        if (index > 0) {
            if (layout.button("Move up in hierarchy")) {
                gameObjects.splice(index, 1);
                gameObjects.splice(index - 1, 0, selectedGameObject);
            }
        } else {
            layout.disabledButton("Move up in hierarchy");   
        }
        
        if (index < gameObjects.length - 1) {
            if (layout.button("Move down in hierarchy")) {
                gameObjects.splice(index, 1);
                gameObjects.splice(index + 1, 0, selectedGameObject);
            }
        } else {
            layout.disabledButton("Move down in hierarchy");   
        }
        
        if (layout.button("Delete")) {
            gameObjects.splice(index, 1);
            Inspector.open(null);
        }
        
        if (layout.button("Add component")) {
            Inspector.open(addComponentMenu);
        }
        if (layout.button("Remove component")) {
            Inspector.open(removeComponentMenu);
        }
    });
    
    var toolbar = new Inspector.Layout(width - 250, 0, 250, height, function(layout) {
        layout.header("Edit scene");
        
        sceneName = layout.string(sceneName, "Scene name");
        
        
        if (layout.button("Save scene")) {
            Save.log();
        }
        
        layout.header("Press / to enter play mode");
        
        layout.horizontalLine();
        layout.header("Create game object");
        
        if (layout.button("Create")) {
            var go = new GameObject();
        }
        
        layout.horizontalLine();
        
        layout.header("Edit hierarchy");
        
        gameObjects.forEach(function(go) {
            if (layout.button(go.name)) {
                selectedGameObject = go;
                Inspector.open(selectComponentMenu);
            }
        });
    });
    
    
    function GameObject(name) {
        name = name || "Unnamed";
        gameObjectNames[name] = this;
        Object.defineProperty(this, "name", {
            get: function() {
                return name;
            },
            set: function(value) {
                delete gameObjectNames[name];
                name = value;
                gameObjectNames[name] = this;
            },
        });
        this.components = []; 
        this.hasAwoken = false;
        gameObjects.push(this);
    }
    
    GameObject.prototype.awake = function() {
        this.hasAwoken = true;
        this.components.forEach(function(comp) {
            if (typeof comp.awake === "function") {
                comp.awake();   
            }
        });
    };
    
    GameObject.prototype.addComponent = function(Component) {
        var comp = new Component();
        comp.gameObject = this;
        Object.keys(components).forEach(function(key) {
            if (components[key] === Component) {
                comp._name = key;
            }
        });
        this.components.push(comp);
        if (this.hasAwoken && typeof comp.awake === "function") {
            comp.awake();
        }
        return comp;
    };
    
    GameObject.prototype.getComponent = function(Component) {
        var result = this.components.find(function(comp) {
            return comp instanceof Component; 
        });
        if (!result) {
            println("Failed to getComponent() on game object " + this.name + ": Component not found.");   
        }
        return result;
    };
    
    GameObject.prototype.draw = function() {
        this.components.forEach(function(comp) {
            if (!comp._hasStarted) {
                comp._hasStarted = true;
                if (typeof comp.start === "function") {
                    comp.start();   
                }
            } else if (typeof comp.draw === "function") {
                comp.draw(); 
            }
        });
    };
    
    draw = function() {
        cursor(ARROW);
        background(theme.light);
        if (!isEditor) {
            try {
                for (var i = 0; i < gameObjects.length; i++) {
                    var go = gameObjects[i];
                    if (go.markedForDeath) {
                        go.markedForDeath = false;
                        gameObjects.splice(i, 1);
                        i--;
                        continue;
                    }
                    go.draw();
                }
            } catch(e) {
                println(e.infiniteLoopNodeType ? "Infinite loop or max call stack size exceeded." : (e.message || e));
                noLoop();
            }
        }
        if (isEditor) {
            toolbar.draw();
            Inspector.draw();
        }
        Input.update();
    };
    
    
    return {
        destroy: function(obj) {
            if (obj instanceof GameObject) {
                obj.components.forEach(function(comp) {
                    if (typeof comp.destroy === "function") {
                        comp.destroy();   
                    }
                });
                obj.markedForDeath = true;   
                delete gameObjectNames[obj.name];
            } else if (obj.gameObject) {
                obj.gameObject.components.splice(obj.gameObject.components.indexOf(obj), 1);
            }
        },
        instantiate: function() {
            var go = new GameObject();
            go.awake();
            return go;
        },
        component: function(name, constructor) {
            components[name] = constructor; 
        },
        Input: Input,
        scene: function(id, data) {
            scenes[id] = data;
        },
        load: loadScene,
        reload: function() {
            if (currentScene) {
                this.load(currentScene);  
            }
        },
        inspector: function(name, callback) {
            customInspectors[name] = new Inspector.CustomInspector(function(layout) {
                callback(selectedComponent, layout); 
            });
        },
        find: function(name) {
            return gameObjectNames[name] || null;  
        },
    };
})();


/*

Prerequisites for being able to understand this engine:

- A solid understanding of OOP
- A solid understanding of PJS

*/


/*** DOCUMENTATION ***/


/*

TERMINOLOGY

A "Component" is an object that receives function calls.

A "GameObject" is a collection of components.

A "Scene" is a collection of game objects.


"runtime" refers to when you're playing your game. This means your game is in "play mode". This is the default mode.

"editor" refers to when you're in the editor. This means your game is in "edit mode". This can be toggled by pressing slash.

"serialization" refers to the process of showing data in your component in the editor. (See later in the code for an example)

"inspector" refers to the editor for a component.

*/

/*

COMPONENTS

A component is just a simple OOP object that can optionally have the functions below in its prototype.

Component.prototype.awake - Called when the GameObject is created.

Component.prototype.start - Called before the component's first draw (and 
after "awake").

Component.prototype.draw - Called every frame as long as this component is alive.

Component.prototype.destroy - Called when this component is either removed from the GameObject or the GameObject itself was destroyed.

After the component is created (but before "awake" is called) a new property is added: "this.gameObject". This references the game object the component is attached to.

How to add components:

In the editor, click on the GameObject you want to add a component to. Click on "Add component" and select the one you want.

At runtime, call this.gameObject.addComponent(ComponentConstructor); ComponentConstructor is an OOP object.

IMPORTANT: For your component to be able to be added in the editor, you have to call Unity.component("ComponentName", ComponentConstructor); The first argument is the name you want in the editor, and the second is the constructor of the component. ALSO IMPORTANT: Changing the component name will remove it from existing scenes you created, so pick a name wisely.

How to get components:

At runtime, on the game object you want to get a component, do:

var component = this.gameObject.getComponent(ComponentConstrutor);

How to remove components:

In the editor, click on the GameObject you want to remove a component from. Click on "Remove component" and select the one you want to remove.

At runtime, call Unity.destroy(componentToDestroy);

/*

GAME OBJECTS

How to create GameObjects:

In the editor, click on "Create" under "Create game object"

At runtime, call Unity.instantiate(); to create a new game object. It returns the new game object.

How to destroy GameObjects:

Unity.destroy(gameObjectToDestroy);

The "destroy" function automatically distinguishes between a component and a game object.

How to find GameObjects:

Unity.find("gameObjectName"); - Returns null if none is found.

*/

/*

SCENES

To save a scene in the editor, name your scene and click on "Save scene". Paste the given code at the end of your program.

To load a scene,

In the editor, add Unity.load("SceneName"); to the end of your code.

At runtime, call Unity.load("SceneName");

IMPORTANT: If you never call Unity.load() add the end of your program, nothing will load. 

ALSO IMPORTANT: Call Unity.load() AFTER the code for the scene that was given in the editor.

*/

/*

CUSTOM INSPECTORS

A custom inspector is an inspector that's different from the default one for your component. By default, the property is only shown if the following conditions are met:

1. The property name doesn't begin with an underscore
2. The property type is a string, number, or boolean (true/false).

With a custom inspector, you can do much more than that. Here's how to do one:

Unity.inspector("ComponentName", function(component, layout) {
    
    // "component" is a reference to the component being edited. 
    
    // Draws a text entry box
    component.stringProperty = layout.string(component.stringProperty, "String property label");
    
    // Draws a number entry box
    component.numberProperty = layout.number(component.numberProperty, "Number property label");
    
    // Draws a checkbox
    component.trueFalseProperty = layout.boolean(component.trueFalseProperty, "Boolean property label");
    
    // Adds a horizontal line to separate the sections
    layout.horizontalLine();
    
    // Adds some centered text
    layout.header("This is a header");
    
    if (layout.button("Button label")) {
        // Run code when button is clicked
    }
    
    // A button that can't be clicked
    layout.disabledButton("I can't be clicked");
    
});

*/



/***** DEMO PROGRAM BELOW ****/

























/*** INPUT DEMO ***/

// Instead of doing mouseClicked = function() {}, do this:
Unity.Input.on("mouseClicked", function() {
    // Runs code 
});

// You can call this multiple times.
// 3rd parameter is optional "this" value for inside the function.
Unity.Input.on("mouseClicked", function() {
    // Runs code
}, this);

var mouseClickedEvent = Unity.Input.on("mouseClicked",  function() {
    // Runs code
});

// The return value to Input.on() can be passed to Input.off() to disable the event
Unity.Input.off(mouseClickedEvent);


/*** COMPONENT DEMO ***/

// Simple component storing an x and y position. The position can be modified in the editor.
function Transform() {
    // Every property that's a number or string will show up in the editor. This is referred to as "serialization"
    this.x = 0;
    this.y = 0;
}

// The first argument is the name of the component, the second is the component itself. This makes it so it can be added to game objects in the editor
Unity.component("Transform", Transform);

// Store a list of collider components
var colliders = [];

// Another simple component that has a width and height
function Collider() {
    this.width = 50;
    this.height = 50;
    this.transform = null;
    this.body = null;
    
    colliders.push(this);
}

// Awake is called right after the game object is created.
Collider.prototype.awake = function() {
    
};

// Start is called right before this component's first draw
Collider.prototype.start = function() {
    // Gets the Transform attached to the gameObject.
    this.transform = this.gameObject.getComponent(Transform);
};

// Returns true if the two colliders overlap.
Collider.prototype.overlap = function(other) {
    if (other === this) {
        return false;   
    }
    return other.transform.x + other.width > this.transform.x && other.transform.x < this.transform.x + this.width && other.transform.y + other.height > this.transform.y && other.transform.y < this.transform.y + this.height;   
};

// Called when this component or this game object is destroyed.
Collider.prototype.destroy = function() {
    // Remove from list of colliders
    colliders.splice(colliders.indexOf(this), 1);
};



// A simple component that manages collisions with other objects.
function Rigidbody() {
    this.collider = null;
    this.velocityX = 0;
    this.velocityY = 0;
    this.contacts = {};
}

// Called the before this component's first update
Rigidbody.prototype.start = function() {
    this.collider = this.gameObject.getComponent(Collider);
    this.transform = this.gameObject.getComponent(Transform);
    this.collider.body = this;
};

// draw is called every frame
Rigidbody.prototype.draw = function() {
    
    // Resolve collisions with other colliders
    
    this.contacts.left = null;
    this.contacts.right = null;
    this.contacts.top = null;
    this.contacts.bottom = null;
    
    // x axis collisions
    this.transform.x += this.velocityX;
    colliders.forEach(function(other) {
        if (this.collider.overlap(other)) {
            if (this.velocityX > 0) {
                this.transform.x = other.transform.x - this.collider.width;   
                this.contacts.right = other;
            } else {
                this.transform.x = other.transform.x + other.width;
                this.contacts.left = other;
            }
            this.velocityX = 0;
        }
    }.bind(this));
    
    // y axis collisions
    this.transform.y += this.velocityY;
    colliders.forEach(function(other) {
        if (this.collider.overlap(other)) {
            if (this.velocityY > 0) {
                this.transform.y = other.transform.y - this.collider.height; 
                this.contacts.bottom = other;
            } else {
                this.transform.y = other.transform.y + other.height;
                this.contacts.top = other;
            }
            this.velocityY = 0;
        }
    }.bind(this));
    
};



var imageLoader = null;

// Another simple component that loads images
function ImageLoader() {
    this.images = {};
    this.queuedImages = [];
    imageLoader = this;  
    
    // Load "red" image
    this.queue("red", 50, 50, function() {
        fill(255, 0, 0);
        noStroke();
        rect(0, 0, 50, 50);
    });
}

ImageLoader.prototype.queue = function(id, width, height, callback) {
    this.queuedImages.push({
        id: id,
        width: width,
        height: height,
        callback: callback,
    });
};

ImageLoader.prototype.draw = function() {
    if (this.queuedImages.length > 0) {
        background(0, 0);
        pushStyle();
        var img = this.queuedImages[0];
        img.callback();
        this.images[img.id] = get(0, 0, img.width, img.height);
        popStyle();
        this.queuedImages.splice(0, 1);
        background(255);
    }
};

// A component that renders an image at the transform
function SpriteRenderer() { 
    this.spriteId = "undefined";
    this.width = 50;
    this.height = 50;
    this.offsetX = 0;
    this.offsetY = 0;
    this.transform = null;
}

SpriteRenderer.prototype.start = function() {
    this.transform = this.gameObject.getComponent(Transform);  
};

SpriteRenderer.prototype.draw = function() {
    if (imageLoader.images[this.spriteId]) {
        image(imageLoader.images[this.spriteId], this.transform.x + this.offsetX, this.transform.y + this.offsetY, this.width, this.height);
    }
};

function TextRenderer() {
    this.text = "undefined";   
}

TextRenderer.prototype.start = function() {
    this.transform = this.gameObject.getComponent(Transform);
};

TextRenderer.prototype.draw = function() {
    fill(0);
    textSize(20);
    textAlign(LEFT, TOP);
    text(this.text, this.transform.x, this.transform.y);
};

var moveLeft = Unity.Input.addKey("leftarrow");
var moveRight = Unity.Input.addKey("rightarrow");
var moveUp = Unity.Input.addKey("uparrow");

// A component that controls player movement
function PlayerMovement() {
    this.walkForce = 2;
    this.jumpForce = 10;
    this.gravityForce = 0.1;
    this.frictionX = 0.1;
    this.frictionY = 0.01;
    this.rigidbody = null;
}

PlayerMovement.prototype.start = function() {
    this.rigidbody = this.gameObject.getComponent(Rigidbody);
};

PlayerMovement.prototype.draw = function() {
    if (moveLeft.pressed) {
        this.rigidbody.velocityX -= this.walkForce;
    }
    if (moveRight.pressed) {
        this.rigidbody.velocityX += this.walkForce;
    }
    if (moveUp.pressed && this.rigidbody.contacts.bottom) {
        this.rigidbody.velocityY -= this.jumpForce;
    }
    this.rigidbody.velocityY += this.gravityForce;
    this.rigidbody.velocityX *= 1 - this.frictionX;
    this.rigidbody.velocityY *= 1 - this.frictionY;
};



Unity.component("Rigidbody", Rigidbody);
Unity.component("SpriteRenderer", SpriteRenderer);
Unity.component("ImageLoader", ImageLoader);
Unity.component("Collider", Collider);
Unity.component("PlayerMovement", PlayerMovement);
Unity.component("TextRenderer", TextRenderer);

Unity.scene('Demo', [{"name":"Player","components":[{"x":275,"y":0,"_name":"Transform"},{"velocityX":0,"velocityY":0,"_name":"Rigidbody"},{"spriteId":"red","width":50,"height":50,"offsetX":0,"offsetY":0,"_name":"SpriteRenderer"},{"width":50,"height":50,"_name":"Collider"},{"walkForce":1,"jumpForce":10,"gravityForce":0.3,"frictionX":0.1,"frictionY":0.01,"_name":"PlayerMovement"}]},{"name":"Image loader","components":[{"_name":"ImageLoader"}]},{"name":"Platform0","components":[{"x":200,"y":400,"_name":"Transform"},{"width":200,"height":25,"_name":"Collider"},{"spriteId":"red","width":200,"height":25,"offsetX":0,"offsetY":0,"_name":"SpriteRenderer"}]},{"name":"Platform1","components":[{"x":400,"y":300,"_name":"Transform"},{"spriteId":"red","width":200,"height":25,"offsetX":0,"offsetY":0,"_name":"SpriteRenderer"},{"width":200,"height":25,"_name":"Collider"}]},{"name":"Platform2","components":[{"x":0,"y":500,"_name":"Transform"},{"spriteId":"red","width":200,"height":25,"offsetX":0,"offsetY":0,"_name":"SpriteRenderer"},{"width":200,"height":25,"_name":"Collider"}]},{"name":"Message","components":[{"text":"Press / to enter edit mode.","_name":"TextRenderer"},{"x":50,"y":50,"_name":"Transform"}]}]);

Unity.load("Demo");


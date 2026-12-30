/*
https://easychair.org/publications/open/4mz
I don't pretend to understand much of it.
Let's see how far I get.
*/

/* Applying Bob Lyon's improvements from
 * https://www.khanacademy.org/computer-programming/lfps/4684587452399616
 */
(function() {
    function whatNewDoes() {
        var obj = Object.create(this.prototype);
        this.apply(obj, arguments);
        return obj;
    }
    Object.constructor.prototype.new = whatNewDoes;
    
    (function(PVector) {
        /*
         * Khan Academy leaks objects.  Here is a PVector "patch" that
         * can mitigate PVector leaks iff the programmer invokes
         *      PVector.new()
         * instead of "new PVector()".
         */
        
        /* Reimplement the get method to call PVector.new(). */
        function get() {
            return PVector.new(this.x, this.y, this.z);
        }
        PVector.prototype.get = get;
    
        /* Reimplement the cross method to call PVector.new(). */
        function cross(v) {
            var ax = this.x, ay = this.y, az = this.z;
            return PVector.new(ay*v.z - az*v.y, az*v.x - ax*v.z, ax*v.y - ay*v.x);
        }
        PVector.prototype.cross = cross;
        
        /*
         * Rewrite static function to invoke PVector.new().  Why the
         * static method was not robotically generated is a mystery.
         */
        function sub(v1, v2) {
            return PVector.new(v1.x - v2.x, v1.y - v2.y, v1.z - v2.z);
        }
        PVector.sub = sub;
        
        /* Rewrite static function to invoke PVector.new(). */
        function fromAngle(angle, v) {
            v = v || PVector.new();
            v.x = cos(angle);
            v.y = sin(angle);
            return v;
        }
        PVector.fromAngle = fromAngle;
        
        /* Rewrite static function to invoke PVector.new(). */
        function random3D(v) {
            var angle = Math.random() * TWO_PI;
            var vz = Math.random() * 2 - 1;
            var mult = Math.sqrt(1 - vz * vz);
            var vx = mult * Math.cos(angle);
            var vy = mult * Math.sin(angle);
            if (! v) {
                v = PVector.new(vx, vy, vz);
            } else {
                v.set(vx, vy, vz);
            }
            return v;
        }
        PVector.random3D = random3D;
        
        /* Rewrite static function to invoke PVector.new(). */
        function lerp(v1, v2, amt) {
            var retval = PVector.new(v1.x, v1.y, v1.z);
            retval.lerp(v2, amt);
            return retval;
        }
        PVector.lerp = lerp;
    
        /* Let also fix a real bug in Processing.js PVectors... */
        function angleBetween(a, b) {
            var cosine = a.dot(b) / (a.mag() * b.mag());
            return acos(constrain(cosine, -1, 1));
        }
        PVector.angleBetween = angleBetween;
    
    })(PVector);  /* Patches PVector leaks... */
})();

var Tile = function(size, top, right, bottom, left) {
    this.top = top;
    this.right = right;
    this.bottom = bottom;
    this.left = left;
    this.size = 20;
};

Tile.prototype.draw = function() {
    pushStyle();
    noStroke();
    fill(this.top);
    triangle(this.size / 2, this.size / 2, 0, 0, this.size, 0);
    fill(this.right);
    triangle(this.size / 2, this.size / 2, this.size, 0, this.size, this.size);
    fill(this.bottom);
    triangle(this.size / 2, this.size / 2, this.size, this.size, 0, this.size);
    fill(this.left);
    triangle(this.size / 2, this.size / 2, 0, this.size, 0, 0);
    stroke(0);
    noFill();
    rect(0, 0, this.size, this.size);
    popStyle();
};

var TileFactory = function(size, colors) {
    this.size = size;
    this.colors = colors;
};

TileFactory.prototype.create = function(top, right, bottom, left) {
    return Tile.new(this.size, top, right, bottom, left);
};

TileFactory.prototype.createAll = function() {
    var tiles = [];
    for (var t = 0; t < this.colors.length; t++) {
        for (var b = 0; b < this.colors.length; b++) {
            for (var r = 0; r < this.colors.length; r++) {
                for (var l = 0; l < this.colors.length; l++) {
                    var verticalSame = t === b;
                    var horizontalSame = l === r;
                    if (!verticalSame && horizontalSame ||
                            verticalSame && !horizontalSame) {
                        tiles.push(
                            Tile.new(
                                this.size,
                                this.colors[t],
                                this.colors[r],
                                this.colors[b],
                                this.colors[l]
                            )
                        );
                    }
                }
            }
        }
    }
    return tiles;
};

var colors = [
    color(255, 255,   0),
    color(  0, 255, 128),
    color(255, 128,   0),
    color(255,   0, 128),
    color(128,   0, 255),
    color(  0, 128, 255),
];

var tileFactory = TileFactory.new(20, colors);

var tiles = tileFactory.createAll();

var w = width / tileFactory.size;
for (var i = 0; i < tiles.length; i++) {
    var x = i % w;
    var y = floor(i / w);
    pushMatrix();
    translate(x * w, y * w);
    tiles[i].draw();
    popMatrix();
}

// Dynamically drawn sprites
// sprite with a custom drawing function follows the mouse
// and changes shape according to its speed

let stretchy;
let face;

function preload() {
	face = loadImage('assets/face.png');
}

function setup() {
	createCanvas(800, 400);
	noStroke();

	// Sometimes image sequences are not enough and you may want to
	// use p5's drawing function while retaining the built-in features of the
	// sprite class
	stretchy = createSprite(400, 200, 10, 10);

	// To do so you can override (overwrite) the draw() function of the sprite
	// and make it display anything you want in its current position.
	// In javascript function and methods can be assigned like variables

	stretchy.draw = function () {
		// the center of the sprite will be point 0,0
		// "this" in this function will reference the sprite itself
		fill(237, 205, 0);

		// make the ellipse stretch in the sprite direction
		// proportionally to its speed
		push();
		rotate(this.direction);
		ellipse(0, 0, 100 + this.speed, 100 - this.speed);
		pop();

		image(face, this.vel.x * 2, this.vel.y * 2);
	};
}

function draw() {
	background(255, 255, 255);

	// mouse trailer, the speed is inversely proportional to the mouse distance
	stretchy.moveTowards(mouseX, mouseY, 0.07);
}

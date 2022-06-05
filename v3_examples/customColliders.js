// Collision detection - custom colliders

// Move the mouse to test collision between sprites.
// The area responsive to collisions doesn't have to
// match the size of the images.

let shapeShifter, sun, bubbly, circle;

function preload() {
	shapeShifter = createSprite(150, 200, 'static');
	// an animation with frames of different sizes
	shapeShifter.addAnimation(
		'default',
		'assets/asterisk_normal0001.png',
		'assets/small_triangle.png',
		'assets/asterisk_circle0006.png',
		'assets/small_rectangle.png'
	);
	shapeShifter.animation.frameDelay = 8; // slow down

	sun = createSprite(400, 200, 110, 'static');
	sun.addAnimation('assets/sun1.png', 3);

	bubbly = createSprite(650, 180, 75, 75, 'static');
	bubbly.addAnimation('assets/bubbly0001.png', 4);
	bubbly.animation.offsetY = -26;

	circle = createSprite(400, 350, 110);
	circle.addAnimation('assets/asterisk_circle0006.png', 8);
	circle.angularDrag = 2;
}
function setup() {
	createCanvas(800, 400);
}

function draw() {
	background(255);

	// follow the mouse
	// moving sprites with the velocity instead of the position directly
	// improves the collision resolution
	circle.moveTowards(mouseX, mouseY);

	allSprites.debug = mouseIsPressed;
}

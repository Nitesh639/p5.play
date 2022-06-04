// Collisions between groups

let boxes, dots, asterisk;

function preload() {
	// create a user controlled sprite
	asterisk = createSprite(400, 200);
	asterisk.addAnimation('default', 'assets/asterisk_normal0001.png', 'assets/asterisk_normal0003.png');
	asterisk.addAnimation('stretch', 'assets/asterisk_stretching0001.png', 'assets/asterisk_stretching0008.png');
	asterisk.shape = 'circle';

	boxes = new Group();
	boxes.addAnimation('default', 'assets/box0001.png', 'assets/box0003.png');
	boxes.collider = 'static';
	boxes.animations.default.frameDelay = 20;

	dots = new Group();
	dots.addAnimation('default', 'assets/small_circle0001.png', 'assets/small_circle0003.png');
	dots.animations.default.frameDelay = 30;
	dots.shape = 'circle';
}

function setup() {
	createCanvas(800, 400);

	for (let i = 0; i < 4; i++) {
		boxes.sprite(random(0, width), random(0, height));
	}

	for (let j = 0; j < 10; j++) {
		dots.sprite(random(0, width), random(0, height));
	}

	// I can define a function to be called upon collision, overlap, displace or bounce
	// see collect() below
	asterisk.overlap(dots, collect);
}

function draw() {
	background(255);

	asterisk.moveTowards(mouseX, mouseY);

	// if the animation is "stretch" and it reached its last frame
	if (asterisk.animation.name == 'stretch' && asterisk.animation.frame == asterisk.animation.lastFrame) {
		asterisk.changeAnimation('default');
	}

	allSprites.debug = mouseIsPressed;
}

// the first parameter will be the sprite (individual or from a group)
// calling the function
// the second parameter will be the sprite (individual or from a group)
// against which the overlap, collide, bounce, or displace is checked
function collect(collector, collected) {
	// collector is another name for asterisk
	// show the animation
	collector.changeAnimation('stretch');
	collector.animation.rewind();
	// collected is the sprite in the group collectibles that triggered
	// the event
	collected.remove();
}

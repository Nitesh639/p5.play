// Collision detection and resolution
// move the mouse, the sprite responds to overlapings, collision,
// and displaces another sprite

let box, asterisk, cloud, circle;

function setup() {
	createCanvas(800, 400);

	circle = createSprite(400, 200, 100, 'static');
	circle.addImage('assets/plain_circle.png');

	box = createSprite(200, 200, 75, 120, 'static');
	box.addAnimation('normal', 'assets/box0001.png', 'assets/box0003.png');

	cloud = createSprite(600, 200, 100);
	cloud.addAnimation('normal', 'assets/cloud_breathing0001.png', 'assets/cloud_breathing0009.png');
	// higher drag increases the force required to displace a sprite
	cloud.drag = 100;
	// increasing rotationDrag or angularDrag increases the force
	// required to rotate a sprite
	cloud.rotationDrag = 100;

	asterisk = createSprite(400, 200, 120);
	asterisk.addAnimation('normal', 'assets/asterisk_normal0001.png', 'assets/asterisk_normal0003.png');
	asterisk.addAnimation('round', 'assets/asterisk_circle0006.png', 'assets/asterisk_circle0008.png');
	asterisk.fixedRotation = true;

	circle.overlap(allSprites);
}

function draw() {
	background(255);

	asterisk.moveTowards(mouseX, mouseY);

	if (asterisk.overlap(circle)) {
		asterisk.changeAnimation('round');
	} else {
		asterisk.changeAnimation('normal');
	}

	// if debug is set to true the sprite's physic's body, center,
	// and layer are visualized
	allSprites.debug = mouseIsPressed;
}

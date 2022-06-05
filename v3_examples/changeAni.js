// Changing the sprites' animations
// position and transformations: rotation, scale, mirror
// move the mouse and click
// press and hold the up and down keys

let ghost;

function preload() {
	// create a sprite and add the 3 animations
	ghost = createSprite(400, 150, 50, 100);

	// label, first frame, last frame
	// the addAnimation method returns the added animation
	// that can be store in a temporary variable to change parameters
	ghost.addAnimation('floating', 'assets/ghost_standing0001.png', 7);
	// offX and offY is the distance of animation from the center of the sprite
	// in this case since the animations have different heights
	ghost.animation.offY = 18;

	ghost.addAnimation('moving', 'assets/ghost_walk0001.png', 4);

	ghost.addAnimation('spinning', 'assets/ghost_spin0001.png', 3);
}

function setup() {
	createCanvas(800, 300);
}

function draw() {
	background(255);

	// if mouse is to the left
	if (mouseX < ghost.x - 10) {
		ghost.ani('moving');
		ghost.mirrorX = true; // flip horizontally
		ghost.velocity.x = -2;
	} else if (mouseX > ghost.x + 10) {
		// if mouse is to the right
		ghost.ani('moving');
		ghost.mirrorX = false; // unflip
		ghost.velocity.x = 2;
	} else {
		// else when close to the mouse, don't move
		ghost.ani('floating');
		ghost.velocity.x = 0;
	}

	if (mouseIsPressed) {
		// the rotation is not part of the spinning animation
		ghost.rotation -= 10;
		ghost.ani('spinning');
	} else {
		ghost.rotation = 0;
	}

	// up and down keys to change the scale
	// note that scaling the image quality deteriorates
	// and scaling to a negative value flips the image
	if (keyIsDown('ArrowUp')) ghost.scale += 0.05;
	if (keyIsDown('ArrowDown')) ghost.scale -= 0.05;
}

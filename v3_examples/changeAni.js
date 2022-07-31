// Changing the sprites' animations
// position and transformations: rotation, scale, mirror
// move the mouse and click
// press and hold the up and down keys

let ghost;

async function setup() {
	createCanvas(800, 300);

	// create a new sprite and add the 3 animations
	ghost = new Sprite(400, 150, 50, 100);

	// loadAni is short for loadAnimation
	// loadAni(name, firstFrame, amountOfFrames)
	await ghost.loadAni('floating', 'assets/ghost_standing0001.png', 7);

	// offset is the distance of the animation from the center of the sprite
	// in this case since the animations have different heights, I offset 18
	// pixels from the center
	ghost.ani.offset.y = 18;
	// the .ani or .animation property stores the animation the sprite is
	// currently playing. Each animation you load will be automatically
	// set to the current animation. You can use this feature to change
	// an animation's properties without needing to store it in a
	// separate variable.

	await ghost.loadAni('moving', 'assets/ghost_walk0001.png', 4);

	await ghost.loadAni('spinning', 'assets/ghost_spin0001.png', 3);
}

function draw() {
	background(255);

	// if mouse is to the left
	if (mouseX < ghost.x - 10) {
		// you can change the sprite's animation by setting .ani to the
		// name of an animation
		ghost.ani = 'moving';
		ghost.mirrorX = true; // flip horizontally
		ghost.vel.x = -2;
	} else if (mouseX > ghost.x + 10) {
		// if mouse is to the right
		ghost.ani = 'moving';
		ghost.mirrorX = false; // unflip
		ghost.vel.x = 2;
	} else {
		// else when close to the mouse, don't move
		ghost.ani = 'floating';
		ghost.vel.x = 0;
	}

	if (mouseIsPressed) {
		// the rotation is not part of the spinning animation
		ghost.rotation -= 10;
		ghost.ani = 'spinning';
	} else {
		ghost.rotation = 0;
	}

	// up and down keys to change the scale
	// note that scaling the image quality deteriorates
	// and scaling to a negative value flips the image
	if (keyIsDown('ArrowUp')) ghost.scale += 0.05;
	if (keyIsDown('ArrowDown')) ghost.scale -= 0.05;
}

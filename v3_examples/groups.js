// Sprite Groups
// different groups are drawn in a different order and accessed as arrays

let clouds, ghosts, asterisk;

function preload() {
	// Most games have groups of sprites that have similar properties
	// and behaviors such as pills and ghosts in PacMan.
	clouds = new Group();
	clouds.layer = 0;
	clouds.collider = 'none'; // no physics body collider
	//     addAnimation(startFramePath, lastFrameIndex)
	clouds.addAnimation('assets/cloud_pulsing0001.png', 7);
	clouds.animation.frameDelay = 40;

	ghosts = new Group();
	ghosts.layer = 1;
	ghosts.collider = 'none';
	ghosts.addAnimation('assets/ghost_standing0001.png', 7);
	ghosts.animation.frameDelay = 30;

	asterisk = new Sprite(0, 0);
	asterisk.layer = 2;
	asterisk.addAnimation('assets/asterisk_normal0001.png', 3);
	asterisk.animation.frameDelay = 8;
}

function setup() {
	createCanvas(800, 400);

	asterisk.x = random(0, width);
	asterisk.y = random(0, height);

	// assign new sprites to the respective groups
	for (let i = 0; i < 6; i++) {
		// You can use sprite groups to easily create sprites that have
		// the same traits as other sprites in the group.
		new ghosts.Sprite(random(0, width), random(0, height));

		let cloud = new clouds.Sprite(random(0, width), random(0, height));
		// set a rotation speed
		cloud.rotationSpeed = -2;
	}
}

function draw() {
	background(255);

	// a group can be accessed like an array
	// the removed objects will be automatically removed from the groups as well
	for (let ghost of ghosts) {
		// moving all the ghosts y following a sin function (sinusoid)
		ghost.y += sin(frameCount * 3);
	}

	asterisk.moveTowards(mouseX, mouseY, 0.1);
}

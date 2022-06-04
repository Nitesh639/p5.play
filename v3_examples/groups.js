// Sprite Groups
// different groups are drawn in a diffent order and accessed as arrays

let clouds, ghosts, asterisk;

function preload() {
	// Most games have groups of sprites that have similar properties
	// and behaviors such as pills and ghosts in PacMan.
	// You can use sprite groups to easily create sprites that have
	// the same properties and behaviors as other sprites in the group.
	clouds = new Group();
	clouds.layer = 0;
	clouds.collider = 'none';
	clouds.addAnimation('pulsing', 'assets/cloud_pulsing0001.png', 'assets/cloud_pulsing0007.png');
	clouds.animations.pulsing.frameDelay = 40;

	ghosts = new Group();
	ghosts.layer = 1;
	ghosts.collider = 'none';
	ghosts.addAnimation('floating', 'assets/ghost_standing0001.png', 'assets/ghost_standing0007.png');
	ghosts.animations.floating.frameDelay = 30;

	asterisk = new Sprite(0, 0, 'n');
	asterisk.addAnimation('normal', 'assets/asterisk_normal0001.png', 'assets/asterisk_normal0003.png');
	asterisk.animations.normal.frameDelay = 8;
}

function setup() {
	createCanvas(800, 400);

	asterisk.x = random(0, width);
	asterisk.y = random(0, height);
	asterisk.layer = 2;

	// assign new sprites to the respective groups
	for (let i = 0; i < 6; i++) {
		ghosts.sprite(random(0, width), random(0, height));

		let cloud = clouds.sprite(random(0, width), random(0, height));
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

	asterisk.x = mouseX;
	asterisk.y = mouseY;
}

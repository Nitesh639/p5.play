//keyboard events
//capturing key presses and mouse buttons once
//press x and z or mouse left and right

let asterisk, ghost, platform;

let JUMP = 15;

function setup() {
	createCanvas(800, 400);
	world.gravity.y = 10;

	ghost = new Sprite(600, 200, 'kinematic');
	ghost.addAni('assets/ghost_spin0001.png', 3);

	asterisk = new Sprite(200, 200, 64);
	asterisk.addAnimation('assets/asterisk_normal0001.png', 3);
	asterisk.addAnimation('stretch', 'assets/asterisk_stretching0001.png', 8);

	asterisk.jump = function () {
		asterisk.ani = 'stretch';
		asterisk.ani.rewind();
		asterisk.vel.y = -JUMP;
	};

	platform = new Sprite(200, 300, 'static');
	platform.addAni('assets/small_platform0001.png', 3);
}

function draw() {
	background(255);

	fill(200);
	textAlign(CENTER);
	text('Press x and z', width / 2, 20);

	if (asterisk.collide(platform)) {
		asterisk.ani = 'normal';
	}

	/* TODO */

	//keyDown returns true for a cycle if the key was just pressed
	//during this cycle. Useful to capture instant events in the draw cycle
	//without moving game logic to the mousePressed() function
	//mouseWentDown works the same way with mouse input
	// if (keyWentDown('x') || mouseWentDown(LEFT)) {
	// 	asterisk.jump();
	// }

	// if (pressed({ key: 'x', mouse: 'left', contro: 'a' })) {
	// }

	// if (released('z', 'right')) {
	// }

	// if (held('z', 'right')) {
	// }

	//same as keyWentDown
	//RIGHT = right mouse button
	// if (keyWentUp('z') || mouseWentUp(RIGHT)) {
	// 	ghost.rotation = 0;
	// }

	//keyDown is similar to keyIsDown() except it accepts both key codes and characters
	// if (keyIsDown('z') || mouseDown(RIGHT)) {
	// 	ghost.rotation -= 10;
	// }
}

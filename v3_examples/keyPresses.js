//keyboard events
//capturing key presses and mouse buttons once
//press x and z or mouse left and right

let asterisk, ghost, platform;

let GRAVITY = 1;
let JUMP = 15;

function setup() {
	createCanvas(800, 400);
	world.gravity.y = 10;

	ghost = createSprite(600, 200, 'kinematic');
	ghost.addAnimation('normal', 'assets/ghost_spin0001.png', 'assets/ghost_spin0003.png');

	asterisk = createSprite(200, 200, 64);
	asterisk.addAnimation('normal', 'assets/asterisk_normal0001.png', 'assets/asterisk_normal0003.png');
	asterisk.addAnimation('stretch', 'assets/asterisk_stretching0001.png', 'assets/asterisk_stretching0008.png');

	asterisk.jump = function () {
		asterisk.changeAnimation('stretch');
		asterisk.animation.rewind();
		asterisk.velocity.y = -JUMP;
	};

	platform = createSprite(200, 300, 'static');
	platform.addAnimation('normal', 'assets/small_platform0001.png', 'assets/small_platform0003.png');
}

function draw() {
	background(255);

	fill(200);
	textAlign(CENTER);
	text('Press x and z', width / 2, 20);

	if (asterisk.collide(platform)) {
		asterisk.changeAnimation('normal');
	}

	/* TODO */

	//keyDown returns true for a cycle if the key was just pressed
	//during this cycle. Useful to capture instant events in the draw cycle
	//without moving game logic to the mousePressed() function
	//mouseWentDown works the same way with mouse input
	// if (keyWentDown('x') || mouseWentDown(LEFT)) {
	// 	asterisk.jump();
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

// Creating sprite using sprite sheets for animation

let mouse_moved = false;
let touch_started = false;
let tiles, explosion, player;

function preload() {
	width = 800;
	height = 400;

	new World(0, 2);

	// Create the exploding star sprite and add its animation
	explosion = new Sprite(width / 2, 100, 171, 158, 'none');
	explosion.spriteSheet = loadImage('assets/explode_sprite_sheet.png');
	explosion.addAni({ frames: 11, delay: 8 });

	// Create the Player sprite and add it's animations
	player = new Sprite(100, 200, 70, 94);
	player.spriteSheet = loadImage('assets/player_spritesheet.png');
	player.addAni('walk', [
		[0, 0],
		[71, 0],
		[142, 0],
		[0, 95],
		[71, 95],
		[142, 95],
		[213, 0],
		[284, 0],
		[213, 95],
		[355, 0],
		[284, 95]
	]);
	player.addAni('stand', [284, 95]);
	player.rotationLocked = true;

	// // Load tiles sprite sheet from frames array once frames array is ready
	// tiles = new Group();
	// tiles.collider = 'static';
	// tiles.w = 70;
	// tiles.h = 70;
	// tiles.spriteSheet = loadImage('assets/tiles_spritesheet.png');
	// // Load the frame data for the tiles
	// tileFrames = loadJSON('assets/tiles.json');
	// tiles.addAnis(tileFrames);

	// // Draw the ground tiles
	// for (let x = 0; x < 840; x += 70) {
	// 	new tiles.Sprite('snow', x, 365);
	// }

	// // Draw the sign tiles
	// new tiles.Sprite('signExit', 700, 295, 'none');
	// new tiles.Sprite('signRight', 0, 295, 'none');
}

function setup() {
	createCanvas(800, 400);
}

function draw() {
	background(0);

	// Mobile friendly controls
	let eventX;
	if (isTouch()) {
		eventX = touchX;
	} else {
		eventX = mouseX;
	}

	//if mouse is to the left
	if (eventX < player.x - 10) {
		player.changeAni('walk');
		// flip horizontally
		player.mirrorX = true;
		// move left
		player.vel.x = -2;
	} else if (eventX > player.x + 10) {
		player.changeAni('walk');
		// flip horizontally
		player.mirrorX = false;
		// move right
		player.vel.x = 2;
	} else {
		player.changeAni('stand');
		//if close to the mouse, don't move
		player.vel.x = 0;
	}

	if (mouseIsPressed) allSprites.debug = true;
	else allSprites.debug = false;
}

function keyPressed() {
	if (key == ' ') {
		player.vel.y = -3;
	}
}

function touchStarted() {
	touch_started = true;
}

function mouseMoved() {
	mouse_moved = true;
}

function isTouch() {
	return touch_started && !mouse_moved;
}

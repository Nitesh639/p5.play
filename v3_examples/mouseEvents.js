//mouse states and mouse events on sprites
//click and hold the mouse button while overing on the sprites

let asterisk, ghost, draggedSprite;

async function setup() {
	createCanvas(800, 400);

	ghost = new Sprite(200, 200);
	await ghost.loadAni('assets/ghost_spin0001.png', 3);

	asterisk = new Sprite(600, 200, 110);
	await asterisk.loadAni('stretch', 'assets/asterisk_stretching0001.png', 8);
	await asterisk.loadAni('transform', 'assets/asterisk_circle0001.png', 8);
	asterisk.ani.looping = false;
	await asterisk.loadAni('assets/asterisk_normal0001.png', 3);

	asterisk.mouseOver = () => {
		asterisk.ani = 'stretch';
	};

	asterisk.mouseOut = () => {
		if (asterisk.ani.name == 'transform') {
			// reverse the transform animation (use ! before the animation name),
			// when it's completed play the default animation
			asterisk.ani = ['!transform', 'default'];
		} else {
			asterisk.ani = 'default';
		}
	};

	asterisk.mousePressed = () => {
		asterisk.ani = 'transform';
		asterisk.ani.play(0); // play the animation starting from frame 0
	};

	asterisk.mouseReleased = () => {
		asterisk.ani = ['!transform', 'default'];
	};
}

function draw() {
	background(255);

	if (ghost.mouseIsOver) ghost.rotation -= 5;

	ghost.visible = !ghost.mouseIsPressed;
}

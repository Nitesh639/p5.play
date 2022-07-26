//mouse states and mouse events on sprites
//click and hold the mouse button while overing on the sprites

let asterisk, ghost, draggedSprite;

function setup() {
	createCanvas(800, 400);

	ghost = new Sprite(200, 200);
	ghost.addAnimation('assets/ghost_spin0001.png', 3);
	//detect the mouse position and click on this sprite
	//if no collider is defined, the image bounding box will be checked
	ghost.mouseActive = true;

	asterisk = new Sprite(600, 200, 64);
	asterisk.addAnimation('assets/asterisk_normal0001.png', 3);
	asterisk.addAnimation('stretch', 'assets/asterisk_stretching0001.png', 8);
	asterisk.addAnimation('transform', 'assets/asterisk_circle0001.png', 8);

	//I can assign functions to be called upon specific mouse events
	//within the function "this" will reference the sprite that triggered the event
	asterisk.mouseOver = () => {
		asterisk.ani = 'stretch';
	};

	asterisk.mouseOut = () => {
		asterisk.ani = 'default';
	};

	asterisk.mousePressed = () => {
		asterisk.ani = 'transform';
		asterisk.ani.looping = false;
		asterisk.ani.goToFrame(asterisk.animation.lastFrame);
	};

	asterisk.mouseReleased = () => {
		asterisk.ani = ['transform', 'default'];
		asterisk.ani.looping = false;
		asterisk.ani.goToFrame(0);
	};
}

function draw() {
	background(255);

	//if a sprite is mouseActive true I can check if the mouse is over its collider
	//and if the button is pressed
	if (ghost.mouseIsOver) ghost.rotation -= 5;

	ghost.visible = !ghost.mouseIsPressed;
}

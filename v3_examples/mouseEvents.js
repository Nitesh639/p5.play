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
	asterisk.onMouseOver = function () {
		this.changeAnimation('stretch');
	};

	asterisk.onMouseOut = function () {
		this.changeAnimation('normal');
	};

	asterisk.onMousePressed = function () {
		this.changeAnimation('transform');
		this.animation.goToFrame(this.animation.getLastFrame());
		if (draggedSprite == null) {
			draggedSprite = this;
		}
	};

	asterisk.onMouseReleased = function () {
		this.changeAnimation('transform');
		this.animation.goToFrame(0);
		if (draggedSprite == this) {
			draggedSprite = null;
		}
	};
}

function draw() {
	background(255);

	if (draggedSprite != null) {
		draggedSprite.position.x = mouseX;
		draggedSprite.position.y = mouseY;
	}

	//if a sprite is mouseActive true I can check if the mouse is over its collider
	//and if the button is pressed
	if (ghost.mouseIsOver) ghost.rotation -= 10;

	ghost.visible = !ghost.mouseIsPressed;
}

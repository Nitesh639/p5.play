// Changing the sprites' appearance
// press the mouse and move the cursor to control the animations

let box;
let asterisk;
let ghost;
let cloud;
let asteriskImg;
let ghostAni;

function preload() {
	// all images and animations should be preloaded in the
	// p5.js preload() function to avoid visual delays
	asteriskImg = loadImage('assets/asterisk.png');
	ghostAni = loadAnimation('assets/ghost_standing0001.png', 'assets/ghost_standing0007.png');

	// create a sprite with a placeholder rectangle as visual component
	box = createSprite(100, 150, 50, 100);
	// change the color of the placeholder
	box.shapeColor = color(222, 125, 2);

	// create a sprite and associate an existing image as visual component
	// it is not necessary to specify the dimensions
	asterisk = createSprite(300, 150);
	asterisk.addImage(asteriskImg);

	// create a sprite and associate an existing animation as visual component
	// since a sprite can have multiple images and animations
	// the first parameter must be a label identifying the animation
	ghost = createSprite(500, 150, 50, 100);
	ghost.addAnimation('floating', ghostAni);

	// alternative usage:
	// create a sprite and associate a non existing animation to it
	// the first parameter must be a label
	cloud = createSprite(700, 150, 50, 100);
	cloud.addAnimation('breathing', 'assets/cloud_breathing0001.png', 'assets/cloud_breathing0005.png');
}

function setup() {
	createCanvas(800, 300);
}

function draw() {
	background(255, 255, 255);

	// all the methods and properties of the current animation will be
	// accessible from the .animation property of the sprite

	// stop/play a sprite animation
	if (mouseIsPressed) {
		ghost.animation.stop();
	} else {
		ghost.animation.play();
	}

	// change the frame in relation to the mouse x position
	let frame = round(map(mouseX, 0, width, 0, cloud.animation.getLastFrame(), true));
	// note: frames must be integer numbers so I have to round the result of map

	cloud.animation.changeFrame(frame);
}

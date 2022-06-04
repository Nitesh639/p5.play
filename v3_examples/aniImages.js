// Create animations from multiple images

// SpriteAnimations like p5 images should be stored in variables
// in order to be displayed during the draw cycle
let ghostAni, shapeShifterAni;

// images and animations should be loaded in the
// preload p5.js function
function preload() {
	// create an animation from a list of images
	// each image will be uses as one frame in the animation
	shapeShifterAni = loadAnimation(
		'assets/asterisk.png',
		'assets/triangle.png',
		'assets/square.png',
		'assets/cloud.png',
		'assets/star.png',
		'assets/mess.png',
		'assets/monster.png'
	);

	// change the animation frame after 10 draw loops
	// the default is 4
	shapeShifterAni.frameDelay = 10;

	// create an animation from a sequence of numbered images
	// pass the first and the last file name and the function
	// will find the ones in between (if they exist)
	ghostAni = loadAnimation('assets/ghost_standing0001.png', 'assets/ghost_standing0007.png');
}

function setup() {
	createCanvas(800, 300);
}

function draw() {
	background(255);

	// the animation function is similar to the p5.js image function
	// specify the SpriteAnimation instance and its x, y position
	// calling the animation function changes the animation's frame
	// according to its frameDelay rate
	animation(ghostAni, 300, 150);
	animation(shapeShifterAni, 500, 150);
}

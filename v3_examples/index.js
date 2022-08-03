let args = {};
{
	let params = new URLSearchParams(location.href.split('?')[1]);
	for (let pair of params.entries()) {
		args[pair[0]] = pair[1];
	}
}

let examples = {
	Sprites: {
		creation: 'creation',
		appearance: 'appearance',
		spritesheets: 'Sprite Sheets',
		movements: 'movements',
		life: 'lifespan and visibility',
		layer: 'layer and drawing order',
		groups: 'groups',
		customDraw: 'custom draw function'
	},
	Animation: {
		aniImages: 'Image based',
		aniSpriteSheet: 'SpriteSheet based',
		changeAni: 'change animation',
		aniControl: 'control'
	},
	Physics: {
		collisions: 'collide, overlap, displace',
		groupCollisions: 'group collisions and events',
		customColliders: 'custom colliders',
		bounces: 'bounces [BUG]',
		collisions5: 'point and pixel overlap [TODO]',
		displace: 'Group Displacement',
		culling: 'Culling offscreen sprites'
	},
	'User Input': {
		mouseEvents: 'Mouse events on sprites',
		keyPresses: 'Keyboard and mouse input [TODO]'
	},
	Camera: {
		camera: 'Using the virtual camera [TODO]',
		mouseCamera: 'Mouse events with camera [TODO]'
	},
	Advanced: {
		ballPit: 'Ball Pit',
		drop: 'Drop',
		hourglass: 'Hourglass',
		tumbler: 'Tumbler',
		tunneling: 'Tunneling',
		slowBounce: 'Slow Bounce',
		fullBounce: 'Full Bounce [BUG]',
		pickup: 'Pickup'
	},
	Shapes: {
		hexagon: 'Hexagon',
		polygons: 'Polygons',
		star: 'Star'
	},
	Tiles: {
		tiles: 'Tiles [TODO]'
	},
	Games: {
		pong: 'Pong [TODO]',
		asteroids: 'Asteroids [TODO]',
		breakout: 'Breakout [TODO]',
		flappyBird: 'Flappy Bird [TODO]'
	}
};

let loc = location.href.includes('index') ? 'index' : 'v3';

let ih = '';
for (let category in examples) {
	ih += `<div><h4>${category}</h4>`;
	for (let name in examples[category]) {
		let description = examples[category][name];
		ih += `
<a class="dropdown-item" role="menuitem" href="${loc}.html?fileName=${name}.js">${description}</a>
`;
	}
	ih += `</div>`;
}
let ul = document.getElementById('examples');
ul.innerHTML += ih;

let originalCode;

$(async () => {
	let file = args.fileName || 'creation.js';
	originalCode = `console.log('running ${file}');\n\n`;
	originalCode += await (await fetch(file)).text();
	startMain();
	console.log('example loaded');
	editor.setValue(originalCode, -1);
	playEditor();
});

function undoAllChanges() {
	editor.setValue(originalCode, -1);
	playEditor();
}

function run() {
	playEditor();
}

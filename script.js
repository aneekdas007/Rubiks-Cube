function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

var pieces = document.getElementsByClassName('piece');
var faces = document.getElementsByClassName('faces');
var pcCopy = pieces[0].cloneNode(true);
pieces[0].remove();
var details = [{}];

function getRandInt(min, max){
	return Math.floor(Math.random() * (max - min + 1) + min);
}
function randColor(){
	var color = "#";
	for(var i=1; i<=6; i++){
		var rand = getRandInt(0,15);
		var arr = ['a','b','c','d','e','f'];
		if (rand > 9) {
			for(var j=10; j<=15; j++){
				if (rand == j){
					rand = arr[j-10];
					break;
				}
			}
		}
		color += rand;
	}
	return color;
}

function transform(x,y,z,rotate){
	var str = 'translateX(calc('+x+' * var(--size))) translateY(calc('+y+' * var(--size))) translateZ(calc('+z+' * var(--size)))';
	return str;
}

function rotate(i,x,y,z){
	var elem = document.getElementById('p'+i);
	var tr = elem.style.transform;
	var newTr;
	var idx = tr.indexOf('rotate');
	var axis, axisNo, ang, sign = 1;
	var initAngle = (x || y || z);

	if (x)
		axisNo = 0;
	else if (y)
		axisNo = 1;
	else if (z)
		axisNo = 2;

	axis = details[i].rotate[axisNo];
	if (axis.startsWith('-')){
		sign = -1;
		axis = axis.substring(1);
	}
	ang = sign * initAngle;
	newTr = tr + ' rotate'+axis+'('+ang+'deg)';	

	for(var j=0; j<=2; j++){
		if (axisNo == j) { // swap (j+1), (j+2)
			var a = j+1, b = j+2;
			if (a > 2)
				a -= 3;
			if (b > 2)
				b -= 3;
			var axisA = details[i].rotate[a];
			var axisB = details[i].rotate[b];
			if (initAngle > 0) {
				details[i].rotate[b] = axisA;
				if (axisB.startsWith('-')) {
					axisB = axisB.substring(1);
				}
				else{
					axisB = '-'+axisB;
				}
				details[i].rotate[a] = axisB;
			}
			else if(initAngle < 0){
				details[i].rotate[a] = axisB;
				if (axisA.startsWith('-')) {
					axisA = axisA.substring(1);
				}
				else{
					axisA = '-'+axisA;
				}
				details[i].rotate[b] = axisA;
			}
		}
	}

	return newTr;
	
}

var count = 0;
for(var x=-1; x<=1; x++){
	for(var y=-1; y<=1; y++){
		for(var z=-1; z<=1; z++){
			if (x == 0 && y == 0 && z == 0) {
				continue;
			}
			else{
				details[count] = {x:x, y:y, z:z, rotate: ['X','Y','Z']};
				var str = transform(x,y,z);
				var newPc = pcCopy.cloneNode(true);
				cube.appendChild(newPc);
				newPc.style.transform = str;
				newPc.id = 'p'+count;
				count++;
			}
		}
	}
}

for(var i=0; i<faces.length; i++){
	//faces[i].style.background = randColor();
}


for(var i=0; i<pieces.length; i++){
	if (details[i].x == -1) {
		var c = 0;
		for(var f=0; f<faces.length; f++){
			if (pieces[i].contains(faces[f]) &&
				faces[f].classList.contains('left')) {
				faces[f].classList.add('o');
				c++;
				if (c >= 9) {
					break;
				}
			}
		}
	}

	else if (details[i].x == 1) {
		var c = 0;
		for(var f=0; f<faces.length; f++){
			if (pieces[i].contains(faces[f]) &&
				faces[f].classList.contains('right')) {
				faces[f].classList.add('r');
				c++;
				if (c >= 9) {
					break;
				}
			}
		}
	}

	if (details[i].y == -1) {
		var c = 0;
		for(var f=0; f<faces.length; f++){
			if (pieces[i].contains(faces[f]) &&
				faces[f].classList.contains('top')) {
				faces[f].classList.add('y');
				c++;
				if (c >= 9) {
					break;
				}
			}
		}
	}

	else if (details[i].y == 1) {
		var c = 0;
		for(var f=0; f<faces.length; f++){
			if (pieces[i].contains(faces[f]) &&
				faces[f].classList.contains('bottom')) {
				faces[f].classList.add('w');
				c++;
				if (c >= 9) {
					break;
				}
			}
		}
	}

	if (details[i].z == -1) {
		var c = 0;
		for(var f=0; f<faces.length; f++){
			if (pieces[i].contains(faces[f]) &&
				faces[f].classList.contains('back')) {
				faces[f].classList.add('g');
				c++;
				if (c >= 9) {
					break;
				}
			}
		}
	}

	else if (details[i].z == 1) {
		var c = 0;
		for(var f=0; f<faces.length; f++){
			if (pieces[i].contains(faces[f]) &&
				faces[f].classList.contains('front')) {
				faces[f].classList.add('b');
				c++;
				if (c >= 9) {
					break;
				}
			}
		}
	}
}

for(var i=0; i<pieces.length; i++){
	var origin = '';
	if (details[i].x == -1) {
		origin += 'calc(1.5 * var(--size)) ';
	}
	else if (details[i].x == 0) {
		origin += 'calc(0.5 * var(--size)) ';
	}
	else if (details[i].x == 1) {
		origin += 'calc(-0.5 * var(--size)) ';
	}

	if (details[i].y == -1) {
		origin += 'calc(1.5 * var(--size)) ';
	}
	else if (details[i].y == 0) {
		origin += 'calc(0.5 * var(--size)) ';
	}
	else if (details[i].y == 1) {
		origin += 'calc(-0.5 * var(--size)) ';
	}

	if (details[i].z == -1) {
		origin += 'calc(1 * var(--size))';
	}
	else if (details[i].z == 0) {
		origin += 'calc(0 * var(--size))';
	}
	else if (details[i].z == 1) {
		origin += 'calc(-1 * var(--size))';
	}

	pieces[i].style.transformOrigin = origin;
}


function removeClass(elem, cl, tr){
	setTimeout(function(){
		elem.style.transform = tr;
		elem.classList.remove(cl);
	},200);
}

function changePos(i, move, dir){
	if ((move == 'right' && dir == 1) ||
		(move == 'left' && dir == -1)) {
		if (details[i].y * details[i].z == 1) {
			details[i].y *= -1;
		}
		else if (details[i].y * details[i].z == -1) {
			details[i].z *= -1;
		}
		else if (details[i].z == 0) {
			details[i].z = details[i].y;
			details[i].y = 0;
		}
		else if (details[i].y == 0) {
			details[i].y = -(details[i].z);
			details[i].z = 0;
		}
	}
	else if ((move == 'right' && dir == -1) ||
		(move == 'left' && dir == 1)) {
		if (details[i].y * details[i].z == 1) {
			details[i].z *= -1;
		}
		else if (details[i].y * details[i].z == -1) {
			details[i].y *= -1;
		}
		else if (details[i].z == 0) {
			details[i].z = -(details[i].y);
			details[i].y = 0;
		}
		else if (details[i].y == 0) {
			details[i].y = details[i].z;
			details[i].z = 0;
		}
	}

	else if ((move == 'up' && dir == 1) ||
		(move == 'down' && dir == -1)) {
		if (details[i].x * details[i].z == 1) {
			details[i].x *= -1;
		}
		else if (details[i].x * details[i].z == -1) {
			details[i].z *= -1;
		}
		else if (details[i].z == 0) {
			details[i].z = details[i].x;
			details[i].x = 0;
		}
		else if (details[i].x == 0) {
			details[i].x = -(details[i].z);
			details[i].z = 0;
		}
	}
	else if ((move == 'up' && dir == -1) ||
		(move == 'down' && dir == 1)) {
		if (details[i].x * details[i].z == 1) {
			details[i].z *= -1;
		}
		else if (details[i].x * details[i].z == -1) {
			details[i].x *= -1;
		}
		else if (details[i].z == 0) {
			details[i].z = -(details[i].x);
			details[i].x = 0;
		}
		else if (details[i].x == 0) {
			details[i].x = details[i].z;
			details[i].z = 0;
		}
	}

	else if ((move == 'front' && dir == 1) ||
		(move == 'back' && dir == -1)) {
		if (details[i].x * details[i].y == 1) {
			details[i].x *= -1;
		}
		else if (details[i].x * details[i].y == -1) {
			details[i].y *= -1;
		}
		else if (details[i].y == 0) {
			details[i].y = details[i].x;
			details[i].x = 0;
		}
		else if (details[i].x == 0) {
			details[i].x = -(details[i].y);
			details[i].y = 0;
		}
	}
	else if ((move == 'front' && dir == -1) ||
		(move == 'back' && dir == 1)) {
		if (details[i].x * details[i].y == 1) {
			details[i].y *= -1;
		}
		else if (details[i].x * details[i].y == -1) {
			details[i].x *= -1;
		}
		else if (details[i].y == 0) {
			details[i].y = -(details[i].x);
			details[i].x = 0;
		}
		else if (details[i].x == 0) {
			details[i].x = details[i].y;
			details[i].y = 0;
		}
	}
}

function right(dir){
	var count = 0;
	if(!dir) dir = 1;
	else if (Math.abs(dir) != 1) return;

	for(var i=0; i<pieces.length; i++){
		if (count >= 9) {
			break;
		}
		if (details[i].x == 1) {
			p = document.getElementById('p'+String(i));
			var pTransform = rotate(i,dir*90,0,0);
			p.style.transform = pTransform;
			count++;
			changePos(i,'right',dir);
		}
	}
}

function left(dir){
	var count = 0;
	if(!dir) dir = 1;
	else if (Math.abs(dir) != 1) return;

	for(var i=0; i<pieces.length; i++){
		if (count >= 9) {
			break;
		}
		if (details[i].x == -1) {
			p = document.getElementById('p'+String(i));
			var pTransform = rotate(i,-dir*90,0,0);
			p.style.transform = pTransform;
			count++;
			changePos(i,'left',dir);
		}
	}
}

function up(dir){
	var count = 0;
	if(!dir) dir = 1;
	else if (Math.abs(dir) != 1) return;

	for(var i=0; i<pieces.length; i++){
		if (count >= 9) {
			break;
		}
		if (details[i].y == -1) {
			p = document.getElementById('p'+String(i));
			var pTransform = rotate(i,0,-dir*90,0);
			p.style.transform = pTransform;
			count++;
			changePos(i,'up',dir);
		}
	}
}

function down(dir){
	var count = 0;
	if(!dir) dir = 1;
	else if (Math.abs(dir) != 1) return;

	for(var i=0; i<pieces.length; i++){
		if (count >= 9) {
			break;
		}
		if (details[i].y == 1) {
			p = document.getElementById('p'+String(i));
			var pTransform = rotate(i,0,dir*90,0);
			p.style.transform = pTransform;
			count++;
			changePos(i,'down',dir);
		}
	}
}

function front(dir){
	var count = 0;
	if(!dir) dir = 1;
	else if (Math.abs(dir) != 1) return;

	for(var i=0; i<pieces.length; i++){
		if (count >= 9) {
			break;
		}
		if (details[i].z == 1) {
			p = document.getElementById('p'+String(i));
			var pTransform = rotate(i,0,0,dir*90);
			p.style.transform = pTransform;
			count++;
			changePos(i,'front',dir);
		}
	}
}

function back(dir){
	var count = 0;
	if(!dir) dir = 1;
	else if (Math.abs(dir) != 1) return;

	for(var i=0; i<pieces.length; i++){
		if (count >= 9) {
			break;
		}
		if (details[i].z == -1) {
			p = document.getElementById('p'+String(i));
			var pTransform = rotate(i,0,0,-dir*90);
			p.style.transform = pTransform;
			count++;
			changePos(i,'back',dir);
		}
	}
}

function rotateX(dir){
	if(!dir) dir = 1;
	else if (Math.abs(dir) != 1) return;

	for(var i=0; i<pieces.length; i++){
		p = document.getElementById('p'+String(i));
		var pTransform = rotate(i,dir*90,0,0);
		p.style.transform = pTransform;
		changePos(i,'right',dir);
	}
}

function rotateY(dir){
	if(!dir) dir = 1;
	else if (Math.abs(dir) != 1) return;

	for(var i=0; i<pieces.length; i++){
		p = document.getElementById('p'+String(i));
		var pTransform = rotate(i,0,dir*90,0);
		p.style.transform = pTransform;
		changePos(i,'down',dir);
	}
}

function rotateZ(dir){
	if(!dir) dir = 1;
	else if (Math.abs(dir) != 1) return;

	for(var i=0; i<pieces.length; i++){
		p = document.getElementById('p'+String(i));
		var pTransform = rotate(i,0,0,dir*90);
		p.style.transform = pTransform;
		changePos(i,'front',dir);
	}
}

async function scramble(moves){
	if (!moves)
		moves = 20;
	var rots = ['right','left','up','down','front','back'];
	for(var i=1; i<=moves; i++){
		var rot = rots[getRandInt(0,5)];
		var dir = getRandInt(0,1);
		if (dir == 0)
			dir = -1;
		eval(rot+'('+dir+')');
		await sleep(300);
	}
}


scramb.onclick = function(){
	scramble(20);
}
rotZ.onclick = function(){
	rotateZ();
}
Zrot.onclick = function(){
	rotateZ(-1);
}
btnR.onclick = function(){
	right();
}
btnL.onclick = function(){
	left();
}
btnU.onclick = function(){
	up();
}
btnD.onclick = function(){
	down();
}
btnF.onclick = function(){
	front();
}
btnB.onclick = function(){
	back();
}
btnRp.onclick = function(){
	right(-1);
}
btnLp.onclick = function(){
	left(-1);
}
btnUp.onclick = function(){
	up(-1);
}
btnDp.onclick = function(){
	down(-1);
}
btnFp.onclick = function(){
	front(-1);
}
btnBp.onclick = function(){
	back(-1);
}
upBtn.onclick = function(){
	rotateX(-1);
}
downBtn.onclick = function(){
	rotateX();
}
leftBtn.onclick = function(){
	rotateY();
}
rightBtn.onclick = function(){
	rotateY(-1);
}
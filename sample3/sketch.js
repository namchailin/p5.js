let blinkTimer = 0;
let blinkState = false;

let mouthOpen = false;
let eyesLook = 0;      // -1 왼, 0 정면, 1 오른
let blushOn = true;
let hairColor = false; // false=기본, true=금발
let bgColor = 0;       // 0~2 배경 변경
let necklaceOn = true;
let winkLeft = false;

function setup() {
  createCanvas(600, 400);
  
  // saveGif('character', 5);
}

function draw() {
  // 배경색 선택
  if (bgColor == 0) background(242, 244, 248);
  else if (bgColor == 1) background(255, 243, 245);
  else background(240, 248, 240);

  let hR = hairColor ? 200 : 76;
  let hG = hairColor ? 160 : 44;
  let hB = hairColor ? 60 : 45;

  // 마우스 위치에 따라 눈 방향
  if (mouseX < 200) eyesLook = -1;
  else if (mouseX > 400) eyesLook = 1;
  else eyesLook = 0;

  // 깜빡임 타이머
  blinkTimer++;
  if (blinkTimer > 150) { blinkState = true; }
  if (blinkTimer > 160) { blinkState = false; blinkTimer = 0; }

  noStroke();
  fill(248, 248, 250);
  ellipse(300, 390, 300, 180);

  fill(241, 217, 214);
  rect(270, 220, 60, 90, 20);

  fill(hR, hG, hB);
  ellipse(300, 190, 270, 290);
  triangle(175, 155, 145, 320, 220, 320);
  triangle(425, 155, 455, 320, 380, 320);

  fill(248, 229, 231);
  ellipse(300, 180, 180, 220);

  fill(hR, hG, hB);
  triangle(235, 60, 225, 145, 243, 150);
  triangle(255, 58, 245, 148, 262, 152);
  triangle(275, 55, 265, 150, 282, 154);
  triangle(295, 54, 287, 150, 303, 154);
  triangle(315, 55, 307, 150, 323, 154);
  triangle(335, 58, 327, 148, 343, 152);

  fill(248, 229, 231);
  ellipse(214, 178, 18, 30);
  ellipse(386, 178, 18, 30);

  // 볼터치
  if (blushOn) {
    noStroke();
    fill(250, 180, 195, 160);
    ellipse(245, 212, 34, 22);
    ellipse(355, 212, 34, 22);
  }

  stroke(95, 72, 75);
  strokeWeight(3);
  line(245, 142, 280, 138);
  line(320, 138, 355, 142);

  // 눈동자 이동
  let eyeShift = eyesLook * 5;

  noStroke();
  fill(255);
  ellipse(262, 164, 38, 24);
  ellipse(338, 164, 38, 24);

  if (blinkState) {
    fill(248, 229, 231);
    ellipse(262, 164, 40, 28);
    ellipse(338, 164, 40, 28);
  } else {
    if (winkLeft) {
      noStroke();
      fill(248, 229, 231);
      ellipse(262, 164, 40, 28);
    } else {
      fill(45, 34, 34);
      ellipse(262 + eyeShift, 166, 16, 16);
    }
    fill(45, 34, 34);
    ellipse(338 + eyeShift, 166, 16, 16);
    fill(255);
    ellipse(258 + eyeShift, 162, 5, 5);
    ellipse(334 + eyeShift, 162, 5, 5);
  }

  noFill();
  stroke(110, 85, 88);
  strokeWeight(2);
  arc(262, 160, 40, 20, PI, TWO_PI);
  arc(338, 160, 40, 20, PI, TWO_PI);

  stroke(220, 184, 186);
  strokeWeight(3);
  line(300, 174, 295, 214);
  line(295, 214, 306, 218);
  arc(300, 214, 22, 12, 0.2, PI - 0.2);

  // 입 (스페이스바로 열기)
  if (mouthOpen) {
    noStroke();
    fill(200, 100, 115);
    ellipse(300, 242, 50, 22);
    fill(255, 220, 220);
    ellipse(300, 246, 36, 12);
  } else {
    stroke(215, 129, 146);
    strokeWeight(3);
    noFill();
    arc(300, 236, 66, 22, 0.2, PI - 0.2);
    stroke(233, 173, 186);
    strokeWeight(2);
    arc(300, 239, 46, 12, 0.2, PI - 0.2);
  }

  noStroke();
  fill(hR, hG, hB);
  rect(210, 105, 18, 230, 20);
  rect(372, 105, 18, 230, 20);
  rect(180, 150, 16, 190, 20);
  rect(404, 150, 16, 190, 20);

  if (necklaceOn) {
    stroke(215, 217, 223);
    strokeWeight(2);
    noFill();
    arc(300, 282, 60, 48, 0.3, PI - 0.3);
    noStroke();
    fill(186, 195, 205);
    ellipse(300, 304, 12, 12);
    fill(232, 234, 238);
    ellipse(300, 314, 8, 10);
  }
}

function mousePressed() {
  winkLeft = !winkLeft;
}

function keyPressed() {
  if (key == ' ') mouthOpen = !mouthOpen;
  if (key == 'b' || key == 'B') blushOn = !blushOn;
  if (key == 'h' || key == 'H') hairColor = !hairColor;
  if (key == 'n' || key == 'N') necklaceOn = !necklaceOn;
  if (key == 'c' || key == 'C') bgColor = (bgColor + 1) % 3;
}
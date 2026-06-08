function setup() {
  createCanvas(600, 400);
  // GIF 저장 시 아래 줄 주석 해제 후 한 번만 실행 → 6초 녹화 후 자동 다운로드
  // saveGif("abstract_anim", 6);
}

function draw() {
  background(250, 245, 235);

  let t = frameCount * 0.04;   // 공통 시간 변수

  // 사각형 (좌우/상하 흔들림 + 색상 변화)
  let pink = lerpColor(color(200, 100, 120), color(230, 60, 90), (sin(t) + 1) / 2);
  fill(pink);
  rect(140 + sin(t) * 18, 200, 160, 100);          // 좌우로 흔들림
  fill(80, 140, 200);
  rect(310, 120 + cos(t * 1.2) * 12, 130, 90);     // 상하로 흔들림

  // 원 (크기 펄스)
  let s1 = map(sin(t * 1.5), -1, 1, 60, 100);      // 크기 변화
  fill(255, 200, 0, 180);
  ellipse(220, 150, s1, s1);
  fill(0, 200, 150, 180);
  ellipse(250, 170, 80, 80);

  // 삼각형 (흰 삼각형이 위아래로 떠다님)
  fill(50);
  triangle(60, 300, 140, 230, 170, 350);
  push();
  translate(0, sin(t * 0.8) * 8);
  fill(255);
  triangle(420, 80, 500, 200, 360, 180);
  pop();

  // 선
  stroke(0);
  strokeWeight(3);
  line(50, 50, 200, 40);
  line(350, 360, 550, 350);

  // 꾸미기 (점은 떠다니고, 가운데 원은 색+크기 변화)
  noStroke();
  fill(30);
  circle(100 + cos(t) * 6, 80, 20);
  circle(500, 90 + sin(t) * 6, 25);
  fill(20);
  ellipse(290, 220, 90, 90);
  let pulse = map(sin(t * 2), -1, 1, 30, 55);      // 크기 변화
  let g = map(sin(t), -1, 1, 120, 230);            // 색상 변화
  fill(255, g, 0);
  ellipse(290, 220, pulse, pulse);
}
// 추상화 그리기
function setup() {
  createCanvas(600, 400);
  background(250, 245, 235);

  // 사각형
  fill(200, 100, 120);
  rect(140, 200, 160, 100);

  fill(80, 140, 200);
  rect(310, 120, 130, 90);

  // 원
  fill(255, 200, 0, 180);
  ellipse(220, 150, 80, 80);

  fill(0, 200, 150, 180);
  ellipse(250, 170, 80, 80);

  // 삼각형
  fill(50);
  triangle(60, 300, 140, 230, 170, 350);

  fill(255);
  triangle(420, 80, 500, 200, 360, 180);

  // 선 
  stroke(0);
  strokeWeight(3);
  line(50, 50, 200, 40);

  line(350, 360, 550, 350);

  // 꾸미기
  noStroke();
  fill(30);
  circle(100, 80, 20);
  circle(500, 90, 25);

  fill(20);
  ellipse(290, 220, 90, 90);

  fill(255, 180, 0);
  ellipse(290, 220, 40, 40);
}
let img;
let imgNext;
let current = "home";

function preload() {
  img = loadImage("homepage.png");
  imgNext = loadImage("pagina1.png");
}

function setup() {
  createCanvas(img.width, img.height);
}

function draw() {
  if (current === "home") {
    image(img, 0, 0);
  } else if (current === "next") {
    image(imgNext, 0, 0);
  }
}

function mousePressed() {
  // --- HOTSPOT HOMEPAGE → PAGINA1 ---
  if (current === "home") {
    let bx = 223;
    let by = 1073;
    let bw = 200;
    let bh = 150;

    if (mouseX > bx && mouseX < bx + bw &&
        mouseY > by && mouseY < by + bh) {

      current = "next";
      resizeCanvas(imgNext.width, imgNext.height);
    }
  }

  // --- HOTSPOT PAGINA1 → CHIUDI (X) ---
  if (current === "next") {
    let xbx = 92;   // posizione X
    let xby = 111;  // posizione Y
    let xbw = 80;   // larghezza cliccabile invisibile
    let xbh = 80;   // altezza cliccabile invisibile

    if (mouseX > xbx && mouseX < xbx + xbw &&
        mouseY > xby && mouseY < xby + xbh) {

      current = "home";
      resizeCanvas(img.width, img.height);
    }
  }
}

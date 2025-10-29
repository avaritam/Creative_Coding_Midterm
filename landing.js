let bubbles = []
let draggingBubble = null
let totalMerges = 0
let MERGE_THRESHOLD = 2
let fadeAlpha = 0
let transitioning = false
let customFont

class Bubble {
  constructor(x, y, r) {
    this.x = x
    this.y = y
    this.r = r
    this.xspeed = random(-1, 1)
    this.yspeed = random(-1, 1)
  }

  move() {
    this.x += this.xspeed
    this.y += this.yspeed
    this.xspeed += random(-0.05, 0.05)
    this.yspeed += random(-0.05, 0.05)
    this.xspeed = constrain(this.xspeed, -2, 2)
    this.yspeed = constrain(this.yspeed, -2, 2)
    if (this.x - this.r < 0) { this.x = this.r; this.xspeed *= -1 }
    if (this.x + this.r > width) { this.x = width - this.r; this.xspeed *= -1 }
    if (this.y - this.r < 0) { this.y = this.r; this.yspeed *= -1 }
    if (this.y + this.r > height - 10) { this.y = height - this.r - 10; this.yspeed *= -1 }
  }

  display() {
    push()
    translate(this.x, this.y)
    let g = drawingContext.createRadialGradient(-this.r * 0.3, -this.r * 0.3, this.r * 0.1, 0, 0, this.r)
    g.addColorStop(0, 'rgba(255, 255, 255, 0.9)')
    g.addColorStop(0.3, 'rgba(173, 216, 255, 0.6)')
    g.addColorStop(0.6, 'rgba(120, 180, 255, 0.4)')
    g.addColorStop(1, 'rgba(60, 100, 200, 0.15)')
    drawingContext.fillStyle = g

    let scalar = map(sin(frameCount / 10), -1, 1, 0, 1)
    ellipse(0, 0, this.r * (2 + scalar))
    fill(255, 255, 255, 60)
    ellipse(-this.r * 0.4, -this.r * 0.4, this.r * 0.2)
    pop()
  }

  isHovered(px, py) {
    return dist(px, py, this.x, this.y) < this.r
  }

  intersects(other) {
    return dist(this.x, this.y, other.x, other.y) < this.r + other.r * 0.8
  }
}

function preload() {
  customFont = loadFont("RoyalAvenueDemo.otf")
}

function setup() {
  createCanvas(windowWidth, windowHeight)
  textAlign(CENTER, CENTER)
  noStroke()
  for (let i = 0; i < 15; i++) {
    bubbles.push(new Bubble(random(width), random(height), random(40, 90)))
  }
}

function draw() {
  background(15, 20, 35)

  for (let b of bubbles) {
    b.move()
    b.display()
  }

  if (draggingBubble) {
    draggingBubble.x = mouseX
    draggingBubble.y = mouseY
  }

  fill(255, 230)
  textSize(30)
  textFont(customFont)
  let wiggleX = sin(frameCount * 0.05) * 3
  let wiggleY = cos(frameCount * 0.03) * 6
  text("Welcome to Avaris landing page.", width / 2 + wiggleX, height / 2 - 40 + wiggleY)
  text("Drag & combine bubbles until it takes you to the next page!", width / 2 + wiggleX, height / 2 + 10 + wiggleY)

  if (transitioning) {
    fadeAlpha += 5
    fill(15, 20, 35, fadeAlpha)
    rect(0, 0, width, height)
    if (fadeAlpha >= 255) {
      window.location.href = "page1.html"
    }
  }
}

function mousePressed() {
  for (let b of bubbles) {
    if (b.isHovered(mouseX, mouseY)) {
      draggingBubble = b
      break
    }
  }
}

function mouseReleased() {
  if (draggingBubble) {
    for (let other of bubbles) {
      if (other !== draggingBubble && draggingBubble.intersects(other)) {
        mergeBubbles(draggingBubble, other)
        break
      }
    }
  }
  draggingBubble = null
}

function mergeBubbles(b1, b2) {
  let newR = sqrt(b1.r * b1.r + b2.r * b2.r)
  let newX = (b1.x + b2.x) / 2
  let newY = (b1.y + b2.y) / 2
  let merged = new Bubble(newX, newY, newR)
  bubbles = bubbles.filter(b => b !== b1 && b !== b2)
  bubbles.push(merged)
  totalMerges++
  if (totalMerges > MERGE_THRESHOLD) {
    transitioning = true
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight)
}

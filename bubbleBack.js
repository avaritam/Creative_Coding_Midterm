let bubbles = []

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

    if (this.x - this.r < 0){ this.x = this.r; this.xspeed *= -1 }
    if (this.x + this.r > width){ this.x = width - this.r; this.xspeed *= -1 }
    if (this.y - this.r < 0){ this.y = this.r; this.yspeed *= -1 }
    if (this.y + this.r > height){ this.y = height - this.r; this.yspeed *= -1 }
  }

  display() {
    push()
    translate(this.x, this.y)
    let g = drawingContext.createRadialGradient(
      -this.r * 0.3, -this.r * 0.3, this.r * 0.1,
      0, 0, this.r
    )
    g.addColorStop(0, 'rgba(255,255,255,0.9)')
    g.addColorStop(0.3, 'rgba(173,216,255,0.6)')
    g.addColorStop(0.6, 'rgba(120,180,255,0.4)')
    g.addColorStop(1, 'rgba(60,100,200,0.15)')
    drawingContext.fillStyle = g
    ellipse(0, 0, this.r*2)
    pop()
  }
}

function setup() {
  let cnv = createCanvas(windowWidth, windowHeight)
  cnv.position(0,0)
  cnv.style('z-index','0')
  noStroke()
  for (let i=0;i<15;i++){
    bubbles.push(new Bubble(random(width), random(height), random(40,90)))
  }
}

function draw() {
  clear()
  for (let b of bubbles){
    b.move()
    b.display()
  }
}
let bubbles = []
let cam
let camX, camY, camW, camH
let customFont
const camAspect = 4/3

function preload(){
  customFont = loadFont("RoyalAvenueDemo.otf")
}

class Bubble {
  constructor(x, y, r) {
    this.x = x
    this.y = y
    this.r = r
    this.xspeed = random(-1,1)
    this.yspeed = random(-1,1)
  }

  move() {
    this.x += this.xspeed
    this.y += this.yspeed
    this.xspeed += random(-0.05,0.05)
    this.yspeed += random(-0.05,0.05)
    this.xspeed = constrain(this.xspeed,-2,2)
    this.yspeed = constrain(this.yspeed,-2,2)
    if(this.x-this.r<0){
        this.x=this.r; this.xspeed*=-1
    }
    if(this.x+this.r>width){
        this.x=width-this.r; this.xspeed*=-1
    }
    if(this.y-this.r<0){
        this.y=this.r; this.yspeed*=-1
    }
    if(this.y+this.r>height){
        this.y=height-this.r; this.yspeed*=-1
    }
  }

  display() {
    push()
    translate(this.x,this.y)
    stroke(100,100)
    strokeWeight(1)
    let g = drawingContext.createRadialGradient(-this.r*0.3,-this.r*0.3,this.r*0.1,0,0,this.r)
    g.addColorStop(0,'rgba(100,100,150,0.8)')
    g.addColorStop(0.3,'rgba(60,60,100,0.6)')
    g.addColorStop(0.6,'rgba(40,40,80,0.4)')
    g.addColorStop(1,'rgba(20,20,50,0.15)')
    drawingContext.fillStyle = g
    ellipse(0,0,this.r*2)
    pop()
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight)
  calculateCamera()
  cam = createCapture(VIDEO)
  cam.size(camW, camH)
  cam.hide()
  textFont(customFont)
  textAlign(CENTER, CENTER)
  for(let i=0;i<15;i++){
    bubbles.push(new Bubble(random(width), random(height), random(40,80)))
  }
}

function draw() {
  background(15,20,35)
  
  let wiggleX = sin(frameCount * 0.05) * 3
  let wiggleY = cos(frameCount * 0.03) * 6
  
  fill(255)
  textSize(28)
  text("Thank you for visiting Avaris Website!", width/2 + wiggleX, camY - 100 + wiggleY)

  push()
  translate(camX + camW, camY)
  scale(-1,1)
  image(cam, 0, 0, camW, camH)
  pop()

  for(let b of bubbles){
    b.move()
    b.display()
  }
}


function windowResized(){
  resizeCanvas(windowWidth, windowHeight)
  calculateCamera()
  cam.size(camW, camH)
}

function calculateCamera(){
  camW = width*0.8
  camH = camW/camAspect
  if(camH>height*0.6){
    camH = height*0.6
    camW = camH*camAspect
  }
  camX = (width-camW)/2
  camY = 150
}
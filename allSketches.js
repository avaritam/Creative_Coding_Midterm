let butterflies = []
let box = {
    x: 0,
    y: 0,
    w: 400,
    h: 400,
    dragging: false,
    resizing: false,
    offsetX: 0,
    offsetY: 0,
    cornerSize: 15,
    isMovingBox: false
}

let x = 200
let y = 200
let col1, col2, col

let notes = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88]
let balls = []
let started = false

class Butterfly {
    constructor(x, y) {
        this.x = x
        this.y = y
        this.wingSize = random(40, 60)
        this.xV = random(-1, 1.5)
        this.yV = random(-1, 1.5)
        this.leftWingCol = color(random(255), random(255), random(255))
        this.rightWingCol = color(random(255), random(255), random(255))
        this.bodyCol = color(random(255), random(255), random(255))
        this.flapSpeed = random(0.05, 0.15)
        this.flapAngle = 0
    }

    move() {
        this.x += this.xV
        this.y += this.yV
        this.flapAngle = sin(frameCount * this.flapSpeed) * 15
        if (this.x - this.wingSize < 0) { this.xV *= -1; this.x = this.wingSize }
        if (this.x + this.wingSize > 400) { this.xV *= -1; this.x = 400 - this.wingSize }
        if (this.y - this.wingSize < 0) { this.yV *= -1; this.y = this.wingSize }
        if (this.y + this.wingSize > 400) { this.yV *= -1; this.y = 400 - this.wingSize }
    }

    display(offsetY) {
        push()
        translate(this.x, this.y + offsetY)
        push()
        rotate(-this.flapAngle)
        fill(this.leftWingCol)
        ellipse(-this.wingSize * 0.5, -10, this.wingSize, this.wingSize * 0.5)
        ellipse(-this.wingSize * 0.5, 10, this.wingSize, this.wingSize * 0.5)
        pop()
        push()
        rotate(this.flapAngle)
        fill(this.rightWingCol)
        ellipse(this.wingSize * 0.5, -10, this.wingSize, this.wingSize * 0.5)
        ellipse(this.wingSize * 0.5, 10, this.wingSize, this.wingSize * 0.5)
        pop()
        fill(this.bodyCol)
        ellipse(0, 0, this.wingSize / 4, this.wingSize)
        pop()
    }
}

class Ball {
    constructor(x, y) {
        this.x = x
        this.y = y
        this.size = 40
        this.xSpeed = random(-5, 5)
        this.ySpeed = random(-5, 5)
        this.osc = null
    }

    update(offsetY) {
        this.x += this.xSpeed
        this.y += this.ySpeed
        if (this.x < this.size / 2) { this.x = this.size / 2; this.xSpeed *= -1; this.sound() }
        if (this.x > 400 - this.size / 2) { this.x = 400 - this.size / 2; this.xSpeed *= -1; this.sound() }
        if (this.y < 0) { this.y = 0; this.ySpeed *= -1; this.sound() }
        if (this.y > 400) { this.y = 400; this.ySpeed *= -1; this.sound() }
    }

    display(offsetY) {
        ellipse(this.x, this.y + offsetY, this.size)
    }

    sound() {
        if (started) {
            if (!this.osc) { this.osc = new p5.Oscillator('sine'); this.osc.start(); this.osc.amp(0) }
            let i = round(map(this.x, 0, 400, 0, notes.length - 1))
            this.osc.freq(notes[i])
            this.osc.amp(0.5, 0.05)
            this.osc.amp(0, 0.5, 0.1)
        }
    }
}

function setup() {
    let canvas = createCanvas(400, 400 * 3 + 80)
    canvas.parent("sketchContainer")
    angleMode(DEGREES)
    background(255)
    noStroke()
    col1 = color(101, 171, 201)
    col2 = color(184, 101, 201)
}

function draw() {
    background(255)

    let offset = 0
    push()
    noFill()
    stroke(0)
    strokeWeight(2)
    rect(0, offset, 400, 400)
    pop()
    butterflies.forEach(b => b.display(offset))
    offset += 400 + 20

    x += random(-400, 400)
    y += random(-400, 400)
    if (x > 400) x = random(0, 400)
    if (x < 0) x = random(0, 400)
    if (y > 400) y = random(0, 400)
    if (y < 0) y = random(0, 400)
    let i = map(x, 0, 400, 0, 1)
    let col = lerpColor(col1, col2, i)
    filter(BLUR)
    fill(col)
    ellipse(x, y + offset, 100, 100)
    offset += 400 + 20

    balls.forEach(b => { b.display(offset); b.update(offset) })
}

function mousePressed() {
    box.isMovingBox = false
    if (mouseX >= 0 && mouseX <= 400 && mouseY >= 0 && mouseY <= 400) {
        butterflies.push(new Butterfly(mouseX, mouseY))
    }
    if (mouseX >= 0 && mouseX <= 400 && mouseY >= 420 && mouseY <= 820) {
        col1 = color(random(255), random(255), random(255))
        col2 = color(random(255), random(255), random(255))
    }
    if (mouseX >= 0 && mouseX <= 400 && mouseY >= 840 && mouseY <= 1240) {
        userStartAudio()
        started = true
        balls.push(new Ball(mouseX, mouseY - 840))
    }
}

function mouseDragged() {
    if (box.dragging) {
        box.x = mouseX - box.offsetX
        box.y = mouseY - box.offsetY
        box.isMovingBox = true
    } else if (box.resizing) {
        box.w = max(50, mouseX - box.x)
        box.h = max(50, mouseY - box.y)
        box.isMovingBox = true
    }
}

function mouseReleased() {
    box.dragging = false
    box.resizing = false
}
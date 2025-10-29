const sketch1 = s => {
    let butterflies = []

    let box = {
        x: 50,
        y: 50,
        w: 300,
        h: 250,
        dragging: false,
        resizing: false,
        offsetX: 0,
        offsetY: 0,
        cornerSize: 15,
        isMovingBox: false
    }

    class Butterfly {
        constructor(x, y) {
            this.x = x
            this.y = y
            this.wingSize = s.random(40, 60)
            let hueLeft = s.random(0, 360)
            let hueRight = s.random(0, 360)
            let sat = s.random(20, 60)
            let bright = s.random(40, 70)
            this.leftWingCol = s.color(hueLeft, sat, bright)
            this.rightWingCol = s.color(hueRight, sat, bright)
            this.bodyCol = s.color((hueLeft + hueRight) / 2, sat * 0.8, bright * 0.5)
            this.flapSpeed = s.random(0.01, 0.03)
            this.noiseOffsetX = s.random(1000)
            this.noiseOffsetY = s.random(1000)
            this.flapNoiseOffset = s.random(1000)
        }

        move() {
            this.x += s.map(s.noise(this.noiseOffsetX), 0, 1, -1.5, 1.5)
            this.y += s.map(s.noise(this.noiseOffsetY), 0, 1, -1.5, 1.5)
            this.noiseOffsetX += 0.01
            this.noiseOffsetY += 0.01
            this.flapAngle = s.map(s.noise(this.flapNoiseOffset), 0, 1, -20, 20)
            this.flapNoiseOffset += this.flapSpeed
            this.x = s.constrain(this.x, this.wingSize, box.w - this.wingSize)
            this.y = s.constrain(this.y, this.wingSize, box.h - this.wingSize)
        }

        display() {
            s.push()
            s.translate(box.x + this.x, box.y + this.y)
            s.push()
            s.rotate(-this.flapAngle)
            s.fill(this.leftWingCol)
            s.ellipse(-this.wingSize * 0.5, -10, this.wingSize, this.wingSize * 0.5)
            s.ellipse(-this.wingSize * 0.5, 10, this.wingSize, this.wingSize * 0.5)
            s.pop()
            s.push()
            s.rotate(this.flapAngle)
            s.fill(this.rightWingCol)
            s.ellipse(this.wingSize * 0.5, -10, this.wingSize, this.wingSize * 0.5)
            s.ellipse(this.wingSize * 0.5, 10, this.wingSize, this.wingSize * 0.5)
            s.pop()
            s.fill(this.bodyCol)
            s.ellipse(0, 0, this.wingSize / 4, this.wingSize)
            s.pop()
        }
    }

    s.setup = () => {
        let canvas = s.createCanvas(400, 400)
        canvas.parent("sketch1Container")
        s.angleMode(s.DEGREES)
        s.colorMode(s.HSB, 360, 100, 100)
    }

    s.draw = () => {
        s.background(197.3, 18.3, 96.5)
        s.push()
        s.noFill()
        s.stroke(0)
        s.strokeWeight(2)
        s.rect(box.x, box.y, box.w, box.h)
        s.fill(0)
        s.rect(box.x + box.w - box.cornerSize, box.y + box.h - box.cornerSize, box.cornerSize, box.cornerSize)
        s.pop()
        butterflies.forEach(b => { b.move(); b.display() })
    }

    s.mousePressed = () => {
        box.isMovingBox = false
        if (s.mouseX > box.x + box.w - box.cornerSize && s.mouseX < box.x + box.w &&
            s.mouseY > box.y + box.h - box.cornerSize && s.mouseY < box.y + box.h) {
            box.resizing = true
            return
        }
        if (s.mouseX >= box.x && s.mouseX <= box.x + box.w &&
            s.mouseY >= box.y && s.mouseY <= box.y + box.h) {
            box.dragging = true
            box.offsetX = s.mouseX - box.x
            box.offsetY = s.mouseY - box.y
        }
    }

    s.mouseDragged = () => {
        if (box.dragging) {
            box.x = s.mouseX - box.offsetX
            box.y = s.mouseY - box.offsetY
            box.isMovingBox = true
        } else if (box.resizing) {
            box.w = s.max(50, s.mouseX - box.x)
            box.h = s.max(50, s.mouseY - box.y)
            box.isMovingBox = true
        }
    }

    s.mouseReleased = () => {
        if (!box.isMovingBox) {
            if (s.mouseX >= box.x && s.mouseX <= box.x + box.w &&
                s.mouseY >= box.y && s.mouseY <= box.y + box.h) {
                butterflies.push(new Butterfly(s.mouseX - box.x, s.mouseY - box.y))
            }
        }
        box.dragging = false
        box.resizing = false
    }
}

new p5(sketch1)

const sketch2 = s => {
    let x = 200, y = 200, col1, col2, col
    s.setup = () => {
        let canvas = s.createCanvas(400, 400)
        canvas.parent("sketch2Container")
        s.background(255)
        s.noStroke()
        col1 = s.color(101, 171, 201)
        col2 = s.color(184, 101, 201)
    }

    s.draw = () => {
        x += s.random(-s.width, s.width)
        y += s.random(-s.height, s.height)
        if (x > s.width) x = s.random(0, s.width)
        if (x < 0) x = s.random(0, s.width)
        if (y > s.height) y = s.random(0, s.height)
        if (y < 0) y = s.random(0, s.height)
        let i = s.map(x, 0, s.width, 0, 1)
        col = s.lerpColor(col1, col2, i)
        s.filter(s.BLUR)
        s.fill(col)
        s.ellipse(x, y, 100, 100)
    }

    s.mousePressed = () => {
        col1 = s.color(s.random(255), s.random(255), s.random(255))
        col2 = s.color(s.random(255), s.random(255), s.random(255))
    }
}

new p5(sketch2)
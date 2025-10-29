const sketch3 = s => {
  let diceList = [1,2,3,4,5,6]
  let player
  let bot

  s.setup = () => {
    let canvas = s.createCanvas(400, 400)
    canvas.parent("sketch3Container")
    s.background(220)
    s.textAlign(s.CENTER)
    s.textSize(30)
    s.text("DICE GAME!", s.width/2, s.height/2-10)
    s.textSize(20)
    s.text("Highest number wins.", s.width/2, s.height/2+30)
    s.text("[Click to Play]", s.width/2, s.height/2+70)
  }

  s.mousePressed = () => {
    s.background(220)
    player = s.random(diceList)
    bot = s.random(diceList)

    s.textSize(30)
    s.text("Player",100,100)
    s.text("Bot",300,100)
    s.text("Click to reroll.",200,390)

    s.fill('white')
    s.square(30,125,150)
    s.square(220,125,150)

    s.fill('black')
    if (player==1){ s.circle(105,200,30) }
    else if (player==2){ s.circle(55,250,30); s.circle(150,155,30) }
    else if (player==3){ s.circle(55,250,30); s.circle(105,205,30); s.circle(150,155,30) }
    else if (player==4){ s.circle(55,250,30); s.circle(55,155,30); s.circle(150,155,30); s.circle(150,250,30) }
    else if (player==5){ s.circle(55,250,30); s.circle(55,155,30); s.circle(105,205,30); s.circle(150,155,30); s.circle(150,250,30) }
    else if (player==6){ s.circle(55,250,30); s.circle(55,155,30); s.circle(55,205,30); s.circle(150,205,30); s.circle(150,155,30); s.circle(150,250,30) }

    if (bot==1){ s.circle(295,200,30) }
    else if (bot==2){ s.circle(250,250,30); s.circle(340,155,30) }
    else if (bot==3){ s.circle(245,250,30); s.circle(295,205,30); s.circle(340,155,30) }
    else if (bot==4){ s.circle(245,250,30); s.circle(245,155,30); s.circle(345,155,30); s.circle(345,250,30) }
    else if (bot==5){ s.circle(245,250,30); s.circle(245,155,30); s.circle(295,205,30); s.circle(340,155,30); s.circle(340,250,30) }
    else if (bot==6){ s.circle(245,250,30); s.circle(245,155,30); s.circle(245,205,30); s.circle(340,205,30); s.circle(340,155,30); s.circle(340,250,30) }

    s.textSize(50)
    s.textAlign(s.CENTER)
    if (player==bot){ s.text("DRAW!",200,340) }
    else if (player>bot){ s.text("YOU WIN!",200,350) }
    else { s.text("YOU LOSE!",200,350) }
  }
}

new p5(sketch3)
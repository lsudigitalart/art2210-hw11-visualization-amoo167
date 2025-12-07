let deltaData

function preload() {
  deltaData = loadTable('BTR_Airport_Signatory_Airlines_Passenger_Stats_20251129.csv', 'csv', 'header')
}

function setup() {
  createCanvas(1500, 1000)
  background(0, 50, 104)

  fill(255, 251, 242)
  textSize(45)
  text('Statistics of Delta Passengers Enplaning at BTR in 2025', 190, 90)

  textSize(40)
  text('Month', 725, 950)

  push()
  textSize(40)
  translate(70, 700)
  rotate(-HALF_PI)
  text('Number of Passengers', 0, 0)
  pop()
}

function draw() {
  let passengers = deltaData.getRowCount()
  
  for (let i = 0; i < passengers; i++) {
    let month = deltaData.getString(i, 'MONTH')
    let numPassengers = deltaData.getNum(i, 'DELTA')
    
    let x = 140 + i * 150
    let y = 795
    let barWidth = 65
    let barHeight = -numPassengers/23
    
    fill(227, 19, 44)
    stroke(255, 251, 242)
    rect(x, y, barWidth, barHeight)
    
    fill(255, 251, 242)
    textSize(25)
    textAlign(CENTER)
    text(month, x + barWidth/2, 850)

    push()
    textSize(25)
    translate(200, 250)
    rotate(-PI/4)
    text('11,481', 0, 0)
    pop()

    push()
    textSize(25)
    translate(350, 215)
    rotate(-PI/4)
    text('12,184', 0, 0)
    pop()

    push()
    textSize(25)
    translate(500, 190)
    rotate(-PI/4)
    text('12,722', 0, 0)
    pop()

    push()
    textSize(25)
    translate(650, 225)
    rotate(-PI/4)
    text('11,900', 0, 0)
    pop()

    push()
    textSize(25)
    translate(800, 225)
    rotate(-PI/4)
    text('11,846', 0, 0)
    pop()

    push()
    textSize(25)
    translate(950, 285)
    rotate(-PI/4)
    text('10,561', 0, 0)
    pop()

    push()
    textSize(25)
    translate(1100, 180)
    rotate(-PI/4)
    text('13,008', 0, 0)
    pop()

    push()
    textSize(25)
    translate(1250, 300)
    rotate(-PI/4)
    text('10,144', 0, 0)
    pop()

    push()
    textSize(25)
    translate(1400, 385)
    rotate(-PI/4)
    text('8,271', 0, 0)
    pop()
  }
}
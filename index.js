let homeBoard = document.getElementById("homeScore")
let guestBoard = document.getElementById("guestScore")
let homeCount = 0
let guestCount = 0


function home1(){
    homeCount += 1
    homeBoard.textContent = homeCount
}

function home2(){
    homeCount += 2
    homeBoard.textContent = homeCount
}

function home3(){
    homeCount += 3
    homeBoard.textContent = homeCount
}

function guest1(){
    guestCount += 1
    guestBoard.textContent = guestCount
}

function guest2(){
    guestCount += 2
    guestBoard.textContent = guestCount
}

function guest3(){
    guestCount += 3
    guestBoard.textContent = guestCount
}

function reset(){
    homeBoard.textContent = 0
    guestBoard.textContent = 0
}
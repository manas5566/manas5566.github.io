// hero scroll behavior

window.addEventListener("scroll", function () {

let scroll = window.scrollY

let photo = document.querySelector(".profile")
let navName = document.getElementById("nav-name")

// hero transition

if (scroll > 120) {

photo.style.opacity = "0"
navName.style.opacity = "1"

} else {

photo.style.opacity = "1"
navName.style.opacity = "0"

}

})



// section fade-in animation

const sections = document.querySelectorAll(".section")

function revealSections() {

sections.forEach(section => {

let sectionTop = section.getBoundingClientRect().top

if (sectionTop < window.innerHeight - 100) {

section.classList.add("show")

}

})

}



// experience card animation

const cards = document.querySelectorAll(".exp-card")

function revealCards() {

cards.forEach(card => {

let cardTop = card.getBoundingClientRect().top

if (cardTop < window.innerHeight - 80) {

card.classList.add("show")

}

})

}



// combined scroll listener

window.addEventListener("scroll", () => {

revealSections()
revealCards()

})



// trigger animations on page load

revealSections()
revealCards()


const projects = document.querySelectorAll(".project-card")

function revealProjects(){

projects.forEach(card=>{

let top = card.getBoundingClientRect().top

if(top < window.innerHeight - 100){

card.classList.add("show")

}

})

}

window.addEventListener("scroll",revealProjects)

revealProjects()


const competitions = document.querySelectorAll(".competition-card")

function revealCompetitions(){

competitions.forEach(card=>{

let top = card.getBoundingClientRect().top

if(top < window.innerHeight - 100){

card.classList.add("show")

}

})

}

window.addEventListener("scroll",revealCompetitions)

revealCompetitions()
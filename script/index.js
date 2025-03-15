

function loadButton(){
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res => res.json())
    .then(data => displayShow(data.data))
}


const displayShow = (data) =>{

    const btnContainer = document.getElementById('btn-container')

   for(let button of data){
    // console.log(button)
    const div = document.createElement("div")
    div.innerHTML = `
     <button class="btn btn-sm border-blue-600 hover:bg-blue-500 hover:text-white"><img src="assets/fa-book-open.png" alt="">Lesson-${button.level_no}</button>
    `
    btnContainer.appendChild(div)

   }
}

loadButton()



function loadCard(){
    fetch(`https://openapi.programming-hero.com/api/level/1`)
    .then(res => res.json())
    .then(cards => displayloadCard(cards.data))
}

const displayloadCard = (data) => {

    const cardContainer= document.getElementById('card-container')
    cardContainer.innerHTML= "";
    // console.log(data)
    data.forEach(card => {
        console.log(card)
        const div = document.createElement("div")
        div.innerHTML = `
        <div class="card border-gray-400 border-1  w-full bg-white">
  <div class="card-body items-center text-center">
    <h2 class="card-title text-2xl font-bold">${card.word}</h2>
    <p class="text-xl">${'Meaning /Pronounciation'}</p>
    <div class="flex gap-1 text-2xl">
    <p>${card.meaning}</p>/<p>${card.pronunciation}</p>
        </div>
    <div class="card-actions justify-end gap-32">
      <button class="btn bg-blue-100 "> <img class="w-5" src="https://img.icons8.com/?size=50&id=37303&format=png" alt=""></button>
      <button class="btn bg-blue-100 "><img class="w-5"  src="https://img.icons8.com/?size=48&id=4z1yhPM7YZ2R&format=png" alt=""></button>
    </div>
  </div>
</div>
        `
        cardContainer.appendChild(div)
        
    });
}

loadCard()

const clickLoadCard = (level) => {

    console.log(level)
}
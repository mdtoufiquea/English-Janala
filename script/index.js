
function remove(){
    const activeBtn = document.getElementsByClassName("active")

    for(let btn of activeBtn){
        btn.classList.remove("active")
    }
}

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
     <button id="btn-${button.level_no}" onclick="allCard(${button.level_no})" class="btn btn-sm border-blue-600 hover:bg-blue-500 hover:text-white"><img src="assets/fa-book-open.png" alt="">Lesson-${button.level_no}</button>
    `
    btnContainer.appendChild(div)

   }
}

loadButton()


const displayloadCard = (data) => {

    const cardContainer= document.getElementById('card-container')
    cardContainer.innerHTML= "";
    if(data.length === 0){

        cardContainer.innerHTML= `<div class="col-span-3 text-center py-20">
       <img class="mx-auto mb-2" src="assets/alert-error.png" alt="">
                <h1 class=" text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h1>
                <h1 class="text-3xl font-semibold mt-4 ">নেক্সট Lesson এ যান</h1>
            </div>
        `;
        return;
    }
    // console.log(data)
    data.forEach(card => {
        // console.log(card)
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

function allCard(id){
    const url = (`https://openapi.programming-hero.com/api/level/${id}`)
    
    fetch(url)
    .then(res => res.json())
    .then(data => {
        remove()
        const clicked = document.getElementById(`btn-${id}`)
        clicked.classList.add("active")
        // console.log(clicked)
        displayloadCard(data.data)
    })
}



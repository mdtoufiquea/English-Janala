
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



// function loadCard(){
//     fetch(`https://openapi.programming-hero.com/api/level/1`)
//     .then(res => res.json())
//     .then(cards => displayloadCard(cards.data))
// }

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

// function cardDetails(card){

//     const detailsSection = document.getElementById('details-section');

//    card.forEach(element => {
//     const div = document.createElement("div");
//     div.innerHTML = `
//      <dialog id="my-modal-${element.id}" class="modal">
//         <div class="modal-box border p-5">
//             <div class="p-5 border-2 border-blue-400 rounded-xl">
//                 <h1 class="font-bold text-lg">
//                     ${element.word} (<i class="fa-solid fa-microphone-lines"></i> :${element.pronunciation})
//                 </h1>
//                 <p class="pt-4 font-bold">Meaning</p>
//                 <p class="font-semibold">${card.meaning}</p>
//                 <p class="${element.sentence}"></p>
//                 <p class="pt-5 pb-1 font-bold">সমার্থক শব্দ গুলো
//                 </p>
//                 <button class="btn bg-slate-300">${element.synonyms[0]}</button>
//                 <button class="btn bg-slate-300">${element.synonyms[1]}</button>
//                 <button class="btn bg-slate-300">${element.synonyms[2]}</button>
//             </div>
//             <div class="modal-action">
//                 <form method="dialog">
//                     <button class="btn">Close</button>
//                 </form>
//             </div>
//         </div>
//     </dialog>
//     `
//     detailsSection.appendChild(div)
//    })
   
// }

// function cardDetailsShow(id){
//     const url = `https://openapi.programming-hero.com/api/words/${id}`;
//     fetch(url)
//     .then(res => res.json())
//     .then(data => cardDetails(data.data))

// }

document.getElementById('answer-1').style.display= 'none'
document.getElementById('answer-2').style.display= 'none'
document.getElementById('answer-3').style.display= 'none'
document.getElementById('answer-4').style.display= 'none'
document.getElementById('answer-5').style.display= 'none'
document.getElementById('icn-6').style.display= 'none'
document.getElementById('icn-7').style.display= 'none'
document.getElementById('icn-8').style.display= 'none'
document.getElementById('icn-9').style.display= 'none'
document.getElementById('icn-10').style.display= 'none'

document.getElementById('que-1').addEventListener('click', function(){
    document.getElementById('answer-1').style.display= 'block'
    document.getElementById('icn-6').style.display= 'block'
    document.getElementById('icn-1').style.display= 'none'
    
})
document.getElementById('que-2').addEventListener('click', function(){

    document.getElementById('answer-2').style.display= 'block'
    document.getElementById('icn-7').style.display= 'block'
    document.getElementById('icn-2').style.display= 'none'
})
document.getElementById('que-3').addEventListener('click', function(){

    document.getElementById('answer-3').style.display= 'block'
    document.getElementById('icn-8').style.display= 'block'
    document.getElementById('icn-3').style.display= 'none'
    
})
document.getElementById('que-4').addEventListener('click', function(){

    document.getElementById('answer-4').style.display= 'block'
    document.getElementById('icn-9').style.display= 'block'
    document.getElementById('icn-4').style.display= 'none'
})
document.getElementById('que-5').addEventListener('click', function(){

    document.getElementById('answer-5').style.display= 'block'
    document.getElementById('icn-10').style.display= 'block'
    document.getElementById('icn-5').style.display= 'none'
})
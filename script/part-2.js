document.getElementById('navbar-section').style.display="none"
document.getElementById('learn-section').style.display="none"
document.getElementById('questions-section').style.display="none"

document.getElementById('footer-section').style.marginTop = '600px'



document.getElementById('clicked-btn').addEventListener('click', function(){
    const name = document.getElementById('name').value

    const pin = document.getElementById('pin').value
    const pins = parseInt(pin);
    
    if(name !== "" && pin !== ""){
        if(pins === 123456){

            document.getElementById('navbar-section').style.display= "block"
            document.getElementById('learn-section').style.display= "block"
            document.getElementById('questions-section').style.display= "block"
            document.getElementById('benner-section').style.display= "none"
            document.getElementById('navbar-section').style.display= "flex"

            document.getElementById('footer-section').style.marginTop = '100px'
            
        }
        else{
            alert('Invalid code')
        }
    }
    else{
        alert('Enter your name and code')
    }
})


document.getElementById('btn-faq').addEventListener('click', function(){
    document.getElementById("questions-section").scrollIntoView({
        behavior: "smooth"
    });
    
})

document.getElementById('btn-learn').addEventListener('click', function(){


    document.getElementById("learn-section").scrollIntoView({
        behavior: "smooth"
    });

})


document.getElementById('loogout').addEventListener('click', function(){

    document.getElementById('navbar-section').style.display="none"
document.getElementById('learn-section').style.display="none"
document.getElementById('questions-section').style.display="none"
 document.getElementById('benner-section').style.display= "block"
 document.getElementById('benner-section').style.display= "flex"
document.getElementById('footer-section').style.marginTop = '600px'
})

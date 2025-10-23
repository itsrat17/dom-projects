const body = document.querySelector('body')
const buttons = document.querySelectorAll('.button')
buttons.forEach(function (button){
  console.log(button)
  button.addEventListener('click', function(event){
    if(event.target.id == 'grey'){
      body.style.backgroundColor = "grey" // or event.target.id as it is also grey
    }
    else if(event.target.id == "white"){
      body.style.backgroundColor = event.target.id
    }
    else if(event.target.id == "blue"){
      body.style.backgroundColor = event.target.id
    }
    else{
      body.style.backgroundColor = "yellow"
    }
  })
})
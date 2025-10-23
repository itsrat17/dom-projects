const clock = document.getElementById('clock')
//const clock = document.querySelector('#clock')

//but from this, this just gets consolled, we need it to refresh every second.

setInterval(function(){
  let date = new Date();
  console.log(date.toLocaleTimeString())
  clock.innerHTML = date.toLocaleTimeString()
}, 1000) //write the syntax like this only. or else, syntax error guaranteed
// we write 1000, because it is in milliSeconds, 1 second. the function gets repeated once a second.



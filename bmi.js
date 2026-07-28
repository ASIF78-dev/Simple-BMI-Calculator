const form = document.querySelector('form'); 
//this usecase will give empty value if we use it outside the event listener because the form is not submitted yet and the values are not available yet.
//const height = parseInt(document.querySelector('#height').value);

form.addEventListener('submit', function(e){
    e.preventDefault();

    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value); 
  const result = document.querySelector('.result');

  if(height === '' || isNaN(height) || height < 0){
    result.innerHTML=`Please give a valid height ${height}`;
      
  }else if(weight === '' || isNaN(weight) || weight < 0){
    result.innerHTML=`Please give a valid weight ${weight}`;
   }else{
    const bmi = (weight / ((height * height)/10000)).toFixed(2);
    //Show the result
    result.innerHTML=`<span>${bmi}</span>`; 


   }
})

















//Date & Time Live 
function updateDateTime() {
    const now = new Date(); 
    const currentDateTime = now.toLocaleString(); 

   
    document.getElementById('datetime').textContent = currentDateTime;
}


updateDateTime();


setInterval(updateDateTime, 1000);

//Form Validation

// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})() 
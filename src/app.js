const loginForm = document.querySelector('#loginForm')
const nameInput = document.querySelector('#name')
const emailInput = document.querySelector('#email')
const passwordInput = document.querySelector('#password')
const passwordagainInput = document.querySelector('#passwordagain')

loginForm.addEventListener('click',(event)=>{
    event.preventDefault()
    startCheck()
})
const startCheck = () => {
    const email = emailInput.value
    const emailRegex = '^[a-zA-Z0-9]+@[a-zA-Z0-9]+$'
    
    if(!email.match(emailRegex)){
        console.log('Nem felel meg az email!')
    }
}
loginForm.addEventListener('submit',(event)=>{
    event.preventDefault()
    if(passwordInput.value != passwordagainInput.value){
        console.log('Nem egyezik a jelszó')
    }else{
        console.log('megfelel')
    }
})


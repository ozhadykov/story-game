const healthInput = document.getElementById("health")
const heroForm = document.getElementById("hero-form")

healthInput.addEventListener('input', (event) => {
    if (event.target.value == '') {
        return
    }
    if (event.target.value > 20) {
        healthInput.value = '20'
    }
    if (event.target.value < 1) {
        healthInput.value = '1'
    }
})

heroForm.addEventListener('submit', 
    (event) => {
        event.preventDefault()
        console.log("Форма сдана!!");
        
    })
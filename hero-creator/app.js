const healthInput = document.getElementById("health")
const nameInput = document.getElementById("name")

const heroForm = document.getElementById("hero-form")

healthInput.addEventListener('beforeinput', (event) => {
    const allowedInputs = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', null]

    if (!allowedInputs.includes(event.data)) {
        console.log(event.data);
        event.preventDefault()
    }
})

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
        const formData = new FormData(heroForm)
        console.log(formData.get("health"));
    })
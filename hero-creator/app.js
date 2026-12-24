const healthInput = document.getElementById("health")
const powerInput = document.getElementById("power")
const nameInput = document.getElementById("name")

const heroForm = document.getElementById("hero-form")

const checkboxes = document.querySelectorAll('[name="abilities"]')

const allowedInputs = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', null]

for (const inputField of [healthInput, powerInput]) {
    inputField.addEventListener('beforeinput', (event) => {
        if (!allowedInputs.includes(event.data)) {
            event.preventDefault()
        }
    })

    inputField.addEventListener('input', (event) => {
        if (event.target.value == '') {
            return
        }
        if (event.target.value > 20) {
            inputField.value = '20'
        }
        if (event.target.value < 1) {
            inputField.value = '1'
        }
    })
}

heroForm.addEventListener('submit', 
    (event) => {
        event.preventDefault()
        const formData = new FormData(heroForm)

        const hero = {
            name: formData.get("name"),
            health: Number(formData.get("health")),
            power: Number(formData.get("power")),
            abilities: []
        }
        for (const ability of checkboxes) {
            if (ability.checked) {
                hero.abilities.push(ability.value)
            }
        }

        fetch("http://localhost:8000/story-game", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(hero)
        })
    })
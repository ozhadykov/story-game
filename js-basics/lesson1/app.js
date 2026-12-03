const damageButton = document.getElementById("damage-button")
const healingButton = document.getElementById("healing-button")
const reviveButton = document.getElementById("revive-button")

const healthStat = document.querySelector("#health")

let health = 100

function reflectHealth() {
    if (health <= 0) {
        healthStat.innerHTML = 'Вы умерли...'
        reviveButton.classList.add('visible')
    }
    else {
        healthStat.innerHTML = health
    }
}

damageButton.addEventListener(
    'click',
    () => {
        if (health <= 0) {
            return
        }
        health -= 10
        healthStat.classList.add('animated')
        reflectHealth()
    }
)

healingButton.addEventListener(
    'click',
    () => {
        if (health < 99 && health > 0) {
            health += 10
            reflectHealth()
        }
    }
)

reviveButton.addEventListener(
    'click',
    () => {
        health = 100
        reflectHealth()
        reviveButton.classList.remove('visible')
    }
)
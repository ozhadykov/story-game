const damageButton = document.getElementById("damage-button")
const healingButton = document.getElementById("healing-button")
const reviveButton = document.getElementById("revive-button")

const healthStat = document.querySelector("#health")
const heroName = document.querySelector(".hero-name")

const player = {
    name: 'Омар',
    health: 100,
    abilities: [
        "The Power of GOD",
        "The Power of sitting low"
    ]
}

function renderUI() {
    heroName.innerHTML = player.name
    player.abilities.forEach((ability) => console.log(ability))
}

function reflectHealth(dHealth) {
    player.health += dHealth
    if (player.health <= 0) {
        healthStat.innerHTML = 'Вы умерли...'
        reviveButton.classList.add('visible')
    }
    else {
        healthStat.innerHTML = player.health
    }
    setTimeout(
        () => healthStat.classList.remove('animated'),
        500
    )
}

damageButton.addEventListener(
    'click',
    () => {
        if (player.health <= 0) {
            return
        }
        healthStat.classList.add('animated')
        reflectHealth(-10)
    }
)

healingButton.addEventListener(
    'click',
    () => {
        if (player.health < 99 && player.health > 0) {
            reflectHealth(10)
        }
    }
)

reviveButton.addEventListener(
    'click',
    () => {
        player.health = 100
        reflectHealth(0)
        reviveButton.classList.remove('visible')
    }
)

renderUI()
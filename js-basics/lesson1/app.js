const damageButton = document.getElementById("damage-button")
const healingButton = document.getElementById("healing-button")

const auraButton = document.getElementById("aura-button")
const shameButton = document.getElementById("shame-button")

const reviveButton = document.getElementById("revive-button")
const saveButton = document.getElementById("save-button")

const healthStat = document.querySelector("#health")
const auraStat = document.querySelector("#aura")
const heroName = document.querySelector(".hero-name")

const player = {
    name: 'Омар',
    health: 100,
    aura: 100,
    abilities: [
        "Сила ГОСПОДА",
        "Низко сидеть",
        "БОЛЬШИЕ бицепсы"
    ]
}

function renderUI() {
    heroName.innerHTML = player.name
    player.abilities.forEach((ability) => console.log(ability))

    renderAbilities()
}

function renderAbilities() {
    let shownAbililiesList = document.querySelector(".abilities")
    shownAbililiesList.innerHTML = ''
    for (const ability of player.abilities) {
        shownAbililiesList.innerHTML += ('<div class="ability">' + ability + '</div>')
    }
}

function reflectHealth(dHealth) {
    player.health += dHealth
    if (player.health <= 0) {
        healthStat.innerHTML = 'Вы умерли...'
        reviveButton.classList.add('visible')
    }
    else {
        healthStat.innerHTML = 'Здоровье: ' + player.health
    }
    setTimeout(
        () => healthStat.classList.remove('animated'),
        500
    )
}

function reflectAura(dAura) {
    player.aura += dAura
    if (player.aura <= 0) {
        auraStat.innerHTML = 'Вы опозорились...'
        saveButton.classList.add('visible')
    }
    else {
        auraStat.innerHTML = 'Аура: ' + player.aura
    }
    setTimeout(
        () => auraStat.classList.remove('animated'),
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

auraButton.addEventListener(
    'click',
    () => {
        if (player.aura <= 0) {
            return
        }
        reflectAura(10)
    }
)

shameButton.addEventListener(
    'click',
    () => {
        if (player.aura <= 0) {
            return
        }
        auraStat.classList.add('animated')
        reflectAura(-10)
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

saveButton.addEventListener(
    'click',
    () => {
        player.aura = 100
        reflectAura(0)
        saveButton.classList.remove('visible')
    }
)

renderUI()
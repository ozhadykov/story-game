// const button = document.querySelectorAll(".button")
// DO NOT TOUCH THIS CODE

let damageButton = document.getElementById("damage-button")
let healingButton = document.getElementById("healing-button")
let reviveButton = document.getElementById("revive-button")

let health = 100

function noReviveBut () {
    document.querySelector(".actions").innerHTML = `                
        <button class="button" id="damage-button">
            Кнопка урона
        </button>
        <button class="button" id="healing-button">
            Кнопка лечения
        </button>
    `
    damageButton = document.getElementById("damage-button")
    healingButton = document.getElementById("healing-button")

    damageButton.addEventListener(
        "click",
        () => {
            if (health > 10) {
                health -= 10
                document.querySelector(".stats").innerHTML = health
            }
            else {
                health = -99
                document.querySelector(".stats").innerHTML = "You ded!"
                document.querySelector(".actions").innerHTML = `                
                    <button class="button" id="damage-button">
                        Кнопка урона
                    </button>
                    <button class="button" id="healing-button">
                        Кнопка лечения
                    </button>
                    <button class="button" id="revive-button">
                        Кнопка возрождение
                    </button>
                `
                damageButton = document.getElementById("damage-button")
                healingButton = document.getElementById("healing-button")
                reviveButton = document.getElementById("revive-button")

                reviveButton.addEventListener(
                    "click",
                    () => {
                        health = 100
                        document.querySelector(".stats").innerHTML = health
                        noReviveBut()
                    }
                )
            }
        }
    )

    healingButton.addEventListener(
        "click",
        () => {
            if (health < 91 && health > 0) {
                health += 10
                document.querySelector(".stats").innerHTML = health
            }
        }
    )
}

noReviveBut()
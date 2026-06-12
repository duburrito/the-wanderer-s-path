const dialogue = document.getElementById("dialogue-text");
const dialogueBox = document.getElementById("dialogue");

const campfire = document.getElementById("campfire");
const file = document.getElementById("file");
const photo = document.getElementById("photo");
const marker = document.getElementById("marker");
const flower = document.getElementById("flower");
const scene = document.getElementById("scene");

const windAudio = document.getElementById("windAudio");
const fireAudio = document.getElementById("fireAudio");

const continueBtn = document.getElementById("continueBtn");
const embers = document.getElementById("embers");

let fileRead = false;
let dialogueOpen = false;
let typing = false;

let cluesFound = 0;
let foundCampfire = false;
let foundFile = false;
let foundPhoto = false;

let cabinStage = 0;

let scene2Clues = 0;
let foundMask = false;
let foundNotebook = false;
let foundLantern = false;
let foundMemory = false;

let scene3Clues = 0;
let foundController = false;
let foundGlasses = false;
let foundSnack = false;

let typeInterval = null;

let scene4Clues = 0;
let foundPorchFlower = false;
let foundDoor = false;

/* =========================
   Audio
========================= */

window.addEventListener("click", () => {
    if (windAudio) {
        windAudio.volume = 0.45;
        windAudio.play();
    }

    if (fireAudio) {
        fireAudio.volume = 0.55;
        fireAudio.play();
    }
}, { once: true });

function updateAudioForScene2() {

    if (fireAudio) {

        fireAudio.volume = 0;

        setTimeout(() => {
            fireAudio.pause();
        }, 1000);
    }

    if (windAudio) {
        windAudio.volume = 0.8;
    }
}

/* =========================
   Typewriter System
========================= */

function typeText(text) {
    if (typeInterval) {
        clearInterval(typeInterval);
        typeInterval = null;
    }

    typing = true;
    dialogue.textContent = "";
    dialogueBox.classList.remove("hidden");
    dialogueOpen = true;

    let index = 0;

    typeInterval = setInterval(() => {
        if (index < text.length) {
            dialogue.textContent += text[index];
            index++;
        } else {
            clearInterval(typeInterval);
            typeInterval = null;
            typing = false;
        }
    }, 25);
}

dialogueBox.addEventListener("click", () => {
    if (typing) return;

    dialogueBox.classList.add("hidden");
    dialogueOpen = false;
});

/* =========================
   Opening Message
========================= */

window.addEventListener("load", () => {
    setTimeout(() => {
        typeText(
`The forest feels familiar.

You aren't sure why.`
        );
    }, 500);
});

/* =========================
   Scene 1 Interactions
========================= */

campfire.addEventListener("click", () => {
    if (dialogueOpen || typing) return;

    pulseFire();

    typeText(
`The fire has been burning for a long time.

Someone wanted it to stay lit.`
    );

    file.classList.remove("hidden");

    if (!foundCampfire) {
        foundCampfire = true;
        foundClue();
    }
});

photo.addEventListener("click", () => {
    if (dialogueOpen || typing) return;

    typeText(
`The photograph is badly damaged.

Only two figures remain visible.

Someone kept this.`
    );

    if (!foundPhoto) {
        foundPhoto = true;
        foundClue();
        revealPhoto();
    }
});

file.addEventListener("click", () => {
    if (dialogueOpen || typing) return;

    typeText(
`CASE FILE #0224

Records are incomplete.

An event occurred.

Evidence suggests it should not have happened.

Possible entity intervention? Anomaly? Timeline distortion?

Objective:

Follow the trail.`
    );

    fileRead = true;
    marker.classList.remove("hidden");

    if (!foundFile) {
        foundFile = true;
        foundClue();
    }
});

marker.addEventListener("click", () => {
    if (dialogueOpen || typing) return;
    if (!fileRead) return;

    typeText(
`The trail continues deeper into the woods.`
    );
});

if (flower) {
    flower.addEventListener("click", () => {
        if (dialogueOpen || typing) return;

        typeText(
`Someone cared enough to bring this here.

They didn't want to forget.`
        );
    });
}

continueBtn.addEventListener("click", () => {
    if (dialogueOpen || typing) return;

    goToScene2();
});

/* =========================
   Scene 1 Helper Functions
========================= */

function addFireflies(amount = 12) {
    for (let i = 0; i < amount; i++) {
        const firefly = document.createElement("div");

        firefly.classList.add("firefly");

        firefly.style.left = Math.random() * 100 + "%";
        firefly.style.top = Math.random() * 80 + "%";
        firefly.style.animationDelay = Math.random() * 5 + "s";

        scene.appendChild(firefly);
    }
}

function foundClue() {
    cluesFound++;
    brightenCabin();

    if (cluesFound >= 3) {
        continueBtn.classList.remove("hidden");
    }
}

function brightenCabin() {
    cabinStage++;

    const light = document.getElementById("cabin-light");
    if (!light) return;

    const size = 16 + cabinStage * 3;

    light.style.width = size + "px";
    light.style.height = size + "px";

    light.style.boxShadow =
        `0 0 ${20 + cabinStage * 10}px #ffd27a,
         0 0 ${40 + cabinStage * 15}px #ffd27a,
         0 0 ${60 + cabinStage * 20}px #ffd27a`;
}

function revealPhoto() {
    const polaroid = document.getElementById("polaroidImg");

    if (polaroid) {
        polaroid.src = "assets/images/polaroid_faded.png";
    }
}

function pulseFire() {
    const fire = document.getElementById("campfire");
    if (!fire) return;

    fire.style.transform = "translateX(-50%) scale(1.15)";

    setTimeout(() => {
        fire.style.transform = "translateX(-50%) scale(1)";
    }, 200);
}

/* =========================
   Embers
========================= */

function createEmber() {
    if (!embers) return;

    const ember = document.createElement("div");

    ember.classList.add("ember");

    ember.style.left = (20 + Math.random() * 40) + "px";
    ember.style.animationDuration = (2 + Math.random() * 2) + "s";

    ember.style.setProperty(
        "--drift",
        (Math.random() * 40 - 20) + "px"
    );

    embers.appendChild(ember);

    setTimeout(() => {
        ember.remove();
    }, 4000);
}

setInterval(createEmber, 300);

/* =========================
   Scene Transitions
========================= */

function goToScene2() {
    document.body.classList.add("fade-out");

    setTimeout(() => {
        loadScene2();
        document.body.classList.remove("fade-out");
    }, 1500);
}

/* =========================
   Scene 2
========================= */

function loadScene2() {
    updateAudioForScene2();

    scene2Clues = 0;
    foundMask = false;
    foundNotebook = false;
    foundLantern = false;
    foundMemory = false;

    dialogueOpen = false;
    typing = false;
    dialogue.textContent = "";

    dialogueBox.classList.add("hidden");

    if (typeInterval) {
    clearInterval(typeInterval);
    typeInterval = null;
}

    continueBtn.classList.add("hidden");
    continueBtn.textContent = "Continue →";

    scene.innerHTML = `
        <div id="cabin-light"></div>

        <div class="tree tree1"></div>
        <div class="tree tree2"></div>
        <div class="tree tree3"></div>
        <div class="tree tree4"></div>

        <div id="forest-path"></div>

        <div id="mask" class="object scene2-object">
            <img src="assets/images/maskie.png" alt="mask">
        </div>

        <div id="notebook" class="object scene2-object">
            <img src="assets/images/notebook.png">
        </div>
        <div id="lantern" class="object scene2-object">
            <img src="assets/images/lantern.png">
        </div>
        <div id="memory" class="object scene2-object">✦</div>
    `;

    document.getElementById("mask").addEventListener("click", () => {
        if (dialogueOpen || typing) return;

        typeText(
`The mask is worn and weathered.

Someone carried it everywhere.`
        );

        if (!foundMask) {
            foundMask = true;
            foundScene2Clue();
        }
    });

    document.getElementById("notebook").addEventListener("click", () => {
        if (dialogueOpen || typing) return;

        typeText(
`Entry #1

I wasn't looking for anything.

Then I found her.`
        );

        if (!foundNotebook) {
            foundNotebook = true;
            foundScene2Clue();
        }
    });

    document.getElementById("lantern").addEventListener("click", () => {
        if (dialogueOpen || typing) return;

        typeText(
`The flame still burns.

Someone wanted the path to remain visible.`
        );

        if (!foundLantern) {
            foundLantern = true;
            foundScene2Clue();
        }
    });

    document.getElementById("memory").addEventListener("click", () => {
        if (dialogueOpen || typing) return;

        typeText(
`A small fragment of something familiar.

You feel like it was left here for you.`
        );

        if (!foundMemory) {
            foundMemory = true;
            foundScene2Clue();
        }
    });

    typeText(
`The fire is behind you now.

The trail continues.`
    );
}

function goToScene3() {
    document.body.classList.add("fade-out");

    setTimeout(() => {
        loadScene3();
        document.body.classList.remove("fade-out");
    }, 1500);
}

function loadScene3() {
    scene3Clues = 0;
    foundController = false;
    foundGlasses = false;
    foundSnack = false;

    dialogueOpen = false;
    typing = false;

    dialogue.textContent = "";

    dialogueBox.classList.add("hidden");

    if (typeInterval) {
    clearInterval(typeInterval);
    typeInterval = null;
}  

    continueBtn.classList.add("hidden");
    continueBtn.textContent = "Continue to the cabin →";

    scene.innerHTML = `
        <div id="cabin-scene3">
            <img src="assets/images/cabin.png" alt="distant cabin">
        </div>

        <div class="tree tree1"></div>
        <div class="tree tree2"></div>
        <div class="tree tree3"></div>
        <div class="tree tree4"></div>

        <div id="clearing-light"></div>

        <div id="controller" class="object scene3-object">
            <img src="assets/images/controller.png" alt="controller">
        </div>

        <div id="glasses" class="object scene3-object">
            <img src="assets/images/glasses.png" alt="glasses">
        </div>

        <div id="snack" class="object scene3-object">
            <img src="assets/images/snack.png" alt="snack">
        </div>
    `;
addFireflies(10);
    document.getElementById("controller").addEventListener("click", () => {
        if (dialogueOpen || typing) return;

        typeText(`A controller rests in the grass.

Some connections begin with a game.

The important ones become something more.`);

        if (!foundController) {
            foundController = true;
            foundScene3Clue();
        }
    });

    document.getElementById("glasses").addEventListener("click", () => {
        if (dialogueOpen || typing) return;

        typeText(`A familiar pair of glasses.

The world always seemed a little clearer with them around.`);

        if (!foundGlasses) {
            foundGlasses = true;
            foundScene3Clue();
        }
    });

    document.getElementById("snack").addEventListener("click", () => {
        if (dialogueOpen || typing) return;

        typeText(`Someone packed provisions for the journey.

They knew you'd be coming.`);

        if (!foundSnack) {
            foundSnack = true;
            foundScene3Clue();
        }
    });

    typeText(`The trees begin to thin.

Something waits beyond the clearing.`);
}

function foundScene3Clue() {
    scene3Clues++;
    brightenCabin();

    if (scene3Clues >= 3) {
        continueBtn.textContent = "Continue to the cabin →";
        continueBtn.classList.remove("hidden");

        continueBtn.onclick = () => {
            if (dialogueOpen || typing) return;

            goToScene4();
        };
    }
}

function foundScene2Clue() {
    scene2Clues++;
    brightenCabin();

    if (scene2Clues >= 4) {
        continueBtn.textContent = "Continue toward the light →";
        continueBtn.classList.remove("hidden");

        continueBtn.onclick = () => {
            if (dialogueOpen || typing) return;
            goToScene3();
        };
    }
}

/* =========================
   Rare Cabin Flicker
========================= */

setInterval(() => {
    const light = document.getElementById("cabin-light");
    if (!light) return;

    light.style.opacity = "0.1";

    setTimeout(() => {
        light.style.opacity = "";
    }, 200);
}, 25000);

function goToScene4() {
    document.body.classList.add("fade-out");

    setTimeout(() => {
        loadScene4();
        document.body.classList.remove("fade-out");
    }, 1500);
}

function loadScene4() {
    scene4Clues = 0;
    foundPorchFlower = false;
    foundDoor = false;

    dialogueOpen = false;
    typing = false;

    updateAudioForScene4();

    const cabinAudio =
    document.getElementById("cabinAudio");

if (cabinAudio) {
    cabinAudio.volume = 0.4;
    cabinAudio.play();
}

    dialogue.textContent = "";
    dialogueBox.classList.add("hidden");

    if (typeInterval) {
        clearInterval(typeInterval);
        typeInterval = null;
    }

    continueBtn.classList.add("hidden");
    continueBtn.textContent = "Enter →";

    scene.innerHTML = `
        <div id="porch-glow"></div>

        <div id="porch-frame">
            <div id="cabin-door" class="object scene4-object"></div>
            <div id="porch-flower" class="object scene4-object">
            <img src="assets/images/porch-flower.png">
            </div>
        </div>
    `;
    addFireflies(14);

    document.getElementById("porch-flower").addEventListener("click", () => {
        if (dialogueOpen || typing) return;

        typeText(`The flowers are still alive.

Someone has been taking care of them.`);

        if (!foundPorchFlower) {
            foundPorchFlower = true;
            foundScene4Clue();
        }
    });

    document.getElementById("cabin-door").addEventListener("click", () => {
        if (dialogueOpen || typing) return;

        typeText(`The door is unlocked.

As if someone knew you were coming.`);

        if (!foundDoor) {
            foundDoor = true;
            foundScene4Clue();
        }
    });

    typeText(`The porch light hums softly.

The cold begins to fade.`);
}

function foundScene4Clue() {
    scene4Clues++;

    if (scene4Clues >= 2) {
        continueBtn.textContent = "Enter →";
        continueBtn.classList.remove("hidden");

        continueBtn.onclick = () => {
            if (dialogueOpen || typing) return;

            goToScene5();
        };
    }
}

function updateAudioForScene4() {
    if (windAudio) windAudio.volume = 0.25;

    const cabinAudio = document.getElementById("cabinAudio");

    if (cabinAudio) {
        cabinAudio.volume = 0.45;
        cabinAudio.play();
    }
}

function goToScene5() {
    document.body.classList.add("fade-out");

    setTimeout(() => {
        loadScene5();
        document.body.classList.remove("fade-out");
    }, 1500);
}

function loadScene5() {
    if (windAudio) windAudio.volume = 0;
    if (fireAudio) fireAudio.volume = 0;

    const cabinAudio = document.getElementById("cabinAudio");
    if (cabinAudio) cabinAudio.volume = 0.55;

    dialogueOpen = false;
    typing = false;
    dialogue.textContent = "";
    dialogueBox.classList.add("hidden");

    if (typeInterval) {
        clearInterval(typeInterval);
        typeInterval = null;
    }

    continueBtn.classList.add("hidden");

    scene.innerHTML = `
        <div id="home-glow"></div>

        <div id="home-room">
            <div id="fireplace"></div>
            <div id="home-note" class="object scene5-object">✉</div>
            <div id="window-light"></div>
        </div>
    `;
const letterOverlay =
    document.getElementById("letterOverlay");

const letterText =
    document.getElementById("letterText");

const letterClose =
    document.getElementById("letterClose");

document.getElementById("home-note")
.addEventListener("click", () => {

    letterOverlay.classList.remove("hidden");

    letterText.textContent = `
After all this wandering...

After all this searching...

After all this time...

Baby...

You're finally home.

Thank you for every laugh,
every game,
every late night,
and every memory.

No matter how tumultuous, or strange the path was,
I'm grateful it led me to you.
    `;
});

letterClose.addEventListener("click", (event) => {
    event.stopPropagation();

    if (typeInterval) {
    clearInterval(typeInterval);
    typeInterval = null;
}

dialogue.textContent = "";
dialogueBox.classList.add("hidden");
dialogueOpen = false;
typing = false;

    letterOverlay.classList.add("hidden");

    document.body.classList.add("fade-out");

    setTimeout(() => {
        scene.innerHTML = `
            <div id="ending-screen">
                <h1>We're Home ❤️</h1>
                <p>Thank you for walking the path. I love you, my everything, my Moxxi.</p>
                <small>The End</small>
            </div>
        `;

        dialogueBox.classList.add("hidden");
        dialogueOpen = false;
        typing = false;

        document.body.classList.remove("fade-out");
    }, 1500);
});
    

typeText(`The cabin is warm.

Something waits for you by the fire.`);

document.getElementById("home-note").addEventListener("click", () => {
    if (dialogueOpen || typing) return;

    typeText(`After all this wandering...

After all this searching...

After all this time...

Baby...

I'm finally home.`);
});
}
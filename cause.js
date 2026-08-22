// ============================================
// MUSIC SYSTEM
// ============================================

const music =
    document.getElementById("birthdayMusic");

const musicStatus =
    document.getElementById("musicStatus");


const MUSIC_TIME_KEY =
    "birthdayMusicTime";

const MUSIC_STARTED_KEY =
    "birthdayMusicStarted";


if (music) {

    music.volume = 0.35;

}


// ============================================
// MUSIC STATUS
// ============================================

function updateMusicStatus(
    playing
) {

    if (!musicStatus) {
        return;
    }


    if (playing) {

        musicStatus.textContent =
            "♪ Music Playing";

        musicStatus.classList.add(
            "playing"
        );

        musicStatus.style.display =
            "flex";

    } else {

        musicStatus.textContent =
            "♪ Music";

        musicStatus.classList.remove(
            "playing"
        );

    }

}


// ============================================
// RESTORE MUSIC
// ============================================

function restoreMusicPosition() {

    if (!music) {
        return;
    }


    const savedTime =
        sessionStorage.getItem(
            MUSIC_TIME_KEY
        );


    if (
        savedTime === null
    ) {

        return;

    }


    const time =
        parseFloat(
            savedTime
        );


    if (
        !Number.isNaN(time) &&
        time >= 0 &&
        Number.isFinite(
            music.duration
        ) &&
        time < music.duration
    ) {

        try {

            music.currentTime =
                time;

        } catch (error) {

            console.warn(
                "Could not restore music position.",
                error
            );

        }

    }

}


// ============================================
// CONTINUE MUSIC
// ============================================

function continueMusic() {

    if (!music) {
        return;
    }


    const musicStarted =
        sessionStorage.getItem(
            MUSIC_STARTED_KEY
        );


    if (
        musicStarted !== "true"
    ) {

        return;

    }


    restoreMusicPosition();


    music.play()

        .then(
            function () {

                updateMusicStatus(
                    true
                );

            }
        )

        .catch(
            function () {

                updateMusicStatus(
                    false
                );

            }
        );

}


// ============================================
// AUDIO READY
// ============================================

if (music) {

    if (
        music.readyState >= 1
    ) {

        restoreMusicPosition();

        continueMusic();

    } else {

        music.addEventListener(

            "loadedmetadata",

            function () {

                restoreMusicPosition();

                continueMusic();

            },

            {
                once: true
            }

        );

    }

}


// ============================================
// START MUSIC AFTER CLICK
// ============================================

function startMusicFromInteraction() {

    if (
        !music ||
        !music.paused
    ) {

        return;

    }


    music.volume =
        0.35;


    music.play()

        .then(
            function () {

                sessionStorage.setItem(
                    MUSIC_STARTED_KEY,
                    "true"
                );


                updateMusicStatus(
                    true
                );

            }
        )

        .catch(
            function () {

                updateMusicStatus(
                    false
                );

            }
        );

}


document.addEventListener(

    "click",

    startMusicFromInteraction,

    {
        once: true
    }

);


// ============================================
// SAVE MUSIC POSITION
// ============================================

setInterval(

    function () {

        if (
            !music ||
            music.paused
        ) {

            return;

        }


        sessionStorage.setItem(

            MUSIC_TIME_KEY,

            String(
                music.currentTime
            )

        );


        sessionStorage.setItem(

            MUSIC_STARTED_KEY,

            "true"

        );

    },

    500

);


// ============================================
// SAVE BEFORE LEAVE
// ============================================

window.addEventListener(

    "pagehide",

    function () {

        if (!music) {
            return;
        }


        sessionStorage.setItem(

            MUSIC_TIME_KEY,

            String(
                music.currentTime
            )

        );


        if (!music.paused) {

            sessionStorage.setItem(

                MUSIC_STARTED_KEY,

                "true"

            );

        }

    }

);


// ============================================
// MUSIC EVENTS
// ============================================

if (music) {

    music.addEventListener(

        "play",

        function () {

            sessionStorage.setItem(

                MUSIC_STARTED_KEY,

                "true"

            );


            updateMusicStatus(
                true
            );

        }

    );


    music.addEventListener(

        "pause",

        function () {

            updateMusicStatus(
                false
            );

        }

    );


    music.addEventListener(

        "ended",

        function () {

            updateMusicStatus(
                false
            );

        }

    );

}


// ============================================
// REASONS DATABASE
// ============================================

const reasons = [

    {
        text:
            "Hope your special day is as incredible as you are. 💗",

        emoji:
            "🎀",

        gif:
            "gif1.gif"
    },


    {
        text:
            "You have this quiet way of making the people around you feel comfortable, appreciated, and a little happier just by being yourself. 🌷",

        emoji:
            "🧸",

        gif:
            "gif1.gif"
    },


    {
        text:
            "I hope this new chapter brings you the kind of happiness that stays — the genuine laughs, peaceful moments, unexpected blessings, and memories you'll want to keep forever. ✨",

        emoji:
            "🌸",

        gif:
            "gif2.gif"
    },


    {
        text:
            "May every little dream you've been carrying find its way toward becoming something real. And whenever life feels heavy, I hope you remember just how wonderful you truly are. 💕",

        emoji:
            "🎀",

        gif:
            "gif1.gif"
    },


    {
        text:
            "So here's to another beautiful year of you — growing, laughing, discovering new things, and becoming an even more amazing person. Keep that beautiful heart of yours. Happy Birthday. 🤍",

        emoji:
            "🧸",

        gif:
            "gif2.gif"
    }

];


// ============================================
// STATE
// ============================================

let currentReasonIndex =
    0;


let isTransitioning =
    false;


const reasonsContainer =
    document.getElementById(
        "reasons-container"
    );


const shuffleButton =
    document.querySelector(
        ".shuffle-button"
    );


const reasonCounter =
    document.querySelector(
        ".reason-counter"
    );


// ============================================
// CREATE CARD
// ============================================

function createReasonCard(
    reason
) {

    const card =
        document.createElement(
            "div"
        );


    card.className =
        "reason-card";


    const text =
        document.createElement(
            "div"
        );


    text.className =
        "reason-text";


    text.textContent =
        `${reason.emoji} ${reason.text}`;


    const gifOverlay =
        document.createElement(
            "div"
        );


    gifOverlay.className =
        "gif-overlay";


    const gif =
        document.createElement(
            "img"
        );


    gif.src =
        reason.gif;


    gif.alt =
        "A little birthday memory";


    gif.loading =
        "lazy";


    gifOverlay.appendChild(
        gif
    );


    card.appendChild(
        text
    );


    card.appendChild(
        gifOverlay
    );


    // ========================================
    // CARD ANIMATION
    // ========================================

    gsap.fromTo(

        card,

        {
            opacity: 0,
            y: 25,
            scale: .97
        },

        {
            opacity: 1,
            y: 0,
            scale: 1,

            duration: .7,

            ease:
                "power2.out"

        }

    );


    return card;

}


// ============================================
// DISPLAY NEXT MESSAGE
// ============================================

function displayNewReason() {

    if (

        isTransitioning ||

        !reasonsContainer ||

        currentReasonIndex >=
        reasons.length

    ) {

        return;

    }


    isTransitioning =
        true;


    const reason =
        reasons[
            currentReasonIndex
        ];


    const card =
        createReasonCard(
            reason
        );


    reasonsContainer.appendChild(
        card
    );


    currentReasonIndex++;


    if (reasonCounter) {

        reasonCounter.textContent =
            `${currentReasonIndex} / ${reasons.length}`;

    }


    createFloatingElement();


    // ========================================
    // LAST CARD
    // ========================================

    if (

        currentReasonIndex ===
        reasons.length &&

        shuffleButton

    ) {

        gsap.to(

            shuffleButton,

            {

                scale: 1.04,

                duration: .4,

                ease:
                    "power2.out",

                onComplete:
                    function () {

                        shuffleButton.textContent =
                            "Enter Our Storylane ✦";


                        shuffleButton.classList.add(
                            "story-mode"
                        );


                        shuffleButton.onclick =
                            goToLastPage;

                    }

            }

        );

    }


    window.setTimeout(

        function () {

            isTransitioning =
                false;

        },

        650

    );

}


// ============================================
// LAST PAGE
// ============================================

function goToLastPage(
    event
) {

    if (event) {

        event.preventDefault();

    }


    if (music) {

        sessionStorage.setItem(

            MUSIC_TIME_KEY,

            String(
                music.currentTime
            )

        );


        sessionStorage.setItem(

            MUSIC_STARTED_KEY,

            "true"

        );

    }


    gsap.to(

        document.body,

        {

            opacity: 0,

            duration: .8,

            ease:
                "power2.inOut",

            onComplete:
                function () {

                    window.location.href =
                        "last.html";

                }

        }

    );

}


// ============================================
// BUTTON
// ============================================

if (shuffleButton) {

    shuffleButton.addEventListener(

        "click",

        function () {

            if (

                shuffleButton.classList.contains(
                    "story-mode"
                )

            ) {

                return;

            }


            gsap.to(

                shuffleButton,

                {

                    scale: .95,

                    duration: .1,

                    yoyo: true,

                    repeat: 1

                }

            );


            displayNewReason();

        }

    );

}


// ============================================
// FLOATING ELEMENT
// ============================================

function createFloatingElement() {

    const elements = [

        "♡",
        "♥",
        "✦",
        "✧",
        "·"

    ];


    const element =
        document.createElement(
            "div"
        );


    element.className =
        "floating";


    element.textContent =
        elements[
            Math.floor(
                Math.random() *
                elements.length
            )
        ];


    element.style.left =
        Math.random() *
        window.innerWidth +
        "px";


    element.style.top =
        window.innerHeight +
        30 +
        "px";


    element.style.fontSize =
        Math.random() * 8 +
        10 +
        "px";


    document.body.appendChild(
        element
    );


    gsap.to(

        element,

        {

            y:
                -(
                    window.innerHeight +
                    100
                ),

            x:
                Math.random() *
                80 -
                40,

            duration:
                Math.random() *
                7 +
                9,

            opacity: 0,

            ease: "none",

            onComplete:
                function () {

                    element.remove();

                }

        }

    );

}


// ============================================
// CUSTOM CURSOR
// ============================================

const cursor =
    document.querySelector(
        ".custom-cursor"
    );


if (

    cursor &&

    window.innerWidth > 600

) {

    document.addEventListener(

        "mousemove",

        function (event) {

            gsap.to(

                cursor,

                {

                    x:
                        event.clientX - 9,

                    y:
                        event.clientY - 9,

                    duration:
                        .18,

                    ease:
                        "power2.out",

                    overwrite:
                        true

                }

            );

        }

    );

}


// ============================================
// ENDING ANIMATION
// ============================================

const endingImage =
    document.querySelector(
        ".teddy-hug"
    );


const endingText =
    document.querySelector(
        ".ending-text"
    );


if (
    endingImage &&
    endingText
) {

    const endingObserver =
        new IntersectionObserver(

            function (entries) {

                entries.forEach(

                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            gsap.to(

                                endingImage,

                                {

                                    opacity: 1,

                                    scale: 1,

                                    duration: 1,

                                    ease:
                                        "power2.out"

                                }

                            );


                            gsap.to(

                                endingText,

                                {

                                    opacity: 1,

                                    y: 0,

                                    duration: 1,

                                    delay: .2,

                                    ease:
                                        "power2.out"

                                }

                            );


                            endingObserver.disconnect();

                        }

                    }

                );

            },

            {
                threshold: .2
            }

        );


    endingText.style.transform =
        "translateY(15px)";


    endingObserver.observe(
        endingImage
    );

}


// ============================================
// EXTRA TEDDY INTERACTION
// ============================================

const teddy =
    document.querySelector(
        ".cute-teddy"
    );


if (teddy) {

    teddy.addEventListener(
        "mouseenter",
        function () {

            gsap.to(

                teddy,

                {

                    scale: 1.08,

                    duration: .25,

                    ease:
                        "back.out(2)"

                }

            );

        }

    );


    teddy.addEventListener(
        "mouseleave",
        function () {

            gsap.to(

                teddy,

                {

                    scale: 1,

                    duration: .35,

                    ease:
                        "power2.out"

                }

            );

        }

    );

}


// ============================================
// FLOATING LOOP
// ============================================

window.setInterval(

    createFloatingElement,

    3200

);
document.addEventListener("DOMContentLoaded", () => {
    const bgImage = document.getElementById("bg-image");

    if (bgImage) {
        const crackImages = [
            "img/crack-1.png",
            "img/crack-2.png",
            "img/crack-3.png"
        ];

        let currentCrack = 0;

        function changeCrack() {
            bgImage.style.opacity = "0";

            setTimeout(() => {
                let nextCrack;

                do {
                    nextCrack = Math.floor(Math.random() * crackImages.length);
                } while (nextCrack === currentCrack);

                currentCrack = nextCrack;
                bgImage.src = crackImages[currentCrack] + "?v=" + Date.now();

                bgImage.onload = () => {
                    bgImage.style.opacity = "1";
                };
            }, 800);
        }

        setInterval(changeCrack, 2200);
    }

    const shapesArea = document.querySelector(".shapes-area");
    const draggables = document.querySelectorAll(".draggable");
    const dropzone = document.getElementById("center-dropzone");
    const glow = document.getElementById("drag-glow");
    const bowlName = document.getElementById("bowl-name");
    const bowlFact = document.getElementById("bowl-fact");

    if (shapesArea && draggables.length && dropzone && glow && bowlName && bowlFact) {
        let activeCenteredItem = null;

        draggables.forEach((item) => {
            const computed = window.getComputedStyle(item);

            item.dataset.homeLeft = computed.left;
            item.dataset.homeTop = computed.top;
            item.dataset.homeRight = computed.right;
            item.dataset.homeBottom = computed.bottom;

            let isDragging = false;
            let offsetX = 0;
            let offsetY = 0;

            const resetToHome = (el) => {
                el.style.transition = "left 0.35s ease, top 0.35s ease, transform 0.2s ease";
                el.style.left = el.dataset.homeLeft;
                el.style.top = el.dataset.homeTop;
                el.style.right = el.dataset.homeRight;
                el.style.bottom = el.dataset.homeBottom;
                el.style.transform = "scale(1)";
                el.style.zIndex = "";
                el.style.animation = "";
                el.classList.remove("is-over-bowl", "is-in-center");

                setTimeout(() => {
                    el.style.transition = "";
                }, 360);
            };

            const placeInCenter = (el) => {
                const areaRect = shapesArea.getBoundingClientRect();
                const zoneRect = dropzone.getBoundingClientRect();
                const elRect = el.getBoundingClientRect();

                const left = zoneRect.left - areaRect.left + (zoneRect.width - elRect.width) / 2;
                const top = zoneRect.top - areaRect.top + (zoneRect.height - elRect.height) / 2;

                el.style.transition = "left 0.28s ease, top 0.28s ease, transform 0.2s ease";
                el.style.left = `${left}px`;
                el.style.top = `${top}px`;
                el.style.right = "auto";
                el.style.bottom = "auto";
                el.style.transform = "scale(1.5)";
                el.style.zIndex = "20";
                el.style.animation = "none";
                el.classList.add("is-in-center");

                setTimeout(() => {
                    el.style.transition = "";
                }, 300);
            };

            const updateHoverState = (el) => {
                const dropRect = dropzone.getBoundingClientRect();
                const itemRect = el.getBoundingClientRect();

                const intersects =
                    itemRect.right > dropRect.left &&
                    itemRect.left < dropRect.right &&
                    itemRect.bottom > dropRect.top &&
                    itemRect.top < dropRect.bottom;

                el.classList.toggle("is-over-bowl", intersects);
                glow.classList.toggle("is-active", intersects);
                el.style.transform = intersects ? "scale(1.5)" : "scale(1)";

                return intersects;
            };

            item.addEventListener("pointerdown", (e) => {
                e.preventDefault();

                const areaRect = shapesArea.getBoundingClientRect();
                const rect = item.getBoundingClientRect();

                isDragging = true;
                item.setPointerCapture(e.pointerId);

                offsetX = e.clientX - rect.left;
                offsetY = e.clientY - rect.top;

                item.style.transition = "none";
                item.style.animation = "none";
                item.style.zIndex = "30";
                item.style.right = "auto";
                item.style.bottom = "auto";

                item.style.left = `${rect.left - areaRect.left}px`;
                item.style.top = `${rect.top - areaRect.top}px`;
            });

            item.addEventListener("pointermove", (e) => {
                if (!isDragging) return;

                const areaRect = shapesArea.getBoundingClientRect();
                const left = e.clientX - areaRect.left - offsetX;
                const top = e.clientY - areaRect.top - offsetY;

                item.style.left = `${left}px`;
                item.style.top = `${top}px`;

                updateHoverState(item);
            });

            const endDrag = (e) => {
                if (!isDragging) return;
                isDragging = false;

                item.releasePointerCapture(e.pointerId);

                const intersects = updateHoverState(item);

                item.classList.remove("is-over-bowl");
                glow.classList.remove("is-active");

                if (intersects) {
                    if (activeCenteredItem && activeCenteredItem !== item) {
                        resetToHome(activeCenteredItem);
                    }

                    activeCenteredItem = item;
                    placeInCenter(item);

                    bowlName.textContent = item.dataset.name;
                    bowlFact.innerHTML = item.dataset.fact;
                } else {
                    if (item === activeCenteredItem) {
                        placeInCenter(item);
                    } else {
                        resetToHome(item);
                    }
                }
            };

            item.addEventListener("pointerup", endDrag);
            item.addEventListener("pointercancel", endDrag);
        });
    }
    const screen3Materials = [
        {
            name: "алюминий",
            fact: "очень легкий<br>(почти в три раза легче стали)",
            img: "img/aluminium.png"
        },
        {
            name: "латунь",
            fact: "плотнее алюминия<br>и хорошо проводит тепло",
            img: "img/brass.png"
        },
        {
            name: "медь",
            fact: "часть сплава латуни<br>и долго не теряет качества",
            img: "img/copper.png"
        }
    ];

    let screen3Current = 0;

    const screen3Name = document.getElementById("material-name");
    const screen3Fact = document.getElementById("material-fact");
    const screen3Img = document.getElementById("screen3-material-image");
    const screen3Btn = document.getElementById("material-next");

    if (screen3Name && screen3Fact && screen3Img && screen3Btn) {
        function updateScreen3Material() {
            const m = screen3Materials[screen3Current];
            screen3Name.innerHTML = m.name;
            screen3Fact.innerHTML = m.fact;
            screen3Img.src = m.img;
        }

        screen3Btn.addEventListener("click", () => {
            screen3Current = (screen3Current + 1) % screen3Materials.length;
            updateScreen3Material();
        });

        updateScreen3Material();
    }
    const screen4Materials = [
        {
            name: "алюминий",
            normal: "img/aluminent.png",
            smashed: "img/smashedaluminium.png",
            max: 50
        },
        {
            name: "медь",
            normal: "img/coppelement.png",
            smashed: "img/smashedcopper.png",
            max: 70
        },
        {
            name: "золото",
            normal: "img/gold.png",
            smashed: "img/smashedgold.png",
            max: 150
        }
    ];

    let screen4Current = 0;
    let pressure = 0;
    let isAnimatingFall = false;

    const pressureMaterial = document.getElementById("pressure-material");
    const pressureImage = document.getElementById("material-image");
    const pressureTop = document.getElementById("pressure-top");
    const pressureValue = document.getElementById("pressure-value");
    const arrowLeft = document.getElementById("arrowleft");
    const arrowRight = document.getElementById("arrowright");

    if (
        pressureMaterial &&
        pressureImage &&
        pressureTop &&
        pressureValue &&
        arrowLeft &&
        arrowRight
    ) {
        function updateScreen4Material() {
            const m = screen4Materials[screen4Current];
            pressureMaterial.textContent = m.name;
            pressureImage.src = pressure >= m.max ? m.smashed : m.normal;
        }

        function updatePressureUI() {
            const m = screen4Materials[screen4Current];

            if (pressure < 0) pressure = 0;
            if (pressure > m.max) pressure = m.max;

            pressureValue.textContent = pressure;

            const baseHeight = 198;
            const extraHeight = (pressure / m.max) * 160;
            pressureTop.style.height = `${baseHeight + extraHeight}px`;

            updateScreen4Material();
        }

        function resetFlowerState() {
            pressureImage.classList.remove("is-falling", "is-squashed");
        }

        function playHitAnimation(willSmash) {
            if (isAnimatingFall) return;
            isAnimatingFall = true;

            resetFlowerState();
            pressureImage.classList.add("is-falling");

            setTimeout(() => {
                pressureImage.classList.remove("is-falling");

                if (willSmash) {
                    pressureImage.src = screen4Materials[screen4Current].smashed;
                    pressureImage.classList.add("is-squashed");
                }

                setTimeout(() => {
                    if (!willSmash) {
                        resetFlowerState();
                    }
                    isAnimatingFall = false;
                }, 180);
            }, 180);
        }

        function nextMaterial() {
            screen4Current = (screen4Current + 1) % screen4Materials.length;
            pressure = 0;
            resetFlowerState();
            updatePressureUI();
        }

        function prevMaterial() {
            screen4Current = (screen4Current - 1 + screen4Materials.length) % screen4Materials.length;
            pressure = 0;
            resetFlowerState();
            updatePressureUI();
        }

        function increasePressure() {
            if (isAnimatingFall) return;

            const m = screen4Materials[screen4Current];
            const step = Math.ceil(m.max / 3);
            const nextPressure = pressure + step;
            const willSmash = nextPressure >= m.max;

            pressure = willSmash ? m.max : nextPressure;

            updatePressureUI();
            playHitAnimation(willSmash);

            if (willSmash) {
                setTimeout(() => {
                    pressure = 0;
                    resetFlowerState();
                    updatePressureUI();
                }, 700);
            }
        }

        arrowLeft.addEventListener("click", prevMaterial);
        arrowRight.addEventListener("click", nextMaterial);
        pressureValue.addEventListener("click", increasePressure);

        updatePressureUI();
    }
    
});

document.addEventListener("DOMContentLoaded", () => {

    const rings = [
        document.getElementById("ring1"),
        document.getElementById("ring2"),
        document.getElementById("ring3")
    ];

    const points = [
        { left: 770, top: 100, deg: 0 },
        { left: 700, top: 190, deg: 0 },
        { left: 650, top: 235, deg: 40 },
        { left: 685, top: 295, deg: -40 },
        { left: 760, top: 295, deg: -90 },
        { left: 900, top: 190, deg: 0 },
        { left: 900, top: 290, deg: -170 },
        { left: 800, top: 390, deg: -290 },
        { left: 600, top: 350, deg: -230 },
        { left: 520, top: 350, deg: -160 },
        { left: 620, top: 550, deg: -100 },
        { left: 820, top: 500, deg: -60 },
        { left: 820, top: 600, deg: -140 },
        { left: 720, top: 700, deg: -180 }
    ];

    let activeIndex = 0;
    let isAnimating = false;

    function setRing(ring, point) {
        ring.style.left = `${point.left}px`;
        ring.style.top = `${point.top}px`;
        ring.style.transform = `translate(-50%, -50%) rotate(${point.deg}deg)`;
    }

    function animateRing(ringIndex) {
        if (isAnimating) return;
        isAnimating = true;

        const ring = rings[ringIndex];
        let i = 0;

        function moveNext() {
            if (i >= points.length) {

                ring.style.display = "none";

                activeIndex++;
                if (rings[activeIndex]) {
                    const nextRing = rings[activeIndex];
                    nextRing.style.display = "block";
                    setRing(nextRing, points[0]);
                }

                isAnimating = false;
                return;
            }

            const point = points[i];

            ring.style.transition = "left 0.5s ease-in-out, top 0.5s ease-in-out, transform 0.5s ease-in-out";
            setRing(ring, point);

            i++;
            setTimeout(moveNext, 500);
        }

        moveNext();
    }

    rings.forEach((ring, index) => {
        if (!ring) return;

        setRing(ring, points[0]);

        ring.addEventListener("click", () => {
            if (index === activeIndex) {
                animateRing(index);
            }
        });
    });

});
document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".silver-screen__track");
    const circle = document.getElementById("slider-circle");
    const centerRose = document.querySelector(".silver-screen__rose--center");

    if (!track || !circle || !centerRose) return;

    let isDragging = false;

    function updateSlider(clientX) {
        const trackRect = track.getBoundingClientRect();
        const circleRect = circle.getBoundingClientRect();
        const knobWidth = circleRect.width;

        let x = clientX - trackRect.left;
        x = Math.max(knobWidth / 2, Math.min(x, trackRect.width - knobWidth / 2));

        const percent = (x - knobWidth / 2) / (trackRect.width - knobWidth);

        circle.style.left = `${x}px`;
        circle.style.transform = "translate(-50%, -50%)";

        if (percent < 0.5) {
            centerRose.src = "img/silrose.png";
        } else {
            centerRose.src = "img/silroseold.png";
        }
    }

    function startDrag(clientX) {
        isDragging = true;
        updateSlider(clientX);
    }

    function moveDrag(clientX) {
        if (!isDragging) return;
        updateSlider(clientX);
    }

    function endDrag() {
        isDragging = false;
    }

    circle.addEventListener("mousedown", (e) => {
        e.preventDefault();
        startDrag(e.clientX);
    });

    document.addEventListener("mousemove", (e) => {
        moveDrag(e.clientX);
    });

    document.addEventListener("mouseup", endDrag);

    circle.addEventListener("touchstart", (e) => {
        startDrag(e.touches[0].clientX);
    });

    document.addEventListener("touchmove", (e) => {
        moveDrag(e.touches[0].clientX);
    });

    document.addEventListener("touchend", endDrag);

    track.addEventListener("click", (e) => {
        updateSlider(e.clientX);
    });

    requestAnimationFrame(() => {
        const trackRect = track.getBoundingClientRect();
        const circleRect = circle.getBoundingClientRect();
        const startX = circleRect.width / 2;

        circle.style.left = `${startX}px`;
        circle.style.transform = "translate(-50%, -50%)";
    });
});
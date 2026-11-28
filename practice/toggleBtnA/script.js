const setW = document.querySelector("#widther");
const setH = document.querySelector("#heighter");

document.querySelectorAll(".tgl").forEach(btn => {
    btn.addEventListener("click", () => {
        const child = btn.firstElementChild;
        if (child) {
            child.classList.toggle("play");
            btn.classList.toggle("disabled");
        }
    });

    [setW, setH].forEach(setV => {
        setV.addEventListener("input", () => {
            if (setW && setH) {
                if (setW.value == "") {
                    btn.style.setProperty("--box-w", 2.5);
                } else {
                    btn.style.setProperty("--box-w", setW.value);
                }

                if (setH.value == "") {
                    btn.style.setProperty("--box-h", "150px");
                } else {
                    btn.style.setProperty("--box-h", `${setH.value}px`);
                }
            }
        })
    })
});
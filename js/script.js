document.querySelectorAll(".card.expandable").forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });
});

document.querySelectorAll(".accordion-header").forEach(header => {
    header.addEventListener("click", () => {
        const card = header.parentElement;
        
        const body = card.querySelector(".accordion-body");

        if (card.classList.contains("active")) {
            body.style.maxHeight = null;
            card.classList.remove("active");
        } else {
            body.style.maxHeight = body.scrollHeight + "px";
            card.classList.add("active");
        }
    });
});

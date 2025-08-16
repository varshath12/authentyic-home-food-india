document.addEventListener("DOMContentLoaded", function () {
    const itemsContainer = document.querySelector(".items-container");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");
    
    let scrollAmount = 0;
    const itemWidth = document.querySelector(".food-item").offsetWidth + 32; // Width + gap

    nextBtn.addEventListener("click", function () {
        if (scrollAmount < (itemsContainer.scrollWidth - itemsContainer.clientWidth)) {
            scrollAmount += itemWidth;
            itemsContainer.scrollTo({
                left: scrollAmount,
                behavior: "smooth",
            });
        }
    });

    prevBtn.addEventListener("click", function () {
        if (scrollAmount > 0) {
            scrollAmount -= itemWidth;
            itemsContainer.scrollTo({
                left: scrollAmount,
                behavior: "smooth",
            });
        }
    });
});
    
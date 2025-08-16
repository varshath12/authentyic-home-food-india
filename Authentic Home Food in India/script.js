// document.addEventListener("DOMContentLoaded", function () {
//     const itemsContainer = document.querySelector(".items-container");
//     const prevBtn = document.querySelector(".prev");
//     const nextBtn = document.querySelector(".next");

//     let itemWidth = document.querySelector(".food-item").offsetWidth; // 300px width + 2rem gap
//     let maxScroll = itemsContainer.scrollWidth - itemsContainer.clientWidth;

//     nextBtn.addEventListener("click", () => {
//         if (itemsContainer.scrollLeft < maxScroll) {
//             itemsContainer.scrollBy({ left: itemWidth, behavior: "smooth" });
//         }
//     });

//     prevBtn.addEventListener("click", () => {
//         if (itemsContainer.scrollLeft > 0) {
//             itemsContainer.scrollBy({ left: -itemWidth, behavior: "smooth" });
//         }
//     });

//     // Update itemWidth when window resizes
//     window.addEventListener("resize", () => {
//         itemWidth = document.querySelector(".food-item").offsetWidth + 32;
//         maxScroll = itemsContainer.scrollWidth - itemsContainer.clientWidth;
//     });
// });

// document.querySelectorAll('.food-item').forEach(item => {
//     const addBtn = item.querySelector('.add-btn');
//     const quantityControl = item.querySelector('.quantity-control');
//     const quantityDisplay = item.querySelector('.quantity');
//     const minusBtn = item.querySelector('.minus-btn');
//     const plusBtn = item.querySelector('.plus-btn');
//     let quantity = 0;

//     addBtn.addEventListener('click', () => {
//         addBtn.style.display = 'none';
//         quantityControl.style.display = 'flex';
//         quantity = 1;
//         quantityDisplay.textContent = quantity;
//     });

//     minusBtn.addEventListener('click', () => {
//         if (quantity > 1) {
//             quantity--;
//             quantityDisplay.textContent = quantity;
//         } else {
//             quantity = 0;
//             quantityControl.style.display = 'none';
//             addBtn.style.display = 'flex';
//         }
//     });

//     plusBtn.addEventListener('click', () => {
//         quantity++;
//         quantityDisplay.textContent = quantity;
//     });
// });

document.addEventListener("DOMContentLoaded", function () {
    const itemsWrapper = document.querySelector(".items-wrapper");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const foodItems = document.querySelectorAll(".food-item");
    const itemsPerView = 3; // Number of items visible at a time
    let currentIndex = 0;

    const updateCarousel = () => {
        const itemWidth = foodItems[0].offsetWidth + 20; // Including margin
        const totalVisibleWidth = itemWidth * itemsPerView;
        const totalWidth = foodItems.length * itemWidth;

        // Ensure the carousel stops correctly at the end
        const maxIndex = Math.ceil((totalWidth - totalVisibleWidth) / itemWidth);
        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }
        const newTransform = -(itemWidth * currentIndex);
        itemsWrapper.style.transform = `translateX(${newTransform}px)`;
    };

    nextBtn.addEventListener("click", () => {
        const itemWidth = foodItems[0].offsetWidth + 20;
        const totalWidth = foodItems.length * itemWidth;
        const totalVisibleWidth = itemWidth * itemsPerView;

        // Move to next set of items only if there's enough space
        if (Math.abs(itemsWrapper.style.transform.replace(/[^-?\d.]/g, '') || 0) + totalVisibleWidth < totalWidth) {
            currentIndex++;
            updateCarousel();
        }
    });

    prevBtn.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    window.addEventListener("resize", updateCarousel);

    // Quantity Control Logic
    document.querySelectorAll(".food-item").forEach((item) => {
        const addBtn = item.querySelector(".add-btn");
        const quantityControl = item.querySelector(".quantity-control");
        const minusBtn = item.querySelector(".minus-btn");
        const plusBtn = item.querySelector(".plus-btn");
        const quantityDisplay = item.querySelector(".quantity");

        let quantity = 0;

        addBtn.addEventListener("click", () => {
            addBtn.style.display = "none";
            quantityControl.style.display = "flex";
            quantity = 1;
            quantityDisplay.textContent = quantity;
        });

        minusBtn.addEventListener("click", () => {
            if (quantity > 1) {
                quantity--;
                quantityDisplay.textContent = quantity;
            } else {
                quantity = 0;
                quantityControl.style.display = "none";
                addBtn.style.display = "inline-block";
            }
        });

        plusBtn.addEventListener("click", () => {
            quantity++;
            quantityDisplay.textContent = quantity;
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const requestBtn = document.querySelector(".request-btn");
    const popupOverlay = document.getElementById("popupOverlay");
    const cancelBtn = document.getElementById("cancelBtn");

    // Open Popup
    requestBtn.addEventListener("click", () => {
        popupOverlay.style.display = "flex";
    });

    // Close Popup
    cancelBtn.addEventListener("click", () => {
        popupOverlay.style.display = "none";
    });

    // Close Popup when clicking outside the content
    popupOverlay.addEventListener("click", (e) => {
        if (e.target === popupOverlay) {
            popupOverlay.style.display = "none";
        }
    });
});

// Get the elements
const cartPopup = document.getElementById('cartPopup');
const cartIcon = document.getElementById('cartIcon'); // The SVG element
const backToMenuBtn = document.querySelector('.back-to-menu-btn');

// Show the popup when the SVG icon is clicked
cartIcon.addEventListener('click', () => {
  cartPopup.style.display = 'flex'; // Make the popup visible
});

// Close the popup when the Back to Menu button is clicked
backToMenuBtn.addEventListener('click', () => {
  cartPopup.style.display = 'none'; // Hide the popup
});

// Optional: Close the popup when clicking outside of it
cartPopup.addEventListener('click', (e) => {
  if (e.target === cartPopup) {
    cartPopup.style.display = 'none'; // Hide the popup
  }
});

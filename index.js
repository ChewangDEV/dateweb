// ================= MUSIC =================

const musicBtn = document.querySelector(".music");
const music = document.getElementById("bgMusic");

let isPlaying = false;

let heartInterval;

function startMusic() {
  music.play();
  musicBtn.classList.add("playing");
  isPlaying = true;
}

function stopMusic() {
  music.pause();
  musicBtn.classList.remove("playing");
  isPlaying = false;
}

musicBtn.addEventListener("click", (e) => {
  e.stopPropagation();

  if (!isPlaying) {
    startMusic();
  } else {
    stopMusic();
  }
});

window.addEventListener(
  "click",
  () => {
    if (!isPlaying) {
      startMusic();
    }
  },
  { once: true },
);

// ================= NO BUTTON =================

const noBtn = document.querySelector(".no");
const section = document.querySelector(".page1");

function moveNoButton() {
  const sectionRect = section.getBoundingClientRect();

  const maxX = sectionRect.width - noBtn.offsetWidth - 20;
  const maxY = sectionRect.height - noBtn.offsetHeight - 20;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

noBtn.addEventListener("mouseenter", moveNoButton);

let mobileNoCount = 0;

noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();

  mobileNoCount++;

  if (mobileNoCount === 1) {
    noBtn.textContent = "Sure? 🥺";
    return;
  }

  if (mobileNoCount === 2) {
    noBtn.textContent = "Really? 😢";
    return;
  }

  if (mobileNoCount === 3) {
    noBtn.textContent = "Think Again 😭";
    moveNoButton();
    return;
  }

  if (mobileNoCount === 4) {
    noBtn.textContent = "Catch Me 😂";
    moveNoButton();
    return;
  }

  if (mobileNoCount === 5) {
    noBtn.textContent = "I'm Fast 😎";
    moveNoButton();
    return;
  }

  if (mobileNoCount >= 6) {
    noBtn.textContent = "Just Press YES ❤️";
    moveNoButton();
  }

  
});

// ================= PAGE SWITCH =================

const yesBtn = document.querySelector(".yes");

const page1 = document.querySelector(".page1");
const page2 = document.querySelector(".page2");
const page3 = document.querySelector(".page3");

yesBtn.addEventListener("click", () => {
  page1.classList.add("hidden");
  page2.classList.remove("hidden");
});

// ================= DATE DATA =================

const dateDetails = {
  place: "",
  food: "",
  drink: "",
  dessert: "",
};

// ================= PLACE SELECTION =================

const cards = document.querySelectorAll(".card");
const menuItems = document.querySelector(".menu-items");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    dateDetails.place = card.querySelector("h4").textContent;

    page2.classList.add("hidden");
    page3.classList.remove("hidden");

    showFoods(card.id);
  });
});

// ================= FOOD =================

function showFoods(place) {
  if (place === "dominos") {
    menuItems.innerHTML = `
            <h3>Choose Your Pizza 🍕</h3>

            <div class="food">🍕 Cheese Burst</div>
            <div class="food">🍕 Farmhouse</div>
            <div class="food">🍕 Margherita</div>
            <div class="food">🍕 Veggie Paradise</div>
        `;
  }

  if (place === "burger") {
    menuItems.innerHTML = `
            <h3>Choose Your Burger 🍔</h3>

            <div class="food">🍔 Whopper</div>
            <div class="food">🍔 Chicken Burger</div>
            <div class="food">🍔 Crispy Veg</div>
            <div class="food">🍟 Fries Combo</div>
        `;
  }

  if (place === "cafe") {
    menuItems.innerHTML = `
            <h3>Choose Your Food ☕</h3>

            <div class="food">🥪 Sandwich</div>
            <div class="food">🍝 Pasta</div>
            <div class="food">🥐 Croissant</div>
            <div class="food">🥗 Salad</div>
        `;
  }

  if (place === "choice") {
    menuItems.innerHTML = `
        <h3>💌 I Planned Something Special For Us ❤️</h3>

        <p class="surprise-text">
            Choose the date that feels most like us ✨
        </p>

        <div class="food combo">
            <span class="badge">Most Fun ❤️</span>

            <h4>🌞 Cozy Lunch Together</h4>

            <p class="desc">
                Crispy chicken, cold drinks and sweet moments.
            </p>

            <p>🍗 Hot & Crispy Chicken</p>
            <p>🥤 Pepsi</p>
            <p>🍨 Ice Cream</p>
        </div>

        <div class="food combo">

            <h4>🌆 Sunset Dinner</h4>

            <p class="desc">
                Good food and endless conversations.
            </p>

            <p>🍛 Butter Chicken + Naan</p>
            <p>🥤 Coke</p>
            <p>🍰 Gulab Jamun</p>
        </div>

        <div class="food combo">

            <h4>🌙 Under The Stars</h4>

            <p class="desc">
                Pasta, cheesecake and a perfect evening.
            </p>

            <p>🍝 White Sauce Pasta</p>
            <p>🍹 Mojito</p>
            <p>🍰 Cheesecake</p>
        </div>

        <div class="food combo">

            <h4>💕 Comfort Food Date</h4>

            <p class="desc">
                Pizza, lava cake and lots of laughs.
            </p>

            <p>🍕 Farmhouse Pizza</p>
            <p>🥤 Coke</p>
            <p>🍫 Lava Cake</p>
        </div>
    `;

    const combos = document.querySelectorAll(".combo");

    combos.forEach((combo) => {
      combo.addEventListener("click", () => {
        dateDetails.food = combo.querySelectorAll("p")[1].textContent;

        dateDetails.drink = combo.querySelectorAll("p")[2].textContent;

        dateDetails.dessert = combo.querySelectorAll("p")[3].textContent;

        showSummary();
      });
    });

    return;
  }

  attachFoodEvents();
}

// ================= FOOD CLICK =================

function attachFoodEvents() {
  const foods = document.querySelectorAll(".food");

  foods.forEach((food) => {
    food.addEventListener("click", () => {
      dateDetails.food = food.textContent;

      showDrinks();
    });
  });
}

// ================= DRINKS =================

function showDrinks() {
  menuItems.innerHTML = `
        <h3>Choose Your Drink 🥤</h3>

        <div class="food">🥤 Coke</div>
        <div class="food">🥤 Pepsi</div>
        <div class="food">🍹 Mojito</div>
        <div class="food">🧃 Orange Juice</div>
    `;

  const drinks = document.querySelectorAll(".food");

  drinks.forEach((drink) => {
    drink.addEventListener("click", () => {
      dateDetails.drink = drink.textContent;

      showDesserts();
    });
  });
}

// ================= DESSERT =================

function showDesserts() {
  menuItems.innerHTML = `
        <h3>Choose Dessert 🍰</h3>

        <div class="food">🍰 Lava Cake</div>
        <div class="food">🍫 Brownie</div>
        <div class="food">🍨 Ice Cream</div>
        <div class="food">🍪 Cookies</div>
    `;

  const desserts = document.querySelectorAll(".food");

  desserts.forEach((dessert) => {
    dessert.addEventListener("click", () => {
      dateDetails.dessert = dessert.textContent;

      showSummary();
    });
  });
}

// ================= SUMMARY =================

function showSummary() {
  menuItems.innerHTML = `
        <h2>❤️ Date Summary ❤️</h2>

        <div class="food">
            <strong>Place:</strong><br>
            ${dateDetails.place}
        </div>

        <div class="food">
            <strong>Food:</strong><br>
            ${dateDetails.food}
        </div>

        <div class="food">
            <strong>Drink:</strong><br>
            ${dateDetails.drink}
        </div>

        <div class="food">
            <strong>Dessert:</strong><br>
            ${dateDetails.dessert}
        </div>

        <button class="yes confirmBtn">
            Confirm Our Date ❤️
        </button>
    `;

  document.querySelector(".confirmBtn").addEventListener("click", () => {
    const message = `
❤️ Date Confirmed ❤️

Place: ${dateDetails.place}
Food: ${dateDetails.food}
Drink: ${dateDetails.drink}
Dessert: ${dateDetails.dessert}
`;

    window.open(
      `https://wa.me/918768183372?text=${encodeURIComponent(message)}`,
      "_blank",
    );

    showFinalPage();
  });
}

function showFinalPage() {
  menuItems.innerHTML = `

    <div class="final-page">

        <h2>💖 Now all that's left is seeing you  💖</h2>

        <p class="countdown">
            ⏳ Counting the days until our date ❤️
        </p>

        <p class="final-text">
            I can't wait to spend time with you ❤️
        </p>

        <div class="food">
            📍 ${dateDetails.place}
        </div>

        <div class="food">
            🍽️ ${dateDetails.food}
        </div>

        <div class="food">
            🥤 ${dateDetails.drink}
        </div>

        <div class="food">
            🍰 ${dateDetails.dessert}
        </div>

       <p class="love-note">
    See you soon ✨❤️
</p>

<button class="yes finalBtn">
    Can't Wait ❤️
</button>

    </div>

    `;

  if (!heartInterval) {
    heartInterval = setInterval(createHeart, 500);
  }

  document.querySelector(".finalBtn").addEventListener("click", () => {
    if (document.querySelector(".love-popup")) return;

    menuItems.innerHTML += `

    <div class="love-popup">
        🥰 Don't worry ❤️<br><br>

        I'll be waiting for you.<br>

        Until then take care of yourself ✨<br><br>

        See you soon 💖
    </div>

    `;
  });
}

function createHeart() {
  const heart = document.createElement("span");

  heart.innerHTML = "💖";

  heart.style.position = "fixed";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = window.innerHeight + "px";
  heart.style.fontSize = "20px";
  heart.style.pointerEvents = "none";
  heart.style.zIndex = "9999";
  heart.style.transition = "all 3s linear";

  setTimeout(() => {
    heart.style.top = "-100px";
    heart.style.opacity = "0";
  }, 100);

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 3000);
}

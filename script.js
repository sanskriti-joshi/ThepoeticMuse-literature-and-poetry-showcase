
// Search Poems Feature

function searchPoems() {

    let input = document.getElementById("searchPoem").value.toLowerCase().trim();
    let poems = document.querySelectorAll(".poem-card");
    let count = 0;

    poems.forEach(function(poem) {

        let title = poem.querySelector("h2").textContent.toLowerCase();
        let author = poem.querySelector(".author").textContent.toLowerCase();

        if (title.includes(input) || author.includes(input)) {
            poem.style.display = "";
            count++;
        } else {
            poem.style.display = "none";
        }

    });

    let message = document.getElementById("searchMessage");

    if (count === 0) {
        message.textContent = "No poems found. Try another search!";
    } else {
        message.textContent = count + " poem(s) found.";
        }
}

// Search using Enter key
const searchInput = document.getElementById("searchPoem");

if (searchInput) {
    searchInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchPoems();
        }
    });
}


// Read Aloud Feature
document.querySelectorAll(".poem-card").forEach(function(card) {

    let fullPoem = card.querySelector(".full-poem");

    if (!fullPoem) return;

    // Create reading buttons
    let controls = document.createElement("div");
    controls.className = "read-controls";

    controls.innerHTML = `
        <button class="play-poem">▶ Play</button>
        <button class="pause-poem">⏸ Pause / Resume</button>
        <button class="stop-poem">⏹ Stop</button>
    `;

    card.appendChild(controls);

    // Play poem
    controls.querySelector(".play-poem").addEventListener("click", function() {
        if (!("speechSynthesis" in window)) {
            alert("Read Aloud is not supported in this browser.");
            return;
        }

        speechSynthesis.cancel();

        let speech = new SpeechSynthesisUtterance(fullPoem.innerText);
        speech.lang = "en-US";
        speech.rate = 0.9;

        speechSynthesis.speak(speech);
    });

    // Pause / Resume
    controls.querySelector(".pause-poem").addEventListener("click", function() {
        if (speechSynthesis.speaking && !speechSynthesis.paused) {
            speechSynthesis.pause();
        } else if (speechSynthesis.paused) {
            speechSynthesis.resume();
        }
    });

    // Stop poem
    controls.querySelector(".stop-poem").addEventListener("click", function() {
        speechSynthesis.cancel();
    });

});


// Submit Your Own Poem Feature

const poemForm = document.getElementById("poemForm");

if (poemForm) {

    const communityPoems = document.getElementById("communityPoems");

    function displayCommunityPoems() {
        const savedPoems = JSON.parse(localStorage.getItem("communityPoems")) || [];

        communityPoems.innerHTML = "";

        if (savedPoems.length === 0) {
            communityPoems.textContent = "No poems submitted yet. Be the first to share!";
            return;
        }

        savedPoems.forEach(function(poem) {
            const card = document.createElement("article");
            card.className = "community-poem-card";

            const title = document.createElement("h3");
            title.textContent = poem.title;

            const author = document.createElement("p");
            author.textContent = "By " + poem.author;

            const category = document.createElement("p");
            category.textContent = "Category: " + poem.category;

            const content = document.createElement("p");
            content.className = "community-poem-text";
            content.textContent = poem.poem;

            card.append(title, author, category, content);
            communityPoems.appendChild(card);
        });
    }

    poemForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const newPoem = {
            name: document.getElementById("name").value.trim(),
            title: document.getElementById("title").value.trim(),
            author: document.getElementById("author").value.trim(),
            category: document.getElementById("category").value,
            poem: document.getElementById("poem").value.trim()
        };

        if (!newPoem.name || !newPoem.title || !newPoem.author ||
            !newPoem.category || !newPoem.poem) {
            document.getElementById("message").textContent =
                "Please fill in all fields.";
            return;
        }

        const savedPoems = JSON.parse(localStorage.getItem("communityPoems")) || [];

        savedPoems.push(newPoem);

        localStorage.setItem("communityPoems", JSON.stringify(savedPoems));

        document.getElementById("message").textContent =
            "Your poem has been submitted successfully!";

        poemForm.reset();
        displayCommunityPoems();
    });

    displayCommunityPoems();
}

// Save for Later Feature

const savedPoemsContainer = document.getElementById("savedPoems");

if (savedPoemsContainer) {

    function displaySavedPoems() {
        let saved = JSON.parse(localStorage.getItem("myReadingList")) || [];

        savedPoemsContainer.innerHTML = "";

        if (saved.length === 0) {
            savedPoemsContainer.textContent = "Your reading list is empty.";
            return;
        }

        saved.forEach(function(poem, index) {
            let card = document.createElement("div");
            card.className = "saved-poem-card";

            let title = document.createElement("h3");
            title.textContent = poem.title;

            let author = document.createElement("p");
            author.textContent = "By " + poem.author;

            let remove = document.createElement("button");
            remove.textContent = "Remove";
            remove.addEventListener("click", function() {
                saved.splice(index, 1);
                localStorage.setItem("myReadingList", JSON.stringify(saved));
                displaySavedPoems();
            });

            card.append(title, author, remove);
            savedPoemsContainer.appendChild(card);
        });
    }

    document.querySelectorAll(".poem-card").forEach(function(card) {
        let title = card.querySelector("h2").textContent.trim();
        let author = card.querySelector(".author").textContent.trim();
        let button = card.querySelector(".save-poem");

        if (!button) return;

        function updateButton() {
            let saved = JSON.parse(localStorage.getItem("myReadingList")) || [];
            let exists = saved.some(p => p.title === title && p.author === author);
            button.textContent = exists ? "♥ Saved" : "♡ Save for Later";
        }

        updateButton();

        button.addEventListener("click", function() {
            let saved = JSON.parse(localStorage.getItem("myReadingList")) || [];

            let exists = saved.some(p => p.title === title && p.author === author);

            if (exists) {
                saved = saved.filter(p => !(p.title === title && p.author === author));
            } else {
                saved.push({ title: title, author: author });
            }

            localStorage.setItem("myReadingList", JSON.stringify(saved));
            updateButton();
            displaySavedPoems();
        });
    });

    displaySavedPoems();
}


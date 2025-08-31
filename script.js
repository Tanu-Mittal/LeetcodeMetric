document.addEventListener("DOMContentLoaded", function() {

    const searchButton = document.getElementById("search-button");
    const usernameInput = document.getElementById("user-input");
    const statsContainer = document.querySelector(".stats-container");
    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");
    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");
    const cardStatsContainer = document.querySelector(".stats-cards");

    function validateUsername(username) {
        if(username.trim() === "") {
            alert("Username should not be empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        if(!regex.test(username)) alert("Invalid Username");
        return regex.test(username);
    }

    async function fetchUserDetails(username) {
        try {
            searchButton.textContent = "Searching...";
            searchButton.disabled = true;

            // Use the hosted LeetCode Stats API
            const response = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`);
            if(!response.ok) throw new Error("Unable to fetch user details");

            const data = await response.json();
            console.log("Logging data: ", data);

            displayUserData(data);

        } catch (error) {
            statsContainer.innerHTML = `<p>${error.message}</p>`;
            cardStatsContainer.innerHTML = "";
        } finally {
            searchButton.textContent = "Search";
            searchButton.disabled = false;
        }
    }

    function updateProgress(solved, total, label, circle) {
        const progressDegree = (solved / total) * 100;
        circle.style.setProperty("--progress-degree", `${progressDegree}%`);
        label.textContent = `${solved}/${total}`;
    }

    function displayUserData(data) {
        const totalEasy = 500;    // adjust if you want exact total
        const totalMedium = 1000;
        const totalHard = 500;

        updateProgress(data.easySolved, totalEasy, easyLabel, easyProgressCircle);
        updateProgress(data.mediumSolved, totalMedium, mediumLabel, mediumProgressCircle);
        updateProgress(data.hardSolved, totalHard, hardLabel, hardProgressCircle);

        const cardsData = [
            { label: "Total Solved", value: data.totalSolved },
            { label: "Total Submissions", value: data.totalSubmissions },
            { label: "Easy Solved", value: data.easySolved },
            { label: "Medium Solved", value: data.mediumSolved },
            { label: "Hard Solved", value: data.hardSolved },
        ];

        cardStatsContainer.innerHTML = cardsData.map(
            d => `<div class="card"><h4>${d.label}</h4><p>${d.value}</p></div>`
        ).join("");
    }

    searchButton.addEventListener("click", () => {
        const username = usernameInput.value;
        if(validateUsername(username)) fetchUserDetails(username);
    });

});

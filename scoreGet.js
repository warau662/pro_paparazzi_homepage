class PlayerInfo {

    constructor(name = "unknown", score) {
        this.name = name;
        this.score = score;
    }
}


const API_URL = "https://game-score-api-06w2.onrender.com/ranking"
const API_KEY = "my-secret-api-key-12345"


const getScore = async () => {

    const limitInput = document.getElementById("limit-input");
    const limit = Number(limitInput.value) || 10;

    const response = await fetch(API_URL, {
        method: "GET",
        headers: {
            "X-API-KEY": API_KEY,
            "X-Limit": String(limit)
        },
    });


    const data = await response.json();
    console.log(data);

    const players = conversion(data);
    console.log(players);

    renderRanking(players);
};

const conversion = (data) => {

    const number = data.length;
    const players = new Array(number);

    for (let i = 0; i < number; i++) {
        players[i] = new PlayerInfo(data[i].name, data[i].score)
    }

    return players;
}

const renderRanking = (players) => {
    const tbody = document.getElementById("ranking-body");
    tbody.innerHTML = "";

    players.forEach((player, index) => {
        const tr = document.createElement("tr");

        const rankTd = document.createElement("td");
        rankTd.textContent = index + 1;

        const nameTd = document.createElement("td");
        nameTd.textContent = player.name;

        const scoreTd = document.createElement("td");
        scoreTd.textContent = player.score;

        tr.appendChild(rankTd);
        tr.appendChild(nameTd);
        tr.appendChild(scoreTd);

        tbody.appendChild(tr);
    });
}

const btn = document.getElementById("getScore");
btn.addEventListener("click", () => {
    getScore();
});
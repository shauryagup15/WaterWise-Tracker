const limit = 150;

document.getElementById("saveBtn").addEventListener("click", () => {
    let water = document.getElementById("waterInput").value;
    let result = document.getElementById("result");

    if (!water) {
        result.innerText = "Enter a value!";
        return;
    }

    water = parseFloat(water);

    if (water < limit) {
        result.innerText = "✅ Good! You're saving water.";
    } else if (water === limit) {
        result.innerText = "⚠️ Limit reached.";
    } else {
        result.innerText = "❌ Too much usage! Save water!";
    }

    // Save data
    chrome.storage.local.set({ dailyWater: water });
});
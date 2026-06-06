const form = document.querySelector("#shortenerForm");

form.addEventListener("submit", shortenUrl);

async function shortenUrl(event) {
    event.preventDefault();

    const longUrl = document.querySelector("#longUrl").value;
    const resultDiv = document.querySelector("#result");
    const shortUrlElement = document.querySelector("#shortUrl");
    const errorElement = document.querySelector("#errorMsg");

    resultDiv.style.display = "none";
    errorElement.textContent = "";

    try {
        const response = await fetch("/shorten", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ longUrl })
        });

        const data = await response.json();

        if (!response.ok) {
            errorElement.textContent = data.msg || "Something went wrong";
            return;
        }

        shortUrlElement.href = data.shortUrl;
        shortUrlElement.textContent = data.shortUrl;
        resultDiv.style.display = "block";
    } catch (error) {
        console.error(error);
        errorElement.textContent = "Network error. Please try again.";
    }
}
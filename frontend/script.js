const form = document.getElementById("shortenerForm");
const resultDiv = document.getElementById("result");
const shortUrlEl = document.getElementById("shortUrl");
const errorEl = document.getElementById("error");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  resultDiv.classList.add("hidden");
  errorEl.classList.add("hidden");

  const longUrl = document.getElementById("longUrl").value;

  try {
    const response = await fetch("http://localhost:3333/shorten", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ originalUrl: longUrl }),
    });

    if (!response.ok) {
      throw new Error("Erro ao encurtar URL");
    }

    const data = await response.json();

    shortUrlEl.href = data.shortUrl;
    shortUrlEl.textContent = data.shortUrl;
    resultDiv.classList.remove("hidden");
  } catch (err) {
    errorEl.textContent = "Não foi possível encurtar a URL.";
    errorEl.classList.remove("hidden");
  }
});

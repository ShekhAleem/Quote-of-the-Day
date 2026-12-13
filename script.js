
const quote = document.getElementById("quote");
const author = document.getElementById("author");

const newQuoteBtn = document.getElementById("new-quote");
const tweetBtn = document.getElementById("tweet");

const api_url = "https://dummyjson.com/quotes/random";

async function getQuote() {

    newQuoteBtn.disabled = true;

    quote.textContent = "Loading...";
    author.textContent = "";

    try {

        const response = await fetch(api_url);

        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();

        quote.textContent = data.quote;
        author.textContent = data.author;

    } catch (error) {

        quote.textContent = "Unable to load quote. Please try again.";
        author.textContent = "";

        console.error("Error:", error);

    } finally {

        newQuoteBtn.disabled = false;

    }
}

function tweet() {

    const tweetText = `${quote.textContent} — ${author.textContent}`;

    const tweetUrl =
        "https://twitter.com/intent/tweet?text=" +
        encodeURIComponent(tweetText);

    window.open(
        tweetUrl,
        "_blank",
        "width=600,height=400"
    );
}

newQuoteBtn.addEventListener("click", getQuote);

tweetBtn.addEventListener("click", tweet);

getQuote();

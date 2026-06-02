// Quotes Array
const quotes = [

  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },

  {
    quote: "Dream big and dare to fail.",
    author: "Norman Vaughan"
  },

  {
    quote: "Do something today that your future self will thank you for.",
    author: "Sean Patrick Flanery"
  },

  {
    quote: "Success is not final, failure is not fatal.",
    author: "Winston Churchill"
  },

  {
    quote: "Push yourself because no one else is going to do it for you.",
    author: "Unknown"
  },

  {
    quote: "Small steps every day lead to big results.",
    author: "Unknown"
  },

  {
    quote: "Your limitation—it's only your imagination.",
    author: "Unknown"
  },

  {
    quote: "Great things never come from comfort zones.",
    author: "Unknown"
  },

  {
    quote: "Stay positive, work hard, make it happen.",
    author: "Unknown"
  },

  {
    quote: "The harder you work for something, the greater you'll feel.",
    author: "Unknown"
  },

  {
    quote: "Don't stop until you're proud.",
    author: "Unknown"
  },

  {
    quote: "Difficult roads often lead to beautiful destinations.",
    author: "Unknown"
  },

  {
    quote: "Work hard in silence, let success make the noise.",
    author: "Frank Ocean"
  },

  {
    quote: "Believe in yourself and all that you are.",
    author: "Christian Larson"
  },

  {
    quote: "Start where you are. Use what you have. Do what you can.",
    author: "Arthur Ashe"
  }

];

// HTML Elements
const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");
const shareBtn = document.getElementById("shareBtn");

// Generate Random Quote
function generateQuote() {

  const randomIndex =
    Math.floor(Math.random() * quotes.length);

  const randomQuote = quotes[randomIndex];

  // Fade Animation
  quoteText.classList.remove("fade");

  void quoteText.offsetWidth;

  quoteText.classList.add("fade");

  // Update Text
  quoteText.innerText = `"${randomQuote.quote}"`;

  authorText.innerText = `- ${randomQuote.author}`;
}

// Copy Quote
copyBtn.addEventListener("click", () => {

  const text =
    `${quoteText.innerText} ${authorText.innerText}`;

  navigator.clipboard.writeText(text);

  alert("Quote copied!");
});

// Share Quote
shareBtn.addEventListener("click", () => {

  const tweet =
    `${quoteText.innerText} ${authorText.innerText}`;

  const twitterURL =
    `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweet)}`;

  window.open(twitterURL, "_blank");
});

// Button Click
newQuoteBtn.addEventListener("click", generateQuote);

// Show Quote on Load
window.onload = generateQuote;

// Current Date
const today = new Date();

document.getElementById("date").innerText =
  today.toDateString();
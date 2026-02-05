/**
 * Quote Generator App
 * By CodeBardAlex - My second JavaScript project!
 * 
 * What I learned building this:
 * - DOM manipulation with getElementById and querySelector
 * - Event listeners for button clicks and select changes
 * - Working with arrays (filter, random selection)
 * - Template literals for dynamic content
 * - CSS class manipulation for animations
 * - Clipboard API for copy functionality
 * - Opening URLs with window.open()
 */

// DOM Elements
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const quoteCard = document.getElementById('quoteCard');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const copyBtn = document.getElementById('copyBtn');
const tweetBtn = document.getElementById('tweetBtn');
const categorySelect = document.getElementById('categorySelect');
const toast = document.getElementById('toast');

// Current quote storage (for copy/tweet functionality)
let currentQuote = {
    text: '',
    author: ''
};

/**
 * Get a random quote from the filtered list
 * Learning: Array filtering and random selection
 */
function getRandomQuote(category = 'all') {
    // Filter quotes by category (or get all)
    const filteredQuotes = category === 'all' 
        ? quotes 
        : quotes.filter(quote => quote.category === category);
    
    // Get random index
    const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    
    return filteredQuotes[randomIndex];
}

/**
 * Display a new quote with animation
 * Learning: DOM manipulation and CSS animations
 */
function displayNewQuote() {
    const category = categorySelect.value;
    const quote = getRandomQuote(category);
    
    // Store current quote for copy/tweet
    currentQuote = {
        text: quote.text,
        author: quote.author
    };
    
    // Add animation class
    quoteCard.classList.remove('animate');
    
    // Trigger reflow to restart animation (a neat trick I learned!)
    void quoteCard.offsetWidth;
    
    quoteCard.classList.add('animate');
    
    // Update the DOM
    quoteText.textContent = quote.text;
    quoteAuthor.textContent = `— ${quote.author}`;
}

/**
 * Copy quote to clipboard
 * Learning: Clipboard API and async/await
 */
async function copyQuote() {
    const textToCopy = `"${currentQuote.text}" — ${currentQuote.author}`;
    
    try {
        await navigator.clipboard.writeText(textToCopy);
        showToast();
    } catch (err) {
        // Fallback for older browsers
        console.error('Failed to copy:', err);
        alert('Could not copy to clipboard. Please select and copy manually.');
    }
}

/**
 * Tweet the current quote
 * Learning: URL encoding and window.open()
 */
function tweetQuote() {
    const tweetText = `"${currentQuote.text}" — ${currentQuote.author}`;
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    
    window.open(tweetUrl, '_blank');
}

/**
 * Show toast notification
 * Learning: CSS transitions with JavaScript
 */
function showToast() {
    toast.classList.add('show');
    
    // Hide after 2 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Event Listeners
newQuoteBtn.addEventListener('click', displayNewQuote);
copyBtn.addEventListener('click', copyQuote);
tweetBtn.addEventListener('click', tweetQuote);
categorySelect.addEventListener('change', displayNewQuote);

// Display initial quote on page load
document.addEventListener('DOMContentLoaded', () => {
    displayNewQuote();
});

// Keyboard shortcut: Press spacebar for new quote
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space' && event.target === document.body) {
        event.preventDefault();
        displayNewQuote();
    }
});

/*
 * Developer Notes (for my future self):
 * 
 * Things that tripped me up:
 * 1. Forgot to use 'void quoteCard.offsetWidth' to trigger reflow for animation
 * 2. Had to learn about encodeURIComponent for the Twitter URL
 * 3. The Clipboard API is async - had to use try/catch!
 * 
 * Future improvements I want to make:
 * - Add favorite quotes feature with localStorage
 * - Fetch quotes from an API instead of hardcoded array
 * - Add dark/light theme toggle
 * - Create a "quote of the day" feature
 * 
 * This was fun! 🎉
 */

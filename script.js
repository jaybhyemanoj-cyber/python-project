class WordCounter {
    constructor() {
        this.initializeElements();
        this.attachEventListeners();
        this.loadFromLocalStorage();
    }

    initializeElements() {
        // Input elements
        this.textInput = document.getElementById('text-input');
        this.fileInput = document.getElementById('file-input');
        
        // Tab elements
        this.tabButtons = document.querySelectorAll('.tab-btn');
        this.tabContents = document.querySelectorAll('.tab-content');
        
        // Control buttons
        this.clearBtn = document.getElementById('clear-text');
        this.saveBtn = document.getElementById('save-text');
        this.loadBtn = document.getElementById('load-text');
        this.countBtn = document.getElementById('count-words');
        this.removeFileBtn = document.getElementById('remove-file');
        
        // Result elements
        this.resultsDiv = document.getElementById('results');
        this.wordDetailsDiv = document.getElementById('word-details');
        this.errorMessage = document.getElementById('error-message');
        
        // File info elements
        this.fileInfoDiv = document.getElementById('file-info');
        this.fileNameSpan = document.getElementById('file-name');
        this.fileSizeSpan = document.getElementById('file-size');
        
        // Count display elements
        this.wordCountSpan = document.getElementById('word-count');
        this.charCountSpan = document.getElementById('char-count');
        this.sentenceCountSpan = document.getElementById('sentence-count');
        this.paragraphCountSpan = document.getElementById('paragraph-count');
        
        // Detail elements
        this.avgWordLengthSpan = document.getElementById('avg-word-length');
        this.longestWordSpan = document.getElementById('longest-word');
        this.shortestWordSpan = document.getElementById('shortest-word');
        this.uniqueWordsSpan = document.getElementById('unique-words');
    }

    attachEventListeners() {
        // Tab switching
        this.tabButtons.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });

        // Text input controls
        this.clearBtn.addEventListener('click', () => this.clearText());
        this.saveBtn.addEventListener('click', () => this.saveToLocalStorage());
        this.loadBtn.addEventListener('click', () => this.loadFromLocalStorage());
        
        // File handling
        this.fileInput.addEventListener('change', (e) => this.handleFileUpload(e));
        this.removeFileBtn.addEventListener('click', () => this.removeFile());
        
        // Word counting
        this.countBtn.addEventListener('click', () => this.countWords());
        
        // Auto-save on text change
        this.textInput.addEventListener('input', () => this.autoSave());
    }

    switchTab(tabName) {
        // Update button states
        this.tabButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        
        // Update content visibility
        this.tabContents.forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-tab`);
        });
    }

    clearText() {
        this.textInput.value = '';
        this.hideResults();
        this.hideError();
        this.saveToLocalStorage();
    }

    saveToLocalStorage() {
        try {
            const text = this.textInput.value;
            localStorage.setItem('wordCounterText', text);
            this.showMessage('Text saved to local storage!', 'success');
        } catch (error) {
            this.showError('Failed to save to local storage: ' + error.message);
        }
    }

    loadFromLocalStorage() {
        try {
            const savedText = localStorage.getItem('wordCounterText');
            if (savedText) {
                this.textInput.value = savedText;
                this.showMessage('Text loaded from local storage!', 'success');
            }
        } catch (error) {
            this.showError('Failed to load from local storage: ' + error.message);
        }
    }

    autoSave() {
        try {
            const text = this.textInput.value;
            localStorage.setItem('wordCounterText', text);
        } catch (error) {
            // Silent fail for auto-save
        }
    }

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.name.match(/\.(txt|text)$/i)) {
            this.showError('Please upload a text file (.txt or .text)');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            this.showError('File size must be less than 5MB');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            this.textInput.value = e.target.result;
            this.displayFileInfo(file);
            this.switchTab('text');
            this.showMessage('File loaded successfully!', 'success');
        };
        
        reader.onerror = () => {
            this.showError('Error reading file');
        };
        
        reader.readAsText(file);
    }

    displayFileInfo(file) {
        this.fileNameSpan.textContent = file.name;
        this.fileSizeSpan.textContent = this.formatFileSize(file.size);
        this.fileInfoDiv.classList.remove('hidden');
    }

    removeFile() {
        this.fileInput.value = '';
        this.fileInfoDiv.classList.add('hidden');
        this.clearText();
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    countWords() {
        const text = this.textInput.value.trim();
        
        if (!text) {
            this.showError('Please enter some text or upload a file');
            return;
        }

        try {
            const analysis = this.analyzeText(text);
            this.displayResults(analysis);
            this.hideError();
        } catch (error) {
            this.showError('Error analyzing text: ' + error.message);
        }
    }

    analyzeText(text) {
        // Clean and split text into words
        const words = this.extractWords(text);
        
        // Count sentences
        const sentences = this.extractSentences(text);
        
        // Count paragraphs
        const paragraphs = this.extractParagraphs(text);
        
        // Calculate word statistics
        const wordStats = this.calculateWordStats(words);
        
        return {
            wordCount: words.length,
            charCount: text.length,
            charCountNoSpaces: text.replace(/\s/g, '').length,
            sentenceCount: sentences.length,
            paragraphCount: paragraphs.length,
            words: words,
            ...wordStats
        };
    }

    extractWords(text) {
        // Handle edge cases: punctuation, multiple spaces, special characters
        // Remove punctuation but keep apostrophes in contractions
        const cleanedText = text
            .replace(/[^\w\s\']/g, ' ')  // Replace punctuation with spaces
            .replace(/\s+/g, ' ')         // Replace multiple spaces with single space
            .trim();
        
        // Split into words and filter out empty strings
        const words = cleanedText
            .split(' ')
            .filter(word => word.length > 0)
            .map(word => word.toLowerCase());
        
        return words;
    }

    extractSentences(text) {
        // Split by sentence-ending punctuation followed by whitespace or end of string
        const sentences = text
            .split(/[.!?]+(?=\s|$)/)
            .map(sentence => sentence.trim())
            .filter(sentence => sentence.length > 0);
        
        return sentences;
    }

    extractParagraphs(text) {
        // Split by double line breaks or more
        const paragraphs = text
            .split(/\n\s*\n/)
            .map(paragraph => paragraph.trim())
            .filter(paragraph => paragraph.length > 0);
        
        return paragraphs;
    }

    calculateWordStats(words) {
        if (words.length === 0) {
            return {
                avgWordLength: 0,
                longestWord: '-',
                shortestWord: '-',
                uniqueWords: 0
            };
        }

        // Calculate average word length
        const totalLength = words.reduce((sum, word) => sum + word.length, 0);
        const avgWordLength = (totalLength / words.length).toFixed(1);
        
        // Find longest and shortest words
        const longestWord = words.reduce((longest, word) => 
            word.length > longest.length ? word : longest, words[0]);
        const shortestWord = words.reduce((shortest, word) => 
            word.length < shortest.length ? word : shortest, words[0]);
        
        // Count unique words
        const uniqueWords = new Set(words).size;
        
        return {
            avgWordLength,
            longestWord,
            shortestWord,
            uniqueWords
        };
    }

    displayResults(analysis) {
        // Update count displays
        this.wordCountSpan.textContent = analysis.wordCount;
        this.charCountSpan.textContent = analysis.charCount;
        this.sentenceCountSpan.textContent = analysis.sentenceCount;
        this.paragraphCountSpan.textContent = analysis.paragraphCount;
        
        // Update detail displays
        this.avgWordLengthSpan.textContent = analysis.avgWordLength;
        this.longestWordSpan.textContent = analysis.longestWord;
        this.shortestWordSpan.textContent = analysis.shortestWord;
        this.uniqueWordsSpan.textContent = analysis.uniqueWords;
        
        // Show results
        this.resultsDiv.classList.remove('hidden');
        this.wordDetailsDiv.classList.remove('hidden');
        
        // Add animation
        this.animateCountUp();
    }

    animateCountUp() {
        const countNumbers = document.querySelectorAll('.count-number');
        countNumbers.forEach(element => {
            const finalValue = parseInt(element.textContent);
            let currentValue = 0;
            const increment = finalValue / 30;
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    currentValue = finalValue;
                    clearInterval(timer);
                }
                element.textContent = Math.floor(currentValue);
            }, 30);
        });
    }

    hideResults() {
        this.resultsDiv.classList.add('hidden');
        this.wordDetailsDiv.classList.add('hidden');
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.classList.remove('hidden');
        setTimeout(() => {
            this.hideError();
        }, 5000);
    }

    hideError() {
        this.errorMessage.classList.add('hidden');
    }

    showMessage(message, type) {
        // Create a temporary message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `temp-message ${type}`;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 6px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            ${type === 'success' ? 'background: #10b981;' : 'background: #ef4444;'}
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(messageDiv);
            }, 300);
        }, 3000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WordCounter();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

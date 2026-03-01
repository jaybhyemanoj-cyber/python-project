# Word Counter Application

A comprehensive web-based word counter application that demonstrates advanced string manipulation, file handling, and local storage capabilities.

## Features

### Core Functionality
- **Word Counting**: Accurate word counting using advanced string manipulation techniques
- **Character Counting**: Total character count including and excluding spaces
- **Sentence Counting**: Intelligent sentence detection using punctuation marks
- **Paragraph Counting**: Paragraph identification based on line breaks

### Input Methods
- **Text Input**: Direct text entry with auto-save functionality
- **File Upload**: Support for .txt and .text files (up to 5MB)
- **Local Storage**: Save and load text data locally in the browser

### Advanced Analysis
- **Average Word Length**: Statistical analysis of word lengths
- **Longest/Shortest Word**: Identification of extreme word lengths
- **Unique Words**: Count of distinct words in the text
- **Real-time Updates**: Auto-save as you type

### Edge Case Handling
- **Punctuation Removal**: Intelligent handling of punctuation marks
- **Multiple Spaces**: Normalization of whitespace
- **Special Characters**: Proper handling of contractions and apostrophes
- **Empty Input**: Graceful handling of empty or whitespace-only text

## Technical Implementation

### String Manipulation Techniques
The application uses sophisticated string manipulation methods:

```javascript
// Word extraction with punctuation handling
extractWords(text) {
    const cleanedText = text
        .replace(/[^\w\s\']/g, ' ')  // Remove punctuation except apostrophes
        .replace(/\s+/g, ' ')         // Normalize whitespace
        .trim();
    
    return cleanedText
        .split(' ')
        .filter(word => word.length > 0)
        .map(word => word.toLowerCase());
}
```

### File Handling
- **FileReader API**: For reading text files
- **File Validation**: Type and size validation
- **Error Handling**: Comprehensive error management

### Local Storage Integration
- **Auto-save**: Automatic saving during text input
- **Manual Save/Load**: Explicit save and load operations
- **Error Recovery**: Graceful handling of storage failures

## Usage Instructions

1. **Open the Application**: Open `index.html` in a web browser
2. **Choose Input Method**:
   - **Text Input**: Type or paste text directly
   - **File Upload**: Click to upload a .txt file
3. **Count Words**: Click the "Count Words" button
4. **View Results**: See comprehensive text analysis
5. **Save Work**: Use local storage to save your text

## File Structure

```
word-counter/
├── index.html      # Main HTML structure
├── script.js       # JavaScript functionality
├── style.css       # Styling and responsive design
└── README.md       # Documentation
```

## Skills Demonstrated

### Required Skills
- ✅ **String Manipulation**: Advanced text processing and cleaning
- ✅ **Loops**: Iterative processing for counting and analysis
- ✅ **File Handling**: File upload and reading capabilities

### Additional Skills
- ✅ **Local Storage**: Browser-based data persistence
- ✅ **Error Handling**: Comprehensive error management
- ✅ **Responsive Design**: Mobile-friendly interface
- ✅ **User Experience**: Smooth animations and interactions
- ✅ **Modern JavaScript**: ES6+ features and best practices

## Browser Compatibility

- **Chrome/Edge**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Mobile Browsers**: Responsive design works on all modern mobile browsers

## Limitations

- **File Size**: Limited to 5MB for performance reasons
- **File Types**: Only supports .txt and .text files
- **Browser Storage**: Limited by browser's local storage capacity
- **Text Encoding**: Assumes UTF-8 encoding for uploaded files

## Educational Value

This project demonstrates:
1. **Practical String Processing**: Real-world text analysis techniques
2. **Modern Web Development**: Current best practices and patterns
3. **User Interface Design**: Intuitive and accessible design principles
4. **Error Management**: Robust error handling strategies
5. **Performance Optimization**: Efficient algorithms for text processing

## Future Enhancements

- **Multiple File Formats**: Support for PDF, DOCX, etc.
- **Export Functionality**: Save analysis results
- **Text Statistics**: More advanced linguistic analysis
- **Dark Mode**: Theme switching capability
- **Offline Support**: Service worker implementation

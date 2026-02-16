function toKebabCase(input) {
    // Step 1: Validate input
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }
    
    const trimmed = input.trim();
    if (trimmed.length === 0) {
        return '';
    }
    
    // Step 2: Normalize input by identifying word boundaries
    // Split on spaces, underscores, hyphens, and camelCase transitions
    const words = trimmed
        .replace(/([a-z])([A-Z])/g, '$1 $2') // camelCase to spaces
        .split(/[\s_-]+/) // split on spaces, underscores, hyphens
        .filter(word => word.length > 0); // remove empty strings
    
    // Step 3: Transform each word to lowercase
    // Step 4: Join with hyphens
    return words.map(word => word.toLowerCase()).join('-');
}
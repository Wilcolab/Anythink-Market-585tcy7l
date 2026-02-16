/**
 * Converts a string to camelCase format.
 *
 * Splits on spaces, hyphens, or underscores and joins the words so that the
 * first word is lowercase and each subsequent word is capitalized.
 *
 * Note: this example does not perform runtime type-checking (keeps original behavior).
 *
 * @param {string} str - The input string to convert
 * @returns {string} The converted camelCase string
 *
 * @example
 * toCamelCase("hello world") // returns "helloWorld"
 * toCamelCase("hello-world") // returns "helloWorld"
 * toCamelCase("hello_world") // returns "helloWorld"
 */
function toCamelCase(str) {
    return str
        .split(/[-_\s]+/)
        .map((word, index) => {
            if (index === 0) {
                return word.toLowerCase();
            }
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join('');
}

/**
 * Converts a string to kebab-case.
 *
 * Behaviour (strict, step-by-step):
 * 1. Validate the input — throws `Error("Input must be a string")` when the
 *    provided value is not a string. Returns an empty string for empty/whitespace-only input.
 * 2. Normalize the input by trimming and splitting words on spaces, underscores,
 *    hyphens and camelCase/PascalCase transitions (e.g. "helloWorld" -> ["hello","World"]).
 * 3. Transform each word to lowercase.
 * 4. Join the words with hyphens (`-`).
 *
 * @param {string} input - The string to convert to kebab-case
 * @returns {string} The kebab-cased result (lowercase, words joined by `-`)
 * @throws {Error} If `input` is not a string (message: "Input must be a string")
 *
 * @example
 * toKebabCase("Hello World")       // returns "hello-world"
 * toKebabCase("helloWorld")        // returns "hello-world"
 * toKebabCase("hello_world-foo")   // returns "hello-world-foo"
 */
function toKebabCase(input) {
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }

    const trimmed = input.trim();
    if (trimmed === '') return '';

    // Insert separators on camelCase / PascalCase boundaries so that
    // subsequent split handles those transitions correctly.
    const normalized = trimmed
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z0-9]+)/g, '$1 $2');

    const words = normalized.split(/[\s_-]+/).filter(Boolean);
    return words.map(w => w.toLowerCase()).join('-');
}

// Test cases for toCamelCase
console.log(toCamelCase('first name'));        // firstName
console.log(toCamelCase('user_id'));           // userId
console.log(toCamelCase('SCREEN_NAME'));       // screenName
console.log(toCamelCase('mobile-number'));     // mobileNumber

// Test cases for toKebabCase
console.log(toKebabCase('Hello World'));           // hello-world
console.log(toKebabCase('helloWorld'));            // hello-world
console.log(toKebabCase('hello_world-foo'));       // hello-world-foo
try {
    // should throw
    console.log(toKebabCase(123));
} catch (err) {
    console.log(err.message); // Input must be a string
}
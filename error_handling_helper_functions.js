// TODO: Create a function that validates user input
function validateUserInput(username, age, email) {
  try {
    // Check for empty or non-string username
    if (typeof username !== "string" || username.trim() === "") {
      throw new Error("Validation Error: Username must be a non-empty string.");
    }

    // Check for valid age
    if (typeof age !== "number" || isNaN(age) || age < 18 || age > 117) {
      throw new RangeError("Validation Error: Age must be a number between 18 and 117.");
    }

    // Check for basic email format
    if (typeof email !== "string" || !email.includes("@") || !email.includes(".")) {
      throw new Error("Validation Error: Please provide a valid email address.");
    }

    console.log(`Success: User '${username}' (Age: ${age}, Email: ${email}) is valid.`);
    return true;
  } catch (error) {
    console.error(`[${error.name}] ${error.message}`);
    return false;
  }
}

console.log("=== 1. TESTING USER INPUT VALIDATION ===");
validateUserInput("Mikyle", 22, "mikylepetersen@outlook.com"); // Valid
validateUserInput("", 21, "mikyle@gmail.com");      // Invalid username
validateUserInput("Mikyle", 15, "mikylepetersen@outlook.com"); // Invalid age
validateUserInput("Sipho", 24, "mikyle-at-gmail");    // Invalid email

// TODO: Create a function that demonstrates multiple error types
function demonstrateErrorTypes(scenario) {
  try {
    console.log(`\n--- Running Scenario: ${scenario} ---`);

    switch (scenario) {
      case "type":
        // TypeError: Trying to invoke a non-function or access property of null
        const num = 42;
        num.toUpperCase(); 
        break;

      case "range":
        // RangeError: Passing an invalid length to an Array
        const invalidArray = new Array(-5);
        break;

      case "reference":
        // ReferenceError: Accessing a variable that hasn't been declared
        console.log(undeclaredVariable);
        break;

      default:
        console.log("Scenario executed without errors!");
    }
  } catch (error) {
    if (error instanceof TypeError) {
      console.error(`Caught a TypeError: Check your data types! (${error.message})`);
    } else if (error instanceof RangeError) {
      console.error(`Caught a RangeError: Number is out of acceptable bounds! (${error.message})`);
    } else if (error instanceof ReferenceError) {
      console.error(`Caught a ReferenceError: Variable does not exist! (${error.message})`);
    } else {
      console.error(`Caught a ${error.name}: ${error.message}`);
    }
  } finally {
    console.log("Cleanup: Error check complete.");
  }
}

console.log("\n=== 2. TESTING MULTIPLE ERROR TYPES ===");
demonstrateErrorTypes("type");
demonstrateErrorTypes("range");
demonstrateErrorTypes("reference");

// TODO: Create a collection of helper functions for string manipulation
const StringHelpers = {
  // Capitalizes the first letter of a string
  capitalize(str) {
    if (typeof str !== "string" || str.length === 0) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  // Converts a string to Title Case (e.g., "hello world" -> "Hello World")
  toTitleCase(str) {
    if (typeof str !== "string") return "";
    return str
      .trim()
      .split(/\s+/)
      .map((word) => this.capitalize(word))
      .join(" ");
  },

  // Reverses a string
  reverse(str) {
    if (typeof str !== "string") return "";
    return str.split("").reverse().join("");
  },

  // Truncates text to a max length and adds "..."
  truncate(str, maxLength) {
    if (typeof str !== "string") return "";
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength) + "...";
  },
};

console.log("\n=== 3. TESTING STRING HELPERS ===");
console.log("Capitalize:", StringHelpers.capitalize("mIKylE"));
console.log("Title Case:", StringHelpers.toTitleCase("  this will capitilize every word  "));
console.log("Reverse:", StringHelpers.reverse("Frontend"));
console.log("Truncate:", StringHelpers.truncate("This is an extremely long sentence that needs shortening.", 20));

// TODO: Create helper functions for array operations
const ArrayHelpers = {
  // Removes duplicate values from an array
  removeDuplicates(arr) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    return [...new Set(arr)];
  },

  // Calculates the sum of all numbers in an array
  sum(arr) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    return arr.reduce((total, num) => {
      if (typeof num !== "number") throw new TypeError("Array must contain only numbers.");
      return total + num;
    }, 0);
  },

  // Calculates the average of numbers in an array
  average(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return 0;
    return this.sum(arr) / arr.length;
  },

  // Splits an array into smaller chunks of a specified size
  chunk(arr, size) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    if (size <= 0) throw new RangeError("Chunk size must be greater than 0.");
    
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  },
};

console.log("\n=== 4. TESTING ARRAY HELPERS ===");
const sampleNumbers = [10, 20, 20, 30, 40, 40, 50];
console.log("Original Array:", sampleNumbers);
console.log("Unique Values:", ArrayHelpers.removeDuplicates(sampleNumbers));
console.log("Sum:", ArrayHelpers.sum(sampleNumbers));
console.log("Average:", ArrayHelpers.average(sampleNumbers).toFixed(2));
console.log("Chunked (size 3):", ArrayHelpers.chunk(sampleNumbers, 3));
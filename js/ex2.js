/* Tutorial 4
Example 2 JavaScript code
*/

//Complete the code for the following function
//Display text for 400 level courses
const displayText400 = () => {
    // Selects all 400-level list items
    const courses = document.getElementsByClassName("400level"); 

    // Displays only the text
    for (let i = 0; i < courses.length; i++) {
    console.log(courses[i].textContent.trim());
  }
}

displayText400();


// Make all paragraphs bold with yellow background
const styleParagraphs = () => {
  const paragraphs = document.querySelectorAll("p");
  paragraphs.forEach(p => {
    p.style.fontWeight = "bold";
    p.style.backgroundColor = "yellow";
  });
};

styleParagraphs();

// Add "College of Business" link between CSULB and IS
const addCollegeLink = () => {
  const newLink = document.createElement("li");
  newLink.innerHTML = `<a href="https://www.csulb.edu/college-of-business">College of Business</a>`;
  const linksList = document.getElementById("links");
  const isLink = document.getElementById("is");
  linksList.insertBefore(newLink, isLink);
};

addCollegeLink();


const displayTable = () => {
  const outputDiv = document.getElementById("output");

  // Create table
  const table = document.createElement("table");

  // Loop 1-12
  for (let i = 1; i <= 12; i++) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.textContent = i;

    // If num divided by 4 w/o remainder, apply blue background
    if (i % 4 === 0) {
      cell.classList.add("blue");
    }

    row.appendChild(cell);
    table.appendChild(row);
  }

  // Add the table to div
  outputDiv.appendChild(table);
};

displayTable();




const words = [
  {
    term: "Procrastination",
    definition: "Avoidance of doing a task that needs to be accomplished"
  },
  {
    term: "Tautology",
    definition: "Logical argument constructed in such a way that it is logically irrefutable"
  },
  {
    term: "Oxymoron",
    definition: "Figure of speech that juxtaposes elements that appear to be contradictory"
  }
];

const displayDictionary = () => {
  const contentDiv = document.getElementById("content");

  // Create def list element
  const dl = document.createElement("dl");

  // Loop through each word in array
  for (let item of words) {
    const dt = document.createElement("dt"); // term
    const dd = document.createElement("dd"); // definition

    // Use <strong> for words
    dt.innerHTML = `<strong>${item.term}</strong>`;
    dd.textContent = item.definition;

    // Add both to <dl>
    dl.appendChild(dt);
    dl.appendChild(dd);
  }

  // Add finished list to content div
  contentDiv.appendChild(dl);
};

displayDictionary();







const sumIntegers = () => {
  const contentDiv = document.getElementById("content");

  // Ask user for two int
  const input1 = prompt("Enter first integer:");
  const input2 = prompt("Enter second integer:");

  // Convert int to num
  const num1 = Number(input1);
  const num2 = Number(input2);

  // Function to check if value is integer
  const isInteger = (value) => /^-?\d+$/.test(value.trim());

  // Span for styling red and bold text
  const resultSpan = document.createElement("span");
  resultSpan.style.color = "red";
  resultSpan.style.fontWeight = "bold";

  // Validate inputs
  if (!isInteger(input1) || !isInteger(input2)) {
    // Detect error types
    if (isNaN(num1) || isNaN(num2)) {
      resultSpan.textContent = `Error – Alphanumeric input: "${input1}", "${input2}"`;
    } else {
      resultSpan.textContent = `Error – Decimal input: "${input1}", "${input2}"`;
    }
    contentDiv.appendChild(resultSpan);
    return;
  }

  // If both are valid ints, find sum
  const sum = num1 + num2;
  resultSpan.textContent = `The sum of ${num1} and ${num2} is ${sum}`;
  contentDiv.appendChild(resultSpan);
};

sumIntegers();

console.log("Arjun's Output from Tutorial 4 Example 2");
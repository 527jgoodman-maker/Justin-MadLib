/* 
  Mad Lib Starter (Beginner JS)

  GOAL:
  - Ask the user for several words using prompt()
  - Save each answer in a variable (use let or const)
  - Build a story string using a template literal (backticks) with ${variableName}
  - Put the finished story into the page by setting innerHTML on the element with id "madlib-output"

  IMPORTANT:
  - Do NOT use if/else or any other advanced JS yet.
  - Only variables, prompt(), strings, and innerHTML.
  - Write your own prompts and story!
*/

/* 1) CREATE VARIABLES */
// Ask the user for different types of words
let name = prompt("Enter a person's name:");
let adjective = prompt("Enter an adjective:");
let animal = prompt("Enter an animal:");
let place = prompt("Enter a place:");
let verbPast = prompt("Enter a past-tense verb:");
let food = prompt("Enter your favorite food:");
let number = prompt("Enter a number:");

/* 2) BUILD YOUR STORY STRING */
// Use a template literal to build a fun story using the user's words
let story = `
  <h2>The Day ${name} Met a ${adjective} ${animal}</h2>
  <p>
    One sunny morning, ${name} went to ${place} to find some ${food}. 
    Suddenly, a ${adjective} ${animal} appeared out of nowhere! 
    Without thinking, ${name} ${verbPast} as fast as they could but not before 
    dropping ${number} pieces of ${food} all over the ground.
  </p>
  <p>
    In the end, the ${animal} helped ${name} clean up and they became best friends.
  </p>
`;

// let story = `Write your story here using ${_____} and ${_____} etc.`;

/* 3) DISPLAY THE STORY ON THE PAGE */
// Put the finished story inside the element with id "madlib-output"
document.getElementById("madlib-output").innerHTML = story;

// document.getElementById("madlib-output").innerHTML = /* your story variable */ ;

/* 4) OPTIONAL POLISH
   - Add a title or intro line at the top of your story (still using the same innerHTML).
   - Use <br> tags inside your story string to control line breaks if you want multiple lines.
   - Keep your variable names, prompts, and story grammar consistent.
*/

/* 5) RUBRIC REMINDER (quick checklist)
   - Prompts: You ask for all required words with clear messages.
   - Variables: You use let/const with meaningful names.
   - Template Literals: You use backticks and ${} correctly.
   - Display: The story shows up clearly in #madlib-output.
   - Bootstrap: Don’t remove the .row/.col structure in index.html.
   - Comments: Explain each step in your code.
   - GitHub: Commit often with clear messages; publish on GitHub Pages.
*/

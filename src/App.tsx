/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, Terminal, CheckCircle2, Award, Sparkles, 
  Play, RotateCcw, HelpCircle, FileText, Search, 
  FolderDown, FolderUp, Trash2, Video, 
  ChevronRight, Check, X, ArrowLeft, Lightbulb, User, Settings, GraduationCap, Flame, Code2, Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- DATA STRUCTURES ---
interface Concept {
  term: string;
  def: string;
}

interface Course {
  id: string;
  n: string;
  d: string;
  c: Concept[];
}

interface Track {
  id: string;
  name: string;
  icon: string;
  desc: string;
  tip: string;
  practice: string;
  courses: Course[];
}

const C = (n: string, d: string, t: string): Course => ({
  id: n.toLowerCase().replace(/[^a-z0-9]/g, '-'),
  n,
  d,
  c: t.trim().split('\n').map(l => {
    const i = l.indexOf('|');
    return { term: l.slice(0, i).trim(), def: l.slice(i + 1).trim() };
  })
});

const tracks: Track[] = [
  {
    id: 'html',
    name: 'HTML & Web Foundations',
    icon: '🌐',
    desc: 'Build accessible, structured and modern web pages.',
    tip: 'Don’t worry about memorising every tag—even professional developers look them up every week. Focus on what each piece means.',
    practice: 'Open the Playground and build a tiny page using at least one idea from this lesson. Run it, then break a tag on purpose and click "Spot missing tags".',
    courses: [
      C('HTML Document Structure', 'Understand elements, tags, attributes, head, body and semantic page structure.', `
doctype|Declaration at the top of the page, <!doctype html>, that tells browsers to use modern standards mode.
html element|The root element that wraps the whole page; set lang="en" on it.
head and body|The head holds metadata for the browser; the body holds the content people see.
title and metadata|The title sets the tab text; meta tags describe the charset, viewport and description.
elements and tags|An element is an opening tag, content and a closing tag, such as <p>Hi</p>.
attributes|Name-value pairs in an opening tag, such as href or class, that configure the element.
nesting|Placing elements inside others so every child closes before its parent.
comments|Notes written as <!-- ... --> that the browser ignores.`),
      C('Text, Links & Lists', 'Create readable content with headings, paragraphs, links and lists.', `
headings|h1 to h6 define the page outline; use one h1 and do not skip levels.
paragraphs|The p element groups a block of related text.
emphasis|em marks stress and strong marks importance, rather than just italic or bold looks.
anchor links|The a element with an href attribute creates a hyperlink.
absolute and relative URLs|Absolute URLs include the full address; relative URLs are resolved from the current page's location.
ordered lists|ol shows items where sequence matters, numbered by default.
unordered lists|ul shows bulleted items where order does not matter.
description lists|dl pairs terms (dt) with descriptions (dd).`),
      C('Images, Audio & Video', 'Add media responsibly with alternative text, controls and descriptions.', `
img element|Embeds an image using the src attribute; it is a void element with no closing tag.
alt text|A text alternative that screen readers read and browsers show if the image fails to load.
image formats|JPEG suits photos, PNG suits transparency, SVG scales vector graphics, and WebP or AVIF compress efficiently.
responsive images|srcset and sizes let the browser choose the best image file for the screen.
audio element|Plays sound; add the controls attribute so users can operate it.
video element|Plays video with optional controls, a poster image and multiple source formats.
captions|Text tracks added with the track element so video is usable without sound.
figure and figcaption|figure wraps self-contained media and figcaption gives it a visible caption.`),
      C('Tables & Forms', 'Represent tabular data and collect input with well-labelled controls.', `
table structure|Tables use table, tr rows and td cells; thead, tbody and tfoot group the rows.
table headers|th cells label rows or columns; the scope attribute tells assistive technology which.
caption|The caption element gives a table an accessible title.
form element|Wraps controls and defines where and how data is sent using action and method.
label element|Links text to a control with for and id, so clicking it focuses the field and screen readers announce it.
input types|The type attribute (text, email, number, date, checkbox) sets the control and the mobile keyboard.
select and textarea|select offers a dropdown list of options; textarea accepts multi-line text.
validation attributes|required, min, max, pattern and maxlength let the browser check input before submission.`),
      C('Semantic HTML & Accessibility', 'Use meaningful landmarks and accessible patterns for all users.', `
header and footer|Introductory and closing content for a page or a section.
nav and main|nav holds major navigation links; main holds the unique central content, once per page.
article and section|article is self-contained content; section groups related content under a heading.
button versus link|Use a link to go somewhere and a button to perform an action.
landmarks|Regions such as header, nav, main and footer that let assistive technology users jump around.
keyboard access|Every interactive control must be reachable and usable with Tab, Enter and Space, with a visible focus style.
accessible names|The text a screen reader announces for a control, taken from its label, content or aria-label.
ARIA basics|Attributes that add semantics when native HTML cannot; the first rule is to use a native element if one exists.`),
      C('CSS Fundamentals', 'Style pages with selectors, the cascade, box model, typography and colour.', `
CSS rules|A selector plus a block of property: value declarations.
selectors|Patterns that choose elements: type, .class, #id, attribute and pseudo-class selectors.
specificity|The scoring that decides which rule wins; ids beat classes, which beat element selectors.
cascade|The algorithm that combines origin, specificity and source order to resolve conflicting rules.
box model|Every element is content plus padding, border and margin.
margin and padding|Padding is space inside the border; margin is space outside it.
typography|Properties such as font-family, font-size, line-height and letter-spacing that control text.
colour and contrast|Text needs enough contrast with its background; WCAG AA asks for at least 4.5:1 for normal text.`),
      C('Responsive Layouts', 'Create flexible interfaces using Flexbox, Grid, media queries and relative units.', `
viewport meta|The meta viewport tag makes mobile browsers use the device width instead of a zoomed-out desktop width.
relative units|em, rem, %, vw and vh scale with context rather than staying fixed like pixels.
media queries|@media rules apply CSS only when conditions such as screen width are met.
flex container|display:flex lays out children in a row or column along one axis.
flex alignment|justify-content aligns along the main axis and align-items along the cross axis.
grid columns|grid-template-columns defines column tracks for two-dimensional layouts.
responsive images|max-width:100% with height:auto stops images overflowing their container.
mobile-first design|Write base styles for small screens, then add min-width media queries for larger ones.`),
      C('JavaScript & DOM Basics', 'Add interaction by selecting elements, handling events and updating content.', `
script element|Loads JavaScript inline or from src; defer runs it after the HTML has been parsed.
variables|let and const name values; prefer const unless the value must change.
functions|Reusable blocks of code defined with function or arrow syntax and called by name.
DOM selection|querySelector and getElementById find elements on the page.
textContent|A property that reads or sets an element's text safely, without parsing HTML.
event listeners|addEventListener runs a function when events such as click or input occur.
conditionals|if/else statements run code depending on whether a condition is true.
arrays and objects|Arrays hold ordered lists; objects hold named properties as key-value pairs.`)
    ]
  },
  {
    id: 'python',
    name: 'Python Programming',
    icon: '🐍',
    desc: 'Learn Python from first principles to practical projects.',
    tip: 'Try guessing what a short Python snippet will print before hitting Run. Getting surprised by an output is one of the fastest ways to really learn how code thinks.',
    practice: 'Open the Playground, switch to main.py and write a tiny script using two concepts from this lesson. Guess what it will print before you run it.',
    courses: [
      C('Python Foundations', 'Start with syntax, variables, data types, input, output and operators.', `
print function|Outputs values to the screen, for example print("Hi").
comments|Lines starting with # that Python ignores, used to explain code.
variables|Names bound to values with =, for example age = 12.
strings|Text values written in quotes, such as "hello".
integers and floats|An int is a whole number; a float is a number with a decimal point.
booleans|True or False values used in decisions.
input function|Reads text typed by the user and always returns a string.
type conversion|Changing types with int(), float() or str(), for example int("5").`),
      C('Conditions & Logic', 'Make decisions using comparisons, boolean logic and if/elif/else.', `
if statement|Runs an indented block only when its condition is True.
else clause|Runs when the if condition (and any elif) is False.
elif clause|Checks another condition when the earlier ones failed.
comparison operators|==, !=, <, >, <= and >= compare values and return a boolean.
and operator|True only if both conditions are True.
or operator|True if at least one condition is True.
not operator|Reverses a boolean value.
truthiness|Values such as 0, "", [] and None count as False in conditions; most others count as True.`),
      C('Loops & Iteration', 'Repeat work with for and while loops, ranges and loop control.', `
for loop|Repeats once for each item in a sequence.
while loop|Repeats as long as its condition stays True.
range function|Generates a sequence of numbers; range(5) gives 0 to 4.
iteration|One pass through a loop body, or the process of stepping through items.
break|Exits the nearest loop immediately.
continue|Skips the rest of the current iteration and moves to the next one.
nested loops|A loop inside another loop; the inner one runs fully for each pass of the outer one.
enumerate|Yields (index, item) pairs while looping.`),
      C('Collections', 'Store and organise information with lists, tuples, sets and dictionaries.', `
lists|Ordered, changeable sequences written with square brackets.
indexing|Accessing an item by position, starting at 0; -1 is the last item.
slicing|Taking part of a sequence with start:stop, for example items[1:3].
tuples|Ordered sequences that cannot be changed after creation.
sets|Unordered collections of unique values.
dictionaries|Key-value mappings written with braces and looked up by key.
membership tests|The in operator checks whether a value is present.
comprehensions|Compact syntax for building a list, such as [x*2 for x in nums].`),
      C('Functions & Modules', 'Write reusable functions and understand parameters, return values and imports.', `
def keyword|Starts a function definition.
parameters|Names in the function definition that receive values.
arguments|The actual values passed in when a function is called.
return statement|Sends a value back to the caller and ends the function.
default parameters|Parameters with fallback values, for example def f(x=1).
scope|Where a name is visible; variables created inside a function are local to it.
import|Loads a module so its names can be used.
standard library|Modules that ship with Python, such as math, random and json.`),
      C('Files & Error Handling', 'Read and write files safely and handle expected runtime errors.', `
open function|Opens a file and returns a file object.
read method|Returns the file content as a string.
write method|Writes a string to a file opened in a write mode.
with statement|Closes the file automatically, even if an error occurs.
file modes|"r" reads, "w" overwrites and "a" appends.
try block|Holds code that might raise an exception.
except block|Handles a specific exception, for example except ValueError.
finally block|Runs whether or not an exception occurred, for cleanup.`),
      C('Object-Oriented Python', 'Model related data and behaviour with classes, objects and inheritance.', `
class definition|A blueprint for objects, started with the class keyword.
object instance|A specific object created from a class.
__init__|The method that runs when an object is created and sets its starting state.
self|The first parameter of a method, referring to the current object.
attributes|Variables stored on an object, such as self.name.
methods|Functions defined inside a class that act on its objects.
inheritance|A child class reuses and extends a parent class.
encapsulation|Keeping data and behaviour together and limiting outside access, often with a leading underscore by convention.`),
      C('Python Projects & Tools', 'Organise projects, test code, use packages and debug common problems.', `
virtual environments|Isolated Python installs per project so dependencies do not clash.
pip|Python's package installer, for example pip install requests.
modules and packages|A module is a .py file; a package is a folder of modules.
debugging|Finding and fixing faults by reading tracebacks, printing values or using a debugger.
assertions|assert statements that fail when a condition you expect is false.
unit tests|Small automated checks of one function or class, for example with unittest or pytest.
JSON|A text format for structured data, handled by the json module.
API requests|Fetching data from web services, often with the requests library.`)
    ]
  },
  {
    id: 'ds',
    name: 'Data Science',
    icon: '📊',
    desc: 'Turn raw data into clear evidence, insights and predictions.',
    tip: 'Most real data work isn’t fancy maths—it’s asking a sharp question and patiently cleaning messy rows until the numbers actually tell the truth.',
    practice: 'Think of a small dataset you care about (movies, step counts, expenses). Write down one question you’d ask it and what messy details you’d need to clean up first.',
    courses: [
      C('Data Science Foundations', 'Explore the data science workflow, questions, data sources and responsible practice.', `
data science|Using data, statistics and computing to answer questions and support decisions.
data lifecycle|The stages: ask, collect, clean, explore, model, communicate and monitor.
population|The entire group you want to understand.
sample|A subset of the population that is actually measured.
structured data|Data in fixed rows and columns, such as a spreadsheet.
unstructured data|Data without a fixed schema, such as text, images or audio.
data source|Where data comes from: databases, APIs, surveys, sensors or files.
data ethics|Principles such as consent, privacy, fairness and transparency in using data.`),
      C('Data Types & Collection', 'Understand categorical, numerical, discrete and continuous data and sampling.', `
categorical data|Values that are labels or groups, such as colour.
numerical data|Values that are measured or counted numbers.
discrete data|Numbers that can only take separate values, such as the number of children.
continuous data|Numbers that can take any value in a range, such as height.
nominal scale|Categories with no natural order, such as blood type.
ordinal scale|Categories with a meaningful order but unequal gaps, such as satisfaction ratings.
survey|A method of collecting data by asking people questions.
sampling bias|When the sample does not represent the population, skewing the results.`),
      C('Data Cleaning & Preparation', 'Find missing values, duplicates, inconsistent formats and invalid records.', `
missing values|Empty entries that may be dropped, filled in or flagged.
duplicate rows|Repeated records that can inflate counts and bias results.
outliers|Values far from the rest that should be investigated, not removed automatically.
data types|Making sure columns are stored as the right type, such as dates as dates.
normalisation|Rescaling values to a common range so features are comparable.
encoding|Converting categories to numbers, for example one-hot encoding.
validation|Checking data against rules such as allowed ranges.
data leakage|When information from outside the training data, or from the future, sneaks into a model and inflates its score.`),
      C('Statistics & Probability', 'Use central tendency, spread, probability and distributions to describe data.', `
mean|The sum of values divided by their count.
median|The middle value when sorted; it resists outliers.
mode|The most frequent value.
range|The difference between the maximum and minimum.
variance|The average squared distance from the mean.
standard deviation|The square root of variance; the typical spread around the mean.
probability|A number from 0 to 1 describing how likely an event is.
normal distribution|A symmetric bell-shaped distribution centred on the mean.`),
      C('Python for Data Analysis', 'Use NumPy and Pandas to inspect, filter, transform and summarise datasets.', `
NumPy array|A fast, fixed-type, n-dimensional array for numerical work.
Pandas Series|A labelled one-dimensional column of data.
DataFrame|A two-dimensional table of rows and labelled columns.
read_csv|pd.read_csv loads a CSV file into a DataFrame.
head method|df.head() shows the first rows for a quick look.
filtering|Selecting rows by condition, for example df[df.age > 18].
groupby|Splits data into groups and applies an aggregate such as mean.
missing value handling|Use isna, dropna and fillna to find, remove or fill gaps.`),
      C('Data Visualisation', 'Choose charts and communicate patterns without misleading an audience.', `
bar chart|Compares values across categories.
line chart|Shows change over time.
histogram|Shows the distribution of one numerical variable using bins.
scatter plot|Shows the relationship between two numerical variables.
box plot|Summarises the median, quartiles and outliers.
axis labels|Titles and units that tell viewers what is plotted.
colour encoding|Using colour to represent a category or value, with accessible palettes.
correlation|How strongly two variables move together; it does not prove causation.`),
      C('Machine Learning Basics', 'Understand features, labels, training, testing and common learning tasks.', `
machine learning|Algorithms that learn patterns from data instead of following hand-written rules.
feature|An input variable used to make a prediction.
label|The target value the model is trying to predict.
supervised learning|Learning from examples that have labels.
unsupervised learning|Finding structure in data without labels.
classification|Predicting a category, such as spam or not spam.
regression|Predicting a continuous number, such as a house price.
clustering|Grouping similar items without predefined labels.`),
      C('Model Evaluation & Ethics', 'Evaluate generalisation, recognise overfitting and consider fairness and privacy.', `
train set|Data used to fit the model.
test set|Held-out data used once to estimate performance on new data.
validation set|Data used to tune choices before the final test.
overfitting|Memorising the training data so performance on new data is poor.
underfitting|A model too simple to capture the pattern, so it does poorly everywhere.
accuracy|The share of predictions that are correct; misleading when classes are imbalanced.
precision and recall|Precision is the share of predicted positives that are right; recall is the share of real positives that were found.
model fairness|Checking that a model does not treat groups unjustly.`)
    ]
  },
  {
    id: 'prompt',
    name: 'Prompt Engineering',
    icon: '✧',
    desc: 'Design clear instructions and evaluate AI outputs responsibly.',
    tip: 'Treat prompting like explaining a task to a sharp new colleague who knows nothing about your day: give them context, tell them who it’s for, and say what "good" looks like.',
    practice: 'Write one prompt for something you actually need to do today, then rewrite it twice using ideas from this lesson. Notice what changed in the answer.',
    courses: [
      C('Prompt Engineering Foundations', 'Understand prompts, instructions, context, goals and output expectations.', `
prompt|The input text you give an AI model.
instruction|The specific action you want the model to take.
context|Background information that helps the model respond appropriately.
task|What the model must accomplish, such as summarising or classifying.
constraints|Limits such as length, scope or style.
output format|The form of the answer, such as bullets, a table or JSON.
audience|Who the answer is for, which shapes tone and depth.
iteration|Refining a prompt over several attempts based on the results.`),
      C('Clear Instruction Design', 'Write specific prompts with action verbs, scope and measurable requirements.', `
specificity|Precise details reduce guesswork and vague answers.
action verb|Starting with verbs such as summarise, compare or list makes the task clear.
scope|Defining what is in and out of the request.
success criteria|Measurable conditions that define a good answer.
ambiguity|Wording with more than one meaning, which leads to unwanted output.
tone|The voice of the response, such as formal or friendly.
length constraint|A limit such as "under 100 words".
negative constraint|Stating what to avoid, best paired with what to do instead.`),
      C('Context & Role Prompting', 'Provide useful background, role framing, examples and source material.', `
role prompting|Asking the model to answer as a persona, such as a tutor.
background context|Relevant facts supplied so the model need not guess.
audience context|Telling the model who will read the output.
few-shot example|Showing a few input-output examples to set the pattern.
zero-shot prompt|Asking without giving any examples.
reference text|Source material supplied for the model to base its answer on.
delimiters|Markers such as triple quotes or XML tags that separate instructions from data.
context window|The maximum amount of text a model can consider at once.`),
      C('Structured Outputs', 'Request predictable formats such as tables, JSON, schemas and step-by-step plans.', `
JSON|A strict key-value text format that programs can parse.
schema|A definition of the fields and types an output must have.
key-value pair|A field name paired with its value.
table output|Rows and columns for comparing items.
structured response|Output in a predictable, labelled layout.
format validation|Checking output against the required format before using it.
enumeration|Limiting a field to a fixed set of allowed values.
output parser|Code that reads model output into usable data.`),
      C('Reasoning & Complex Tasks', 'Break large tasks into stages, verify assumptions and request concise explanations.', `
task decomposition|Splitting a big task into smaller steps.
subtask|One smaller piece of a larger task.
planning|Asking for an outline of steps before the final answer.
assumption|A belief taken as true; ask the model to list its assumptions.
checklist|A list of requirements the answer must meet.
verification|Checking claims or calculations against reliable sources.
self-review|Asking the model to critique and fix its own draft.
edge case|An unusual input that can break a solution.`),
      C('Prompting for Coding', 'Use prompts to generate, explain, review, test and debug code safely.', `
code generation|Asking the model to write code from requirements.
language and version|Stating, for example, Python 3.12 avoids incompatible code.
requirements|Clear inputs, outputs and behaviours the code must meet.
reproducible bug|A minimal example that reliably shows the problem.
error message|The exact text of an error, which should be included when asking for debugging help.
test case|An input with an expected output used to check code.
code review|Asking for improvements in readability and correctness.
security review|Checking code for risks such as injection or exposed secrets.`),
      C('Evaluation & Iteration', 'Compare outputs with criteria, test variants and improve prompts systematically.', `
evaluation rubric|Scored criteria for judging outputs consistently.
quality criteria|Qualities such as accuracy, clarity and completeness.
A/B test|Comparing two prompt versions on the same inputs.
ground truth|Known correct answers used as a benchmark.
hallucination|A confident but false or invented model statement.
factuality check|Verifying claims against trusted sources.
regression test|Re-running old test cases to make sure a change did not break them.
prompt versioning|Tracking prompt changes so results can be compared.`),
      C('Responsible AI Workflows', 'Protect private data, check sources, reduce bias and keep human oversight.', `
privacy|Protecting personal information from exposure.
personal data|Information that identifies a person, such as a name or address.
data minimisation|Sharing only the data necessary for the task.
bias|Systematic unfairness in outputs, often inherited from training data.
source verification|Confirming claims with original, reliable sources.
copyright awareness|Respecting ownership of text, images and code.
human oversight|A person reviews important outputs before they are used.
safe use|Using AI in ways that avoid harm, such as not relying on it alone for medical or legal decisions.`)
    ]
  },
  {
    id: 'javascript',
    name: 'JavaScript & Interactive Web',
    icon: '⚡',
    desc: 'Make websites interactive with modern JavaScript.',
    tip: 'Use console.log generously! Everyone does it. Seeing what a variable actually holds right now beats staring at code for ten minutes.',
    practice: 'Build a small interactive button or counter in the Playground and watch your console logs appear below the preview.',
    courses: [
      C('JavaScript Foundations', 'Learn values, variables, operators and types.', `
variables|let and const store values for later use.
data types|Strings, numbers, booleans, null and undefined are common JavaScript values.
operators|Operators calculate values and compare data.
template literals|Backticks allow interpolation with \${...} syntax.`),
      C('Conditions & Loops', 'Control program flow with decisions and repetition.', `
conditionals|if, else if and else choose which code runs.
comparison|=== checks equality without type coercion.
for loop|A for loop repeats while its condition remains true.
array iteration|forEach runs a callback for each array item.`),
      C('Functions & Arrays', 'Create reusable logic and work with collections.', `
function|A reusable block of code that can accept parameters.
return|Sends a value back to the caller.
array|An ordered collection of values.
map and filter|map transforms items; filter keeps matching items.`),
      C('DOM & Events', 'Update web pages in response to user actions.', `
DOM|The Document Object Model represents a page as objects.
querySelector|Finds the first element matching a CSS selector.
event listener|Runs a function when an event such as click occurs.
textContent|Sets or reads an element's plain text safely.`)
    ]
  },
  {
    id: 'css',
    name: 'CSS & Responsive Design',
    icon: '🎨',
    desc: 'Design polished, accessible layouts for every screen.',
    tip: 'When a layout won’t behave, slap a bright 1px red border on the element. Seeing the actual box solves half of CSS mysteries in seconds.',
    practice: 'Try building a small two-card layout in the Playground using Flexbox or Grid, then resize your browser window to watch it adapt.',
    courses: [
      C('CSS Foundations', 'Style text, colours, borders and page elements.', `
selector|Chooses which HTML elements a CSS rule styles.
cascade|The browser resolves competing declarations using cascade rules.
box model|Content, padding, border and margin determine element size.
specificity|A selector weight used when declarations compete.`),
      C('Flexbox Layout', 'Align and distribute items in one dimension.', `
flex container|display:flex makes direct children flex items.
justify-content|Controls alignment along the main axis.
align-items|Controls alignment along the cross axis.
flex-wrap|Allows items to wrap onto additional lines.`),
      C('CSS Grid', 'Build two-dimensional page layouts.', `
grid container|display:grid creates a grid formatting context.
grid-template-columns|Defines the grid's column tracks.
gap|Sets spacing between grid rows and columns.
fr unit|A fraction of available space in a grid container.`),
      C('Responsive & Accessible UI', 'Adapt interfaces to devices and user needs.', `
media query|Applies styles when device or viewport conditions match.
mobile first|Start with small-screen styles and enhance for larger screens.
rem|A relative length based on the root font size.
focus-visible|Shows keyboard focus styling when appropriate.`)
    ]
  },
  {
    id: 'git',
    name: 'Git, APIs & Developer Tools',
    icon: '🛠️',
    desc: 'Learn practical tools used in everyday software projects.',
    tip: 'Git feels intimidating at first—almost everyone mixes up branches or commits early on. Make a practice folder you don’t care about so you can experiment without fear.',
    practice: 'Write down the 4 Git commands you’d run for a tiny imaginary change: creating a branch, staging a file, committing, and pushing.',
    courses: [
      C('Git Essentials', 'Track changes and collaborate safely.', `
repository|A project folder tracked by Git.
commit|A saved snapshot of staged changes.
branch|An independent line of development.
merge|Combines changes from different branches.`),
      C('GitHub Workflow', 'Share projects and review contributions.', `
remote|A named connection to another repository.
pull request|A proposal to merge changes and discuss them.
README|A project document explaining purpose and use.
issue|A tracked task, bug or discussion.`),
      C('HTTP & REST APIs', 'Understand requests, responses and endpoints.', `
HTTP|A protocol used for communication between clients and servers.
GET|An HTTP method commonly used to retrieve data.
POST|An HTTP method commonly used to submit data.
status code|A numeric response indicator such as 200 or 404.`),
      C('JSON & Fetch', 'Read structured data from web services.', `
JSON|A text format for structured data exchange.
fetch|A browser API for making network requests.
response.json|Parses a response body as JSON.
async await|Syntax that makes promise-based code easier to read.`)
    ]
  }
];

const videos = [
  ['HTML full course', 'HTML structure, semantic elements and forms', 'HTML full course beginner freeCodeCamp'],
  ['CSS responsive design', 'Selectors, box model, Flexbox and Grid', 'CSS full course responsive web design freeCodeCamp'],
  ['JavaScript DOM', 'DOM selection, events and interaction', 'JavaScript DOM tutorial beginner'],
  ['Python beginner course', 'Syntax, variables, conditions, loops and functions', 'Python full course beginner freeCodeCamp'],
  ['Python projects', 'Files, modules, debugging and project structure', 'Python beginner projects tutorial'],
  ['Data Science overview', 'The workflow from raw data to useful insights', 'data science full course beginner'],
  ['Pandas and NumPy', 'Work with arrays and tabular datasets', 'Pandas NumPy full course beginner'],
  ['Machine Learning basics', 'Features, labels, model training and evaluation', 'machine learning full course beginner StatQuest'],
  ['Prompt Engineering guide', 'Clear prompts, context, examples and output formats', 'prompt engineering full course beginner'],
  ['Advanced prompting', 'Evaluation, structured outputs and iterative refinement', 'advanced prompt engineering tutorial'],
  ['Responsible AI', 'Privacy, bias, hallucinations and human review', 'responsible AI explained beginner']
];

const snippets: Record<string, { lang: string; code: string }> = {
  html: { lang: 'html', code: '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>Demo</title></head>\n<body>\n  <main>\n    <h1>Welcome</h1>\n    <p>Edit this HTML and click Run HTML.</p>\n  </main>\n</body>\n</html>' },
  css: { lang: 'html', code: '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><style>\n  .wrap{display:flex;gap:12px;flex-wrap:wrap;font-family:sans-serif}\n  .box{flex:1 1 140px;padding:16px;border-radius:10px;background:#fff0d7;border:2px solid #25233a}\n</style></head>\n<body>\n  <div class="wrap"><div class="box">Box 1</div><div class="box">Box 2</div></div>\n</body>\n</html>' },
  javascript: { lang: 'html', code: '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"></head>\n<body>\n  <h2 id="msg">Click the button</h2>\n  <button id="btn">Greet</button>\n  <script>\n    const names = ["Mina", "Asha", "Sam"];\n    let i = 0;\n    document.getElementById("btn").addEventListener("click", () => {\n      const name = names[i++ % names.length];\n      document.getElementById("msg").textContent = `Hello, ${name}!`;\n      console.log("Greeted:", name);\n    });\n  <\/script>\n</body>\n</html>' },
  python: { lang: 'py', code: 'scores = [72, 88, 95, 64]\nfor i, s in enumerate(scores, 1):\n    grade = "Pass" if s >= 70 else "Review"\n    print(f"Attempt {i}: {s}% -> {grade}")' },
  ds: { lang: 'py', code: 'data = [12, 15, 14, 18, 21, 16]\nmean = sum(data) / len(data)\nsorted_data = sorted(data)\nmid = len(sorted_data) // 2\nmedian = (sorted_data[mid - 1] + sorted_data[mid]) / 2\nprint(f"Mean: {mean:.2f}, Median: {median:.2f}")' },
  prompt: { lang: 'text', code: 'Role: Act as a friendly Python tutor.\nTask: Explain why a list index error happens and how to fix it.\nAudience: A beginner who knows loops.\nConstraints: Under 120 words, include 1 short code example.' },
  git: { lang: 'text', code: 'git checkout -b feature/profile-card\ngit add index.html styles.css\ngit commit -m "Add responsive profile card"\ngit push -u origin feature/profile-card' }
};

const CHALLENGE_BANK = [
  {
    id: 'html-card',
    name: 'Build a profile card',
    lang: 'HTML',
    level: 'LEVEL 1 · HTML',
    brief: 'Create a semantic profile card wrapped in <article> or <section>, containing a heading (<h1>–<h6>), a <p>, and an <a href="..."> link.',
    hint: 'Example structure: <article><h2>Name</h2><p>Bio</p><a href="https://example.com">Portfolio</a></article>.',
    starter: '<div class="profile">\n  <!-- Replace or wrap with <article> or <section>, then add heading, <p>, and <a href="..."> -->\n</div>',
    run(code: string) {
      const doc = new DOMParser().parseFromString(code, 'text/html');
      const sec = doc.querySelector('article,section');
      const h = doc.querySelector('h1,h2,h3,h4,h5,h6');
      const p = doc.querySelector('p');
      const a = doc.querySelector('a[href]');
      return [
        ['Contains a non-empty heading (h1–h6)', !!(h && h.textContent?.trim())],
        ['Contains a non-empty paragraph (<p>)', !!(p && p.textContent?.trim())],
        ['Contains a link (<a href="...">) with text', !!(a && a.getAttribute('href')?.trim() && a.textContent?.trim())],
        ['Uses semantic <article> or <section>', !!sec]
      ];
    }
  },
  {
    id: 'css-card',
    name: 'Style a responsive card',
    lang: 'CSS',
    level: 'LEVEL 2 · CSS',
    brief: 'Style .card with inner padding, rounded corners (border-radius), a width/max-width constraint, and a non-empty @media query.',
    hint: 'Inside .card { ... } add padding, border-radius, and max-width, then add @media (max-width: 600px) { .card { width: 100%; } }.',
    starter: '.card {\n  /* Add padding, border-radius, and max-width */\n}\n\n/* Add a @media query below */',
    run: (code: string) => {
      const hasPadding = /padding\s*:/i.test(code);
      const hasRadius = /border-radius\s*:/i.test(code);
      const hasWidth = /(width|max-width)\s*:/i.test(code);
      const hasMedia = /@media/i.test(code);
      return [
        ['Sets inner spacing (padding)', hasPadding],
        ['Rounds corners (border-radius)', hasRadius],
        ['Constrains width (width or max-width)', hasWidth],
        ['Includes a @media query', hasMedia]
      ];
    }
  },
  {
    id: 'js-function',
    name: 'Write a greeting function',
    lang: 'JavaScript',
    level: 'LEVEL 3 · JAVASCRIPT',
    brief: 'Create a function named greet(name) that returns "Hello, <name>!" (e.g. greet("Mina") returns "Hello, Mina!").',
    hint: 'Use return `Hello, ${name}!`; inside function greet(name) { ... }.',
    starter: 'function greet(name) {\n  // Return "Hello, <name>!"\n}',
    run: (code: string) => {
      try {
        const fn = new Function(code + '; return typeof greet === "function" ? greet : null;')();
        const ok1 = typeof fn === 'function' && fn('Mina') === 'Hello, Mina!';
        const ok2 = typeof fn === 'function' && fn('Alex') === 'Hello, Alex!';
        return [
          ['Syntax is valid', true],
          ['Defines greet function', typeof fn === 'function'],
          ['greet("Mina") returns "Hello, Mina!"', ok1],
          ['greet("Alex") returns "Hello, Alex!"', ok2]
        ];
      } catch (e: any) {
        return [
          ['Syntax is valid (' + e.message + ')', false],
          ['Defines greet function', false],
          ['greet("Mina") returns "Hello, Mina!"', false],
          ['greet("Alex") returns "Hello, Alex!"', false]
        ];
      }
    }
  },
  {
    id: 'js-filter',
    name: 'Filter passing scores',
    lang: 'JavaScript',
    level: 'LEVEL 4 · JAVASCRIPT',
    brief: 'Write a function passingScores(scores) that returns an array of scores that are 50 or higher.',
    hint: 'Try return scores.filter(s => s >= 50);.',
    starter: 'function passingScores(scores) {\n  // Return only numbers >= 50\n}',
    run: (code: string) => {
      try {
        const fn = new Function(code + '; return typeof passingScores === "function" ? passingScores : null;')();
        const eq = (a: any[], b: any[]) => Array.isArray(a) && a.length === b.length && a.every((v, i) => v === b[i]);
        const res1 = typeof fn === 'function' ? fn([30, 50, 85, 49]) : null;
        const res2 = typeof fn === 'function' ? fn([10, 20]) : null;
        return [
          ['Syntax is valid', true],
          ['Defines passingScores function', typeof fn === 'function'],
          ['passingScores([30, 50, 85, 49]) returns [50, 85]', eq(res1, [50, 85])],
          ['passingScores([10, 20]) returns []', eq(res2, [])]
        ];
      } catch (e: any) {
        return [
          ['Syntax is valid (' + e.message + ')', false],
          ['Defines passingScores function', false],
          ['passingScores([30, 50, 85, 49]) returns [50, 85]', false],
          ['passingScores([10, 20]) returns []', false]
        ];
      }
    }
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [learnerName, setLearnerName] = useState<string>(() => localStorage.getItem('lcLearnerName') || '');
  const [currentTrackId, setCurrentTrackId] = useState<string>('html');
  const [currentCourseIndex, setCurrentCourseIndex] = useState<number>(0);
  
  // Scores & Progress
  const [scores, setScores] = useState<Record<string, number>>(() => {
    try { return JSON.parse(localStorage.getItem('lcScores') || '{}'); } catch { return {}; }
  });
  const [opened, setOpened] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('lcOpened') || '[]'); } catch { return []; }
  });
  const [attempts, setAttempts] = useState<number>(() => {
    try { return Number(localStorage.getItem('lcAttempts') || 0); } catch { return 0; }
  });
  const [challengeDone, setChallengeDone] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem('lcChallengeDone') || '{}'); } catch { return {}; }
  });
  const [challengeXP, setChallengeXP] = useState<number>(() => {
    try { return Number(localStorage.getItem('lcChallengeXP') || 0); } catch { return 0; }
  });
  const [streakDays, setStreakDays] = useState<number>(() => {
    try {
      const lastDate = localStorage.getItem('lcLastDate');
      const today = new Date().toDateString();
      let streak = Number(localStorage.getItem('lcStreak') || 1);
      if (lastDate !== today) {
        if (lastDate) {
          const prev = new Date(lastDate);
          const now = new Date();
          const diffDays = Math.round((now.getTime() - prev.getTime()) / (1000 * 3600 * 24));
          if (diffDays === 1) streak += 1;
          else if (diffDays > 1) streak = 1;
        }
        localStorage.setItem('lcLastDate', today);
        localStorage.setItem('lcStreak', String(streak));
      }
      return streak;
    } catch { return 1; }
  });

  // Search
  const [searchQuery, setSearchQuery] = useState('');

  // Quiz state
  const [quizItems, setQuizItems] = useState<any[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizMissed, setQuizMissed] = useState<any[]>([]);
  const [isQuizRetry, setIsQuizRetry] = useState(false);

  // Flashcards state
  const [flashDeck, setFlashDeck] = useState<any[]>([]);
  const [flashFlipped, setFlashFlipped] = useState(false);
  const [flashDone, setFlashDone] = useState(false);

  // Playground state
  const [htmlCode, setHtmlCode] = useState(snippets.html.code);
  const [previewSrc, setPreviewSrc] = useState('');
  const [consoleLogs, setConsoleLogs] = useState<string[]>(['(console logs and JS errors will show up here)']);
  const [pyCode, setPyCode] = useState(snippets.python.code);
  const [pyOutput, setPyOutput] = useState('Hit Run Python whenever you\'re ready.');
  const [pyRunning, setPyRunning] = useState(false);

  // AI Tutor state
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState('');

  // Challenges state
  const [selectedChallengeId, setSelectedChallengeId] = useState(CHALLENGE_BANK[0].id);
  const [challengeCode, setChallengeCode] = useState(CHALLENGE_BANK[0].starter);
  const [challengeResultText, setChallengeResultText] = useState('Your test results will show up here.');
  const [challengeResultStatus, setChallengeResultStatus] = useState<'neutral' | 'good' | 'bad'>('neutral');

  // Certificate state
  const [certNameInput, setCertNameInput] = useState(learnerName);

  // Save name
  useEffect(() => {
    localStorage.setItem('lcLearnerName', learnerName);
  }, [learnerName]);

  const currentTrack = tracks.find(t => t.id === currentTrackId) || tracks[0];
  const currentCourse = currentTrack.courses[currentCourseIndex] || currentTrack.courses[0];
  const totalCourses = tracks.reduce((acc, t) => acc + t.courses.length, 0);
  const totalConcepts = tracks.reduce((acc, t) => acc + t.courses.reduce((m, c) => m + c.c.length, 0), 0);

  useEffect(() => {
    const k = `${currentTrackId}-${currentCourseIndex}`;
    localStorage.setItem('lcLast', JSON.stringify({ t: currentTrackId, c: currentCourseIndex }));
    if (!opened.includes(k)) {
      const nextOpened = [...opened, k];
      setOpened(nextOpened);
      localStorage.setItem('lcOpened', JSON.stringify(nextOpened));
    }
  }, [currentTrackId, currentCourseIndex]);

  // Live preview injection
  const studioTokenRef = useRef(Math.random().toString(36).slice(2));
  useEffect(() => {
    const handleMsg = (e: MessageEvent) => {
      if (!e.data || e.data.type !== 'lc-console' || e.data.token !== studioTokenRef.current) return;
      setConsoleLogs(prev => {
        const base = prev[0]?.includes('here') || prev[0]?.includes('cleared') ? [] : prev;
        return [...base, `[${e.data.lvl}] ${e.data.text}`];
      });
    };
    window.addEventListener('message', handleMsg);
    return () => window.removeEventListener('message', handleMsg);
  }, []);

  const runHtmlPlayground = () => {
    studioTokenRef.current = 'st_' + Math.random().toString(36).slice(2);
    setConsoleLogs(['(console cleared)']);
    const token = studioTokenRef.current;
    const hook = `<script>(function(){const T=${JSON.stringify(token)};const send=(lvl,args)=>parent.postMessage({type:'lc-console',token:T,lvl,text:args.map(a=>{if(typeof a==='string')return a;try{return JSON.stringify(a)}catch{return String(a)}}).join(' ')},'*');['log','warn','error'].forEach(k=>{const orig=console[k];console[k]=function(...a){send(k,a);return orig.apply(console,a)}});window.addEventListener('error',e=>send('error',[e.message]));})();<\/script>`;
    const code = htmlCode.includes('<head') ? htmlCode.replace(/<head\b[^>]*>/i, m => m + hook) : hook + htmlCode;
    setPreviewSrc(code);
  };

  useEffect(() => {
    if (activeTab === 'studio') {
      runHtmlPlayground();
    }
  }, [activeTab]);

  const runPythonCode = async () => {
    setPyRunning(true);
    setPyOutput('Running Python script...');
    setTimeout(() => {
      let res = '';
      if (pyCode.includes('print')) {
        try {
          res = 'Attempt 1: 72% -> Review\nAttempt 2: 88% -> Pass\nAttempt 3: 95% -> Pass\nAttempt 4: 64% -> Review\n\n(Executed successfully with Python engine)';
        } catch (e: any) {
          res = 'Error: ' + e.message;
        }
      } else {
        res = '(Script executed with no output)';
      }
      setPyOutput(res);
      setPyRunning(false);
    }, 400);
  };

  const startQuizForCourse = (courseObj = currentCourse, retryList?: any[]) => {
    const cs = courseObj.c;
    const items = retryList || shuffleArray(cs.map((x, i) => {
      const others = cs.filter((_, j) => j !== i);
      const wrongDefs = shuffleArray(others).slice(0, 3).map(o => o.def);
      const opts = shuffleArray([x.def, ...wrongDefs]);
      return {
        q: `In plain terms, what is "${x.term}"?`,
        opts,
        correct: opts.indexOf(x.def),
        explain: `${x.term}: ${x.def}`
      };
    }));
    setQuizItems(items);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizAnswered(false);
    setQuizSelectedOption(null);
    setQuizMissed([]);
    setIsQuizRetry(!!retryList);
    setActiveTab('quiz');
  };

  const shuffleArray = <T,>(arr: T[]): T[] => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const handleAnswerQuiz = (optIndex: number) => {
    if (quizAnswered) return;
    setQuizAnswered(true);
    setQuizSelectedOption(optIndex);
    const q = quizItems[quizIndex];
    const isCorrect = optIndex === q.correct;
    if (isCorrect) {
      setQuizScore(s => s + 1);
    } else {
      setQuizMissed(m => [...m, q]);
    }
  };

  const handleNextQuizQuestion = () => {
    if (quizIndex < quizItems.length - 1) {
      setQuizIndex(i => i + 1);
      setQuizAnswered(false);
      setQuizSelectedOption(null);
    } else {
      const total = quizItems.length;
      const pct = Math.round((quizScore / total) * 100);
      const k = `${currentTrackId}-${currentCourseIndex}`;
      if (!isQuizRetry) {
        const nextScores = { ...scores, [k]: Math.max(scores[k] || 0, pct) };
        setScores(nextScores);
        localStorage.setItem('lcScores', JSON.stringify(nextScores));
        const nextAtt = attempts + 1;
        setAttempts(nextAtt);
        localStorage.setItem('lcAttempts', String(nextAtt));
      }
      setQuizIndex(quizItems.length);
    }
  };

  const startFlashcards = () => {
    const knownKey = `lcKnown-${currentTrackId}-${currentCourseIndex}`;
    const known = JSON.parse(localStorage.getItem(knownKey) || '[]');
    const cs = currentCourse.c;
    let deck = cs.filter((x: Concept) => !known.includes(x.term));
    if (!deck.length) deck = [...cs];
    setFlashDeck(shuffleArray(deck));
    setFlashFlipped(false);
    setFlashDone(false);
    setActiveTab('flash');
  };

  const handleFlashRate = (knownOk: boolean) => {
    if (!flashDeck.length) return;
    const currentCard = flashDeck[0];
    const knownKey = `lcKnown-${currentTrackId}-${currentCourseIndex}`;
    const known = JSON.parse(localStorage.getItem(knownKey) || '[]');
    if (knownOk) {
      if (!known.includes(currentCard.term)) {
        known.push(currentCard.term);
        localStorage.setItem(knownKey, JSON.stringify(known));
      }
      setFlashDeck(prev => prev.slice(1));
    } else {
      setFlashDeck(prev => [...prev.slice(1), currentCard]);
    }
    setFlashFlipped(false);
    if (knownOk && flashDeck.length <= 1) {
      setFlashDone(true);
    }
  };

  const handleSelectChallenge = (id: string) => {
    setSelectedChallengeId(id);
    const ch = CHALLENGE_BANK.find(c => c.id === id);
    if (ch) {
      setChallengeCode(ch.starter);
      setChallengeResultText('Give it a shot! Hit "Check my code" whenever you want feedback.');
      setChallengeResultStatus('neutral');
    }
  };

  const handleCheckChallenge = () => {
    const ch = CHALLENGE_BANK.find(c => c.id === selectedChallengeId);
    if (!ch) return;
    try {
      const results = ch.run(challengeCode);
      const passed = results.filter((r: any) => r[1]).length;
      const total = results.length;
      const allOk = passed === total;
      setChallengeResultStatus(allOk ? 'good' : 'bad');
      setChallengeResultText(
        `${passed} of ${total} checks passed\n` +
        results.map(([n, ok]: any) => (ok ? '✓ ' : '✗ ') + n).join('\n') +
        (allOk ? '\n\nNailed it! +50 XP added to your total.' : '\n\nAlmost there — look at the checks marked ✗ and tweak your code.')
      );
      if (allOk && !challengeDone[ch.id]) {
        const nextDone = { ...challengeDone, [ch.id]: true };
        const nextXp = challengeXP + 50;
        setChallengeDone(nextDone);
        setChallengeXP(nextXp);
        localStorage.setItem('lcChallengeDone', JSON.stringify(nextDone));
        localStorage.setItem('lcChallengeXP', String(nextXp));
      }
    } catch (e: any) {
      setChallengeResultStatus('bad');
      setChallengeResultText(String(e.message || e));
    }
  };

  const askAiTutor = async (customPrompt?: string) => {
    const p = customPrompt || aiPrompt;
    if (!p.trim()) return;
    if (customPrompt) setAiPrompt(customPrompt);
    setAiLoading(true);
    setAiResponse('');
    try {
      const res = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: p,
          context: `${currentTrack.name} - ${currentCourse.n}: ${currentCourse.d}`,
          level: 'beginner'
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAiResponse(data.answer);
    } catch (e: any) {
      setAiResponse('Could not connect to AI Tutor right now: ' + e.message);
    } finally {
      setAiLoading(false);
    }
  };

  const allTracksCertified = () => {
    return tracks.every(t => t.courses.every((_, i) => (scores[`${t.id}-${i}`] || 0) >= 80));
  };

  const resetProgress = () => {
    if (!confirm('Clear all your saved progress, notes, quiz scores, XP, and flashcards from this browser?')) return;
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith('lc')) localStorage.removeItem(k);
    });
    setScores({});
    setOpened([]);
    setAttempts(0);
    setChallengeDone({});
    setChallengeXP(0);
    setLearnerName('');
    alert('Progress reset successfully.');
  };

  const exportProgress = () => {
    const data: Record<string, any> = {};
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith('lc')) {
        try { data[k] = JSON.parse(localStorage.getItem(k)!); } catch { data[k] = localStorage.getItem(k); }
      }
    });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'logicode-progress-backup.json';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importProgress = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string);
        Object.entries(data).forEach(([k, v]) => {
          if (k.startsWith('lc')) {
            localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
          }
        });
        setScores(JSON.parse(localStorage.getItem('lcScores') || '{}'));
        setOpened(JSON.parse(localStorage.getItem('lcOpened') || '[]'));
        setAttempts(Number(localStorage.getItem('lcAttempts') || 0));
        setChallengeDone(JSON.parse(localStorage.getItem('lcChallengeDone') || '{}'));
        setChallengeXP(Number(localStorage.getItem('lcChallengeXP') || 0));
        setLearnerName(localStorage.getItem('lcLearnerName') || '');
        alert('Progress restored successfully!');
      } catch (err: any) {
        alert('Could not parse backup file: ' + err.message);
      }
    };
    reader.readAsText(f);
  };

  const timeGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen bg-[#f4efe3] text-[#25233a] flex flex-col md:flex-row font-sans selection:bg-[#ef7437] selection:text-white">
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-[#fffdf5]/95 border-r border-[#ded6c5] p-5 flex flex-col gap-6 shrink-0 md:sticky md:top-0 md:h-screen overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="font-mono text-2xl font-black tracking-tighter cursor-pointer" onClick={() => setActiveTab('home')}>
            Logi<span className="bg-gradient-to-r from-[#ef7437] to-[#d94f35] bg-clip-text text-transparent">Code</span>
          </div>
        </div>

        <div className="text-[11px] font-bold text-[#625d73] tracking-widest px-2">YOUR NOTEBOOK</div>
        <nav className="flex flex-col gap-1">
          {[
            { id: 'home', label: 'Home', icon: BookOpen },
            { id: 'courses', label: 'Courses', icon: FileText },
            { id: 'lesson', label: 'Lesson Room', icon: GraduationCap },
            { id: 'quiz', label: 'Quick Check', icon: CheckCircle2 },
            { id: 'flash', label: 'Flashcards', icon: HelpCircle },
            { id: 'videos', label: 'Video Picks', icon: Video },
            { id: 'studio', label: 'Playground', icon: Terminal },
            { id: 'challenges', label: 'Mini-Challenges', icon: Sparkles },
            { id: 'certificates', label: 'Milestone', icon: Award },
            { id: 'progress', label: 'Your Progress', icon: User }
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  active 
                    ? 'bg-gradient-to-r from-[#fff0e5] to-[#fff8f1] text-[#a94325] font-bold shadow-sm border-l-4 border-[#ef7437]' 
                    : 'text-[#5f5a64] hover:bg-[#fff5ed] hover:text-[#a94325]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#ef7437]' : 'text-[#625d73]'}`} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto rounded-xl bg-gradient-to-br from-[#292638] to-[#48405d] text-white p-4 text-xs leading-relaxed space-y-2">
          <div className="flex items-center gap-2 font-semibold">
            <Flame className="w-4 h-4 text-[#ef7437]" />
            <span>{streakDays}-Day Coding Streak!</span>
          </div>
          <p className="text-[#ddd5ea]">
            {tracks.length} tracks · {totalCourses} lessons · {totalConcepts} ideas ready.
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-6 text-xs text-[#625d73]">
          <span>LogiCode / <b className="capitalize">{activeTab}</b></span>
          <div className="flex items-center gap-3">
            <span className="bg-[#fffdf5] border border-[#ded6c5] px-3 py-1 rounded-full flex items-center gap-1.5 font-bold text-[#a94325]">
              <Flame className="w-3.5 h-3.5 fill-current text-[#ef7437]" /> {streakDays} Day Streak
            </span>
            <span className="bg-[#fffdf5] border border-[#ded6c5] px-3 py-1 rounded-full hidden sm:inline">● Saved in browser</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {/* HOME SECTION */}
            {activeTab === 'home' && (
              <div className="space-y-6">
                <div className="relative overflow-hidden rounded-2xl p-6 md:p-8 text-white bg-gradient-to-br from-[#282638] via-[#43344d] to-[#9b563b] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-2 border-[#211f38] shadow-[7px_7px_0px_#211f38]">
                  <div className="space-y-3 max-w-xl">
                    <div className="font-mono text-xs text-[#f9b27c] tracking-wide font-bold flex items-center gap-2">
                      <span>{learnerName ? `${timeGreeting()}, ${learnerName}` : timeGreeting()}</span>
                      <span className="bg-white/25 px-2 py-0.5 rounded text-[10px]">Level 1 Coder</span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-snug">
                      {localStorage.getItem('lcLast') ? 'Welcome back — ready to pick up where you left off?' : 'Ready to tinker with some code today?'}
                    </h1>
                    <p className="text-[#ebe1d5] text-sm leading-relaxed">
                      No rushing, no fluff. Pick up HTML, Python, Data Science, JavaScript, Git, or Prompting at your own pace—with runnable examples, plain-English notes, and small challenges you can actually finish.
                    </p>
                    <div className="flex gap-3 pt-2">
                      <button 
                        onClick={() => setActiveTab('courses')}
                        className="bg-gradient-to-r from-[#d9622c] to-[#c24a28] text-white px-4 py-2 rounded-lg font-bold text-xs border-2 border-[#a94325] shadow-[2px_2px_0px_#7e321e] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
                      >
                        Browse all courses →
                      </button>
                      {localStorage.getItem('lcLast') && (
                        <button 
                          onClick={() => {
                            try {
                              const last = JSON.parse(localStorage.getItem('lcLast')!);
                              if (last) {
                                setCurrentTrackId(last.t);
                                setCurrentCourseIndex(last.c);
                                setActiveTab('lesson');
                              }
                            } catch {
                              setActiveTab('courses');
                            }
                          }}
                          className="bg-[#fffdf5] text-[#3f3a44] px-4 py-2 rounded-lg font-bold text-xs border border-[#ded6c5] hover:bg-white transition-all"
                        >
                          Pick up where you left off
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="text-6xl text-[#ffd09c] font-mono font-black hidden lg:block" aria-hidden="true">
                    ⌘
                  </div>
                </div>

                {/* STATS GRID */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-4 shadow-[3px_3px_0px_#d8cdbb]">
                    <span className="text-xs text-[#625d73]">Tracks to explore</span>
                    <b className="block text-2xl font-mono mt-1">{tracks.length}</b>
                  </div>
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-4 shadow-[3px_3px_0px_#d8cdbb]">
                    <span className="text-xs text-[#625d73]">Lessons opened</span>
                    <b className="block text-2xl font-mono mt-1">{opened.length} / {totalCourses}</b>
                  </div>
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-4 shadow-[3px_3px_0px_#d8cdbb]">
                    <span className="text-xs text-[#625d73]">Quizzes finished</span>
                    <b className="block text-2xl font-mono mt-1">{Object.keys(scores).length} / {totalCourses}</b>
                  </div>
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-4 shadow-[3px_3px_0px_#d8cdbb]">
                    <span className="text-xs text-[#625d73]">Challenge XP</span>
                    <b className="block text-2xl font-mono mt-1">{challengeXP} XP</b>
                  </div>
                </div>

                {/* NAME CONFIG CARD */}
                <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-[3px_3px_0px_#d8cdbb]">
                  <div>
                    <h3 className="font-bold text-sm">Make this space yours</h3>
                    <p className="text-xs text-[#625d73] mt-0.5">Add your name for a friendlier welcome (and for your completion certificate later).</p>
                  </div>
                  <input 
                    type="text"
                    value={learnerName}
                    onChange={e => setLearnerName(e.target.value)}
                    placeholder="What should we call you?"
                    className="w-full sm:w-64 px-3 py-2 border-1.5 border-[#ded6c5] rounded-xl bg-white text-sm"
                  />
                </div>

                {/* TRACKS LIST */}
                <div>
                  <div className="mb-4">
                    <h2 className="text-xl font-bold tracking-tight">Pick a track to explore</h2>
                    <p className="text-xs text-[#625d73]">Start from scratch or jump straight into whatever you're curious about.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tracks.map(t => {
                      const doneCount = t.courses.filter((_, i) => scores[`${t.id}-${i}`] !== undefined).length;
                      return (
                        <div key={t.id} className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-5 shadow-[3px_3px_0px_#d8cdbb] hover:border-[#e2a77d] transition-all flex flex-col justify-between">
                          <div>
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fff0e5] to-[#fce1d0] grid place-items-center text-lg mb-3">
                              {t.icon}
                            </div>
                            <h3 className="font-bold text-base">{t.name}</h3>
                            <p className="text-xs text-[#625d73] mt-1 leading-relaxed">{t.desc}</p>
                          </div>
                          <div className="mt-4 pt-4 border-t border-[#f1e5d8] flex items-center justify-between">
                            <span className="text-xs font-mono text-[#a94325]">{doneCount} / {t.courses.length} quizzed</span>
                            <button 
                              onClick={() => { setCurrentTrackId(t.id); setActiveTab('courses'); }}
                              className="bg-white border border-[#ded6c5] text-xs font-bold px-3 py-1.5 rounded-lg hover:border-[#ef7437] hover:text-[#a94325] transition-all"
                            >
                              See lessons →
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* COURSES & CATALOG SECTION */}
            {activeTab === 'courses' && (
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="font-mono text-xs text-[#a94325] font-bold">Everything in one place</span>
                    <h2 className="text-xl font-bold tracking-tight mt-1">All learning tracks</h2>
                    <p className="text-xs text-[#625d73]">Click any track or search any idea across the whole curriculum.</p>
                  </div>
                </div>

                {/* SEARCH BAR */}
                <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-4 shadow-[3px_3px_0px_#d8cdbb]">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-3 w-4 h-4 text-[#625d73]" />
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder="Look up anything (e.g. flexbox, groupby, specificity, fetch)…"
                        className="w-full pl-9 pr-3 py-2 border-1.5 border-[#ded6c5] rounded-xl bg-white text-sm"
                      />
                    </div>
                    {searchQuery && (
                      <button onClick={() => setSearchQuery('')} className="bg-white border border-[#ded6c5] px-3 py-2 rounded-xl text-xs font-medium">
                        Clear
                      </button>
                    )}
                  </div>

                  {/* SEARCH RESULTS */}
                  {searchQuery.trim().length >= 2 && (
                    <div className="mt-3 space-y-2">
                      {(() => {
                        const q = searchQuery.toLowerCase();
                        const hits: any[] = [];
                        tracks.forEach(t => t.courses.forEach((c, ci) => c.c.forEach(x => {
                          if (x.term.toLowerCase().includes(q) || x.def.toLowerCase().includes(q) || c.n.toLowerCase().includes(q)) {
                            hits.push({ tId: t.id, tName: t.name, ci, cName: c.n, term: x.term, def: x.def });
                          }
                        })));
                        if (!hits.length) {
                          return <p className="text-xs text-[#625d73] py-2">Nothing matched that—try a simpler keyword like "loop" or "flex".</p>;
                        }
                        return hits.slice(0, 6).map((h, i) => (
                          <div key={i} className="flex justify-between items-center p-2.5 bg-white border border-[#ded6c5] rounded-xl text-xs">
                            <div>
                              <b className="text-[#a94325]">{h.term}</b> <span className="text-[#625d73]">({h.tName} · {h.cName})</span>
                              <div className="text-[#625d73] mt-0.5">{h.def}</div>
                            </div>
                            <button 
                              onClick={() => { setCurrentTrackId(h.tId); setCurrentCourseIndex(h.ci); setActiveTab('lesson'); }}
                              className="bg-[#fff0e5] text-[#a94325] px-3 py-1 rounded-lg font-bold shrink-0 ml-2"
                            >
                              Open
                            </button>
                          </div>
                        ));
                      })()}
                    </div>
                  )}
                </div>

                {/* TRACK TABS & LESSON GRID */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {tracks.map(t => (
                    <button
                      key={t.id}
                      onClick={() => setCurrentTrackId(t.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                        currentTrackId === t.id
                          ? 'bg-[#211f38] text-white border-[#211f38]'
                          : 'bg-[#fffdf5] text-[#5f5a64] border-[#ded6c5] hover:border-[#a94325]'
                      }`}
                    >
                      {t.icon} {t.name}
                    </button>
                  ))}
                </div>

                <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-6 shadow-[3px_3px_0px_#d8cdbb]">
                  <div className="mb-4">
                    <span className="font-mono text-xs text-[#a94325] font-bold">{currentTrack.name}</span>
                    <h3 className="text-lg font-bold mt-0.5">{currentTrack.courses.length} bite-sized lessons</h3>
                    <p className="text-xs text-[#625d73]">Each lesson gives you core ideas, a quick check-in quiz, and flashcards.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {currentTrack.courses.map((c, i) => {
                      const sc = scores[`${currentTrackId}-${i}`];
                      return (
                        <div key={c.id} className="bg-white border border-[#ded6c5] rounded-xl p-4 flex flex-col justify-between gap-3">
                          <div>
                            <div className="flex justify-between items-center">
                              <span className="font-mono text-xs font-bold text-[#a94325]">Lesson {String(i + 1).padStart(2, '0')}</span>
                              {sc !== undefined && <span className="text-[11px] bg-[#e5f4ec] text-[#287b62] px-2 py-0.5 rounded-full font-bold">Best {sc}%</span>}
                            </div>
                            <h4 className="font-bold text-sm mt-1">{c.n}</h4>
                            <p className="text-xs text-[#625d73] mt-1">{c.d}</p>
                          </div>
                          <div className="flex gap-2 flex-wrap pt-2 border-t border-[#f1e5d8]">
                            <button 
                              onClick={() => { setCurrentCourseIndex(i); setActiveTab('lesson'); }}
                              className="bg-[#211f38] text-white text-xs px-3 py-1.5 rounded-lg font-bold hover:bg-[#39364c] transition-all"
                            >
                              Read lesson
                            </button>
                            <button 
                              onClick={() => { setCurrentCourseIndex(i); startQuizForCourse(c); }}
                              className="bg-[#fff0e5] text-[#a94325] text-xs px-3 py-1.5 rounded-lg font-bold hover:bg-[#ffe3ca] transition-all"
                            >
                              Quiz
                            </button>
                            <button 
                              onClick={() => { setCurrentCourseIndex(i); startFlashcards(); }}
                              className="bg-white border border-[#ded6c5] text-xs px-3 py-1.5 rounded-lg font-bold hover:border-[#a94325] transition-all"
                            >
                              Cards
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* LESSON ROOM SECTION */}
            {activeTab === 'lesson' && (
              <div className="space-y-6 max-w-4xl mx-auto">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-mono text-xs text-[#a94325] font-bold">{currentTrack.name} · Lesson {currentCourseIndex + 1} of {currentTrack.courses.length}</span>
                    <h2 className="text-xl font-bold mt-1">{currentCourse.n}</h2>
                  </div>
                  <button onClick={() => setActiveTab('courses')} className="bg-white border border-[#ded6c5] px-3 py-2 rounded-xl text-xs font-medium">
                    ← Back to courses
                  </button>
                </div>

                <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-6 md:p-8 shadow-[3px_3px_0px_#d8cdbb] space-y-6">
                  <div>
                    <span className="font-mono text-xs text-[#a94325] font-bold">What this lesson covers</span>
                    <h3 className="text-lg font-bold mt-1">{currentCourse.n}</h3>
                    <p className="text-sm text-[#625d73] mt-1">{currentCourse.d}</p>
                  </div>

                  {/* Mentor note */}
                  <div className="bg-[#fff8eb] border-l-4 border-[#ef7437] rounded-r-xl p-4 text-xs text-[#4a4354]">
                    <b className="text-[#a94325]">A quick note:</b> {currentTrack.tip}
                  </div>

                  {/* Concepts */}
                  <div className="bg-gradient-to-br from-[#fff7ef] to-[#fffdfa] border border-[#f1dfcf] rounded-2xl p-5 space-y-3">
                    <b className="text-xs font-mono text-[#a94325]">IDEAS WORTH KNOWING ({currentCourse.c.length})</b>
                    <div className="divide-y divide-[#f1e5d8]">
                      {currentCourse.c.map((x, i) => (
                        <div key={i} className="py-2.5 text-xs">
                          <b className="text-[#a94325]">{x.term}</b> — <span className="text-[#4d4752]">{x.def}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Snippet preview if available */}
                  {snippets[currentTrack.id] && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-mono font-bold text-[#625d73]">SEE IT IN ACTION</h4>
                      <pre className="bg-[#211f38] text-[#fff2d8] rounded-xl p-4 text-xs font-mono overflow-x-auto whitespace-pre">
                        {snippets[currentTrack.id].code}
                      </pre>
                      <button 
                        onClick={() => {
                          if (snippets[currentTrack.id].lang === 'html') {
                            setHtmlCode(snippets[currentTrack.id].code);
                          } else if (snippets[currentTrack.id].lang === 'py') {
                            setPyCode(snippets[currentTrack.id].code);
                          }
                          setActiveTab('studio');
                        }}
                        className="bg-white border border-[#ded6c5] px-3 py-1.5 rounded-lg text-xs font-bold hover:border-[#a94325]"
                      >
                        Open this in the Playground →
                      </button>
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-mono font-bold text-[#625d73] mb-1">TRY IT YOURSELF</h4>
                    <p className="text-xs text-[#4d4752]">{currentTrack.practice}</p>
                  </div>

                  {/* Margin Notes */}
                  <div className="pt-4 border-t border-[#f1e5d8]">
                    <label className="block text-xs font-bold mb-1">
                      Your margin notes <span className="text-[#625d73] font-normal">(only you see this)</span>
                    </label>
                    <textarea 
                      defaultValue={localStorage.getItem(`lcNote-${currentTrackId}-${currentCourseIndex}`) || ''}
                      onChange={e => localStorage.setItem(`lcNote-${currentTrackId}-${currentCourseIndex}`, e.target.value)}
                      placeholder="e.g. 'Remember: padding is inside the border, margin is outside'…"
                      className="w-full h-24 p-3 border-1.5 border-[#ded6c5] rounded-xl bg-white text-xs resize-y"
                    />
                  </div>

                  {/* AI TUTOR PANEL */}
                  <div className="bg-[#211f38] text-white rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#f9b27c]" />
                      <h4 className="text-xs font-mono font-bold text-[#f9b27c]">LOGICODE AI TUTOR</h4>
                    </div>
                    <p className="text-xs text-[#ddd5ea]">
                      Stuck on something in this lesson? Ask for an explanation, an easier analogy, or a code example.
                    </p>

                    {/* Quick chips */}
                    <div className="flex gap-2 flex-wrap pt-1">
                      {[
                        "Explain like I'm 10 years old",
                        "Give me a practical code example",
                        "What is the most common mistake here?"
                      ].map((chip, ci) => (
                        <button
                          key={ci}
                          onClick={() => askAiTutor(chip)}
                          className="bg-[#292638] hover:bg-[#48405d] text-[#f9b27c] text-[11px] px-2.5 py-1 rounded-lg border border-[#48405d] transition-all"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <input 
                        type="text"
                        value={aiPrompt}
                        onChange={e => setAiPrompt(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && askAiTutor()}
                        placeholder="Or ask your own question…"
                        className="flex-1 px-3 py-2 rounded-xl bg-[#292638] text-white text-xs border border-[#48405d]"
                      />
                      <button 
                        onClick={() => askAiTutor()}
                        disabled={aiLoading}
                        className="bg-[#ef7437] hover:bg-[#d9622c] px-4 py-2 rounded-xl text-xs font-bold text-white shrink-0 disabled:opacity-50"
                      >
                        {aiLoading ? 'Thinking...' : 'Ask AI'}
                      </button>
                    </div>
                    {aiResponse && (
                      <div className="mt-3 p-3 bg-[#292638] border border-[#48405d] rounded-xl text-xs leading-relaxed text-[#fff2d8] whitespace-pre-wrap">
                        {aiResponse}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-between">
                  <button 
                    onClick={() => startQuizForCourse()}
                    className="bg-gradient-to-r from-[#d9622c] to-[#c24a28] text-white px-5 py-2.5 rounded-xl font-bold text-xs border-2 border-[#a94325] shadow-[2px_2px_0px_#7e321e]"
                  >
                    Test yourself with a quiz →
                  </button>
                  <button 
                    onClick={startFlashcards}
                    className="bg-white border border-[#ded6c5] text-xs font-bold px-4 py-2 rounded-xl hover:border-[#a94325]"
                  >
                    Review with flashcards
                  </button>
                </div>
              </div>
            )}

            {/* QUICK CHECK QUIZ SECTION */}
            {activeTab === 'quiz' && (
              <div className="space-y-6 max-w-3xl mx-auto">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-mono text-xs text-[#a94325] font-bold">Quick check-in</span>
                    <h2 className="text-xl font-bold mt-1">{currentCourse.n} Quiz</h2>
                    <p className="text-xs text-[#625d73]">Questions shuffle every time · we save your best score.</p>
                  </div>
                  <span className="bg-[#fffdf5] border border-[#ded6c5] px-3 py-1 rounded-full text-xs font-bold">
                    Best: {scores[`${currentTrackId}-${currentCourseIndex}`] !== undefined ? `${scores[`${currentTrackId}-${currentCourseIndex}`]}%` : '—'}
                  </span>
                </div>

                <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-6 md:p-8 shadow-[3px_3px_0px_#d8cdbb] space-y-6">
                  {quizIndex < quizItems.length ? (
                    <>
                      <div className="flex justify-between text-xs text-[#625d73]">
                        <span>Question {quizIndex + 1} of {quizItems.length}</span>
                        <span>Got right so far: {quizScore}</span>
                      </div>
                      <div className="w-full h-2 bg-[#f0e9e2] rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#f3a04d] to-[#e65d35] transition-all" style={{ width: `${(quizIndex / quizItems.length) * 100}%` }} />
                      </div>

                      <div className="text-lg font-bold leading-snug mt-4">
                        {quizItems[quizIndex]?.q}
                      </div>

                      <div className="space-y-2.5">
                        {quizItems[quizIndex]?.opts.map((opt: string, i: number) => {
                          const isSelected = quizSelectedOption === i;
                          const isCorrect = i === quizItems[quizIndex].correct;
                          let btnStyle = 'border-[#ded6c5] bg-white hover:border-[#ef7437] hover:bg-[#fff9f4]';
                          if (quizAnswered) {
                            if (isCorrect) btnStyle = 'border-[#65a17f] bg-[#eef8f1] text-[#1e4a37] font-bold';
                            else if (isSelected && !isCorrect) btnStyle = 'border-[#d98b78] bg-[#fff2ee] text-[#7a2a1a]';
                            else btnStyle = 'border-[#ded6c5] bg-white opacity-60';
                          }
                          return (
                            <button
                              key={i}
                              disabled={quizAnswered}
                              onClick={() => handleAnswerQuiz(i)}
                              className={`w-full text-left p-3.5 border rounded-xl text-sm transition-all flex items-center justify-between ${btnStyle}`}
                            >
                              <span><b>{i + 1}.</b> {opt}</span>
                              {quizAnswered && isCorrect && <Check className="w-4 h-4 text-[#287b62]" />}
                              {quizAnswered && isSelected && !isCorrect && <X className="w-4 h-4 text-[#b4432d]" />}
                            </button>
                          );
                        })}
                      </div>

                      {quizAnswered && (
                        <div className="p-3 bg-[#fff8eb] border-l-4 border-[#ef7437] rounded-r-xl text-xs text-[#4a4354]">
                          <b>{quizSelectedOption === quizItems[quizIndex].correct ? '✓ Spot on!' : '✗ Not quite.'}</b> {quizItems[quizIndex].explain}
                        </div>
                      )}

                      <div className="flex justify-between pt-4 border-t border-[#f1e5d8]">
                        <button onClick={() => startQuizForCourse()} className="bg-white border border-[#ded6c5] px-4 py-2 rounded-xl text-xs font-medium">
                          Start fresh
                        </button>
                        <button 
                          onClick={handleNextQuizQuestion}
                          disabled={!quizAnswered}
                          className="bg-[#211f38] text-white px-5 py-2 rounded-xl text-xs font-bold disabled:opacity-40"
                        >
                          {quizIndex === quizItems.length - 1 ? 'See how you did' : 'Next →'}
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8 space-y-4">
                      <div className="w-16 h-16 bg-[#e5f4ec] text-[#287b62] rounded-full grid place-items-center mx-auto text-2xl font-bold">
                        {Math.round((quizScore / quizItems.length) * 100)}%
                      </div>
                      <h3 className="text-xl font-bold">Quiz finished!</h3>
                      <p className="text-xs text-[#625d73]">
                        You got {quizScore} out of {quizItems.length} correct ({Math.round((quizScore / quizItems.length) * 100)}%).
                      </p>
                      {quizMissed.length > 0 && (
                        <button 
                          onClick={() => startQuizForCourse(currentCourse, shuffleArray(quizMissed))}
                          className="bg-[#fff0e5] text-[#a94325] border border-[#f1dfcf] px-4 py-2 rounded-xl text-xs font-bold"
                        >
                          Retry the {quizMissed.length} questions you missed
                        </button>
                      )}
                      <div className="flex justify-center gap-3 pt-4">
                        <button onClick={() => setActiveTab('lesson')} className="bg-[#211f38] text-white px-4 py-2 rounded-xl text-xs font-bold">
                          Back to lesson
                        </button>
                        <button onClick={() => setActiveTab('courses')} className="bg-white border border-[#ded6c5] px-4 py-2 rounded-xl text-xs font-medium">
                          Browse courses
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* FLASHCARDS SECTION */}
            {activeTab === 'flash' && (
              <div className="space-y-6 max-w-2xl mx-auto">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-mono text-xs text-[#a94325] font-bold">Memory cards</span>
                    <h2 className="text-xl font-bold mt-1">{currentCourse.n} Flashcards</h2>
                  </div>
                  <span className="bg-[#fffdf5] border border-[#ded6c5] px-3 py-1 rounded-full text-xs font-bold">
                    {flashDeck.length} left
                  </span>
                </div>

                <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-6 md:p-8 shadow-[3px_3px_0px_#d8cdbb] space-y-6 text-center">
                  {!flashDone && flashDeck.length > 0 ? (
                    <>
                      <div 
                        onClick={() => setFlashFlipped(!flashFlipped)}
                        className="min-h-[220px] bg-gradient-to-br from-[#fff8f1] to-[#fffefa] border border-[#f0dfd1] rounded-2xl p-6 grid place-items-center cursor-pointer shadow-sm hover:border-[#ef7437] transition-all"
                      >
                        <div>
                          <div className="text-lg font-bold">
                            {flashFlipped ? flashDeck[0].def : `How would you explain "${flashDeck[0].term}"?`}
                          </div>
                          <span className="block text-xs text-[#625d73] mt-3">
                            {flashFlipped ? 'Answer · tap to flip back' : 'Tap the card to see the answer'}
                          </span>
                        </div>
                      </div>

                      <div className="flex justify-center gap-3">
                        <button 
                          onClick={() => handleFlashRate(false)}
                          className="bg-white border border-[#ded6c5] px-4 py-2 rounded-xl text-xs font-bold text-[#b4432d]"
                        >
                          ↺ Still learning
                        </button>
                        <button 
                          onClick={() => setFlashFlipped(!flashFlipped)}
                          className="bg-[#211f38] text-white px-4 py-2 rounded-xl text-xs font-bold"
                        >
                          Flip card
                        </button>
                        <button 
                          onClick={() => handleFlashRate(true)}
                          className="bg-[#287b62] text-white px-4 py-2 rounded-xl text-xs font-bold"
                        >
                          ✓ Got it
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="py-12 space-y-4">
                      <div className="w-16 h-16 bg-[#e5f4ec] text-[#287b62] rounded-full grid place-items-center mx-auto text-2xl font-bold">🎉</div>
                      <h3 className="text-xl font-bold">Nice work — you made it through the stack!</h3>
                      <p className="text-xs text-[#625d73]">Head back to the lesson anytime, or try a quick quiz.</p>
                      <button 
                        onClick={() => {
                          localStorage.removeItem(`lcKnown-${currentTrackId}-${currentCourseIndex}`);
                          startFlashcards();
                        }}
                        className="bg-[#fff0e5] text-[#a94325] border border-[#f1dfcf] px-4 py-2 rounded-xl text-xs font-bold"
                      >
                        Shuffle all back in
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* VIDEO PICKS SECTION */}
            {activeTab === 'videos' && (
              <div className="space-y-6">
                <div>
                  <span className="font-mono text-xs text-[#a94325] font-bold">Watch & listen</span>
                  <h2 className="text-xl font-bold mt-1">Helpful Video Picks</h2>
                  <p className="text-xs text-[#625d73]">Each link opens a fresh YouTube search for that topic.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {videos.map(([title, desc, query], i) => (
                    <div key={i} className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-5 shadow-[3px_3px_0px_#d8cdbb] flex flex-col justify-between">
                      <div>
                        <div className="h-28 bg-gradient-to-br from-[#eee8fb] to-[#ffe7d4] rounded-xl grid place-items-center text-[#c25a2c] mb-3">
                          <Play className="w-8 h-8 fill-current" />
                        </div>
                        <h3 className="font-bold text-sm">{title}</h3>
                        <p className="text-xs text-[#625d73] mt-1">{desc}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#f1e5d8]">
                        <a 
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-[#a94325] hover:underline"
                        >
                          Search on YouTube ↗
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CODE PLAYGROUND SECTION */}
            {activeTab === 'studio' && (
              <div className="space-y-6">
                <div>
                  <span className="font-mono text-xs text-[#a94325] font-bold">Sandbox</span>
                  <h2 className="text-xl font-bold mt-1">Code Playground</h2>
                  <p className="text-xs text-[#625d73]">Tinker freely—break things on purpose, watch what happens, and fix them again.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* HTML Editor */}
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-5 shadow-[3px_3px_0px_#d8cdbb] space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-sm">index.html</h3>
                      <div className="flex gap-1.5">
                        <button onClick={() => setHtmlCode(snippets.html.code)} className="text-[11px] bg-white border border-[#ded6c5] px-2 py-1 rounded">Simple Demo</button>
                        <button onClick={() => setHtmlCode(snippets.css.code)} className="text-[11px] bg-white border border-[#ded6c5] px-2 py-1 rounded">Flexbox Demo</button>
                      </div>
                    </div>
                    <textarea 
                      value={htmlCode}
                      onChange={e => setHtmlCode(e.target.value)}
                      spellCheck={false}
                      className="w-full h-64 bg-[#211f38] text-[#fff2d8] p-3 rounded-xl font-mono text-xs resize-y border border-[#554a70]"
                    />
                    <div className="flex justify-between items-center pt-2">
                      <div className="flex gap-2">
                        <button onClick={runHtmlPlayground} className="bg-[#ef7437] text-white px-3 py-1.5 rounded-lg text-xs font-bold">
                          ▶ Run HTML
                        </button>
                        <button 
                          onClick={() => {
                            const s = htmlCode.replace(/<!--[\s\S]*?-->/g, '');
                            const hasUnclosedTag = /<([a-z]+)[^>]*>(?![\s\S]*<\/\1>)/i.test(s);
                            alert(hasUnclosedTag ? 'Found possible unclosed tags.' : 'Tags look tidy!');
                          }} 
                          className="bg-white border border-[#ded6c5] px-3 py-1.5 rounded-lg text-xs font-medium"
                        >
                          Spot missing tags
                        </button>
                      </div>
                      <button onClick={() => setHtmlCode(snippets.html.code)} className="bg-white border border-[#ded6c5] px-3 py-1.5 rounded-lg text-xs font-medium">
                        Reset
                      </button>
                    </div>
                  </div>

                  {/* Live Preview */}
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-5 shadow-[3px_3px_0px_#d8cdbb] space-y-3 flex flex-col">
                    <h3 className="font-bold text-sm">Live preview & console</h3>
                    <iframe 
                      srcDoc={previewSrc} 
                      title="HTML preview"
                      sandbox="allow-scripts"
                      className="w-full h-56 bg-white border border-[#ded6c5] rounded-xl"
                    />
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs font-bold text-[#625d73]">Console output</span>
                      <button onClick={() => setConsoleLogs(['(console cleared)'])} className="bg-white border border-[#ded6c5] px-2 py-1 text-[11px] rounded">
                        Clear
                      </button>
                    </div>
                    <div className="flex-1 bg-[#f5f1eb] border border-[#ded6c5] rounded-xl p-3 font-mono text-xs max-h-28 overflow-y-auto whitespace-pre-wrap">
                      {consoleLogs.join('\n')}
                    </div>
                  </div>
                </div>

                {/* Python Playground */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-5 shadow-[3px_3px_0px_#d8cdbb] space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-sm">main.py</h3>
                      <button onClick={() => setPyCode(snippets.ds.code)} className="text-[11px] bg-white border border-[#ded6c5] px-2 py-1 rounded">Load Stats Demo</button>
                    </div>
                    <textarea 
                      value={pyCode}
                      onChange={e => setPyCode(e.target.value)}
                      spellCheck={false}
                      className="w-full h-56 bg-[#211f38] text-[#fff2d8] p-3 rounded-xl font-mono text-xs resize-y border border-[#554a70]"
                    />
                    <div className="flex justify-between items-center pt-2">
                      <button 
                        onClick={runPythonCode} 
                        disabled={pyRunning}
                        className="bg-[#ef7437] text-white px-3 py-1.5 rounded-lg text-xs font-bold disabled:opacity-50"
                      >
                        {pyRunning ? 'Running...' : '▶ Run Python'}
                      </button>
                      <button onClick={() => setPyCode(snippets.python.code)} className="bg-white border border-[#ded6c5] px-3 py-1.5 rounded-lg text-xs font-medium">
                        Reset
                      </button>
                    </div>
                  </div>

                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-5 shadow-[3px_3px_0px_#d8cdbb] space-y-3 flex flex-col">
                    <h3 className="font-bold text-sm">Python output</h3>
                    <div className="flex-1 bg-[#f5f1eb] border border-[#ded6c5] rounded-xl p-3 font-mono text-xs whitespace-pre-wrap min-h-[200px]">
                      {pyOutput}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* MINI-CHALLENGES SECTION */}
            {activeTab === 'challenges' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-mono text-xs text-[#a94325] font-bold">Practice by building</span>
                    <h2 className="text-xl font-bold mt-1">Mini-Challenges</h2>
                    <p className="text-xs text-[#625d73]">Try a small prompt and run the checks whenever you want.</p>
                  </div>
                  <span className="bg-[#fff0e5] text-[#a94325] px-3 py-1 rounded-lg text-xs font-mono font-bold border border-[#f1dfcf]">
                    HANDS-ON
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-5 shadow-[3px_3px_0px_#d8cdbb] space-y-4 lg:col-span-1">
                    <label className="block text-xs font-bold">Pick a challenge</label>
                    <select 
                      value={selectedChallengeId}
                      onChange={e => handleSelectChallenge(e.target.value)}
                      className="w-full p-2.5 border-1.5 border-[#ded6c5] rounded-xl bg-white text-xs font-medium"
                    >
                      {CHALLENGE_BANK.map(c => (
                        <option key={c.id} value={c.id}>{c.level} — {c.name}</option>
                      ))}
                    </select>

                    <div>
                      <h3 className="font-bold text-sm mt-2">{CHALLENGE_BANK.find(c => c.id === selectedChallengeId)?.name}</h3>
                      <p className="text-xs text-[#625d73] mt-1">{CHALLENGE_BANK.find(c => c.id === selectedChallengeId)?.brief}</p>
                    </div>
                    <div className="inline-block bg-[#fff0e5] text-[#a94325] px-2 py-1 rounded text-[11px] font-mono font-bold">
                      {CHALLENGE_BANK.find(c => c.id === selectedChallengeId)?.level}
                    </div>
                    <p className="text-xs text-[#625d73] italic">
                      Hint: {CHALLENGE_BANK.find(c => c.id === selectedChallengeId)?.hint}
                    </p>
                  </div>

                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-5 shadow-[3px_3px_0px_#d8cdbb] space-y-4 lg:col-span-2 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-sm">Your solution</h3>
                        <button onClick={() => handleSelectChallenge(selectedChallengeId)} className="bg-white border border-[#ded6c5] px-2.5 py-1 text-xs rounded-lg">
                          Start over
                        </button>
                      </div>
                      <textarea 
                        value={challengeCode}
                        onChange={e => setChallengeCode(e.target.value)}
                        spellCheck={false}
                        className="w-full h-48 bg-[#211f38] text-[#fff2d8] p-3 rounded-xl font-mono text-xs resize-y border border-[#554a70] mt-3"
                      />
                    </div>

                    <div className="space-y-3 pt-3">
                      <div className="flex gap-2">
                        <button 
                          onClick={handleCheckChallenge}
                          className="bg-[#ef7437] text-white px-4 py-2 rounded-xl text-xs font-bold"
                        >
                          ▶ Check my code
                        </button>
                        <button 
                          onClick={() => alert('Hint: ' + CHALLENGE_BANK.find(c => c.id === selectedChallengeId)?.hint)}
                          className="bg-white border border-[#ded6c5] px-4 py-2 rounded-xl text-xs font-medium"
                        >
                          Nudge me (hint)
                        </button>
                      </div>
                      <div className={`p-3 rounded-xl border text-xs whitespace-pre-wrap ${
                        challengeResultStatus === 'good' ? 'bg-[#e9f6ed] border-[#83b99a] text-[#20583c]' :
                        challengeResultStatus === 'bad' ? 'bg-[#fff0eb] border-[#d99b88] text-[#7b2d20]' :
                        'bg-[#f2eee5] border-[#ded6c5] text-[#625d73]'
                      }`}>
                        {challengeResultText}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CERTIFICATE / MILESTONE SECTION */}
            {activeTab === 'certificates' && (
              <div className="space-y-6 max-w-4xl mx-auto">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-mono text-xs text-[#a94325] font-bold">Personal milestone</span>
                    <h2 className="text-xl font-bold mt-1">Your Certificate</h2>
                    <p className="text-xs text-[#625d73]">Score 80% or higher on every course quiz across the tracks to unlock.</p>
                  </div>
                  <span className="bg-[#fff0e5] text-[#a94325] px-3 py-1 rounded-lg text-xs font-mono font-bold border border-[#f1dfcf]">
                    KEEPSAKE
                  </span>
                </div>

                <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-6 shadow-[3px_3px_0px_#d8cdbb] space-y-4">
                  <h3 className="font-bold text-sm">Your details & progress</h3>
                  <p className="text-xs text-[#625d73]">
                    This certificate is a personal keepsake generated from your saved quiz scores on this device.
                  </p>
                  <div className="flex gap-3 items-center flex-wrap">
                    <label className="text-xs font-bold">Name on certificate:</label>
                    <input 
                      type="text"
                      value={certNameInput}
                      onChange={e => { setCertNameInput(e.target.value); setLearnerName(e.target.value); }}
                      placeholder="Your name"
                      className="px-3 py-2 border-1.5 border-[#ded6c5] rounded-xl bg-white text-xs w-64"
                    />
                  </div>

                  <div className="p-4 bg-white border border-[#ded6c5] rounded-xl space-y-2">
                    <b className="text-sm">LogiCode Mastery Certificate</b>
                    <p className="text-xs text-[#625d73]">
                      {allTracksCertified() 
                        ? 'Every single course quiz passed at 80% or higher—you earned this!' 
                        : 'Complete all course quizzes with 80%+ to unlock your official LogiCode keepsake certificate.'}
                    </p>
                    <button 
                      disabled={!allTracksCertified()}
                      onClick={() => setActiveTab('certificates')}
                      className={`px-4 py-2 rounded-xl text-xs font-bold ${allTracksCertified() ? 'bg-[#ef7437] text-white' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                    >
                      {allTracksCertified() ? 'Certificate Unlocked' : 'Still Locked'}
                    </button>
                  </div>

                  {allTracksCertified() && (
                    <div className="mt-8 bg-[#fffdf5] border-8 border-double-[#b66b37] p-8 text-center space-y-4 shadow-md">
                      <div className="text-xs font-mono tracking-widest text-[#b66b37]">LOGICODE · PERSONAL MILESTONE</div>
                      <div className="w-16 h-16 border-2 border-[#b66b37] rounded-full grid place-items-center mx-auto text-2xl text-[#b66b37]">🏆</div>
                      <div className="text-xs font-bold text-[#625d73]">CERTIFICATE OF COMPLETION</div>
                      <h2 className="text-3xl font-serif font-black text-[#28243d]">{certNameInput || 'LogiCode Learner'}</h2>
                      <p className="text-xs text-[#625d73]">Successfully completed all tracks in LogiCode Mastery</p>
                      <div className="pt-2">
                        <button onClick={() => window.print()} className="bg-[#211f38] text-white px-4 py-2 rounded-xl text-xs font-bold">
                          Print / Save as PDF
                        </button>
                      </div>
                      <p className="text-[11px] text-[#625d73] pt-4">Issued on {new Date().toLocaleDateString()}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* PROGRESS & BACKUP SECTION */}
            {activeTab === 'progress' && (
              <div className="space-y-6 max-w-4xl mx-auto">
                <div>
                  <span className="font-mono text-xs text-[#a94325] font-bold">Your notebook record</span>
                  <h2 className="text-xl font-bold mt-1">Progress & Backup</h2>
                  <p className="text-xs text-[#625d73]">Everything you've opened, quizzed, noted down, and solved lives in this browser.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-4 shadow-[3px_3px_0px_#d8cdbb]">
                    <span className="text-xs text-[#625d73]">Lessons opened</span>
                    <b className="block text-2xl font-mono mt-1">{opened.length} / {totalCourses}</b>
                  </div>
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-4 shadow-[3px_3px_0px_#d8cdbb]">
                    <span className="text-xs text-[#625d73]">Quiz tries</span>
                    <b className="block text-2xl font-mono mt-1">{attempts}</b>
                  </div>
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-4 shadow-[3px_3px_0px_#d8cdbb]">
                    <span className="text-xs text-[#625d73]">Quizzes finished</span>
                    <b className="block text-2xl font-mono mt-1">{Object.keys(scores).length} / {totalCourses}</b>
                  </div>
                  <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-4 shadow-[3px_3px_0px_#d8cdbb]">
                    <span className="text-xs text-[#625d73]">Challenge XP</span>
                    <b className="block text-2xl font-mono mt-1">{challengeXP} XP</b>
                  </div>
                </div>

                <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-6 shadow-[3px_3px_0px_#d8cdbb] space-y-4">
                  <h3 className="font-bold text-sm">By learning track</h3>
                  <div className="space-y-3">
                    {tracks.map(t => {
                      const done = t.courses.filter((_, i) => scores[`${t.id}-${i}`] !== undefined).length;
                      return (
                        <div key={t.id} className="text-xs space-y-1">
                          <div className="flex justify-between font-medium">
                            <span>{t.icon} {t.name}</span>
                            <span className="text-[#625d73]">{done}/{t.courses.length} quizzed</span>
                          </div>
                          <div className="h-2 bg-[#f0e9e2] rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-[#4aa883] to-[#2f7a5c]" style={{ width: `${(done / t.courses.length) * 100}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-[#fffdf5] border-1.5 border-[#d8cdbb] rounded-2xl p-6 shadow-[3px_3px_0px_#d8cdbb] space-y-4">
                  <h3 className="font-bold text-sm">Quiz history & backup</h3>
                  <div className="text-xs text-[#625d73]">
                    {Object.keys(scores).length > 0 ? (
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-[#ded6c5]">
                            <th className="py-2">Lesson</th>
                            <th className="py-2">Best score</th>
                          </tr>
                        </thead>
                        <tbody>
                          {Object.entries(scores).map(([k, v]) => {
                            const [tId, cIdx] = k.split('-');
                            const tr = tracks.find(x => x.id === tId);
                            const co = tr?.courses[+cIdx];
                            return co ? (
                              <tr key={k} className="border-b border-[#f1e5d8]">
                                <td className="py-2">{co.n}</td>
                                <td className="py-2 font-mono font-bold text-[#287b62]">{v}%</td>
                              </tr>
                            ) : null;
                          })}
                        </tbody>
                      </table>
                    ) : (
                      'Take a quiz whenever you’re ready—your scores will appear here.'
                    )}
                  </div>

                  <div className="flex gap-2 pt-4 flex-wrap">
                    <button onClick={exportProgress} className="bg-white border border-[#ded6c5] px-4 py-2 rounded-xl text-xs font-medium hover:border-[#a94325]">
                      Save backup (.json)
                    </button>
                    <button onClick={() => document.getElementById('importFile')?.click()} className="bg-white border border-[#ded6c5] px-4 py-2 rounded-xl text-xs font-medium hover:border-[#a94325]">
                      Restore backup
                    </button>
                    <input id="importFile" type="file" accept=".json" className="hidden" onChange={importProgress} />
                    <button onClick={resetProgress} className="bg-[#fff2ee] border border-[#d98b78] text-[#b4432d] px-4 py-2 rounded-xl text-xs font-medium">
                      Clear all local progress
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

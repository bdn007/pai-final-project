# AI notes
# AI Notes

- The student chose this project question: "Which Monopoly properties are landed on most often?"
- AI set up the project conversation and offered starting question options; the student initially selected a dice-and-property question, then replaced it with the final question about landed-on property frequency.
- The student predicted, before seeing data, that the orange and red properties are landed on most often.
- The student chose a Markov-chain model and explained that consecutive positions are dependent because of doubles and Jail rules.
- The student decided to run 50,000 simulations, lock away 10,000 landings as a test set, and use 40,000 landings for training.
- AI replaced the coin-flip example with a seeded simulated Monopoly landing app, labeled the data as simulated, and added a test-set-open control.
- The student scaled the project to 500,000 simulations, with 400,000 landings for training and 100,000 for testing.
- AI added plain-English explanation that Markov models position-to-position transitions, while a binomial model assumes repeated yes/no trials with a fixed probability and does not reproduce Monopoly movement dependencies.
- The student requested an italic course-credit line directly beneath the title.
- The student requested no spacing between the title and course-credit line.
- The student added the month and year below the course-credit line.
- AI widened the chart's left axis to prevent the vertical "landings" label from overlapping the tick values.
- The student requested percentages alongside landing counts in the results; AI added percentages of all landings in each split.
- The student renamed the browser page title to "Old Camel's Monopoly Lab".
- The student linked the "Probability for AI course" text to the Stanford course page.
- The student requested a Monopoly board below the prediction, referencing Wikipedia's Monopoly board template. AI added an offline schematic with an attribution link and source entry.
- The student asked to reduce and mute the board center, and add simulation details there; AI summarized the 500,000-landings split and dice/card model in the center panel.
- The student asked to remove the large dark-green area, make the center panel smaller and muted gray-green, and enlarge the property boxes; AI reduced the center panel, removed the dark backdrop, and increased property-space height.
- The student preferred the visual style of the published project page; AI reshaped the board into rectangular spaces and added each space's share of the 400,000 training landings.
- The student chose intentional wrapping for long property names; AI added invisible line-break hints so full names wrap without reducing the text size.
- The student noted that "Community Chest" also needed wrapping; AI added break points for those board labels.
- The student chose a four-column results table (rank, property name, landing count, percentage); AI replaced the training chart/list and test list with matching tables.
- The student requested a GitHub Pages Action; AI added a build/deploy workflow, the Vite project-site base path, a build script, and setup instructions.

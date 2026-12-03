// One lab = one file. See labs/README.md for the format.
// Lab 8: Guess the Player. New ideas: input( ), while, random. Notebook: football/Football_Lab_8.ipynb
(() => {
const SKILLS8 = { input: 'Asking with input( )', random: 'Random picks', loops: 'while loops', game: 'Building the quiz' };

// The game box of Part 4. `head` is the top of the box (the lines the child changes).
const GAME_LOOP = `secret = random.choice(cards)
answer = secret["player_display_name"]
tries = 0
guess = ""

while guess != answer and tries < max_tries:
    if tries == 0:
        clue = "Clue 1: he had " + str(secret[stat]) + " " + stat + "."
    elif tries == 1:
        clue = "Clue 2: he plays for " + secret["recent_team"] + "."
    else:
        clue = "Clue 3: his name starts with " + answer[0] + "."
    guess = input(clue + " Who is it? ")
    tries = tries + 1

if guess == answer:
    print("TOUCHDOWN! It was", answer, "- you got it in", tries, "tries.")
else:
    print("Out of tries. It was", answer)`;
const STATS = ['passing_yards', 'passing_tds', 'rushing_yards', 'rushing_tds', 'receptions', 'receiving_yards', 'receiving_tds'];

const LAB8 = [
  { md: '<h2>Part 1. Python asks YOU ⌨️</h2>Until today, you typed everything into the code before pressing Run. <code>input( )</code> is new: Python <b>stops and asks you a question</b> while the program is running. That is how every game works.' },
  { skill: 'input', kind: 'run', data: true, task: 'Run it. Python asks its question in a box under the code. Type a player\'s name and press <b>Enter</b>.',
    code: 'name = input("Who is your favorite player? ")\nprint("Great pick:", name)',
    ok: '<code>input( )</code> shows the words in its brackets, waits for you to type, and hands your answer back. The <code>=</code> puts your answer into the locker <code>name</code>.' },
  { skill: 'input', kind: 'predict', data: true, task: 'Python will ask for a number. Type <b>4</b> in the answer box. <b>Guess first:</b> what will <code>tds + tds</code> show? Type your guess, then run it.',
    code: 'tds = input("How many touchdowns? Type 4: ")\nprint(tds + tds)',
    check: async ({ guess, out }) => { const got = out.trim().split('\n').pop().trim(), right = String(guess).trim() === got;
      return { ok: true, missed: !right, msg: (right ? 'You remembered Lab 2! ' : `You guessed ${esc(String(guess))}, but Python shows ${esc(got)}. `) + '<code>input( )</code> always hands back <b>text</b>, even when you type digits. And <code>+</code> glues text together, so "4" + "4" is "44".' }; } },
  { skill: 'input', kind: 'turn', data: true, task: 'A touchdown is 6 points. Run this box and type <b>4</b>: the answer is silly, because text times 6 means "repeat it 6 times". <b>Fix it:</b> put <code>int( )</code> around the whole <code>input( )</code>, like this: <code>int(input("..."))</code>. <code>int</code> turns text into a whole number. Type digits in the answer box, not words.',
    code: 'tds = input("How many touchdowns? ")\npoints = tds * 6\nprint(tds, "touchdowns are", points, "points")',
    hints: ['Only line 1 changes. <code>int(</code> goes before <code>input</code>, and one more <code>)</code> goes at the very end of the line.', 'Line 1 should be: <code>tds = int(input("How many touchdowns? "))</code>'],
    check: async ({ q }) => {
      if (!(await q('isinstance(points, int)'))) return { msg: `Python says ${esc(String((await q('str(points)'))))} points! <code>tds</code> is still text, so <code>* 6</code> repeated it 6 times. Wrap the input: <code>int(input("..."))</code>.` };
      return { ok: true, msg: `${(await q('int(tds)'))} touchdowns are ${(await q('points'))} points. Math! <code>int( )</code> turned your typed text into a number.` }; } },

  { md: '<h2>Part 2. Python picks 🎲</h2>A quiz is no fun if you already know the answer. Python has a toolbox called <code>random</code> for surprises. <code>random.choice(a_list)</code> picks <b>one thing from a list</b>, like pulling a name out of a hat.' },
  { skill: 'random', kind: 'run', task: 'Run it <b>three times</b> and watch the name. <code>import random</code> opens the toolbox, just like <code>import pandas</code> in Lab 2.',
    code: 'import random\n\nplayers = ["Patrick Mahomes", "Josh Allen", "Lamar Jackson", "Joe Burrow", "Jalen Hurts"]\npick = random.choice(players)\nprint("Python picked:", pick)',
    ok: 'A surprise every time! The dot means "from that toolbox": <code>random.choice(players)</code> = "from <code>random</code>, use <code>choice</code> on my list".' },
  { skill: 'random', kind: 'quiz', task: 'You run that box two more times. What will Python pick?',
    opts: ['The same player both times', 'Two new players, never a repeat', 'Nobody can know: every run is a fresh pick'], a: 2,
    tips: ['Not for sure. <code>random.choice</code> pulls a new name out of the hat on every run.', 'It can repeat! The hat always has all 5 names in it, so the same one can come out twice.', ''],
    ok: 'Right: nobody can know, not even Python. Each run is a fresh pick from all 5 names, so repeats can happen.' },
  { skill: 'random', kind: 'turn', data: true, task: 'The <b>coin toss</b>. Python flips, you call it. One word is missing: the 6-letter word that picks one thing from a list. Fill it in and run. Type <b>heads</b> or <b>tails</b> in small letters.',
    code: 'import random\n\ncoin = ["heads", "tails"]\ntoss = random.___(coin)\ncall = input("The coin is in the air! heads or tails? ")\n\nif call == toss:\n    print("It is", toss, "- you won the toss!")\nelse:\n    print("It is", toss, "- the other team gets the ball.")',
    hints: ['You ran this word in the first box of Part 2: <code>random.______(players)</code>.', 'The line should be: <code>toss = random.choice(coin)</code>'],
    check: async ({ code, q }) => {
      if (!/random\.choice\(\s*coin\s*\)/.test(code)) return { msg: 'Look at the <code>toss</code> line. The missing word picks one thing from the list, and it has 6 letters.' };
      const call = String((await q('call'))), toss = String((await q('toss')));
      if (call !== 'heads' && call !== 'tails') return { ok: true, msg: `The coin works: it landed on ${toss}. You typed "${esc(call)}", which is not exactly heads or tails, so Python could not match it. Run it again if you like!` };
      return { ok: true, msg: `It landed on ${toss} and you called ${call}. ${call === toss ? 'You won the toss!' : 'Not this time.'} Run it again: Python flips a new coin every time.` }; } },

  { md: '<h2>Part 3. Again, and again: <code>while</code> 🔁</h2>A <code>for</code> loop (Lab 5) walks through a list and then stops. A <code>while</code> loop is different: it keeps going <b>as long as</b> its question is True. In English: "<b>while</b> I still have tries left, keep asking".' },
  { skill: 'loops', kind: 'run', task: '<b>Guess first:</b> which numbers will this print? Say them out loud, then run it.',
    code: 'tries = 0\n\nwhile tries < 3:\n    print("Try number", tries)\n    tries = tries + 1\n\nprint("The loop is over. tries is now", tries)',
    ok: '0, 1, 2. Before every lap Python asks "is <code>tries &lt; 3</code>?" True means one more lap. When <code>tries</code> reached 3 the answer was False, so the loop stopped.' },
  { skill: 'loops', kind: 'predict', task: 'Your team gains 3 yards on every play and needs 10 for a first down. <b>Guess first:</b> how many plays will the loop run? Type a number, then run it.',
    code: 'yards = 0\nplays = 0\n\nwhile yards < 10:\n    yards = yards + 3\n    plays = plays + 1\n\nprint("First down after", plays, "plays, with", yards, "yards")',
    check: async ({ guess }) => ({ ok: true, missed: +guess !== 4, msg: (+guess === 4 ? 'Exactly! ' : `You guessed ${esc(String(guess))}, but it takes 4. `) + 'After 3 plays there are only 9 yards, and 9 is still less than 10, so the loop goes one more lap: 12 yards.' }) },
  { skill: 'loops', kind: 'quiz', task: 'Someone forgot the line <code>tries = tries + 1</code>. What happens now?',
    code: 'tries = 0\n\nwhile tries < 3:\n    print("Try number", tries)',
    opts: ['It prints once and stops', 'It never stops: tries stays 0 forever', 'A red error'], a: 1,
    tips: ['Python goes back to the question after every lap. Is <code>tries &lt; 3</code> ever going to be False here?', '', 'No error. Python is happy to keep going. Look: does <code>tries</code> ever change?'],
    ok: 'Yes: an <b>endless loop</b>. 0 is always less than 3, so it prints forever. Every <code>while</code> needs a line inside it that changes the thing in its question. Do not try it here: it would keep going until you press ⏹ Stop!' },
  { skill: 'loops', kind: 'run', task: 'Two small new things for our game. <code>!=</code> asks "are these <b>not</b> the same?": the opposite of <code>==</code>. And <code>and</code> between two questions says True only when <b>both</b> are True. <b>Guess first:</b> five answers, True or False?',
    code: 'print("Josh Allen" == "Josh Allen")\nprint("Josh Allen" != "Josh Allen")\nprint("Josh Allen" != "Joe Burrow")\n\nprint(2 < 3 and 5 < 9)\nprint(2 < 3 and 5 < 1)',
    ok: 'True, False, True, then True, False. The last one is False because <code>5 &lt; 1</code> is not true, and <code>and</code> needs <b>both</b> sides to be True.' },
  { skill: 'loops', kind: 'turn', data: true, task: 'A guessing loop: "<b>while</b> the guess is not the secret <b>and</b> there are tries left, ask again". One symbol is missing: the one that means "less than", so you get 3 tries. Fill it in, run it, and answer. Capital letters matter!',
    code: 'secret = "Saquon Barkley"\ntries = 0\nguess = ""\n\nwhile guess != secret and tries ___ 3:\n    guess = input("Who ran for 2,005 yards in 2024? ")\n    tries = tries + 1\n\nif guess == secret:\n    print("Correct! You needed", tries, "tries.")\nelse:\n    print("Out of tries. It was", secret)',
    hints: ['You used this symbol in the first box of Part 3: <code>while tries ___ 3:</code>', 'The line should be: <code>while guess != secret and tries &lt; 3:</code>'],
    check: async ({ code, q }) => {
      const t = (await q('tries'));
      if (/tries\s*<=\s*3/.test(code)) return { msg: '<code>&lt;=</code> lets the loop run when <code>tries</code> is 0, 1, 2 <b>and</b> 3: that is 4 tries. Use the symbol for "less than" only.' };
      if (t === 0) return { msg: 'The loop never started: Python did not ask you anything. At the start <code>tries</code> is 0, so the question must be True for 0. Which symbol means "less than"?' };
      if (t > 3) return { msg: `That was ${t} tries. We want the loop to stop after 3.` };
      if (!/tries\s*<\s*3/.test(code)) return { msg: 'It ran, but use the "less than" symbol <code>&lt;</code> between <code>tries</code> and <code>3</code>, so the count always stops the loop.' };
      return (await q('guess == secret')) ? { ok: true, msg: `Correct in ${t} ${t === 1 ? 'try' : 'tries'}! The loop stopped early, because <code>guess != secret</code> turned False.` }
        : { ok: true, msg: 'Out of tries, so the loop stopped by itself: <code>tries &lt; 3</code> turned False. That count is what keeps a <code>while</code> from running forever.' }; } },

  { md: '<h2>Part 4. Guess the Player 🏈</h2>Time to build the whole quiz. Python will pick a <b>secret player</b> from the NFL stats and give you clues. First we need the players.' },
  { skill: 'game', kind: 'run', data: true, task: 'Run it. Everything here you know from Lab 4: load the seasons, keep the newest one, sort by receiving yards, take the top 10.',
    code: 'import pandas as pd\n\nseasons = pd.read_csv("player_stats_season.csv", low_memory=False)\nseasons = seasons[seasons["season_type"] == "REG"]\nnewest = seasons["season"].max()\nlast = seasons[seasons["season"] == newest]\n\ntop = last.sort_values("receiving_yards", ascending=False).head(10)\ntop = top[["player_display_name", "position", "recent_team", "receiving_yards"]]\ntop',
    ok: 'The top 10 receivers of the newest season. Python will hide one of them. Keep this table in sight: you will need the spelling of the names.' },
  { skill: 'game', kind: 'run', data: true, task: 'One new command: <code>.to_dict("records")</code> turns every row of the table into a <b>player card</b>: a dictionary, like in Lab 7. <b>Guess first:</b> how many cards will there be?',
    code: 'cards = top.to_dict("records")\n\nprint("Cards:", len(cards))\nprint(cards[0])\nprint(cards[0]["player_display_name"], "plays for", cards[0]["recent_team"])',
    ok: '<code>cards</code> is a <b>list of dictionaries</b>: 10 player cards. <code>cards[0]</code> is the first card, and <code>cards[0]["recent_team"]</code> reads the team from it.' },
  { skill: 'game', kind: 'turn', data: true, task: '<b>The game!</b> Python picks a secret card and gives a clue inside the answer box. <code>str( )</code> is the twin of <code>int( )</code>: it turns a number into text, so <code>+</code> can glue it into the clue. Right now you get only <b>1</b> try. Change <code>max_tries</code> to <b>3</b>, then play. (Clue 3 uses <code>answer[0]</code>: counting from 0 works on text too, so spot 0 of a name is its first letter.)',
    code: 'import random\n\nstat = "receiving_yards"\nmax_tries = 1      # how many guesses you get: change it to 3\n\n' + GAME_LOOP,
    hints: ['Only one number changes: the <code>1</code> in the <code>max_tries</code> line near the top.', 'Line 4 should be: <code>max_tries = 3</code>'],
    check: async ({ q }) => {
      const mt = (await q('max_tries')), t = (await q('tries')), ans = esc(String((await q('answer'))));
      if (!(mt >= 3)) return { msg: `It was ${ans}. With <code>max_tries = ${esc(String(mt))}</code> you never see clues 2 and 3. Change it to 3 and play again: Python will pick a new secret player.` };
      if (!(t >= 1)) return { msg: 'The loop never asked you anything. Keep the <code>while</code> line as it was.' };
      return (await q('guess == answer')) ? { ok: true, msg: `TOUCHDOWN! ${ans} in ${t} ${t === 1 ? 'try' : 'tries'}. Random pick, while loop, input: you built a whole game. Run it again for a new player!` }
        : { ok: true, msg: `It was ${ans}. Tough one! The loop stopped because the tries ran out. Run it again: Python picks a new secret player every time.` }; } },
  { skill: 'game', kind: 'turn', data: true, task: '<b>Make it yours.</b> Turn it into a quiz about runners or quarterbacks: change <code>stat</code> to <code>"rushing_yards"</code> or <code>"passing_yards"</code>. The box makes a new top 10 for your stat, and shows all ten names at the end.',
    code: 'import random\n\nstat = "receiving_yards"    # change to "rushing_yards" or "passing_yards"\nmax_tries = 3\n\ntop = last.sort_values(stat, ascending=False).head(10)\ncards = top.to_dict("records")\n' + GAME_LOOP + '\n\nprint("The ten players were:", list(top["player_display_name"]))',
    hints: ['Change only the words inside the quotes on the <code>stat</code> line. Keep the quotes.', 'Like this: <code>stat = "rushing_yards"</code>'],
    check: async ({ q }) => {
      const stat = String((await q('stat'))), t = (await q('tries')), ans = esc(String((await q('answer'))));
      if (stat === 'receiving_yards') return { msg: `It was ${ans}. That was still the receivers quiz. Change <code>stat</code> to <code>"rushing_yards"</code> or <code>"passing_yards"</code>.` };
      if (!STATS.includes(stat)) return { msg: `<code>"${esc(stat)}"</code> is not a stat we can quiz on. Try <code>"rushing_yards"</code> or <code>"passing_yards"</code>.` };
      if (!(t >= 1)) return { msg: 'The loop never asked you anything. Keep <code>max_tries = 3</code>.' };
      return { ok: true, msg: ((await q('guess == answer')) ? `TOUCHDOWN! ${ans} it is. ` : `It was ${ans}. `) + 'Your own quiz, built from NFL stats. Challenge mom or dad: can they beat you?' }; } }
];

const REVIEW8 = [
  { skill: 'input', q: 'What does input( ) always hand back?', opts: ['a number', 'text', 'True or False'], a: 1,
    tips: ['Even when you type digits, <code>input( )</code> hands back text. To get a number, you wrap it in <code>int( )</code>.', '', '<code>input( )</code> hands back whatever you typed, as text. True or False comes from questions like <code>==</code> or <code>!=</code>.'],
    why: '<code>input( )</code> always hands back <b>text</b>, even if you type 4. That is why we wrap it in <code>int( )</code> when we want to do math.' },
  { skill: 'input', q: 'You type 5 in the answer box. What prints?', code: 'n = input("Number? ")\nprint(n + n)', opts: ['10', '55', 'a red error'], a: 1,
    tips: ['That would need numbers. But <code>input( )</code> hands back the text "5", and <code>+</code> glues text together.', '', 'No error. Python is happy to put two pieces of text together with <code>+</code>.'],
    why: '<code>n</code> holds the text "5", not the number 5. <code>+</code> glues text together, so "5" + "5" is "55".' },
  { skill: 'random', q: 'Which line lets Python pick one player from the list team?', opts: ['random.choice(team)', 'team.random()', 'pick(team)'], a: 0,
    tips: ['', 'A list does not have a <code>random</code> command. The picking command lives in the <code>random</code> toolbox, so the toolbox name comes first.', 'Python has no machine called <code>pick</code>, so this is a red error. The picking command is <code>choice</code>, from the <code>random</code> toolbox.'],
    why: 'The dot means "from that toolbox": from <code>random</code>, use <code>choice</code> on the list <code>team</code>. It pulls one name out of the hat.' },
  { skill: 'loops', q: 'How many numbers does this print?', code: 'downs = 1\nwhile downs <= 4:\n    print(downs)\n    downs = downs + 1', opts: ['3', '4', 'it never stops'], a: 1,
    tips: ['Close! <code>&lt;=</code> means "smaller, or the same", so the loop also runs when <code>downs</code> is 4.', '', 'It does stop. <code>downs = downs + 1</code> makes <code>downs</code> grow, and at 5 the question turns False.'],
    why: 'It prints 1, 2, 3 and 4. When <code>downs</code> reaches 5, <code>5 &lt;= 4</code> is False, so the loop stops. That is 4 numbers.' },
  { skill: 'loops', q: 'What does != ask?', opts: ['are these the same?', 'are these NOT the same?', 'is the left one bigger?'], a: 1,
    tips: ['That is <code>==</code>, with two equals signs. <code>!=</code> is its opposite.', '', 'That is <code>&gt;</code>. <code>!=</code> does not care which one is bigger, only whether they are different.'],
    why: '<code>!=</code> asks "are these NOT the same?" So <code>"Josh Allen" != "Joe Burrow"</code> is True, and <code>"Josh Allen" != "Josh Allen"</code> is False.' },
  { skill: 'game', q: 'Why does the quiz count the tries?', opts: ['so the loop always stops', 'to make Python faster', 'because input( ) needs a number'], a: 0,
    tips: ['', 'Counting does not make Python faster. The count is there so the loop has a way to end.', '<code>input( )</code> does not need a number. It just asks a question and hands back what you typed.'],
    why: 'If you never guess right, <code>guess != answer</code> stays True forever. <code>tries &lt; max_tries</code> turns False when the tries run out, so the loop always stops.' }
];

registerLab('nfl', 8, {
  title: 'Guess the Player',
  skills: SKILLS8, cells: LAB8, review: REVIEW8,
  data: ['player_stats_season.csv'],
});
})();

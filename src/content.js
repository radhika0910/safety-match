// Every word a player reads about a topic or label lives here.
// Writing rules: suggestive, never graphic. Dares stay flirty and clothed.

export const BRAND = { name: 'Safety Match', minAge: 21 };

const main = {
  id: 'main',
  name: 'The first box',
  intro: 'Fifteen things people rarely say out loud.',
  topics: [
    { id: 'blindfold', group: 'control', name: 'Blindfolds', line: "One of you can't see. The other is enjoying that far too much.", ask: 'How long have you been hiding this one?', tip: 'Sit or lie down first, and agree on a word that ends it.', dare: 'On your next call, close your eyes and let them describe where you both are.' },
    { id: 'praise', group: 'words', name: 'Being praised', line: "Told you're doing very well, by someone who means it.", ask: 'Which compliment would finish you off completely?', tip: 'Find out which words feel good, and which ones feel like a school report.', dare: 'Three compliments, straight to their face. No jokes allowed.' },
    { id: 'orders', group: 'control', name: 'Giving or taking orders', line: "Someone is in charge. It may not be who you'd expect.", ask: 'Which side of the order are you on?', tip: 'Decide who leads and what is off limits before you start.', dare: 'They choose what you wear tomorrow. All of it.' },
    { id: 'call', group: 'distance', name: 'Alone, together', line: "Same call, different cities, and nobody's roommate is home.", ask: 'What would make a late call feel less awkward?', tip: 'Lock the door. Never record, and never ask to.', dare: 'Dress for the next call like they paid for the ticket.' },
    { id: 'talk', group: 'words', name: 'Dirty talk', line: 'Saying it out loud without laughing. Mostly.', ask: 'Is it the words, or the voice?', tip: 'Swap a short list of words you love and words you hate.', dare: 'Read the last text they sent you in your best late-night voice.' },
    { id: 'tied', group: 'control', name: 'Tied hands', line: 'A ribbon, a tie, a very old dupatta.', ask: 'Would you rather do the knot or wear it?', tip: 'Never alone and never near the neck. Keep scissors within reach.', dare: 'Hands behind your back for the next three minutes. No cheating.' },
    { id: 'waiting', group: 'control', name: 'Being made to wait', line: "You could have it now. They've decided you won't.", ask: 'How long before you start begging?', tip: 'Waiting is fun when both of you know it is a game.', dare: 'Start a secret. Tell them the ending tomorrow.' },
    { id: 'strangers', group: 'words', name: 'Playing strangers', line: "You've never met. You have excellent chemistry.", ask: 'Who would you be for one night?', tip: 'Pick a signal that means you are both yourselves again.', dare: 'Introduce yourself as someone with a far better job.' },
    { id: 'wax', group: 'senses', name: 'Candle wax', line: 'Warm drops and held breath. Buy the proper candle.', ask: 'Is it the warmth, or the not knowing when?', tip: 'Use only low-heat body candles, and test on your own arm first.', dare: 'Have your next call by candlelight. The normal kind.' },
    { id: 'straightface', group: 'distance', name: 'Keeping a straight face', line: 'One of you is reading a recipe. The other is not helping.', ask: 'Who breaks first? Be honest.', tip: 'Never while driving, cooking or working.', dare: 'Read a biryani recipe aloud while they try to make you laugh.' },
    { id: 'toys', group: 'senses', name: 'Toys', line: 'Batteries sold separately.', ask: 'Would you pick one together, or be surprised?', tip: 'Buy body-safe materials and clean them every time.', dare: 'Each name a price limit at the same time, on three.' },
    { id: 'marks', group: 'senses', name: 'Leaving marks', line: 'The reason someone owns a turtleneck in May.', ask: 'Somewhere visible, or somewhere only you know?', tip: "Ask where is fine. Somebody has office tomorrow.", dare: 'Draw a tiny heart on yourself where only they will know to look.' },
    { id: 'third', group: 'fantasy', name: 'A third person', line: 'Talking about it counts. Nobody has to text anyone.', ask: 'Is this a fantasy to talk about, or something more?', tip: "A shared fantasy isn't a plan. Agree on which one this is.", dare: 'Invent a fake celebrity you would both fall for.' },
    { id: 'cuckold', group: 'fantasy', name: 'Cuckolding', line: 'The idea of them with someone else, and you liking it.', ask: 'Which part gets you: hearing it, picturing it, or the jealousy?', tip: 'Start with words only. Stop if it begins to hurt.', dare: 'Tell them about the last time you were secretly jealous.' },
    { id: 'shower', group: 'fantasy', name: 'Golden showers', line: 'Yes, that. Answer honestly, nobody is looking.', ask: 'Curious, or very sure?', tip: "Talk it through first, and either of you can drop it at any time.", dare: 'Both name the strangest thing you have ever searched. Same time.' },
  ],
};

const friday = [
  {
    id: 'reunion', name: 'The Reunion Box', intro: 'Five things for when you are finally in the same city.',
    topics: [
      { id: 'cancel', name: 'Cancel the whole first day', line: 'No family, no friends, no "quick" errands.', ask: 'What is the first thing we do with the door shut?', dare: 'Block the date in your calendar right now. Title it "dentist".' },
      { id: 'sign', name: 'An airport sign', line: 'With the nickname you swore nobody would see.', ask: 'Which nickname goes on it?', dare: 'Draw the sign tonight and send a photo.' },
      { id: 'nophone', name: 'One day, no phones', line: 'The thing that kept you together goes in a drawer.', ask: 'Who cracks first?', dare: 'Practise. Ten minutes on call without looking at anything else.' },
      { id: 'matching', name: 'Matching outfits', line: 'Ironically at first. Then not at all.', ask: 'Subtle matching, or airport-couple matching?', dare: 'Both wear the same colour tomorrow without telling anyone.' },
      { id: 'friends', name: 'Meeting the friends', line: 'They know everything about you already.', ask: 'What have you told them about me?', dare: 'Send the group photo and explain each person in one word.' },
    ],
  },
  {
    id: 'bad', name: 'The Bad Ideas Box', intro: 'Five plans your sensible friend would veto.',
    topics: [
      { id: 'outfits', name: 'They dress you for a week', line: 'Seven days. No appeals.', ask: 'What would you make me wear first?', dare: 'They choose your outfit for tomorrow.' },
      { id: 'voicenotes', name: 'Voice notes only', line: 'A full day with no typing. Think of the office.', ask: 'What would you miss most about texting?', dare: 'Your next ten replies are voice notes.' },
      { id: 'midnight', name: 'Midnight chai, no plan', line: "You're in slippers. It's happening.", ask: 'Where do we end up?', dare: 'Next late night, both go and get chai while on call.' },
      { id: 'playlist', name: 'Swap playlists for a week', line: 'Yes, including the embarrassing one.', ask: 'Which song are you afraid I will find?', dare: 'Send your most-played song. No explanation.' },
      { id: 'coin', name: 'A coin decides everything', line: 'Dinner, film, who says sorry.', ask: 'What would you never leave to a coin?', dare: 'Flip for who plans the next date.' },
    ],
  },
  {
    id: 'soft', name: 'The Soft Box', intro: 'Five things you would deny wanting in public.',
    topics: [
      { id: 'sleepcall', name: 'Falling asleep on call', line: 'One of you snores. Both of you know who.', ask: 'What do you like about it?', dare: 'Tonight, nobody hangs up first.' },
      { id: 'letters', name: 'Letters by post', line: 'Handwriting, stamps, eleven days of suspense.', ask: 'What would you write that you would never text?', dare: 'Write three lines by hand and post them this week.' },
      { id: 'spoon', name: 'Being the little spoon', line: 'Height is not relevant here.', ask: 'Are you big spoon by choice?', dare: 'Say what you miss most about sharing a bed.' },
      { id: 'kitchen', name: 'Slow dancing in the kitchen', line: 'Socks on. Pressure cooker for percussion.', ask: 'Which song?', dare: 'Pick the song now and save it for next time.' },
      { id: 'cooked', name: 'Being cooked for', line: 'Not ordered for. Cooked for.', ask: 'What is the meal that fixes you?', dare: 'Cook the same thing on call this week.' },
    ],
  },
  {
    id: 'bold', name: 'The Bold Box', intro: 'Five small acts of courage.',
    topics: [
      { id: 'first', name: 'Saying the thing first', line: 'No "hmm nothing". The actual thing.', ask: 'What have you almost said this month?', dare: 'Say one true thing you usually turn into a joke.' },
      { id: 'cafe', name: 'A secret text in a crowded café', line: 'Straight face. Full eye contact with the waiter.', ask: 'What would make you blush in public?', dare: 'Text them one line next time they are somewhere boring.' },
      { id: 'dressup', name: 'Dressing up for a call', line: 'Proper trousers and everything.', ask: 'What should I wear?', dare: 'Next call is a date. Dress like it.' },
      { id: 'truths', name: 'One night of only truths', line: 'No skipping, no "depends".', ask: 'Which question are you hoping I skip?', dare: 'Ask one question you have been avoiding.' },
      { id: 'decides', name: 'One person plans it all', line: 'The other says yes to a whole weekend.', ask: 'Who should go first?', dare: 'Plan two hours of their Sunday. They only find out on the day.' },
    ],
  },
];

export const PACKS = Object.fromEntries([main, ...friday].map((p) => [p.id, p]));
export const FRIDAY_IDS = friday.map((p) => p.id);

// Collectible labels. `lines` is how the name breaks on the printed label.
export const LABELS = {
  menaces: { lines: ['The Polite', 'Menaces'], blurb: 'Please and thank you, right up until the door closes.', bg: 'vermilion', sun: 'marigold', art: 'paper' },
  talk: { lines: ['All Talk,', 'Great Talk'], blurb: 'Your phone bill is a love story.', bg: 'peacock', sun: 'pink', art: 'paper' },
  burners: { lines: ['The Slow', 'Burners'], blurb: 'In no hurry. Neighbours are concerned.', bg: 'ink', sun: 'vermilion', art: 'marigold' },
  zones: { lines: ['Trouble in', 'Two Cities'], blurb: 'Distance did not help. Distance made it worse.', bg: 'marigold', sun: 'paper', art: 'ink' },
  groupchat: { lines: ["Don't Tell the", 'Group Chat'], blurb: 'Nobody will hear it from us.', bg: 'pink', sun: 'vermilion', art: 'paper' },
  cats: { lines: ['Two Curious', 'Cats'], blurb: "You haven't decided anything. You've just moved closer.", bg: 'peacock', sun: 'marigold', art: 'ink' },
  weird: { lines: ['The Same Kind', 'of Weird'], blurb: 'Statistically unlikely. Congratulations.', bg: 'marigold', sun: 'vermilion', art: 'paper' },
  hazard: { lines: ['Absolute', 'Fire Hazard'], blurb: 'Please read the safety tips. Twice.', bg: 'vermilion', sun: 'ink', art: 'marigold' },
  monsoon: { lines: ['The Late', 'Monsoon'], blurb: 'Nothing lit tonight. Damp matches dry. Try Friday’s box.', bg: 'peacock', sun: 'paper', art: 'ink' },
  reunion: { lines: ['The Reunion', 'Box'], blurb: 'Somebody book the train.', bg: 'pink', sun: 'paper', art: 'peacock', friday: true },
  bad: { lines: ['The Bad', 'Ideas Box'], blurb: 'We take no responsibility.', bg: 'ink', sun: 'marigold', art: 'paper', friday: true },
  soft: { lines: ['The Soft', 'Box'], blurb: 'Your secret is safe. You big baby.', bg: 'marigold', sun: 'pink', art: 'paper', friday: true },
  bold: { lines: ['The Bold', 'Box'], blurb: 'Look at you, saying things.', bg: 'vermilion', sun: 'paper', art: 'ink', friday: true },
};

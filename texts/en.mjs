// Everything the site says in English. Every language has a file like this one, with the same parts in the same order.
// terms is the one terms and privacy page, for the site and every game: change it, and its date, in all the languages
// whenever a game starts to store or send something new. The contact comes from CONTACT_NAME and CONTACT_EMAIL on Railway.
export const site = {
  lang: 'Language',
  title: 'You+3: free browser games to play with friends',
  desc: 'Free multiplayer games with no ads that open in your browser: kart racing, strategy, a board game and card games. Send a link to up to three friends, and AI takes the empty seats.',
  h2: 'Free browser games for you and up to three friends',
  intro: 'Pick a game, send your friends the link and play. Nothing to download, no ads and no account needed. If someone is missing, AI takes the empty seat, so two or three of you can still play a full game.',
  more: 'How to play',
  play: 'Play',
  back: 'All games',
  how: 'How it works',
  faq: 'Questions',
  others: 'More games for four',
  q: [
    ['How do I play with friends?', 'Open a game, choose to play with friends and send them the link it gives you. They open it in their own browser, and up to four people can play.'],
    ['Can I play alone?', 'Yes. AI fills all the other seats.'],
    ['Do I need an account, or to install anything?', 'No. The games open in the browser. Bairro Kart has an optional sign-in, to edit your own tracks on more than one device.'],
    ['Do they cost anything, or show ads?', 'No. All the games are free, with no ads.'],
    ['Do you ask for personal data?', 'No. You can play without telling us who you are, and the games use no cookies. Your language, nickname and sound levels stay in your browser, where all the games share them. There is one optional exception: in Bairro Kart you can sign in with your email, only to edit your tracks on more than one device. Bairro Kart also counts visits and races as anonymous daily totals, which you can turn off in Settings. The details for every game are in Terms and privacy, at the bottom of this page.'],
  ],
};

export const games = {
  kart: {
    genre: 'Racing',
    title: 'Bairro Kart: free kart racing game on real streets, with your own tracks',
    desc: 'Draw a track on the map of your own neighbourhood and race karts through it with up to three friends. Free and ad-free, in the browser.',
    h1: 'Kart racing on the streets you know',
    short: 'Draw a track on the map of your own neighbourhood and race it with friends.',
    lead: 'Bairro Kart turns real streets into kart tracks. Start at Rossio, the square in the centre of Lisbon, then find your own street on the map and build a track around it.',
    parts: [
      ['Make a track from your street', 'Search for a street and tap along the roads until you close the loop, from 400 m to 5 km. Mark the places that matter, such as your café or the park. The game builds the track, with its buildings, in a few minutes.'],
      ['Make it look like home', 'Walk around your track and tap any building to change its colours, floors, windows, balconies or sign.'],
      ['Race', 'Four karts per race. Drift through the corners for a boost, and pick up pastéis de nata to go faster. Your driver is a sardine, a rooster, a pigeon or a pot of basil.'],
      ['Bring friends', 'Open a room and send the link to up to three friends. AI drives the empty karts.'],
    ],
    q: [
      ['Can I race in any city?', 'Tracks are built from OpenStreetMap, so you can look for your street anywhere on the map. How much detail the buildings have depends on what has been mapped there.'],
      ['Who can see my track?', 'Only you, until you share its link or put it on the public list.'],
      ['Does it work on a phone?', 'Yes. Turn it sideways to race. On a computer you play with the keyboard.'],
    ],
  },
  nullfront: {
    genre: 'Real-time strategy',
    title: 'Nullfront: free real-time strategy (RTS) game in your browser',
    desc: 'A classic base-building RTS that runs in the browser. Four armies of machines, for one to four players, against AI or friends. Free, no ads, no download.',
    h1: 'A real-time strategy game that runs in your browser',
    short: 'Build a base, harvest Nullite and command an army of machines.',
    lead: 'It is 2030. A new material, Nullite, has made nuclear warheads useless, and war has come back, fought by machines. Build a base in a frozen port, harvest Nullite and destroy every enemy Command Core.',
    parts: [
      ['Four different armies', 'The Meridian Accord has few but clever machines that repair each other. The Boreal Directorate brings heavy armour and rockets. The Atlantic Federation is expensive, with the longest reach. The Yangtze Concord is cheap, fast and strongest in groups.'],
      ['Signal decides battles', 'Beyond the edge of your signal, units fire more slowly and orders arrive late. Push the line forward with towers and drones, or jam the enemy’s.'],
      ['Alone or with friends', 'Two to four armies fight, and everyone fights everyone. Play against AI on three levels, or send a link to up to three friends.'],
    ],
    q: [
      ['Is there a tutorial?', 'Yes. The game guides you through your first battle, and How to play explains the rest.'],
      ['What do I need to play?', 'A laptop or desktop computer with a mouse, and a recent browser. It is not made for phones.'],
      ['What if someone loses the connection?', 'They can return to the battle from the first screen, or with the same link. A battle against AI also waits for you if you close the page.'],
    ],
  },
  blockrush: {
    genre: 'Board game',
    title: 'Blockrush: free online property board game where everyone plays at once',
    desc: 'Buy streets, build houses and trade with friends in an online board game with no waiting for turns. For one to four players, free and ad-free in the browser.',
    h1: 'The property board game with no waiting for your turn',
    short: 'Buy, build and trade on a 3D board. Everyone rolls at the same time.',
    lead: 'In Blockrush, everyone rolls the dice, moves and pays at the same time. You buy streets, build houses, collect rent and make deals, without watching three other people take their turns first.',
    parts: [
      ['Everyone at once', 'Each round, all four players roll and settle up together. If two of you want the same street, sealed bids decide who gets it. Prefer to take turns? Choose the Classic mode.'],
      ['Deals against the clock', 'Between rolls there is time to trade streets and money, build and mortgage. Offers can be answered with counter-offers.'],
      ['Your own streets and money', 'Friends in different countries share one board, but each sees streets, currency and language from home. The game speaks six languages.'],
      ['A table for four', 'Open a table and send the invitation to up to three friends. AI takes the empty chairs.'],
    ],
    q: [
      ['Is it like Monopoly?', 'In part. You also buy streets, build houses and collect rent, but here everyone rolls and plays at the same time. Blockrush is an independent game. Monopoly is a trademark of Hasbro, which has no connection with Blockrush.'],
      ['How long does a game take?', 'You choose the number of rounds before you start, or play until one player is left.'],
      ['Does it work on a phone?', 'Yes. Turn it sideways when the game starts.'],
      ['What if someone has to leave?', 'You can leave at any time. AI plays for you, and you can come back.'],
    ],
  },
  speedyeights: {
    genre: 'Card game',
    title: 'Speedy Eights: free online card game where everyone plays at once',
    desc: 'A card game in the Crazy Eights family with no waiting for your turn: all four players pick a card at the same time. Free and ad-free, in the browser.',
    h1: 'The card game where all four of you play at once',
    short: 'Match the colour or the symbol and empty your hand. Everyone picks a card at the same time.',
    lead: 'Speedy Eights belongs to the Crazy Eights family, but nobody waits for a turn. All four players choose a card, the cards are turned over together, and one of them becomes the card to match next.',
    parts: [
      ['Pick a card together', 'You have 15 seconds to choose a card with the same colour or symbol as the one on the table. If you have none, you draw one, and it is played straight away if it fits.'],
      ['Follow the flag', 'A flag shows whose card goes on top for the next round. Skip and Reverse change where it goes, and an 8 or a +4 lets you choose the colour.'],
      ['Watch out for +2 and +4', 'They add up and land on the next player who did not play one. When you are down to one card, call “Last card!” in time, or draw two.'],
      ['A table for four', 'Open a table and send the invitation to up to three friends. AI takes the empty seats.'],
    ],
    q: [
      ['Is it like UNO?', 'Yes, both come from the Crazy Eights family: you match the colour or the symbol, and there are Skip, Reverse, +2 and +4 cards. The difference is that everyone picks a card at the same time. Speedy Eights is an independent game. UNO is a trademark of Mattel, which has no connection with it.'],
      ['Can we play in turns instead?', 'Yes. Choose the Classic mode at the table, and you play one at a time.'],
      ['How long does a game take?', 'You choose 1, 3, 5 or 10 hands before you start. If first place is tied, there is one more.'],
      ['Does it work on a phone?', 'Yes. Turn it sideways when the game starts.'],
      ['What if someone loses the connection?', 'The game goes on without them on autopilot, and they can take their seat back.'],
    ],
  },
  cards: {
    genre: 'Card game',
    title: 'Last Trick: play Sueca, Hearts and King online, free, for up to four',
    desc: 'Play Sueca, Hearts and King online with up to three friends, by the traditional rules. AI takes the empty seats. Free and ad-free, in the browser.',
    h1: 'Three classic card games at one table',
    short: 'Sueca, Hearts and Portuguese King by the traditional rules, round one table.',
    lead: 'Last Trick lets you sit down once and play Sueca, Hearts or King. All three are trick-taking games for four, with the rules people know from home, and you can change game without anyone leaving the table.',
    parts: [
      ['Sueca', 'Portugal’s favourite partnership game: two against two, with 40 cards and a trump suit. The pair with more than 60 of the 120 points wins the hand, and the first pair to 4 games wins.'],
      ['Hearts', 'Avoid the hearts and, above all, the queen of spades, which costs 13. Or take them all and give the other three 26 each. You choose 1, 4 or 10 hands.'],
      ['King', 'Ten hands, as it is played in Portugal: six in which you lose points for tricks, hearts, kings and jacks, queens, the king of hearts and the last two tricks, then four auctions, for positives or negatives.'],
      ['A table for four', 'Open a table and send the invitation to up to three friends. Two friends sit opposite each other, so in Sueca they are partners. AI takes the empty seats.'],
    ],
    q: [
      ['Do I need to know the rules?', 'No. Each game has a How to play page, and the table only lets you play cards that are allowed.'],
      ['Can I play Sueca alone?', 'Yes. AI plays as your partner and as both opponents.'],
      ['Does it work on a phone?', 'Yes. Turn it sideways when the game starts.'],
      ['What if someone loses the connection?', 'The game goes on with that seat on autopilot, and they can take it back.'],
    ],
  },
};

export const terms = {
  title: 'Terms and privacy · You+3',
  h1: 'Terms and privacy',
  desc: 'The terms of use and the privacy notice of youplus3.com and all its games, on one page.',
  date: 'Last updated: 31 December 2026',
  lead: 'One page for youplus3.com and all its games. What is different in a game is in the part with its name.',
  who: 'Who runs the site and the games',
  none: 'Contact details will be added here shortly.',
  contact: 'Contact',
  parts: [
    ['terms', 'Terms of use', `<h3>What this is</h3><p>You+3 is a set of free games: Bairro Kart, Nullfront, Blockrush, Speedy Eights and Last Trick (Sueca, Hearts and King). It is a personal project, not a company product, and it has no link with the makers of any other board or card game. By playing, you accept these terms. If you do not agree with them, please do not use the games.</p>
<h3>Money and points are pretend</h3><p>What you win, buy or sell exists only in the games. It has no value, cannot be exchanged for anything, and nobody will ever ask you to pay.</p>
<h3>Please do not</h3><ul><li>use a nickname that insults, threatens or points out somebody, or pretend to be another person;</li><li>try to break a game, get into other people’s games or overload the servers;</li><li>change a game to gain an advantage over people who have not agreed to it;</li><li>use the links of games to bother anyone.</li></ul>
<h3>What we may do</h3><p>We may close games and tables that break these rules, limit how many are open, block use that does harm, and change or close any of the games.</p>
<h3>No guarantees</h3><p>The games are offered as they are. We cannot promise that they will always work. A game in progress can be lost if the server restarts, for example when a new version is published. Nothing here takes away rights the law gives you.</p>
<h3>Law</h3><p>Portuguese law applies. If you live in another country of the European Union, you also keep the consumer protection of that country.</p>`],
    ['privacy', 'Privacy', `<h3>In short</h3><p>No adverts, no cookies, no selling of data. You can play every game without an account and without telling us who you are. Only Bairro Kart has an optional sign-in by email, and only Bairro Kart counts how much it is used, as totals that identify nobody.</p>
<h3>What is kept in every game</h3><ul><li><b>On your device, shared by all the games:</b> your language, your nickname if you choose one, and the levels of music and effects. Your browser keeps them for youplus3.com and for each game you open, so that you choose only once. They are not sent to us, except the nickname when you play with other people.</li><li><b>On your device, in each game:</b> its own settings, and random keys that give you back your seat or your tracks. Unless a game says otherwise below, all of this stays until you clear the browser’s data.</li></ul>
<h3>Service that all the games depend on</h3><p><b>Railway</b> runs the servers, in the Netherlands. It keeps technical records of visits, which include internet (IP) addresses. Railway is based in the United States, so some data may also be handled there, under the terms it offers for data from the European Union. Bairro Kart and Nullfront also use other services, listed below.</p>
<h3>Why we may use this data</h3><p>To give you what you ask for: a game, alone or with others. And because we have a legitimate interest in keeping the games safe, working and free from abuse and, in Bairro Kart, in knowing how much it is used.</p>
<h3>Your rights</h3><ul><li><b>To delete what is on your device:</b> clear the data of youplus3.com and of the game’s site in your browser.</li><li>You can ask us for a copy of your data, ask us to correct or delete it, object to its use or ask any question. Outside Bairro Kart there are no accounts, so we usually hold nothing that we could link to you.</li><li>If you are not happy with the answer, you can complain to the Portuguese data protection authority, <a href="https://www.cnpd.pt" rel="noopener">CNPD</a>, or to the one in your country.</li></ul>
<h3>Children</h3><p>If you are under 13, ask a parent or guardian before you play with other people, sign in with an email or create tracks, and do not use your real name.</p>
<h3>Changes</h3><p>If something important changes, we will update this page and its date.</p>`],
    ['kart', 'Bairro Kart', `<h3>Your tracks</h3><p>What you create stays yours. You allow us to store it, build the 3D track from it and show it to the people you share it with, or to everyone if you put it in the public list. That permission ends when you delete the track.</p><p>Please do not use names or signs that insult, threaten or point out a private person, or that reveal where somebody else lives. Do not send photos you have no right to use, or that show people close up.</p><p>We may hide or delete tracks that break these rules, and limit how much each player can create. A public or shared track is hidden when several people report it. We cannot promise that your tracks will never be lost.</p>
<h3>Real streets, drawn streets</h3><p>The streets and buildings come from a public map and from what players add. They can be wrong or out of date. Never use the game to find your way or to decide how to drive. Shop and place names are there only so that you recognise the street: they do not mean those businesses support the game.</p>
<h3>What is kept, and for how long</h3><ul><li><b>On your device:</b> a random key that tells the game which tracks are yours, and your settings, best times, unfinished drafts and the race you left halfway.</li><li><b>Your tracks:</b> the route, the places you mark, their names and looks. We keep them until you delete the track.</li><li><b>If you sign in:</b> a scrambled version of your email to recognise you, a hint such as r•••@mail.com, your nickname and the devices you are signed in on. A device is signed out after a year without use. We do not store the full address.</li><li><b>Sign-in codes:</b> they work for 10 minutes. To stop abuse, we keep a scrambled version of the email and of the IP address for about a day.</li><li><b>Photos of buildings:</b> made smaller on your device, which also removes the location saved in the file. We delete them once the track is built, normally within a day.</li><li><b>Limits against abuse:</b> when you build a track, a scrambled version of your IP address for about a day. When you report a track, until that track is deleted.</li><li><b>Races with friends:</b> your nickname and the position of your kart pass through the server and are not stored. If the connection drops, the server holds your place for 90 seconds, and a random key in your browser gives it back to you.</li><li><b>Usage totals:</b> how many people played each day, how many races were started and finished, on which public tracks and on what kind of device. Your browser remembers when you last played and how many days and races you had this month, and only tells us “one more”. That message carries no name, email or player key, and we store only the daily totals, for two years. You can turn it off in Settings, Count my visits. It is off from the start if your browser asks not to be tracked.</li></ul>
<h3>Who can see your tracks</h3><p>Only people with the link, unless you put the track in the public list. They see the route and the names you give to places. Places marked as Home appear to others only as a star, but the route itself can still suggest where you live: do not start it at your door if that worries you.</p>
<h3>Other services</h3><ul><li><b>Resend</b> sends the email with the sign-in code, so it receives your address.</li><li><b>OpenStreetMap</b> supplies the map. In the track editor your browser loads the map pictures straight from its servers, which therefore see your IP address. The searches you type go through our server, without your address.</li><li><b>Google Gemini</b> reads photos of buildings, at the moment only for the person who runs the game. Before that, our server covers people and vehicles in grey. Everybody else’s photos are read on our own server, only for their colours.</li></ul><p>Resend and Google are also based in the United States, so some data may be handled there, under the terms they offer for data from the European Union.</p>
<h3>To see, correct or delete</h3><ul><li>You can see and correct your data in the game itself.</li><li><b>A track:</b> Tracks, Manage, Delete track.</li><li><b>Your account:</b> Settings, My account, Remove my email. Your tracks then stay only on that device: delete them first if you do not want them kept.</li></ul>`],
    ['nullfront', 'Nullfront', `<h3>A made-up war</h3><p>The game is set in an invented 2030. Its armies, machines and events are fictional. Some armies take loose inspiration from real parts of the world, but they do not stand for any country, government or people, and the game takes no side in any real conflict. Only machines fight in it.</p>
<h3>Playing with friends shows your IP address</h3><p>Your browser connects directly to your friends’ browsers, so the people in a battle can find out each other’s IP address. It shows roughly where you are and who your internet provider is. Only play with people you trust with that.</p><p>Where a direct connection is not possible, the orders pass through our server, which does not store them. There is no chat. The others see your nickname, if you chose one.</p>
<h3>What is kept, and for how long</h3><ul><li><b>In your browser:</b> your settings, such as graphics and the army you last chose, and the orders of a battle against AI that you have not finished, so that you can go back to it.</li><li><b>In your browser, when you play with friends:</b> a random key that lets you return to your place in the battle. The game deletes it when you leave the battle.</li><li><b>On the server, when you play with friends:</b> the code of the battle and those random keys, only in memory. Your nickname goes to the other players and is not kept. The code and the keys are deleted about ten minutes after everyone has left.</li><li><b>Battles against AI</b> run entirely in your browser. Nothing about them is sent to us.</li></ul>
<h3>Other services</h3><p><b>Google and Cloudflare</b> help the browsers find each other when you play with friends. For that, their servers see your IP address. They are not contacted when you play against AI. Both are based in the United States, so some data may also be handled there.</p>`],
    ['tables', 'Blockrush, Speedy Eights and Last Trick', `<h3>What is kept, and for how long</h3><ul><li><b>On your device:</b> which tips you have seen, and a random key for each table you sat at, so that you get your seat back if the connection drops. In Blockrush, also your country. The nickname does not have to be your real name.</li><li><b>During a game:</b> your nickname, moves and quick messages, and in Blockrush your country, pass through the server, which keeps them only in memory. The table is erased about 45 minutes after the last person leaves, or when the server restarts. We keep no history of games.</li></ul>
<h3>Who can see it</h3><p>The people at your table see all of that. Anyone with the table’s link can sit down until the game starts, so share it only with those you want to play with.</p>
<h3>Your country and real streets, in Blockrush</h3><p>The game works out your country from the time zone of your device. We do not use GPS or look up your internet address, and you can change it. Streets and stations are there so that you recognise your country. The prices and exchange rates are invented, and the names do not mean that any city, company or person supports the game.</p>`],
  ],
};

/*
 * Story data for "Christopher Street, 1969".
 *
 * Rules used when writing this file:
 *  - Anything a REAL person says is a quotation (see QUOTES) and nothing else.
 *  - Real people only appear where sources place them. What the fictional
 *    player does with them is invented.
 *  - Paragraphs may be a string, or { if: 'flag', t: 'text' } / { ifNot: 'flag', t: 'text' }
 *    which only shows when a flag is set (or not set). {name} is the player's name.
 *  - A scene's "image" is a key into IMAGES. Missing image files are hidden automatically.
 */
window.STORY = (function () {
  'use strict';

  /* ---------- Quotations (checked against the sources listed in index.html) ---------- */
  var Q = {
    police: {
      t: 'Police! We\u2019re taking the place!',
      who: 'Police announcement as officers entered, about 1:20 a.m., June 28, 1969'
    },
    fader: {
      t: 'Things happened so fast you kind of got caught not knowing. All of a sudden there were police there and we were told to all get in lines and to have our identification ready to be led out of the bar.',
      who: 'Michael Fader, patron inside the bar'
    },
    white: {
      t: 'Everyone\u2019s restless, angry, and high-spirited. No one has a slogan, no one even has an attitude, but something\u2019s brewing.',
      who: 'Edmund White, who was passing by'
    },
    woman: {
      t: 'Why don\u2019t you guys do something?',
      who: 'A woman being forced into the patrol wagon, as remembered by bystanders. Her identity is uncertain.'
    },
    payoff: {
      t: 'Let\u2019s pay them off!',
      who: 'A voice in the crowd, answering someone who said the bar was raided because \u201cthey didn\u2019t pay off the cops\u201d'
    },
    vanronk: {
      t: 'As far as I was concerned, anybody who\u2019d stand against the cops was all right with me and that\u2019s why I stayed in \u2026 Every time you turned around the cops were pulling some outrage or another.',
      who: 'Dave Van Ronk, folk singer'
    },
    mattachine: {
      t: '[The Stonewall] catered largely to a group of people who are not welcome in, or cannot afford, other places of homosexual social gathering \u2026 The Stonewall became home to these kids. When it was raided, they fought for it.',
      who: 'Mattachine Society newsletter, one month later'
    },
    nichols: {
      t: 'massive crowds of angry protesters chased [the police] for blocks screaming, \u2018Catch them!\u2019',
      who: 'Jack Nichols and Lige Clarke, in their column in Screw'
    },
    truscott: {
      t: 'A stagnant situation there brought on some gay tomfoolery in the form of a chorus line facing the line of helmeted and club-carrying cops. Just as the line got into a full kick routine, the TPF advanced again and cleared the crowd of screaming gay power[-]ites down Christopher to Seventh Avenue.',
      who: 'Lucian Truscott IV, The Village Voice'
    },
    kicker: {
      t: 'I just can\u2019t ever get that one sight out of my mind. A kick line.',
      who: 'A participant, remembering how the police responded'
    },
    aftermath: {
      t: 'There was a certain beauty in the aftermath of the riot \u2026 It was obvious, at least to me, that a lot of people really were gay and, you know, this was our street.',
      who: 'A witness'
    },
    peephole: {
      t: 'From going to places where you had to knock on a door and speak to someone through a peephole in order to get in. We were in the streets.',
      who: 'A witness, on the days after the riot'
    },
    leaflet: {
      t: 'Get the Mafia and the Cops out of Gay Bars.',
      who: 'Headline of the leaflet printed by Craig Rodwell and Fred Sargeant'
    },
    ginsberg: {
      t: 'Gay power! It\u2019s about time we did something to assert ourselves.',
      who: 'Allen Ginsberg, after learning of the riot'
    },
    ginsberg2: {
      t: 'You know, the guys there were so beautiful \u2014 they\u2019ve lost that wounded look that [gay men] all had 10 years ago.',
      who: 'Allen Ginsberg, walking home from the Stonewall (a slur in the original is replaced with brackets)'
    },
    wicker: {
      t: 'screaming queens forming chorus lines and kicking went against everything that I wanted people to think about homosexuals \u2026 that we were a bunch of drag queens in the Village acting disorderly and tacky and cheap.',
      who: 'Randy Wicker, activist who had picketed the White House in 1965'
    },
    vincenz: {
      t: 'It was clear that things were changing. People who had felt oppressed now felt empowered.',
      who: 'Lilli Vincenz, participant in the July demonstration'
    },
    kameny: {
      t: 'None of that! None of that!',
      who: 'Frank Kameny, to two women who spontaneously held hands'
    }
  };

  /* ---------- Images (all files are in /images; licenses are shown under each picture) ---------- */
  var COMMONS = 'https://commons.wikimedia.org/wiki/File:';
  var IMAGES = {
    stonewall2016: {
      src: 'images/stonewall-2016.jpg',
      alt: 'The Stonewall Inn on Christopher Street with Pride flags hanging out front.',
      caption: 'The Stonewall Inn today, photographed on Pride weekend, 2016. The site is now part of Stonewall National Monument.',
      credit: 'Photo by Rhododendrites, CC BY-SA 4.0',
      page: 'Stonewall Inn 6 pride weekend 2016.jpg'
    },
    stonewallToday: {
      src: 'images/stonewall-today.jpg',
      alt: 'The street front of the Stonewall Inn, a brick building with a neon sign.',
      caption: 'The Stonewall Inn at 53 Christopher Street, photographed in 2012. The building has changed since 1969, when the windows were covered with plywood.',
      credit: 'Photo by Ken Lund, CC BY-SA 2.0',
      page: 'Stonewall Inn, Greenwich Village, Manhattan, New York (7237728926).jpg'
    },
    layout: {
      src: 'images/layout.png',
      alt: 'Floor plan of the Stonewall Inn in 1969 showing the entrance lobby, coat check, two dance floors, two bars, an office and toilets.',
      caption: 'Floor plan of the Stonewall Inn in 1969, redrawn from David Carter\u2019s book Stonewall (2004). Everyone entered through the lobby on Christopher Street.',
      credit: 'Diagram by Moni3 and ecelan, CC BY-SA 3.0',
      page: 'Layout of the Stonewall Inn 1969-en.svg'
    },
    park: {
      src: 'images/park.jpg',
      alt: 'Christopher Park, a small fenced park with trees, in front of the Stonewall Inn.',
      caption: 'Christopher Park today, photographed in 2025. It faces the Stonewall Inn and is part of Stonewall National Monument.',
      credit: 'Photo by TheCatalyst31, CC BY-SA 4.0',
      page: 'Christopher Park, Stonewall National Monument, October 2025.jpg'
    },
    vanronk: {
      src: 'images/vanronk.jpg',
      alt: 'Dave Van Ronk, a bearded man in glasses, singing and playing guitar on stage.',
      caption: 'Dave Van Ronk performing at the Philadelphia Folk Festival in 1968, a year before Stonewall.',
      credit: 'Photo by Jack Mancini, CC BY-SA 4.0',
      page: 'Dave Van Ronk.jpg'
    },
    marsha: {
      src: 'images/marsha-rivera-1973.jpg',
      alt: 'Colored-pencil drawing of Marsha P. Johnson, Joseph Ratanski and Sylvia Rivera walking in a parade past a banner and an American flag.',
      caption: 'A colored-pencil drawing of Marsha P. Johnson (left), Joseph Ratanski and Sylvia Rivera marching in the 1973 New York Pride Parade. This is an artist\u2019s drawing, not a photograph.',
      credit: 'Drawing by Gary LeGault, CC BY-SA 4.0',
      page: 'Marsha P. Johnson, Joseph Ratanski and Sylvia Rivera in the 1973 NYC Gay Pride Parade by Gary LeGault.jpg'
    },
    bookshop: {
      src: 'images/bookshop.jpg',
      alt: 'A 1968 magazine ad for the Oscar Wilde Memorial Bookshop showing two young men behind a counter with two small dogs.',
      caption: 'A 1968 ad for the Oscar Wilde Memorial Bookshop, 291 Mercer Street. The owners, Fred Sargeant (left) and Craig Rodwell, are in the photo.',
      credit: 'Ad by Craig Rodwell. Public domain',
      page: 'Oscar Wilde Memorial Bookshop Advertisement.jpg'
    },
    leaflet: {
      src: 'images/leaflet-excerpt.jpg',
      alt: 'A typed leaflet headed Get the Mafia and the Cops out of Gay Bars, followed by three numbered demands.',
      caption: 'The leaflet handed out the morning after the first night, issued by the Homophile Youth Movement (HYMN), Craig Rodwell\u2019s group. This excerpt shows the headline and the three demands. The middle of the leaflet is left out here.',
      credit: 'Leaflet, 1969. Public domain',
      page: 'Get The Mafia and The Cops Out of Gay Bars.jpg'
    },
    ginsberg: {
      src: 'images/ginsberg.jpg',
      alt: 'Allen Ginsberg, an older man with glasses and a beard, signing a book.',
      caption: 'Allen Ginsberg in 1979, ten years after the riots, signing books in the Netherlands.',
      credit: 'Photo by Hans van Dijk for Anefo, CC0',
      page: 'Allen Ginsberg 1979 - cropped.jpg'
    },
    csld: {
      src: 'images/csld-1970.jpg',
      alt: 'A flyer for Christopher Street Liberation Day, Sunday June 28, with drawings of four flags.',
      caption: 'A flyer for Christopher Street Liberation Day, June 28, 1970. The march went up Sixth Avenue to a \u201cgay-in\u201d in Central Park.',
      credit: 'Flyer from the Lilli Vincenz Papers, Library of Congress. Public domain',
      page: 'Christopher Street Liberation Day. June 28 1970.jpg'
    }
  };
  Object.keys(IMAGES).forEach(function (k) { IMAGES[k].url = COMMONS + encodeURI(IMAGES[k].page.replace(/ /g, '_')); });

  /* ---------- Real people you can meet ---------- */
  var PEOPLE = {
    youth: {
      name: 'Jackie Hormona & Tommy Lanigan-Schmidt',
      role: 'Young people who lived in Christopher Park',
      bio: 'Many gay and gender-nonconforming young people in the 1960s were homeless. Some slept in Christopher Park, across from the Stonewall. Tommy Lanigan-Schmidt later became an artist.',
      night: 'They appear in Joseph Ambrosini\u2019s photograph, the only known photograph from the first night of the riots, scuffling with police.'
    },
    vanronk: {
      name: 'Dave Van Ronk',
      role: 'Folk singer',
      bio: 'A central figure in the Greenwich Village folk-music scene. He was not gay, but he had experienced police violence at antiwar protests.',
      night: 'He was drawn out of a bar two doors away, became the first of thirteen people arrested that night, and was held inside when police barricaded the doors.'
    },
    smith: {
      name: 'Howard Smith',
      role: 'Village Voice columnist',
      bio: 'A columnist for The Village Voice, the Greenwich Village weekly newspaper.',
      night: 'He was inside the bar with the police during the barricade. His report ran in the Voice on Wednesday, July 2.'
    },
    delarverie: {
      name: 'Storm\u00e9 DeLarverie',
      role: 'Performer and activist (identification disputed)',
      bio: 'A performer who toured with the Jewel Box Revue, a traveling drag and variety show.',
      night: 'Some people, including DeLarverie herself, have said she was the woman who urged the crowd to act. Accounts of who that woman was vary, so historians treat it as uncertain.'
    },
    white: {
      name: 'Edmund White',
      role: 'Writer',
      bio: 'A writer who later became a well-known novelist and biographer.',
      night: 'He happened to be passing by and described the mood of the street that night.'
    },
    marsha: {
      name: 'Marsha P. Johnson',
      role: 'Activist',
      bio: 'A Black activist and street queen who lived in and around Greenwich Village. She died in 1992.',
      night: 'She recalled arriving around 2:00 a.m., when the riot was well underway. With Zazu Nova and Jackie Hormona, she was noted as being in the vanguard. Later she and Sylvia Rivera founded STAR.'
    },
    rodwell: {
      name: 'Craig Rodwell',
      role: 'Bookshop owner and activist',
      bio: 'Owner of the Oscar Wilde Memorial Bookshop on Mercer Street, which sold books by and about gay people. He had been organizing for gay rights for years.',
      night: 'He watched police chase people through the Village\u2019s crooked streets. The next morning he and his partner printed and handed out leaflets. He later proposed the march held on the first anniversary.'
    },
    sargeant: {
      name: 'Fred Sargeant',
      role: 'Activist and bookshop co-owner',
      bio: 'Craig Rodwell\u2019s partner. The two ran the Oscar Wilde Memorial Bookshop together.',
      night: 'Together they printed and distributed leaflets the morning after the first night.'
    },
    ginsberg: {
      name: 'Allen Ginsberg',
      role: 'Poet',
      bio: 'A major American poet of the Beat Generation, famous for his 1956 poem \u201cHowl.\u201d',
      night: 'After learning of the riot he said \u201cGay power!\u201d and visited the Stonewall Inn, which had stayed open, for the first time.'
    },
    truscott: {
      name: 'Lucian Truscott IV',
      role: 'Village Voice reporter',
      bio: 'A young reporter for The Village Voice.',
      night: 'His report on the riot ran the Wednesday after. Many gay readers were hurt by its mocking tone.'
    },
    wicker: {
      name: 'Randy Wicker',
      role: 'Early gay-rights activist',
      bio: 'An early gay-rights activist who had marched in the first gay picket lines before the White House in 1965.',
      night: 'He worried that chorus lines and street scenes would hurt how the public saw gay people.'
    },
    kameny: {
      name: 'Frank Kameny',
      role: 'Veteran activist',
      bio: 'An astronomer fired from the Army Map Service in 1957 for being gay. He founded the Mattachine Society of Washington, organized the first picket at the White House in 1965, and coined the slogan \u201cGay is Good.\u201d',
      night: 'At the July 4 demonstration he told two women who spontaneously held hands to stop.'
    },
    vincenz: {
      name: 'Lilli Vincenz',
      role: 'Activist and filmmaker',
      bio: 'A Washington, D.C. activist who took part in the early pickets and later filmed the 1970 Christopher Street Liberation Day march.',
      night: 'She took part in the July demonstration and remembered the change in mood afterward.'
    }
  };

  /* ---------- Scenes ---------- */
  var N = {};

  N.apt = {
    kicker: 'Friday, June 27, 1969 \u00b7 11:40 p.m. \u00b7 Your apartment, Greenwich Village',
    heading: 'A warm night in the Village',
    text: [
      'The window is open and the street is loud. You are {name}, twenty-two, and you have lived in this fifth-floor walk-up above Christopher Street for about a year.',
      'Down the block, at number 53, the Stonewall Inn glows behind its painted-over windows. Everybody in the neighborhood knows what it is. Not everybody says it out loud.',
      'You have no plans, it is late, and you are wide awake.'
    ],
    fact: 'In the 1950s and 60s, cities across the U.S. ran \u201csweeps\u201d of bars, parks and beaches. Gay bars were shut down, and customers were arrested and had their names printed in newspapers. Gay people could also be fired from government jobs.',
    choices: [
      { text: 'Put on a clean shirt and walk down to the Stonewall Inn.', next: 'door' },
      { text: 'Take the long way, through Christopher Park first.', next: 'park' },
      { text: 'Stay in with a book. It\u2019s late.', next: 'end_home' }
    ]
  };

  N.park = {
    kicker: '11:55 p.m. \u00b7 Christopher Park',
    heading: 'Christopher Park',
    set: 'park',
    meet: ['youth'],
    image: 'park',
    text: [
      'Across from the bar, Christopher Park is dark and crowded with people who have nowhere better to be. Some of the young people on the benches sleep here most nights.',
      'You recognize a few faces. You share the sandwich you had been saving with two of them, Jackie and Tommy. They nod toward the Stonewall and go back to their conversation.'
    ],
    fact: 'Jackie Hormona and Tommy Lanigan-Schmidt are in the only known photograph from the first night of the riots, taken by Joseph Ambrosini. It shows young people from the park scuffling with police.',
    choices: [
      { text: 'Cross the street to the Stonewall.', next: 'door' }
    ]
  };

  N.door = {
    kicker: '12:15 a.m. \u00b7 51\u201353 Christopher Street',
    heading: 'At the door',
    image: 'stonewallToday',
    text: [
      'The windows are covered with plywood. A doorman studies you through a peephole before he lets you in. He is checking that you are someone he knows, or that you \u201clook the part,\u201d because police sometimes send in undercover officers.',
      'Inside the door is a sign-in book. The bar is a \u201cbottle club,\u201d and the book is meant to prove that you are a private member.'
    ],
    fact: 'The Stonewall Inn was run by members of organized crime. It was one of the few places in the city where gay men, drag queens, lesbians and street youth could dance together. Most people did not sign their real names.',
    choices: [
      { text: 'Sign your real name.', next: 'inside', set: 'real' },
      { text: 'Sign a made-up name, like most people do.', next: 'inside', set: 'alias' }
    ]
  };

  N.inside = {
    kicker: '12:40 a.m. \u00b7 Inside the Stonewall Inn',
    heading: 'Inside the Stonewall Inn',
    image: 'layout',
    text: [
      { if: 'real', t: 'You write {name} in the book, in your own handwriting. Your stomach tightens a little as you hand back the pen.' },
      { if: 'alias', t: 'You write \u201cJohn Smith\u201d in the book. The line above you says the same thing.' },
      'It is hot, dark and loud. The jukebox is playing and people are dancing. In a smaller room in the back, people who wear makeup and style their hair gather in one of the only bars that welcomes them.',
      'For the first time all week, nobody is looking at you.'
    ],
    choices: [
      { text: 'Head for the dance floor.', next: 'raid_dance' },
      { text: 'Find a seat in the back room.', next: 'raid_back' },
      { text: 'Stay near the front door, close to the exit.', next: 'raid_door' }
    ]
  };

  var raidChoices = [
    { text: 'Get in line and have your ID ready.', next: 'lines' },
    { text: 'Edge toward the door and try to slip out.', next: 'slip' }
  ];
  var raidFact = 'The raid began about 1:20 a.m. on Saturday, June 28. Earlier, two undercover policewomen and two undercover policemen had come in to gather evidence. Deputy Inspector Seymour Pine led the raid.';

  N.raid_dance = {
    kicker: '1:20 a.m. \u00b7 The dance floor',
    heading: 'The raid begins',
    text: [
      'The music cuts off. The lights snap on, bright and white.',
      'Officers fill the doorway.'
    ],
    quotes: [Q.police, Q.fader],
    fact: raidFact,
    choices: raidChoices
  };
  N.raid_back = {
    kicker: '1:20 a.m. \u00b7 The back room',
    heading: 'The raid begins',
    text: [
      'The lights snap on. Someone near you says one word, quietly: \u201cPolice.\u201d',
      'People in the back room know what a raid can mean for them. In 1969, wearing clothes the police decided were wrong for your sex was grounds for arrest.'
    ],
    quotes: [Q.police, Q.fader],
    fact: raidFact,
    choices: raidChoices
  };
  N.raid_door = {
    kicker: '1:20 a.m. \u00b7 Near the front door',
    heading: 'The raid begins',
    text: [
      'You were facing the exit when it happened, so you see it first: uniforms and dark suits pushing through the double doors.',
      'The officers are looking at the bar and the back room, not at you.'
    ],
    quotes: [Q.police, Q.fader],
    fact: raidFact,
    choices: raidChoices
  };

  N.lines = {
    kicker: '1:30 a.m. \u00b7 The line for ID checks',
    heading: 'The ID line',
    text: [
      'Patrons are told to line up with identification. Officers check each person. Some are released out the front door one at a time. Others are held.',
      'Ahead of you, an officer shoves a patron against the wall during a pat-down. Some patrons were treated roughly during these searches.',
      'Your turn is coming.'
    ],
    choices: [
      { text: 'Hand over your ID and wait to be released.', next: 'crowd', set: 'released' },
      { text: 'Speak up: \u201cThere\u2019s no need to push anyone.\u201d', next: 'arrested', set: 'speak' }
    ]
  };

  N.slip = {
    kicker: '1:30 a.m. \u00b7 The doorway',
    heading: 'Slipping out',
    text: [
      'You keep to the wall. Ten steps to the door. Eight.',
      'An officer\u2019s attention is on someone arguing at the bar. You can walk out calmly, or run for it.'
    ],
    choices: [
      { text: 'Walk out calmly.', next: 'crowd', set: 'escaped' },
      { text: 'Run for the door.', next: 'arrested', set: 'ran' }
    ]
  };

  N.arrested = {
    kicker: '1:40 a.m. \u00b7 Inside, near the front',
    heading: 'Arrested',
    text: [
      { if: 'speak', t: 'The officer wheels on you. \u201cMove along,\u201d he says. You do not move along. He grabs your arm, you pull it back before you can think, and that is all it takes. Two more officers are on you.' },
      { if: 'ran', t: 'You get three steps toward the door before a hand closes on your collar. \u201cHalt!\u201d You twist away, and that is enough. Two more officers are on you.' },
      { if: 'alias', t: '\u201cName?\u201d You say the real one, because there is no point in \u201cJohn Smith\u201d now.' },
      { ifNot: 'alias', t: '\u201cName?\u201d You give it. It is the same name you wrote in the book.' },
      'The first wagon is filling with bar employees and Mafia members, and the crowd outside is cheering as they are loaded in. A second wagon is supposed to come for the rest of you, but confusion over the radio has delayed it.',
      'You are told to wait inside, by the wall, with a few others.'
    ],
    fact: 'Thirteen people were arrested that night. Police complaint reports from that night list charges such as disorderly conduct and resisting arrest. In earlier raids, arrested customers could have their names and addresses printed in the newspaper, so an arrest could expose someone to their employer, family and neighbors.',
    choices: [
      { text: 'Wait where you were told to wait.', next: 'hold' },
      { text: 'Slip out in the confusion at the door.', next: 'crowd', set: 'escaped' }
    ]
  };

  N.hold = {
    kicker: '2:00 a.m. \u00b7 Inside the barricaded bar',
    heading: 'Barricaded inside',
    text: [
      'Outside, the crowd has grown to hundreds and has turned angry. Someone breaks through the plywood on the windows. Others rip a parking meter out of the sidewalk and use it as a battering ram against the doors.',
      'Ten officers, including two policewomen, barricade themselves inside with you and a few other detainees. Two people in the room are not police and not regular patrons: Dave Van Ronk, a folk singer who was arrested outside, and Howard Smith, a reporter for The Village Voice.',
      'Someone outside squirts lighter fluid through a broken window. The police draw their pistols.'
    ],
    fact: 'Everything in this scene is documented: the parking meter, the barricade, the drawn pistols and the lighter fluid.',
    choices: [
      { text: 'Quietly ask the folk singer what he is doing here.', next: 'vr' },
      { text: 'Ask the reporter what he thinks is going to happen.', next: 'hs' }
    ]
  };

  N.vr = {
    kicker: '2:10 a.m. \u00b7 Inside the barricaded bar',
    heading: 'Dave Van Ronk',
    meet: ['vanronk'],
    image: 'vanronk',
    text: [
      'Dave Van Ronk is not gay, and he is not a regular at the Stonewall. He had been in a bar two doors down when the commotion drew him out, and he became the first person arrested.',
      'Years later, he explained why he stayed in the fight:'
    ],
    quotes: [Q.vanronk],
    text2: [
      'Then you hear a siren, then another. Helmeted officers of the Tactical Patrol Force, a unit of riot police, are pushing down Christopher Street. The doors open and the barricade ends.'
    ],
    choices: [
      { text: 'Walk out with the others to be booked.', next: 'end_vanronk' }
    ]
  };

  N.hs = {
    kicker: '2:10 a.m. \u00b7 Inside the barricaded bar',
    heading: 'Howard Smith',
    meet: ['smith'],
    text: [
      'Howard Smith writes a column for The Village Voice. He was inside with the police when they barricaded the doors, so he is watching the raid from the one place nobody else can see it.',
      'Smith later described being unsure whether, if the mob broke in, he would need to use a wrench he had grabbed from the bar against the mob or against the police. He also watched someone squirt lighter fluid through the window.',
      'Then there is a siren, and another. Helmeted officers of the Tactical Patrol Force, a unit of riot police, are pushing down Christopher Street. The doors open and the barricade ends.'
    ],
    choices: [
      { text: 'Walk out with the others to be booked.', next: 'end_smith' }
    ]
  };

  N.crowd = {
    kicker: '1:40 a.m. \u00b7 Christopher Street',
    heading: 'Out on the street',
    text: [
      { if: 'released', t: 'An officer hands back your ID and nods at the door. You step out onto the sidewalk.' },
      { if: 'escaped', t: 'You are through the door and into the warm night air before you have had time to think.' },
      'Outside, a crowd is already gathering. Within an hour it will be 500 or 600 people. Deputy Inspector Pine later recalled that when the first patrol wagon arrived, the crowd was at least ten times as big as the number of people arrested, and that it went quiet.',
      'Then some of the customers who were let out turn to the crowd and start posing and saluting the police in an exaggerated way. People applaud. It is hard to say whether the mood is a party or something else.'
    ],
    fact: 'Accounts describe the mood that night as good humor mixed with a \u201cgrowing and intensive hostility.\u201d',
    choices: [
      { text: 'Cheer for the performers and sing along.', next: 'performers' },
      { text: 'Move closer to the patrol wagon.', next: 'wagon' },
      { text: 'Cross to Christopher Park and look for Jackie and Tommy, the young people you met there.', next: 'youth', if: 'park' },
      { text: 'Cross to Christopher Park, where the young people who live there are gathering.', next: 'youth', ifNot: 'park' },
      { text: 'Go home, lock the door and watch from your window.', next: 'end_window' }
    ]
  };

  N.performers = {
    kicker: '1:50 a.m. \u00b7 Christopher Street',
    heading: 'Singing in the street',
    text: [
      'A bystander shouts \u201cGay power!\u201d Someone starts singing \u201cWe Shall Overcome.\u201d The crowd laughs and joins in, but underneath the laughter a harder note is growing.',
      'A man next to you has stopped on his way past. He is not singing. He is watching everything, and he says something half to you and half to himself:'
    ],
    quotes: [Q.white],
    choices: [
      { text: 'Introduce yourself to the man next to you.', next: 'white' },
      { text: 'Push toward the patrol wagon.', next: 'wagon' }
    ]
  };

  N.white = {
    kicker: '1:55 a.m. \u00b7 Christopher Street',
    heading: 'Edmund White',
    meet: ['white'],
    text: [
      'His name is Edmund White. He tells you he happened to be passing by. You end up standing together on the curb, and you do not talk much. You just watch.',
      'In his later recollections, the street that night felt restless and angry, but also high-spirited.'
    ],
    choices: [
      { text: 'Stay close and see where the night goes.', next: 'riot' },
      { text: 'Promise yourself you will write down everything you saw tomorrow.', next: 'end_white' }
    ]
  };

  N.wagon = {
    kicker: '1:55 a.m. \u00b7 Beside the patrol wagon',
    heading: 'The patrol wagon',
    meet: ['delarverie'],
    text: [
      'Police are loading people into the wagon, and the crowd that had been watching quietly is getting louder. Then officers bring out a woman in handcuffs. She has been hit on the head with a baton, and bystanders remember her looking straight at the crowd.',
      'Accounts of who she was differ. Some, including Storm\u00e9 DeLarverie herself, said it was her.'
    ],
    quotes: [Q.woman],
    text2: [
      'An officer picks her up and puts her into the wagon. The crowd stops being a crowd of onlookers.'
    ],
    choices: [
      { text: 'Shout and surge forward with the crowd.', next: 'riot' },
      { text: 'Pull a stumbling stranger out of the crush and get them to the park.', next: 'youth', set: 'helped' }
    ]
  };

  N.riot = {
    kicker: '2:00 a.m. \u00b7 Christopher Street',
    heading: 'The crowd fights back',
    text: [
      'A rumor goes through the crowd: the bar was raided because the owners \u201cdidn\u2019t pay off the cops.\u201d Someone shouts back:'
    ],
    quotes: [Q.payoff],
    text2: [
      'Coins fly toward the police. Beer cans follow. The wagon leaves with a few slashed tires, and the police retreat into the bar. Behind you, the crowd uproots a parking meter and heads for the doors.',
      'The Tactical Patrol Force, riot police in helmets with clubs, is on its way.'
    ],
    fact: 'The riots continued, on and off, for several nights, through July 3.',
    choices: [
      { text: 'Link arms with the line of people facing the police.', next: 'kickline' },
      { text: 'Look for the young people who are leading the push.', next: 'marsha' },
      { text: 'Run with the crowd as it chases police through the side streets.', next: 'rodwell' },
      { text: 'It is too dangerous. Go home.', next: 'end_window' }
    ]
  };

  N.kickline = {
    kicker: '2:30 a.m. \u00b7 Christopher Street',
    heading: 'The kick line',
    text: [
      'The Tactical Patrol Force has arrived and forms a line across the street. Facing them, the crowd forms one of its own: arms linked, kicking in a chorus line, singing. A reporter from The Village Voice wrote it down.'
    ],
    quotes: [Q.truscott],
    text2: [
      'It was funny, and it was also dangerous. One participant remembered feeling rage because people were being hit \u201cfor a kick line.\u201d'
    ],
    quotes2: [Q.kicker],
    choices: [
      { text: 'Keep kicking. Do not give them the street.', next: 'end_ourstreet' },
      { text: 'Back out of the line before the police advance again.', next: 'rodwell' }
    ]
  };

  N.youth = {
    kicker: '2:00 a.m. \u00b7 Christopher Park',
    heading: 'The young people of the park',
    meet: ['youth'],
    text: [
      { if: 'helped', t: 'You get the stranger you helped to the park and lower them onto a bench. A few young people who live in the park come over to help, and they know exactly what is happening.' },
      { ifNot: 'helped', t: 'In the park, the young people who live here are on their feet. Many of them have no home to go back to, and the Stonewall was one of the few places where they were welcome.' },
      'A newsletter from the Mattachine Society, one of the earliest gay-rights groups, explained a month later why they fought:'
    ],
    quotes: [Q.mattachine],
    text2: [
      'Jackie Hormona and Tommy Lanigan-Schmidt are in the photograph that survives from this night, scuffling with police.'
    ],
    choices: [
      { text: 'Stay beside them.', next: 'marsha' }
    ]
  };

  N.marsha = {
    kicker: '2:15 a.m. \u00b7 Christopher Street',
    heading: 'Marsha P. Johnson',
    meet: ['marsha'],
    image: 'marsha',
    text: [
      'Marsha P. Johnson is already there. She later recalled arriving about 2:00 a.m., when the riot was well underway and the building was burning. She said it was the police who started the fire.',
      'Witnesses later described Marsha, Zazu Nova and Jackie Hormona as \u201cthree individuals known to have been in the vanguard\u201d of the pushback against the police.'
    ],
    fact: 'Marsha P. Johnson and Sylvia Rivera later founded Street Transvestite Action Revolutionaries (STAR), which offered shelter to young people who had nowhere to go.',
    choices: [
      { text: 'Stay with them until the sun comes up.', next: 'end_family' },
      { text: 'Follow the chases into the side streets.', next: 'rodwell' }
    ]
  };

  N.rodwell = {
    kicker: '2:45 a.m. \u00b7 The side streets of the Village',
    heading: 'Craig Rodwell',
    meet: ['rodwell'],
    image: 'bookshop',
    text: [
      'The Village\u2019s old crooked streets turn out to be on the crowd\u2019s side. Police chase groups down one block, only to find the same people popping up behind them from the next corner.',
      'In a doorway you recognize Craig Rodwell, who owns the Oscar Wilde Memorial Bookshop, watching the same thing. Cars are stopped in the street and one is overturned to block it off.'
    ],
    quotes: [Q.nichols],
    text2: [
      'By dawn, there is a surreal quiet on Christopher Street, with, as one witness said, \u201celectricity in the air.\u201d'
    ],
    choices: [
      { text: 'Tell Craig you want to help tomorrow morning.', next: 'leaflets' },
      { text: 'Walk home, sleep, and see what the days bring.', next: 'days' }
    ]
  };

  N.days = {
    kicker: 'The days after \u00b7 Christopher Street',
    heading: 'The days after',
    text: [
      'When you walk back, people are standing around staring at the Stonewall\u2019s burned and boarded windows. Graffiti has already appeared: \u201cDrag power,\u201d \u201cThey invaded our rights,\u201d \u201cSupport gay power,\u201d \u201cLegalize gay bars,\u201d and \u201cWe are open.\u201d',
      'Many of the same people return the next night, joined by curious bystanders. Something has changed on this street.'
    ],
    quotes: [Q.aftermath, Q.peephole],
    text2: [
      'Over the next days, you hear about three things you could be part of.'
    ],
    choices: [
      { text: 'Find Craig Rodwell and Fred Sargeant, who have been handing out leaflets since Saturday morning.', next: 'leaflets' },
      { text: 'Follow a rumor that the poet Allen Ginsberg is going to visit the Stonewall.', next: 'ginsberg' },
      { text: 'Listen in on an argument among older activists about what all this means.', next: 'wicker' }
    ]
  };

  N.leaflets = {
    kicker: 'Saturday, June 28 and after \u00b7 Greenwich Village',
    heading: 'The leaflet',
    meet: ['rodwell', 'sargeant'],
    image: 'leaflet',
    text: [
      'The morning after the first night, Craig Rodwell and his partner Fred Sargeant print 5,000 leaflets. The headline is blunt:'
    ],
    quotes: [Q.leaflet],
    text2: [
      'The leaflet is issued by Rodwell\u2019s group, the Homophile Youth Movement. It asks gay people to open and run bars legally, to boycott the Stonewall and other Mafia-controlled bars, and to write to Mayor Lindsay demanding an investigation of the \u201cintolerable situation.\u201d'
    ],
    choices: [
      { text: 'Hand out leaflets on Christopher Street.', next: 'end_leaflets' },
      { text: 'Go with Craig to the Fourth of July picket in Philadelphia.', next: 'philly' }
    ]
  };

  N.ginsberg = {
    kicker: 'The week after \u00b7 Christopher Street',
    heading: 'Allen Ginsberg',
    meet: ['ginsberg', 'truscott'],
    image: 'ginsberg',
    text: [
      'Allen Ginsberg, the poet, has heard what happened. He walks into the Stonewall Inn, which has stayed open, for the first time.'
    ],
    quotes: [Q.ginsberg],
    text2: [
      'Lucian Truscott IV of The Village Voice walks out with him. On the way home, Ginsberg says something else.'
    ],
    quotes2: [Q.ginsberg2],
    choices: [
      { text: 'Walk the last block in silence, thinking about that.', next: 'end_ginsberg' }
    ]
  };

  N.wicker = {
    kicker: 'The week after \u00b7 A meeting in the Village',
    heading: 'An argument about the riot',
    meet: ['wicker'],
    text: [
      'In a back room, older activists are arguing. Some of them have been fighting for gay rights since the 1950s and 60s, in suits and ties, in orderly pickets. They do not all agree about last weekend.',
      'Randy Wicker, who had marched in the first gay picket lines before the White House in 1965, explains why the chorus lines worry him:'
    ],
    quotes: [Q.wicker],
    text2: [
      'The Village Voice has not helped. Its Wednesday reports described the people involved in mocking, insulting terms. Many younger people in the room see the riot as the moment gay people stopped hiding.'
    ],
    choices: [
      { text: 'Say you understand both sides.', next: 'end_wicker' }
    ]
  };

  N.philly = {
    kicker: 'Friday, July 4, 1969 \u00b7 Independence Hall, Philadelphia',
    heading: 'The Annual Reminder',
    meet: ['kameny', 'vincenz'],
    text: [
      'Every July 4 since 1965, small groups of activists have picketed Independence Hall in Philadelphia to remind the country that gay people were denied basic rights. Organizers like Frank Kameny insisted on a strict dress code: suits and ties for men, dresses for women, and orderly lines.',
      'This year the mood is different. When two women spontaneously hold hands, Kameny moves quickly to break them apart.'
    ],
    quotes: [Q.kameny],
    text2: [
      'Craig Rodwell disagrees, and persuades about ten couples to hold hands.'
    ],
    choices: [
      { text: 'Take the hand of the person beside you.', next: 'end_hands' }
    ]
  };

  /* ---------- Endings ---------- */
  function ending(id, title, text, history, opts) {
    var n = { ending: id, title: title, text: text, history: history };
    if (opts) for (var k in opts) n[k] = opts[k];
    return n;
  }

  N.end_home = ending('home', 'The Night You Stayed In',
    [
      'You read until your eyes close. Around 1:20, there are sirens, then the sound of a crowd. You go to the window, but the street is too far away and the fifth floor is too high to hear what people are shouting.',
      'By morning, everybody on your block knows. You missed it, and it will be a long time before you stop thinking about that.'
    ],
    'The riots continued for several nights, through July 3. Within weeks, Village residents were organizing into activist groups. One year later, on June 28, 1970, marchers walked from Christopher Street to Central Park on the first anniversary. That march is the origin of today\u2019s Pride marches.',
    { image: 'csld', link: { text: 'Watch Gay and Proud (1970), Lilli Vincenz\u2019s film of the march', url: 'https://commons.wikimedia.org/wiki/File:Gay_and_Proud_(1970).webm' } });

  N.end_window = ending('window', 'The Window on Christopher Street',
    [
      'You lock your door, climb five flights of stairs and sit on the sill. From up here you can see the crowd, the lights, and a line of tiny figures kicking in step. You can hear the shouting but not the words.',
      'By dawn, everything is quiet. The street looks the same, but it is not the same street.'
    ],
    'Many witnesses remembered the surreal quiet that followed the first night, along with \u201celectricity in the air.\u201d People who watched from their windows were part of that night too. Hundreds of people were on the street the first night, and about a thousand by the second.',
    { image: 'stonewall2016' });

  N.end_vanronk = ending('vanronk', 'The Record',
    [
      'There is no wagon, so the detainees are marched in a line to the Sixth Precinct station house, a few blocks away. The desk sergeant has a typewriter and a long night ahead of him.',
      'He reads your complaint aloud as he types it: disorderly conduct, resisting arrest. Your name, age and address go down on the form, along with the arresting officer\u2019s name and shield number. Then come the fingerprints, and the black ink that does not come off all the way.',
      'At the next table, Dave Van Ronk gives his name too. By morning you are released with a court date, and with a feeling you do not recognize yet: you were there.'
    ],
    'Van Ronk was the first of thirteen people arrested that night. He was not gay, and he said later that he stayed because he was angry about how police treated people. Police complaint reports from that night, released decades later, list charges such as disorderly conduct, resisting arrest and interfering with an officer. One report alleges that Van Ronk threw an object that hit an officer. Bar employees were arrested for selling liquor without a license, and people could also be arrested under the \u201cthree-article rule\u201d for wearing fewer than three articles of clothing that matched their sex. In 1969, an arrest could be printed in the newspaper.',
    { record: true, link: {"text":"Read about the real 1969 complaint reports (NBC News)","url":"https://www.nbcnews.com/feature/nbc-out/stonewall-police-records-shed-new-light-1969-uprising-n1022251"} });

  N.end_smith = ending('smith', 'For the Record',
    [
      'There is no wagon, so the detainees are marched in a line to the Sixth Precinct station house, a few blocks away. The desk sergeant reads your complaint aloud as he types it: disorderly conduct, resisting arrest. Your name, age and address go on the form, followed by the arresting officer\u2019s name and shield number.',
      'Howard Smith is let go first, and he takes notes as he leaves. You are released by morning with a court date.',
      'On Wednesday, the Voice story appears. You are not named in it, but you recognize the room. Parts of the story hurt to read. You decide that next time you are going to tell your own version.'
    ],
    'The Village Voice ran reports by Howard Smith and Lucian Truscott on Wednesday, July 2. They included insulting, mocking descriptions of the people involved, and many gay readers were angry. Over the following weeks, new gay publications began to appear so that gay people could tell their own story. The police complaint reports from that night, released decades later, list charges such as disorderly conduct and resisting arrest.',
    { record: true, link: {"text":"Read about the real 1969 complaint reports (NBC News)","url":"https://www.nbcnews.com/feature/nbc-out/stonewall-police-records-shed-new-light-1969-uprising-n1022251"} });

  N.end_ourstreet = ending('ourstreet', 'Our Street',
    [
      'You keep kicking. The police push, the line breaks, and then re-forms around the next corner. Somebody is laughing, somebody is crying, and you are not sure which one you are.',
      'At dawn, you sit on the curb with your arms around people you did not know at midnight.'
    ],
    'The kick lines, the chases and the songs were part of the first nights\u2019 mood, and for some participants they were also painful memories. The people who stayed on the street that night made it, in the words of one witness, \u201cour street.\u201d',
    { quote: Q.aftermath });

  N.end_white = ending('white', 'Something\u2019s Brewing',
    [
      'You go home, light a lamp, and write for hours. Your first line is Edmund White\u2019s: no one has a slogan, no one even has an attitude, but something\u2019s brewing.',
      'It takes you years to know how true it was. The pages stay in a drawer, and then one day someone asks what you remember.'
    ],
    'Edmund White was one of the people who described the street that night. Oral histories and eyewitness accounts like his are how we know what happened at Stonewall. Many of the people there were never interviewed, so every account matters.');

  N.end_family = ending('family', 'Nothing to Lose',
    [
      'You stay with Marsha, Jackie and Tommy until the sun comes up over Christopher Street. At sunrise, you offer your floor to anyone who needs a place to sleep.',
      'The next year, you are one of the people who helps when STAR opens its doors.'
    ],
    'The Mattachine Society\u2019s newsletter explained why the riot started: for the people who made the Stonewall their home, they \u201chad nothing to lose.\u201d Marsha P. Johnson and Sylvia Rivera went on to found STAR, which offered shelter and support to marginalized young people.',
    { quote: Q.mattachine });

  N.end_leaflets = ending('leaflets', 'Leaflets on Christopher Street',
    [
      'You spend the day on Christopher Street handing out leaflets. Some people take them and read them right away. Some crumple them and walk on. One young man just stares at the words \u201cGay Bars.\u201d He has never seen those words written in public.',
      'At sunset, Craig counts what is left. You are tired, and you are not done.'
    ],
    'Craig Rodwell and Fred Sargeant printed 5,000 leaflets the morning after the first riot. The leaflets called for gay-owned businesses and public pressure on city officials. Within weeks, people in the Village had organized into new activist groups.',
    { quote: Q.leaflet });

  N.end_hands = ending('hands', 'Holding Hands',
    [
      'You take the hand of the person next to you, and they squeeze back. You are standing in front of Independence Hall in the sun, and for the first time in public, nobody looks away.',
      'On the bus back, nobody says much. Everyone is thinking about the same thing.'
    ],
    'The July 4 picket at Independence Hall was part of an older, more formal protest tradition. After Stonewall, many participants saw a shift in attitude between generations, and that tension shaped the movement for years.',
    { quote: Q.vincenz });

  N.end_ginsberg = ending('ginsberg', 'Gay Power',
    [
      'You walk the last block in silence. You are thinking about the \u201cwounded look\u201d he mentioned, and whether you ever had it, and whether you still do.',
      'In the window of a bookshop you catch your reflection. You look up.'
    ],
    'Allen Ginsberg visited the Stonewall Inn after the riot and said he saw people who had lost the wounded look of ten years before. Observers like Ginsberg, who were not part of the riot itself, helped carry the news of Stonewall into the wider arts and literary world.',
    { quote: Q.ginsberg });

  N.end_wicker = ending('wicker', 'Two Ways of Being Seen',
    [
      'You tell the older activists and the younger ones that you understand both sides. Nobody is satisfied, but nobody leaves.',
      'You realize that the disagreement itself is a sign of progress: a month ago, there was no room full of people arguing about gay rights.'
    ],
    'Activists of the time disagreed about strategy. Some, like Randy Wicker, feared that public scenes would hurt the cause. Others believed the riot showed that gay people could no longer be ignored. This debate between respectability and visibility is part of the history of the movement.',
    { quote: Q.wicker });

  /* ---------- Mood (tints the scene border) ---------- */
  var MOOD = {
    night: ['apt', 'park', 'door', 'inside'],
    raid: ['raid_dance', 'raid_back', 'raid_door', 'lines', 'slip', 'arrested', 'hold', 'vr', 'hs'],
    riot: ['crowd', 'performers', 'white', 'wagon', 'riot', 'kickline', 'youth', 'marsha', 'rodwell'],
    dawn: ['days', 'leaflets', 'ginsberg', 'wicker', 'philly']
  };
  Object.keys(MOOD).forEach(function (m) { MOOD[m].forEach(function (id) { N[id].mood = m; }); });
  Object.keys(N).forEach(function (id) { if (N[id].ending) N[id].mood = 'dawn'; });

  return { QUOTES: Q, PEOPLE: PEOPLE, IMAGES: IMAGES, NODES: N, START: 'apt' };
})();

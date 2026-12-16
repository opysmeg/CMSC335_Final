module.exports = {
    odesa: {
        name: 'Odesa',
        uk: 'Одеса',
        emoji: '🌊',
        lat: 46.48,
        lon: 30.73,
        personality: "You're cool, fun and outgoing, and everyone wants to be friends with you. You have a great sense of humor, you love a good party, and people remember you long after they meet you.",
        description: 'Odesa is a Black Sea city full of seaside charm, historic architecture, humor and a rich cultural heritage.',
        facts: [
            "Odesa is one of Ukraine's major Black Sea port cities.",
            'Beneath the city lies one of the largest catacomb networks in the world, estimated at about 2,500 km of underground tunnels.',
            'The famous Potemkin Stairs play an optical trick. From the top you see only the landings, and from the bottom you see only the steps.'
        ],
        places: [
            [
                'Odesa Opera House',
                'A magnificent theater known for its elaborate architecture and artistic history.'
            ],
            [
                'Potemkin Stairs',
                'The iconic staircase connecting the historic city with the port.'
            ],
            [
                'Deribasivska Street',
                'A historic pedestrian street known for cafés, architecture and atmosphere.'
            ]
        ]
    },
    kharkiv: {
        name: 'Kharkiv',
        uk: 'Харків',
        emoji: '🌻',
        lat: 49.99,
        lon: 36.23,
        personality: "That means you're whimsical, joyful and kind, and you're definitely your mom's favorite. You light up every room, you're always up for an adventure, and people feel at home around you.",
        description: "Kharkiv is the most beautiful city on earth (coming from the completely unbiased opinion of the author, who was born there). It's Ukraine's second-largest city and its student capital, full of universities, young people, parks and creative energy. You'll find grand constructivist buildings, cozy cafés, theaters and green gardens everywhere you go. Kharkiv is a city of science, art and big hearts, and once you've been there, a little piece of you stays forever.",
        facts: [
            'Kharkiv was the capital of Soviet Ukraine from 1919 to 1934, before the capital moved to Kyiv.',
            'Derzhprom, finished in 1928, was one of the first skyscrapers in the Soviet Union and is a famous example of constructivist architecture.',
            'Karazin University, founded in 1804, is one of the oldest universities in Eastern Europe.'
        ],
        places: [
            [
                'Kharkiv Opera and Ballet Theatre (KhATOB)',
                'A striking modernist theater and a landmark of the city’s performing arts.'
            ],
            [
                'Mirror Stream',
                'An elegant fountain and pavilion, one of Kharkiv’s beloved symbols.'
            ],
            [
                'Freedom Square',
                'A vast public square framed by monumental architecture, including Derzhprom.'
            ]
        ]
    },
    lviv: {
        name: 'Lviv',
        uk: 'Львів',
        emoji: '☕',
        lat: 49.84,
        lon: 24.03,
        personality: "You're a little introverted and a little mysterious, and that's exactly what makes people want to get to know you. You love architecture, art and history, you notice the details others walk right past, and you're probably holding a cup of coffee right now.",
        description: "Lviv is the cultural heart of western Ukraine, a city that feels like stepping into a storybook. Its cobblestone streets, old churches and colorful buildings mix many architectural styles from Renaissance and Baroque to Art Nouveau. The historic center is a UNESCO World Heritage Site. Lviv is famous for its cozy cafés, chocolate, street musicians and a creative, slightly magical atmosphere. It's the kind of city you explore slowly, getting lost on purpose and finding a hidden courtyard around every corner.",
        facts: [
            'The modern kerosene lamp was invented in Lviv in 1853 by pharmacists Ignacy Łukasiewicz and Jan Zeh. It was first used to light a nighttime surgery at a local hospital.',
            "Lviv takes coffee very seriously. Legend says Yuriy Kulchytsky, who came from the Lviv region, opened one of Vienna's first coffeehouses in the 1680s.",
            "Lviv's historic center has been a UNESCO World Heritage Site since 1998 and survived largely intact through the centuries."
        ],
        places: [
            [
                'City Hall Tower',
                'Climb to the top for a beautiful view over the red rooftops.'
            ],
            [
                'Lviv Coffee Manufacture',
                'A famous café with an underground coffee “mine”.'
            ],
            [
                'Rynok Square',
                'The historic market square, surrounded by colorful old townhouses, with City Hall in the middle.'
            ]
        ]
    },
    kyiv: {
        name: 'Kyiv',
        uk: 'Київ',
        emoji: '🏙️',
        lat: 50.45,
        lon: 30.52,
        personality: "You're ambitious, confident and a natural leader. People look up to you, you always have big plans, and somehow you manage to be the life of the party and the one who gets things done. You're a mix of old soul and city energy, and you're always on the move.",
        description: "Kyiv is Ukraine's capital and one of the oldest cities in Eastern Europe, with a history going back more than 1,500 years. Legend says it was founded by three brothers, Kyi, Shchek and Khoryv, and their sister Lybid, and the city is named after Kyi, the oldest. Today Kyiv is a vibrant mix of golden-domed churches, green hills along the Dnipro River, trendy cafés, art spaces and busy streets. You can spend the morning exploring an ancient monastery and the evening at a rooftop bar overlooking the city.",
        facts: [
            'Arsenalna is among the deepest metro stations in the world, at about 105 meters underground. The escalator ride takes several minutes!',
            "Saint Sophia Cathedral was built in the 11th century and still has original mosaics and frescoes from that time. It's a UNESCO World Heritage Site.",
            'The Kyiv Pechersk Lavra monastery has underground cave passages where the preserved remains of monks lie.'
        ],
        places: [
            [
                'Kyiv Pechersk Lavra',
                'A historic monastery complex famous for golden domes and ancient underground caves.'
            ],
            [
                'Andriyivskyy Descent',
                'A winding historic street filled with art, architecture and creative character.'
            ],
            [
                'Khreshchatyk and Maidan Nezalezhnosti',
                'The capital’s central avenue and square, closely connected with modern Ukrainian history.'
            ]
        ]
    }
};
const photoTitles = {
    odesa: [
        "Odesa Opera and Ballet Theatre",
        "Potemkin Stairs",
        "Derybasivska Street"
    ],
    kharkiv: [
        "Kharkiv National Academic Opera and Ballet Theatre",
        "Mirror Stream",
        "Freedom Square (Kharkiv)"
    ],
    lviv: [
        "Lviv City Hall",
        "Lviv Coffee Mining Manufacture",
        "Market Square, Lviv"
    ],
    kyiv: [
        "Kyiv Pechersk Lavra",
        "Andriivskyi Descent",
        "Maidan Nezalezhnosti"
    ]
};
for (const [key, titles] of Object.entries(photoTitles))
    module.exports[key].photoTitles = titles;
const localPhotos = {
    odesa: {
        hero: 'odesa_main.webp',
        gallery: [
            'odesa_extra_3.webp',
            'odesa_extra.jpeg',
            'odesa_new1.webp',
            'odesa_new3.webp',
            'odesa_new2.webp'
        ],
        places: [
            'odesa_extra_3.webp',
            null,
            null
        ]
    },
    kharkiv: {
        hero: 'kharkiv_main.webp',
        gallery: [
            'kharkiv_extra.webp',
            'kharkiv_extra1.jpg',
            'kharkiv_extra2.webp',
            'kharkiv_extra3.webp'
        ],
        places: [
            null,
            'mirror_stream.webp',
            null
        ]
    },
    lviv: {
        hero: 'lviv_main.webp',
        gallery: [
            'lviv_extra.webp',
            'lviv_extra1.webp',
            'lviv_extra3.webp'
        ],
        places: [
            'city_hall_tower_lviv.webp',
            'lviv_coffee_manufacture.webp',
            'rynok_square_lviv.webp'
        ]
    },
    kyiv: {
        hero: 'kyiv_main.webp',
        gallery: [
            'kyiv_new.jpg',
            'kyiv_extra1.webp',
            'kyiv_extra2.webp',
            'kyiv_extra3.webp'
        ],
        places: [
            'lavra.webp',
            'kyiv_extra3.webp',
            null
        ]
    }
};
for (const [key, photos] of Object.entries(localPhotos))
    module.exports[key].localPhotos = photos;

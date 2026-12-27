// Letter Griddle - Daily Puzzles
// ANCHOR DATE ROTATION SYSTEM
// Puzzle changes at 7 PM EST daily
//
// ===========================================
// HOW THIS SYSTEM WORKS:
// ===========================================
// - ANCHOR_DATE = A specific date/time when index 0 was/will be shown
// - Puzzles are shown in array order starting from that date
// - Adding new puzzles to the END won't disrupt existing rotation!
// - New puzzles naturally appear after all current puzzles have cycled
//
// TO ADD NEW PUZZLES:
// 1. Just add them to the END of the puzzles array
// 2. They'll automatically appear after the current rotation completes
// 3. No need to change anything else!
// ===========================================

// ANCHOR DATE: November 29, 2025 at 7:00 PM EST
// On this date, puzzle at index 0 ('Round the Hearth) will be shown
const ANCHOR_DATE = new Date('2025-11-29T19:00:00-05:00');

const puzzles = [
  // ===========================================
  // INDEX 0 - Shows on anchor date (Nov 29, 2025 at 7 PM)
  // ===========================================
  {
    category: "'Round the Hearth",
    puzzleNumber: 79,
    words: [
      { word: "WARM", hint: "The cozy feeling you get sitting by a fire", revealedIndex: 0 },
      { word: "STORY", hint: "A tale shared aloud while gathered together", revealedIndex: 2 },
      { word: "TOASTY", hint: "Comfortably hot, like bread by the fire", revealedIndex: 2 },
      { word: "MANTLE", hint: "The shelf above a fireplace for displaying photos", revealedIndex: 3 },
      { word: "COMFORT", hint: "A feeling of ease and contentment at home", revealedIndex: 1 }
    ],
    funFact: "The word 'hearth' comes from the Latin word focus, which means 'center' or 'heart'. This is why the hearth has historically been considered the 'heart of the home' and why we still use the word 'focus' today to talk about the main point of something."
  },
  // INDEX 1 - Shows Nov 30, 2025 at 7 PM
  {
    category: "The Price is Right",
    puzzleNumber: 80,
    words: [
      { word: "CASH", hint: "Money in bills or coins, often a grand prize", revealedIndex: 0 },
      { word: "PRIZE", hint: "Something won in a game or competition", revealedIndex: 2 },
      { word: "ANSWER", hint: "What you give when a question is asked", revealedIndex: 3 },
      { word: "CONTEST", hint: "A competition where people try to win", revealedIndex: 3 },
      { word: "SHOWDOWN", hint: "A final face-off to determine the winner", revealedIndex: 2 }
    ],
    funFact: "The Price is Right is the longest running game show in US history and has given away over $350 million in prizes since 1972."
  },
  // INDEX 2 - Shows Dec 1, 2025 at 7 PM
  {
    category: "Moving Through the Air",
    puzzleNumber: 81,
    words: [
      { word: "SOAR", hint: "To fly high without flapping wings", revealedIndex: 0 },
      { word: "GLIDE", hint: "To move smoothly through the air with little effort", revealedIndex: 2 },
      { word: "CRUISE", hint: "To travel at a steady, comfortable speed", revealedIndex: 2 },
      { word: "TAKEOFF", hint: "The moment a plane leaves the ground", revealedIndex: 3 },
      { word: "NAVIGATE", hint: "To find your way and steer a course", revealedIndex: 4 }
    ],
    funFact: "The first animals to fly were a sheep, a duck, and a rooster in a hot air balloon in 1783."
  },
  // INDEX 3 - Shows Dec 2, 2025 at 7 PM
  {
    category: "Animated Film Characters",
    puzzleNumber: 82,
    words: [
      { word: "LILO", hint: "Hawaiian girl who adopts an unusual pet from space", revealedIndex: 0 },
      { word: "SHREK", hint: "Green ogre who lives in a swamp and rescues a princess", revealedIndex: 2 },
      { word: "STITCH", hint: "Blue alien experiment 626 who becomes part of a family", revealedIndex: 2 },
      { word: "NEUTRON", hint: "Boy genius Jimmy with a tall swirl of hair", revealedIndex: 3 },
      { word: "MONSTERS", hint: "Mike and Sulley work at this Inc. company", revealedIndex: 4 }
    ],
    funFact: "Boo in Monsters, Inc was voiced by a toddler whose playtime was recorded to get her lines."
  },
  // INDEX 4 - Shows Dec 3, 2025 at 7 PM
  {
    category: "Air Travel",
    puzzleNumber: 83,
    words: [
      { word: "PASS", hint: "A boarding document that lets you on the plane", revealedIndex: 0 },
      { word: "PILOT", hint: "The person who flies the aircraft", revealedIndex: 2 },
      { word: "FLIGHT", hint: "A journey through the air from one place to another", revealedIndex: 2 },
      { word: "AIRLINE", hint: "A company that operates commercial planes", revealedIndex: 3 },
      { word: "AIRCRAFT", hint: "A vehicle designed to fly through the sky", revealedIndex: 4 }
    ],
    funFact: "Airplanes are struck by lightning regularly; however, the electrical charge goes around the plane."
  },
  // INDEX 5 - Shows Dec 4, 2025 at 7 PM
  {
    category: "Say \"Cheese!\"",
    puzzleNumber: 84,
    words: [
      { word: "BRIE", hint: "Soft French cheese with an edible white rind", revealedIndex: 0 },
      { word: "SWISS", hint: "Cheese known for its signature holes", revealedIndex: 2 },
      { word: "ASIAGO", hint: "Italian cheese often grated over pasta and salads", revealedIndex: 2 },
      { word: "CHEDDAR", hint: "Popular orange or white cheese originally from England", revealedIndex: 3 },
      { word: "MUENSTER", hint: "Mild cheese with an orange rind, great for melting", revealedIndex: 4 }
    ],
    funFact: "There are over 2,000 varieties of cheese, and it can take around 10 pounds of milk to make just one pound of cheese."
  },
  // INDEX 6 - Shows Dec 5, 2025 at 7 PM
  {
    category: "Lunch",
    puzzleNumber: 85,
    words: [
      { word: "SOUP", hint: "A warm liquid dish often served in a bowl with a spoon", revealedIndex: 0 },
      { word: "SALAD", hint: "A mix of leafy greens and vegetables, often with dressing", revealedIndex: 2 },
      { word: "MIDDAY", hint: "The time of day when lunch is typically eaten", revealedIndex: 2 },
      { word: "POTLUCK", hint: "A meal where everyone brings a dish to share", revealedIndex: 3 },
      { word: "SANDWICH", hint: "Fillings placed between two slices of bread", revealedIndex: 4 }
    ],
    funFact: "The average American will have consumed 1,500 PB&Js by the time they graduate from high school."
  },
  // INDEX 7 - Shows Dec 6, 2025 at 7 PM
  {
    category: "Rock On!",
    puzzleNumber: 86,
    words: [
      { word: "PUNK", hint: "A rebellious rock genre known for fast tempos and anti-establishment lyrics", revealedIndex: 0 },
      { word: "METAL", hint: "Heavy rock genre featuring loud, distorted guitars and powerful drums", revealedIndex: 2 },
      { word: "CLASSIC", hint: "Timeless rock from the 60s and 70s that never goes out of style", revealedIndex: 3 },
      { word: "CONCERT", hint: "A live music performance where fans gather to see their favorite bands", revealedIndex: 0 },
      { word: "SONGBIRD", hint: "A singer with a naturally beautiful, melodic voice", revealedIndex: 4 }
    ],
    funFact: "Metallica is the only band to have played on all seven continents."
  },
  // INDEX 8 - Shows Dec 7, 2025 at 7 PM
  {
    category: "Spices",
    puzzleNumber: 87,
    words: [
      { word: "SALT", hint: "Essential seasoning that enhances flavor in almost every dish", revealedIndex: 0 },
      { word: "THYME", hint: "Fragrant herb with tiny leaves, often used in soups and roasts", revealedIndex: 2 },
      { word: "PEPPER", hint: "Common table seasoning that adds a bit of heat and kick", revealedIndex: 3 },
      { word: "PAPRIKA", hint: "Red powder made from dried peppers, popular in Hungarian cuisine", revealedIndex: 0 },
      { word: "ROSEMARY", hint: "Aromatic herb with needle-like leaves, perfect with lamb and potatoes", revealedIndex: 4 }
    ],
    funFact: "By weight, paprika has more vitamin C than lemon juice."
  },
  // INDEX 9 - Shows Dec 8, 2025 at 7 PM
  {
    category: "Cats",
    puzzleNumber: 88,
    words: [
      { word: "MEOW", hint: "The signature sound a cat makes to communicate", revealedIndex: 0 },
      { word: "FURRY", hint: "Covered in soft, fluffy hair perfect for petting", revealedIndex: 2 },
      { word: "KITTEN", hint: "A baby cat, playful and full of energy", revealedIndex: 3 },
      { word: "WHISKER", hint: "Long sensory hairs on a cat's face that help them navigate", revealedIndex: 0 },
      { word: "KNEADING", hint: "When a cat pushes its paws in and out on a soft surface, like making biscuits", revealedIndex: 5 }
    ],
    funFact: "Cats have 32 muscles in each ear that allow them to rotate them 180 degrees to pinpoint sounds."
  },
  // INDEX 10 - Shows Dec 9, 2025 at 7 PM
  {
    category: "Dogs",
    puzzleNumber: 89,
    words: [
      { word: "BONE", hint: "A favorite chew treat that dogs love to gnaw on", revealedIndex: 0 },
      { word: "HOUND", hint: "A type of dog bred for hunting, known for its keen sense of smell", revealedIndex: 2 },
      { word: "BEAGLE", hint: "Friendly breed with floppy ears, famous for its nose and howl", revealedIndex: 3 },
      { word: "SERVICE", hint: "A trained dog that assists people with disabilities", revealedIndex: 0 },
      { word: "AIREDALE", hint: "The largest terrier breed, often called the 'King of Terriers'", revealedIndex: 4 }
    ],
    funFact: "Dogs have the ability to make over 100 different facial expressions, which they use to communicate with people."
  },
  // INDEX 11 - Shows Dec 10, 2025 at 7 PM
  {
    category: "At the Office",
    puzzleNumber: 90,
    words: [
      { word: "TEAM", hint: "A group of coworkers who collaborate together on projects", revealedIndex: 0 },
      { word: "STAFF", hint: "The employees who work at a company or organization", revealedIndex: 2 },
      { word: "AGENCY", hint: "A business that provides specialized services for clients", revealedIndex: 3 },
      { word: "MANAGER", hint: "The person who oversees a department or group of employees", revealedIndex: 0 },
      { word: "BUSINESS", hint: "A commercial organization that sells goods or services", revealedIndex: 4 }
    ],
    funFact: "Companies that encourage laughter see a 30% increase in productivity, and humor is not a distraction from work."
  },
  // INDEX 12 - Shows Dec 11, 2025 at 7 PM
  {
    category: "In the Kitchen",
    puzzleNumber: 91,
    words: [
      { word: "SINK", hint: "Basin with a faucet where you wash dishes and rinse food", revealedIndex: 0 },
      { word: "STOVE", hint: "Appliance with burners used for cooking food in pots and pans", revealedIndex: 2 },
      { word: "RECIPE", hint: "Written instructions that tell you how to prepare a dish", revealedIndex: 3 },
      { word: "CUPBOARD", hint: "Cabinet where you store dishes, glasses, and dry goods", revealedIndex: 0 },
      { word: "COOKWARE", hint: "Pots, pans, and other equipment used for preparing meals", revealedIndex: 4 }
    ],
    funFact: "The oldest known cookbook dates back to 1700 B.C."
  },
  // INDEX 13 - Shows Dec 12, 2025 at 7 PM
  {
    category: "Social Media",
    puzzleNumber: 92,
    words: [
      { word: "LIKE", hint: "A quick tap to show you enjoy someone's post", revealedIndex: 0 },
      { word: "VIRAL", hint: "When content spreads rapidly across the internet", revealedIndex: 2 },
      { word: "ENGAGE", hint: "To interact with content by commenting, sharing, or reacting", revealedIndex: 3 },
      { word: "COMMENT", hint: "A written response left beneath a post or video", revealedIndex: 0 },
      { word: "PLATFORM", hint: "A website or app where users share content, like Instagram or TikTok", revealedIndex: 4 }
    ],
    funFact: "Social media users spend an average of 2 hours and 24 minutes per day on social media platforms."
  },
  // INDEX 14 - Shows Dec 13, 2025 at 7 PM
  {
    category: "Pancakes",
    puzzleNumber: 93,
    words: [
      { word: "EGGS", hint: "Ingredient that helps bind the batter together", revealedIndex: 0 },
      { word: "FLOUR", hint: "The main dry ingredient that gives pancakes their structure", revealedIndex: 2 },
      { word: "SYRUP", hint: "Sweet, sticky topping poured generously over a stack", revealedIndex: 3 },
      { word: "GRIDDLE", hint: "Flat cooking surface used to make golden-brown pancakes", revealedIndex: 0 },
      { word: "HOMEMADE", hint: "Made from scratch in your own kitchen, not from a box", revealedIndex: 4 }
    ],
    funFact: "The first pancakes may have been made as far back as 12,000 years ago."
  },
  // INDEX 15 - Shows Dec 14, 2025 at 7 PM
  {
    category: "Musical Instruments",
    puzzleNumber: 94,
    words: [
      { word: "LYRE", hint: "Ancient stringed instrument played by Greek poets and musicians", revealedIndex: 0 },
      { word: "FLUTE", hint: "Woodwind instrument played by blowing air across an opening", revealedIndex: 2 },
      { word: "GUITAR", hint: "Six-stringed instrument popular in rock, country, and folk music", revealedIndex: 3 },
      { word: "UKULELE", hint: "Small four-stringed instrument from Hawaii with a cheerful sound", revealedIndex: 0 },
      { word: "KEYBOARD", hint: "Electronic instrument with black and white keys like a piano", revealedIndex: 4 }
    ],
    funFact: "A piano has 7,500 parts, which is why it can play the range of nearly an entire orchestra and is considered the 'king of instruments.'"
  },
  // INDEX 16 - Shows Dec 15, 2025 at 7 PM
  {
    category: "Soup",
    puzzleNumber: 95,
    words: [
      { word: "TACO", hint: "Tex-Mex soup topped with tortilla strips, cheese, and avocado", revealedIndex: 0 },
      { word: "BROTH", hint: "Clear, savory liquid made by simmering meat or vegetables", revealedIndex: 2 },
      { word: "BISQUE", hint: "Creamy, rich soup often made with shellfish like lobster or crab", revealedIndex: 3 },
      { word: "CHOWDER", hint: "Thick, chunky soup typically made with potatoes and clams", revealedIndex: 0 },
      { word: "BOUILLON", hint: "Concentrated stock used as a base for soups and sauces", revealedIndex: 5 }
    ],
    funFact: "The earliest evidence of soup dates back to 6000 B.C. and was likely hippopotamus soup."
  },
  // INDEX 17 - Shows Dec 16, 2025 at 7 PM
  {
    category: "Ways to Go",
    puzzleNumber: 96,
    words: [
      { word: "LANE", hint: "A narrow path or single division of a roadway", revealedIndex: 0 },
      { word: "DRIVE", hint: "A private road leading to a house, or a scenic route", revealedIndex: 2 },
      { word: "STREET", hint: "A public road in a city or town, usually lined with buildings", revealedIndex: 3 },
      { word: "HIGHWAY", hint: "A main road for fast, long-distance travel between cities", revealedIndex: 0 },
      { word: "TURNPIKE", hint: "A toll road where drivers pay a fee to travel", revealedIndex: 4 }
    ],
    funFact: "The first roads were created by animals, and the Romans built durable roads, like the Appian Way, that are still in use today."
  },
  // INDEX 18 - Shows Dec 17, 2025 at 7 PM
  {
    category: "Pasta",
    puzzleNumber: 97,
    words: [
      { word: "ZITI", hint: "Tube-shaped pasta often baked with cheese and marinara sauce", revealedIndex: 0 },
      { word: "PENNE", hint: "Cylinder pasta cut at an angle, perfect for holding chunky sauces", revealedIndex: 2 },
      { word: "SKETTY", hint: "Playful nickname for spaghetti, often used by kids", revealedIndex: 3 },
      { word: "GNOCCHI", hint: "Soft, pillowy Italian dumplings made from potatoes", revealedIndex: 0 },
      { word: "MACARONI", hint: "Curved elbow-shaped pasta famous in a cheesy American dish", revealedIndex: 4 }
    ],
    funFact: "Italy is a world leader in pasta consumption, but there are more than 600 shapes of pasta worldwide, with popular choices including spaghetti, penne, and macaroni."
  },
  // INDEX 19 - Shows Dec 18, 2025 at 7 PM
  {
    category: "Breakfast",
    puzzleNumber: 98,
    words: [
      { word: "MEAL", hint: "The first food you eat to start your day", revealedIndex: 0 },
      { word: "BACON", hint: "Crispy strips of cured pork, a breakfast favorite", revealedIndex: 2 },
      { word: "CEREAL", hint: "Crunchy grains served in a bowl with milk", revealedIndex: 3 },
      { word: "PANCAKE", hint: "Flat, round cake cooked on a griddle and stacked high", revealedIndex: 0 },
      { word: "PORRIDGE", hint: "Warm, creamy dish made by boiling oats or grains", revealedIndex: 4 }
    ],
    funFact: "The word 'breakfast' comes from two older words: 'break' (meaning to end) and 'fast' (meaning not eating for a long time). So, it means to 'break the fast' from not eating all night."
  },
  // INDEX 20 - Shows Dec 19, 2025 at 7 PM
  {
    category: "Cooking",
    puzzleNumber: 99,
    words: [
      { word: "CHOP", hint: "To cut food into smaller pieces with a knife", revealedIndex: 0 },
      { word: "WHISK", hint: "To beat ingredients quickly with a wire tool to blend or add air", revealedIndex: 2 },
      { word: "SEARED", hint: "Cooked at high heat to create a flavorful brown crust", revealedIndex: 3 },
      { word: "PREHEAT", hint: "To warm up the oven to the right temperature before baking", revealedIndex: 0 },
      { word: "MEASURED", hint: "Carefully portioned out using cups or spoons for accuracy", revealedIndex: 4 }
    ],
    funFact: "The earliest known cookbook was written in ancient Babylon around 1700 BC."
  },
  // INDEX 21 - Shows Dec 20, 2025 at 7 PM
  {
    category: "Antlers",
    puzzleNumber: 100,
    words: [
      { word: "ELK", hint: "Large North American deer known for its bugling call", revealedIndex: 0 },
      { word: "DEER", hint: "Common woodland animal, often seen with white-spotted fawns", revealedIndex: 2 },
      { word: "MOOSE", hint: "The largest member of the deer family with massive, flat antlers", revealedIndex: 3 },
      { word: "CARIBOU", hint: "Wild reindeer of North America that migrate in large herds", revealedIndex: 0 },
      { word: "REINDEER", hint: "Arctic deer famous for pulling Santa's sleigh", revealedIndex: 4 }
    ],
    funFact: "Antlers are unique to animals like deer, elk, and moose, and they are the fastest-growing animal tissue, capable of growing up to an inch a day. Antlers are shed and regrow annually, and only caribou are the exception where females also grow them."
  },
  // INDEX 22 - Shows Dec 21, 2025 at 7 PM
  {
    category: "Snow",
    puzzleNumber: 101,
    words: [
      { word: "FALL", hint: "When snow gently drops from the sky to the ground", revealedIndex: 0 },
      { word: "FLAKE", hint: "A single, delicate ice crystal with a unique shape", revealedIndex: 2 },
      { word: "FLURRY", hint: "A brief, light snowfall with swirling winds", revealedIndex: 3 },
      { word: "DRIZZLE", hint: "A light, misty precipitation, sometimes mixed with snow", revealedIndex: 0 },
      { word: "DRIFTING", hint: "When wind blows snow into piles and mounds", revealedIndex: 4 }
    ],
    funFact: "Snow is translucent, not white, and the appearance of white is due to light scattering off the ice crystals."
  },
  // INDEX 23 - Shows Dec 22, 2025 at 7 PM
  {
    category: "A Dish to Pass",
    puzzleNumber: 102,
    words: [
      { word: "FARE", hint: "Food or meals, especially the type served at an event", revealedIndex: 0 },
      { word: "FEAST", hint: "A large, celebratory meal shared with many people", revealedIndex: 2 },
      { word: "PICNIC", hint: "An outdoor meal where everyone brings food to share", revealedIndex: 3 },
      { word: "POTLUCK", hint: "A gathering where each guest contributes a dish", revealedIndex: 0 },
      { word: "FAVORITE", hint: "The dish everyone hopes someone will bring again", revealedIndex: 4 }
    ],
    funFact: "It's called 'potluck' because the term comes from the medieval practice of serving whatever was left in the pot to unexpected guests, and the meal's quality was left to 'the luck of the pot'."
  },
  // INDEX 24 - Shows Dec 23, 2025 at 7 PM
  {
    category: "Brunch",
    puzzleNumber: 103,
    words: [
      { word: "COZY", hint: "A warm, comfortable feeling perfect for a lazy morning meal", revealedIndex: 0 },
      { word: "TOAST", hint: "Crispy browned bread, often topped with avocado or jam", revealedIndex: 2 },
      { word: "QUICHE", hint: "Savory egg pie with cheese and fillings baked in a crust", revealedIndex: 3 },
      { word: "WEEKEND", hint: "The days when brunch is most popular, Saturday and Sunday", revealedIndex: 0 },
      { word: "PASTRIES", hint: "Flaky baked treats like croissants, danishes, and muffins", revealedIndex: 4 }
    ],
    funFact: "The term 'brunch' was coined in 1895 by British writer Guy Beringer, who proposed it as a Sunday meal for 'Saturday-night carousers' to help with Saturday night carousing on Sunday."
  },
  // INDEX 25 - Shows Dec 24, 2025 at 7 PM (Christmas Eve!)
  {
    category: "'Tis the Season",
    puzzleNumber: 104,
    words: [
      { word: "BELL", hint: "Ringing instrument that signals holiday cheer", revealedIndex: 0 },
      { word: "CANDY", hint: "Sweet treats like canes and chocolates enjoyed during the holidays", revealedIndex: 2 },
      { word: "JINGLE", hint: "The merry sound of small bells, often heard in holiday songs", revealedIndex: 3 },
      { word: "FESTIVE", hint: "Full of celebration, decorations, and holiday spirit", revealedIndex: 0 },
      { word: "YULETIDE", hint: "Old-fashioned word for the Christmas season", revealedIndex: 4 }
    ],
    funFact: "Jingle Bells was originally written as a Thanksgiving song."
  },
  // INDEX 26 - Shows Dec 25, 2025 at 7 PM (Christmas Day!)
  {
    category: "Christmas Tree",
    puzzleNumber: 105,
    words: [
      { word: "STAR", hint: "Shining ornament often placed at the very top of the tree", revealedIndex: 0 },
      { word: "ANGEL", hint: "Heavenly figure that sometimes crowns the treetop", revealedIndex: 2 },
      { word: "TINSEL", hint: "Sparkly, shiny strands draped over branches for shimmer", revealedIndex: 3 },
      { word: "GARLAND", hint: "A decorative string of beads, popcorn, or greenery wrapped around the tree", revealedIndex: 0 },
      { word: "DECORATE", hint: "To adorn the tree with lights, ornaments, and trimmings", revealedIndex: 4 }
    ],
    funFact: "The modern Christmas tree tradition has its roots in Germany, with the first known decorated Christmas tree appearing in Riga, Latvia, in 1510."
  },
  // INDEX 27 - Shows Dec 26, 2025 at 7 PM
  {
    category: "Time for Self-Care",
    puzzleNumber: 106,
    words: [
      { word: "REST", hint: "Taking a break to recharge your body and mind", revealedIndex: 0 },
      { word: "RELAX", hint: "To let go of stress and unwind", revealedIndex: 2 },
      { word: "GROWTH", hint: "Personal development and becoming a better version of yourself", revealedIndex: 3 },
      { word: "JOURNAL", hint: "Writing down thoughts and feelings in a notebook", revealedIndex: 0 },
      { word: "EXERCISE", hint: "Physical activity that boosts your mood and energy", revealedIndex: 4 }
    ],
    funFact: "Self-care looks different for everyone. It's about finding what works for you, which could be a massage, reading a book, or a quiet nap."
  },
  // INDEX 28 - Shows Dec 27, 2025 at 7 PM
  {
    category: "On the Slopes",
    puzzleNumber: 107,
    words: [
      { word: "SNOW", hint: "Frozen precipitation that blankets the mountain for skiing", revealedIndex: 0 },
      { word: "SKIER", hint: "A person who glides down the mountain on two long boards", revealedIndex: 2 },
      { word: "SLALOM", hint: "A race where skiers zigzag between poles down the course", revealedIndex: 3 },
      { word: "ATHLETE", hint: "A trained competitor who excels in winter sports", revealedIndex: 0 },
      { word: "DOWNHILL", hint: "The fastest alpine skiing event, racing straight down the mountain", revealedIndex: 4 }
    ],
    funFact: "Downhill skiing is the fastest non-motorized sport, with a world record speed over 158 mph achieved in speed skiing."
  },
  // INDEX 29 - Shows Dec 28, 2025 at 7 PM
  {
    category: "Pizza, pizza!",
    puzzleNumber: 108,
    words: [
      { word: "MEAT", hint: "A savory protein topping category for pizza", revealedIndex: 0 },
      { word: "SAUCE", hint: "Tomato-based spread that goes on the dough", revealedIndex: 2 },
      { word: "TOMATO", hint: "Red fruit used as the base for pizza sauce", revealedIndex: 3 },
      { word: "SAUSAGE", hint: "Spiced ground meat topping, often Italian-style", revealedIndex: 0 },
      { word: "MUSHROOM", hint: "Earthy fungus that's a popular vegetable topping", revealedIndex: 5 }
    ],
    funFact: "Pepperoni is the most popular pizza topping, with over 450 million pounds used annually."
  },
  // INDEX 30 - Shows Dec 29, 2025 at 7 PM
  {
    category: "Fancy",
    puzzleNumber: 109,
    words: [
      { word: "CHIC", hint: "Stylishly elegant and fashionably sophisticated", revealedIndex: 0 },
      { word: "FRILLY", hint: "Decorated with ruffles, lace, or elaborate trim", revealedIndex: 2 },
      { word: "ORNATE", hint: "Highly detailed and lavishly decorated", revealedIndex: 3 },
      { word: "ELEGANT", hint: "Gracefully refined and tastefully luxurious", revealedIndex: 0 },
      { word: "SUPERIOR", hint: "Of the highest quality, above all the rest", revealedIndex: 4 }
    ],
    funFact: "The term 'octothorpe' is the correct name for the '#' symbol, not 'hashtag'. Very fancy!"
  },
  // ==================================================
  // INDEX 31 - Shows Dec 30, 2025 at 7 PM
  // ==================================================
  {
    category: "No RSVP Needed",
    puzzleNumber: 110,
    words: [
      { word: "BOOK", hint: "A bound collection of pages perfect for a quiet evening in", revealedIndex: 0 },
      { word: "MOVIE", hint: "A film to watch from the comfort of your couch", revealedIndex: 2 },
      { word: "COCOA", hint: "A warm chocolate drink ideal for cozy nights", revealedIndex: 3 },
      { word: "BLANKET", hint: "A soft covering to snuggle under while relaxing", revealedIndex: 0 },
      { word: "HOMEBODY", hint: "Someone who prefers staying in over going out", revealedIndex: 4 }
    ],
    funFact: "Homebodies often use their time to explore new hobbies such as cooking, crafting, and gaming."
  },

  // ==================================================
  // INDEX 32 - Shows Dec 31, 2025 at 7 PM (New Year's Eve!)
  // ==================================================
  {
    category: "Ring in the New Year",
    puzzleNumber: 111,
    words: [
      { word: "BALL", hint: "The glittering sphere that drops in Times Square at midnight", revealedIndex: 0 },
      { word: "PARTY", hint: "A festive celebration with friends and family", revealedIndex: 2 },
      { word: "CHEER", hint: "Joyful shouts and toasts at the stroke of midnight", revealedIndex: 3 },
      { word: "CONFETTI", hint: "Colorful paper pieces thrown in celebration", revealedIndex: 0 },
      { word: "COUNTDOWN", hint: "The final seconds before the new year begins: 10, 9, 8...", revealedIndex: 5 }
    ],
    funFact: "The ball drop in NYC's Times Square started because fireworks were banned, leading to the first ball in 1907 to draw crowds instead."
  },

  // ==================================================
  // INDEX 33 - Shows Jan 1, 2026 at 7 PM (Letter Griddle Launch Day!)
  // ==================================================
  {
    category: "We 🧡 Pancakes! - Official Launch 🎉",
    puzzleNumber: 112,
    words: [
      { word: "FLIP", hint: "The mid-air turn that gives pancakes their golden sides", revealedIndex: 0 },
      { word: "SYRUP", hint: "Sweet maple topping poured generously over a stack", revealedIndex: 2 },
      { word: "BUTTER", hint: "A melting pat of this makes pancakes extra delicious", revealedIndex: 3 },
      { word: "GRIDDLE", hint: "A flat cooking surface perfect for making pancakes", revealedIndex: 0 },
      { word: "FLAPJACK", hint: "Another name for a pancake, especially in the American South", revealedIndex: 4 }
    ],
    funFact: "There are many different names for pancakes including flapjacks, griddlecakes and hotcakes. All of these other names for pancakes are the same basic ingredients and cooking method, they just may be called something different depending on region and the restaurant."
  },

  // ==================================================
  // INDEX 34 - Shows Jan 2, 2026 at 7 PM
  // ==================================================
  {
    category: "New Beginnings",
    puzzleNumber: 113,
    words: [
      { word: "ANEW", hint: "Starting over again, fresh and renewed", revealedIndex: 0 },
      { word: "FRESH", hint: "Clean and new, like the start of a new year", revealedIndex: 2 },
      { word: "DREAMY", hint: "Full of hopes and imaginative visions for the future", revealedIndex: 3 },
      { word: "JOURNEY", hint: "A long trip or path of personal growth and discovery", revealedIndex: 0 },
      { word: "ADVENTURE", hint: "An exciting experience waiting to unfold", revealedIndex: 5 }
    ],
    funFact: "The modern New Year's Day on January 1st was established by Julius Caesar in 46 B.C. to honor Janus, the Roman god of doors and beginnings, who is depicted with two faces, one looking back to the past and the other looking forward to the future."
  },

  // ================================================
  // INDEX 35 - Shows Jan 3, 2026 at 7 PM
  // ================================================
  {
    category: "Buffet",
    puzzleNumber: 114,
    words: [
      { word: "DINE", hint: "To eat a meal, especially in a formal or elegant setting", revealedIndex: 0 },
      { word: "FEAST", hint: "A large, elaborate meal celebrating a special occasion", revealedIndex: 2 },
      { word: "SUPPER", hint: "An evening meal, often lighter or more casual than dinner", revealedIndex: 3 },
      { word: "DESSERT", hint: "The sweet course served at the end of a meal", revealedIndex: 0 },
      { word: "BEVERAGE", hint: "Any drink, from water to wine to coffee", revealedIndex: 4 }
    ],
    funFact: "In the US, only about 29% of people sit down for dinner at a table every day, while roughly 70% of meals are eaten outside the home."
  },

  // ================================================
  // INDEX 36 - Shows Jan 4, 2026 at 7 PM
  // ================================================
  {
    category: "Deserts",
    puzzleNumber: 115,
    words: [
      { word: "ARID", hint: "Extremely dry, with little or no rainfall", revealedIndex: 0 },
      { word: "OASIS", hint: "A fertile green spot in a desert where water is found", revealedIndex: 2 },
      { word: "CACTUS", hint: "A spiny plant that thrives in dry, hot environments", revealedIndex: 3 },
      { word: "DROUGHT", hint: "A prolonged period of abnormally low rainfall", revealedIndex: 0 },
      { word: "DESOLATE", hint: "Barren, empty, and lifeless landscape", revealedIndex: 4 }
    ],
    funFact: "Antarctica is the world's largest desert, which is classified as such because of its extremely low precipitation, not its temperature."
  },

  // ================================================
  // INDEX 37 - Shows Jan 5, 2026 at 7 PM
  // ================================================
  {
    category: "Cereal",
    puzzleNumber: 116,
    words: [
      { word: "OATS", hint: "A hearty grain often eaten as oatmeal or in granola", revealedIndex: 0 },
      { word: "WHEAT", hint: "A golden grain used to make bread and pasta", revealedIndex: 2 },
      { word: "BARLEY", hint: "An ancient grain used in soups, stews, and brewing beer", revealedIndex: 3 },
      { word: "FROSTED", hint: "Coated with a sweet, sugary glaze on breakfast flakes", revealedIndex: 0 },
      { word: "CINNAMON", hint: "A warm, sweet spice that flavors many breakfast cereals", revealedIndex: 4 }
    ],
    funFact: "The word \"cereal\" comes from \"Cerealia,\" a major festival in ancient Rome that honored Ceres, the goddess of agriculture."
  },

  // ================================================
  // INDEX 38 - Shows Jan 6, 2026 at 7 PM
  // ================================================
  {
    category: "Ensemble",
    puzzleNumber: 117,
    words: [
      { word: "GARB", hint: "Clothing or dress, especially of a distinctive style", revealedIndex: 0 },
      { word: "COVER", hint: "Something worn to protect or conceal the body", revealedIndex: 2 },
      { word: "OUTFIT", hint: "A coordinated set of clothes worn together", revealedIndex: 3 },
      { word: "GARMENT", hint: "Any article of clothing, from shirts to pants", revealedIndex: 0 },
      { word: "COSTUME", hint: "Special attire worn for performances or occasions", revealedIndex: 4 }
    ],
    funFact: "Buttons were invented around 3,500 years before buttonholes existed. People used loops to fasten items until the buttonhole was created."
  },

  // ================================================
  // INDEX 39 - Shows Jan 7, 2026 at 7 PM
  // ================================================
  {
    category: "Backpack",
    puzzleNumber: 118,
    words: [
      { word: "TOTE", hint: "A large bag for carrying items, often open at the top", revealedIndex: 0 },
      { word: "STRAP", hint: "A strip of material used to secure or carry something", revealedIndex: 2 },
      { word: "POCKET", hint: "A small pouch sewn into a bag for storing items", revealedIndex: 3 },
      { word: "CAMPING", hint: "An outdoor activity where backpacks are essential gear", revealedIndex: 0 },
      { word: "CARRYALL", hint: "A large bag or container for holding many things", revealedIndex: 4 }
    ],
    funFact: "The term \"backpack\" became common around 1910, and while early versions were for military and outdoor use, they were introduced to students more recently."
  },

  // ================================================
  // INDEX 40 - Shows Jan 8, 2026 at 7 PM
  // ================================================
  {
    category: "Water💦",
    puzzleNumber: 119,
    words: [
      { word: "FLOW", hint: "To move steadily and continuously in a current", revealedIndex: 0 },
      { word: "VAPOR", hint: "Water in its gaseous form, like steam or mist", revealedIndex: 2 },
      { word: "STREAM", hint: "A small, narrow river flowing through the land", revealedIndex: 3 },
      { word: "TRICKLE", hint: "A thin, slow flow of liquid", revealedIndex: 0 },
      { word: "DOWNPOUR", hint: "A heavy, sudden rainfall", revealedIndex: 4 }
    ],
    funFact: "Water is the only substance on Earth found naturally in three forms: liquid, gas, and solid."
  },

  // ================================================
  // INDEX 41 - Shows Jan 9, 2026 at 7 PM
  // ================================================
  {
    category: "Road Trip",
    puzzleNumber: 120,
    words: [
      { word: "ROAM", hint: "To travel aimlessly from place to place", revealedIndex: 0 },
      { word: "JAUNT", hint: "A short journey taken for pleasure", revealedIndex: 2 },
      { word: "WANDER", hint: "To walk or travel without a fixed destination", revealedIndex: 3 },
      { word: "MIGRATE", hint: "To move from one region to another, often seasonally", revealedIndex: 0 },
      { word: "NAVIGATE", hint: "To plan and direct the route of a journey", revealedIndex: 4 }
    ],
    funFact: "The Pan-American Highway network stretches nearly 19,000 miles from Alaska to Argentina."
  },

  // ================================================
  // INDEX 42 - Shows Jan 10, 2026 at 7 PM
  // ================================================
  {
    category: "Weather",
    puzzleNumber: 121,
    words: [
      { word: "WIND", hint: "Moving air caused by differences in atmospheric pressure", revealedIndex: 0 },
      { word: "CLOUD", hint: "A visible mass of water droplets floating in the sky", revealedIndex: 2 },
      { word: "REPORT", hint: "A forecast telling you what conditions to expect", revealedIndex: 3 },
      { word: "CLIMATE", hint: "The long-term pattern of weather in a region", revealedIndex: 0 },
      { word: "SUNSHINE", hint: "Bright, warm light from the sun on a clear day", revealedIndex: 4 }
    ],
    funFact: "Fluffy clouds are full of tiny water droplets, or ice crystals. Fog is just a cloud touching the ground."
  },

  // ================================================
  // INDEX 43 - Shows Jan 11, 2026 at 7 PM
  // ================================================
  {
    category: "Mountains",
    puzzleNumber: 122,
    words: [
      { word: "HILL", hint: "A small, rounded elevation of land, lower than a mountain", revealedIndex: 0 },
      { word: "RANGE", hint: "A chain of mountains connected in a line", revealedIndex: 2 },
      { word: "RIDGED", hint: "Having a long, narrow elevated crest or edge", revealedIndex: 3 },
      { word: "VOLCANO", hint: "A mountain that can erupt with lava and ash", revealedIndex: 0 },
      { word: "HILLSIDE", hint: "The sloping side of a hill or mountain", revealedIndex: 4 }
    ],
    funFact: "More than half of the world's fresh water originates in mountain sources, making mountains the planet's \"water towers.\""
  },

  // ================================================
  // INDEX 44 - Shows Jan 12, 2026 at 7 PM
  // ================================================
  {
    category: "Now you see me, now you don't",
    puzzleNumber: 123,
    words: [
      { word: "MASK", hint: "A covering worn to hide or protect the face", revealedIndex: 0 },
      { word: "MIMIC", hint: "To imitate or copy the appearance of something else", revealedIndex: 2 },
      { word: "COVERT", hint: "Hidden or secret, not openly displayed", revealedIndex: 3 },
      { word: "CONCEAL", hint: "To keep something from being seen or discovered", revealedIndex: 0 },
      { word: "DISGUISE", hint: "An altered appearance to hide one's true identity", revealedIndex: 4 }
    ],
    funFact: "Animals use sand, smells, and even dazzle patterns to confuse enemies, while stick insects sway like twigs."
  },

  // =============================================
  // INDEX 45 - Shows Jan 13, 2026 at 7 PM
  // =============================================
  {
    category: "Map It!",
    puzzleNumber: 124,
    words: [
      { word: "PLOT", hint: "To mark or plan a course on a map", revealedIndex: 0 },
      { word: "GUIDE", hint: "A reference that helps you find your way", revealedIndex: 2 },
      { word: "SKETCH", hint: "To draw a rough outline or representation quickly", revealedIndex: 3 },
      { word: "DIAGRAM", hint: "A simplified drawing showing layout or relationships", revealedIndex: 0 },
      { word: "POSITION", hint: "The specific place where something is located", revealedIndex: 4 },
    ],
    funFact: "Maps are full of secrets! From fake towns designed to catch copycats to ancient cave drawings of stars, cartographers have hidden surprises in their work for centuries. 🗺️",
  },

  // =============================================
  // INDEX 46 - Shows Jan 14, 2026 at 7 PM
  // =============================================
  {
    category: "Shoes",
    puzzleNumber: 125,
    words: [
      { word: "MULE", hint: "A backless slip-on shoe or slipper", revealedIndex: 0 },
      { word: "FLATS", hint: "Shoes with little to no heel", revealedIndex: 2 },
      { word: "SADDLE", hint: "A two-toned oxford shoe popular in the 1950s", revealedIndex: 3 },
      { word: "HIKING", hint: "Sturdy boots designed for trails and outdoor terrain", revealedIndex: 0 },
      { word: "MOCCASIN", hint: "Soft leather shoe originally made by Native Americans", revealedIndex: 4 },
    ],
    funFact: "Step back in time! Ancient Romans were the first to make distinct left and right shoes, a major comfort improvement that we still enjoy today. 👟",
  },

  // =============================================
  // INDEX 47 - Shows Jan 15, 2026 at 7 PM
  // =============================================
  {
    category: "Beverage",
    puzzleNumber: 126,
    words: [
      { word: "SODA", hint: "A carbonated sweet drink, also called pop", revealedIndex: 0 },
      { word: "FIZZY", hint: "Bubbly and effervescent, full of tiny bubbles", revealedIndex: 2 },
      { word: "COFFEE", hint: "A caffeinated drink brewed from roasted beans", revealedIndex: 3 },
      { word: "REFRESH", hint: "To restore energy or make something feel new again", revealedIndex: 0 },
      { word: "MILKSHAKE", hint: "A thick, creamy drink blended with ice cream", revealedIndex: 4 },
    ],
    funFact: "Coffee was discovered in Ethiopia by a goat herder who noticed his goats becoming energetic after eating coffee cherries, which are technically a fruit!",
  },

  // =============================================
  // INDEX 48 - Shows Jan 16, 2026 at 7 PM
  // =============================================
  {
    category: "Weekend",
    puzzleNumber: 127,
    words: [
      { word: "HIKE", hint: "A long walk outdoors, often on trails or in nature", revealedIndex: 0 },
      { word: "MOVIE", hint: "A film you watch at the theater or at home", revealedIndex: 2 },
      { word: "SPORTS", hint: "Athletic activities like basketball, soccer, or tennis", revealedIndex: 3 },
      { word: "EXPLORE", hint: "To travel and discover new places or things", revealedIndex: 0 },
      { word: "RECREATION", hint: "Activities done for enjoyment during free time", revealedIndex: 4 },
    ],
    funFact: "The word 'weekend' first popped up in the late 1600s, when it literally meant the end of the week. But by the late 1800s, people started using it to mean Saturday and Sunday!",
  },

  // =============================================
  // INDEX 49 - Shows Jan 17, 2026 at 7 PM
  // =============================================
  {
    category: "Bookstore",
    puzzleNumber: 128,
    words: [
      { word: "PAGE", hint: "A single sheet in a book", revealedIndex: 0 },
      { word: "NOVEL", hint: "A long fictional story in book form", revealedIndex: 2 },
      { word: "POETRY", hint: "Written verses expressing emotions and ideas", revealedIndex: 3 },
      { word: "JOURNAL", hint: "A book for writing personal thoughts or records", revealedIndex: 0 },
      { word: "TEXTBOOK", hint: "An educational book used for studying a subject", revealedIndex: 4 },
    ],
    funFact: "Visiting bookstores can inspire creativity and spark new ideas! 📚",
  },

  // =============================================
  // INDEX 50 - Shows Jan 18, 2026 at 7 PM
  // =============================================
  {
    category: "Martin Luther King Jr.",
    puzzleNumber: 129,
    words: [
      { word: "FREE", hint: "Not held captive or restricted", revealedIndex: 0 },
      { word: "MARCH", hint: "To walk together in protest or celebration", revealedIndex: 2 },
      { word: "PEACE", hint: "Freedom from conflict or disturbance", revealedIndex: 3 },
      { word: "FREEDOM", hint: "The state of being free from oppression", revealedIndex: 0 },
      { word: "SPEAKER", hint: "Someone who delivers speeches to an audience", revealedIndex: 4 },
    ],
    funFact: "Martin Luther King Jr. was a brilliant student who entered college at 15. He won the Nobel Peace Prize at age 35, the youngest recipient at the time.",
  },

  // =============================================
  // INDEX 51 - Shows Jan 19, 2026 at 7 PM
  // =============================================
  {
    category: "Collegiate",
    puzzleNumber: 130,
    words: [
      { word: "DORM", hint: "A residence hall where students live on campus", revealedIndex: 0 },
      { word: "STUDY", hint: "To learn and review material for classes", revealedIndex: 2 },
      { word: "CAMPUS", hint: "The grounds and buildings of a college", revealedIndex: 3 },
      { word: "LECTURE", hint: "A talk given by a professor to students", revealedIndex: 0 },
      { word: "GRADUATE", hint: "To complete a degree and receive a diploma", revealedIndex: 4 },
    ],
    funFact: "Southampton College had Kermit the Frog as a commencement speaker in 1996! Oberlin College students can rent original paintings by masters like Picasso for just $5 a semester.",
  },

  // =============================================
  // INDEX 52 - Shows Jan 20, 2026 at 7 PM
  // =============================================
  {
    category: "Bread",
    puzzleNumber: 131,
    words: [
      { word: "RISE", hint: "What dough does when yeast activates", revealedIndex: 0 },
      { word: "CRUST", hint: "The golden outer layer of a baked loaf", revealedIndex: 2 },
      { word: "CRUMBY", hint: "Full of small dry pieces that break off", revealedIndex: 3 },
      { word: "BUTTERY", hint: "Rich and smooth like melted spread", revealedIndex: 0 },
      { word: "SANDWICH", hint: "Two slices with fillings in between", revealedIndex: 4 },
    ],
    funFact: "Ancient Egyptians used bread as money! A rolled-up piece of white bread served as a rudimentary eraser for graphite pencils before the invention of rubber erasers!",
  },

  // =============================================
  // INDEX 53 - Shows Jan 21, 2026 at 7 PM
  // =============================================
  {
    category: "Detective",
    puzzleNumber: 132,
    words: [
      { word: "PIPE", hint: "A smoking accessory associated with Sherlock Holmes", revealedIndex: 0 },
      { word: "SOLVE", hint: "To find the answer to a mystery or problem", revealedIndex: 2 },
      { word: "DETAIL", hint: "A small but important piece of information", revealedIndex: 3 },
      { word: "MYSTERY", hint: "Something unknown that needs to be figured out", revealedIndex: 0 },
      { word: "SHERLOCK", hint: "Famous fictional detective created by Arthur Conan Doyle", revealedIndex: 4 },
    ],
    funFact: "The term 'detective' was not in common use until a crime writer invented it less than two centuries ago.",
  },

  // =============================================
  // INDEX 54 - Shows Jan 22, 2026 at 7 PM
  // =============================================
  {
    category: "Skygazing",
    puzzleNumber: 133,
    words: [
      { word: "STAR", hint: "A bright point of light in the night sky", revealedIndex: 0 },
      { word: "CLOUD", hint: "A white or gray mass floating in the sky", revealedIndex: 2 },
      { word: "SUNSET", hint: "When the sun dips below the horizon in the evening", revealedIndex: 3 },
      { word: "MOONLIT", hint: "Illuminated by the glow of the moon", revealedIndex: 0 },
      { word: "DARKNESS", hint: "The absence of light in the night sky", revealedIndex: 4 },
    ],
    funFact: "On a clear day, the sky appears blue because air molecules scatter sunlight in an effect known as Rayleigh Scattering. Blue light scatters more efficiently than red light!",
  },

  // =============================================
  // INDEX 55 - Shows Jan 23, 2026 at 7 PM
  // =============================================
  {
    category: "Lakehouse",
    puzzleNumber: 134,
    words: [
      { word: "FISH", hint: "Aquatic creatures you might catch from the dock", revealedIndex: 0 },
      { word: "CANOE", hint: "A narrow boat you paddle through the water", revealedIndex: 2 },
      { word: "SNOOZE", hint: "To take a lazy afternoon nap", revealedIndex: 3 },
      { word: "BONFIRE", hint: "An outdoor fire for warmth and gathering", revealedIndex: 0 },
      { word: "HAMMOCK", hint: "A swinging bed hung between two trees", revealedIndex: 4 },
    ],
    funFact: "The Great Lakes hold 21% of the world's freshwater!",
  },

  // =============================================
  // INDEX 56 - Shows Jan 24, 2026 at 7 PM
  // =============================================
  {
    category: "Pie",
    puzzleNumber: 135,
    words: [
      { word: "ROLL", hint: "To flatten dough with a cylindrical tool", revealedIndex: 0 },
      { word: "FRUIT", hint: "A sweet filling made from apples, berries, or cherries", revealedIndex: 2 },
      { word: "PASTRY", hint: "A baked dough used for crusts and shells", revealedIndex: 3 },
      { word: "FILLING", hint: "The sweet or savory mixture inside a crust", revealedIndex: 0 },
      { word: "MERINGUE", hint: "A fluffy topping made from whipped egg whites and sugar", revealedIndex: 4 },
    ],
    funFact: "Over 186 million pies are sold in U.S. grocery stores annually, with apple, pumpkin, and cherry being top favorites! 🥧",
  },

  // =============================================
  // INDEX 57 - Shows Jan 25, 2026 at 7 PM
  // =============================================
  {
    category: "Snacking",
    puzzleNumber: 136,
    words: [
      { word: "NOSH", hint: "To eat snacks or light bites between meals", revealedIndex: 0 },
      { word: "GRAZE", hint: "To eat small amounts throughout the day", revealedIndex: 2 },
      { word: "MORSEL", hint: "A small piece or bite of food", revealedIndex: 3 },
      { word: "MUNCHIE", hint: "A craving for something to snack on", revealedIndex: 0 },
      { word: "NIBBLING", hint: "Eating in small, delicate bites", revealedIndex: 4 },
    ],
    funFact: "Potato chips were invented in 1853 by Chef George Crum in Saratoga Springs, NY, after a customer complained fries were too thick. Crum sliced potatoes paper-thin and fried them crispy!",
  },

  // =============================================
  // INDEX 58 - Shows Jan 26, 2026 at 7 PM
  // =============================================
  {
    category: "Chocolate",
    puzzleNumber: 137,
    words: [
      { word: "DARK", hint: "A rich, intense variety with less sugar", revealedIndex: 0 },
      { word: "FUDGE", hint: "A soft, dense confection often made with cocoa", revealedIndex: 2 },
      { word: "FLAVOR", hint: "The distinctive taste of a food or drink", revealedIndex: 3 },
      { word: "VELVETY", hint: "Smooth and rich in texture", revealedIndex: 0 },
      { word: "DECADENT", hint: "Luxuriously rich and indulgent", revealedIndex: 4 },
    ],
    funFact: "Chocolate cake's history traces back to the 18th century when grinding cocoa beans became feasible, with the first recipe appearing in 1847. 🍫",
  },

  // =============================================
  // INDEX 59 - Shows Jan 27, 2026 at 7 PM
  // =============================================
  {
    category: "Tablet",
    puzzleNumber: 138,
    words: [
      { word: "SURF", hint: "To browse the internet casually", revealedIndex: 0 },
      { word: "GAMES", hint: "Digital entertainment apps you play", revealedIndex: 2 },
      { word: "STYLUS", hint: "A pen-like tool for touchscreen writing", revealedIndex: 3 },
      { word: "CHARGER", hint: "A device that replenishes battery power", revealedIndex: 0 },
      { word: "SHOPPING", hint: "Buying things online with a tap", revealedIndex: 4 },
    ],
    funFact: "The GridPad, released in 1989 by Grid Systems, is considered the first commercially successful tablet computer, though it weighed 4.5 pounds and used a stylus!",
  },

  // =============================================
  // INDEX 60 - Shows Jan 28, 2026 at 7 PM
  // =============================================
  {
    category: "Artwork",
    puzzleNumber: 139,
    words: [
      { word: "FILM", hint: "A motion picture or the material used in old cameras", revealedIndex: 0 },
      { word: "PRINT", hint: "A reproduction of an image on paper", revealedIndex: 2 },
      { word: "CANVAS", hint: "A fabric surface for painting", revealedIndex: 3 },
      { word: "TINTYPE", hint: "An old photographic technique on metal plates", revealedIndex: 0 },
      { word: "PAINTING", hint: "A picture created with brushes and pigments", revealedIndex: 4 },
    ],
    funFact: "Vincent van Gogh only sold one painting during his lifetime.",
  },

  // =============================================
  // INDEX 61 - Shows Jan 29, 2026 at 7 PM
  // =============================================
  {
    category: "Run",
    puzzleNumber: 140,
    words: [
      { word: "DASH", hint: "A quick, short burst of speed", revealedIndex: 0 },
      { word: "TRAIN", hint: "To practice and prepare for a race", revealedIndex: 2 },
      { word: "SPRINT", hint: "Running at top speed for a short distance", revealedIndex: 3 },
      { word: "HYDRATE", hint: "To drink water and replenish fluids", revealedIndex: 0 },
      { word: "MARATHON", hint: "A long-distance race of 26.2 miles", revealedIndex: 4 },
    ],
    funFact: "In the Victorian era, some runners would drink champagne as an energy drink, a practice now known to be counterproductive!",
  },

  // =============================================
  // INDEX 62 - Shows Jan 30, 2026 at 7 PM
  // =============================================
  {
    category: "Furnishings",
    puzzleNumber: 141,
    words: [
      { word: "SOFA", hint: "A long upholstered seat for multiple people", revealedIndex: 0 },
      { word: "CHAIR", hint: "A seat with a back for one person", revealedIndex: 2 },
      { word: "CANOPY", hint: "A fabric covering over a bed frame", revealedIndex: 3 },
      { word: "OTTOMAN", hint: "A cushioned footstool or storage seat", revealedIndex: 0 },
      { word: "LOVESEAT", hint: "A small sofa designed for two people", revealedIndex: 4 },
    ],
    funFact: "Winged-back chairs were originally designed with 'wings' to keep people warm by blocking drafts!",
  },

  // =============================================
  // INDEX 63 - Shows Jan 31, 2026 at 7 PM
  // =============================================
  {
    category: "Swimming",
    puzzleNumber: 142,
    words: [
      { word: "POOL", hint: "A man-made body of water for swimming", revealedIndex: 0 },
      { word: "DIVER", hint: "Someone who plunges headfirst into water", revealedIndex: 2 },
      { word: "STROKE", hint: "A style of arm and leg movement in water", revealedIndex: 3 },
      { word: "SWIMMER", hint: "A person who moves through water", revealedIndex: 0 },
      { word: "PADDLING", hint: "Moving hands and feet gently in water", revealedIndex: 4 },
    ],
    funFact: "The oldest known evidence of swimming dates back to 2500 BC, with drawings from ancient Egypt!",
  },

  // =============================================
  // INDEX 64 - Shows Feb 1, 2026 at 7 PM
  // =============================================
  {
    category: "Groundhog",
    puzzleNumber: 143,
    words: [
      { word: "PHIL", hint: "The famous furry forecaster from Punxsutawney", revealedIndex: 0 },
      { word: "SPRING", hint: "The warm season that may arrive early or late", revealedIndex: 2 },
      { word: "WINTER", hint: "The cold season that might stick around six more weeks", revealedIndex: 3 },
      { word: "SHADOW", hint: "What the critter sees that determines his prediction", revealedIndex: 0 },
      { word: "FORECAST", hint: "A prediction about future weather conditions", revealedIndex: 4 },
    ],
    funFact: "The predicting groundhog is called a prognosticator, a term for someone who foretells future events. Despite the hype, Phil's predictions are only correct about 39% of the time, which is statistically worse than a coin flip. 🦫",
  },

  // =============================================
  // INDEX 65 - Shows Feb 2, 2026 at 7 PM
  // =============================================
  {
    category: "Mardi Gras",
    puzzleNumber: 144,
    words: [
      { word: "GOLD", hint: "One of the iconic colors representing power", revealedIndex: 0 },
      { word: "GREEN", hint: "One of the iconic colors representing faith", revealedIndex: 2 },
      { word: "PURPLE", hint: "One of the iconic colors representing justice", revealedIndex: 3 },
      { word: "PARADES", hint: "Festive processions with floats and marching bands", revealedIndex: 0 },
      { word: "CARNIVAL", hint: "A season of festivities before Lent begins", revealedIndex: 4 },
    ],
    funFact: "Famously celebrated in New Orleans but also globally, Mardi Gras features secret societies, or Krewes, and iconic colors: purple symbolizes justice, gold stands for power, and green represents faith. 🎭",
  },

  // =============================================
  // INDEX 66 - Shows Feb 3, 2026 at 7 PM
  // =============================================
  {
    category: "Going to the Movies",
    puzzleNumber: 145,
    words: [
      { word: "SHOW", hint: "A scheduled screening at the theater", revealedIndex: 0 },
      { word: "FLICK", hint: "A casual term for a film or movie", revealedIndex: 2 },
      { word: "SCREEN", hint: "The large surface where images are projected", revealedIndex: 3 },
      { word: "PICTURE", hint: "Another word for a motion picture or film", revealedIndex: 0 },
      { word: "ANIMATED", hint: "A type of film made with drawings or computer graphics", revealedIndex: 4 },
    ],
    funFact: "Many modern theaters make more money from popcorn than from ticket sales, even though the popcorn costs more per ounce than a filet mignon. 🎬",
  },

  // =============================================
  // INDEX 67 - Shows Feb 4, 2026 at 7 PM
  // =============================================
  {
    category: "On the Table",
    puzzleNumber: 146,
    words: [
      { word: "BOWL", hint: "A deep, rounded dish for soup or cereal", revealedIndex: 0 },
      { word: "PLATE", hint: "A flat dish for serving a main course", revealedIndex: 2 },
      { word: "SAUCER", hint: "A small shallow dish that goes under a cup", revealedIndex: 3 },
      { word: "PLATTER", hint: "A large serving dish for meats or appetizers", revealedIndex: 0 },
      { word: "PLACEMAT", hint: "A protective mat placed under a table setting", revealedIndex: 4 },
    ],
    funFact: "To remember the placement of the bread plate and dessert, make a lowercase 'b' with your left hand and 'd' with your right by touching your thumb and index finger. The 'b' is for the bread plate on the left, and the 'd' is for dessert on the right. 🍽️",
  },

  // =============================================
  // INDEX 68 - Shows Feb 5, 2026 at 7 PM
  // =============================================
  {
    category: "Frozen",
    puzzleNumber: 147,
    words: [
      { word: "COLD", hint: "Having a low temperature", revealedIndex: 0 },
      { word: "POLAR", hint: "Relating to the icy regions near the North or South Pole", revealedIndex: 2 },
      { word: "ARCTIC", hint: "The frigid region surrounding the North Pole", revealedIndex: 3 },
      { word: "BITING", hint: "Describes a sharp, piercing chill in the air", revealedIndex: 0 },
      { word: "FREEZING", hint: "Extremely cold, at or below 32 degrees Fahrenheit", revealedIndex: 4 },
    ],
    funFact: "While you might think it's cold, Earth is actually closest to the sun during the Northern Hemisphere's winter. ❄️",
  },

  // =============================================
  // INDEX 69 - Shows Feb 6, 2026 at 7 PM
  // =============================================
  {
    category: "Tea",
    puzzleNumber: 148,
    words: [
      { word: "BREW", hint: "To prepare by soaking in hot water", revealedIndex: 0 },
      { word: "STEEP", hint: "To soak leaves in hot water to extract flavor", revealedIndex: 2 },
      { word: "KETTLE", hint: "A container used to boil water", revealedIndex: 3 },
      { word: "INFUSER", hint: "A device that holds loose leaves while they soak", revealedIndex: 0 },
      { word: "STRAINER", hint: "A tool used to filter out leaves from the liquid", revealedIndex: 4 },
    ],
    funFact: "According to legend, Chinese Emperor Shennong discovered tea in 2737 BC when leaves from a wild tree accidentally fell into his pot of boiling water. 🫖",
  },

  // =============================================
  // INDEX 70 - Shows Feb 7, 2026 at 7 PM
  // =============================================
  {
    category: "Crafting",
    puzzleNumber: 149,
    words: [
      { word: "ARTS", hint: "Creative activities involving skill and imagination", revealedIndex: 0 },
      { word: "HOBBY", hint: "A leisure activity done for enjoyment", revealedIndex: 2 },
      { word: "CREATE", hint: "To make or bring something into existence", revealedIndex: 3 },
      { word: "DESIGNS", hint: "Plans and makes something with purpose", revealedIndex: 0 },
      { word: "SKILLFUL", hint: "Having or showing expertise and ability", revealedIndex: 4 },
    ],
    funFact: "Historically, the word 'craft' comes from an Old English word meaning 'skill or strength'. 🎨",
  },

  // =============================================
  // INDEX 71 - Shows Feb 8, 2026 at 7 PM
  // =============================================
  {
    category: "Farm",
    puzzleNumber: 150,
    words: [
      { word: "CROP", hint: "Plants grown for food or profit", revealedIndex: 0 },
      { word: "RURAL", hint: "Relating to the countryside rather than the city", revealedIndex: 2 },
      { word: "CATTLE", hint: "Cows and bulls", revealedIndex: 3 },
      { word: "TRACTOR", hint: "A powerful vehicle used for pulling farm equipment", revealedIndex: 0 },
      { word: "IRRIGATE", hint: "To supply land with water for growing crops", revealedIndex: 4 },
    ],
    funFact: "The average ear of corn has 800 kernels, and it's common for the rows to be an even number, often 16. 🌽",
  },

  // =============================================
  // INDEX 72 - Shows Feb 9, 2026 at 7 PM
  // =============================================
  {
    category: "Sunny",
    puzzleNumber: 151,
    words: [
      { word: "BEAM", hint: "A ray or shaft of light", revealedIndex: 0 },
      { word: "SOLAR", hint: "Relating to or derived from the sun", revealedIndex: 2 },
      { word: "GOLDEN", hint: "A warm, bright yellow color like sunshine", revealedIndex: 3 },
      { word: "GLARING", hint: "Shining with a harsh, dazzling light", revealedIndex: 0 },
      { word: "DAYLIGHT", hint: "The natural light of the sun during the day", revealedIndex: 4 },
    ],
    funFact: "The Sun's diameter is about 865,370 miles, meaning over one million Earths could fit inside it. ☀️",
  },

  // =============================================
  // INDEX 73 - Shows Feb 10, 2026 at 7 PM
  // =============================================
  {
    category: "Computer",
    puzzleNumber: 152,
    words: [
      { word: "APPS", hint: "Software programs designed for specific tasks", revealedIndex: 0 },
      { word: "MOUSE", hint: "A handheld device used to move a cursor", revealedIndex: 2 },
      { word: "SCREEN", hint: "The display surface where images appear", revealedIndex: 3 },
      { word: "PROGRAM", hint: "Set of instructions that tell a computer what to do", revealedIndex: 0 },
      { word: "KEYBOARD", hint: "A panel of keys used for typing", revealedIndex: 4 },
    ],
    funFact: "In 1947, engineers found a moth stuck in a relay of the Harvard Mark II computer, causing a malfunction. They literally 'debugged' the machine by removing the insect, coining the term. 🐛",
  },

  // =============================================
  // INDEX 74 - Shows Feb 11, 2026 at 7 PM
  // =============================================
  {
    category: "Lincoln",
    puzzleNumber: 153,
    words: [
      { word: "TALL", hint: "Having great height", revealedIndex: 0 },
      { word: "CABIN", hint: "A small rustic dwelling made of logs", revealedIndex: 2 },
      { word: "HONEST", hint: "Truthful and sincere, a famous nickname", revealedIndex: 3 },
      { word: "DEBATER", hint: "One who argues or discusses opposing viewpoints", revealedIndex: 0 },
      { word: "WRESTLER", hint: "One who competes in a grappling sport", revealedIndex: 4 },
    ],
    funFact: "Abraham Lincoln was the tallest U.S. President (6'4\"), the only President with a patent (for a boat lifter!), a gifted wrestler, a cat lover who held seances, and a prolific storyteller who stored documents in his top hat, but he had no middle name and lost many early elections before becoming president. 🎩",
  },

  // =============================================
  // INDEX 75 - Shows Feb 12, 2026 at 7 PM
  // =============================================
  {
    category: "Library",
    puzzleNumber: 154,
    words: [
      { word: "CARD", hint: "An item used to borrow books and materials", revealedIndex: 0 },
      { word: "STUDY", hint: "To read and learn about a subject", revealedIndex: 2 },
      { word: "GOOGLE", hint: "A popular search engine for finding information", revealedIndex: 3 },
      { word: "ARCHIVE", hint: "A collection of historical documents or records", revealedIndex: 0 },
      { word: "RESEARCH", hint: "The systematic investigation of a topic", revealedIndex: 4 },
    ],
    funFact: "Libraries are more than just books, with some loaning items like fishing poles or cake pans, and the largest one, the Library of Congress, has over 160 million items on 838 miles of shelves. 📚",
  },

  // =============================================
  // INDEX 76 - Shows Feb 13, 2026 at 7 PM
  // =============================================
  {
    category: "Romance",
    puzzleNumber: 155,
    words: [
      { word: "LOVE", hint: "A deep affection for someone special", revealedIndex: 0 },
      { word: "SWEET", hint: "Endearing, kind, or sugary", revealedIndex: 2 },
      { word: "WARMTH", hint: "A feeling of affection or coziness", revealedIndex: 3 },
      { word: "PASSION", hint: "Intense emotion or strong feeling", revealedIndex: 0 },
      { word: "DEVOTION", hint: "Loyal commitment and deep love", revealedIndex: 4 },
    ],
    funFact: "Romance novels consistently rank as the best-selling fiction books and generate over a billion dollars in annual sales. 💕",
  },

  // =============================================
  // INDEX 77 - Shows Feb 14, 2026 at 7 PM
  // =============================================
  {
    category: "Horses",
    puzzleNumber: 156,
    words: [
      { word: "SHOE", hint: "A metal plate on a hoof for protection", revealedIndex: 0 },
      { word: "STABLE", hint: "A building where horses are kept", revealedIndex: 2 },
      { word: "SADDLE", hint: "A seat fastened on a horse's back for riding", revealedIndex: 3 },
      { word: "FARRIER", hint: "A specialist who trims hooves and fits horseshoes", revealedIndex: 0 },
      { word: "DRESSAGE", hint: "An equestrian sport of precise, controlled movements", revealedIndex: 4 },
    ],
    funFact: "A horse needs to eat grass or hay for about 16 hours a day and can drink up to 10 or more gallons of water daily, depending on climate. 🐴",
  },

  // =============================================
  // INDEX 78 - Shows Feb 15, 2026 at 7 PM
  // =============================================
  {
    category: "U.S. Presidents",
    puzzleNumber: 157,
    words: [
      { word: "POLK", hint: "11th President who expanded U.S. territory westward", revealedIndex: 0 },
      { word: "ADAMS", hint: "A surname shared by the 2nd and 6th Presidents", revealedIndex: 2 },
      { word: "TRUMAN", hint: "33rd President who made the decision to use atomic weapons", revealedIndex: 3 },
      { word: "JOHNSON", hint: "A surname shared by the 17th and 36th Presidents", revealedIndex: 0 },
      { word: "ROOSEVELT", hint: "A surname shared by the 26th and 32nd Presidents", revealedIndex: 4 },
    ],
    funFact: "No U.S. President's last name starts with the letter 'S,' despite 'S' being the most common starting letter for English words. 🇺🇸",
  },

  // =============================================
  // INDEX 79 - Shows Feb 16, 2026 at 7 PM
  // =============================================
  {
    category: "Tater Tots",
    puzzleNumber: 158,
    words: [
      { word: "PUFF", hint: "To swell or expand with air", revealedIndex: 0 },
      { word: "CRUST", hint: "A crispy outer layer formed when cooked", revealedIndex: 2 },
      { word: "POTATO", hint: "The starchy vegetable these are made from", revealedIndex: 3 },
      { word: "COMFORT", hint: "A type of food that brings warmth and satisfaction", revealedIndex: 0 },
      { word: "CYLINDER", hint: "The classic shape of these bite-sized treats", revealedIndex: 4 },
    ],
    funFact: "Tater tots were invented in 1953 as a way to use up leftover potato scraps from making French fries. 🥔",
  },

  // =============================================
  // INDEX 80 - Shows Feb 17, 2026 at 7 PM
  // =============================================
  {
    category: "Full Moon",
    puzzleNumber: 159,
    words: [
      { word: "TIDE", hint: "The rise and fall of ocean water influenced by lunar gravity", revealedIndex: 0 },
      { word: "LUNAR", hint: "Relating to the moon", revealedIndex: 2 },
      { word: "APOLLO", hint: "NASA's program that landed humans on the moon", revealedIndex: 3 },
      { word: "ECLIPSE", hint: "When Earth's shadow blocks sunlight from reaching the moon", revealedIndex: 0 },
      { word: "SATELLITE", hint: "A natural or artificial body orbiting a planet", revealedIndex: 4 },
    ],
    funFact: "A full moon occurs approximately every 29.5 days when the moon is opposite the Sun, appearing fully illuminated from Earth. It does not produce its own light, but rather reflects sunlight, and it always rises at sunset. 🌕",
  },

  // =============================================
  // INDEX 81 - Shows Feb 18, 2026 at 7 PM
  // =============================================
  {
    category: "Birds",
    puzzleNumber: 160,
    words: [
      { word: "HAWK", hint: "A bird of prey known for sharp eyesight and swift diving", revealedIndex: 0 },
      { word: "ROBIN", hint: "A songbird with a red or orange breast", revealedIndex: 2 },
      { word: "PARROT", hint: "A colorful tropical bird known for mimicking speech", revealedIndex: 3 },
      { word: "PELICAN", hint: "A large waterbird with a pouch under its bill", revealedIndex: 0 },
      { word: "PHEASANT", hint: "A game bird with colorful plumage, often hunted", revealedIndex: 4 },
    ],
    funFact: "Birds are modern-day dinosaurs, with roughly 10,000 species that all share the unique trait of having feathers. 🐦",
  },

  // =============================================
  // INDEX 82 - Shows Feb 19, 2026 at 7 PM
  // =============================================
  {
    category: "Carrot Cake",
    puzzleNumber: 161,
    words: [
      { word: "RICH", hint: "Having a deep, full flavor or texture", revealedIndex: 0 },
      { word: "ICING", hint: "A sweet topping spread on cakes, often cream cheese", revealedIndex: 2 },
      { word: "NUTMEG", hint: "A warm spice often used in baking", revealedIndex: 3 },
      { word: "RAISINS", hint: "Dried grapes sometimes added for sweetness", revealedIndex: 0 },
      { word: "CINNAMON", hint: "A fragrant spice from tree bark used in desserts", revealedIndex: 4 },
    ],
    funFact: "Carrot cake has a surprisingly long history, with roots in the Middle Ages when sweeteners were scarce and expensive. 🥕",
  },

  // =============================================
  // INDEX 83 - Shows Feb 20, 2026 at 7 PM
  // =============================================
  {
    category: "Guitar",
    puzzleNumber: 162,
    words: [
      { word: "PICK", hint: "A small flat tool used to pluck strings", revealedIndex: 0 },
      { word: "STRUM", hint: "To brush fingers across strings to make chords", revealedIndex: 2 },
      { word: "STRING", hint: "A thin cord stretched across the instrument to produce sound", revealedIndex: 3 },
      { word: "AMPLIFY", hint: "To increase the volume of sound electronically", revealedIndex: 0 },
      { word: "ACOUSTIC", hint: "A type that produces sound naturally without electronics", revealedIndex: 4 },
    ],
    funFact: "Guitars, with a 3,500-year history tracing back to ancient Egypt and Persia, are the world's most popular instrument. 🎸",
  },

  // =============================================
  // INDEX 84 - Shows Feb 21, 2026 at 7 PM
  // =============================================
  {
    category: "Washington",
    puzzleNumber: 163,
    words: [
      { word: "ARMY", hint: "The military branch he commanded during the Revolution", revealedIndex: 0 },
      { word: "FIRST", hint: "His position in the line of U.S. Presidents", revealedIndex: 2 },
      { word: "FARMER", hint: "His occupation at Mount Vernon", revealedIndex: 3 },
      { word: "FOUNDER", hint: "One who establishes something, like a nation", revealedIndex: 0 },
      { word: "DELAWARE", hint: "The river he famously crossed on Christmas night", revealedIndex: 4 },
    ],
    funFact: "George Washington was a self-taught, tall, skilled dancer and savvy businessman who ran America's largest whiskey distillery, was a master spy leader, and never lived in the White House. 🇺🇸",
  },
  // =============================================
  // INDEX 85 - Shows Feb 22, 2026 at 7 PM
  // =============================================
  {
    category: "Horses",
    puzzleNumber: 164,
    words: [
      { word: "FOAL", hint: "A baby horse under one year old", revealedIndex: 0 },
      { word: "FILLY", hint: "A young female horse", revealedIndex: 2 },
      { word: "EQUINE", hint: "Relating to or affecting horses", revealedIndex: 3 },
      { word: "MUSTANG", hint: "A free-roaming wild horse of the American West", revealedIndex: 0 },
      { word: "STALLION", hint: "An adult male horse used for breeding", revealedIndex: 4 },
    ],
    funFact: "Horses are social herd animals with excellent long-term memories and can sleep both standing up and lying down. 🐴",
  },

  // =============================================
  // INDEX 86 - Shows Feb 23, 2026 at 7 PM
  // =============================================
  {
    category: "Chinese New Year",
    puzzleNumber: 165,
    words: [
      { word: "JADE", hint: "A precious green stone symbolizing purity and wisdom", revealedIndex: 0 },
      { word: "HORSE", hint: "The zodiac animal for 2026", revealedIndex: 2 },
      { word: "ORANGE", hint: "A fruit representing good luck and prosperity", revealedIndex: 3 },
      { word: "EMPEROR", hint: "An ancient ruler of China", revealedIndex: 0 },
      { word: "ENVELOPE", hint: "A red packet containing money given as a gift", revealedIndex: 4 },
    ],
    funFact: "Chinese New Year in 2026 fell on Tuesday, February 17th, marking the start of the Year of the Fire Horse. The celebration, known as the Spring Festival, lasts 16 days, culminating in the Lantern Festival on March 3rd. It is a time for family reunions, red decorations, and fireworks, symbolizing momentum, ambition, and strength. 🧧",
  },

  // =============================================
  // INDEX 87 - Shows Feb 24, 2026 at 7 PM
  // =============================================
  {
    category: "Alaska",
    puzzleNumber: 166,
    words: [
      { word: "BEAR", hint: "A large mammal common in the wilderness", revealedIndex: 0 },
      { word: "MOOSE", hint: "The largest member of the deer family", revealedIndex: 2 },
      { word: "MUKLUK", hint: "A soft boot traditionally worn by Arctic peoples", revealedIndex: 3 },
      { word: "GLACIER", hint: "A massive body of slow-moving ice", revealedIndex: 0 },
      { word: "BOREALIS", hint: "The northern lights, or aurora", revealedIndex: 4 },
    ],
    funFact: "Alaska is the largest U.S. state, twice the size of Texas, yet holds the lowest population density, with over 3 million lakes and 100,000+ glaciers. 🏔️",
  },

  // =============================================
  // INDEX 88 - Shows Feb 25, 2026 at 7 PM
  // =============================================
  {
    category: "Frogurt",
    puzzleNumber: 167,
    words: [
      { word: "TART", hint: "Having a sharp, tangy taste", revealedIndex: 0 },
      { word: "FRUIT", hint: "A popular topping like strawberries or mango", revealedIndex: 2 },
      { word: "FLAVOR", hint: "The distinctive taste of a food", revealedIndex: 3 },
      { word: "REFRESH", hint: "To cool down or revive", revealedIndex: 0 },
      { word: "TOPPINGS", hint: "Extras added on top like sprinkles or nuts", revealedIndex: 4 },
    ],
    funFact: "Frozen yogurt isn't just yogurt that's been frozen; it is made by adding live cultures to milk and mixing in air while it freezes to prevent large ice crystals, resulting in a creamy texture. 🍦",
  },

  // =============================================
  // INDEX 89 - Shows Feb 26, 2026 at 7 PM
  // =============================================
  {
    category: "Opera",
    puzzleNumber: 168,
    words: [
      { word: "ARIA", hint: "A solo song performed by a single voice", revealedIndex: 0 },
      { word: "TENOR", hint: "A high adult male singing voice", revealedIndex: 2 },
      { word: "CHORUS", hint: "A group of singers performing together", revealedIndex: 3 },
      { word: "SOPRANO", hint: "The highest female singing voice", revealedIndex: 0 },
      { word: "BARITONE", hint: "A male voice between tenor and bass", revealedIndex: 4 },
    ],
    funFact: "Opera has a 400-year legacy, originating around 1600 as a fully sung dramatic form. Famous for high drama, it features intense, unamplified vocals that cut through orchestras. 🎭",
  },

  // =============================================
  // INDEX 90 - Shows Feb 27, 2026 at 7 PM
  // =============================================
  {
    category: "Radio",
    puzzleNumber: 169,
    words: [
      { word: "WAVE", hint: "An electromagnetic signal that carries sound", revealedIndex: 0 },
      { word: "TUNER", hint: "A device that selects a specific frequency", revealedIndex: 2 },
      { word: "SIGNAL", hint: "A transmitted broadcast picked up by receivers", revealedIndex: 3 },
      { word: "ANTENNA", hint: "A metal rod or dish that picks up transmissions", revealedIndex: 0 },
      { word: "RECEIVER", hint: "A device that captures and plays broadcasts", revealedIndex: 4 },
    ],
    funFact: "Radio is the oldest form of electronic communication, originating over 120 years ago, with waves that can travel forever through space. 📻",
  },

  // =============================================
  // INDEX 91 - Shows Feb 28, 2026 at 7 PM
  // =============================================
  {
    category: "Hippopotamus",
    puzzleNumber: 170,
    words: [
      { word: "YAWN", hint: "An open-mouthed display showing large teeth", revealedIndex: 0 },
      { word: "BLOAT", hint: "A group of hippos", revealedIndex: 2 },
      { word: "DANGER", hint: "A threat or risk, as these animals are quite aggressive", revealedIndex: 3 },
      { word: "RIVERBED", hint: "The bottom of a water channel where they walk", revealedIndex: 0 },
      { word: "BEHEMOTH", hint: "A huge creature, often used to describe these giants", revealedIndex: 4 },
    ],
    funFact: "Hippopotamuses are semi-aquatic giants that, despite spending up to 16 hours a day submerged, cannot actually swim or float, instead walking along riverbeds. They are surprisingly fast, reaching 22 mph on land, and produce their own red, antibiotic 'blood sweat' to protect skin from the sun. 🦛",
  },
  // =============================================
  // INDEX 92 - Shows Mar 1, 2026 at 7 PM
  // =============================================
  {
    category: "Compliments",
    puzzleNumber: 171,
    words: [
      { word: "WISH", hint: "A hope or desire for someone's happiness", revealedIndex: 0 },
      { word: "BOOST", hint: "To lift up or increase confidence", revealedIndex: 2 },
      { word: "MORALE", hint: "The spirit or confidence of a person or group", revealedIndex: 3 },
      { word: "GENUINE", hint: "Sincere and authentic, not fake", revealedIndex: 0 },
      { word: "POSITIVE", hint: "Optimistic and encouraging", revealedIndex: 4 },
    ],
    funFact: "Giving compliments can increase stress resilience and enhance personal well-being. For relationships to flourish, experts suggest that positive interactions, including compliments, should outnumber negative ones by more than five to one. 💬",
  },

  // =============================================
  // INDEX 93 - Shows Mar 2, 2026 at 7 PM
  // =============================================
  {
    category: "Dr. Seuss",
    puzzleNumber: 172,
    words: [
      { word: "EGGS", hint: "A breakfast food featured in a famous title with ham", revealedIndex: 0 },
      { word: "VERSE", hint: "Poetry or rhyming lines", revealedIndex: 2 },
      { word: "GRINCH", hint: "A green character who stole Christmas", revealedIndex: 3 },
      { word: "CARTOON", hint: "An animated drawing or illustration", revealedIndex: 0 },
      { word: "ARTISTIC", hint: "Creative and imaginative in style", revealedIndex: 4 },
    ],
    funFact: "Dr. Seuss wasn't a doctor, coined the word 'nerd,' and wrote Green Eggs and Ham when his editor bet him that he couldn't write a book using only 50 words. 📚",
  },

  // =============================================
  // INDEX 94 - Shows Mar 3, 2026 at 7 PM
  // =============================================
  {
    category: "Lions",
    puzzleNumber: 173,
    words: [
      { word: "LAZY", hint: "Resting often, as these cats sleep up to 20 hours a day", revealedIndex: 0 },
      { word: "PRIDE", hint: "A group of these big cats living together", revealedIndex: 2 },
      { word: "SOCIAL", hint: "Living and interacting with others in a group", revealedIndex: 3 },
      { word: "AFRICAN", hint: "The continent where most of these animals live", revealedIndex: 0 },
      { word: "MAJESTIC", hint: "Grand, impressive, and regal in appearance", revealedIndex: 4 },
    ],
    funFact: "Lions are the only truly social big cats, living in prides of up to 40 members, and are famously known as the 'king of the jungle' despite living in grasslands. 🦁",
  },

  // =============================================
  // INDEX 95 - Shows Mar 4, 2026 at 7 PM
  // =============================================
  {
    category: "Cheese Doodles",
    puzzleNumber: 174,
    words: [
      { word: "NEON", hint: "A bright, fluorescent color like orange", revealedIndex: 0 },
      { word: "SNACK", hint: "A small portion of food eaten between meals", revealedIndex: 2 },
      { word: "POWDER", hint: "A fine, dusty coating left on fingers", revealedIndex: 3 },
      { word: "CHEDDAR", hint: "A type of cheese used for flavoring", revealedIndex: 0 },
      { word: "CORNMEAL", hint: "Ground corn used as the base ingredient", revealedIndex: 4 },
    ],
    funFact: "Cheese Doodles stem from farm machinery accidentally puffing corn kernels and were perfected in the 1950s. Over 15 million pounds are produced annually with March 5 officially recognized as National Cheese Doodle Day. 🧀",
  },

  // =============================================
  // INDEX 96 - Shows Mar 5, 2026 at 7 PM
  // =============================================
  {
    category: "Cheesecake",
    puzzleNumber: 175,
    words: [
      { word: "SOUR", hint: "A type of cream used to add tanginess", revealedIndex: 0 },
      { word: "CRUST", hint: "The graham cracker base of the dessert", revealedIndex: 2 },
      { word: "CREAMY", hint: "Smooth and rich in texture", revealedIndex: 3 },
      { word: "CUSTARD", hint: "A thick, creamy mixture of eggs and cream", revealedIndex: 0 },
      { word: "HEAVENLY", hint: "Delightfully delicious, like paradise", revealedIndex: 4 },
    ],
    funFact: "Ancient Greek athletes were served cheesecake to boost their energy during the first Olympic Games. 🍰",
  },

  // =============================================
  // INDEX 97 - Shows Mar 6, 2026 at 7 PM
  // =============================================
  {
    category: "Next Window, Please",
    puzzleNumber: 176,
    words: [
      { word: "SODA", hint: "A fizzy carbonated beverage", revealedIndex: 0 },
      { word: "SHAKE", hint: "A thick, blended ice cream drink", revealedIndex: 2 },
      { word: "BURGER", hint: "A sandwich with a ground beef patty", revealedIndex: 3 },
      { word: "KETCHUP", hint: "A tomato-based condiment for fries", revealedIndex: 0 },
      { word: "PICKLES", hint: "Tangy cucumber slices on a sandwich", revealedIndex: 4 },
    ],
    funFact: "Fast food is full of surprising history, from White Castle being the first chain (1921) and Wendy's inventing the drive-thru (1970) to Taco Bell starting as a hot dog stand before focusing on tacos, while globally, KFC is a Christmas tradition in Japan thanks to clever marketing, and Pizza Hut once delivered to space, showing how these quick meals have quirky origins and global reach. 🍔",
  },

  // =============================================
  // INDEX 98 - Shows Mar 7, 2026 at 7 PM
  // =============================================
  {
    category: "Women's Day",
    puzzleNumber: 177,
    words: [
      { word: "BOLD", hint: "Courageous and daring", revealedIndex: 0 },
      { word: "HONOR", hint: "To show respect and recognition", revealedIndex: 2 },
      { word: "RIGHTS", hint: "Freedoms and entitlements for all people", revealedIndex: 3 },
      { word: "JUSTICE", hint: "Fairness and equality under the law", revealedIndex: 0 },
      { word: "STRENGTH", hint: "Power, courage, and determination", revealedIndex: 4 },
    ],
    funFact: "The first International Women's Day was held in Austria, Denmark, Germany, and Switzerland on March 19, 1911 with over 1 million people attending rallies. 💪",
  },
  // =============================================
  // INDEX 99 - Shows Mar 8, 2026 at 7 PM
  // =============================================
  {
    category: "Sticky Bun",
    puzzleNumber: 178,
    words: [
      { word: "NUTS", hint: "Crunchy toppings like pecans or walnuts", revealedIndex: 0 },
      { word: "GOOEY", hint: "Soft, sticky, and deliciously messy", revealedIndex: 2 },
      { word: "SPIRAL", hint: "A coiled or rolled shape", revealedIndex: 3 },
      { word: "CARAMEL", hint: "A sweet, buttery topping made from sugar", revealedIndex: 0 },
      { word: "INVERTED", hint: "Flipped upside down when served", revealedIndex: 4 },
    ],
    funFact: "Associated with breakfast or dessert, they are commonly linked to terms like cinnamon rolls, caramel rolls, Schnecken (German origin), monkey bread, and, in the UK/Canada, Chelsea buns. 🥐",
  },

  // =============================================
  // INDEX 100 - Shows Mar 9, 2026 at 7 PM
  // =============================================
  {
    category: "Brown Bag",
    puzzleNumber: 179,
    words: [
      { word: "PREP", hint: "To prepare food in advance", revealedIndex: 0 },
      { word: "LUNCH", hint: "A midday meal", revealedIndex: 2 },
      { word: "NAPKIN", hint: "A cloth or paper for wiping hands and face", revealedIndex: 3 },
      { word: "THERMOS", hint: "An insulated container to keep drinks hot or cold", revealedIndex: 0 },
      { word: "CONTENTS", hint: "What's inside the bag", revealedIndex: 4 },
    ],
    funFact: "Packing your lunch dates back to the 1800s using tobacco tins, with the first official, thermos-equipped lunch box appearing in the 1920s. Modern packed lunches save money (potentially $800+ annually) and reduce waste, as average school lunches create 67 pounds of trash yearly. The first character-themed lunchbox featured Mickey Mouse. 🥪",
  },

  // =============================================
  // INDEX 101 - Shows Mar 10, 2026 at 7 PM
  // =============================================
  {
    category: "Asleep",
    puzzleNumber: 180,
    words: [
      { word: "CONK", hint: "To fall asleep suddenly", revealedIndex: 0 },
      { word: "CRASH", hint: "To collapse into sleep from exhaustion", revealedIndex: 2 },
      { word: "CATNAP", hint: "A short, light sleep", revealedIndex: 3 },
      { word: "SLUMBER", hint: "A peaceful, restful sleep", revealedIndex: 0 },
      { word: "DREAMING", hint: "Experiencing images and stories while sleeping", revealedIndex: 4 },
    ],
    funFact: "Roughly 95% of all dreams are forgotten by the time a person wakes up. 😴",
  },

  // =============================================
  // INDEX 102 - Shows Mar 11, 2026 at 7 PM
  // =============================================
  {
    category: "Plant a Flower",
    puzzleNumber: 181,
    words: [
      { word: "SEED", hint: "The tiny beginning of a plant", revealedIndex: 0 },
      { word: "PETAL", hint: "A colorful part of a bloom", revealedIndex: 2 },
      { word: "SPROUT", hint: "A young plant just starting to grow", revealedIndex: 3 },
      { word: "CONTAIN", hint: "To hold or keep within a pot", revealedIndex: 0 },
      { word: "EMERGING", hint: "Coming out or appearing from the soil", revealedIndex: 4 },
    ],
    funFact: "Planting flowers connects you to history and science, with facts like hydrangea and sunflowers being able to remove 95% of radioactivity from soil. Some flowers, like tulips, were once more valuable than gold, while others, like the bamboo orchid, can grow 12 inches a day. 🌸",
  },

  // =============================================
  // INDEX 103 - Shows Mar 12, 2026 at 7 PM
  // =============================================
  {
    category: "Coffee Break",
    puzzleNumber: 182,
    words: [
      { word: "JAVA", hint: "Slang term for coffee", revealedIndex: 0 },
      { word: "RELAX", hint: "To rest and unwind", revealedIndex: 2 },
      { word: "PUZZLE", hint: "A brain game to enjoy during downtime", revealedIndex: 3 },
      { word: "BREATHER", hint: "A short pause to catch your breath", revealedIndex: 0 },
      { word: "REFRESHES", hint: "Revives and re-energizes you", revealedIndex: 4 },
    ],
    funFact: "The modern 'coffee break' originated in the late 19th/early 20th century, often attributed to Norwegian immigrant women working in Wisconsin tobacco warehouses who needed to tend to duties at home. It evolved into a widespread office, social, and union-recognized norm by the 1950s, solidified by marketing campaigns to boost productivity. ☕",
  },

  // =============================================
  // INDEX 104 - Shows Mar 13, 2026 at 7 PM
  // =============================================
  {
    category: "Superstition",
    puzzleNumber: 183,
    words: [
      { word: "LUCK", hint: "Good or bad fortune", revealedIndex: 0 },
      { word: "WORRY", hint: "To feel anxious or uneasy", revealedIndex: 2 },
      { word: "PHOBIA", hint: "An intense fear of something", revealedIndex: 3 },
      { word: "THIRTEEN", hint: "A number often considered unlucky", revealedIndex: 0 },
      { word: "RELIEVED", hint: "Feeling glad that something feared didn't happen", revealedIndex: 4 },
    ],
    funFact: "Did you know that Friday the 13th occurs one to three times annually when a month starts on a Sunday? Every calendar year has at least one Friday the 13th, but never more than three. In 2026, Friday the 13th occurs in February, March, and November! 🍀",
  },

  // =============================================
  // INDEX 105 - Shows Mar 14, 2026 at 7 PM
  // =============================================
  {
    category: "Pep Rally",
    puzzleNumber: 184,
    words: [
      { word: "GAME", hint: "A competitive event or match", revealedIndex: 0 },
      { word: "CHEER", hint: "To shout encouragement and support", revealedIndex: 2 },
      { word: "HOOPLA", hint: "Excitement and commotion", revealedIndex: 3 },
      { word: "PLAYER", hint: "Someone on a team", revealedIndex: 0 },
      { word: "SPORTING", hint: "Related to athletic activities", revealedIndex: 4 },
    ],
    funFact: "Often held in gyms or stadiums, these events feature loud music, cheerleaders, band performances, themed dress-up days, and competitive games like the 'Cheer-o-Meter' or musical chairs. While usually for sports, they can also celebrate academic achievements, homecoming, or school milestones. 📣",
  },

  // =============================================
  // INDEX 106 - Shows Mar 15, 2026 at 7 PM
  // =============================================
  {
    category: "Ides of March",
    puzzleNumber: 185,
    words: [
      { word: "DOOM", hint: "A fate of destruction or death", revealedIndex: 0 },
      { word: "ROMAN", hint: "Relating to ancient Rome", revealedIndex: 2 },
      { word: "BEWARE", hint: "To be cautious or on guard", revealedIndex: 3 },
      { word: "WARNING", hint: "A sign of danger ahead", revealedIndex: 0 },
      { word: "CAUTIOUS", hint: "Careful to avoid risk or trouble", revealedIndex: 4 },
    ],
    funFact: "The Ides of March is famously known as the date in 44 BCE when Julius Caesar was assassinated by senators, a turning point that accelerated the end of the Roman Republic. The phrase 'Beware the Ides of March' was popularized by Shakespeare. 🏛️",
  },

  // =============================================
  // INDEX 107 - Shows Mar 16, 2026 at 7 PM
  // =============================================
  {
    category: "St. Patrick's Day",
    puzzleNumber: 186,
    words: [
      { word: "LUCK", hint: "Good fortune, often associated with the Irish", revealedIndex: 0 },
      { word: "GREEN", hint: "The color of shamrocks and leprechauns", revealedIndex: 2 },
      { word: "CLOVER", hint: "A plant with leaves considered lucky", revealedIndex: 3 },
      { word: "IRELAND", hint: "The Emerald Isle", revealedIndex: 0 },
      { word: "TREASURE", hint: "What's at the end of the rainbow", revealedIndex: 4 },
    ],
    funFact: "There are no snakes in Ireland, and legend says St. Patrick drove them out, but scientists believe they never inhabited the island post-Ice Age. ☘️",
  },

  // =============================================
  // INDEX 108 - Shows Mar 17, 2026 at 7 PM
  // =============================================
  {
    category: "March Madness",
    puzzleNumber: 187,
    words: [
      { word: "FOUR", hint: "The Final ___ in college basketball", revealedIndex: 0 },
      { word: "HOOPS", hint: "Slang for basketball", revealedIndex: 2 },
      { word: "BUZZER", hint: "A last-second shot is called a ___-beater", revealedIndex: 3 },
      { word: "BRACKET", hint: "The tournament chart fans fill out", revealedIndex: 0 },
      { word: "CHAMPION", hint: "The team that wins it all", revealedIndex: 4 },
    ],
    funFact: "March Madness began in 1939 with only eight teams, with Oregon winning the inaugural tournament. It has since grown into a massive 68-team event, where the odds of a perfect bracket are roughly 1 in 9.2 quintillion. 🏀",
  },

  // =============================================
  // INDEX 109 - Shows Mar 18, 2026 at 7 PM
  // =============================================
  {
    category: "Pie",
    puzzleNumber: 188,
    words: [
      { word: "LIME", hint: "Key ___ pie is a Florida favorite", revealedIndex: 0 },
      { word: "PEACH", hint: "A sweet summer fruit pie", revealedIndex: 2 },
      { word: "CHERRY", hint: "A classic red fruit filling", revealedIndex: 3 },
      { word: "COCONUT", hint: "A tropical pie flavor with cream", revealedIndex: 0 },
      { word: "MERINGUE", hint: "A fluffy, toasted topping made from egg whites", revealedIndex: 4 },
    ],
    funFact: "Pie has an 8,000-year history, starting with ancient Egyptians and Romans, and was historically known for savory fillings served in inedible, thick crusts. 🥧",
  },

  // =============================================
  // INDEX 110 - Shows Mar 19, 2026 at 7 PM
  // =============================================
  {
    category: "First Day of Spring",
    puzzleNumber: 189,
    words: [
      { word: "BIRD", hint: "Migrating creatures returning north", revealedIndex: 0 },
      { word: "BLOOM", hint: "When flowers open up", revealedIndex: 2 },
      { word: "GARDEN", hint: "A place to plant and grow", revealedIndex: 3 },
      { word: "RENEWAL", hint: "A fresh start or rebirth", revealedIndex: 0 },
      { word: "SUNLIGHT", hint: "Longer days bring more of this", revealedIndex: 4 },
    ],
    funFact: "The first day of spring (vernal equinox) occurs on March 19, 20, or 21, marking the moment the Sun crosses the celestial equator, resulting in nearly equal 12-hour day and night worldwide. It signifies the start of six months of daylight at the North Pole and a 'balancing' of Earth's tilt. 🌸",
  },

  // =============================================
  // INDEX 111 - Shows Mar 20, 2026 at 7 PM
  // =============================================
  {
    category: "Vacation",
    puzzleNumber: 190,
    words: [
      { word: "REST", hint: "Time to relax and recharge", revealedIndex: 0 },
      { word: "BREAK", hint: "A pause from work or routine", revealedIndex: 2 },
      { word: "LEAVE", hint: "Time off from your job", revealedIndex: 3 },
      { word: "HOLIDAY", hint: "A special day or getaway", revealedIndex: 0 },
      { word: "RELAXING", hint: "Calm and stress-free", revealedIndex: 4 },
    ],
    funFact: "Some people are more likely to choose mountain vacations (introverts) while others prefer beaches (extroverts). 🏖️",
  },

  // =============================================
  // INDEX 112 - Shows Mar 21, 2026 at 7 PM
  // =============================================
  {
    category: "Lamb",
    puzzleNumber: 191,
    words: [
      { word: "WALK", hint: "Lambs can do this within minutes of birth", revealedIndex: 0 },
      { word: "BLEAT", hint: "The sound a lamb makes", revealedIndex: 2 },
      { word: "VISION", hint: "Lambs have nearly 360 degrees of this", revealedIndex: 3 },
      { word: "PLAYFUL", hint: "Frisky and full of fun", revealedIndex: 0 },
      { word: "SHEARING", hint: "The process of removing wool", revealedIndex: 4 },
    ],
    funFact: "Lambs are highly social and intelligent. They can walk within minutes of birth and recognize human faces. They possess nearly 360-degree panoramic vision, which allows them to spot predators without turning their heads. 🐑",
  },

  // =============================================
  // INDEX 113 - Shows Mar 22, 2026 at 7 PM
  // =============================================
  {
    category: "World Water Day",
    puzzleNumber: 192,
    words: [
      { word: "DROP", hint: "A tiny bead of liquid", revealedIndex: 0 },
      { word: "OCEAN", hint: "A vast body of saltwater", revealedIndex: 2 },
      { word: "STREAM", hint: "A small, flowing body of water", revealedIndex: 3 },
      { word: "HYDRATE", hint: "To drink water and replenish fluids", revealedIndex: 0 },
      { word: "RESOURCE", hint: "Something valuable we must protect", revealedIndex: 4 },
    ],
    funFact: "World Water Day 2026, held on March 22, focuses on the theme 'Water and Gender' with the campaign 'Where water flows, equality grows'. Led by UNICEF and UN-Women, it highlights that women and girls in 53 countries spend 250 million hours daily collecting water. 🌊",
  },

  // =============================================
  // INDEX 114 - Shows Mar 23, 2026 at 7 PM
  // =============================================
  {
    category: "Puppy",
    puzzleNumber: 193,
    words: [
      { word: "BARK", hint: "The sound a dog makes", revealedIndex: 0 },
      { word: "FETCH", hint: "A game of throwing and retrieving", revealedIndex: 2 },
      { word: "TREAT", hint: "A tasty reward for good behavior", revealedIndex: 3 },
      { word: "COLLAR", hint: "Worn around the neck with tags", revealedIndex: 0 },
      { word: "CUDDLING", hint: "Snuggling up close for warmth", revealedIndex: 4 },
    ],
    funFact: "Puppies need 15–20 hours of sleep per day to support their rapid development. Similar to human fingerprints, every dog has a unique nose print. 🐶",
  },

  // =============================================
  // INDEX 115 - Shows Mar 24, 2026 at 7 PM
  // =============================================
  {
    category: "Theatre",
    puzzleNumber: 194,
    words: [
      { word: "ROLE", hint: "A part played by an actor", revealedIndex: 0 },
      { word: "DRAMA", hint: "A serious or emotional performance", revealedIndex: 2 },
      { word: "SCRIPT", hint: "The written dialogue for a play", revealedIndex: 3 },
      { word: "CURTAIN", hint: "It rises at the start and falls at the end", revealedIndex: 0 },
      { word: "BROADWAY", hint: "New York City's famous theatre district", revealedIndex: 4 },
    ],
    funFact: "Many Broadway theaters skip Row I, going from H to J, because audiences often mistook the letter 'I' for the number '1'. 🎭",
  },

  // =============================================
  // INDEX 116 - Shows Mar 25, 2026 at 7 PM
  // =============================================
  {
    category: "Waffle",
    puzzleNumber: 195,
    words: [
      { word: "IRON", hint: "The tool used to cook waffles", revealedIndex: 0 },
      { word: "CRISP", hint: "Crunchy on the outside", revealedIndex: 2 },
      { word: "GOLDEN", hint: "The perfect color when done", revealedIndex: 3 },
      { word: "BELGIAN", hint: "A style known for deep pockets", revealedIndex: 0 },
      { word: "TOPPINGS", hint: "Fruit, syrup, or whipped cream", revealedIndex: 4 },
    ],
    funFact: "Waffles originated in the Middle Ages, with 13th-century irons creating honeycomb patterns that inspired Nike's first sneaker soles. 🧇",
  },

  // =============================================
  // INDEX 117 - Shows Mar 26, 2026 at 7 PM
  // =============================================
  {
    category: "Butterfly",
    puzzleNumber: 196,
    words: [
      { word: "LIFE", hint: "The stages from egg to adult", revealedIndex: 0 },
      { word: "CYCLE", hint: "A repeating pattern of changes", revealedIndex: 2 },
      { word: "WINGED", hint: "Having colorful flight appendages", revealedIndex: 3 },
      { word: "MONARCH", hint: "An orange and black migratory species", revealedIndex: 0 },
      { word: "ANTENNAE", hint: "Sensory organs on the head", revealedIndex: 4 },
    ],
    funFact: "A caterpillar transforms into a butterfly within 10 to 15 days inside a chrysalis. 🦋",
  },

  // =============================================
  // INDEX 118 - Shows Mar 27, 2026 at 7 PM
  // =============================================
  {
    category: "Popcorn",
    puzzleNumber: 197,
    words: [
      { word: "SALT", hint: "A classic seasoning", revealedIndex: 0 },
      { word: "WHITE", hint: "The color of plain popped kernels", revealedIndex: 2 },
      { word: "CRUNCH", hint: "The satisfying sound when you bite", revealedIndex: 3 },
      { word: "BUTTERY", hint: "Rich and golden-coated", revealedIndex: 0 },
      { word: "UNPOPPED", hint: "The kernels left at the bottom of the bowl", revealedIndex: 4 },
    ],
    funFact: "The oldest ears of popcorn were found in a cave in New Mexico and are estimated to be about 5,600 years old. 🍿",
  },

  // =============================================
  // INDEX 119 - Shows Mar 28, 2026 at 7 PM
  // =============================================
  {
    category: "Puzzles",
    puzzleNumber: 198,
    words: [
      { word: "CLUE", hint: "A helpful hint to solve", revealedIndex: 0 },
      { word: "PIECE", hint: "One part of the whole", revealedIndex: 2 },
      { word: "TEASER", hint: "A brain ___ challenges the mind", revealedIndex: 3 },
      { word: "JIGSAW", hint: "A puzzle with interlocking pieces", revealedIndex: 0 },
      { word: "SOLUTION", hint: "The answer you're looking for", revealedIndex: 4 },
    ],
    funFact: "Jigsaw puzzles were invented around 1760 by cartographer John Spilsbury, who mounted maps on wood and cut them into pieces to teach geography. Known as 'Dissected Maps' originally, they were expensive, high-society entertainment until die-cut cardboard made them popular during the Great Depression. 🧩",
  },

  // =============================================
  // INDEX 120 - Shows Mar 29, 2026 at 7 PM
  // =============================================
  {
    category: "Pencil",
    puzzleNumber: 199,
    words: [
      { word: "LEAD", hint: "What the writing core is mistakenly called", revealedIndex: 0 },
      { word: "WRITE", hint: "To put words on paper", revealedIndex: 2 },
      { word: "WOODEN", hint: "Made from timber", revealedIndex: 3 },
      { word: "SHARPEN", hint: "To restore the point", revealedIndex: 0 },
      { word: "GRAPHITE", hint: "The actual material in the core", revealedIndex: 4 },
    ],
    funFact: "Pencil 'lead' is actually a mixture of graphite and clay. Pencils are generally made with six sides to prevent them from rolling off tables and to make them easier to grip. ✏️",
  },

  // =============================================
  // INDEX 121 - Shows Mar 30, 2026 at 7 PM
  // =============================================
  {
    category: "Paella",
    puzzleNumber: 200,
    words: [
      { word: "RICE", hint: "The base grain of this dish", revealedIndex: 0 },
      { word: "SPAIN", hint: "Country where it originated", revealedIndex: 2 },
      { word: "CHICKEN", hint: "A common protein topping", revealedIndex: 3 },
      { word: "SAFFRON", hint: "The expensive spice that gives it color", revealedIndex: 0 },
      { word: "VALENCIA", hint: "The Spanish region famous for this dish", revealedIndex: 4 },
    ],
    funFact: "Paella originated as an 18th-century farmers' lunch in Valencia, Spain. It takes its name from the wide, shallow pan used, rather than the rice itself. 🥘",
  },

  // =============================================
  // INDEX 122 - Shows Mar 31, 2026 at 7 PM
  // =============================================
  {
    category: "April 1",
    puzzleNumber: 201,
    words: [
      { word: "ZANY", hint: "Amusingly unconventional", revealedIndex: 0 },
      { word: "SILLY", hint: "Playfully foolish", revealedIndex: 2 },
      { word: "GOTCHA", hint: "Exclaimed after a successful prank", revealedIndex: 3 },
      { word: "COMICAL", hint: "Funny and entertaining", revealedIndex: 0 },
      { word: "MISCHIEF", hint: "Playful troublemaking", revealedIndex: 4 },
    ],
    funFact: "April 1 is a day for pranks and hoaxes with origins possibly dating back to 1392. Traditions often require pranks to cease by noon. 🃏",
  },

  // =============================================
  // INDEX 123 - Shows Apr 1, 2026 at 7 PM
  // =============================================
  {
    category: "Oatmeal Cookie",
    puzzleNumber: 202,
    words: [
      { word: "OATS", hint: "The hearty grain in the recipe", revealedIndex: 0 },
      { word: "CHEWY", hint: "Soft and easy to bite", revealedIndex: 2 },
      { word: "RAISIN", hint: "A dried grape often added", revealedIndex: 3 },
      { word: "HEALTHY", hint: "Good for you", revealedIndex: 0 },
      { word: "MOLASSES", hint: "A dark, sweet syrup", revealedIndex: 4 },
    ],
    funFact: "Oatmeal cookies, often considered a 'healthy' treat, originated in the 1800s from Scottish oatcakes, which soldiers historically carried for energy. In the early 1900s, oatmeal raisin cookies were popular as a health food due to their fiber and vitamin content. They are the #1 non-cereal use for oatmeal. 🍪",
  },

  // =============================================
  // INDEX 124 - Shows Apr 2, 2026 at 7 PM
  // =============================================
  {
    category: "Selfie",
    puzzleNumber: 203,
    words: [
      { word: "SNAP", hint: "To take a quick photo", revealedIndex: 0 },
      { word: "PHONE", hint: "The device most often used", revealedIndex: 2 },
      { word: "CAMERA", hint: "What captures the image", revealedIndex: 3 },
      { word: "SHARING", hint: "Posting for others to see", revealedIndex: 0 },
      { word: "PORTRAIT", hint: "A photo of a person", revealedIndex: 4 },
    ],
    funFact: "The first photographic selfie was taken in 1839. Roughly 92 million selfies are taken daily, often motivated by capturing memories. The term was coined in 2002. 📱",
  },

  // =============================================
  // INDEX 125 - Shows Apr 3, 2026 at 7 PM
  // =============================================
  {
    category: "Caramel",
    puzzleNumber: 204,
    words: [
      { word: "SOFT", hint: "Tender and easy to chew", revealedIndex: 0 },
      { word: "APPLE", hint: "A fruit often dipped in this treat", revealedIndex: 2 },
      { word: "STICKY", hint: "Tends to cling to your teeth", revealedIndex: 3 },
      { word: "POPCORN", hint: "A snack often coated with this", revealedIndex: 0 },
      { word: "LUSCIOUS", hint: "Richly appealing and delicious", revealedIndex: 4 },
    ],
    funFact: "The word caramel is derived from the Portuguese or Spanish word 'caramelo,' which appeared in the English language around 1725. In the 1950s, a Kraft Foods salesman invented caramel apples after experimenting with melting caramel candies. 🍎",
  },

  // =============================================
  // INDEX 126 - Shows Apr 4, 2026 at 7 PM
  // =============================================
  {
    category: "Perfume",
    puzzleNumber: 205,
    words: [
      { word: "MUSK", hint: "A warm, earthy base note", revealedIndex: 0 },
      { word: "SCENT", hint: "A distinctive smell", revealedIndex: 2 },
      { word: "FLORAL", hint: "Smelling like flowers", revealedIndex: 3 },
      { word: "POWDERY", hint: "A soft, delicate fragrance type", revealedIndex: 0 },
      { word: "ESSENCE", hint: "The concentrated extract", revealedIndex: 4 },
    ],
    funFact: "According to a Cuneiform tablet, the world's first recorded chemist was a woman named Tapputi, a perfume maker in Mesopotamia. Modern perfumes are largely synthetic, as producing natural essential oils on a mass scale is too expensive. 🌸",
  },

  // =============================================
  // INDEX 127 - Shows Apr 5, 2026 at 7 PM
  // =============================================
  {
    category: "Easter",
    puzzleNumber: 206,
    words: [
      { word: "LILY", hint: "A white flower associated with this holiday", revealedIndex: 0 },
      { word: "BUNNY", hint: "A hopping symbol of the season", revealedIndex: 2 },
      { word: "BONNET", hint: "A decorative hat worn in parades", revealedIndex: 3 },
      { word: "DECORATE", hint: "To adorn eggs with colors", revealedIndex: 0 },
      { word: "SUNRISE", hint: "Early morning service time", revealedIndex: 4 },
    ],
    funFact: "Before the rabbit became popular, other animals like the fox, cuckoo, or stork were believed to deliver eggs in different parts of Germany. Roughly 76% of people eat the ears of a chocolate bunny first. 🐰",
  },

  // =============================================
  // INDEX 128 - Shows Apr 6, 2026 at 7 PM
  // =============================================
  {
    category: "Reading",
    puzzleNumber: 207,
    words: [
      { word: "SKIM", hint: "To read quickly for main points", revealedIndex: 0 },
      { word: "BROWSE", hint: "To look through casually", revealedIndex: 2 },
      { word: "PERUSE", hint: "To read thoroughly", revealedIndex: 3 },
      { word: "INFORMED", hint: "Having knowledge from learning", revealedIndex: 0 },
      { word: "BOOKMARK", hint: "Saves your place in a book", revealedIndex: 4 },
    ],
    funFact: "Reading is a form of exercise for the brain that improves focus, strengthens memory, and can make you kinder by fostering empathy. 📚",
  },

  // =============================================
  // INDEX 129 - Shows Apr 7, 2026 at 7 PM
  // =============================================
  {
    category: "Party",
    puzzleNumber: 208,
    words: [
      { word: "BASH", hint: "A lively celebration", revealedIndex: 0 },
      { word: "MIXER", hint: "A social gathering to meet people", revealedIndex: 2 },
      { word: "SOIRÉE", hint: "An elegant evening party", revealedIndex: 3 },
      { word: "SHINDIG", hint: "A fun, festive event", revealedIndex: 0 },
      { word: "WINGDING", hint: "A wild, lavish party", revealedIndex: 4 },
    ],
    funFact: "The Holi festival, one of the world's oldest party traditions, has been celebrated for over 2,000 years, featuring a massive, colorful, festive crowd. 🎉",
  },

  // =============================================
  // INDEX 130 - Shows Apr 8, 2026 at 7 PM
  // =============================================
  {
    category: "Eiffel Tower",
    puzzleNumber: 209,
    words: [
      { word: "VIEW", hint: "What you see from the top", revealedIndex: 0 },
      { word: "PARIS", hint: "The city where it stands", revealedIndex: 2 },
      { word: "ICONIC", hint: "Widely recognized and symbolic", revealedIndex: 3 },
      { word: "TOURIST", hint: "A visitor to a famous site", revealedIndex: 0 },
      { word: "LANDMARK", hint: "A famous, recognizable structure", revealedIndex: 4 },
    ],
    funFact: "The Eiffel Tower, originally built for the 1889 World's Fair, was meant to be dismantled after 20 years but was saved by its use as a radio antenna. 🗼",
  },

  // =============================================
  // INDEX 131 - Shows Apr 9, 2026 at 7 PM
  // =============================================
  {
    category: "Antique",
    puzzleNumber: 210,
    words: [
      { word: "RARE", hint: "Uncommon and hard to find", revealedIndex: 0 },
      { word: "RELIC", hint: "An object from the past", revealedIndex: 2 },
      { word: "RUSTIC", hint: "Having a simple, aged charm", revealedIndex: 3 },
      { word: "COLLECT", hint: "To gather items as a hobby", revealedIndex: 0 },
      { word: "HEIRLOOM", hint: "A treasured family possession", revealedIndex: 4 },
    ],
    funFact: "An antique is generally defined as an item at least 100 years old, distinguishing it from vintage or collectibles. These pieces often feature superior craftsmanship, such as handmade dovetail joints, hidden compartments for secrets, and materials rarely used today. 🏺",
  },

  // =============================================
  // INDEX 132 - Shows Apr 10, 2026 at 7 PM
  // =============================================
  {
    category: "Golf",
    puzzleNumber: 211,
    words: [
      { word: "IRON", hint: "A type of club for mid-range shots", revealedIndex: 0 },
      { word: "WEDGE", hint: "A club for short, high shots", revealedIndex: 2 },
      { word: "BIRDIE", hint: "One stroke under par", revealedIndex: 3 },
      { word: "FAIRWAY", hint: "The mowed path between tee and green", revealedIndex: 0 },
      { word: "SANDTRAP", hint: "A bunker filled with sand", revealedIndex: 4 },
    ],
    funFact: "Golf is a historic sport with roots in 15th-century Scotland. The Scottish government banned golf three times between 1457 and 1744 because it distracted from mandatory archery practice. ⛳",
  },

  // =============================================
  // INDEX 133 - Shows Apr 11, 2026 at 7 PM
  // =============================================
  {
    category: "Stars",
    puzzleNumber: 212,
    words: [
      { word: "TINY", hint: "Very small in appearance from Earth", revealedIndex: 0 },
      { word: "DWARF", hint: "A small, dim type of star", revealedIndex: 2 },
      { word: "DAZZLE", hint: "To impress with brightness", revealedIndex: 3 },
      { word: "SPARKLE", hint: "To twinkle with light", revealedIndex: 0 },
      { word: "CELESTIAL", hint: "Relating to the sky or heavens", revealedIndex: 4 },
    ],
    funFact: "There are more stars in the universe than grains of sand on Earth, and they range in color from blue (hottest) to red (coolest). ⭐",
  },

  // =============================================
  // INDEX 134 - Shows Apr 12, 2026 at 7 PM
  // =============================================
  {
    category: "Dance",
    puzzleNumber: 213,
    words: [
      { word: "FOLK", hint: "Traditional cultural style", revealedIndex: 0 },
      { word: "MUSIC", hint: "What dancers move to", revealedIndex: 2 },
      { word: "BALLET", hint: "A classical form with pointe shoes", revealedIndex: 3 },
      { word: "PERFORM", hint: "To present before an audience", revealedIndex: 0 },
      { word: "BALLROOM", hint: "Elegant partner dancing", revealedIndex: 4 },
    ],
    funFact: "Dance is an ancient, global form of expression, spanning from 1500s Italian courts to modern hip-hop, that improves cognitive function and physical health. 💃",
  },

  // =============================================
  // INDEX 135 - Shows Apr 13, 2026 at 7 PM
  // =============================================
  {
    category: "Scrabble",
    puzzleNumber: 214,
    words: [
      { word: "TILE", hint: "A small piece with a letter", revealedIndex: 0 },
      { word: "POINT", hint: "The value of each letter", revealedIndex: 2 },
      { word: "SQUARE", hint: "A space on the board", revealedIndex: 3 },
      { word: "SCORING", hint: "Adding up your word value", revealedIndex: 0 },
      { word: "INVENTOR", hint: "Alfred Mosher Butts created it", revealedIndex: 4 },
    ],
    funFact: "Invented in 1933 by architect Alfred Mosher Butts, Scrabble was originally named 'Lexiko' and later 'Criss-Cross Words' before becoming the popular game found in three of every five American homes. 🅰",
  },

  // =============================================
  // INDEX 136 - Shows Apr 14, 2026 at 7 PM
  // =============================================
  {
    category: "Laughter",
    puzzleNumber: 215,
    words: [
      { word: "GLEE", hint: "Great delight and joy", revealedIndex: 0 },
      { word: "AMUSE", hint: "To make someone smile", revealedIndex: 2 },
      { word: "GIGGLE", hint: "A light, silly laugh", revealedIndex: 3 },
      { word: "CHUCKLE", hint: "A quiet, soft laugh", revealedIndex: 0 },
      { word: "CHEERFUL", hint: "Happy and in good spirits", revealedIndex: 4 },
    ],
    funFact: "Laughter is a 'contagious' health condition, and you are 30 times more likely to laugh in a group than when alone. Your brain responds to the sound of laughter by preparing your facial muscles to join in, even if you don't know why everyone is laughing. 😂",
  },

  // =============================================
  // INDEX 137 - Shows Apr 15, 2026 at 7 PM
  // =============================================
  {
    category: "Jelly Beans",
    puzzleNumber: 216,
    words: [
      { word: "JARS", hint: "Containers often filled with them", revealedIndex: 0 },
      { word: "FRUIT", hint: "A common flavor category", revealedIndex: 2 },
      { word: "FLAVOR", hint: "The taste of each bean", revealedIndex: 3 },
      { word: "GUMDROP", hint: "A similar sugar-coated candy", revealedIndex: 0 },
      { word: "COLORFUL", hint: "Bright and varied in hue", revealedIndex: 4 },
    ],
    funFact: "Jelly beans were the first candy sold by weight and have a 7-day 'panning' process to create their hard shell. 🫘",
  },

  // =============================================
  // INDEX 138 - Shows Apr 16, 2026 at 7 PM
  // =============================================
  {
    category: "Takeout",
    puzzleNumber: 217,
    words: [
      { word: "FAST", hint: "Quick and convenient", revealedIndex: 0 },
      { word: "READY", hint: "Prepared and waiting", revealedIndex: 2 },
      { word: "PICKUP", hint: "To collect your order", revealedIndex: 3 },
      { word: "PACKAGE", hint: "How the food is wrapped", revealedIndex: 0 },
      { word: "CURBSIDE", hint: "Delivered to your car", revealedIndex: 4 },
    ],
    funFact: "Takeout has ancient roots, in Pompeii, Italy, serving fast food from street-side counters in Roman times. 🥡",
  },

  // =============================================
  // INDEX 139 - Shows Apr 17, 2026 at 7 PM
  // =============================================
  {
    category: "Friday",
    puzzleNumber: 218,
    words: [
      { word: "TGIF", hint: "Thank Goodness It's ___", revealedIndex: 0 },
      { word: "JEANS", hint: "Casual pants often worn this day", revealedIndex: 2 },
      { word: "CASUAL", hint: "Relaxed and informal", revealedIndex: 3 },
      { word: "COMFORT", hint: "A feeling of ease", revealedIndex: 0 },
      { word: "INFORMAL", hint: "Not following strict rules", revealedIndex: 4 },
    ],
    funFact: "Casual Friday, which boosts morale and allows personal expression, originated from Hawaii's 'Aloha Friday' in the 1960s, where workers wore tropical shirts to combat heat. 👖",
  },

  // =============================================
  // INDEX 140 - Shows Apr 18, 2026 at 7 PM
  // =============================================
  {
    category: "Kickball",
    puzzleNumber: 219,
    words: [
      { word: "TEAM", hint: "A group playing together", revealedIndex: 0 },
      { word: "FIELD", hint: "The outdoor playing area", revealedIndex: 2 },
      { word: "KICKER", hint: "The person who boots the ball", revealedIndex: 3 },
      { word: "PITCHER", hint: "The person who rolls the ball", revealedIndex: 0 },
      { word: "HOMEBASE", hint: "Where you score a run", revealedIndex: 4 },
    ],
    funFact: "Known as 'soccer baseball' in Canada, this playground staple was actually used to train soldiers during World War II. ⚽",
  },

  // =============================================
  // INDEX 141 - Shows Apr 19, 2026 at 7 PM
  // =============================================
  {
    category: "Garlic",
    puzzleNumber: 220,
    words: [
      { word: "BULB", hint: "The whole head of cloves", revealedIndex: 0 },
      { word: "CLOVE", hint: "One segment of the bulb", revealedIndex: 2 },
      { word: "MINCED", hint: "Finely chopped", revealedIndex: 3 },
      { word: "ROASTED", hint: "Cooked until soft and sweet", revealedIndex: 0 },
      { word: "AROMATIC", hint: "Having a strong, pleasant smell", revealedIndex: 4 },
    ],
    funFact: "Garlic is a natural mosquito repellent and was historically used to keep away 'blood suckers,' inspiring vampire lore. 🧄",
  },

  // =============================================
  // INDEX 142 - Shows Apr 20, 2026 at 7 PM
  // =============================================
  {
    category: "Volunteers",
    puzzleNumber: 221,
    words: [
      { word: "HELP", hint: "To assist others", revealedIndex: 0 },
      { word: "SERVE", hint: "To give your time and effort", revealedIndex: 2 },
      { word: "DONATE", hint: "To give freely", revealedIndex: 3 },
      { word: "INVOLVE", hint: "To participate actively", revealedIndex: 0 },
      { word: "OUTREACH", hint: "Efforts to connect with communities", revealedIndex: 4 },
    ],
    funFact: "Over 1 billion people volunteer worldwide, contributing over $184 billion in economic value. Volunteers are 78% less likely to feel stressed and have a lower risk of isolation. 🤝",
  },

  // =============================================
  // INDEX 143 - Shows Apr 21, 2026 at 7 PM
  // =============================================
  {
    category: "Earth Day",
    puzzleNumber: 222,
    words: [
      { word: "SOIL", hint: "The ground where plants grow", revealedIndex: 0 },
      { word: "GREEN", hint: "The color of environmental efforts", revealedIndex: 2 },
      { word: "PLANET", hint: "Our home in space", revealedIndex: 3 },
      { word: "COMPOST", hint: "Recycled organic matter", revealedIndex: 0 },
      { word: "CONSERVE", hint: "To protect and preserve", revealedIndex: 4 },
    ],
    funFact: "Earth Day, celebrated annually on April 22 since 1970, is the world's largest secular observance, with over 1 billion people in 190+ countries participating. 🌍",
  },

  // =============================================
  // INDEX 144 - Shows Apr 22, 2026 at 7 PM
  // =============================================
  {
    category: "Hot Tea",
    puzzleNumber: 223,
    words: [
      { word: "BOIL", hint: "To heat water to bubbling", revealedIndex: 0 },
      { word: "SPOON", hint: "Used to stir in honey", revealedIndex: 2 },
      { word: "TEAPOT", hint: "A vessel for steeping", revealedIndex: 3 },
      { word: "SIPPING", hint: "Drinking slowly", revealedIndex: 0 },
      { word: "STEAMING", hint: "Giving off hot vapor", revealedIndex: 4 },
    ],
    funFact: "Contrary to popular belief, Turkey, not Britain, has the highest per capita tea consumption. 🫖",
  },

  // =============================================
  // INDEX 145 - Shows Apr 23, 2026 at 7 PM
  // =============================================
  {
    category: "Shakespeare",
    puzzleNumber: 224,
    words: [
      { word: "PLAY", hint: "A theatrical performance", revealedIndex: 0 },
      { word: "STAGE", hint: "Where actors perform", revealedIndex: 2 },
      { word: "FAMOUS", hint: "Widely known and celebrated", revealedIndex: 3 },
      { word: "THEATER", hint: "A venue for dramatic arts", revealedIndex: 0 },
      { word: "EVERYONE", hint: "His works are for all people", revealedIndex: 4 },
    ],
    funFact: "William Shakespeare was a prolific playwright and poet who invented over 1,700 words, including 'eyeball' and 'swagger' and coined phrases like 'break the ice'. 🎭",
  },

  // =============================================
  // INDEX 146 - Shows Apr 24, 2026 at 7 PM
  // =============================================
  {
    category: "Penguins",
    puzzleNumber: 225,
    words: [
      { word: "DIVE", hint: "To plunge into the water", revealedIndex: 0 },
      { word: "PREEN", hint: "To groom feathers", revealedIndex: 2 },
      { word: "WADDLE", hint: "A side-to-side walk", revealedIndex: 3 },
      { word: "ROOKERY", hint: "A penguin nesting colony", revealedIndex: 0 },
      { word: "FEATHERS", hint: "Waterproof covering", revealedIndex: 4 },
    ],
    funFact: "Penguins are flightless seabirds that 'fly' underwater at speeds up to 22 mph, utilizing countershading (black/white coloring) for camouflage. 🐧",
  },

  // =============================================
  // INDEX 147 - Shows Apr 25, 2026 at 7 PM
  // =============================================
  {
    category: "Getting Organized",
    puzzleNumber: 226,
    words: [
      { word: "FIND", hint: "To locate something", revealedIndex: 0 },
      { word: "PLACE", hint: "A spot for everything", revealedIndex: 2 },
      { word: "REDUCE", hint: "To minimize clutter", revealedIndex: 3 },
      { word: "CLUTTER", hint: "Messy, disorganized items", revealedIndex: 0 },
      { word: "PLANNING", hint: "Thinking ahead systematically", revealedIndex: 4 },
    ],
    funFact: "Getting organized is a powerful habit that saves roughly 3,680 hours of life spent searching for lost items and eliminates 40% of household chores. It increases mental clarity, reduces decision fatigue, and can even prompt healthier eating choices. 🗂️",
  },

  // =============================================
  // INDEX 148 - Shows Apr 26, 2026 at 7 PM
  // =============================================
  {
    category: "Superhero",
    puzzleNumber: 227,
    words: [
      { word: "CAPE", hint: "A flowing garment worn on the back", revealedIndex: 0 },
      { word: "POWER", hint: "A special ability", revealedIndex: 2 },
      { word: "SECRET", hint: "A hidden identity", revealedIndex: 3 },
      { word: "COSTUME", hint: "A distinctive outfit", revealedIndex: 0 },
      { word: "DISGUISE", hint: "A way to hide who you are", revealedIndex: 4 },
    ],
    funFact: "Unlike many heroes, Batman has no inherent superhuman powers and relies solely on his intellect, training, and gadgets. 🦸",
  },

  // =============================================
  // INDEX 149 - Shows Apr 27, 2026 at 7 PM
  // =============================================
  {
    category: "Poetry",
    puzzleNumber: 228,
    words: [
      { word: "LOVE", hint: "A common poetic theme", revealedIndex: 0 },
      { word: "VERSE", hint: "A line or stanza", revealedIndex: 2 },
      { word: "RECITE", hint: "To speak aloud from memory", revealedIndex: 3 },
      { word: "RHYMING", hint: "Words that sound alike", revealedIndex: 0 },
      { word: "METAPHOR", hint: "A comparison without like or as", revealedIndex: 4 },
    ],
    funFact: "Poetry is one of the oldest forms of literature, with origins predating written language, often used to pass down history. 📝",
  },

  // =============================================
  // INDEX 150 - Shows Apr 28, 2026 at 7 PM
  // =============================================
  {
    category: "Animal Crackers",
    puzzleNumber: 229,
    words: [
      { word: "LION", hint: "The king of the jungle", revealedIndex: 0 },
      { word: "TIGER", hint: "A striped big cat", revealedIndex: 2 },
      { word: "CIRCUS", hint: "Where these animals once performed", revealedIndex: 3 },
      { word: "CRUNCHY", hint: "Crisp and noisy to eat", revealedIndex: 0 },
      { word: "ELEPHANT", hint: "The largest land animal", revealedIndex: 4 },
    ],
    funFact: "Animal Crackers date back from 1902. They were originally designed with a string to hang as Christmas tree ornaments. More than 40 million packages are sold annually, featuring over 50 different animal shapes throughout their history. 🦁",
  },

  // =============================================
  // INDEX 151 - Shows Apr 29, 2026 at 7 PM
  // =============================================
  {
    category: "Barbecue",
    puzzleNumber: 230,
    words: [
      { word: "SLOW", hint: "Low and ___ cooking method", revealedIndex: 0 },
      { word: "GRILL", hint: "To cook over open flames", revealedIndex: 2 },
      { word: "SMOKER", hint: "Equipment for adding wood flavor", revealedIndex: 3 },
      { word: "COOKOUT", hint: "An outdoor gathering with food", revealedIndex: 0 },
      { word: "CHARCOAL", hint: "Black briquettes for grilling", revealedIndex: 4 },
    ],
    funFact: "Barbecue, or BBQ, originated from the Caribbean Taino word barbacoa, meaning a 'sacred fire pit' or raised wooden grate, and has been used for over 200,000 years. 🍖",
  },

  // =============================================
  // INDEX 152 - Shows Apr 30, 2026 at 7 PM
  // =============================================
  {
    category: "April Showers",
    puzzleNumber: 231,
    words: [
      { word: "RAIN", hint: "Water falling from clouds", revealedIndex: 0 },
      { word: "STORM", hint: "A weather disturbance", revealedIndex: 2 },
      { word: "GROWTH", hint: "What rain helps plants do", revealedIndex: 3 },
      { word: "FLOWERS", hint: "What May brings", revealedIndex: 0 },
      { word: "MOISTURE", hint: "Wetness in the air or soil", revealedIndex: 4 },
    ],
    funFact: "The phrase originated in a poem by Thomas Tusser in 1557, initially recorded as 'Sweet April showers, do spring May flowers'. While famously linked to blooming flowers, they often act as a myth in some regions, with June actually being wetter in the US. 🌧️",
  },

  // =============================================
  // INDEX 153 - Shows May 1, 2026 at 7 PM
  // =============================================
  {
    category: "Hoagie",
    puzzleNumber: 232,
    words: [
      { word: "LONG", hint: "The shape of the roll", revealedIndex: 0 },
      { word: "BREAD", hint: "The base of any sandwich", revealedIndex: 2 },
      { word: "SALAMI", hint: "A popular Italian cold cut", revealedIndex: 3 },
      { word: "VEGGIES", hint: "Lettuce, tomato, onion", revealedIndex: 0 },
      { word: "REGIONAL", hint: "Varies by location", revealedIndex: 4 },
    ],
    funFact: "Declared the 'Official Sandwich of Philadelphia' in 1992, it is a staple of Philly culture typically made with cold cuts, cheese, and veggies on a long roll. 🥖",
  },

  // =============================================
  // INDEX 154 - Shows May 2, 2026 at 7 PM
  // =============================================
  {
    category: "Iris",
    puzzleNumber: 233,
    words: [
      { word: "NEWS", hint: "Symbolic of good ----", revealedIndex: 0 },
      { word: "GREEK", hint: "Named after a goddess from this culture", revealedIndex: 2 },
      { word: "GARDEN", hint: "Where flowers grow", revealedIndex: 3 },
      { word: "BELGIUM", hint: "Yellow-iris is the symbol of Brussels-Capital Region of _______ ", revealedIndex: 0 },
      { word: "BLOOMING", hint: "In the process of flowering", revealedIndex: 4 },
    ],
    funFact: "National Iris Day, celebrated on May 8th, honors the vibrant flower representing the Greek goddess of the rainbow. Symbolizing faith and wisdom, irises bloom in every color except red. 💜",
  },

  // =============================================
  // INDEX 155 - Shows May 3, 2026 at 7 PM
  // =============================================
  {
    category: "Shrimp",
    puzzleNumber: 234,
    words: [
      { word: "LEGS", hint: "Shrimp have ten of these", revealedIndex: 0 },
      { word: "OCEAN", hint: "Where most shrimp live", revealedIndex: 2 },
      { word: "MANTIS", hint: "A type with powerful claws", revealedIndex: 3 },
      { word: "SEAFOOD", hint: "A category of ocean cuisine", revealedIndex: 0 },
      { word: "GRILLING", hint: "A popular cooking method", revealedIndex: 4 },
    ],
    funFact: "Shrimp are fascinating crustaceans with their hearts located in their heads, and they possess ten legs, often swimming backward to escape danger. 🦐",
  },

  // =============================================
  // INDEX 156 - Shows May 4, 2026 at 7 PM
  // =============================================
  {
    category: "Indulge",
    puzzleNumber: 235,
    words: [
      { word: "FEED", hint: "To satisfy a craving", revealedIndex: 0 },
      { word: "ALLOW", hint: "To permit yourself", revealedIndex: 2 },
      { word: "PAMPER", hint: "To treat yourself luxuriously", revealedIndex: 3 },
      { word: "IMPULSE", hint: "A sudden urge", revealedIndex: 0 },
      { word: "GENEROUS", hint: "Giving freely to yourself", revealedIndex: 4 },
    ],
    funFact: "Indulging mindfully and without guilt can boost mental well-being, reduce stress, and improve work engagement. 🍫",
  },

  // =============================================
  // INDEX 157 - Shows May 5, 2026 at 7 PM
  // =============================================
  {
    category: "Cinco de Mayo",
    puzzleNumber: 236,
    words: [
      { word: "ARMY", hint: "Military forces that fought", revealedIndex: 0 },
      { word: "HONOR", hint: "To show respect", revealedIndex: 2 },
      { word: "FRANCE", hint: "The country Mexico defeated", revealedIndex: 3 },
      { word: "MEXICAN", hint: "Relating to Mexico", revealedIndex: 0 },
      { word: "INVASION", hint: "A foreign military attack", revealedIndex: 4 },
    ],
    funFact: "Cinco de Mayo commemorates the Mexican army's unexpected 1862 victory over France at the Battle of Puebla, not Mexican Independence Day (Sept 16). While a minor holiday in Mexico, it became popular in the U.S. during the 1960s-80s to celebrate Mexican-American culture. 🇲🇽",
  },

  // =============================================
  // INDEX 158 - Shows May 6, 2026 at 7 PM
  // =============================================
  {
    category: "Nurse",
    puzzleNumber: 237,
    words: [
      { word: "CARE", hint: "Compassionate attention", revealedIndex: 0 },
      { word: "TREAT", hint: "To provide medical help", revealedIndex: 2 },
      { word: "HEALTH", hint: "Physical well-being", revealedIndex: 3 },
      { word: "MEDICAL", hint: "Related to medicine", revealedIndex: 0 },
      { word: "HOSPITAL", hint: "Where patients receive care", revealedIndex: 4 },
    ],
    funFact: "Nurses are the backbone of healthcare, consistently ranked as the most honest and ethical profession. With over 4.7 million registered nurses in the U.S. alone, they represent the largest healthcare profession. 👩‍⚕️",
  },

  // =============================================
  // INDEX 159 - Shows May 7, 2026 at 7 PM
  // =============================================
  {
    category: "Chicken Dance",
    puzzleNumber: 238,
    words: [
      { word: "CLAP", hint: "To bring hands together", revealedIndex: 0 },
      { word: "POLKA", hint: "A lively European dance style", revealedIndex: 2 },
      { word: "WIGGLE", hint: "To move side to side", revealedIndex: 3 },
      { word: "WEDDING", hint: "Where this dance is often performed", revealedIndex: 0 },
      { word: "FEATHERS", hint: "What chickens are covered in", revealedIndex: 4 },
    ],
    funFact: "Inspired by skiers, it was brought to the U.S. in 1981, where a lack of duck costumes at a Tulsa event forced a name change to the Chicken Dance. 🐔",
  },

  // =============================================
  // INDEX 160 - Shows May 8, 2026 at 7 PM
  // =============================================
  {
    category: "Mothers Day",
    puzzleNumber: 239,
    words: [
      { word: "LOVE", hint: "Deep affection", revealedIndex: 0 },
      { word: "HEART", hint: "Symbol of love", revealedIndex: 2 },
      { word: "WISDOM", hint: "Knowledge gained through experience", revealedIndex: 3 },
      { word: "NURTURE", hint: "To care for and encourage", revealedIndex: 0 },
      { word: "SELFLESS", hint: "Putting others first", revealedIndex: 4 },
    ],
    funFact: "Mother's Day is celebrated on the second Sunday of May in many countries, initiated by Anna Jarvis in 1908 to honor her mother. 💐",
  },

  // =============================================
  // INDEX 161 - Shows May 9, 2026 at 7 PM
  // =============================================
  {
    category: "Hat",
    puzzleNumber: 240,
    words: [
      { word: "BRIM", hint: "The edge that shades your face", revealedIndex: 0 },
      { word: "BERET", hint: "A soft, round French cap", revealedIndex: 2 },
      { word: "COWBOY", hint: "A Western style with a wide brim", revealedIndex: 3 },
      { word: "HATBAND", hint: "A decorative strip around the crown", revealedIndex: 0 },
      { word: "SOMBRERO", hint: "A Mexican hat with a very wide brim", revealedIndex: 4 },
    ],
    funFact: "Originally used for protection from the elements, hats became important indicators of social status, profession, and religious beliefs. 🎩",
  },

  // =============================================
  // INDEX 162 - Shows May 10, 2026 at 7 PM
  // =============================================
  {
    category: "Museum",
    puzzleNumber: 241,
    words: [
      { word: "TOUR", hint: "A guided walk through exhibits", revealedIndex: 0 },
      { word: "GUIDE", hint: "Someone who explains the displays", revealedIndex: 2 },
      { word: "TICKET", hint: "Your pass for entry", revealedIndex: 3 },
      { word: "GALLERY", hint: "A room for displaying art", revealedIndex: 0 },
      { word: "ARTIFACT", hint: "A historical object on display", revealedIndex: 4 },
    ],
    funFact: "There are over 55,000 museums worldwide, with the Louvre in Paris being the most visited, hosting over 10 million people annually. 🏛️",
  },

  // =============================================
  // INDEX 163 - Shows May 11, 2026 at 7 PM
  // =============================================
  {
    category: "Money Tips",
    puzzleNumber: 242,
    words: [
      { word: "PLAN", hint: "A strategy for your finances", revealedIndex: 0 },
      { word: "ASSET", hint: "Something of value you own", revealedIndex: 2 },
      { word: "FRUGAL", hint: "Careful with spending", revealedIndex: 3 },
      { word: "INTEREST", hint: "What your savings can earn", revealedIndex: 0 },
      { word: "SAVINGS", hint: "Money set aside for later", revealedIndex: 4 },
    ],
    funFact: "Money has been part of human history for at least 5,000 years. Put tax refunds or bonuses toward savings, not impulse buys. 💰",
  },

  // =============================================
  // INDEX 164 - Shows May 12, 2026 at 7 PM
  // =============================================
  {
    category: "Notebook",
    puzzleNumber: 243,
    words: [
      { word: "MEMO", hint: "A short written note", revealedIndex: 0 },
      { word: "DIARY", hint: "A personal daily record", revealedIndex: 2 },
      { word: "LEDGER", hint: "A book for financial records", revealedIndex: 3 },
      { word: "JOURNAL", hint: "A place to write thoughts", revealedIndex: 0 },
      { word: "PORTABLE", hint: "Easy to carry around", revealedIndex: 4 },
    ],
    funFact: "Notebooks and journals are essential for enhancing memory, boosting creativity, and reducing screen time, with studies showing that writing by hand aids in cognitive retention. 📓",
  },

  // =============================================
  // INDEX 165 - Shows May 13, 2026 at 7 PM
  // =============================================
  {
    category: "Turtles",
    puzzleNumber: 244,
    words: [
      { word: "BASK", hint: "To warm in the sun", revealedIndex: 0 },
      { word: "SHELL", hint: "The protective outer covering", revealedIndex: 2 },
      { word: "WISDOM", hint: "Often symbolized by these creatures", revealedIndex: 3 },
      { word: "ANCIENT", hint: "Very old, from long ago", revealedIndex: 0 },
      { word: "TORTOISE", hint: "A land-dwelling relative", revealedIndex: 4 },
    ],
    funFact: "Turtles are ancient reptiles existing for over 150 million years. They live on every continent except Antarctica. 🐢",
  },

  // =============================================
  // INDEX 166 - Shows May 14, 2026 at 7 PM
  // =============================================
  {
    category: "Tap Dance",
    puzzleNumber: 245,
    words: [
      { word: "FLAP", hint: "A basic tap step", revealedIndex: 0 },
      { word: "BRUSH", hint: "A sweeping foot movement", revealedIndex: 2 },
      { word: "CHANGE", hint: "A weight shift step", revealedIndex: 3 },
      { word: "HOOFING", hint: "Slang for tap dancing", revealedIndex: 0 },
      { word: "RHYTHMIC", hint: "Having a regular beat", revealedIndex: 4 },
    ],
    funFact: "Tap dance is a uniquely American art form born from blending Irish clog, British step dancing, and West African drumming rhythms in the 1700s-1800s. 👞",
  },

  // =============================================
  // INDEX 167 - Shows May 15, 2026 at 7 PM
  // =============================================
  {
    category: "Hamburger",
    puzzleNumber: 246,
    words: [
      { word: "BEEF", hint: "The main meat ingredient", revealedIndex: 0 },
      { word: "PATTY", hint: "The shaped meat portion", revealedIndex: 2 },
      { word: "MEDIUM", hint: "A common cooking preference", revealedIndex: 3 },
      { word: "TOPPING", hint: "Lettuce, tomato, cheese", revealedIndex: 0 },
      { word: "BARBECUE", hint: "A popular sauce flavor", revealedIndex: 4 },
    ],
    funFact: "Burgers are incredibly popular, with around 60% of all sandwiches sold worldwide being hamburgers. 🍔",
  },

  // =============================================
  // INDEX 168 - Shows May 16, 2026 at 7 PM
  // =============================================
  {
    category: "Compost",
    puzzleNumber: 247,
    words: [
      { word: "SOIL", hint: "What compost enriches", revealedIndex: 0 },
      { word: "MULCH", hint: "Material spread around plants", revealedIndex: 2 },
      { word: "MATTER", hint: "Organic ___ breaks down", revealedIndex: 3 },
      { word: "ORGANIC", hint: "Natural, from living things", revealedIndex: 0 },
      { word: "NUTRIENT", hint: "Food for plants", revealedIndex: 4 },
    ],
    funFact: "Composting is a natural, 12,000-year-old process that turns organic waste into nutrient-rich humus, reducing landfill waste by up to 20%. 🌱",
  },

  // =============================================
  // INDEX 169 - Shows May 17, 2026 at 7 PM
  // =============================================
  {
    category: "Blueberry",
    puzzleNumber: 248,
    words: [
      { word: "TART", hint: "Slightly sour taste", revealedIndex: 0 },
      { word: "BLOOM", hint: "The dusty coating on fresh ones", revealedIndex: 2 },
      { word: "BAKING", hint: "Used in muffins and pies", revealedIndex: 3 },
      { word: "AMERICA", hint: "Native to North ___", revealedIndex: 0 },
      { word: "SMOOTHIE", hint: "A blended drink", revealedIndex: 4 },
    ],
    funFact: "Blueberries, a North American native superfood, are actually purple, rich in antioxidants, and packed with 25% of your daily Vitamin C in just one cup. 🫐",
  },

  // =============================================
  // INDEX 170 - Shows May 18, 2026 at 7 PM
  // =============================================
  {
    category: "Teacher",
    puzzleNumber: 249,
    words: [
      { word: "PLAN", hint: "To prepare lessons", revealedIndex: 0 },
      { word: "REACH", hint: "To connect with students", revealedIndex: 2 },
      { word: "LEADER", hint: "Someone who guides others", revealedIndex: 3 },
      { word: "INSPIRE", hint: "To motivate and encourage", revealedIndex: 0 },
      { word: "INSTRUCT", hint: "To teach or educate", revealedIndex: 4 },
    ],
    funFact: "Many teachers report high job satisfaction, valuing creativity, and forming lasting impacts on students' lives. 👩‍🏫",
  },

  // =============================================
  // INDEX 170 - Shows May 19, 2026 at 7 PM
  // =============================================
  {
    category: "Australia",
    puzzleNumber: 250,
    words: [
      { word: "MATE", hint: "A friendly Aussie greeting", revealedIndex: 0 },
      { word: "KOALA", hint: "A tree-dwelling marsupial", revealedIndex: 2 },
      { word: "WOMBAT", hint: "A burrowing marsupial", revealedIndex: 3 },
      { word: "BARRIER", hint: "The Great ___ Reef", revealedIndex: 0 },
      { word: "KANGAROO", hint: "A hopping marsupial", revealedIndex: 4 },
    ],
    funFact: "Australia is the only nation that covers an entire continent, known for being the driest inhabited land, housing unique wildlife like kangaroos and koalas, and having 90% of its population living on the coast. 🦘",
  },

  // =============================================
  // INDEX 171 - Shows May 20, 2026 at 7 PM
  // =============================================
  {
    category: "Bracelet",
    puzzleNumber: 251,
    words: [
      { word: "LINK", hint: "A chain connection", revealedIndex: 0 },
      { word: "CHARM", hint: "A small decorative pendant", revealedIndex: 2 },
      { word: "TRENDY", hint: "Fashionable and popular", revealedIndex: 3 },
      { word: "TIFFANY", hint: "A famous jewelry brand", revealedIndex: 0 },
      { word: "KEEPSAKE", hint: "A sentimental memento", revealedIndex: 4 },
    ],
    funFact: "Charm bracelets have been worn for over 75,000 years, beginning as protective amulets made of shells, bone, and clay before evolving into fashion statements that tell a personal story. 📿",
  },

  // =============================================
  // INDEX 172 - Shows May 21, 2026 at 7 PM
  // =============================================
  {
    category: "Ladybug",
    puzzleNumber: 252,
    words: [
      { word: "SPOT", hint: "A dot on the wings", revealedIndex: 0 },
      { word: "APHID", hint: "A pest that ladybugs eat", revealedIndex: 2 },
      { word: "BEETLE", hint: "The insect family", revealedIndex: 3 },
      { word: "BENEFIT", hint: "A helpful advantage", revealedIndex: 0 },
      { word: "LADYBIRD", hint: "British name for this insect", revealedIndex: 4 },
    ],
    funFact: "Ladybugs are known for their bright colors that warn predators of their terrible taste. They have the unique ability to smell with their feet. 🐞",
  },

  // =============================================
  // INDEX 173 - Shows May 22, 2026 at 7 PM
  // =============================================
  {
    category: "Goth",
    puzzleNumber: 253,
    words: [
      { word: "PUNK", hint: "A rebellious music style", revealedIndex: 0 },
      { word: "MUSIC", hint: "Dark, atmospheric sound", revealedIndex: 2 },
      { word: "GOTHIC", hint: "Relating to dark aesthetics", revealedIndex: 3 },
      { word: "FASHION", hint: "Black clothing and makeup", revealedIndex: 0 },
      { word: "DRAMATIC", hint: "Theatrical and intense", revealedIndex: 4 },
    ],
    funFact: "While associated with morbidity, Goth is a creative, artistic community that embraces dark romanticism and literature. 🖤",
  },

  // =============================================
  // INDEX 174 - Shows May 23, 2026 at 7 PM
  // =============================================
  {
    category: "Pack Rat",
    puzzleNumber: 254,
    words: [
      { word: "SAVE", hint: "To keep for later", revealedIndex: 0 },
      { word: "STOCK", hint: "To accumulate supplies", revealedIndex: 2 },
      { word: "GATHER", hint: "To collect together", revealedIndex: 3 },
      { word: "COLLECT", hint: "To acquire and keep", revealedIndex: 0 },
      { word: "ORGANIZE", hint: "To arrange systematically", revealedIndex: 4 },
    ],
    funFact: "While letting go of things is tough, people who purge their hoards often find the process life-changing. 📦",
  },

  // =============================================
  // INDEX 175 - Shows May 24, 2026 at 7 PM
  // =============================================
  {
    category: "Memorial Day",
    puzzleNumber: 255,
    words: [
      { word: "FLAG", hint: "Stars and stripes", revealedIndex: 0 },
      { word: "HONOR", hint: "To show respect", revealedIndex: 2 },
      { word: "WREATH", hint: "A circular flower arrangement", revealedIndex: 3 },
      { word: "SERVICE", hint: "Military duty", revealedIndex: 0 },
      { word: "REMEMBER", hint: "To keep in memory", revealedIndex: 4 },
    ],
    funFact: "Memorial Day, originally known as Decoration Day, was established to honor Civil War soldiers. 🇺🇸",
  },

  // =============================================
  // INDEX 176 - Shows May 25, 2026 at 7 PM
  // =============================================
  {
    category: "Trees",
    puzzleNumber: 256,
    words: [
      { word: "ROOT", hint: "Underground support system", revealedIndex: 0 },
      { word: "SHADE", hint: "Cool relief from sun", revealedIndex: 2 },
      { word: "CANOPY", hint: "The leafy top layer", revealedIndex: 3 },
      { word: "CONIFER", hint: "A cone-bearing evergreen", revealedIndex: 0 },
      { word: "HARDWOOD", hint: "Dense timber from deciduous trees", revealedIndex: 4 },
    ],
    funFact: "Most tree roots are in the top 12–18 inches of soil rather than deep taproots. 🌳",
  },

  // =============================================
  // INDEX 177 - Shows May 26, 2026 at 7 PM
  // =============================================
  {
    category: "Sunscreen",
    puzzleNumber: 257,
    words: [
      { word: "ZINC", hint: "A white mineral blocker", revealedIndex: 0 },
      { word: "CREAM", hint: "A thick lotion", revealedIndex: 2 },
      { word: "LOTION", hint: "A liquid skin protector", revealedIndex: 3 },
      { word: "REAPPLY", hint: "To put on again", revealedIndex: 0 },
      { word: "SUNBLOCK", hint: "Another term for SPF protection", revealedIndex: 4 },
    ],
    funFact: "The FDA prohibits manufacturers from using 'waterproof' or 'sweatproof' labels. Sunscreen is only 'water-resistant' for 40 or 80 minutes, after which it must be reapplied. ☀️",
  },

  // =============================================
  // INDEX 178 - Shows May 27, 2026 at 7 PM
  // =============================================
  {
    category: "Mint",
    puzzleNumber: 258,
    words: [
      { word: "COOL", hint: "A refreshing sensation", revealedIndex: 0 },
      { word: "BRISK", hint: "Sharp and invigorating", revealedIndex: 2 },
      { word: "HERBAL", hint: "Made from plants", revealedIndex: 3 },
      { word: "REFRESH", hint: "To revive and renew", revealedIndex: 0 },
      { word: "TINGLING", hint: "A prickling sensation", revealedIndex: 4 },
    ],
    funFact: "Mint flavor offers a unique 'cooling' sensation caused by menthol triggering cold-sensitive receptors in the brain rather than an actual temperature drop. 🌿",
  },

  // =============================================
  // INDEX 179 - Shows May 28, 2026 at 7 PM
  // =============================================
  {
    category: "Outdoors",
    puzzleNumber: 259,
    words: [
      { word: "OPEN", hint: "Exposed to the sky", revealedIndex: 0 },
      { word: "FRESH", hint: "Clean, unpolluted air", revealedIndex: 2 },
      { word: "NATURE", hint: "The natural world", revealedIndex: 3 },
      { word: "COUNTRY", hint: "Rural landscapes", revealedIndex: 0 },
      { word: "WILDLIFE", hint: "Animals in their habitat", revealedIndex: 4 },
    ],
    funFact: "Spending time in nature significantly reduces stress by lowering cortisol levels. 🏞️",
  },

  // =============================================
  // INDEX 180 - Shows May 29, 2026 at 7 PM
  // =============================================
  {
    category: "School's Out",
    puzzleNumber: 260,
    words: [
      { word: "PLAY", hint: "Time for fun", revealedIndex: 0 },
      { word: "BREAK", hint: "Time off from studies", revealedIndex: 2 },
      { word: "SUMMER", hint: "The warm season vacation", revealedIndex: 3 },
      { word: "FREEDOM", hint: "Liberation from schedules", revealedIndex: 0 },
      { word: "GRADUATE", hint: "To complete school", revealedIndex: 4 },
    ],
    funFact: "Common fun, often chaotic, themes include watching movies, playing games, and cleaning out desks and classrooms with fun activities like using shaving cream to clean tables. 🎓",
  },

  // =============================================
  // INDEX 181 - Shows May 30, 2026 at 7 PM
  // =============================================
  {
    category: "Summer Vacations",
    puzzleNumber: 261,
    words: [
      { word: "HIKE", hint: "A nature walk", revealedIndex: 0 },
      { word: "CABIN", hint: "A rustic retreat", revealedIndex: 2 },
      { word: "CRUISE", hint: "A ship vacation", revealedIndex: 3 },
      { word: "FISHING", hint: "Catching aquatic life", revealedIndex: 0 },
      { word: "ROADTRIP", hint: "Driving adventure", revealedIndex: 4 },
    ],
    funFact: "Most popular trips: Beach vacations top the list, followed by visiting national parks, big cities, and lakes. 🏖️",
  },

  // =============================================
  // INDEX 182 - Shows May 31, 2026 at 7 PM
  // =============================================
  {
    category: "Coconut",
    puzzleNumber: 262,
    words: [
      { word: "MILK", hint: "A creamy liquid", revealedIndex: 0 },
      { word: "SHELL", hint: "The hard outer layer", revealedIndex: 2 },
      { word: "BUTTER", hint: "A smooth spread", revealedIndex: 3 },
      { word: "DESSERT", hint: "Sweet treats like macaroons", revealedIndex: 0 },
      { word: "TROPICAL", hint: "From warm climates", revealedIndex: 4 },
    ],
    funFact: "Known as the Tree of Life, they provide food, oil, materials, and natural electrolyte-packed water. 🥥",
  },
  // =============================================
  // INDEX 183 - Shows June 1, 2026 at 7 PM
  // =============================================
  {
    category: "Dinosaur",
    puzzleNumber: 263,
    words: [
      { word: "BONE", hint: "Fossilized skeletal remains", revealedIndex: 0 },
      { word: "STUDY", hint: "Paleontology research", revealedIndex: 2 },
      { word: "FOSSIL", hint: "Preserved ancient remains", revealedIndex: 3 },
      { word: "EXTINCT", hint: "No longer existing", revealedIndex: 0 },
      { word: "SKELETON", hint: "Framework of bones", revealedIndex: 4 },
    ],
    funFact: "The dinosaur with the longest name is Micropachycephalosaurus.  Flying reptiles like Pterodactyls aren't dinosaurs. 🦕",
  },

  // =============================================
  // INDEX 184 - Shows June 2, 2026 at 7 PM
  // =============================================
  {
    category: "Rotisserie Chicken",
    puzzleNumber: 264,
    words: [
      { word: "FIRE", hint: "Cooking heat source", revealedIndex: 0 },
      { word: "SPICY", hint: "Flavorful seasoning", revealedIndex: 2 },
      { word: "TENDER", hint: "Soft and juicy", revealedIndex: 3 },
      { word: "ROASTED", hint: "Cooked on a spit", revealedIndex: 0 },
      { word: "SEASONED", hint: "Flavored with spices", revealedIndex: 4 },
    ],
    funFact: "The practice of roasting chickens on a spit dates back to the 1300s. Motor-driven rotisseries didn't arrive until the 1930s. 🍗",
  },

  // =============================================
  // INDEX 185 - Shows June 3, 2026 at 7 PM
  // =============================================
  {
    category: "Graduation",
    puzzleNumber: 265,
    words: [
      { word: "GOWN", hint: "Academic robe", revealedIndex: 0 },
      { word: "MARCH", hint: "Walk in ceremony", revealedIndex: 2 },
      { word: "CONFER", hint: "Grant a degree", revealedIndex: 3 },
      { word: "DIPLOMA", hint: "Certificate of completion", revealedIndex: 0 },
      { word: "CEREMONY", hint: "Formal celebration", revealedIndex: 4 },
    ],
    funFact: "The mortarboard cap is designed to look like a bricklayer's tool, symbolizing knowledge construction. 🎓",
  },

  // =============================================
  // INDEX 186 - Shows June 4, 2026 at 7 PM
  // =============================================
  {
    category: "Hug Your Cat",
    puzzleNumber: 266,
    words: [
      { word: "PURR", hint: "Contented vibration", revealedIndex: 0 },
      { word: "BLINK", hint: "Slow eye gesture of trust", revealedIndex: 2 },
      { word: "CUDDLE", hint: "Snuggle close", revealedIndex: 3 },
      { word: "SNUGGLE", hint: "Cozy embrace", revealedIndex: 0 },
      { word: "BISCUITS", hint: "Kneading paws motion", revealedIndex: 4 },
    ],
    funFact: "National Hug Your Cat Day is designed to foster closer bonds between humans and felines through affection, which can reduce stress, lower blood pressure, and improve mental health. 🐱",
  },

  // =============================================
  // INDEX 187 - Shows June 5, 2026 at 7 PM
  // =============================================
  {
    category: "Hot Air Balloon",
    puzzleNumber: 267,
    words: [
      { word: "FUEL", hint: "Propane heat source", revealedIndex: 0 },
      { word: "NYLON", hint: "Envelope fabric", revealedIndex: 2 },
      { word: "BASKET", hint: "Wicker passenger container", revealedIndex: 3 },
      { word: "SUNRISE", hint: "Best flying time", revealedIndex: 0 },
      { word: "BUOYANCY", hint: "Floating force", revealedIndex: 4 },
    ],
    funFact: "Hot air balloons are the oldest successful human-carrying flight technology. 🎈",
  },

  // =============================================
  // INDEX 188 - Shows June 6, 2026 at 7 PM
  // =============================================
  {
    category: "Drive-In Movies",
    puzzleNumber: 268,
    words: [
      { word: "FOOD", hint: "Snacks and concessions", revealedIndex: 0 },
      { word: "RETRO", hint: "Vintage nostalgia", revealedIndex: 2 },
      { word: "CINEMA", hint: "Movie theater", revealedIndex: 3 },
      { word: "SPEAKER", hint: "Audio device", revealedIndex: 0 },
      { word: "TAILGATE", hint: "Back of truck viewing", revealedIndex: 4 },
    ],
    funFact: "The first drive-in allowed people to watch movies from their cars with a speaker placed on the screen and later with individual speakers hung on windows. 🎬",
  },

  // =============================================
  // INDEX 189 - Shows June 7, 2026 at 7 PM
  // =============================================
  {
    category: "VCR",
    puzzleNumber: 269,
    words: [
      { word: "STOP", hint: "End playback", revealedIndex: 0 },
      { word: "PAUSE", hint: "Temporary halt", revealedIndex: 2 },
      { word: "REWIND", hint: "Go backwards", revealedIndex: 3 },
      { word: "FORWARD", hint: "Skip ahead", revealedIndex: 0 },
      { word: "PLAYBACK", hint: "Watch recorded content", revealedIndex: 4 },
    ],
    funFact: "Video Cassette Recorders revolutionized home entertainment in the 1970s-90s by allowing viewers to record TV, pause live broadcasts, and watch movies on demand. 📼",
  },

  // =============================================
  // INDEX 190 - Shows June 8, 2026 at 7 PM
  // =============================================
  {
    category: "Friends",
    puzzleNumber: 270,
    words: [
      { word: "BEST", hint: "Closest companion", revealedIndex: 0 },
      { word: "BUDDY", hint: "Informal pal", revealedIndex: 2 },
      { word: "SPIRIT", hint: "Kindred soul", revealedIndex: 3 },
      { word: "KINDRED", hint: "Similar nature", revealedIndex: 0 },
      { word: "SIDEKICK", hint: "Loyal partner", revealedIndex: 4 },
    ],
    funFact: "Research suggests best friends may share roughly 1% of their DNA, possibly because we are drawn to people with similar genetic backgrounds. 👯‍♀️",
  },

  // =============================================
  // INDEX 191 - Shows June 9, 2026 at 7 PM
  // =============================================
  {
    category: "Ducks",
    puzzleNumber: 271,
    words: [
      { word: "TEAL", hint: "A blue-green duck species", revealedIndex: 0 },
      { word: "DRAKE", hint: "A male duck", revealedIndex: 2 },
      { word: "WADDLE", hint: "Walking motion", revealedIndex: 3 },
      { word: "MALLARD", hint: "Common duck species", revealedIndex: 0 },
      { word: "DUCKLING", hint: "Baby duck", revealedIndex: 4 },
    ],
    funFact: "Female ducks make the quack sound, and male drakes make whistling or rasping noises. 🦆",
  },

  // =============================================
  // INDEX 192 - Shows June 10, 2026 at 7 PM
  // =============================================
  {
    category: "Iced Tea",
    puzzleNumber: 272,
    words: [
      { word: "COLD", hint: "Chilled beverage", revealedIndex: 0 },
      { word: "SWEET", hint: "Sugary Southern style", revealedIndex: 2 },
      { word: "SUMMER", hint: "Peak season drink", revealedIndex: 3 },
      { word: "PITCHER", hint: "Large serving container", revealedIndex: 0 },
      { word: "GARNISH", hint: "Lemon or mint decoration", revealedIndex: 4 },
    ],
    funFact: "While popularized at the 1904 World's Fair due to a heatwave, the oldest known sweet tea recipe dates back to 1879. 🧊",
  },

  // =============================================
  // INDEX 193 - Shows June 11, 2026 at 7 PM
  // =============================================
  {
    category: "Corn on the Cob",
    puzzleNumber: 273,
    words: [
      { word: "HUSK", hint: "Outer protective layer", revealedIndex: 0 },
      { word: "SWEET", hint: "Sugary variety", revealedIndex: 2 },
      { word: "KERNEL", hint: "Individual corn seed", revealedIndex: 3 },
      { word: "PLATTER", hint: "Serving dish", revealedIndex: 0 },
      { word: "BUTTERED", hint: "Topped with spread", revealedIndex: 4 },
    ],
    funFact: "No matter the size, corn cobs always have an even number of rows. 🌽",
  },

  // =============================================
  // INDEX 194 - Shows June 12, 2026 at 7 PM
  // =============================================
  {
    category: "Red Roses",
    puzzleNumber: 274,
    words: [
      { word: "RUBY", hint: "Deep red gemstone color", revealedIndex: 0 },
      { word: "SCENT", hint: "Fragrant aroma", revealedIndex: 2 },
      { word: "VELVET", hint: "Soft petal texture", revealedIndex: 3 },
      { word: "BOUQUET", hint: "Flower arrangement", revealedIndex: 0 },
      { word: "DEVOTION", hint: "Symbolic meaning", revealedIndex: 4 },
    ],
    funFact: "Red roses are related to stone fruits like apples, cherries, and plums, as they are part of the Rosaceae botanical family. 🌹",
  },

  // =============================================
  // INDEX 195 - Shows June 13, 2026 at 7 PM
  // =============================================
  {
    category: "Sewing Machine",
    puzzleNumber: 275,
    words: [
      { word: "FEED", hint: "Fabric movement mechanism", revealedIndex: 0 },
      { word: "WHEEL", hint: "Hand control dial", revealedIndex: 2 },
      { word: "THREAD", hint: "Stitching material", revealedIndex: 3 },
      { word: "TENSION", hint: "Thread tightness control", revealedIndex: 0 },
      { word: "BACKTACK", hint: "Reverse stitch to secure", revealedIndex: 4 },
    ],
    funFact: "Early machines were initially rejected by tailors fearing job loss, and were expensive, costing roughly $125 in the 1850s. 🪡",
  },

  // =============================================
  // INDEX 196 - Shows June 14, 2026 at 7 PM
  // =============================================
  {
    category: "Flags",
    puzzleNumber: 276,
    words: [
      { word: "JACK", hint: "Naval or national flag", revealedIndex: 0 },
      { word: "HOIST", hint: "Raise up a flagpole", revealedIndex: 2 },
      { word: "BANNER", hint: "Large decorative flag", revealedIndex: 3 },
      { word: "PENNANT", hint: "Triangular flag", revealedIndex: 0 },
      { word: "TRICOLOR", hint: "Three-color flag design", revealedIndex: 4 },
    ],
    funFact: "Flag Day commemorates the 1777 adoption of the U.S. flag. 🏳️",
  },

  // =============================================
  // INDEX 197 - Shows June 15, 2026 at 7 PM
  // =============================================
  {
    category: "Fly A Kite",
    puzzleNumber: 277,
    words: [
      { word: "GUST", hint: "Strong wind burst", revealedIndex: 0 },
      { word: "GLIDE", hint: "Smooth air movement", revealedIndex: 2 },
      { word: "STRING", hint: "Control line", revealedIndex: 3 },
      { word: "CONTROL", hint: "Directional steering", revealedIndex: 0 },
      { word: "DOWNWIND", hint: "With the breeze", revealedIndex: 4 },
    ],
    funFact: "Originally created over 3,000 years ago for military, fishing, and cultural purposes, kites have evolved into a popular sport and hobby. 🪁",
  },

  // =============================================
  // INDEX 198 - Shows June 16, 2026 at 7 PM
  // =============================================
  {
    category: "Fresh Vegetables",
    puzzleNumber: 278,
    words: [
      { word: "FARM", hint: "Growing location", revealedIndex: 0 },
      { word: "CRISP", hint: "Crunchy texture", revealedIndex: 2 },
      { word: "GARDEN", hint: "Home growing plot", revealedIndex: 3 },
      { word: "ORGANIC", hint: "Pesticide-free produce", revealedIndex: 0 },
      { word: "COLORFUL", hint: "Rainbow of hues", revealedIndex: 4 },
    ],
    funFact: "Many vegetables are technically fruits, including tomatoes, pumpkins, and bell peppers, and broccoli is actually a flower bud related to cabbage. 🥕",
  },

  // =============================================
  // INDEX 199 - Shows June 17, 2026 at 7 PM
  // =============================================
  {
    category: "Apple Strudel",
    puzzleNumber: 279,
    words: [
      { word: "WARM", hint: "Fresh from the oven", revealedIndex: 0 },
      { word: "FLAKY", hint: "Crispy layered pastry", revealedIndex: 2 },
      { word: "PASTRY", hint: "Dough dessert", revealedIndex: 3 },
      { word: "RAISINS", hint: "Dried fruit filling", revealedIndex: 0 },
      { word: "TURNOVER", hint: "Folded pastry type", revealedIndex: 4 },
    ],
    funFact: "Meaning 'whirlpool' in German, this dessert is celebrated on National Apple Strudel Day. 🍎",
  },

  // =============================================
  // INDEX 200 - Shows June 18, 2026 at 7 PM
  // =============================================
  {
    category: "Treat Yourself",
    puzzleNumber: 280,
    words: [
      { word: "REST", hint: "Take a break", revealedIndex: 0 },
      { word: "ALLOW", hint: "Give yourself permission", revealedIndex: 2 },
      { word: "PAMPER", hint: "Indulge in self-care", revealedIndex: 3 },
      { word: "INDULGE", hint: "Enjoy without guilt", revealedIndex: 0 },
      { word: "SPLURGES", hint: "Small luxuries", revealedIndex: 4 },
    ],
    funFact: "Treating yourself isn't just indulgence; it is a scientifically backed method to improve mood, increase productivity, and strengthen self-control. 🍬",
  },

  // =============================================
  // INDEX 201 - Shows June 19, 2026 at 7 PM
  // =============================================
  {
    category: "Juneteenth",
    puzzleNumber: 281,
    words: [
      { word: "FREE", hint: "Liberation from slavery", revealedIndex: 0 },
      { word: "UNITY", hint: "Coming together", revealedIndex: 2 },
      { word: "PARADE", hint: "Celebratory march", revealedIndex: 3 },
      { word: "JUBILEE", hint: "Joyful celebration", revealedIndex: 0 },
      { word: "HERITAGE", hint: "Cultural legacy", revealedIndex: 4 },
    ],
    funFact: "Juneteenth marks the day Union troops arrived in Galveston, Texas, to ensure enslaved people were freed, a full 2.5 years after the Emancipation Proclamation.",
  },

  // =============================================
  // INDEX 202 - Shows June 20, 2026 at 7 PM
  // =============================================
  {
    category: "Milkshakes",
    puzzleNumber: 282,
    words: [
      { word: "COLD", hint: "Icy temperature", revealedIndex: 0 },
      { word: "DENSE", hint: "Thick consistency", revealedIndex: 2 },
      { word: "FROTHY", hint: "Foamy texture", revealedIndex: 3 },
      { word: "COMFORT", hint: "Nostalgic treat", revealedIndex: 0 },
      { word: "CLASSICS", hint: "Traditional flavors", revealedIndex: 4 },
    ],
    funFact: "Vanilla milkshakes are celebrated on National Vanilla Milkshake Day. 🥤",
  },

  // =============================================
  // INDEX 203 - Shows June 21, 2026 at 7 PM
  // =============================================
  {
    category: "Skateboarding",
    puzzleNumber: 283,
    words: [
      { word: "GEAR", hint: "Protective equipment", revealedIndex: 0 },
      { word: "WHEEL", hint: "Rolling component", revealedIndex: 2 },
      { word: "TRICKS", hint: "Skilled maneuvers", revealedIndex: 3 },
      { word: "BALANCE", hint: "Staying upright", revealedIndex: 0 },
      { word: "SIDEWALK", hint: "Urban riding surface", revealedIndex: 4 },
    ],
    funFact: "Skateboarding originated in the 1950s as 'sidewalk surfing' by California surfers looking for land-based thrills. 🛹",
  },

  // =============================================
  // INDEX 204 - Shows June 22, 2026 at 7 PM
  // =============================================
  {
    category: "Onion Rings",
    puzzleNumber: 284,
    words: [
      { word: "AIRY", hint: "Light and crispy", revealedIndex: 0 },
      { word: "SALTY", hint: "Savory seasoning", revealedIndex: 2 },
      { word: "GOLDEN", hint: "Fried color", revealedIndex: 3 },
      { word: "BREADED", hint: "Coated in batter", revealedIndex: 0 },
      { word: "VIDALIA", hint: "Sweet onion variety", revealedIndex: 4 },
    ],
    funFact: "Modern, popular culture popularized onion rings through 1930s Crisco advertisements. 🧅",
  },

  // =============================================
  // INDEX 205 - Shows June 23, 2026 at 7 PM
  // =============================================
  {
    category: "Public Service",
    puzzleNumber: 285,
    words: [
      { word: "HERO", hint: "Community champion", revealedIndex: 0 },
      { word: "TRUST", hint: "Public confidence", revealedIndex: 2 },
      { word: "IMPACT", hint: "Positive influence", revealedIndex: 3 },
      { word: "SERVICE", hint: "Helping others", revealedIndex: 0 },
      { word: "DEDICATE", hint: "Commit to a cause", revealedIndex: 4 },
    ],
    funFact: "United Nations Public Service Day was established in 2002 to honor the value and virtue of public service to the community. 👨‍⚕️",
  },

  // =============================================
  // INDEX 206 - Shows June 24, 2026 at 7 PM
  // =============================================
  {
    category: "Swimming",
    puzzleNumber: 286,
    words: [
      { word: "PACE", hint: "Speed control", revealedIndex: 0 },
      { word: "BUDDY", hint: "Safety partner", revealedIndex: 2 },
      { word: "LENGTH", hint: "Pool distance", revealedIndex: 3 },
      { word: "GOGGLES", hint: "Eye protection", revealedIndex: 0 },
      { word: "TRAINING", hint: "Skill development", revealedIndex: 4 },
    ],
    funFact: "Swim a Lap Day encourages everyone to dive in, beat the summer heat, and improve cardiovascular health with a low-impact full-body workout. 🏊‍♂️",
  },

  // =============================================
  // INDEX 207 - Shows June 25, 2026 at 7 PM
  // =============================================
  {
    category: "The Beatles",
    puzzleNumber: 287,
    words: [
      { word: "FOUR", hint: "Number of members", revealedIndex: 0 },
      { word: "ABBEY", hint: "___ Road studio", revealedIndex: 2 },
      { word: "TALENT", hint: "Musical genius", revealedIndex: 3 },
      { word: "PIONEER", hint: "Innovative leaders", revealedIndex: 0 },
      { word: "TIMELESS", hint: "Forever relevant", revealedIndex: 4 },
    ],
    funFact: "Known for their wit, they adopted the 'Fab Four' moniker, used exotic instruments, and were the first band to play a stadium, at New York's Shea Stadium in 1965. 🎸",
  },

  // =============================================
  // INDEX 208 - Shows June 26, 2026 at 7 PM
  // =============================================
  {
    category: "Canoe",
    puzzleNumber: 288,
    words: [
      { word: "CREW", hint: "Paddling team", revealedIndex: 0 },
      { word: "KAYAK", hint: "Similar watercraft", revealedIndex: 2 },
      { word: "PADDLE", hint: "Propulsion tool", revealedIndex: 3 },
      { word: "ROWBOAT", hint: "Another small boat", revealedIndex: 0 },
      { word: "CURRENTS", hint: "Water flow patterns", revealedIndex: 4 },
    ],
    funFact: "Canoes are considered the oldest, most foundational boat type, with the 10,000-year-old 'Pesse Canoe' found in the Netherlands being the oldest known example. 🛶",
  },

  // =============================================
  // INDEX 209 - Shows June 27, 2026 at 7 PM
  // =============================================
  {
    category: "Pineapple",
    puzzleNumber: 289,
    words: [
      { word: "RING", hint: "Sliced circle shape", revealedIndex: 0 },
      { word: "CHUNK", hint: "Cut pieces", revealedIndex: 2 },
      { word: "HAWAII", hint: "Associated location", revealedIndex: 3 },
      { word: "SMOOTHIE", hint: "Blended drink", revealedIndex: 0 },
      { word: "TROPICAL", hint: "Warm climate fruit", revealedIndex: 4 },
    ],
    funFact: "Pineapple is the only edible fruit of the bromeliad family. 🍍",
  },

  // =============================================
  // INDEX 210 - Shows June 28, 2026 at 7 PM
  // =============================================
  {
    category: "Log Cabin",
    puzzleNumber: 290,
    words: [
      { word: "CAMP", hint: "Rustic retreat", revealedIndex: 0 },
      { word: "LODGE", hint: "Wilderness shelter", revealedIndex: 2 },
      { word: "RUSTIC", hint: "Simple, natural style", revealedIndex: 3 },
      { word: "COTTAGE", hint: "Small dwelling", revealedIndex: 0 },
      { word: "SECLUDED", hint: "Isolated location", revealedIndex: 4 },
    ],
    funFact: "Early cabins relied on notched log ends for stability rather than iron nails. 🏡",
  },

  // =============================================
  // INDEX 211 - Shows June 29, 2026 at 7 PM
  // =============================================
  {
    category: "Camera",
    puzzleNumber: 291,
    words: [
      { word: "LENS", hint: "Focus element", revealedIndex: 0 },
      { word: "FOCUS", hint: "Sharpness adjustment", revealedIndex: 2 },
      { word: "TRIPOD", hint: "Stabilizing stand", revealedIndex: 3 },
      { word: "SHUTTER", hint: "Exposure control", revealedIndex: 0 },
      { word: "EXPOSURE", hint: "Light measurement", revealedIndex: 4 },
    ],
    funFact: "The first photo took 8 hours to expose in 1826, while the first digital camera in 1975 was a toaster-sized device that Kodak kept secret. 📷",
  },

  // =============================================
  // INDEX 212 - Shows June 30, 2026 at 7 PM
  // =============================================
  {
    category: "Meteor",
    puzzleNumber: 292,
    words: [
      { word: "STAR", hint: "Shooting _____ ", revealedIndex: 0 },
      { word: "COMET", hint: "Similar space object", revealedIndex: 2 },
      { word: "SHOWER", hint: "Multiple meteors", revealedIndex: 3 },
      { word: "RADIANT", hint: "Apparent origin point; very bright", revealedIndex: 0 },
      { word: "FIREBALL", hint: "Extremely bright orb; flaming meteor", revealedIndex: 4 },
    ],
    funFact: "Meteors, often called shooting stars, are space debris burning up in Earth's atmosphere. ☄️",
  },
  // =============================================
  // INDEX 213 - Shows July 1, 2026 at 7 PM
  // =============================================
  {
    category: "Ice Cream Treats",
    puzzleNumber: 293,
    words: [
      { word: "CONE", hint: "Waffle or sugar holder", revealedIndex: 0 },
      { word: "SCOOP", hint: "Round serving portion", revealedIndex: 2 },
      { word: "SUNDAE", hint: "Ice cream with toppings", revealedIndex: 3 },
      { word: "POPSICLE", hint: "Frozen treat on a stick", revealedIndex: 0 },
      { word: "SANDWICH", hint: "Ice cream between cookies", revealedIndex: 4 },
    ],
    funFact: "Romans enjoyed snow flavored with fruit and honey. 🍦",
  },

  // =============================================
  // INDEX 214 - Shows July 2, 2026 at 7 PM
  // =============================================
  {
    category: "UFO",
    puzzleNumber: 294,
    words: [
      { word: "AREA", hint: "Nevada's mysterious Zone 51", revealedIndex: 0 },
      { word: "DRONE", hint: "Unmanned aerial vehicle", revealedIndex: 2 },
      { word: "CIRCLE", hint: "Crop formation shape", revealedIndex: 3 },
      { word: "LANDING", hint: "Touching down", revealedIndex: 0 },
      { word: "SIGHTING", hint: "Reported observation", revealedIndex: 4 },
    ],
    funFact: "World UFO Day is celebrated to encourage governments to declassify information on sightings. It commemorates the 1947 Roswell crash incident and the start of the modern UFO era. 👽",
  },

  // =============================================
  // INDEX 215 - Shows July 3, 2026 at 7 PM
  // =============================================
  {
    category: "Compliment Your Mirror Today",
    puzzleNumber: 295,
    words: [
      { word: "KIND", hint: "Gentle and caring", revealedIndex: 0 },
      { word: "BOOST", hint: "Lift your confidence", revealedIndex: 2 },
      { word: "ENOUGH", hint: "You are more than ___", revealedIndex: 3 },
      { word: "CAPABLE", hint: "Able and competent", revealedIndex: 0 },
      { word: "STRENGTH", hint: "Inner power", revealedIndex: 4 },
    ],
    funFact: "National Compliment Your Mirror Day focuses on positive self-affirmation, self-love, and boosting self-esteem by addressing your reflection with kindness, highlighting inner strength, and acknowledging personal achievements. 🪞",
  },

  // =============================================
  // INDEX 216 - Shows July 4, 2026 at 7 PM
  // =============================================
  {
    category: "Barbecue Spareribs",
    puzzleNumber: 296,
    words: [
      { word: "RACK", hint: "Full slab of ribs", revealedIndex: 0 },
      { word: "TANGY", hint: "Sharp, zesty flavor", revealedIndex: 2 },
      { word: "GLAZED", hint: "Coated in sticky sauce", revealedIndex: 3 },
      { word: "SMOKING", hint: "Low and slow cooking method", revealedIndex: 0 },
      { word: "MARINADE", hint: "Flavor-soaking liquid", revealedIndex: 4 },
    ],
    funFact: "The term 'spareribs' likely comes from the German Rippenspeer, which means 'spear ribs,' as they were traditionally roasted on a spit. 🍖",
  },

  // =============================================
  // INDEX 217 - Shows July 5, 2026 at 7 PM
  // =============================================
  {
    category: "Apple Turnover",
    puzzleNumber: 297,
    words: [
      { word: "PUFF", hint: "Flaky pastry type", revealedIndex: 0 },
      { word: "BAKED", hint: "Oven cooked", revealedIndex: 2 },
      { word: "FOLDED", hint: "Pastry technique", revealedIndex: 3 },
      { word: "BUTTERY", hint: "Rich, smooth flavor", revealedIndex: 0 },
      { word: "PORTABLE", hint: "Easy to carry and eat", revealedIndex: 4 },
    ],
    funFact: "National Apple Turnover Day is designed as a sweet follow-up to Independence Day celebrations. 🥐",
  },

  // =============================================
  // INDEX 218 - Shows July 6, 2026 at 7 PM
  // =============================================
  {
    category: "Chocolate Kisses",
    puzzleNumber: 298,
    words: [
      { word: "FOIL", hint: "Shiny wrapper", revealedIndex: 0 },
      { word: "COCOA", hint: "Chocolate base ingredient", revealedIndex: 2 },
      { word: "NUGGET", hint: "Small bite-sized piece", revealedIndex: 3 },
      { word: "TEARDROP", hint: "Classic shape", revealedIndex: 0 },
      { word: "HERSHEY", hint: "Famous chocolate brand", revealedIndex: 4 },
    ],
    funFact: "Hershey's Kisses were introduced in 1907, and named simply because 'kiss' was a common term for small, bite-sized candies at the time. 🍫",
  },

  // =============================================
  // INDEX 219 - Shows July 7, 2026 at 7 PM
  // =============================================
  {
    category: "Tell the Truth",
    puzzleNumber: 299,
    words: [
      { word: "WITH", hint: "Level ___ me", revealedIndex: 0 },
      { word: "FRANK", hint: "Open and honest", revealedIndex: 2 },
      { word: "CANDOR", hint: "Honest, direct speech", revealedIndex: 3 },
      { word: "STRAIGHT", hint: "Give it to me ____", revealedIndex: 0 },
      { word: "ACCURATE", hint: "Correct and truthful", revealedIndex: 4 },
    ],
    funFact: "Telling the truth does more than just build trust. It has measurable physical health benefits, changes the way the brain works, and makes daily life much easier. ✅",
  },

  // =============================================
  // INDEX 220 - Shows July 8, 2026 at 7 PM
  // =============================================
  {
    category: "Almonds",
    puzzleNumber: 300,
    words: [
      { word: "BARK", hint: "Chocolate almond treat", revealedIndex: 0 },
      { word: "WHOLE", hint: "Unsliced nut", revealedIndex: 2 },
      { word: "SALTED", hint: "Classic seasoning", revealedIndex: 3 },
      { word: "SLIVERED", hint: "Thinly sliced pieces", revealedIndex: 0 },
      { word: "BLANCHED", hint: "Skin-removed almonds", revealedIndex: 4 },
    ],
    funFact: "Almonds are ancient, highly nutritious seeds closely related to peaches and plums. 🌰",
  },

  // =============================================
  // INDEX 221 - Shows July 9, 2026 at 7 PM
  // =============================================
  {
    category: "Sugar Cookie",
    puzzleNumber: 301,
    words: [
      { word: "PIN", hint: "Rolling ___", revealedIndex: 0 },
      { word: "ROLL", hint: "Flatten the dough", revealedIndex: 2 },
      { word: "DOUGH", hint: "Unbaked mixture", revealedIndex: 3 },
      { word: "CUTTER", hint: "Shape-making tool", revealedIndex: 0 },
      { word: "CRUMBLY", hint: "Delicate texture", revealedIndex: 4 },
    ],
    funFact: "The sugar cookie is the official state cookie of both Pennsylvania and New Mexico. 🍪",
  },

  // =============================================
  // INDEX 222 - Shows July 10, 2026 at 7 PM
  // =============================================
  {
    category: "French Fries",
    puzzleNumber: 302,
    words: [
      { word: "CHIPS", hint: "British name for fries", revealedIndex: 0 },
      { word: "WEDGE", hint: "Thick-cut potato style", revealedIndex: 2 },
      { word: "WAFFLE", hint: "Grid-patterned fry cut", revealedIndex: 3 },
      { word: "CRUNCHY", hint: "Crispy texture", revealedIndex: 0 },
      { word: "SEASONED", hint: "Flavored with spices", revealedIndex: 4 },
    ],
    funFact: "French fries originated in Belgium, where locals in the Meuse Valley reportedly fried potatoes as early as 1680 when their river froze and they couldn't catch fish. 🍟",
  },

  // =============================================
  // INDEX 223 - Shows July 11, 2026 at 7 PM
  // =============================================
  {
    category: "Blueberry Muffin",
    puzzleNumber: 303,
    words: [
      { word: "WARM", hint: "Fresh from the oven", revealedIndex: 0 },
      { word: "BAKED", hint: "Oven cooked", revealedIndex: 2 },
      { word: "RECIPE", hint: "Baking instructions", revealedIndex: 3 },
      { word: "TEATIME", hint: "Afternoon snack time", revealedIndex: 0 },
      { word: "HOMEMADE", hint: "Made from scratch", revealedIndex: 4 },
    ],
    funFact: "Bakeries often rely on dried or specialized dehydrated blueberries to prevent bleeding and sogginess. 🫐",
  },

  // =============================================
  // INDEX 224 - Shows July 12, 2026 at 7 PM
  // =============================================
  {
    category: "Malala",
    puzzleNumber: 304,
    words: [
      { word: "GIRL", hint: "Champion for g _ _ _ s' rights", revealedIndex: 0 },
      { word: "NOBEL", hint: "___ Peace Prize winner", revealedIndex: 2 },
      { word: "RIGHTS", hint: "Human equality", revealedIndex: 3 },
      { word: "ADVOCATE", hint: "Passionate supporter", revealedIndex: 0 },
      { word: "EQUALITY", hint: "Fair treatment for all", revealedIndex: 4 },
    ],
    funFact: "Malala Yousafzai is a global icon for girls' education and human rights. In 2014, she won the Nobel Peace Prize at just 17 years old. 🏅",
  },

  // =============================================
  // INDEX 225 - Shows July 13, 2026 at 7 PM
  // =============================================
  {
    category: "Heat Wave",
    puzzleNumber: 305,
    words: [
      { word: "BOIL", hint: "Reach maximum heat", revealedIndex: 0 },
      { word: "SWEAT", hint: "Body's cooling system", revealedIndex: 2 },
      { word: "SCORCH", hint: "Burn from intense heat", revealedIndex: 3 },
      { word: "SWELTER", hint: "Suffer in the heat", revealedIndex: 0 },
      { word: "BLISTERS", hint: "Skin reaction to heat", revealedIndex: 4 },
    ],
    funFact: "The warmer it is outside, the faster crickets chirp. You can estimate the temperature in degrees Fahrenheit by counting the number of chirps in 15 seconds and adding 37. 🌡️",
  },

  // =============================================
  // INDEX 226 - Shows July 14, 2026 at 7 PM
  // =============================================
  {
    category: "Popsicles",
    puzzleNumber: 306,
    words: [
      { word: "COLD", hint: "Icy temperature", revealedIndex: 0 },
      { word: "STICKY", hint: "Melting residue", revealedIndex: 2 },
      { word: "FROZEN", hint: "Solid from cold", revealedIndex: 3 },
      { word: "MELTING", hint: "Dripping on a hot day", revealedIndex: 0 },
      { word: "NONDAIRY", hint: "No milk ingredients", revealedIndex: 4 },
    ],
    funFact: "Over two billion are sold globally every year, with cherry reigning as the most popular flavor. 🍭",
  },

  // =============================================
  // INDEX 227 - Shows July 15, 2026 at 7 PM
  // =============================================
  {
    category: "Hushpuppies",
    puzzleNumber: 307,
    words: [
      { word: "SIDE", hint: "Accompaniment dish", revealedIndex: 0 },
      { word: "FRIED", hint: "Deep-cooked in oil", revealedIndex: 2 },
      { word: "CRISPY", hint: "Crunchy exterior", revealedIndex: 3 },
      { word: "FRITTER", hint: "Fried batter cake", revealedIndex: 0 },
      { word: "CORNMEAL", hint: "Main ingredient", revealedIndex: 4 },
    ],
    funFact: "The town of Calabash, North Carolina, claims the title of 'Seafood Capital of the World,' and is often credited with helping turn leftover fish-batter into the restaurant side-dish we know and love today. 🐾",
  },

  // =============================================
  // INDEX 228 - Shows July 16, 2026 at 7 PM
  // =============================================
  {
    category: "Cherries",
    puzzleNumber: 308,
    words: [
      { word: "BING", hint: "Popular dark variety", revealedIndex: 0 },
      { word: "BLACK", hint: "Dark sweet variety", revealedIndex: 2 },
      { word: "CANNED", hint: "Preserved in syrup", revealedIndex: 3 },
      { word: "ORCHARD", hint: "Where they are grown", revealedIndex: 0 },
      { word: "BURGUNDY", hint: "Deep red wine color", revealedIndex: 4 },
    ],
    funFact: "Cherries are one of the few natural sources for melatonin, which can help regulate sleep cycles. 🍒",
  },

  // =============================================
  // INDEX 229 - Shows July 17, 2026 at 7 PM
  // =============================================
  {
    category: "Emoji",
    puzzleNumber: 309,
    words: [
      { word: "FIRE", hint: "🔥 popular reaction", revealedIndex: 0 },
      { word: "HEART", hint: "❤️ universal symbol", revealedIndex: 2 },
      { word: "SMILEY", hint: "😊 classic expression", revealedIndex: 3 },
      { word: "PANCAKE", hint: "🥞 our favorite!", revealedIndex: 0 },
      { word: "SPARKLES", hint: "✨ magical shimmer", revealedIndex: 4 },
    ],
    funFact: "The Pickle and Meteor emojis are on the upcoming candidate list. 😊",
  },

  // =============================================
  // INDEX 230 - Shows July 18, 2026 at 7 PM
  // =============================================
  {
    category: "Nelson Mandela",
    puzzleNumber: 310,
    words: [
      { word: "FREE", hint: "Liberation from apartheid", revealedIndex: 0 },
      { word: "UNITY", hint: "Bringing people together", revealedIndex: 2 },
      { word: "LEGACY", hint: "Lasting impact", revealedIndex: 3 },
      { word: "JUSTICE", hint: "Fairness and equality", revealedIndex: 0 },
      { word: "EQUALITY", hint: "Equal rights for all", revealedIndex: 4 },
    ],
    funFact: "Nelson Mandela received more than 695 awards, including the 1993 Nobel Peace Prize, and was awarded 115 honorary degrees. More than 25 schools and universities have been named after him. 🕊️",
  },

  // =============================================
  // INDEX 231 - Shows July 19, 2026 at 7 PM
  // =============================================
  {
    category: "Ice Cream",
    puzzleNumber: 311,
    words: [
      { word: "MELT", hint: "What happens in the sun", revealedIndex: 0 },
      { word: "SCOOP", hint: "Round serving portion", revealedIndex: 2 },
      { word: "FLAVOR", hint: "Taste variety", revealedIndex: 3 },
      { word: "REFRESH", hint: "Cool and revive", revealedIndex: 0 },
      { word: "VANILLA", hint: "Most popular flavor", revealedIndex: 4 },
    ],
    funFact: "New Zealand consumes the most ice cream per capita globally, with an average of 7.5 gallons per person annually. 🍨",
  },

  // =============================================
  // INDEX 232 - Shows July 20, 2026 at 7 PM
  // =============================================
  {
    category: "Moon Day",
    puzzleNumber: 312,
    words: [
      { word: "STEP", hint: "One giant leap", revealedIndex: 0 },
      { word: "LUNAR", hint: "Relating to the moon", revealedIndex: 2 },
      { word: "APOLLO", hint: "Historic space program", revealedIndex: 3 },
      { word: "MISSION", hint: "Space journey goal", revealedIndex: 0 },
      { word: "COLUMBIA", hint: "Apollo 11 command module", revealedIndex: 4 },
    ],
    funFact: "July 20, International Moon Day, commemorates the historic 1969 Apollo 11 mission when Neil Armstrong and Buzz Aldrin became the first humans to land and walk on the lunar surface. 🌙",
  },

  // =============================================
  // INDEX 233 - Shows July 21, 2026 at 7 PM
  // =============================================
  {
    category: "Junk Food",
    puzzleNumber: 313,
    words: [
      { word: "CHIP", hint: "Crispy snack", revealedIndex: 0 },
      { word: "CANDY", hint: "Sweet treat", revealedIndex: 2 },
      { word: "GREASY", hint: "Oily texture", revealedIndex: 3 },
      { word: "INDULGE", hint: "Give in to cravings", revealedIndex: 0 },
      { word: "DECADENT", hint: "Luxuriously rich", revealedIndex: 4 },
    ],
    funFact: "The term 'junk food' became cemented in pop culture when the novelty song 'Junk Food Junkie' topped the music charts in 1976. 🍕",
  },

  // =============================================
  // INDEX 234 - Shows July 22, 2026 at 7 PM
  // =============================================
  {
    category: "Hammock",
    puzzleNumber: 314,
    words: [
      { word: "HANG", hint: "Suspend between two points", revealedIndex: 0 },
      { word: "SWING", hint: "Gentle back and forth motion", revealedIndex: 2 },
      { word: "SNOOZE", hint: "Take a light nap", revealedIndex: 3 },
      { word: "COMFORT", hint: "Cozy relaxation", revealedIndex: 0 },
      { word: "CHILLING", hint: "Laid-back lounging", revealedIndex: 4 },
    ],
    funFact: "Hammocks were not originally created for relaxation. Invented by Indigenous cultures in Central and South America over 1,000 years ago, they were designed to protect sleepers from damp grounds, crawling insects, and dangerous wildlife. 🛌",
  },

  // =============================================
  // INDEX 235 - Shows July 23, 2026 at 7 PM
  // =============================================
  {
    category: "Vanilla Ice Cream",
    puzzleNumber: 315,
    words: [
      { word: "BEAN", hint: "Source of vanilla flavor", revealedIndex: 0 },
      { word: "SCOOP", hint: "Round serving portion", revealedIndex: 2 },
      { word: "FRENCH", hint: "Custard-based style", revealedIndex: 3 },
      { word: "CLASSIC", hint: "Timeless favorite", revealedIndex: 0 },
      { word: "SANDWICH", hint: "Ice cream between cookies", revealedIndex: 4 },
    ],
    funFact: "Vanilla ice cream is the most popular frozen dessert flavor, accounting for roughly a third of all ice cream sales. 🍦",
  },

  // =============================================
  // INDEX 236 - Shows July 24, 2026 at 7 PM
  // =============================================
  {
    category: "Joke",
    puzzleNumber: 316,
    words: [
      { word: "QUIP", hint: "Clever witty remark", revealedIndex: 0 },
      { word: "CRACK", hint: "Tell a joke", revealedIndex: 2 },
      { word: "COMEDY", hint: "Humor genre", revealedIndex: 3 },
      { word: "COMICAL", hint: "Amusingly funny", revealedIndex: 0 },
      { word: "CORNBALL", hint: "Cheesy, corny humor", revealedIndex: 4 },
    ],
    funFact: "The earliest recorded joke dates back to 1900 BC and is a Sumerian proverb. Hearty laughing exercises your abdominal muscles, temporarily boosts heart rate, and can lower cortisol levels. 😂",
  },

  // =============================================
  // INDEX 237 - Shows July 25, 2026 at 7 PM
  // =============================================
  {
    category: "Carousel",
    puzzleNumber: 317,
    words: [
      { word: "FAIR", hint: "Amusement event", revealedIndex: 0 },
      { word: "MUSIC", hint: "Calliope sounds", revealedIndex: 2 },
      { word: "ANIMAL", hint: "Horse or other ride figure", revealedIndex: 3 },
      { word: "CHARIOT", hint: "Carriage-style ride", revealedIndex: 0 },
      { word: "CARNIVAL", hint: "Traveling amusement show", revealedIndex: 4 },
    ],
    funFact: "Carousels were originally developed in the 12th century by knights in the Byzantine Empire who used baskets suspended from poles to practice jousting and agility skills. 🎠",
  },

  // =============================================
  // INDEX 238 - Shows July 26, 2026 at 7 PM
  // =============================================
  {
    category: "Bagels",
    puzzleNumber: 318,
    words: [
      { word: "SOFT", hint: "Fresh-baked texture", revealedIndex: 0 },
      { word: "CHEWY", hint: "Dense satisfying bite", revealedIndex: 2 },
      { word: "GARLIC", hint: "Savory popular variety", revealedIndex: 3 },
      { word: "BOILING", hint: "Key step before baking", revealedIndex: 0 },
      { word: "CINNAMON", hint: "Sweet spiced variety", revealedIndex: 4 },
    ],
    funFact: "Originating in 17th-century Poland, bagels became a staple. The circular shape was originally said to represent continuity, prosperity, and life. 🥯",
  },

  // =============================================
  // INDEX 239 - Shows July 27, 2026 at 7 PM
  // =============================================
  {
    category: "Bagpipes",
    puzzleNumber: 319,
    words: [
      { word: "WIND", hint: "Air-powered instrument", revealedIndex: 0 },
      { word: "PIPER", hint: "Bagpipe player", revealedIndex: 2 },
      { word: "SCOTCH", hint: "Scottish heritage", revealedIndex: 3 },
      { word: "MUSICAL", hint: "Relating to music", revealedIndex: 0 },
      { word: "HIGHLAND", hint: "Scottish region", revealedIndex: 4 },
    ],
    funFact: "The only musical instrument to be considered a weapon during times of war. 🎵",
  },

  // =============================================
  // INDEX 240 - Shows July 28, 2026 at 7 PM
  // =============================================
  {
    category: "Milk Chocolate",
    puzzleNumber: 320,
    words: [
      { word: "MELT", hint: "Dissolves on your tongue", revealedIndex: 0 },
      { word: "COCOA", hint: "Chocolate base ingredient", revealedIndex: 2 },
      { word: "SMOOTH", hint: "Silky texture", revealedIndex: 3 },
      { word: "TEXTURE", hint: "Creamy mouthfeel", revealedIndex: 0 },
      { word: "DECADENT", hint: "Luxuriously rich", revealedIndex: 4 },
    ],
    funFact: "Milk chocolate owes its creamy texture to Swiss ingenuity in 1875, when chocolatier Daniel Peter successfully combined cocoa with condensed milk provided by his friend Henri Nestlé. 🍫",
  },

  // =============================================
  // INDEX 241 - Shows July 29, 2026 at 7 PM
  // =============================================
  {
    category: "Tigers",
    puzzleNumber: 321,
    words: [
      { word: "CLAW", hint: "Sharp retractable nail", revealedIndex: 0 },
      { word: "TEETH", hint: "Powerful fangs", revealedIndex: 2 },
      { word: "BENGAL", hint: "Most common tiger subspecies", revealedIndex: 3 },
      { word: "STRIPED", hint: "Unique coat pattern", revealedIndex: 0 },
      { word: "SOLITARY", hint: "Prefers to live alone", revealedIndex: 4 },
    ],
    funFact: "Tigers are the largest of all wild cats and are famous for their unmatched size, unique stripe patterns, and love for water. 🐯",
  },

  // =============================================
  // INDEX 242 - Shows July 30, 2026 at 7 PM
  // =============================================
  {
    category: "Paperback Books",
    puzzleNumber: 322,
    words: [
      { word: "SOFT", hint: "Flexible cover material", revealedIndex: 0 },
      { word: "BEACH", hint: "Perfect summer reading location", revealedIndex: 2 },
      { word: "CLASSIC", hint: "Timeless literary work", revealedIndex: 3 },
      { word: "PENGUIN", hint: "Large and famous paperback publisher", revealedIndex: 0 },
      { word: "PORTABLE", hint: "Easy to carry anywhere", revealedIndex: 4 },
    ],
    funFact: "During World War II, the U.S. military distributed 122 million compact paperback books to troops. These 'Armed Services Editions' were designed to fit into a soldier's shirt pocket and created thousands of new readers who otherwise may never have bought books. 📚",
  },

  // =============================================
  // INDEX 243 - Shows July 31, 2026 at 7 PM
  // =============================================
  {
    category: "Avocado",
    puzzleNumber: 323,
    words: [
      { word: "HASS", hint: "Most popular variety", revealedIndex: 0 },
      { word: "TOAST", hint: "Trendy breakfast topping", revealedIndex: 2 },
      { word: "SLICED", hint: "Cut into pieces", revealedIndex: 3 },
      { word: "CHOPPED", hint: "Diced for salsa or salad", revealedIndex: 0 },
      { word: "CILANTRO", hint: "Common fresh herb pairing; some say tastes soapy", revealedIndex: 4 },
    ],
    funFact: "Up until the early 20th century, avocados were considered a luxury delicacy primarily reserved for the tables of high society. 🥑",
  },

  // =============================================
  // INDEX 244 - Shows August 1, 2026 at 7 PM
  // =============================================
  {
    category: "MTV",
    puzzleNumber: 324,
    words: [
      { word: "WANT", hint: "I ___ my MTV!", revealedIndex: 0 },
      { word: "VIDEO", hint: "___ Killed the Radio Star song", revealedIndex: 2 },
      { word: "CONCERT", hint: "Live music performance", revealedIndex: 3 },
      { word: "POPULAR", hint: "Mainstream, well-liked, and trendy", revealedIndex: 0 },
      { word: "CULTURE", hint: "Pop ___ influence", revealedIndex: 4 },
    ],
    funFact: "On August 1, 1981, MTV made its cable debut, permanently changing pop culture with The Buggles' 'Video Killed the Radio Star'. 📺",
  },

  // =============================================
  // INDEX 245 - Shows August 2, 2026 at 7 PM
  // =============================================
  {
    category: "Coloring Book",
    puzzleNumber: 325,
    words: [
      { word: "PAGE", hint: "Single sheet to color", revealedIndex: 0 },
      { word: "RELAX", hint: "Calming activity helps you  ______", revealedIndex: 2 },
      { word: "CRAYON", hint: "Waxy coloring tool", revealedIndex: 3 },
      { word: "PIGMENT", hint: "Color-giving substance", revealedIndex: 0 },
      { word: "BLENDING", hint: "Mixing colors together", revealedIndex: 4 },
    ],
    funFact: "Long before they became a staple of childhood, coloring books were actually marketed to wealthy adults. 🎨",
  },
  // =============================================
  // INDEX 246 - Shows August 3, 2026 at 7 PM
  // =============================================
  {
    category: "Watermelon",
    puzzleNumber: 326,
    words: [
      { word: "RIND", hint: "Green striped outer layer", revealedIndex: 0 },
      { word: "CHILL", hint: "Serve it cold", revealedIndex: 2 },
      { word: "PICNIC", hint: "Outdoor summer meal", revealedIndex: 3 },
      { word: "REFRESH", hint: "Cool and reviving", revealedIndex: 0 },
      { word: "OUTDOORS", hint: "Perfect summer setting", revealedIndex: 4 },
    ],
    funFact: "Watermelon grows from a seed and is sweet, so it's considered a fruit. But because it belongs to the gourd family, it is also classified as a vegetable. 🍉",
  },

  // =============================================
  // INDEX 247 - Shows August 4, 2026 at 7 PM
  // =============================================
  {
    category: "Chocolate Chip Cookies",
    puzzleNumber: 327,
    words: [
      { word: "BAKE", hint: "Cook in the oven", revealedIndex: 0 },
      { word: "GOOEY", hint: "Soft and melty center", revealedIndex: 2 },
      { word: "RECIPE", hint: "Baking instructions", revealedIndex: 3 },
      { word: "CRUMBLY", hint: "Messy delicate texture", revealedIndex: 0 },
      { word: "BAKEWARE", hint: "Pans and sheets", revealedIndex: 2 },
    ],
    funFact: "The chocolate chip cookies consumed by the Cookie Monster on Sesame Street are actually painted rice cakes! Real cookies leave a residue that is dangerous for Muppets. 🍪",
  },

  // =============================================
  // INDEX 248 - Shows August 5, 2026 at 7 PM
  // =============================================
  {
    category: "Traffic Light",
    puzzleNumber: 328,
    words: [
      { word: "FLOW", hint: "Smooth movement of vehicles", revealedIndex: 0 },
      { word: "SAFER", hint: "More protected", revealedIndex: 2 },
      { word: "SIGNAL", hint: "Visual indicator", revealedIndex: 3 },
      { word: "CONTROL", hint: "Manage the intersection", revealedIndex: 0 },
      { word: "FLASHING", hint: "Blinking warning light", revealedIndex: 4 },
    ],
    funFact: "Red is universally used to signal stop because it has the longest wavelength of any color in the visible spectrum. This allows drivers to spot the warning from further away. 🚦",
  },

  // =============================================
  // INDEX 249 - Shows August 6, 2026 at 7 PM
  // =============================================
  {
    category: "Farmworker Appreciation",
    puzzleNumber: 329,
    words: [
      { word: "HERO", hint: "Champion", revealedIndex: 0 },
      { word: "EXERT", hint: "Apply great effort", revealedIndex: 2 },
      { word: "UNSUNG", hint: "Not given enough credit", revealedIndex: 3 },
      { word: "HARVEST", hint: "Gathering of crops", revealedIndex: 0 },
      { word: "ECONOMIC", hint: "Relating to the economy", revealedIndex: 4 },
    ],
    funFact: "The dedication of farmworkers helps the U.S. farming industry contribute over $200 billion annually to the national economy. 👨‍🌾",
  },

  // =============================================
  // INDEX 250 - Shows August 7, 2026 at 7 PM
  // =============================================
  {
    category: "Lighthouses",
    puzzleNumber: 330,
    words: [
      { word: "LENS", hint: "Light-focusing element", revealedIndex: 0 },
      { word: "GUIDE", hint: "Lead or direct safely", revealedIndex: 2 },
      { word: "BEACON", hint: "Guiding light signal", revealedIndex: 3 },
      { word: "LANTERN", hint: "Top light chamber", revealedIndex: 0 },
      { word: "NAVIGATE", hint: "Find your way at sea", revealedIndex: 4 },
    ],
    funFact: "The first known lighthouse was the Pharos of Alexandria in Egypt, built around 280 B.C. It stood over 330 feet tall and was considered one of the Seven Wonders of the Ancient World. 💡",
  },

  // =============================================
  // INDEX 251 - Shows August 8, 2026 at 7 PM
  // =============================================
  {
    category: "Happiness",
    puzzleNumber: 331,
    words: [
      { word: "GLEE", hint: "Joyful delight", revealedIndex: 0 },
      { word: "BLISS", hint: "Perfect happiness", revealedIndex: 2 },
      { word: "THRILL", hint: "Exciting pleasure", revealedIndex: 3 },
      { word: "DELIGHT", hint: "Great pleasure", revealedIndex: 0 },
      { word: "JUBILANT", hint: "Feeling great joy", revealedIndex: 4 },
    ],
    funFact: "Foods like milk, chicken, and nuts are rich in tryptophan, which helps the brain produce serotonin, the primary chemical linked to calm and happiness. 😊",
  },

  // =============================================
  // INDEX 252 - Shows August 9, 2026 at 7 PM
  // =============================================
  {
    category: "Rice Pudding",
    puzzleNumber: 332,
    words: [
      { word: "MILK", hint: "Creamy base liquid", revealedIndex: 0 },
      { word: "SUGAR", hint: "Sweetening ingredient", revealedIndex: 2 },
      { word: "SPICES", hint: "Cinnamon or nutmeg additions", revealedIndex: 3 },
      { word: "ROYALTY", hint: "Kings and queens", revealedIndex: 0 },
      { word: "CARDAMOM", hint: "Aromatic spice often used", revealedIndex: 4 },
    ],
    funFact: "In the 14th century, rice was an extremely expensive, luxurious import from Asia. Early European rice puddings were exclusively enjoyed by kings, queens, and the elite. 🍚",
  },

  // =============================================
  // INDEX 253 - Shows August 10, 2026 at 7 PM
  // =============================================
  {
    category: "S'mores",
    puzzleNumber: 333,
    words: [
      { word: "SOME", hint: "Short for '____ more'", revealedIndex: 0 },
      { word: "ROAST", hint: "Cook over open flame", revealedIndex: 2 },
      { word: "GRAHAM", hint: "___ cracker base", revealedIndex: 3 },
      { word: "MELTING", hint: "Chocolate becoming gooey", revealedIndex: 0 },
      { word: "CAMPFIRE", hint: "Outdoor cooking fire", revealedIndex: 4 },
    ],
    funFact: "The first official s'mores recipe was published in a 1927 Girl Scout guidebook and originally called 'Some More'. 🔥",
  },

  // =============================================
  // INDEX 254 - Shows August 11, 2026 at 7 PM
  // =============================================
  {
    category: "Hip Hop",
    puzzleNumber: 334,
    words: [
      { word: "BEAT", hint: "Musical rhythm foundation", revealedIndex: 0 },
      { word: "DANCE", hint: "Movement to the music", revealedIndex: 2 },
      { word: "GROOVE", hint: "Rhythmic feel", revealedIndex: 3 },
      { word: "DEEJAY", hint: "One who spins records", revealedIndex: 0 },
      { word: "BREAKING", hint: "Breakdancing style", revealedIndex: 4 },
    ],
    funFact: "Hip Hop as a genre was born at a block party in the Bronx, New York in 1973, hosted by DJ Kool Herc. By using two turntables, he looped and extended the percussive drum breaks of funk and soul records. 🎤",
  },

  // =============================================
  // INDEX 255 - Shows August 12, 2026 at 7 PM
  // =============================================
  {
    category: "Middle Child",
    puzzleNumber: 335,
    words: [
      { word: "TEAM", hint: "Group player", revealedIndex: 0 },
      { word: "PEACE", hint: "Keeping harmony", revealedIndex: 2 },
      { word: "UNIQUE", hint: "One of a kind", revealedIndex: 3 },
      { word: "SQUEEZE", hint: "Tight middle spot", revealedIndex: 0 },
      { word: "SANDWICH", hint: "Between; in the middle", revealedIndex: 4 },
    ],
    funFact: "Raised negotiating between older and younger siblings, middles are renowned for being fantastic team players and diplomats. 👨‍👧‍👦",
  },

  // =============================================
  // INDEX 256 - Shows August 13, 2026 at 7 PM
  // =============================================
  {
    category: "Calligraphy",
    puzzleNumber: 336,
    words: [
      { word: "NIBS", hint: "Pen tips for ink writing", revealedIndex: 0 },
      { word: "BRUSH", hint: "Painting tool for lettering", revealedIndex: 2 },
      { word: "STYLED", hint: "Decoratively formed", revealedIndex: 3 },
      { word: "FOUNTAIN", hint: "___ pen writing tool", revealedIndex: 0 },
      { word: "FLOURISH", hint: "Decorative pen stroke", revealedIndex: 4 },
    ],
    funFact: "In China and Japan, calligraphy is historically considered an art form on par with painting, poetry, and archery. ✍️",
  },
  // =============================================
  // INDEX 257 - Shows August 14, 2026 at 7 PM
  // =============================================
  {
    category: "Chameleon",
    puzzleNumber: 337,
    words: [
      { word: "COLD", hint: "Temperature they sense", revealedIndex: 0 },
      { word: "COLOR", hint: "What they change", revealedIndex: 2 },
      { word: "LIZARD", hint: "Reptile family", revealedIndex: 3 },
      { word: "REPTILE", hint: "Cold-blooded animal class", revealedIndex: 0 },
      { word: "BLENDING", hint: "Camouflage technique", revealedIndex: 4 },
    ],
    funFact: "Chameleons change color by moving tiny crystals in their skin, not just by using basic pigments. 🦎",
  },

  // =============================================
  // INDEX 258 - Shows August 15, 2026 at 7 PM
  // =============================================
  {
    category: "Relaxation",
    puzzleNumber: 338,
    words: [
      { word: "SLOW", hint: "Take it easy", revealedIndex: 0 },
      { word: "CHILL", hint: "Relax and unwind", revealedIndex: 2 },
      { word: "UNWIND", hint: "Let go of tension", revealedIndex: 3 },
      { word: "ROUTINE", hint: "A daily practice or usual schedule", revealedIndex: 0 },
      { word: "MEDITATE", hint: "Mindful stillness practice", revealedIndex: 4 },
    ],
    funFact: "45% of people do not know how to actively relax, which is why experts suggest scheduling downtime like any other important meeting. 😌",
  },

  // =============================================
  // INDEX 259 - Shows August 16, 2026 at 7 PM
  // =============================================
  {
    category: "Roller Coaster",
    puzzleNumber: 339,
    words: [
      { word: "WILD", hint: "Thrilling and unpredictable", revealedIndex: 0 },
      { word: "BUMPY", hint: "Rough and jolting ride", revealedIndex: 2 },
      { word: "SCREAM", hint: "Reaction to the drop", revealedIndex: 3 },
      { word: "DESCENT", hint: "The thrilling downhill plunge", revealedIndex: 0 },
      { word: "WHIPLASH", hint: "Neck-snapping speed effect", revealedIndex: 4 },
    ],
    funFact: "The world's fastest roller coaster is Formula Rossa in Abu Dhabi at 149 mph, the tallest was Kingda Ka in New Jersey at 456 feet, and the longest is Steel Dragon 2000 in Japan at 8,133 feet. 🎢",
  },

  // =============================================
  // INDEX 260 - Shows August 17, 2026 at 7 PM
  // =============================================
  {
    category: "Thrift Shop",
    puzzleNumber: 340,
    words: [
      { word: "DEAL", hint: "A bargain find", revealedIndex: 0 },
      { word: "RETRO", hint: "Vintage style", revealedIndex: 2 },
      { word: "RESALE", hint: "Selling secondhand", revealedIndex: 3 },
      { word: "UPCYCLE", hint: "Transform old into new", revealedIndex: 0 },
      { word: "RUMMAGE", hint: "Search through items", revealedIndex: 4 },
    ],
    funFact: "Macklemore's hit 2013 song 'Thrift Shop' skyrocketed to number one on the Billboard charts, reflecting a massive cultural wave toward secondhand fashion. 👗",
  },

  // =============================================
  // INDEX 261 - Shows August 18, 2026 at 7 PM
  // =============================================
  {
    category: "Fajitas",
    puzzleNumber: 341,
    words: [
      { word: "BEEF", hint: "Classic protein filling", revealedIndex: 0 },
      { word: "ONION", hint: "Caramelized veggie topping", revealedIndex: 2 },
      { word: "PEPPER", hint: "Colorful sautéed veggie", revealedIndex: 3 },
      { word: "SKILLET", hint: "Cast iron cooking pan", revealedIndex: 0 },
      { word: "SIZZLING", hint: "Hot and crackling sound", revealedIndex: 4 },
    ],
    funFact: "Fajitas started as a humble cowboy meal in Texas during the 1930s, where ranch hands were paid with cheap skirt steak. Today, this iconic Tex-Mex dish is famous worldwide for its interactive build-your-own style and dramatic, sizzling iron skillets. 🌮",
  },

  // =============================================
  // INDEX 262 - Shows August 19, 2026 at 7 PM
  // =============================================
  {
    category: "Aviation",
    puzzleNumber: 342,
    words: [
      { word: "HAWK", hint: "Kitty ____", revealedIndex: 0 },
      { word: "PLANE", hint: "Flying machine", revealedIndex: 2 },
      { word: "GLIDER", hint: "Engineless aircraft", revealedIndex: 3 },
      { word: "WRIGHT", hint: "Famous flying brothers", revealedIndex: 0 },
      { word: "BROTHERS", hint: "Orville and Wilbur", revealedIndex: 4 },
    ],
    funFact: "Wilbur and Orville Wright achieved the first controlled, powered human flight on December 17, 1903. Beyond inventing the airplane, they ran a print shop and bicycle business, and never finished high school. ✈️",
  },

  // =============================================
  // INDEX 263 - Shows August 20, 2026 at 7 PM
  // =============================================
  {
    category: "Bacon",
    puzzleNumber: 343,
    words: [
      { word: "PORK", hint: "Pig-derived meat", revealedIndex: 0 },
      { word: "SALTY", hint: "Savory cured flavor", revealedIndex: 2 },
      { word: "SMOKED", hint: "Slow-cooked with wood", revealedIndex: 3 },
      { word: "STREAKY", hint: "Fatty strip variety", revealedIndex: 0 },
      { word: "PANCAKES", hint: "Classic breakfast pairing", revealedIndex: 4 },
    ],
    funFact: "Ancient Chinese civilizations began salting and curing pork bellies around 1500 BCE. 🥓",
  },

  // =============================================
  // INDEX 264 - Shows August 21, 2026 at 7 PM
  // =============================================
  {
    category: "Hawaiian Shirt",
    puzzleNumber: 344,
    words: [
      { word: "LUAU", hint: "Island party", revealedIndex: 0 },
      { word: "ALOHA", hint: "Hawaiian greeting on the shirt tag", revealedIndex: 2 },
      { word: "FLORAL", hint: "Flower-printed pattern", revealedIndex: 2 },
      { word: "BRIGHT", hint: "Bold vivid colors", revealedIndex: 3 },
      { word: "TROPICAL", hint: "Island-inspired style", revealedIndex: 0 },
      
    ],
    funFact: "The Hawaiian shirt, locally known as the aloha shirt, was invented in Honolulu in the early 1930s. The very first aloha shirts were sewn from bright, scrap Japanese kimono fabrics by local tailors in Hawaii. 🌺",
  },

  // =============================================
  // INDEX 265 - Shows August 22, 2026 at 7 PM
  // =============================================
  {
    category: "Tooth Fairy",
    puzzleNumber: 345,
    words: [
      { word: "COIN", hint: "Reward left under pillow", revealedIndex: 0 },
      { word: "MAGIC", hint: "Enchanting fairy power", revealedIndex: 2 },
      { word: "PILLOW", hint: "Where the tooth is hidden", revealedIndex: 3 },
      { word: "QUARTER", hint: "Common coin reward", revealedIndex: 0 },
      { word: "SLEEPING", hint: "Child must be doing this", revealedIndex: 4 },
    ],
    funFact: "In Spain, France, and Latin America, a friendly mouse named Ratóncito Pérez collects the teeth. Norse and Viking warriors paid children a 'tooth fee' for teeth, stringing them on necklaces for good luck in battle. 🧚",
  },

  // =============================================
  // INDEX 266 - Shows August 23, 2026 at 7 PM
  // =============================================
  {
    category: "Cuban Sandwich",
    puzzleNumber: 346,
    words: [
      { word: "PORK", hint: "Primary protein filling", revealedIndex: 0 },
      { word: "BREAD", hint: "Cuban roll base", revealedIndex: 2 },
      { word: "CHEESE", hint: "Melted Swiss layer", revealedIndex: 3 },
      { word: "PICKLES", hint: "Tangy essential ingredient", revealedIndex: 0 },
      { word: "PRESSED", hint: "Flattened and grilled", revealedIndex: 4 },
    ],
    funFact: "The iconic Cuban sandwich originated in the cigar-manufacturing neighborhoods of Ybor City of Tampa, Florida. 🥪",
  },

  // =============================================
  // INDEX 267 - Shows August 24, 2026 at 7 PM
  // =============================================
  {
    category: "Amelia Earhart",
    puzzleNumber: 347,
    words: [
      { word: "SOLO", hint: "Flying alone", revealedIndex: 0 },
      { word: "COAST", hint: "_____-to-coast journey", revealedIndex: 2 },
      { word: "DEPART", hint: "Leave from Los Angeles, CA", revealedIndex: 3 },
      { word: "ARRIVAL", hint: "Landing at Newark, NJ", revealedIndex: 0 },
      { word: "LOCKHEED", hint: "Aircraft manufacturer she flew", revealedIndex: 4 },
    ],
    funFact: "Amelia Earhart's historic non-stop solo flight across the United States on August 24–25, 1932, spanned 2,447 miles from Los Angeles to Newark in 19 hours and 5 minutes, making her the first woman to fly coast-to-coast non-stop. ✈️",
  },

  // =============================================
  // INDEX 268 - Shows August 25, 2026 at 7 PM
  // =============================================
  {
    category: "United States National Parks",
    puzzleNumber: 348,
    words: [
      { word: "MESA", hint: "Flat-topped rock formation", revealedIndex: 0 },
      { word: "GORGE", hint: "Deep narrow canyon", revealedIndex: 2 },
      { word: "GEYSER", hint: "Yellowstone's hot spring", revealedIndex: 3 },
      { word: "GLACIER", hint: "Slow-moving ice mass", revealedIndex: 0 },
      { word: "MONUMENT", hint: "Protected landmark", revealedIndex: 4 },
    ],
    funFact: "Yellowstone National Park was established in 1872 as the very first national park in the world, predating the creation of the official U.S. National Park Service by 44 years. Today, the entire U.S. national park system covers over 84 million acres of land. 🏞️",
  },

  // =============================================
  // INDEX 269 - Shows August 26, 2026 at 7 PM
  // =============================================
  {
    category: "Equality",
    puzzleNumber: 349,
    words: [
      { word: "VOTE", hint: "The right to cast a ballot", revealedIndex: 0 },
      { word: "WOMEN", hint: "Who gained voting rights", revealedIndex: 2 },
      { word: "RIGHTS", hint: "Freedoms and liberties", revealedIndex: 3 },
      { word: "GRANTED", hint: "Officially given", revealedIndex: 0 },
      { word: "SUFFRAGE", hint: "The right to vote", revealedIndex: 4 },
    ],
    funFact: "In 1920, the 19th Amendment was certified into the U.S. Constitution, legally securing women's voting rights. The 19th Amendment is often called the Anthony Amendment because Susan B. Anthony and Elizabeth Cady Stanton originally drafted its text in 1878. ⚖️",
  },

  // =============================================
  // INDEX 270 - Shows August 27, 2026 at 7 PM
  // =============================================
  {
    category: "Bananas",
    puzzleNumber: 350,
    words: [
      { word: "PEEL", hint: "Remove the outer skin", revealedIndex: 0 },
      { word: "BREAD", hint: "Baked banana loaf", revealedIndex: 2 },
      { word: "YELLOW", hint: "Ripe color", revealedIndex: 3 },
      { word: "PUDDING", hint: "Creamy banana dessert", revealedIndex: 0 },
      { word: "PLANTAIN", hint: "Cooking banana variety", revealedIndex: 4 },
    ],
    funFact: "The Banana Club Museum, located on Highway 111 in Mecca, California, just south of Palm Springs, houses the world's largest collection devoted to any one fruit. It contains more than 17,000 banana items, most donated by members. 🍌",
  },

  // =============================================
  // INDEX 271 - Shows August 28, 2026 at 7 PM
  // =============================================
  {
    category: "St. Augustine, Florida",
    puzzleNumber: 351,
    words: [
      { word: "FORT", hint: "Historic Castillo de San Marcos", revealedIndex: 0 },
      { word: "GHOST", hint: "Famous haunted tours", revealedIndex: 2 },
      { word: "BRIDGE", hint: "Lions guard this landmark", revealedIndex: 3 },
      { word: "SPANISH", hint: "Colonial heritage", revealedIndex: 0 },
      { word: "FOUNTAIN", hint: "Of Youth attraction", revealedIndex: 4 },
    ],
    funFact: "St. Augustine's famous historic fort, the Castillo de San Marcos, was never captured in battle because it is built out of coquina, a rare limestone composed of fragmented seashells that acted like a dense sponge, causing cannonballs to bury themselves inside the stone. 🏰",
  },

  // =============================================
  // INDEX 272 - Shows August 29, 2026 at 7 PM
  // =============================================
  {
    category: "Chop Suey",
    puzzleNumber: 352,
    words: [
      { word: "STIR", hint: "____ Fry", revealedIndex: 0 },
      { word: "SAUCE", hint: "Soy _____", revealedIndex: 2 },
      { word: "SAVORY", hint: "Rich, satisfying flavor", revealedIndex: 3 },
      { word: "VARIETY", hint: "Mix of many ingredients", revealedIndex: 0 },
      { word: "LEFTOVER", hint: "What the dish is made from", revealedIndex: 4 },
    ],
    funFact: "Chop Suey comes from the Cantonese phrase tsap seui, which translates roughly to 'miscellaneous leftovers.' In the 1920s, chop suey was so trendy that early Chinese restaurants in the U.S. were often just called 'chop suey houses.' 🍜",
  },

  // =============================================
  // INDEX 273 - Shows August 30, 2026 at 7 PM
  // =============================================
  {
    category: "Whale Sharks",
    puzzleNumber: 353,
    words: [
      { word: "FISH", hint: "Their true animal class", revealedIndex: 0 },
      { word: "GIANT", hint: "Enormous in size", revealedIndex: 2 },
      { word: "GENTLE", hint: "Peaceful despite their size", revealedIndex: 3 },
      { word: "LARGEST", hint: "Biggest fish in the ocean", revealedIndex: 0 },
      { word: "LIFESPAN", hint: "How long they live", revealedIndex: 4 },
    ],
    funFact: "Scientists believe these gentle giants can live for up to 100 to 150 years. Even though they share a name with whales, they are true fish with skeletons made of cartilage instead of bone. 🦈",
  },

  // =============================================
  // INDEX 274 - Shows August 31, 2026 at 7 PM
  // =============================================
  {
    category: "Trail Mix",
    puzzleNumber: 354,
    words: [
      { word: "NUTS", hint: "Almonds, cashews, peanuts", revealedIndex: 0 },
      { word: "SEEDS", hint: "Sunflower or pumpkin additions", revealedIndex: 2 },
      { word: "RAISINS", hint: "Dried grape sweetener", revealedIndex: 3 },
      { word: "ANCIENT", hint: "Very old origins", revealedIndex: 0 },
      { word: "OUTDOORS", hint: "Where it's enjoyed most", revealedIndex: 4 },
    ],
    funFact: "Ancient people ate early forms of trail mix thousands of years ago, often mixing dried fruits, nuts, and fats with dried meats like buffalo. 🥜",
  },

    // =============================================
  // INDEX 275 - Shows September 1, 2026 at 7 PM
  // =============================================
  {
    category: "No Rhyme and No Reason",
    puzzleNumber: 355,
    words: [
      { word: "PINT", hint: "A unit of liquid measure", revealedIndex: 0 },
      { word: "MONTH", hint: "30 or 31 days", revealedIndex: 2 },
      { word: "ORANGE", hint: "A citrus fruit", revealedIndex: 3 },
      { word: "CHIMNEY", hint: "Smoke rises through this", revealedIndex: 0 },
      { word: "MARATHON", hint: "A 26.2 mile race", revealedIndex: 4 },
    ],
    funFact: "The expression 'no rhyme nor reason' traces back to the 15th century, when John Russell first used it in The Boke of Nurture. It was later popularized by Shakespeare in the Comedy of Errors and As You Like It. 🎵",
  },

  // =============================================
  // INDEX 276 - Shows September 2, 2026 at 7 PM
  // =============================================
  {
    category: "Earrings",
    puzzleNumber: 356,
    words: [
      { word: "LOBE", hint: "Lower part of the ear", revealedIndex: 0 },
      { word: "PEARL", hint: "Classic elegant gem", revealedIndex: 2 },
      { word: "PIERCE", hint: "Make a hole for jewelry", revealedIndex: 3 },
      { word: "JEWELRY", hint: "Decorative accessories", revealedIndex: 0 },
      { word: "GEMSTONE", hint: "Precious stone in a setting", revealedIndex: 4 },
    ],
    funFact: "The earliest recorded evidence of earrings shows they were worn by men, such as the 5,000-year-old mummy Ötzi the Iceman discovered in the Italian Alps. Ancient doctors believed that wearing earrings could cure headaches and improve eyesight. 👂",
  },

  // =============================================
  // INDEX 277 - Shows September 3, 2026 at 7 PM
  // =============================================
  {
    category: "Skyscraper",
    puzzleNumber: 357,
    words: [
      { word: "SWAY", hint: "What tall buildings do in wind", revealedIndex: 0 },
      { word: "TOWER", hint: "Tall structure", revealedIndex: 2 },
      { word: "FACADE", hint: "Exterior face of a building", revealedIndex: 3 },
      { word: "SKYLINE", hint: "City's silhouette", revealedIndex: 0 },
      { word: "DOWNTOWN", hint: "City center location", revealedIndex: 4 },
    ],
    funFact: "Super-tall towers are built to flex. Chicago's Willis Tower can sway up to 3 feet in high winds. 🏙️",
  },

  // =============================================
  // INDEX 278 - Shows September 4, 2026 at 7 PM
  // =============================================
  {
    category: "Macadamia Nuts",
    puzzleNumber: 358,
    words: [
      { word: "OILY", hint: "Rich fatty texture", revealedIndex: 0 },
      { word: "SALTY", hint: "Common seasoning", revealedIndex: 2 },
      { word: "CREAMY", hint: "Smooth buttery flavor", revealedIndex: 3 },
      { word: "ROASTED", hint: "Oven or dry-pan cooked", revealedIndex: 0 },
      { word: "TROPICAL", hint: "Warm climate origin", revealedIndex: 4 },
    ],
    funFact: "Native to Australia, macadamia nuts grow naturally in the rainforests of Queensland and New South Wales. A Scottish-Australian chemist named John Macadam had the honor of having the nut named after him in the 1850s. 🥜",
  },

  // =============================================
  // INDEX 279 - Shows September 5, 2026 at 7 PM
  // =============================================
  {
    category: "Bacon",
    puzzleNumber: 359,
    words: [
      { word: "EGGS", hint: "Classic breakfast pairing", revealedIndex: 0 },
      { word: "CRISP", hint: "Perfectly cooked texture", revealedIndex: 2 },
      { word: "CHEESE", hint: "Melted topping", revealedIndex: 3 },
      { word: "SAUSAGE", hint: "Another breakfast meat", revealedIndex: 0 },
      { word: "PANCAKES", hint: "Letter Griddle's favorite!", revealedIndex: 4 },
    ],
    funFact: "The term 'bacon' comes from the Germanic root -bak, referring to the back of the pig. John Harris opened the first commercial bacon processing plant in England in 1770, creating a brining method still used today. 🥓",
  },

  // =============================================
  // INDEX 280 - Shows September 6, 2026 at 7 PM
  // =============================================
  {
    category: "Read a Book",
    puzzleNumber: 360,
    words: [
      { word: "PAGE", hint: "Turn to the next one", revealedIndex: 0 },
      { word: "NOVEL", hint: "Long-form fiction", revealedIndex: 2 },
      { word: "AUTHOR", hint: "The writer", revealedIndex: 3 },
      { word: "FICTION", hint: "Imaginary storytelling", revealedIndex: 0 },
      { word: "CHAPTERS", hint: "Divided sections of a book", revealedIndex: 4 },
    ],
    funFact: "Reading beats out listening to music or drinking tea for calming your nervous system. Reading fiction helps you understand different human perspectives and feelings. 📚",
  },

  // =============================================
  // INDEX 281 - Shows September 7, 2026 at 7 PM
  // =============================================
  {
    category: "Google",
    puzzleNumber: 361,
    words: [
      { word: "DATA", hint: "Information stored online", revealedIndex: 0 },
      { word: "CLOUD", hint: "Online storage system", revealedIndex: 2 },
      { word: "SEARCH", hint: "Look something up", revealedIndex: 3 },
      { word: "BROWSER", hint: "Chrome or Safari", revealedIndex: 0 },
      { word: "INTERNET", hint: "World Wide Web", revealedIndex: 4 },
    ],
    funFact: "'Google' is a playful misspelling of googol — a mathematical term for the number 1 followed by 100 zeros. In 1997, the founders offered to sell their search engine to Yahoo for $1 million, but the deal was rejected. 🔍",
  },

  // =============================================
  // INDEX 282 - Shows September 8, 2026 at 7 PM
  // =============================================
  {
    category: "Star Trek",
    puzzleNumber: 362,
    words: [
      { word: "BEAM", hint: "____ up!", revealedIndex: 0 },
      { word: "SPOCK", hint: "Logical Vulcan officer", revealedIndex: 2 },
      { word: "VULCAN", hint: "Spock's home planet", revealedIndex: 3 },
      { word: "PROSPER", hint: "Live long and ___", revealedIndex: 0 },
      { word: "FRONTIER", hint: "The final ___", revealedIndex: 4 },
    ],
    funFact: "Captain Kirk never says 'Beam me up, Scotty' in any original television episode or film. The closest variations are phrases like 'Beam us up' or 'Scotty, beam us up.' 🚀",
  },

  // =============================================
  // INDEX 283 - Shows September 9, 2026 at 7 PM
  // =============================================
  {
    category: "Sudoku",
    puzzleNumber: 363,
    words: [
      { word: "BOX", hint: "One of nine sections", revealedIndex: 0 },
      { word: "GRID", hint: "9x9 playing field", revealedIndex: 2 },
      { word: "BLOCK", hint: "3x3 mini section", revealedIndex: 3 },
      { word: "COLUMN", hint: "Vertical line of numbers", revealedIndex: 0 },
      { word: "POSSIBLE", hint: "Which numbers can go here?", revealedIndex: 4 },
    ],
    funFact: "Howard Garns, an American architect, invented the puzzle in 1979. The name Sudoku translates to 'the digits must remain single' or 'single number.' 🧩",
  },

  // =============================================
  // INDEX 284 - Shows September 10, 2026 at 7 PM
  // =============================================
  {
    category: "TV Dinner",
    puzzleNumber: 364,
    words: [
      { word: "TRAY", hint: "Divided meal container", revealedIndex: 0 },
      { word: "QUICK", hint: "Fast and convenient", revealedIndex: 2 },
      { word: "FROZEN", hint: "Kept in the freezer", revealedIndex: 3 },
      { word: "SEASON", hint: "Add flavoring", revealedIndex: 0 },
      { word: "ALUMINUM", hint: "Original tray material", revealedIndex: 4 },
    ],
    funFact: "The iconic TV dinner was created by Swanson in 1953, inspired by a massive surplus of 260 tons of leftover Thanksgiving turkey. The original meal cost 98 cents and took 25 minutes to heat in an oven. 📺",
  },

  // =============================================
  // INDEX 285 - Shows September 11, 2026 at 7 PM
  // =============================================
  {
    category: "Make a Hat",
    puzzleNumber: 365,
    words: [
      { word: "WEAR", hint: "Put it on your head", revealedIndex: 0 },
      { word: "DESIGN", hint: "Create the look", revealedIndex: 2 },
      { word: "FEDORA", hint: "Classic wide-brimmed style", revealedIndex: 3 },
      { word: "STYLISH", hint: "Fashionable and chic", revealedIndex: 0 },
      { word: "CREATIVE", hint: "Imaginative and original", revealedIndex: 4 },
    ],
    funFact: "The fedora was originally a woman's hat, named after an 1882 play starring actress Sarah Bernhardt. 🎩",
  },

  // =============================================
  // INDEX 286 - Shows September 12, 2026 at 7 PM
  // =============================================
  {
    category: "Video Games",
    puzzleNumber: 366,
    words: [
      { word: "COIN", hint: "Insert ___ to play", revealedIndex: 0 },
      { word: "SCORE", hint: "Track your points", revealedIndex: 2 },
      { word: "PACMAN", hint: "Classic arcade chomper", revealedIndex: 3 },
      { word: "ACTION", hint: "Fast-paced game genre", revealedIndex: 0 },
      { word: "GRAPHICS", hint: "Visual game design", revealedIndex: 4 },
    ],
    funFact: "The peaceful game Pac-Man was created as an alternative to violent space-shooting games like Space Invaders. 🎮",
  },

  // =============================================
  // INDEX 287 - Shows September 13, 2026 at 7 PM
  // =============================================
  {
    category: "Fortune Cookies",
    puzzleNumber: 367,
    words: [
      { word: "WISE", hint: "Sage advice inside", revealedIndex: 0 },
      { word: "LUCKY", hint: "Numbers on the slip", revealedIndex: 2 },
      { word: "NUMBER", hint: "Lucky ___ on the fortune", revealedIndex: 3 },
      { word: "MESSAGE", hint: "The fortune inside", revealedIndex: 0 },
      { word: "JAPANESE", hint: "Origin of the concept", revealedIndex: 4 },
    ],
    funFact: "Fortune cookies are based on 19th-century Japanese crackers that also contained paper fortunes. In 2005, a single set of fortune cookie numbers resulted in 110 second-place Powerball winners. 🥠",
  },

  // =============================================
  // INDEX 288 - Shows September 14, 2026 at 7 PM
  // =============================================
  {
    category: "The Golden Girls",
    puzzleNumber: 368,
    words: [
      { word: "OLAF", hint: "St. ___, hometown of Rose", revealedIndex: 0 },
      { word: "MIAMI", hint: "Florida city setting", revealedIndex: 2 },
      { word: "CHEESE", hint: "_____cake at midnight!", revealedIndex: 3 },
      { word: "PICTURE", hint: "___ it, a town in Sicily", revealedIndex: 0 },
      { word: "ENSEMBLE", hint: "Group cast", revealedIndex: 4 },
    ],
    funFact: "Many of the stars worked with each other before The Golden Girls. Arthur and McClanahan were friends on Maude and White and McClanahan collaborated on Mama's Family. 👵",
  },

  // =============================================
  // INDEX 289 - Shows September 15, 2026 at 7 PM
  // =============================================
  {
    category: "Peanut",
    puzzleNumber: 369,
    words: [
      { word: "MATH", hint: "It takes about 540 peanuts to make a 12-ounce jar of peanut butter", revealedIndex: 0 },
      { word: "SPACE", hint: "An astronaut took a peanut to the moon", revealedIndex: 2 },
      { word: "CARVER", hint: "George Washington ___, peanut pioneer", revealedIndex: 3 },
      { word: "LEGUMES", hint: "Plant family they belong to", revealedIndex: 0 },
      { word: "SANDWICH", hint: "PB&J classic", revealedIndex: 4 },
    ],
    funFact: "Peanuts are not actually true nuts; they are legumes that grow underground in pods. 🥜",
  },

  // =============================================
  // INDEX 290 - Shows September 16, 2026 at 7 PM
  // =============================================
  {
    category: "Play-Doh",
    puzzleNumber: 370,
    words: [
      { word: "MOLD", hint: "Shape it into anything", revealedIndex: 0 },
      { word: "AROMA", hint: "Distinctive nostalgic smell", revealedIndex: 2 },
      { word: "SQUISH", hint: "Satisfying tactile action", revealedIndex: 3 },
      { word: "PLIABLE", hint: "Soft and easy to shape", revealedIndex: 0 },
      { word: "NONTOXIC", hint: "Safe for children", revealedIndex: 4 },
    ],
    funFact: "Play-Doh was invented in the 1930s as a soft compound to clean wallpaper. As coal heat faded out, a nursery school teacher let her students play with the leftover cleaner in her classroom and they loved it! 🎨",
  },

  // =============================================
  // INDEX 291 - Shows September 17, 2026 at 7 PM
  // =============================================
  {
    category: "Boston",
    puzzleNumber: 371,
    words: [
      { word: "BEAN", hint: "Baked ___, city nickname food", revealedIndex: 0 },
      { word: "CREAM", hint: "Boston ___ pie", revealedIndex: 2 },
      { word: "ACCENT", hint: "Distinctive way of speaking", revealedIndex: 3 },
      { word: "HISTORY", hint: "Rich colonial past", revealedIndex: 0 },
      { word: "EDUCATED", hint: "Harvard and MIT city", revealedIndex: 4 },
    ],
    funFact: "Boston features many historic firsts, including America's oldest public park (Boston Common, 1634), the first public school (1635), and the country's first subway system (1897). 🏙️",
  },

  // =============================================
  // INDEX 292 - Shows September 18, 2026 at 7 PM
  // =============================================
  {
    category: "Rice Krispies Treats",
    puzzleNumber: 372,
    words: [
      { word: "SNAP", hint: "____, Crackle, Pop", revealedIndex: 0 },
      { word: "FIRST", hint: "The recipe was ___ printed on Kellogg's boxes in 1941", revealedIndex: 2 },
      { word: "GLOBAL", hint: "Worldwide favorite treat", revealedIndex: 3 },
      { word: "SQUARES", hint: "Classic cut shape", revealedIndex: 0 },
      { word: "HOMEMADE", hint: "Made from scratch", revealedIndex: 4 },
    ],
    funFact: "Rice Krispies Treats remained purely a home-baked treat until Kellogg's began selling prepackaged bars in stores in 1995. 🍚",
  },

  // =============================================
  // INDEX 293 - Shows September 19, 2026 at 7 PM
  // =============================================
  {
    category: "Pirates",
    puzzleNumber: 373,
    words: [
      { word: "AHOY", hint: "Sailor's greeting", revealedIndex: 0 },
      { word: "MATEY", hint: "Friendly pirate address", revealedIndex: 2 },
      { word: "SHIVER", hint: "___ me timbers!", revealedIndex: 3 },
      { word: "TREASURE", hint: "X marks the spot", revealedIndex: 0 },
      { word: "SCHOONER", hint: "Two-masted sailing vessel", revealedIndex: 4 },
    ],
    funFact: "Alexander Graham Bell wanted people to answer the telephone by saying 'Ahoy' instead of 'Hello.' ☠️",
  },

  // =============================================
  // INDEX 294 - Shows September 20, 2026 at 7 PM
  // =============================================
  {
    category: "Fried Rice",
    puzzleNumber: 374,
    words: [
      { word: "STIR", hint: "Toss in the wok", revealedIndex: 0 },
      { word: "SAUCE", hint: "Soy ___ for flavor", revealedIndex: 2 },
      { word: "GARLIC", hint: "Aromatic essential ingredient", revealedIndex: 3 },
      { word: "CHICKEN", hint: "Popular protein addition", revealedIndex: 0 },
      { word: "LEFTOVER", hint: "Best made with day-old rice", revealedIndex: 4 },
    ],
    funFact: "Traditional wok tossing exposes food to extreme heat (over 2,000°F) for seconds without burning it, creating a signature smoky flavor. 🍚",
  },

  // =============================================
  // INDEX 295 - Shows September 21, 2026 at 7 PM
  // =============================================
  {
    category: "Earth, Wind, and Fire",
    puzzleNumber: 375,
    words: [
      { word: "SONG", hint: "Musical composition", revealedIndex: 0 },
      { word: "NIGHT", hint: "21st ___ of September", revealedIndex: 2 },
      { word: "SUMMER", hint: "Season in the song", revealedIndex: 3 },
      { word: "MEANING", hint: "What does it all mean?", revealedIndex: 0 },
      { word: "REMEMBER", hint: "Do you ___ the 21st night?", revealedIndex: 4 },
    ],
    funFact: "People flood social media to ask 'Do you remember the 21st night of September?' Fans play the Earth, Wind & Fire song on repeat every September 21st. 🎵",
  },

  // =============================================
  // INDEX 296 - Shows September 22, 2026 at 7 PM
  // =============================================
  {
    category: "Autumn",
    puzzleNumber: 376,
    words: [
      { word: "FALL", hint: "The season it begins", revealedIndex: 0 },
      { word: "COLOR", hint: "Leaves change to brilliant hues", revealedIndex: 2 },
      { word: "SEASON", hint: "One of four annual periods", revealedIndex: 3 },
      { word: "WEATHER", hint: "Cooling temperatures arrive", revealedIndex: 0 },
      { word: "FESTIVAL", hint: "Harvest celebration", revealedIndex: 4 },
    ],
    funFact: "The autumnal equinox on September 22, 2026, marks the official start of astronomical fall in the Northern Hemisphere, occurring precisely at 8:04 PM EDT, when Earth's axis tilts neither toward nor away from the sun. 🍂",
  },
    // =============================================
  // INDEX 297 - Shows September 23, 2026 at 7 PM
  // =============================================
  {
    category: "Pot Pie",
    puzzleNumber: 377,
    words: [
      { word: "VENT", hint: "Steam hole in the crust", revealedIndex: 0 },
      { word: "GRAVY", hint: "Rich savory sauce filling", revealedIndex: 2 },
      { word: "CARROT", hint: "Orange veggie inside", revealedIndex: 3 },
      { word: "CHICKEN", hint: "Most popular variety", revealedIndex: 0 },
      { word: "CRIMPING", hint: "Sealing the pastry edges", revealedIndex: 4 },
    ],
    funFact: "In the late 1700s, pot pies were commonly referred to as 'sea pies' aboard ships. Sailors threw whatever meat survived long journeys into a pot under a layer of dough. 🥧",
  },

  // =============================================
  // INDEX 298 - Shows September 24, 2026 at 7 PM
  // =============================================
  {
    category: "Punctuation",
    puzzleNumber: 378,
    words: [
      { word: "MARK", hint: "Written symbol", revealedIndex: 0 },
      { word: "SPACE", hint: "Gap between words", revealedIndex: 2 },
      { word: "PERIOD", hint: "End of sentence dot", revealedIndex: 3 },
      { word: "HASHTAG", hint: "# symbol", revealedIndex: 0 },
      { word: "SEPARATE", hint: "To divide or distinguish", revealedIndex: 4 },
    ],
    funFact: "Ancient texts were long strings of continuous letters, and people had to read them out loud to understand where words and thoughts broke. ✏️",
  },

  // =============================================
  // INDEX 299 - Shows September 25, 2026 at 7 PM
  // =============================================
  {
    category: "Lobster",
    puzzleNumber: 379,
    words: [
      { word: "CLAW", hint: "Powerful pinching appendage", revealedIndex: 0 },
      { word: "OCEAN", hint: "Where they live", revealedIndex: 2 },
      { word: "PINCER", hint: "Gripping claw tool", revealedIndex: 3 },
      { word: "CRUSHER", hint: "Larger dominant claw", revealedIndex: 0 },
      { word: "MOLTING", hint: "Shedding the shell to grow", revealedIndex: 4 },
    ],
    funFact: "Unlike humans, lobsters have copper-based hemocyanin instead of iron-based hemoglobin. Their blood is completely clear inside their bodies but turns bright blue when exposed to oxygen. 🦞",
  },

  // =============================================
  // INDEX 300 - Shows September 26, 2026 at 7 PM
  // =============================================
  {
    category: "Pancakes!",
    puzzleNumber: 380,
    words: [
      { word: "HEAT", hint: "Griddle temperature", revealedIndex: 0 },
      { word: "SYRUP", hint: "Sweet topping", revealedIndex: 2 },
      { word: "BATTER", hint: "Pourable mix", revealedIndex: 3 },
      { word: "GRIDDLE", hint: "Flat cooking surface", revealedIndex: 0 },
      { word: "FLAPJACK", hint: "Another name for pancakes", revealedIndex: 4 },
    ],
    funFact: "Pancakes date back more than 30,000 years. There are so many ways to enjoy pancakes: at your favorite breakfast spot, at home, or by playing your favorite pancake-inspired word game! 🥞",
  },

  // =============================================
  // INDEX 301 - Shows September 27, 2026 at 7 PM
  // =============================================
  {
    category: "Chocolate Milk",
    puzzleNumber: 381,
    words: [
      { word: "COLD", hint: "Best served chilled", revealedIndex: 0 },
      { word: "COCOA", hint: "Chocolate base ingredient", revealedIndex: 2 },
      { word: "POWDER", hint: "Mix-in form", revealedIndex: 3 },
      { word: "COMBINE", hint: "Mix together", revealedIndex: 0 },
      { word: "PREMIXED", hint: "Ready to drink carton", revealedIndex: 4 },
    ],
    funFact: "Sir Hans Sloane mixed cocoa with milk in Jamaica during the early 1700s to make the bitter drink taste better, and pharmacies in England originally sold it as a medicine. 🍫",
  },

  // =============================================
  // INDEX 302 - Shows September 28, 2026 at 7 PM
  // =============================================
  {
    category: "Good Neighbor",
    puzzleNumber: 382,
    words: [
      { word: "TIDY", hint: "Neat and well-kept", revealedIndex: 0 },
      { word: "QUIET", hint: "Respectful of others", revealedIndex: 2 },
      { word: "FENCES", hint: "Good ones make good neighbors", revealedIndex: 3 },
      { word: "HELPFUL", hint: "Lending a hand", revealedIndex: 0 },
      { word: "RELIABLE", hint: "Dependable and trustworthy", revealedIndex: 4 },
    ],
    funFact: "The phrase 'Good fences make good neighbors' comes from the famous 1914 poem 'Mending Wall' by Robert Frost. 🏘️",
  },

  // =============================================
  // INDEX 303 - Shows September 29, 2026 at 7 PM
  // =============================================
  {
    category: "Coffee",
    puzzleNumber: 383,
    words: [
      { word: "BEAN", hint: "Raw coffee seed", revealedIndex: 0 },
      { word: "SUGAR", hint: "Common sweetener", revealedIndex: 2 },
      { word: "LINGER", hint: "Savor slowly", revealedIndex: 3 },
      { word: "BREWING", hint: "Making the perfect cup", revealedIndex: 0 },
      { word: "ROASTING", hint: "Heating the beans", revealedIndex: 4 },
    ],
    funFact: "According to an expert cupper, a professional coffee taster, there are four components of a perfect cup: aroma, body, acidity, and flavor. Dark roast coffee actually has slightly less caffeine than light roast! ☕",
  },

  // =============================================
  // INDEX 304 - Shows September 30, 2026 at 7 PM
  // =============================================
  {
    category: "Chewing Gum",
    puzzleNumber: 384,
    words: [
      { word: "MINT", hint: "Popular fresh flavor", revealedIndex: 0 },
      { word: "BIRCH", hint: "Ancient tree bark variety", revealedIndex: 2 },
      { word: "RESINS", hint: "Natural sticky substances", revealedIndex: 3 },
      { word: "PLASTIC", hint: "Modern synthetic base", revealedIndex: 0 },
      { word: "WRIGLEYS", hint: "Famous gum brand", revealedIndex: 4 },
    ],
    funFact: "The oldest known piece of chewed gum is roughly 9,000 to 10,000 years old, made from birch bark tar and featuring preserved ancient tooth marks. 🍬",
  },

  // =============================================
  // INDEX 305 - Shows October 1, 2026 at 7 PM
  // =============================================
  {
    category: "Balloons",
    puzzleNumber: 385,
    words: [
      { word: "FOIL", hint: "Shiny metallic material", revealedIndex: 0 },
      { word: "PARTY", hint: "Celebratory occasion", revealedIndex: 2 },
      { word: "COLORS", hint: "Bright festive hues", revealedIndex: 3 },
      { word: "INFLATE", hint: "Fill with air or helium", revealedIndex: 0 },
      { word: "FLOATING", hint: "Rising in the air", revealedIndex: 4 },
    ],
    funFact: "Scientist Michael Faraday invented the first rubber balloon in 1824 for experiments. 🎈",
  },

  // =============================================
  // INDEX 306 - Shows October 2, 2026 at 7 PM
  // =============================================
  {
    category: "Peanuts",
    puzzleNumber: 386,
    words: [
      { word: "LUCY", hint: "She always pulls the football away", revealedIndex: 0 },
      { word: "LINUS", hint: "He carries a security blanket", revealedIndex: 2 },
      { word: "SNOOPY", hint: "The beagle on his doghouse", revealedIndex: 3 },
      { word: "CHARLIE", hint: "___ Brown, good grief!", revealedIndex: 0 },
      { word: "CARTOONS", hint: "Comic strip and TV specials", revealedIndex: 4 },
    ],
    funFact: "Charlie Brown's most famous catchphrase is 'Good grief!' and the entire beloved comic strip was created by Charles M. Schultz. 🥜",
  },

  // =============================================
  // INDEX 307 - Shows October 3, 2026 at 7 PM
  // =============================================
  {
    category: "Frugal Fun",
    puzzleNumber: 387,
    words: [
      { word: "STAY", hint: "____-cation at home", revealedIndex: 0 },
      { word: "LOCAL", hint: "Close to home activities", revealedIndex: 2 },
      { word: "CREATE", hint: "Make your own fun", revealedIndex: 3 },
      { word: "THRIFTY", hint: "Careful with spending", revealedIndex: 0 },
      { word: "CURRENCY", hint: "Money in circulation to exhange", revealedIndex: 4 },
    ],
    funFact: "In the Middle Ages, people used an orange-colored clay called 'pygg' to make jars for holding spare change. Over time, potters began shaping the jars like actual pigs as a playful pun on the clay's name. 🐷",
  },

  // =============================================
  // INDEX 308 - Shows October 4, 2026 at 7 PM
  // =============================================
  {
    category: "Cinnamon Buns",
    puzzleNumber: 388,
    words: [
      { word: "BAKE", hint: "Cook in the oven", revealedIndex: 0 },
      { word: "SCENT", hint: "Warm spiced aroma", revealedIndex: 2 },
      { word: "COMFORT", hint: "Cozy feeling food", revealedIndex: 3 },
      { word: "FROSTED", hint: "Topped with icing", revealedIndex: 0 },
      { word: "BUTTERED", hint: "Spread with richness", revealedIndex: 4 },
    ],
    funFact: "Cinnamon is primarily grown in Indonesia and South America. Cinnamon tree varieties produce different types of cinnamon. Some are sweeter while others are spicier. 🍮",
  },

  // =============================================
  // INDEX 309 - Shows October 5, 2026 at 7 PM
  // =============================================
  {
    category: "Teachers",
    puzzleNumber: 389,
    words: [
      { word: "PLAN", hint: "Lesson preparation", revealedIndex: 0 },
      { word: "CLASS", hint: "Group of students", revealedIndex: 2 },
      { word: "LEADER", hint: "Guide and mentor", revealedIndex: 3 },
      { word: "STUDENT", hint: "Who they teach", revealedIndex: 0 },
      { word: "INSTRUCT", hint: "Teach and guide", revealedIndex: 4 },
    ],
    funFact: "The concept of giving a teacher an apple dates back to 18th-century Scandinavia, where families who couldn't afford school fees would give teachers baskets of fresh apples as payment. 🍎",
  },

  // =============================================
  // INDEX 310 - Shows October 6, 2026 at 7 PM
  // =============================================
  {
    category: "Instagram",
    puzzleNumber: 390,
    words: [
      { word: "POST", hint: "Share content online", revealedIndex: 0 },
      { word: "PHOTO", hint: "Image shared on the app", revealedIndex: 2 },
      { word: "MOBILE", hint: "Phone-based platform", revealedIndex: 3 },
      { word: "HASHTAG", hint: "# for discovery", revealedIndex: 0 },
      { word: "FOLLOWER", hint: "Someone who subscribes", revealedIndex: 4 },
    ],
    funFact: "The name 'Instagram' combines 'instant' and 'telegram'. The very first uploaded picture was a stray dog near a taco stand in San Francisco, posted by its co-founder. 📸",
  },

  // =============================================
  // INDEX 311 - Shows October 7, 2026 at 7 PM
  // =============================================
  {
    category: "Pumpkin Seeds",
    puzzleNumber: 391,
    words: [
      { word: "JACK", hint: "____ o'lantern", revealedIndex: 0 },
      { word: "CARVE", hint: "Cut a pumpkin design", revealedIndex: 2 },
      { word: "INSIDE", hint: "Found within the pumpkin", revealedIndex: 3 },
      { word: "PROTEIN", hint: "Nutrient they're rich in", revealedIndex: 0 },
      { word: "MINERALS", hint: "Magnesium and zinc content", revealedIndex: 4 },
    ],
    funFact: "Pumpkin seeds offer a rich supply of plant-based protein, healthy fats, magnesium, and zinc that support heart, immune, and bladder health. 🎃",
  },

  // =============================================
  // INDEX 312 - Shows October 8, 2026 at 7 PM
  // =============================================
  {
    category: "Octopus",
    puzzleNumber: 392,
    words: [
      { word: "BLUE", hint: "Color of their blood", revealedIndex: 0 },
      { word: "ZERO", hint: "Number of bones they have", revealedIndex: 2 },
      { word: "NINE", hint: "Number of brains they have", revealedIndex: 3 },
      { word: "THREE", hint: "Number of hearts", revealedIndex: 0 },
      { word: "EIGHT", hint: "Number of arms", revealedIndex: 2 },
    ],
    funFact: "Octopuses have one central brain and a mini-brain in each of their eight arms so the arms can move and taste independently. 🐙",
  },

  // =============================================
  // INDEX 313 - Shows October 9, 2026 at 7 PM
  // =============================================
  {
    category: "John Lennon",
    puzzleNumber: 393,
    words: [
      { word: "SOLO", hint: "His post-Beatles career", revealedIndex: 0 },
      { word: "PEACE", hint: "Give ___ a chance", revealedIndex: 2 },
      { word: "BEATLE", hint: "Famous band member", revealedIndex: 3 },
      { word: "PLASTIC", hint: "___ Ono Band", revealedIndex: 0 },
      { word: "IMAGINE", hint: "His most famous song", revealedIndex: 4 },
    ],
    funFact: "John Lennon was the final member of The Beatles to learn to drive, passing his test at age 24. He had very poor eyesight and was practically blind without his signature round glasses. 🎵",
  },

  // =============================================
  // INDEX 314 - Shows October 10, 2026 at 7 PM
  // =============================================
  {
    category: "Angel Food Cake",
    puzzleNumber: 394,
    words: [
      { word: "AIRY", hint: "Light cloud-like texture", revealedIndex: 0 },
      { word: "LAYER", hint: "Stack of cake tiers", revealedIndex: 2 },
      { word: "FLUFFY", hint: "Soft and whipped", revealedIndex: 3 },
      { word: "TOPPING", hint: "Fruit or whipped cream on top", revealedIndex: 0 },
      { word: "HEAVENLY", hint: "Angelic description", revealedIndex: 4 },
    ],
    funFact: "Angel Food Cake is a unique fat-free dessert that gets its airy, cloud-like texture entirely from whipped egg whites and cream of tartar rather than butter or chemical leaveners. 🍰",
  },

  // =============================================
  // INDEX 315 - Shows October 11, 2026 at 7 PM
  // =============================================
  {
    category: "Marathon",
    puzzleNumber: 395,
    words: [
      { word: "PACE", hint: "Running speed strategy", revealedIndex: 0 },
      { word: "WATER", hint: "Essential hydration station", revealedIndex: 2 },
      { word: "ENERGY", hint: "Fuel for the long run", revealedIndex: 3 },
      { word: "TRAINED", hint: "Prepared through practice", revealedIndex: 0 },
      { word: "DISTANCE", hint: "26.2 miles total", revealedIndex: 4 },
    ],
    funFact: "The 26.2-mile distance became official at the 1908 London Olympics, set so the race could start at Windsor Castle and finish right in front of the British Royal Family's private box. 🏃",
  },

  // =============================================
  // INDEX 316 - Shows October 12, 2026 at 7 PM
  // =============================================
  {
    category: "Savings",
    puzzleNumber: 396,
    words: [
      { word: "FUND", hint: "Money set aside", revealedIndex: 0 },
      { word: "HABIT", hint: "Regular saving practice", revealedIndex: 2 },
      { word: "BUDGET", hint: "Spending plan", revealedIndex: 3 },
      { word: "COMPOUND", hint: "___ interest grows over time", revealedIndex: 0 },
      { word: "INTEREST", hint: "Money earned on savings", revealedIndex: 4 },
    ],
    funFact: "William Lowndes originally said 'Take care of the pence, and the pounds will take care of themselves.' People often credit this quote to Benjamin Franklin by mistake. 💰",
  },

  // =============================================
  // INDEX 317 - Shows October 13, 2026 at 7 PM
  // =============================================
  {
    category: "Yorkshire Pudding",
    puzzleNumber: 397,
    words: [
      { word: "BEEF", hint: "Traditionally served with this roast", revealedIndex: 0 },
      { word: "ROAST", hint: "Sunday ___ dinner", revealedIndex: 2 },
      { word: "SUNDAY", hint: "Traditional serving day", revealedIndex: 3 },
      { word: "POPOVER", hint: "American cousin dish", revealedIndex: 0 },
      { word: "DRIPPING", hint: "Beef fat used in the pan", revealedIndex: 4 },
    ],
    funFact: "Historically, people ate the pudding before the expensive meat course to fill up guests and save money. 🍮",
  },
    // =============================================
  // INDEX 318 - Shows October 14, 2026 at 7 PM
  // =============================================
  {
    category: "Winnie-the-Pooh",
    puzzleNumber: 398,
    words: [
      { word: "OWL", hint: "The wise bird of the Hundred Acre Wood", revealedIndex: 0 },
      { word: "BEAR", hint: "What Pooh is", revealedIndex: 2 },
      { word: "ROBIN", hint: "Christopher ___, Pooh's best friend", revealedIndex: 3 },
      { word: "PIGLET", hint: "Pooh's small pink friend", revealedIndex: 0 },
      { word: "ANIMALS", hint: "The characters are stuffed ___", revealedIndex: 4 },
    ],
    funFact: "Author A.A. Milne based most characters, including Eeyore, Piglet, Roo, and Tigger, on his son Christopher Robin's stuffed toys. 🐻",
  },

  // =============================================
  // INDEX 319 - Shows October 15, 2026 at 7 PM
  // =============================================
  {
    category: "I Love Lucy",
    puzzleNumber: 399,
    words: [
      { word: "SHOW", hint: "Classic TV program", revealedIndex: 0 },
      { word: "ETHEL", hint: "Lucy's best friend and neighbor", revealedIndex: 2 },
      { word: "RERUNS", hint: "Classic episodes still airing today", revealedIndex: 3 },
      { word: "RICARDO", hint: "Lucy's last name", revealedIndex: 0 },
      { word: "NEIGHBOR", hint: "Ethel's role in Lucy's life", revealedIndex: 4 },
    ],
    funFact: "Lucille Ball was a groundbreaking comedian and the first woman to run a major television studio. 📺",
  },

  // =============================================
  // INDEX 320 - Shows October 16, 2026 at 7 PM
  // =============================================
  {
    category: "The Boss",
    puzzleNumber: 400,
    words: [
      { word: "HEAD", hint: "At the top of the organization", revealedIndex: 0 },
      { word: "HONCHO", hint: "Head ___, the person in charge", revealedIndex: 2 },
      { word: "BIGWIG", hint: "Important person of authority", revealedIndex: 3 },
      { word: "KINGPIN", hint: "The most powerful person", revealedIndex: 0 },
      { word: "DIRECTOR", hint: "Executive title", revealedIndex: 4 },
    ],
    funFact: "Around 7,500 people in the U.S. answer to Mr. or Mrs. Boss. 👔",
  },

  // =============================================
  // INDEX 321 - Shows October 17, 2026 at 7 PM
  // =============================================
  {
    category: "Sloth",
    puzzleNumber: 401,
    words: [
      { word: "LAZY", hint: "Slow and idle", revealedIndex: 0 },
      { word: "SLEEP", hint: "They do this up to 20 hours a day", revealedIndex: 2 },
      { word: "DROWSY", hint: "Sleepy and sluggish", revealedIndex: 3 },
      { word: "RELAXED", hint: "Totally at ease", revealedIndex: 0 },
      { word: "SLUGGISH", hint: "Moving very slowly", revealedIndex: 4 },
    ],
    funFact: "Despite being slow in the trees, sloths are excellent swimmers. They move through water three times faster than they do on land by using a doggy paddle. 🦥",
  },

  // =============================================
  // INDEX 322 - Shows October 18, 2026 at 7 PM
  // =============================================
  {
    category: "Alaska",
    puzzleNumber: 402,
    words: [
      { word: "NOME", hint: "Famous Iditarod finish city", revealedIndex: 0 },
      { word: "MOOSE", hint: "Largest member of the deer family", revealedIndex: 2 },
      { word: "TUNDRA", hint: "Vast frozen landscape", revealedIndex: 3 },
      { word: "MUSHING", hint: "Dog ___, sled racing sport", revealedIndex: 0 },
      { word: "MIDNIGHT", hint: "___ sun, summer phenomenon", revealedIndex: 4 },
    ],
    funFact: "Juneau is the only U.S. state capital that cannot be reached by car or road; it is only accessible by boat or plane. 🏔️",
  },

  // =============================================
  // INDEX 323 - Shows October 19, 2026 at 7 PM
  // =============================================
  {
    category: "Seafood Bisque",
    puzzleNumber: 403,
    words: [
      { word: "CRAB", hint: "Popular shellfish ingredient", revealedIndex: 0 },
      { word: "BROTH", hint: "Flavorful liquid base", revealedIndex: 2 },
      { word: "SHRIMP", hint: "Small pink shellfish", revealedIndex: 3 },
      { word: "LOBSTER", hint: "Luxury bisque ingredient", revealedIndex: 0 },
      { word: "SAUTEING", hint: "Quick pan cooking method", revealedIndex: 4 },
    ],
    funFact: "While both are creamy soups, a bisque is completely smooth and puréed, whereas a chowder is chunky and hearty. 🍲",
  },

  // =============================================
  // INDEX 324 - Shows October 20, 2026 at 7 PM
  // =============================================
  {
    category: "Chicken and Waffles",
    puzzleNumber: 404,
    words: [
      { word: "SOUL", hint: "___ food tradition", revealedIndex: 0 },
      { word: "SWEET", hint: "The waffle side of the pairing", revealedIndex: 2 },
      { word: "SAVORY", hint: "The chicken side of the pairing", revealedIndex: 3 },
      { word: "PAIRING", hint: "Two foods combined together", revealedIndex: 0 },
      { word: "UNLIKELY", hint: "An unexpected combination", revealedIndex: 4 },
    ],
    funFact: "The modern pairing of fried chicken and waffles took off at the Wells Supper Club in Harlem because jazz musicians arrived too late for dinner and too early for breakfast. 🧇",
  },

  // =============================================
  // INDEX 325 - Shows October 21, 2026 at 7 PM
  // =============================================
  {
    category: "Back to the Future",
    puzzleNumber: 405,
    words: [
      { word: "FLUX", hint: "The ___ Capacitor makes time travel possible", revealedIndex: 0 },
      { word: "CLOCK", hint: "One word of the Hill Valley landmark struck by lightning", revealedIndex: 2 },
      { word: "TOWER", hint: "The other word of the Hill Valley landmark", revealedIndex: 3 },
      { word: "SLACKER", hint: "Principal Strickland's favorite insult for Marty", revealedIndex: 0 },
      { word: "DELOREAN", hint: "The iconic stainless-steel time machine car", revealedIndex: 4 },
    ],
    funFact: "The time machine in Back to the Future was originally a refrigerator that required a nuclear explosion to travel through time, but the idea was changed over safety and budget concerns. ⚡",
  },

  // =============================================
  // INDEX 326 - Shows October 22, 2026 at 7 PM
  // =============================================
  {
    category: "Vibrant Color",
    puzzleNumber: 406,
    words: [
      { word: "GLOW", hint: "Radiant shining light", revealedIndex: 0 },
      { word: "VIVID", hint: "Intensely bright", revealedIndex: 2 },
      { word: "BRIGHT", hint: "Full of light and color", revealedIndex: 3 },
      { word: "INTENSE", hint: "Extreme and powerful hue", revealedIndex: 0 },
      { word: "DAZZLING", hint: "Brilliantly impressive", revealedIndex: 4 },
    ],
    funFact: "Vibrant colors can change your mood, speed up your perception of time, and trigger physical reactions in your body. 🌈",
  },

  // =============================================
  // INDEX 327 - Shows October 23, 2026 at 7 PM
  // =============================================
  {
    category: "World Series",
    puzzleNumber: 407,
    words: [
      { word: "FALL", hint: "___ Classic, nickname for the championship", revealedIndex: 0 },
      { word: "PINCH", hint: "___ hit, batting in for another player", revealedIndex: 2 },
      { word: "TROPHY", hint: "Commissioner's ___, the gold-and-silver award", revealedIndex: 3 },
      { word: "PENNANT", hint: "Flag won by the league champion", revealedIndex: 0 },
      { word: "CHAMPION", hint: "The ultimate winner of the season", revealedIndex: 4 },
    ],
    funFact: "The very first World Series happened in 1903 between the Pittsburgh Pirates and the Boston Americans. Boston won the best-of-nine matchup 5 games to 3. ⚾",
  },

  // =============================================
  // INDEX 328 - Shows October 24, 2026 at 7 PM
  // =============================================
  {
    category: "Niagara Falls",
    puzzleNumber: 408,
    words: [
      { word: "MIST", hint: "Heavy cloud of water droplets from the falls", revealedIndex: 0 },
      { word: "GORGE", hint: "Deep canyon carved by the Niagara River", revealedIndex: 2 },
      { word: "BRIDAL", hint: "___ Veil Falls, one of three waterfalls", revealedIndex: 3 },
      { word: "EMERALD", hint: "Bright green color of the water", revealedIndex: 0 },
      { word: "ROMANTIC", hint: "Honeymoon Capital of the World", revealedIndex: 4 },
    ],
    funFact: "In 1901, Annie Edson Taylor became the first person to survive going over Niagara Falls inside a wooden barrel. 💧",
  },
    // =============================================
  // INDEX 329 - Shows October 25, 2026 at 7 PM
  // =============================================
  {
    category: "Chucky",
    puzzleNumber: 409,
    words: [
      { word: "DOLL", hint: "What Chucky is", revealedIndex: 0 },
      { word: "MOVIE", hint: "Child's Play film franchise", revealedIndex: 2 },
      { word: "HORROR", hint: "Scary film genre", revealedIndex: 3 },
      { word: "FRIENDS", hint: "_____ till the end", revealedIndex: 0 },
      { word: "FRIGHTEN", hint: "To scare someone", revealedIndex: 4 },
    ],
    funFact: "Chucky has an official college degree. In 1999, the University of Central Florida voted the fictional doll as an honorary alumnus during their homecoming week. 🎎",
  },

  // =============================================
  // INDEX 330 - Shows October 26, 2026 at 7 PM
  // =============================================
  {
    category: "Pumpkins",
    puzzleNumber: 410,
    words: [
      { word: "VINE", hint: "Plant it grows on", revealedIndex: 0 },
      { word: "CARVE", hint: "Cut a design into it", revealedIndex: 2 },
      { word: "SPICE", hint: "Pumpkin ___ latte flavor", revealedIndex: 3 },
      { word: "LANTERN", hint: "Jack o'_____", revealedIndex: 0 },
      { word: "FLAVORFUL", hint: "Tasty and delicious", revealedIndex: 4 },
    ],
    funFact: "Early European settlers didn't bake pumpkin pies in pastry crusts. Instead, they hollowed out the top of a pumpkin, filled it with milk, honey, and spices, and baked the entire pumpkin directly in the ashes of a fire. 🎃",
  },

  // =============================================
  // INDEX 331 - Shows October 27, 2026 at 7 PM
  // =============================================
  {
    category: "Black Cat",
    puzzleNumber: 411,
    words: [
      { word: "LUCK", hint: "Good or bad depending on the culture", revealedIndex: 0 },
      { word: "ADOPT", hint: "Give one a forever home", revealedIndex: 2 },
      { word: "FELINE", hint: "Cat family member", revealedIndex: 3 },
      { word: "SHADOWS", hint: "They blend into the dark", revealedIndex: 0 },
      { word: "MIDNIGHT", hint: "Dark as the night sky", revealedIndex: 4 },
    ],
    funFact: "Black cats are fascinating felines known for changing color in the sun and bringing good luck in many cultures. 🐱",
  },

  // =============================================
  // INDEX 332 - Shows October 28, 2026 at 7 PM
  // =============================================
  {
    category: "Stuffed Animals",
    puzzleNumber: 412,
    words: [
      { word: "BEAR", hint: "Classic stuffed animal", revealedIndex: 0 },
      { word: "PLUSH", hint: "Soft fabric material", revealedIndex: 2 },
      { word: "CUDDLY", hint: "Soft and huggable", revealedIndex: 3 },
      { word: "SNUGGLY", hint: "Warm and cozy to hold", revealedIndex: 0 },
      { word: "COMFORTS", hint: "What a stuffed animal provides", revealedIndex: 4 },
    ],
    funFact: "After the Titanic sank in 1912, Steiff created 500 teddy bears with red-rimmed eyes to honor the victims. These rare 'mourning bears' now sell for tens of thousands of dollars at auction. 🧸",
  },

  // =============================================
  // INDEX 333 - Shows October 29, 2026 at 7 PM
  // =============================================
  {
    category: "Internet",
    puzzleNumber: 413,
    words: [
      { word: "SURF", hint: "Browse the web", revealedIndex: 0 },
      { word: "EMAIL", hint: "Electronic message", revealedIndex: 2 },
      { word: "SEARCH", hint: "Look something up online", revealedIndex: 3 },
      { word: "CONNECT", hint: "Link devices together", revealedIndex: 0 },
      { word: "WIRELESS", hint: "WiFi connection type", revealedIndex: 4 },
    ],
    funFact: "The vast majority of international internet data travels through a hidden network of deep-sea cables spanning over 1.2 million kilometers across the ocean floor. 🌐",
  },

  // =============================================
  // INDEX 334 - Shows October 30, 2026 at 7 PM
  // =============================================
  {
    category: "Candy Corn",
    puzzleNumber: 414,
    words: [
      { word: "CONE", hint: "Its triangular shape", revealedIndex: 0 },
      { word: "WHITE", hint: "Top color of the candy", revealedIndex: 2 },
      { word: "ORANGE", hint: "Middle color of the candy", revealedIndex: 3 },
      { word: "YELLOW", hint: "Bottom color of the candy", revealedIndex: 0 },
      { word: "KERNELS", hint: "Corn-shaped pieces", revealedIndex: 4 },
    ],
    funFact: "Candy corn only became a Halloween staple in the 1950s. It was originally sold seasonally from March to November as a year-round farm-themed treat. 🍬",
  },

  // =============================================
  // INDEX 335 - Shows October 31, 2026 at 7 PM
  // =============================================
  {
    category: "Halloween",
    puzzleNumber: 415,
    words: [
      { word: "JACK", hint: "____ o'lantern", revealedIndex: 0 },
      { word: "TRICK", hint: "___ or treat!", revealedIndex: 2 },
      { word: "TREATS", hint: "Candy collected door to door", revealedIndex: 3 },
      { word: "HAUNTED", hint: "___ house attraction", revealedIndex: 0 },
      { word: "COSTUMES", hint: "Dress up disguises", revealedIndex: 4 },
    ],
    funFact: "A full moon on Halloween happens roughly every 19 years, and the next one will occur on October 31, 2039, according to the Farmers Almanac. 👻",
  },

  // =============================================
  // INDEX 336 - Shows November 1, 2026 at 7 PM
  // =============================================
  {
    category: "Vegan",
    puzzleNumber: 416,
    words: [
      { word: "TOFU", hint: "Plant-based protein", revealedIndex: 0 },
      { word: "PLANT", hint: "___ based diet", revealedIndex: 2 },
      { word: "CARBON", hint: "Lower ___ footprint", revealedIndex: 3 },
      { word: "CRUELTY", hint: "___ free lifestyle", revealedIndex: 0 },
      { word: "VEGANISM", hint: "The lifestyle and philosophy", revealedIndex: 4 },
    ],
    funFact: "The word vegan comes from the first and last letters of the word 'vegetarian.' 🌱",
  },

  // =============================================
  // INDEX 337 - Shows November 2, 2026 at 7 PM
  // =============================================
  {
    category: "Ohio",
    puzzleNumber: 417,
    words: [
      { word: "FLAG", hint: "State banner and symbol", revealedIndex: 0 },
      { word: "RIVER", hint: "Ohio ___, southern border", revealedIndex: 2 },
      { word: "SIGNAL", hint: "World's first electric traffic ___ in 1914", revealedIndex: 3 },
      { word: "CONCRETE", hint: "World's first ___ street in 1891", revealedIndex: 0 },
      { word: "AVIATION", hint: "Wright Brothers' home state legacy", revealedIndex: 4 },
    ],
    funFact: "Ohio is the 17th U.S. state, famously nicknamed the Buckeye State after its official state tree, the Ohio buckeye. 🗺️",
  },

  // =============================================
  // INDEX 338 - Shows November 3, 2026 at 7 PM
  // =============================================
  {
    category: "How Cliche!",
    puzzleNumber: 418,
    words: [
      { word: "TIME", hint: "This flies when you're having fun", revealedIndex: 0 },
      { word: "NEVER", hint: "Better late than this", revealedIndex: 2 },
      { word: "SILVER", hint: "Every cloud has this color lining", revealedIndex: 3 },
      { word: "OUTSIDE", hint: "Think here in relation to the box", revealedIndex: 0 },
      { word: "OPPOSITE", hint: "This attracts something unlike itself", revealedIndex: 4 },
    ],
    funFact: "A cliché is an overused phrase that has lost its original impact through constant repetition. A cliché about clichés: It's a cliché for a reason. 💬",
  },

  // =============================================
  // INDEX 339 - Shows November 4, 2026 at 7 PM
  // =============================================
  {
    category: "Easy-Bake Oven",
    puzzleNumber: 419,
    words: [
      { word: "BULB", hint: "Light ___, the original heat source", revealedIndex: 0 },
      { word: "TREAT", hint: "Sweet baked reward", revealedIndex: 2 },
      { word: "KENNER", hint: "Original toy company maker", revealedIndex: 3 },
      { word: "CROCKER", hint: "Betty ___ provided miniature boxed mixes", revealedIndex: 0 },
      { word: "INSTANT", hint: "All 500,000 sold out when it debuted in 1963", revealedIndex: 4 },
    ],
    funFact: "Toy makers were originally inspired by New York City street vendors who kept pretzels warm using heating lamps. 🍳",
  },

  // =============================================
  // INDEX 340 - Shows November 5, 2026 at 7 PM
  // =============================================
  {
    category: "Monopoly",
    puzzleNumber: 420,
    words: [
      { word: "PARK", hint: "___ Place, most expensive property", revealedIndex: 0 },
      { word: "TOKEN", hint: "Metal playing piece", revealedIndex: 2 },
      { word: "TITLE", hint: "___ Deed card", revealedIndex: 3 },
      { word: "CHANCE", hint: "Take a ___ card", revealedIndex: 0 },
      { word: "MILBURN", hint: "___ Pennybags, aka Rich Uncle Moneybags", revealedIndex: 4 },
    ],
    funFact: "Parker Brothers initially rejected the game in 1933 because it had '52 fundamental errors,' including being too complex and taking too long to play. 🎲",
  },

  // =============================================
  // INDEX 341 - Shows November 6, 2026 at 7 PM
  // =============================================
  {
    category: "Saxophone",
    puzzleNumber: 421,
    words: [
      { word: "REED", hint: "Vibrating thin piece that makes sound", revealedIndex: 0 },
      { word: "SINGLE", hint: "Created by one lone inventor", revealedIndex: 2 },
      { word: "BALANCE", hint: "Designed to fill a gap between brass and woodwinds", revealedIndex: 3 },
      { word: "OCTAVE", hint: "Key to jump to a higher register", revealedIndex: 0 },
      { word: "WOODWIND", hint: "Its instrument family", revealedIndex: 4 },
    ],
    funFact: "Because of its conical bore, the saxophone produces overtones that sound surprisingly close to a human singing voice. 🎷",
  },

  // =============================================
  // INDEX 342 - Shows November 7, 2026 at 7 PM
  // =============================================
  {
    category: "Getting Outside",
    puzzleNumber: 422,
    words: [
      { word: "PLAY", hint: "Fun outdoor activity", revealedIndex: 0 },
      { word: "GREEN", hint: "Color found outdoors that makes it easier to get moving", revealedIndex: 2 },
      { word: "BOOSTER", hint: "Spending time outside is a brain ___", revealedIndex: 3 },
      { word: "IMMUNE", hint: "This system gets a spark from playing in the dirt", revealedIndex: 0 },
      { word: "EXERCISE", hint: "Walking outside makes this feel easier", revealedIndex: 4 },
    ],
    funFact: "Natural sunlight helps regulate your body's internal clock. Playing outside during the day helps you fall asleep faster and get deeper rest at night. 🌿",
  },
    // =============================================
  // INDEX 343 - Shows November 8, 2026 at 7 PM
  // =============================================
  {
    category: "Cappuccino",
    puzzleNumber: 423,
    words: [
      { word: "MILK", hint: "Creamy dairy component", revealedIndex: 0 },
      { word: "THICK", hint: "Rich and dense foam texture", revealedIndex: 2 },
      { word: "LAYER", hint: "Espresso, steamed milk, then foam", revealedIndex: 3 },
      { word: "STEAMED", hint: "Heated with a wand", revealedIndex: 0 },
      { word: "ESPRESSO", hint: "Strong coffee base", revealedIndex: 4 },
    ],
    funFact: "The word cappuccino comes from the Italian term for a small hood (cappuccio), named after the brown-robed Capuchin friars whose habit color matches the drink when espresso and milk are blended. ☕",
  },

  // =============================================
  // INDEX 344 - Shows November 9, 2026 at 7 PM
  // =============================================
  {
    category: "Louisiana",
    puzzleNumber: 424,
    words: [
      { word: "JAZZ", hint: "Music born in New Orleans", revealedIndex: 0 },
      { word: "CAJUN", hint: "Spicy Acadian cuisine style", revealedIndex: 2 },
      { word: "CREOLE", hint: "Blend of French, Spanish, and African traditions", revealedIndex: 3 },
      { word: "TABASCO", hint: "Famous hot sauce from Avery Island", revealedIndex: 0 },
      { word: "CRAWFISH", hint: "Small freshwater shellfish, boiled with spices", revealedIndex: 4 },
    ],
    funFact: "Louisiana is the only state that divides its territory into 'parishes' instead of counties, a nod to its French and Spanish Catholic colonial history. 🎷",
  },

  // =============================================
  // INDEX 345 - Shows November 10, 2026 at 7 PM
  // =============================================
  {
    category: "Sesame Street",
    puzzleNumber: 425,
    words: [
      { word: "BIRD", hint: "Big ___, the tall yellow friend", revealedIndex: 0 },
      { word: "COUNT", hint: "Vampire who loves numbers", revealedIndex: 2 },
      { word: "GROUCH", hint: "Oscar the ___ lives in a trash can", revealedIndex: 3 },
      { word: "LESSONS", hint: "ABCs and 123s", revealedIndex: 0 },
      { word: "TEACHING", hint: "Educating young minds", revealedIndex: 4 },
    ],
    funFact: "Sesame Street premiered on November 10, 1969, and is one of the longest-running and most-honored children's television programs in history. 📺",
  },

  // =============================================
  // INDEX 346 - Shows November 11, 2026 at 7 PM
  // =============================================
  {
    category: "Veterans",
    puzzleNumber: 426,
    words: [
      { word: "AIR", hint: "____ Force", revealedIndex: 0 },
      { word: "ARMY", hint: "Largest U.S. military branch", revealedIndex: 2 },
      { word: "NAVY", hint: "Sea-going military branch", revealedIndex: 3 },
      { word: "COAST", hint: "___ Guard", revealedIndex: 0 },
      { word: "MARINE", hint: "Corps member known as 'the few and the proud'", revealedIndex: 4 },
    ],
    funFact: "President Dwight D. Eisenhower officially signed legislation changing the name from Armistice Day to Veterans Day so it would honor veterans of all wars, not just World War I. 🎖️",
  },

  // =============================================
  // INDEX 347 - Shows November 12, 2026 at 7 PM
  // =============================================
  {
    category: "Chicken Soup for the Soul",
    puzzleNumber: 427,
    words: [
      { word: "HOPE", hint: "Optimistic expectation", revealedIndex: 0 },
      { word: "TRUST", hint: "Confidence in another", revealedIndex: 2 },
      { word: "WARMTH", hint: "Cozy, comforting feeling", revealedIndex: 3 },
      { word: "COMFORT", hint: "Soothing relief", revealedIndex: 0 },
      { word: "INSPIRES", hint: "Uplifts and motivates", revealedIndex: 4 },
    ],
    funFact: "The very first book, Chicken Soup for the Soul: 101 Stories to Open the Heart and Rekindle the Spirit, was launched in 1993 by motivational speakers Jack Canfield and Mark Victor Hansen. New York publishers rejected it dozens of times before Health Communications, Inc. (HCI) published it. 🍲",
  },

  // =============================================
  // INDEX 348 - Shows November 13, 2026 at 7 PM
  // =============================================
  {
    category: "The Lion King",
    puzzleNumber: 428,
    words: [
      { word: "NALA", hint: "Simba's childhood friend and queen", revealedIndex: 0 },
      { word: "SIMBA", hint: "The lion cub who would be king", revealedIndex: 2 },
      { word: "HAKUNA", hint: "___ Matata, no worries!", revealedIndex: 3 },
      { word: "MUSICAL", hint: "Broadway adaptation type", revealedIndex: 0 },
      { word: "ENSEMBLE", hint: "Full cast performing together", revealedIndex: 4 },
    ],
    funFact: "Disney executives treated The Lion King as a lower-priority side project while their top artists worked on Pocahontas, not realizing it would become a massive blockbuster. 🦁",
  },

  // =============================================
  // INDEX 349 - Shows November 14, 2026 at 7 PM
  // =============================================
  {
    category: "Guacamole",
    puzzleNumber: 429,
    words: [
      { word: "DIP", hint: "Scoop it up with a chip", revealedIndex: 0 },
      { word: "HASS", hint: "Most popular avocado variety", revealedIndex: 2 },
      { word: "SPICY", hint: "Adds a jalapeño kick", revealedIndex: 3 },
      { word: "RECIPE", hint: "Ingredient instructions", revealedIndex: 0 },
      { word: "AVOCADO", hint: "The main ingredient", revealedIndex: 4 },
    ],
    funFact: "Most modern guacamole is made from Hass avocados, a variety trademarked in 1935 by a California postal worker named Rudolph Hass. 🥑",
  },

  // =============================================
  // INDEX 350 - Shows November 15, 2026 at 7 PM
  // =============================================
  {
    category: "I Love to Write",
    puzzleNumber: 430,
    words: [
      { word: "POEM", hint: "Verses with rhythm or rhyme", revealedIndex: 0 },
      { word: "STORY", hint: "Tale with a beginning and end", revealedIndex: 2 },
      { word: "PENCIL", hint: "Graphite writing tool", revealedIndex: 3 },
      { word: "JOURNAL", hint: "Personal daily record", revealedIndex: 0 },
      { word: "NOTEBOOK", hint: "Bound pages for writing", revealedIndex: 4 },
    ],
    funFact: "Founded by author John Riddle in 2002, I Love to Write Day was created to encourage people of all ages to put pen to paper, write stories, poems, or letters, and build stronger communication skills. ✍️",
  },

  // =============================================
  // INDEX 351 - Shows November 16, 2026 at 7 PM
  // =============================================
  {
    category: "Indiana",
    puzzleNumber: 431,
    words: [
      { word: "CORN", hint: "Major Midwest crop", revealedIndex: 0 },
      { word: "STONE", hint: "Indiana limestone is famous _____", revealedIndex: 2 },
      { word: "RACING", hint: "Sport at the Indy 500", revealedIndex: 3 },
      { word: "HOOSIER", hint: "Nickname for an Indiana native", revealedIndex: 0 },
      { word: "SPEEDWAY", hint: "Indianapolis Motor ___", revealedIndex: 4 },
    ],
    funFact: "Mount Baldy at the Indiana Dunes National Park is a 'living' dune that shifts and moves about four feet every year under the power of the wind. 🌽",
  },

  // =============================================
  // INDEX 352 - Shows November 17, 2026 at 7 PM
  // =============================================
  {
    category: "Bread",
    puzzleNumber: 432,
    words: [
      { word: "LOAF", hint: "One whole shaped bake", revealedIndex: 0 },
      { word: "BAKED", hint: "Cooked in the oven", revealedIndex: 2 },
      { word: "BUTTER", hint: "Classic spread", revealedIndex: 3 },
      { word: "SCRATCH", hint: "Made from ___, using basic ingredients", revealedIndex: 0 },
      { word: "HOMEMADE", hint: "Not store-bought", revealedIndex: 4 },
    ],
    funFact: "Bread actually goes stale up to six times faster inside a refrigerator than it does stored at room temperature in a paper bag or bread box. 🍞",
  },

  // =============================================
  // INDEX 353 - Shows November 18, 2026 at 7 PM
  // =============================================
  {
    category: "Apple Cider",
    puzzleNumber: 433,
    words: [
      { word: "WARM", hint: "Best served hot on a chilly day", revealedIndex: 0 },
      { word: "SWEET", hint: "Sugary flavor", revealedIndex: 2 },
      { word: "SPICED", hint: "Mulled with cinnamon and cloves", revealedIndex: 3 },
      { word: "WASSAIL", hint: "Traditional hot spiced holiday drink", revealedIndex: 0 },
      { word: "BEVERAGE", hint: "Something to drink", revealedIndex: 4 },
    ],
    funFact: "It takes about 36 apples (roughly 30 to 40 pieces of fruit) to press a single gallon of apple cider. 🍎",
  },

  // =============================================
  // INDEX 354 - Shows November 19, 2026 at 7 PM
  // =============================================
  {
    category: "Carbonated Beverage",
    puzzleNumber: 434,
    words: [
      { word: "POP", hint: "Midwestern word for soda", revealedIndex: 0 },
      { word: "COKE", hint: "Famous red-labeled cola", revealedIndex: 2 },
      { word: "PEPSI", hint: "Coke's biggest rival", revealedIndex: 3 },
      { word: "BUBBLY", hint: "Full of fizz", revealedIndex: 0 },
      { word: "SPARKLE", hint: "Fizz and shimmer", revealedIndex: 4 },
    ],
    funFact: "Created in 1885, Dr Pepper is widely recognized as the oldest major manufactured carbonated soft drink in America, predating Coca-Cola by one year. 🥤",
  },

  // =============================================
  // INDEX 355 - Shows November 20, 2026 at 7 PM
  // =============================================
  {
    category: "A Charlie Brown Thanksgiving",
    puzzleNumber: 435,
    words: [
      { word: "PING", hint: "_____ Pong table used for the feast", revealedIndex: 0 },
      { word: "TOAST", hint: "Charlie Brown's dinner bread", revealedIndex: 2 },
      { word: "SCREAM", hint: "Charlie Brown's cry of anguish", revealedIndex: 3 },
      { word: "POPCORN", hint: "Snack served at the quirky feast", revealedIndex: 0 },
      { word: "PRETZELS", hint: "Salty twisted snack on the menu", revealedIndex: 4 },
    ],
    funFact: "A Charlie Brown Thanksgiving premiered on TV on November 20, 1973, famous for its quirky toast-and-popcorn dinner feast. 🍿",
  },

  // =============================================
  // INDEX 356 - Shows November 21, 2026 at 7 PM
  // =============================================
  {
    category: "Rocky",
    puzzleNumber: 436,
    words: [
      { word: "GOAL", hint: "Something to aim for", revealedIndex: 0 },
      { word: "GONNA", hint: "'_____ Fly Now' theme song", revealedIndex: 2 },
      { word: "BOXING", hint: "Sport of the film", revealedIndex: 3 },
      { word: "WRITTEN", hint: "_____ by Sylvester Stallone in 3 days", revealedIndex: 0 },
      { word: "DISTANCE", hint: "Going the ___, a personal goal", revealedIndex: 4 },
    ],
    funFact: "The iconic boxing film Rocky starring Sylvester Stallone debuted in New York City on November 21, 1976. Stallone wrote the original screenplay in just three days after being inspired by the 1975 boxing match between Muhammad Ali and Chuck Wepner. 🥊",
  },

  // =============================================
  // INDEX 357 - Shows November 22, 2026 at 7 PM
  // =============================================
  {
    category: "Cranberry",
    puzzleNumber: 437,
    words: [
      { word: "CAN", hint: "Jellied sauce often comes in this", revealedIndex: 0 },
      { word: "TART", hint: "Sharp, puckery flavor", revealedIndex: 2 },
      { word: "FRUIT", hint: "Berry, botanically speaking", revealedIndex: 3 },
      { word: "BOUNCE", hint: "What ripe ones do like a rubber ball", revealedIndex: 0 },
      { word: "VIBRANT", hint: "Bright ruby-red color", revealedIndex: 4 },
    ],
    funFact: "Ripe, high-quality cranberries have an internal air pocket that makes them bounce like a rubber ball. 🍒",
  },

  // =============================================
  // INDEX 358 - Shows November 23, 2026 at 7 PM
  // =============================================
  {
    category: "Jukebox",
    puzzleNumber: 438,
    words: [
      { word: "HITS", hint: "Popular songs on the playlist", revealedIndex: 0 },
      { word: "JOINT", hint: "Establishment known as a juke ____", revealedIndex: 2 },
      { word: "NICKEL", hint: "Five-cent coin that once played a song", revealedIndex: 3 },
      { word: "PRESLEY", hint: "The 'Hound Dog' singer", revealedIndex: 0 },
      { word: "NUMBERED", hint: "Selection buttons come labeled this way", revealedIndex: 4 },
    ],
    funFact: "'Hound Dog' by Elvis Presley (1956) is the most-played jukebox single in history. 🎶",
  },
    // =============================================
  // INDEX 359 - Shows November 24, 2026 at 7 PM
  // =============================================
  {
    category: "Unique Talent",
    puzzleNumber: 439,
    words: [
      { word: "GIFT", hint: "A natural talent you're born with", revealedIndex: 0 },
      { word: "SKILL", hint: "Ability gained through practice", revealedIndex: 2 },
      { word: "FLAIR", hint: "A stylish, natural knack", revealedIndex: 3 },
      { word: "ABILITY", hint: "The power to do something well", revealedIndex: 0 },
      { word: "PRACTICE", hint: "Repeated effort that sharpens a talent", revealedIndex: 4 },
    ],
    funFact: "Unique talents are often described as a knack, aptitude, and X-factor, while real-world examples range from reading two pages at once to detecting diseases by scent. 🌟",
  },

  // =============================================
  // INDEX 360 - Shows November 25, 2026 at 7 PM
  // =============================================
  {
    category: "Blasé",
    puzzleNumber: 440,
    words: [
      { word: "BACK", hint: "Laid ____", revealedIndex: 0 },
      { word: "SHRUG", hint: "____ off", revealedIndex: 2 },
      { word: "APATHY", hint: "Lack of interest or enthusiasm", revealedIndex: 3 },
      { word: "RELAXED", hint: "Calm and unbothered", revealedIndex: 0 },
      { word: "WHATEVER", hint: "A casual 'I don't care' response", revealedIndex: 4 },
    ],
    funFact: "Remember: you are not supposed to be blasé about important things like birthdays, coffee restocking, car payments, 401(k)s, or fun word games. 😎",
  },

  // =============================================
  // INDEX 361 - Shows November 26, 2026 at 7 PM
  // =============================================
  {
    category: "Thanksgiving",
    puzzleNumber: 441,
    words: [
      { word: "BUSH", hint: "President who formally established the annual turkey-pardon tradition in 1989", revealedIndex: 0 },
      { word: "FELIX", hint: "___ the Cat was the first giant helium balloon in the Macy's Thanksgiving Day Parade in 1927", revealedIndex: 2 },
      { word: "BOUNCE", hint: "A fresh, ripe cranberry will naturally ____ like a small rubber ball", revealedIndex: 3 },
      { word: "HARVEST", hint: "Autumn gathering of crops", revealedIndex: 0 },
      { word: "WISHBONE", hint: "Pull it apart and make a wish", revealedIndex: 4 },
    ],
    funFact: "The 1621 harvest celebration between the Pilgrims and the Wampanoag lasted three days, featured seafood, venison, and fowl, and did not include turkey or pumpkin pie. 🍗",
  },

  // =============================================
  // INDEX 362 - Shows November 27, 2026 at 7 PM
  // =============================================
  {
    category: "Black Friday",
    puzzleNumber: 442,
    words: [
      { word: "GAME", hint: "College and pro teams play one this weekend", revealedIndex: 0 },
      { word: "CROWD", hint: "Stores having sales attract a big one", revealedIndex: 2 },
      { word: "NATIVE", hint: "___ American Heritage Day", revealedIndex: 3 },
      { word: "BARGAIN", hint: "Sales online and in stores", revealedIndex: 0 },
      { word: "DECORATE", hint: "Many start putting up holiday trees and lights", revealedIndex: 4 },
    ],
    funFact: "The phrase 'Black Friday' originally referred to a financial panic caused by a crash in the U.S. gold market in 1869, long before it meant shopping. 🛍️",
  },

  // =============================================
  // INDEX 363 - Shows November 28, 2026 at 7 PM
  // =============================================
  {
    category: "French Toast",
    puzzleNumber: 443,
    words: [
      { word: "EGGS", hint: "Beaten with milk for the custard dip", revealedIndex: 0 },
      { word: "STALE", hint: "Day-old bread works best", revealedIndex: 2 },
      { word: "RECIPE", hint: "Cooking instructions", revealedIndex: 3 },
      { word: "DRIZZLE", hint: "Pour syrup over the top", revealedIndex: 0 },
      { word: "LEFTOVER", hint: "A great way to use up extra bread", revealedIndex: 4 },
    ],
    funFact: "The term 'French toast' first appeared in print in America in 1871, likely named to sound refined rather than indicating a French origin. 🍞",
  },

  // =============================================
  // INDEX 364 - Shows November 29, 2026 at 7 PM
  // =============================================
  {
    category: "Lemon Pie",
    puzzleNumber: 444,
    words: [
      { word: "TART", hint: "Sour and puckery", revealedIndex: 0 },
      { word: "SLICE", hint: "One wedge of pie", revealedIndex: 2 },
      { word: "CREAMY", hint: "Smooth, rich filling", revealedIndex: 3 },
      { word: "WHIPPED", hint: "____ cream topping", revealedIndex: 0 },
      { word: "MERINGUE", hint: "Fluffy toasted egg-white topping", revealedIndex: 4 },
    ],
    funFact: "In the early 1930s, Borden launched a famous 'Magic Lemon Cream Pie' recipe using sweetened condensed milk. Food historians theorize this quick shortcut recipe inspired the creation of Florida Key Lime Pie. 🍋",
  },

  // =============================================
  // INDEX 365 - Shows November 30, 2026 at 7 PM
  // =============================================
  {
    category: "Mason Jar",
    puzzleNumber: 445,
    words: [
      { word: "BALL", hint: "Famous jar brand", revealedIndex: 0 },
      { word: "FIRST", hint: "Earliest, as in the original screw-top jar", revealedIndex: 2 },
      { word: "GASKET", hint: "Rubber seal ring", revealedIndex: 3 },
      { word: "CANNING", hint: "Preserving fruits and vegetables", revealedIndex: 0 },
      { word: "THREADED", hint: "Screw-top lid design", revealedIndex: 4 },
    ],
    funFact: "Rare upside-down Ball jars (designed to rest on their lids) or unusual colors like cobalt blue, amber, and amethyst can fetch up to $1,000 among collectors. 🫙",
  },

  // =============================================
  // INDEX 366 - Shows December 1, 2026 at 7 PM
  // =============================================
  {
    category: "Countdown",
    puzzleNumber: 446,
    words: [
      { word: "DATE", hint: "A day on the calendar", revealedIndex: 0 },
      { word: "TREAT", hint: "A little surprise behind each door", revealedIndex: 2 },
      { word: "ADVENT", hint: "___ calendar", revealedIndex: 3 },
      { word: "HOLIDAY", hint: "Festive season", revealedIndex: 0 },
      { word: "CALENDAR", hint: "Counts down the days to Christmas", revealedIndex: 4 },
    ],
    funFact: "American popularity of the advent calendar exploded in 1954 after a newspaper photo was published showing President Dwight D. Eisenhower's grandchildren opening one. 🎄",
  },

  // =============================================
  // INDEX 367 - Shows December 2, 2026 at 7 PM
  // =============================================
  {
    category: "Fritter",
    puzzleNumber: 447,
    words: [
      { word: "FRIED", hint: "Cooked in hot oil", revealedIndex: 0 },
      { word: "DOUGH", hint: "Thick batter-like mixture", revealedIndex: 2 },
      { word: "APPLE", hint: "Popular fruit fritter", revealedIndex: 3 },
      { word: "SWEET", hint: "Dusted with sugar", revealedIndex: 0 },
      { word: "SAVORY", hint: "Corn or shrimp variety, not sugary", revealedIndex: 4 },
    ],
    funFact: "Portuguese sailors brought a vegetable-and-shrimp deep-frying technique to Japan in the 16th century, which eventually evolved into modern tempura. 🍎",
  },

  // =============================================
  // INDEX 368 - Shows December 3, 2026 at 7 PM
  // =============================================
  {
    category: "Handmade Gifts",
    puzzleNumber: 448,
    words: [
      { word: "KNIT", hint: "Make a scarf with needles", revealedIndex: 0 },
      { word: "QUILT", hint: "Stitched blanket of fabric patches", revealedIndex: 2 },
      { word: "SEWING", hint: "Needle and thread craft", revealedIndex: 3 },
      { word: "CROCHET", hint: "Make loops with a single hook", revealedIndex: 0 },
      { word: "MACRAME", hint: "Knotted cord craft", revealedIndex: 4 },
    ],
    funFact: "Crocheting with black yarn is notoriously difficult. Crafters often joke that it feels like stitching together a shadow. Receiving a handmade black-yarn item means you are truly cherished. 🧶",
  },

  // =============================================
  // INDEX 369 - Shows December 4, 2026 at 7 PM
  // =============================================
  {
    category: "Sweater Vest",
    puzzleNumber: 449,
    words: [
      { word: "KNIT", hint: "How the garment is made", revealedIndex: 0 },
      { word: "LAYER", hint: "Wear it over a shirt", revealedIndex: 2 },
      { word: "WARMTH", hint: "Cozy benefit", revealedIndex: 3 },
      { word: "FASHION", hint: "Preppy style trend", revealedIndex: 0 },
      { word: "ATHLETIC", hint: "Sporty, like the team that inspired the first one", revealedIndex: 4 },
    ],
    funFact: "Fourteen members of the University of Michigan football team chopped the sleeves off their wool sweaters in 1907 to create an early version of the garment with an embroidered 'M'. 🧥",
  },

  // =============================================
  // INDEX 370 - Shows December 5, 2026 at 7 PM
  // =============================================
  {
    category: "Ninja",
    puzzleNumber: 450,
    words: [
      { word: "FILM", hint: "Action movie genre", revealedIndex: 0 },
      { word: "SPIES", hint: "Covert operatives", revealedIndex: 2 },
      { word: "MARTIAL", hint: "___ arts training", revealedIndex: 3 },
      { word: "THEATER", hint: "Where you might watch a ninja movie", revealedIndex: 0 },
      { word: "STEALTHY", hint: "Silent and unseen", revealedIndex: 4 },
    ],
    funFact: "In feudal Japan, ninjas functioned primarily as covert operatives, scouts, and intelligence gatherers for military commanders rather than open-field combatants. 🥷",
  },

  // =============================================
  // INDEX 371 - Shows December 6, 2026 at 7 PM
  // =============================================
  {
    category: "Microwave",
    puzzleNumber: 451,
    words: [
      { word: "OVEN", hint: "Kitchen heating appliance", revealedIndex: 0 },
      { word: "TABLE", hint: "Turn___, the rotating plate", revealedIndex: 2 },
      { word: "DINNER", hint: "Quick TV ___ meal", revealedIndex: 3 },
      { word: "POPCORN", hint: "A button found on many microwaves", revealedIndex: 0 },
      { word: "LEFTOVER", hint: "Reheat last night's meal", revealedIndex: 4 },
    ],
    funFact: "Microwaving a damp kitchen sponge for 1 to 2 minutes kills roughly 99% of bacteria. 🍿",
  },

  // =============================================
  // INDEX 372 - Shows December 7, 2026 at 7 PM
  // =============================================
  {
    category: "Letter Writing",
    puzzleNumber: 452,
    words: [
      { word: "NOTE", hint: "Short written message", revealedIndex: 0 },
      { word: "HELLO", hint: "Common opening greeting", revealedIndex: 2 },
      { word: "SPECIAL", hint: "Make it feel ___ and personal", revealedIndex: 3 },
      { word: "JOTTING", hint: "Quickly writing something down", revealedIndex: 0 },
      { word: "GREETING", hint: "Opening words of a letter", revealedIndex: 4 },
    ],
    funFact: "For a long time, paper was so expensive that people saved money by skipping envelopes entirely. Instead, they folded the letter itself into a clever packet and sealed it with wax. 📬",
  },

  // =============================================
  // INDEX 373 - Shows December 8, 2026 at 7 PM
  // =============================================
  {
    category: "Time Travel",
    puzzleNumber: 453,
    words: [
      { word: "PAST", hint: "Where history lies", revealedIndex: 0 },
      { word: "VISIT", hint: "Drop in on another era", revealedIndex: 2 },
      { word: "FUTURE", hint: "What's yet to come", revealedIndex: 3 },
      { word: "PRESENT", hint: "Right now", revealedIndex: 0 },
      { word: "TRAVELER", hint: "One who journeys through time", revealedIndex: 4 },
    ],
    funFact: "Clocks on airplanes and satellites actually tick at a different speed than clocks on Earth due to Albert Einstein's theory of relativity. ⏳",
  },

  // =============================================
  // INDEX 374 - Shows December 9, 2026 at 7 PM
  // =============================================
  {
    category: "Pastry",
    puzzleNumber: 454,
    words: [
      { word: "TART", hint: "Open-faced fruit pastry", revealedIndex: 0 },
      { word: "PASTE", hint: "Almond ___ filling", revealedIndex: 2 },
      { word: "ECLAIR", hint: "Chocolate-topped, cream-filled treat", revealedIndex: 3 },
      { word: "BAKLAVA", hint: "Layered phyllo with honey and nuts", revealedIndex: 0 },
      { word: "BAKERIES", hint: "Where pastries are made and sold", revealedIndex: 4 },
    ],
    funFact: "The French word éclair translates to 'flash of lightning'. The pastry earned its name either because its glaze shines in the light or because people eat them in a flash. 🥐",
  },

  // =============================================
  // INDEX 375 - Shows December 10, 2026 at 7 PM
  // =============================================
  {
    category: "Nobel Prize",
    puzzleNumber: 455,
    words: [
      { word: "OSLO", hint: "Norwegian city where the peace prize is presented", revealedIndex: 0 },
      { word: "FIFTY", hint: "Number of years nominations are kept secret", revealedIndex: 2 },
      { word: "FAMILY", hint: "The Curie ___ has won five prizes", revealedIndex: 3 },
      { word: "CEREMONY", hint: "Formal event where prizes are presented", revealedIndex: 0 },
      { word: "DYNAMITE", hint: "Explosive invented by Alfred Nobel", revealedIndex: 4 },
    ],
    funFact: "Since 1901, the Nobel Prizes have been presented to Nobel Prize laureates at ceremonies on 10 December, the anniversary of Alfred Nobel's death. 🏆",
  },

  // =============================================
  // INDEX 376 - Shows December 11, 2026 at 7 PM
  // =============================================
  {
    category: "Mountains",
    puzzleNumber: 456,
    words: [
      { word: "PEAK", hint: "The top point", revealedIndex: 0 },
      { word: "RIDGE", hint: "Long, narrow crest", revealedIndex: 2 },
      { word: "SUMMIT", hint: "The very top", revealedIndex: 3 },
      { word: "EVEREST", hint: "Tallest mountain above sea level", revealedIndex: 0 },
      { word: "FOOTHILL", hint: "Low hill at the base of a mountain", revealedIndex: 4 },
    ],
    funFact: "The longest mountain range on Earth is the Mid-Ocean Ridge. It stretches over 40,000 miles around the globe, with about 90 percent of it hidden beneath the ocean. ⛰️",
  },

  // =============================================
  // INDEX 377 - Shows December 12, 2026 at 7 PM
  // =============================================
  {
    category: "Gingerbread",
    puzzleNumber: 457,
    words: [
      { word: "ICED", hint: "Decorated with frosting", revealedIndex: 0 },
      { word: "HOUSE", hint: "Candy-covered holiday home", revealedIndex: 2 },
      { word: "SPICED", hint: "Flavored with ginger and cinnamon", revealedIndex: 3 },
      { word: "CARVING", hint: "Cutting designs from rolled dough", revealedIndex: 0 },
      { word: "MOLASSES", hint: "Dark syrup that gives the deep flavor", revealedIndex: 4 },
    ],
    funFact: "Queen Elizabeth I is credited with popularizing human-shaped gingerbread figures by having bakers craft cookies that resembled visiting dignitaries. 🍪",
  },

  // =============================================
  // INDEX 378 - Shows December 13, 2026 at 7 PM
  // =============================================
  {
    category: "Violin",
    puzzleNumber: 458,
    words: [
      { word: "BOW", hint: "Horsehair stick used to play", revealedIndex: 0 },
      { word: "WOOD", hint: "What a violin is crafted from", revealedIndex: 2 },
      { word: "BRAIN", hint: "Playing uses motor and memory skills in the ___", revealedIndex: 3 },
      { word: "MEMORY", hint: "Playing engages complex remembering", revealedIndex: 0 },
      { word: "WORKOUT", hint: "Playing can burn around 170 calories per hour", revealedIndex: 4 },
    ],
    funFact: "A standard violin is crafted from roughly 70 pieces of wood, and a bow typically holds 150 to 200 strands of horsehair. 🎻",
  },

    // =============================================
  // INDEX 379 - Shows December 14, 2026 at 7 PM
  // =============================================
  {
    category: "Alabama",
    puzzleNumber: 459,
    words: [
      { word: "ROLL", hint: "Roll Tide ___", revealedIndex: 0 },
      { word: "DIXIE", hint: "Heart of ___", revealedIndex: 2 },
      { word: "WEEVIL", hint: "Boll ___, the cotton pest honored with a monument", revealedIndex: 3 },
      { word: "HOLIDAY", hint: "Alabama was the first U.S. state to declare Christmas a ___ in 1836", revealedIndex: 0 },
      { word: "BALLPARK", hint: "Oldest professional baseball ___ in the U.S.", revealedIndex: 4 },
    ],
    funFact: "Huntsville played a central role in space exploration, including the development of the Saturn V rocket. 🚀",
  },

  // =============================================
  // INDEX 380 - Shows December 15, 2026 at 7 PM
  // =============================================
  {
    category: "Cat Herding",
    puzzleNumber: 460,
    words: [
      { word: "WILD", hint: "Untamed and unpredictable", revealedIndex: 0 },
      { word: "CHAOS", hint: "Total disorder", revealedIndex: 2 },
      { word: "CORRAL", hint: "Gather into one place", revealedIndex: 3 },
      { word: "WRANGLE", hint: "Round up with effort", revealedIndex: 0 },
      { word: "UNTANGLE", hint: "Sort out a big mess", revealedIndex: 4 },
    ],
    funFact: "National Cat Herders Day honors anyone who manages chaotic schedules, wild pets, or uncooperative groups with patience and humor. 🐈",
  },

  // =============================================
  // INDEX 381 - Shows December 16, 2026 at 7 PM
  // =============================================
  {
    category: "Chocolate Covered",
    puzzleNumber: 461,
    words: [
      { word: "NUTS", hint: "Peanuts or almonds in a chocolate coat", revealedIndex: 0 },
      { word: "FRUIT", hint: "Strawberries and raisins get dipped", revealedIndex: 2 },
      { word: "BONBON", hint: "Bite-sized filled candy", revealedIndex: 3 },
      { word: "TRUFFLE", hint: "Rich, round ganache treat", revealedIndex: 0 },
      { word: "CARAMELS", hint: "Gooey candies often dipped in chocolate", revealedIndex: 4 },
    ],
    funFact: "Chocolate-covered peanuts became a classic movie theater snack, with Goobers introduced in the U.S. in 1925. 🍫",
  },

  // =============================================
  // INDEX 382 - Shows December 17, 2026 at 7 PM
  // =============================================
  {
    category: "Maple Syrup",
    puzzleNumber: 462,
    words: [
      { word: "SAP", hint: "Liquid collected from the tree", revealedIndex: 0 },
      { word: "TREE", hint: "Where syrup begins", revealedIndex: 2 },
      { word: "AMBER", hint: "Golden-brown syrup color", revealedIndex: 3 },
      { word: "SPIGOT", hint: "Tap inserted into the trunk", revealedIndex: 0 },
      { word: "CENTURY", hint: "How long a healthy tree can yield sap", revealedIndex: 4 },
    ],
    funFact: "A sugar maple typically needs to be around 40 to 45 years old before it is tapped, and a healthy tree can yield sap for roughly a century. 🍁",
  },

  // =============================================
  // INDEX 383 - Shows December 18, 2026 at 7 PM
  // =============================================
  {
    category: "How the Grinch Stole Christmas",
    puzzleNumber: 463,
    words: [
      { word: "MAX", hint: "The Grinch's loyal dog", revealedIndex: 0 },
      { word: "MEAN", hint: "Mr. Grinch is a ___ one", revealedIndex: 2 },
      { word: "CINDY", hint: "___ Lou Who, the little girl who met the Grinch", revealedIndex: 3 },
      { word: "WHOVILLE", hint: "Home of the Whos down in the valley", revealedIndex: 0 },
      { word: "ENTIRELY", hint: "Loathe ___", revealedIndex: 4 },
    ],
    funFact: "In the 1957 book, the Grinch was black and white with pink eyes. Director Chuck Jones made him green in the 1966 TV special after repeatedly getting green rental cars in California. 🎄",
  },

  // =============================================
  // INDEX 384 - Shows December 19, 2026 at 7 PM
  // =============================================
  {
    category: "Evergreen",
    puzzleNumber: 464,
    words: [
      { word: "FIR", hint: "Popular Christmas tree with soft needles", revealedIndex: 0 },
      { word: "PINE", hint: "Needled tree with cones", revealedIndex: 2 },
      { word: "CEDAR", hint: "Fragrant wood used for chests", revealedIndex: 3 },
      { word: "SPRUCE", hint: "Tall conifer often found in forests", revealedIndex: 0 },
      { word: "CYPRESS", hint: "Evergreen common in swamps and landscapes", revealedIndex: 4 },
    ],
    funFact: "Evergreens don't keep the exact same needles forever; they shed older ones gradually year-round while growing new ones, keeping them green through every season. 🌲",
  },

  // =============================================
  // INDEX 385 - Shows December 20, 2026 at 7 PM
  // =============================================
  {
    category: "Go Caroling",
    puzzleNumber: 465,
    words: [
      { word: "NOEL", hint: "French word for Christmas", revealedIndex: 0 },
      { word: "GROUP", hint: "Friends gathered to sing together", revealedIndex: 2 },
      { word: "SPREAD", hint: "___ holiday cheer", revealedIndex: 3 },
      { word: "FESTIVE", hint: "Joyful and holiday-ready", revealedIndex: 0 },
      { word: "YULETIDE", hint: "Old-fashioned word for the Christmas season", revealedIndex: 4 },
    ],
    funFact: "Noel is a French word for Christmas that frequently appears in traditional carol lyrics and titles. 🔔",
  },

  // =============================================
  // INDEX 386 - Shows December 21, 2026 at 7 PM
  // =============================================
  {
    category: "Winter Solstice",
    puzzleNumber: 466,
    words: [
      { word: "TILT", hint: "Earth's axial ___, which causes the seasons", revealedIndex: 0 },
      { word: "STONE", hint: "___henge was built with alignments to the solstice sun", revealedIndex: 2 },
      { word: "SHADOW", hint: "Cast long across the ground at noon", revealedIndex: 3 },
      { word: "LONGEST", hint: "Shortest day and the ___ night of the year", revealedIndex: 0 },
      { word: "DROPPING", hint: "Temperatures keep doing this as summer and fall warmth fades", revealedIndex: 4 },
    ],
    funFact: "Because the sun sits at its lowest midday point in the sky, it casts the longest noontime shadows of the year. ❄️",
  },

  // =============================================
  // INDEX 387 - Shows December 22, 2026 at 7 PM
  // =============================================
  {
    category: "The Chipmunk Song",
    puzzleNumber: 467,
    words: [
      { word: "HIT", hint: "A chart-topping success", revealedIndex: 0 },
      { word: "LATE", hint: "Christmas, don't be ___", revealedIndex: 2 },
      { word: "SIMON", hint: "The chipmunk who wears glasses", revealedIndex: 3 },
      { word: "ALVIN", hint: "The mischievous chipmunk in the red sweater", revealedIndex: 0 },
      { word: "THEODORE", hint: "The sweet, chubby chipmunk", revealedIndex: 4 },
    ],
    funFact: "'The Chipmunk Song (Christmas Don't Be Late)' by Alvin and the Chipmunks reached #1 on the Billboard Hot 100 in 1958. 🐿️",
  },

  // =============================================
  // INDEX 388 - Shows December 23, 2026 at 7 PM
  // =============================================
  {
    category: "'Twas the Night Before Christmas",
    puzzleNumber: 468,
    words: [
      { word: "POEM", hint: "Verses with rhythm and rhyme", revealedIndex: 0 },
      { word: "VISIT", hint: "A ___ from St. Nicholas", revealedIndex: 2 },
      { word: "FLYING", hint: "Soaring through the sky", revealedIndex: 3 },
      { word: "REINDEER", hint: "Eight tiny ones pull the sleigh", revealedIndex: 0 },
      { word: "NICHOLAS", hint: "The jolly saint in the poem's title", revealedIndex: 4 },
    ],
    funFact: "On December 23, 1823, the poem 'A Visit from St. Nicholas' was published anonymously in a New York newspaper, forever shaping modern images of Santa Claus and his flying reindeer. 🎅",
  },

  // =============================================
  // INDEX 389 - Shows December 24, 2026 at 7 PM
  // =============================================
  {
    category: "Christmas Eve",
    puzzleNumber: 469,
    words: [
      { word: "ELF", hint: "Toymaking helper at the North Pole", revealedIndex: 0 },
      { word: "TREE", hint: "Decorated evergreen in the living room", revealedIndex: 2 },
      { word: "MAGIC", hint: "Enchantment in the air tonight", revealedIndex: 3 },
      { word: "SLEIGH", hint: "Santa's ride", revealedIndex: 0 },
      { word: "CHIMNEY", hint: "Santa's entrance", revealedIndex: 4 },
    ],
    funFact: "A common holiday calculation estimates Santa would need to visit about 822 homes per second, traveling roughly 650 miles per second, to make his rounds on Christmas Eve. 🛷",
  },

  // =============================================
  // INDEX 390 - Shows December 25, 2026 at 7 PM
  // =============================================
  {
    category: "Christmas Day",
    puzzleNumber: 470,
    words: [
      { word: "FUN", hint: "Joyful good times", revealedIndex: 0 },
      { word: "FOOD", hint: "Holiday meals and treats", revealedIndex: 2 },
      { word: "FEAST", hint: "A big celebratory meal", revealedIndex: 3 },
      { word: "COOKIE", hint: "Left out for Santa", revealedIndex: 0 },
      { word: "SPECIAL", hint: "Not ordinary, a day to remember", revealedIndex: 4 },
    ],
    funFact: "Before electric lights were introduced in 1882, people decorated trees with candles, popcorn, and fruit. 🎁",
  },

  // =============================================
  // INDEX 391 - Shows December 26, 2026 at 7 PM
  // =============================================
  {
    category: "Candy Cane",
    puzzleNumber: 471,
    words: [
      { word: "RED", hint: "Stripe color that pairs with white", revealedIndex: 0 },
      { word: "MINT", hint: "Peppermint flavor", revealedIndex: 2 },
      { word: "WHITE", hint: "Original plain color", revealedIndex: 3 },
      { word: "SUGARY", hint: "Very sweet", revealedIndex: 0 },
      { word: "REFRESH", hint: "What minty flavor does for your breath", revealedIndex: 4 },
    ],
    funFact: "Candy canes started out as plain, straight white sugar sticks, and legend says a German choirmaster bent them into shepherd's crooks around 1670 to keep fidgety kids quiet during long church services. 🍬",
  },

  // =============================================
  // INDEX 392 - Shows December 27, 2026 at 7 PM
  // =============================================
  {
    category: "Cut-Out Snowflakes",
    puzzleNumber: 472,
    words: [
      { word: "FOLD", hint: "Crease the paper over and over", revealedIndex: 0 },
      { word: "PAPER", hint: "What you snip into a snowflake", revealedIndex: 2 },
      { word: "SQUARE", hint: "Shape you start with before folding", revealedIndex: 3 },
      { word: "ORIGAMI", hint: "Japanese art of paper folding", revealedIndex: 0 },
      { word: "CRYSTALS", hint: "What real snowflakes are made of", revealedIndex: 4 },
    ],
    funFact: "Real snowflakes typically form with six-sided hexagonal symmetry, which is why paper snowflakes are folded to create matching sides. ✂️",
  },

  // =============================================
  // INDEX 393 - Shows December 28, 2026 at 7 PM
  // =============================================
  {
    category: "Card Playing",
    puzzleNumber: 473,
    words: [
      { word: "SUIT", hint: "Hearts, spades, clubs, or diamonds", revealedIndex: 0 },
      { word: "TRICK", hint: "A round won in bridge or spades", revealedIndex: 2 },
      { word: "DEALER", hint: "Person who hands out the cards", revealedIndex: 3 },
      { word: "SHUFFLE", hint: "Mix up the deck", revealedIndex: 0 },
      { word: "OVERHAND", hint: "A common style of shuffle", revealedIndex: 4 },
    ],
    funFact: "A standard 52-card deck mirrors a calendar year in popular lore: 52 cards for 52 weeks, 4 suits for 4 seasons, 13 ranks per suit for 13 weeks per season, and 12 court cards for 12 months. 🃏",
  },

  // =============================================
  // INDEX 394 - Shows December 29, 2026 at 7 PM
  // =============================================
  {
    category: "Tick Tock Day",
    puzzleNumber: 474,
    words: [
      { word: "END", hint: "Where the year is headed", revealedIndex: 0 },
      { word: "YEAR", hint: "Twelve months, almost over", revealedIndex: 2 },
      { word: "TASKS", hint: "Items on your to-do list", revealedIndex: 3 },
      { word: "FINISH", hint: "Wrap up before December 31", revealedIndex: 0 },
      { word: "DEADLINE", hint: "The date something must be done", revealedIndex: 4 },
    ],
    funFact: "There are just two days, 172,800 seconds, left in the year. Observances often highlight wrapping up charitable donations, using remaining Flexible Savings Account funds, and checking off personal goals before December 31. ⏰",
  },

    // =============================================
  // INDEX 396 - Shows December 30, 2026 at 7 PM
  // =============================================
  {
    category: "Resolution Planning",
    puzzleNumber: 475,
    words: [
      { word: "YEAR", hint: "Twelve months and a fresh start", revealedIndex: 0 },
      { word: "GOALS", hint: "Targets you set to achieve", revealedIndex: 2 },
      { word: "GROWTH", hint: "Improvement over time", revealedIndex: 3 },
      { word: "PERSONAL", hint: "Just for you, as in ___ development", revealedIndex: 0 },
      { word: "FINANCES", hint: "Money matters, the top 2027 resolution", revealedIndex: 4 },
    ],
    funFact: "In a late-2026 Forbes Health Survey looking ahead to 2027, improving finances topped the list for U.S. adults (28%), closely followed by losing weight (24%), getting better sleep (24%), improving mental health (20%), and fitness (19%). 🎯",
  },

  // =============================================
  // INDEX 397 - Shows December 31, 2026 at 7 PM
  // =============================================
  {
    category: "New Year's Eve",
    puzzleNumber: 476,
    words: [
      { word: "TIME", hint: "Counting down the last moments", revealedIndex: 0 },
      { word: "PARTY", hint: "Celebration with friends", revealedIndex: 2 },
      { word: "BUBBLY", hint: "Sparkling toast drink", revealedIndex: 3 },
      { word: "CONFETTI", hint: "Tiny paper pieces that rain down", revealedIndex: 0 },
      { word: "MIDNIGHT", hint: "When the ball drops", revealedIndex: 4 },
    ],
    funFact: "While 'Auld Lang Syne' was sung in the 1800s, bandleader Guy Lombardo made it a staple by playing it on a live radio broadcast at midnight on December 31, 1929. 🎆",
  },

  // =============================================
  // INDEX 398 - Shows January 1, 2027 at 7 PM
  // =============================================
  {
    category: "New Year's Day",
    puzzleNumber: 477,
    words: [
      { word: "AULD", hint: "___ Lang Syne", revealedIndex: 0 },
      { word: "TOAST", hint: "Raise a glass and say cheers", revealedIndex: 2 },
      { word: "SPORTS", hint: "Bowl games fill the TV today", revealedIndex: 3 },
      { word: "RESOLVE", hint: "Firm decision to change something", revealedIndex: 0 },
      { word: "STREAMER", hint: "Long paper party decoration", revealedIndex: 4 },
    ],
    funFact: "The very first Rose Bowl football game on January 1, 1902, was such a lopsided blowout that organizers canceled football for 14 years and replaced it with Roman-style chariot races. And another New Year's Day first: Letter Griddle launched January 1, 2026! Thank you, players, for making this a fun adventure! 🥞🎉",
  },

    // January 2, 2027
  {
    category: "Buffet 🍽️",
    puzzleNumber: 478,
    words: [
      { word: "DINE", hint: "To eat a meal, often somewhere nice", revealedIndex: 0 },
      { word: "BINGE", hint: "To do something, like watching shows or eating, far too much at once", revealedIndex: 2 },
      { word: "CHOICE", hint: "What a long table of dishes gives you plenty of", revealedIndex: 3 },
      { word: "BANQUET", hint: "A large, formal feast", revealedIndex: 0 },
      { word: "APPETITE", hint: "The hunger you bring to the table", revealedIndex: 4 }
    ],
    funFact: "In 18th-century France, a buffet was strictly the piece of furniture used to hold silver and plates, not the meal itself."
  },
  // January 3, 2027
  {
    category: "ZZZZZ 😴",
    puzzleNumber: 479,
    words: [
      { word: "CALM", hint: "Peaceful and relaxed", revealedIndex: 0 },
      { word: "COUCH", hint: "Where a lazy Sunday afternoon often happens", revealedIndex: 2 },
      { word: "CATNAP", hint: "A short, light sleep during the day", revealedIndex: 3 },
      { word: "FATIGUE", hint: "Extreme tiredness", revealedIndex: 0 },
      { word: "DOWNTIME", hint: "Time set aside to rest and do nothing in particular", revealedIndex: 4 }
    ],
    funFact: "Sea otters hold hands while floating on their backs to keep from drifting apart during a nap."
  },
  // January 4, 2027
  {
    category: "Nieces and Nephews 💛",
    puzzleNumber: 480,
    words: [
      { word: "NEPH", hint: "Modern slang, short for a sibling's son", revealedIndex: 0 },
      { word: "VISIT", hint: "What you do when you drop by to see family", revealedIndex: 2 },
      { word: "AUNTIE", hint: "Your parent's sister, with a sweet nickname", revealedIndex: 0 },
      { word: "HOLIDAY", hint: "A time when the whole family gathers", revealedIndex: 3 },
      { word: "BIRTHDAY", hint: "The day you get cake and presents from your favorite aunt or uncle", revealedIndex: 5 }
    ],
    funFact: "Donald Duck's mischievous triplet nephews are named Huey, Dewey, and Louie. Daisy Duck has matching triplet nieces named April, May, and June."
  },
  // January 5, 2027
  {
    category: "Birdwatching 🔭",
    puzzleNumber: 481,
    words: [
      { word: "CALL", hint: "The sound a bird makes to say hello or sound an alarm", revealedIndex: 0 },
      { word: "MIMIC", hint: "To copy a sound or movement exactly", revealedIndex: 3 },
      { word: "FEEDER", hint: "A backyard gadget filled with seed to attract visitors", revealedIndex: 0 },
      { word: "HABITAT", hint: "The natural home where a creature lives", revealedIndex: 3 },
      { word: "SONGBIRD", hint: "A feathered singer, like a robin or a wren", revealedIndex: 4 }
    ],
    funFact: "Birdwatchers often make a loud \"pish-pish-pish\" sound to mimic small birds' alarm calls, which tricks curious songbirds into popping out of dense bushes to investigate."
  },
  // January 6, 2027
  {
    category: "Shortbread 🍪",
    puzzleNumber: 482,
    words: [
      { word: "BAKE", hint: "To cook in the oven", revealedIndex: 0 },
      { word: "WAFER", hint: "A thin, crisp cookie or biscuit", revealedIndex: 2 },
      { word: "GOLDEN", hint: "The color you want on the edges of a good cookie", revealedIndex: 3 },
      { word: "CRUMBLY", hint: "Tender and likely to fall apart into little pieces", revealedIndex: 0 },
      { word: "SCOTTISH", hint: "From the country where this buttery treat began", revealedIndex: 4 }
    ],
    funFact: "In parts of Scotland, a decorated shortbread cake was traditionally broken over a new bride's head for good luck as she entered her new home for the first time."
  },
  // January 7, 2027
  {
    category: "Bobbleheads 🏆",
    puzzleNumber: 483,
    words: [
      { word: "DOLL", hint: "A toy figure shaped like a person", revealedIndex: 0 },
      { word: "PROMO", hint: "A giveaway at a ball game, short for promotion", revealedIndex: 2 },
      { word: "SPRING", hint: "The coiled piece that makes the head wobble", revealedIndex: 0 },
      { word: "REPLICA", hint: "A close copy of the real thing", revealedIndex: 3 },
      { word: "SOUVENIR", hint: "A keepsake you bring home from a trip or a game", revealedIndex: 4 }
    ],
    funFact: "In 1964, a set of Beatles bobbleheads became one of the most popular non-sports bobblehead collectibles of all time."
  },
  // January 8, 2027
  {
    category: "Argyle 🧦",
    puzzleNumber: 484,
    words: [
      { word: "KNIT", hint: "To make fabric by looping yarn with needles", revealedIndex: 0 },
      { word: "PLAID", hint: "Crisscrossing stripes, a cousin of this pattern", revealedIndex: 2 },
      { word: "PREPPY", hint: "A classic, polished school-days style", revealedIndex: 3 },
      { word: "DIAMOND", hint: "The repeating shape in this pattern", revealedIndex: 0 },
      { word: "CARDIGAN", hint: "A buttoned sweater, often worn over a collared shirt", revealedIndex: 4 }
    ],
    funFact: "The pattern comes from the tartan of Clan Campbell of Argyll in western Scotland, dating back to the 17th century."
  },
  // January 9, 2027
  {
    category: "Apricot 🍑",
    puzzleNumber: 485,
    words: [
      { word: "TREE", hint: "Where this orange fruit grows", revealedIndex: 0 },
      { word: "DRIED", hint: "How this fruit is often sold in snack packs", revealedIndex: 2 },
      { word: "NECTAR", hint: "A sweet, thick juice made from this fruit", revealedIndex: 3 },
      { word: "VITAMIN", hint: "This fruit is rich in the A kind", revealedIndex: 0 },
      { word: "PRESERVE", hint: "A jam-like spread, spooned onto toast or scones", revealedIndex: 4 }
    ],
    funFact: "Inside the hard inner stone of an apricot is an edible kernel that looks just like a tiny almond and is used to flavor amaretto liqueur and some marzipan."
  }
];

// ===========================================
// ROTATION FUNCTION - Uses Anchor Date System
// ===========================================
export function getTodaysPuzzle() {
  // Get current time in America/New_York timezone
  const now = new Date();
  const estTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/New_York' }));
  
  // Determine which "puzzle day" we're in
  // Puzzle drops at 7 PM and stays live until next 7 PM
  const hour = estTime.getHours();
  const puzzleDate = new Date(estTime);
  puzzleDate.setHours(19, 0, 0, 0); // Set to 7 PM
  
  if (hour < 19) {
    // Before 7 PM - still showing yesterday's puzzle
    puzzleDate.setDate(puzzleDate.getDate() - 1);
  }
  
  // Create anchor date in the same timezone-naive way
  // November 29, 2025 at 7 PM (when index 0 started)
  const anchorDate = new Date(2025, 10, 29, 19, 0, 0, 0); // Month is 0-indexed, so 10 = November
  
  // Calculate days since anchor date
  const msPerDay = 1000 * 60 * 60 * 24;
  const daysSinceAnchor = Math.round((puzzleDate - anchorDate) / msPerDay);
  
  // Calculate puzzle index (wrapping around the array)
  let puzzleIndex = daysSinceAnchor % puzzles.length;
  
  // Handle negative values (for dates before anchor - shouldn't happen in production)
  if (puzzleIndex < 0) {
    puzzleIndex += puzzles.length;
  }
  
  return puzzles[puzzleIndex];
}

export default puzzles;
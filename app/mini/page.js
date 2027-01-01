"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { X, HelpCircle, BarChart3 } from 'lucide-react';

// Mini puzzles drawn from existing Letter Griddle 5-letter words
// =============================================
// ACTIVE MINI PUZZLES - 20 fresh words
// From Letter Griddle puzzles #409-438 (Oct-Nov 2026 batch)
// =============================================

// Mini puzzles drawn from existing Letter Griddle 5-letter words
// =============================================
// ACTIVE MINI PUZZLES - 20 fresh words
// From Letter Griddle puzzles #409-438 (Oct-Nov 2026 batch)
// =============================================

// Mini puzzles drawn from existing Letter Griddle 5-letter words
// =============================================
// ACTIVE MINI PUZZLES - 22 fresh words
// From Letter Griddle puzzles #439-462, #472, #473, #477 (TOAST = New Year's Day, drops Jan 1) (Nov 2026 - Jan 1, 2027)
// =============================================

const miniPuzzles = [
  { word: "TOAST", category: "New Year's Day", hint: "Raise a glass and say cheers" },
  { word: "SKILL", category: "Unique Talent", hint: "Ability gained through practice" },
  { word: "FLAIR", category: "Unique Talent", hint: "A stylish, natural knack" },
  { word: "SHRUG", category: "Blasé", hint: "____ off" },
  { word: "CROWD", category: "Black Friday", hint: "Big group of shoppers" },
  { word: "STALE", category: "French Toast", hint: "Day-old bread works best" },
  { word: "SLICE", category: "Lemon Pie", hint: "One wedge of pie" },
  { word: "APPLE", category: "Fritter", hint: "Popular fruit fritter" },
  { word: "QUILT", category: "Handmade Gifts", hint: "Blanket stitched from fabric patches" },
  { word: "SPIES", category: "Ninja", hint: "Covert operatives" },
  { word: "TABLE", category: "Microwave", hint: "Turn___, the rotating plate" },
  { word: "HELLO", category: "Letter Writing", hint: "Common opening greeting" },
  { word: "VISIT", category: "Time Travel", hint: "Drop in on another era" },
  { word: "PASTE", category: "Pastry", hint: "Almond ___ filling" },
  { word: "FIFTY", category: "Nobel Prize", hint: "Years nominations are kept secret" },
  { word: "RIDGE", category: "Mountains", hint: "Long, narrow crest" },
  { word: "HOUSE", category: "Gingerbread", hint: "Candy-covered holiday home" },
  { word: "BRAIN", category: "Violin", hint: "Playing uses motor and memory skills in the ___" },
  { word: "DIXIE", category: "Alabama", hint: "Heart of ___" },
  { word: "CHAOS", category: "Cat Herding", hint: "Total disorder" },
  { word: "AMBER", category: "Maple Syrup", hint: "Golden-brown syrup color" },
  { word: "PAPER", category: "Cut-Out Snowflakes", hint: "What you snip into a snowflake" },
];

/*
// =============================================
// BENCHED MINI PUZZLES (formerly active)
// Uncomment and move above the closing ]; to restore
// =============================================

// --- Played Nov 18 2026 - Jan 2 2027 (45-word rotation) ---
  { word: "HAPPY", category: "New Year's Eve", hint: "Wish for the new year" },
  { word: "PLUSH", category: "Stuffed Animals", hint: "Soft fabric material" },
  { word: "EMAIL", category: "Internet", hint: "Electronic message" },
  { word: "WHITE", category: "Candy Corn", hint: "Top color of the candy" },
  { word: "PLANT", category: "Vegan", hint: "___ based diet" },
  { word: "RIVER", category: "Ohio", hint: "Ohio ___, southern border" },
  { word: "NEVER", category: "Cliché", hint: "Better late than this" },
  { word: "TOKEN", category: "Board Game", hint: "Metal playing piece" },
  { word: "TITLE", category: "Monopoly", hint: "___ Deed card" },
  { word: "THICK", category: "Cappuccino", hint: "Rich and dense foam texture" },
  { word: "CAJUN", category: "Louisiana", hint: "Spicy Acadian cuisine style" },
  { word: "COUNT", category: "Sesame Street", hint: "Vampire who loves numbers" },
  { word: "SIMBA", category: "The Lion King", hint: "The lion cub who would be king" },
  { word: "STORY", category: "Read and Write", hint: "Tale with a beginning and end" },
  { word: "STONE", category: "Indiana", hint: "Indiana limestone is famous _____" },
  { word: "PEPSI", category: "Carbonated Beverage", hint: "Coke's biggest rival" },
  { word: "GONNA", category: "Rocky", hint: "'_____ Fly Now' theme song" },
  { word: "JOINT", category: "Jukebox", hint: "Establishment known as a juke ____" },
  { word: "GOURD", category: "Pumpkins", hint: "Squash family relative" },
  { word: "HATCH", category: "Chicks", hint: "Get out of the egg" },
  { word: "ICING", category: "Cake", hint: "A sweet layer" },
  { word: "VIRUS", category: "Cold", hint: "Spreads from person to person" },
  { word: "TASTY", category: "Candy", hint: "Describes the treat's appeal" },
  { word: "BEANS", category: "Meatless", hint: "Plant-based protein source" },
  { word: "AKRON", category: "Ohio", hint: "Ohio city known for tires" },
  { word: "WORDS", category: "Cliché", hint: "What a cliché is made of" },
  { word: "HOTEL", category: "Monopoly Game", hint: "Upgrade from a house" },
  { word: "FOAMY", category: "Cappuccino", hint: "Frothy milk texture" },
  { word: "BAYOU", category: "Louisiana", hint: "Swampy Louisiana waterway" },
  { word: "ERNIE", category: "Sesame Street Character", hint: "Bert's best friend" },
  { word: "TIMON", category: "The Lion King", hint: "Simba's meerkat friend" },
  { word: "QUILL", category: "Writing", hint: "Old-fashioned feather pen" },
  { word: "RACER", category: "Indiana", hint: "Indy 500 competitor" },
  { word: "SODAS", category: "Carbonated Beverage", hint: "Fizzy drinks, plural" },
  { word: "PUNCH", category: "Boxing", hint: "A boxer's blow" },
  { word: "VINYL", category: "Top 40", hint: "Record material" },
  { word: "SQUID", category: "Sea Creature", hint: "Octopus's cephalopod cousin" },
  { word: "HONEY", category: "Pooh", hint: "Pooh's favorite snack" },
  { word: "RICKY", category: "Lucy Ricardo", hint: "Lucy's bandleader husband" },
  { word: "MARTY", category: "Back to the Future", hint: "The time-traveling teen protagonist" },
  { word: "BASES", category: "Baseball", hint: "Loaded when the count is full" },
  { word: "SPLIT", category: "Marathon", hint: "Time checkpoint during a race" },
  { word: "COINS", category: "Savings", hint: "Spare change you save" },
  { word: "GRADE", category: "Teachers", hint: "Score on an assignment" },
  { word: "LIKES", category: "Instagram", hint: "Tap to show appreciation for a post" },

// --- Set aside earlier (removed from the 45-word rotation; do not reuse) ---
  { word: "MOVIE", category: "Chucky", hint: "Child's Play film franchise" },
  { word: "TRICK", category: "Halloween", hint: "___ or treat!" },
  { word: "ADOPT", category: "Dogs and Cats", hint: "Give one a forever home" },
  { word: "WITCH", category: "Black Cat", hint: "Superstitious witch's companion" },
  { word: "FUZZY", category: "Stuffed Animals", hint: "Soft to the touch" },
  { word: "LAYER", category: "Cake", hint: "Frosting is in between" },
  { word: "FELIX", category: "Thanksgiving", hint: "___ the Cat, first giant parade balloon (1927)" },
// Also set aside earlier, not reused: GHOUL (Halloween), KNIFE (Chucky)

// --- Earlier benched words (v4 archive, unchanged) ---
  { word: "GRAVY", category: "Pot Pie", hint: "Rich savory sauce filling" },
  { word: "QUIET", category: "Good Neighbor", hint: "Respectful of others" },
  { word: "BIRCH", category: "Chewing Gum", hint: "Ancient tree bark variety" },
  { word: "PARTY", category: "Balloons", hint: "Celebratory occasion" },
  { word: "LINUS", category: "Peanuts", hint: "He carries a security blanket" },
  { word: "LOCAL", category: "Frugal Fun", hint: "Close to home activities" },
  { word: "CLASS", category: "Teachers", hint: "Group of students" },
  { word: "PHOTO", category: "Instagram", hint: "Image shared on the app" },
  { word: "CARVE", category: "Pumpkin Seeds", hint: "Cut a pumpkin design" },
  { word: "THREE", category: "Octopus", hint: "Number of hearts" },
  { word: "EIGHT", category: "Octopus", hint: "Number of arms" },
  { word: "LAYER", category: "Angel Food Cake", hint: "Stack of cake tiers" },
  { word: "WATER", category: "Marathon", hint: "Essential hydration station" },
  { word: "HABIT", category: "Savings", hint: "Regular saving practice" },
  { word: "ROBIN", category: "Winnie-the-Pooh", hint: "Christopher ___, Pooh's best friend" },
  { word: "ETHEL", category: "I Love Lucy", hint: "Lucy's best friend and neighbor" },
  { word: "SLEEP", category: "Sloth", hint: "They do this up to 20 hours a day" },
  { word: "MOOSE", category: "Alaska", hint: "Largest member of the deer family" },
  { word: "CLOCK", category: "Back to the Future", hint: "One word of the Hill Valley landmark struck by lightning" },
  { word: "VIVID", category: "Vibrant Color", hint: "Intensely bright" },
  { word: "PINCH", category: "World Series", hint: "___ hit, batting in for another player" },

  { word: "NOVEL", category: "Read a Book", hint: "Long-form fiction" },
  { word: "SPOCK", category: "Star Trek", hint: "Logical Vulcan officer" },
  { word: "BLOCK", category: "Sudoku", hint: "3x3 mini section" },
  { word: "QUICK", category: "TV Dinner", hint: "Fast and convenient" },
  { word: "SCORE", category: "Video Games", hint: "Track your points" },
  { word: "LUCKY", category: "Fortune Cookies", hint: "Numbers on the slip" },
  { word: "MIAMI", category: "The Golden Girls", hint: "Florida city setting" },
  { word: "SPACE", category: "Peanut", hint: "An astronaut took a peanut to the moon" },
  { word: "AROMA", category: "Play-Doh", hint: "Distinctive nostalgic smell" },
  { word: "FIRST", category: "Rice Krispies Treats", hint: "The recipe was ___ printed on Kellogg's boxes in 1941" },
  { word: "MATEY", category: "Pirates", hint: "Friendly pirate address" },
  { word: "NIGHT", category: "Earth, Wind, and Fire", hint: "21st ___ of September" },

  { word: "COLOR", category: "Chameleon", hint: "What they change" },
  { word: "BUMPY", category: "Roller Coaster", hint: "Rough and jolting ride" },
  { word: "ONION", category: "Fajitas", hint: "Caramelized veggie topping" },
  { word: "PLANE", category: "Aviation", hint: "Flying machine" },
  { word: "ALOHA", category: "Hawaiian Shirt", hint: "Hawaiian greeting on the shirt tag" },
  { word: "MAGIC", category: "Tooth Fairy", hint: "Enchanting fairy power" },
  { word: "COAST", category: "Amelia Earhart", hint: "_____-to-coast journey" },
  { word: "GORGE", category: "United States National Parks", hint: "Deep narrow canyon" },
  { word: "WOMEN", category: "Equality", hint: "Who gained voting rights" },
  { word: "GHOST", category: "St. Augustine, Florida", hint: "Famous haunted tours" },
  { word: "SAUCE", category: "Chop Suey", hint: "Soy _____" },
  { word: "GIANT", category: "Whale Sharks", hint: "Enormous in size" },
  { word: "SEEDS", category: "Trail Mix", hint: "Sunflower or pumpkin additions" },
  { word: "MONTH", category: "No Rhyme and No Reason", hint: "30 or 31 days" },
  { word: "PEARL", category: "Earrings", hint: "Classic elegant gem" },
  { word: "TOWER", category: "Skyscraper", hint: "Tall structure" },

  { word: "CRUST", category: "Bread", hint: "The golden outer layer of a baked loaf" },
  { word: "SOLVE", category: "Detective", hint: "To find the answer to a mystery or problem" },
  { word: "CLOUD", category: "Skygazing", hint: "A white or gray mass floating in the sky" },
  { word: "CANOE", category: "Lake", hint: "A narrow boat you paddle through the water" },
  { word: "FRUIT", category: "Pie", hint: "A sweet filling made from apples, berries, or cherries" },
  { word: "GRAZE", category: "Snacking", hint: "To eat small amounts throughout the day" },
  { word: "FUDGE", category: "Chocolate", hint: "A soft, dense confection often made with cocoa" },
  { word: "GAMES", category: "Tablet", hint: "Digital entertainment apps you play" },
  { word: "PRINT", category: "Artwork", hint: "A reproduction of an image on paper" },
  { word: "TRAIN", category: "Run", hint: "To practice and prepare for a race" },
  { word: "CHAIR", category: "Furnishings", hint: "A seat with a back for one person" },
  { word: "DIVER", category: "Swimming", hint: "Someone who plunges headfirst into water" },
  { word: "GREEN", category: "Mardi Gras", hint: "One of the iconic colors representing faith" },
  { word: "FLICK", category: "Going to the Movies", hint: "A casual term for a film or movie" },
  { word: "POLAR", category: "Frozen", hint: "Relating to the icy regions near the North or South Pole" },
  { word: "STEEP", category: "Tea", hint: "To soak leaves in hot water to extract flavor" },
  { word: "HOBBY", category: "Crafting", hint: "A leisure activity done for enjoyment" },
  { word: "RURAL", category: "Farm", hint: "Relating to the countryside rather than the city" },
  { word: "SOLAR", category: "Sunny", hint: "Relating to or derived from the sun" },
  { word: "MOUSE", category: "Computer", hint: "A handheld device used to move a cursor" },
  { word: "BOOST", category: "Compliments", hint: "To lift up or increase confidence" },
  { word: "DUVET", category: "Cozy", hint: "Fluffy quilted bed covering" },
  { word: "BLISS", category: "Mood", hint: "Perfect happiness" },
  { word: "YACHT", category: "Travel", hint: "Luxury sailing vessel" },
  { word: "LATTE", category: "Drinks", hint: "Espresso drink with steamed milk" },
  { word: "TAPAS", category: "Foods", hint: "Small Spanish sharing plates" },
  { word: "REELS", category: "Apps", hint: "Short videos on Instagram and Facebook" },
  { word: "PLUTO", category: "Character", hint: "Mickey Mouse's lovable pet dog" },
  { word: "PRIZE", category: "Gameshow", hint: "Something won in a game or competition" },
  { word: "GLIDE", category: "Flying", hint: "To move smoothly through the air with little effort" },
  { word: "VISTA", category: "Travel", hint: "A beautiful scenic view" },
  { word: "QUIRK", category: "Unique", hint: "An unusual habit or trait" },
  { word: "STAFF", category: "Workplace", hint: "The employees who work at a company or organization" },
  { word: "METAL", category: "Sounds", hint: "Heavy rock genre featuring loud, distorted guitars and powerful drums" },
  { word: "THYME", category: "Spices", hint: "Fragrant herb with tiny leaves, often used in soups and roasts" },
  { word: "CRISP", category: "Air", hint: "Fresh and sharp, like air" },
  { word: "VIRAL", category: "Apps", hint: "When content spreads rapidly across the internet" },
  { word: "CABIN", category: "Woods", hint: "A small rustic dwelling made of logs" },
  { word: "LUNCH", category: "Brown Bag", hint: "A midday meal" },
  { word: "CRASH", category: "Asleep", hint: "To collapse into sleep from exhaustion" },
  { word: "PETAL", category: "Plant a Flower", hint: "A colorful part of a bloom" },
  { word: "RELAX", category: "Coffee Break", hint: "To rest and unwind" },
  { word: "WORRY", category: "Superstition", hint: "To feel anxious or uneasy" },
  { word: "CHEER", category: "Pep Rally", hint: "To shout encouragement and support" },
  { word: "PEACH", category: "Pie", hint: "A sweet summer fruit pie" },
  { word: "BREAK", category: "Vacation", hint: "A pause from work or routine" },
  { word: "BLEAT", category: "Lamb", hint: "The sound a lamb makes" },
  { word: "FETCH", category: "Puppy", hint: "A game of throwing and retrieving" },
  { word: "DRAMA", category: "Theatre", hint: "A serious or emotional performance" },
  { word: "MUSIC", category: "Dance", hint: "What dancers move to" },
  { word: "CYCLE", category: "Butterfly", hint: "A repeating pattern of changes" },
  { word: "PIECE", category: "Puzzles", hint: "One part of the whole" },
  { word: "WRITE", category: "Pencil", hint: "To put words on paper" },
  { word: "SPAIN", category: "Paella", hint: "Country where this dish originated" },
  { word: "CHEWY", category: "Oatmeal Cookie", hint: "Soft and easy to bite" },
  { word: "PHONE", category: "Selfie", hint: "The device most often used" },
  { word: "SCENT", category: "Perfume", hint: "A distinctive smell" },
  { word: "STAGE", category: "Shakespeare", hint: "Where actors perform" },
  { word: "CLOVE", category: "Garlic", hint: "One segment of the bulb" },
  { word: "SERVE", category: "Volunteers", hint: "To give your time and effort" },
  { word: "RELIC", category: "Antique", hint: "An object from the past" },
  { word: "WEDGE", category: "Golf", hint: "A club for short, high shots" },
  { word: "DWARF", category: "Stars", hint: "A small, dim type of star" },
  { word: "POINT", category: "Scrabble", hint: "The value of each letter" },
  { word: "AMUSE", category: "Laughter", hint: "To make someone smile" },
  { word: "READY", category: "Takeout", hint: "Prepared and waiting" },
  { word: "JEANS", category: "Friday", hint: "Casual pants often worn this day" },
  { word: "FIELD", category: "Kickball", hint: "The outdoor playing area" },
  { word: "PREEN", category: "Penguins", hint: "To groom feathers" },
  { word: "PLACE", category: "Getting Organized", hint: "A spot for everything" },
  { word: "POWER", category: "Superhero", hint: "A special ability" },
  { word: "VERSE", category: "Poetry", hint: "A line or stanza" },
  { word: "TIGER", category: "Animal Crackers", hint: "A striped big cat" },
  { word: "GRILL", category: "Barbecue", hint: "To cook over open flames" },
  { word: "STORM", category: "April Showers", hint: "A weather disturbance" },
  { word: "BREAD", category: "Hoagie", hint: "The base of any sandwich" },
  { word: "GREEK", category: "Iris", hint: "Named after a goddess from this culture" },
  { word: "OCEAN", category: "Shrimp", hint: "Where most shrimp live" },
  { word: "ALLOW", category: "Indulge", hint: "To permit yourself" },
  { word: "HONOR", category: "Cinco de Mayo", hint: "To show respect" },
  { word: "TREAT", category: "Nurse", hint: "To provide medical help" },
  { word: "POLKA", category: "Chicken Dance", hint: "A lively European dance style" },
  { word: "HEART", category: "Mothers Day", hint: "Symbol of love" },
  { word: "BERET", category: "Hat", hint: "A soft, round French cap" },
  { word: "GUIDE", category: "Museum", hint: "Someone who explains the displays" },
  { word: "ASSET", category: "Money Tips", hint: "Something of value you own" },
  { word: "DIARY", category: "Notebook", hint: "A personal daily record" },
  { word: "SHELL", category: "Turtles", hint: "The protective outer covering" },
  { word: "BRUSH", category: "Tap Dance", hint: "A sweeping foot movement" },
  { word: "PATTY", category: "Hamburger", hint: "The shaped meat portion" },
  { word: "MULCH", category: "Compost", hint: "Material spread around plants" },
  { word: "BLOOM", category: "Blueberry", hint: "The dusty coating on fresh ones" },
  { word: "REACH", category: "Teacher", hint: "To connect with students" },
  { word: "KOALA", category: "Australia", hint: "A tree-dwelling marsupial" },
  { word: "CHARM", category: "Bracelet", hint: "A small decorative pendant" },
  { word: "APHID", category: "Ladybug", hint: "A pest that ladybugs eat" },
  { word: "STOCK", category: "Pack Rat", hint: "To accumulate supplies" },
  { word: "SHADE", category: "Trees", hint: "Cool relief from sun" },
  { word: "CREAM", category: "Sunscreen", hint: "A thick lotion" },
  { word: "BRISK", category: "Mint", hint: "Sharp and invigorating" },
  { word: "FRESH", category: "Outdoors", hint: "Clean, unpolluted air" },
  { word: "STUDY", category: "Dinosaur", hint: "Paleontology research" },
  { word: "SPICY", category: "Rotisserie Chicken", hint: "Flavorful seasoning" },
  { word: "MARCH", category: "Graduation", hint: "Walk in ceremony" },
  { word: "BLINK", category: "Hug Your Cat", hint: "Slow eye gesture of trust" },
  { word: "NYLON", category: "Hot Air Balloon", hint: "Envelope fabric" },
  { word: "RETRO", category: "Drive-In Movies", hint: "Vintage nostalgia" },
  { word: "PAUSE", category: "VCR", hint: "Temporary halt" },
  { word: "BUDDY", category: "Friends", hint: "Informal pal" },
  { word: "DRAKE", category: "Ducks", hint: "A male duck" },
  { word: "SWEET", category: "Iced Tea", hint: "Sugary Southern style" },
  { word: "WHEEL", category: "Sewing Machine", hint: "Hand control dial" },
  { word: "HOIST", category: "Flags", hint: "Raise up a flagpole" },
  { word: "FLAKY", category: "Apple Strudel", hint: "Crispy layered pastry" },
  { word: "UNITY", category: "Juneteenth", hint: "Coming together" },
  { word: "DENSE", category: "Milkshakes", hint: "Thick consistency" },
  { word: "SALTY", category: "Onion Rings", hint: "Savory seasoning" },
  { word: "TRUST", category: "Public Service", hint: "Public confidence" },
  { word: "ABBEY", category: "The Beatles", hint: "___ Road studio" },
  { word: "KAYAK", category: "Canoe", hint: "Similar watercraft" },
  { word: "CHUNK", category: "Pineapple", hint: "Cut pieces" },
  { word: "LODGE", category: "Log Cabin", hint: "Wilderness shelter" },
  { word: "FOCUS", category: "Camera", hint: "Sharpness adjustment" },
  { word: "COMET", category: "Meteor", hint: "Similar space object" },
  { word: "SCOOP", category: "Ice Cream Treats", hint: "Round serving portion" },
  { word: "DRONE", category: "UFO", hint: "Unmanned aerial vehicle" },
  { word: "TANGY", category: "Barbecue Spareribs", hint: "Sharp, zesty flavor" },
  { word: "MANGO", category: "Tropical Fruit", hint: "Sweet tropical fruit with golden flesh" },
  { word: "SHORE", category: "Beaches", hint: "Where the land meets the sea" },
  { word: "SPARK", category: "Fireworks", hint: "Tiny flash of fire and light" },
  { word: "BALMY", category: "Summer Nights", hint: "Warm and pleasantly mild" },
  { word: "MOUNT", category: "Hiking", hint: "To climb up a steep hill or mountain" },
  { word: "SLIDE", category: "Water Parks", hint: "Slippery chute you zoom down into water" },
  { word: "SHAPE", category: "Sand Castles", hint: "The form or outline of your creation" },
  { word: "BAKED", category: "Apple Turnover", hint: "Oven cooked" },
  { word: "COCOA", category: "Chocolate Kisses", hint: "Chocolate base ingredient" },
  { word: "FRANK", category: "Tell the Truth", hint: "Open and honest" },
  { word: "WHOLE", category: "Almonds", hint: "Unsliced nut" },
  { word: "DOUGH", category: "Sugar Cookie", hint: "Unbaked mixture" },
  { word: "CHIPS", category: "French Fries", hint: "British name for fries" },
  { word: "NOBEL", category: "Malala", hint: "___ Peace Prize winner" },
  { word: "SWEAT", category: "Heat Wave", hint: "Body's cooling system" },
  { word: "FRIED", category: "Hushpuppies", hint: "Deep-cooked in oil" },
  { word: "BLACK", category: "Cherries", hint: "Dark sweet variety" },
  { word: "LUNAR", category: "Moon Day", hint: "Relating to the moon" },
  { word: "CANDY", category: "Junk", hint: "Sweet treat" },
  { word: "SUGAR", category: "Barbados", hint: "Barbados built its economy on this sweet crop" },
  { word: "SPICE", category: "India", hint: "India is the world's largest producer of these flavor-makers" },
  { word: "LARGE", category: "Sweden", hint: "Sweden is the third country in the EU by area" },
  { word: "CLIFF", category: "Norway", hint: "Dramatic rock face found along Norway's fjord edges" },
  { word: "TILES", category: "Portugal", hint: "Beautiful hand-painted azulejo ceramics cover Portuguese walls" },
  { word: "PASTA", category: "Italy", hint: "Italy has over 350 shapes of this beloved staple" },
  { word: "CREPE", category: "France", hint: "Thin French pancake, sweet or savory" },
  { word: "TOKYO", category: "Japan", hint: "Japan's bustling capital and the world's most populous city" },
  { word: "CAIRO", category: "Egypt", hint: "Egypt's ancient capital and the largest city in Africa" },
  { word: "CHIPS", category: "United Kingdom", hint: "The other half of Britain's most iconic takeaway dish" },
  { word: "CLIFF", category: "Ireland", hint: "The dramatic ___s of Moher rise 700 feet above the sea" },
  { word: "SYRUP", category: "Canada", hint: "Canada produces 70% of the world's maple version" },
  { word: "KOALA", category: "Australia", hint: "Marsupial that sleeps up to 22 hours a day in eucalyptus trees" },
  { word: "EAGLE", category: "United States", hint: "The bald version of this bird is America's national symbol" },
  { word: "SWING", category: "Hammock", hint: "Gentle back and forth motion" },
  { word: "CRACK", category: "Joke", hint: "Tell a joke" },
  { word: "PIPER", category: "Bagpipes", hint: "Bagpipe player" },
  { word: "TEETH", category: "Tigers", hint: "Powerful fangs" },
  { word: "BEACH", category: "Paperback Books", hint: "Perfect summer reading location" },
  { word: "TOAST", category: "Avocado", hint: "Trendy breakfast topping" },
  { word: "VIDEO", category: "MTV", hint: "___ Killed the Radio Star song" },
  { word: "CHILL", category: "Watermelon", hint: "Serve it cold" },
  { word: "GOOEY", category: "Chocolate Chip Cookies", hint: "Soft and melty center" },
  { word: "SAFER", category: "Traffic Light", hint: "More protected" },
  { word: "EXERT", category: "Farmworker Appreciation", hint: "Apply great effort" },
  { word: "ROAST", category: "S'mores", hint: "Cook over open flame" },
  { word: "DANCE", category: "Hip Hop", hint: "Movement to the music" },
  { word: "PEACE", category: "Middle Child", hint: "Keeping harmony" },
*/


// Generate decoy letters that aren't in the word
const generateDecoys = (word, count = 6) => {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const wordLetters = new Set(word.split(''));
  const available = alphabet.split('').filter(l => !wordLetters.has(l));
  const shuffled = available.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

// Get a random position that's NOT the correct position for the yellow letter
const getYellowPosition = (word, letterIndex) => {
  const positions = [0, 1, 2, 3, 4].filter(p => p !== letterIndex);
  return positions[Math.floor(Math.random() * positions.length)];
};

// Get puzzle number and index based on date
const getPuzzleInfo = () => {
  const now = new Date();
  const estTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/New_York' }));
  
  const hour = estTime.getHours();
  const minutes = estTime.getMinutes();
  const puzzleDate = new Date(estTime);
  
  if (hour < 19 || (hour === 19 && minutes < 15)) {
    puzzleDate.setDate(puzzleDate.getDate() - 1);
  }
  puzzleDate.setHours(19, 15, 0, 0);
  
  // Create anchor date in timezone-naive way
  // December 28, 2025 at 7:15 PM (when index 0 started)
  const anchorDate = new Date(2026, 2, 9, 19, 15, 0, 0); // March 9, 2026 // Month is 0-indexed, so 11 = December
  
  const daysSinceAnchor = Math.round((puzzleDate.getTime() - anchorDate.getTime()) / (1000 * 60 * 60 * 24));
  const ROTATION_OFFSET = 10; // keeps the new 22-word rotation starting with TOAST on Jan 1
const puzzleIndex = (((daysSinceAnchor + ROTATION_OFFSET) % miniPuzzles.length) + miniPuzzles.length) % miniPuzzles.length;
  const puzzleNumber = Math.max(1, daysSinceAnchor + 1);
  
  return { puzzleIndex, puzzleNumber };
};

const LetterGriddleMini = () => {
  const [hasMounted, setHasMounted] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
const [stats, setStats] = useState({
  puzzlesCompleted: 0,
  currentStreak: 0,
  maxStreak: 0,
  lastWonDate: null,
  winRate: 0,
  totalPlayed: 0,
  guessDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  plainStackWins: 0,
  syrupWins: 0
});
  const { puzzleIndex, puzzleNumber } = getPuzzleInfo();
  const puzzle = miniPuzzles[puzzleIndex];
  
  const [mode, setMode] = useState('plain');
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState(['', '', '', '', '']);
  const [gameStatus, setGameStatus] = useState('playing');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [puzzleFeedback, setPuzzleFeedback] = useState(null);
const [feedbackSent, setFeedbackSent] = useState(false);
  
  const [yellowLetter] = useState(() => {
    const seedIndex = puzzle.word.charCodeAt(0) % 5;
    const letter = puzzle.word[seedIndex];
    const wrongPosition = getYellowPosition(puzzle.word, seedIndex);
    return { letter, correctIndex: seedIndex, shownAt: wrongPosition };
  });

  const [letterPool] = useState(() => {
    const correctLetters = puzzle.word.split('');
    const decoys = generateDecoys(puzzle.word, 6);
    const allLetters = [...correctLetters, ...decoys];
    return allLetters.sort(() => Math.random() - 0.5);
  });

  const [shuffledPool, setShuffledPool] = useState(letterPool);
  const maxGuesses = 5;

  useEffect(() => {
  setHasMounted(true);
  try {
    const saved = localStorage.getItem('griddleMiniStats');
    if (saved) {
      setStats(JSON.parse(saved));
    }
  } catch (e) {
    console.error('Could not load mini stats', e);
  }
}, []);

  const handleLetterClick = useCallback((letter) => {
    if (gameStatus !== 'playing') return;
    
    setCurrentGuess(prev => {
      const emptyIndex = prev.findIndex(l => l === '');
      if (emptyIndex !== -1) {
        const newGuess = [...prev];
        newGuess[emptyIndex] = letter;
        return newGuess;
      }
      return prev;
    });
    setSelectedSlot(null);
  }, [gameStatus]);

  const handleSlotClick = (index) => {
    if (gameStatus !== 'playing') return;
    
    if (currentGuess[index]) {
      const newGuess = [...currentGuess];
      newGuess[index] = '';
      setCurrentGuess(newGuess);
      setSelectedSlot(null);
    } else {
      setSelectedSlot(selectedSlot === index ? null : index);
    }
  };

  const handleSubmit = useCallback(() => {
    if (currentGuess.some(l => l === '')) return;
    if (gameStatus !== 'playing') return;
    
    const guessWord = currentGuess.join('');
    const newGuess = {
      letters: [...currentGuess],
      result: currentGuess.map((letter, index) => {
        if (letter === puzzle.word[index]) return 'correct';
        if (puzzle.word.includes(letter)) return 'wrong-position';
        return 'not-in-word';
      })
    };
    
    const newGuesses = [...guesses, newGuess];
    setGuesses(newGuesses);
    
    if (guessWord === puzzle.word) {
      setGameStatus('won');
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);

      try {
        const saved = localStorage.getItem('griddleMiniStats');
        const currentStats = saved ? JSON.parse(saved) : {
          puzzlesCompleted: 0, currentStreak: 0, maxStreak: 0,
          lastWonDate: null, totalPlayed: 0,
          guessDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
          plainStackWins: 0, syrupWins: 0
        };

        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        const newStreak = currentStats.lastWonDate === yesterday || currentStats.lastWonDate === today
          ? currentStats.currentStreak + 1
          : 1;

        const finalGuessCount = newGuesses.length;
        const newDist = { ...currentStats.guessDistribution };
        newDist[finalGuessCount] = (newDist[finalGuessCount] || 0) + 1;

        const newStats = {
          ...currentStats,
          puzzlesCompleted: currentStats.puzzlesCompleted + 1,
          totalPlayed: currentStats.totalPlayed + 1,
          currentStreak: newStreak,
          maxStreak: Math.max(currentStats.maxStreak, newStreak),
          lastWonDate: today,
          guessDistribution: newDist,
          plainStackWins: mode === 'plain' ? currentStats.plainStackWins + 1 : currentStats.plainStackWins,
          syrupWins: mode === 'syrup' ? currentStats.syrupWins + 1 : currentStats.syrupWins
        };

        setStats(newStats);
        localStorage.setItem('griddleMiniStats', JSON.stringify(newStats));
      } catch (e) {
        console.error('Could not save mini stats', e);
      }
    } else if (newGuesses.length >= maxGuesses) {
      setGameStatus('lost');
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);
    }
    
    setCurrentGuess(['', '', '', '', '']);
    setSelectedSlot(null);
  }, [currentGuess, gameStatus, guesses, puzzle.word]);

  const handleClear = useCallback(() => {
    setCurrentGuess(['', '', '', '', '']);
    setSelectedSlot(null);
  }, []);

  const handleBackspace = useCallback(() => {
    setCurrentGuess(prev => {
      const newGuess = [...prev];
      for (let i = 4; i >= 0; i--) {
        if (newGuess[i] !== '') {
          newGuess[i] = '';
          break;
        }
      }
      return newGuess;
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameStatus !== 'playing') return;
      
      const key = e.key.toUpperCase();
      
      if (/^[A-Z]$/.test(key)) {
        if (letterPool.includes(key)) {
          handleLetterClick(key);
        }
      }
      else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      }
      else if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStatus, letterPool, handleLetterClick, handleBackspace, handleSubmit]);

  const handleShuffle = () => {
    setShuffledPool([...shuffledPool].sort(() => Math.random() - 0.5));
  };

  const generateShareText = () => {
    const modeText = mode === 'syrup' ? 'With Syrup 🍯' : 'Plain Stack 🥞';
    const won = gameStatus === 'won';
    
    const grid = guesses.map(guess => 
      guess.result.map(r => {
        if (r === 'correct') return '🟩';
        if (r === 'wrong-position') return '🟨';
        return '⬜';
      }).join('')
    ).join('\n');
    
    const pancakes = won 
      ? '🥞'.repeat(Math.max(1, 6 - guesses.length))
      : '🥞';
    
    const resultText = won 
      ? `Solved in ${guesses.length}/${maxGuesses}! ${pancakes}`
      : `Finished! ${pancakes}`;
    
    return `🍯 Letter Griddle Mini #${puzzleNumber} 🍯
${modeText}

${grid}

${resultText}

Play at lettergriddle.com/mini
More games: lettergriddle.com`
  };

  const handleShare = async () => {
  const shareText = generateShareText();

  if (navigator.share) {
    try {
      await navigator.share({
        text: shareText
      });
    } catch (err) {
      if (err.name !== 'AbortError') {
        copyToClipboard(shareText);
      }
    }
  } else {
    copyToClipboard(shareText);
  }
};

const handleFeedback = (emoji) => {
  if (feedbackSent) return;
  setPuzzleFeedback(emoji);
  setFeedbackSent(true);
  // Send to Google Forms
  const formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSeHo--3CyvRyNWRYzo9J6_srYUgOgle5QdC1rOexJKhaFJPuw/formResponse';
  const params = new URLSearchParams({
    'entry.1226112124': `Letter Griddle Mini - ${puzzleNumber}`,
    'entry.971793728': emoji
  });
  fetch(`${formUrl}?${params}`, {
    method: 'POST',
    mode: 'no-cors'
  }).catch(() => {});
};

const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  } catch (err) {
    console.error('Failed to copy:', err);
  }
};

  const getTileStyle = (result) => {
    switch (result) {
      case 'correct':
        return 'bg-gradient-to-br from-green-400 to-green-500 border-green-600 text-white';
      case 'wrong-position':
        return 'bg-gradient-to-br from-yellow-400 to-amber-500 border-amber-600 text-amber-900';
      case 'not-in-word':
        return 'bg-gradient-to-br from-gray-300 to-gray-400 border-gray-500 text-gray-700';
      default:
        return 'bg-white border-amber-300';
    }
  };

  if (!hasMounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-200 via-amber-300 to-yellow-700 p-4 flex items-center justify-center">
        <div className="text-amber-600 text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-200 via-amber-300 to-yellow-700 p-4 relative overflow-hidden">
      <div className="fixed top-4 left-4 text-4xl opacity-20">🍯</div>
      <div className="fixed top-4 right-4 text-4xl opacity-20">🥞</div>
      <div className="fixed bottom-4 left-4 text-4xl opacity-20">🧈</div>
      <div className="fixed bottom-4 right-4 text-4xl opacity-20">🍯</div>

      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 50 }).map((_, i) => {
            const emojis = ['🥞', '🍯', '🧈', '🍓', '☕', '✨'];
            const emoji = emojis[i % emojis.length];
            const left = (i * 7) % 100;
            
            return (
              <div
                key={i}
                className="absolute text-3xl"
                style={{
                  left: `${left}%`,
                  top: '-50px',
                  animation: `fall 3s ease-in ${(i % 10) * 0.1}s forwards`
                }}
              >
                {emoji}
              </div>
            );
          })}
        </div>
      )}

      <style>{`
  @keyframes fall {
    to {
      transform: translateY(100vh) rotate(360deg);
      opacity: 0;
    }
  }
  .modal-scroll::-webkit-scrollbar { width: 6px; }
  .modal-scroll::-webkit-scrollbar-track { background: #fef3c7; border-radius: 10px; }
  .modal-scroll::-webkit-scrollbar-thumb { background: #d97706; border-radius: 10px; }
  .modal-scroll::-webkit-scrollbar-thumb:hover { background: #b45309; }
  button {
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
  }
  
  div {
    -webkit-tap-highlight-color: transparent;
  }
`}</style>


      <div className="max-w-md mx-auto">
  {/* Header with home link */}
  <div className="flex justify-between items-center mb-2">
  <a
    href="https://lettergriddle.com"
    className="flex items-center gap-1 text-amber-700 hover:text-amber-900 transition-colors"
    title="Back to Letter Griddle Games"
  >
    <span className="text-xl">🥞</span>
    <span className="text-sm font-semibold" style={{fontFamily: 'Georgia, serif'}}>Letter Griddle Games</span>
  </a>
  <div className="flex items-center gap-2">
    <button
      onClick={() => setShowStatsModal(true)}
      className="flex items-center gap-1 text-amber-700 hover:text-amber-900 transition-colors"
      title="Your Stats"
    >
      <BarChart3 size={18} />
      <span className="text-sm font-semibold" style={{fontFamily: 'Georgia, serif'}}>Stats</span>
    </button>
    <button
      onClick={() => setShowHowToPlay(true)}
      className="flex items-center gap-1 text-amber-700 hover:text-amber-900 transition-colors"
      title="How to Play"
    >
      <HelpCircle size={18} />
      <span className="text-sm font-semibold" style={{fontFamily: 'Georgia, serif'}}>How to Play</span>
    </button>
  </div>
</div>
  
  <div className="text-center mb-4">
    <div className="text-5xl mb-2">🍯</div>
    <h1 className="text-3xl font-bold text-amber-800" style={{ fontFamily: 'Georgia, serif' }}>
      Letter Griddle Mini
    </h1>
          <p className="text-amber-600 text-sm mt-1">A bite-sized word puzzle • #{puzzleNumber}</p>
        </div>

        <div className="flex flex-col items-center mb-4">
          <div className="bg-amber-200 rounded-full p-1 flex shadow-inner">
            <button
  onClick={() => mode !== 'syrup' && setMode('plain')}
  disabled={mode === 'syrup'}
  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
    mode === 'plain'
      ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-md'
      : mode === 'syrup'
      ? 'text-amber-400 cursor-not-allowed'
      : 'text-amber-700 hover:text-amber-900'
  }`}
>
  🥞 Plain Stack
</button>
            <button
              onClick={() => setMode('syrup')}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                mode === 'syrup'
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-md'
                  : 'text-amber-700 hover:text-amber-900'
              }`}
            >
              🍯 With Syrup
            </button>
          </div>
          <p className="text-amber-700 text-sm mt-1">
            {mode === 'plain' ? 'Plain Stack is pure word deduction!' : 'Theme revealed along with an available hint'}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-4 border-2 border-amber-200">
          
          {mode === 'syrup' && (
            <div className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-xl p-3 mb-4 shadow-lg text-center">
              <p className="text-xs uppercase tracking-wider opacity-90">Today's Theme</p>
              <p className="text-lg font-bold" style={{ fontFamily: 'Georgia, serif' }}>
                {puzzle.category}
              </p>
            </div>
          )}

          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-4 mb-4 border-2 border-amber-200">
            <p className="text-center text-amber-700 text-sm mb-2 font-semibold">
              {puzzle.word.split('').filter(l => l === yellowLetter.letter).length > 1
                ? `This letter appears more than once in the word:`
                : `This letter is in the word, but NOT here:`}
            </p>
            <div className="flex justify-center gap-2">
              {[0, 1, 2, 3, 4].map((index) => (
                <div
                  key={index}
                  className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center text-lg font-bold ${
                    index === yellowLetter.shownAt
                      ? 'bg-gradient-to-br from-yellow-300 to-amber-400 border-amber-500 text-amber-900'
                      : 'bg-amber-50 border-amber-200 text-transparent'
                  }`}
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {index === yellowLetter.shownAt ? yellowLetter.letter : '•'}
                </div>
              ))}
            </div>
            {puzzle.word.split('').filter(l => l === yellowLetter.letter).length > 1 && (
              <p className="text-center text-amber-600 text-xs mt-2">
                It may appear in more than one spot!
              </p>
            )}
          </div>

          {guesses.length > 0 && (
            <div className="space-y-2 mb-4">
              {guesses.map((guess, guessIndex) => (
                <div key={guessIndex} className="flex justify-center gap-2">
                  {guess.letters.map((letter, letterIndex) => (
                    <div
                      key={letterIndex}
                      className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center text-xl font-bold shadow-md transition-all ${getTileStyle(guess.result[letterIndex])}`}
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      {letter}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {gameStatus === 'playing' && (
            <div className="mb-4">
              <p className="text-center text-amber-600 text-xs mb-2">
                Guess {guesses.length + 1} of {maxGuesses}
              </p>
              <div className="flex justify-center gap-2">
                {currentGuess.map((letter, index) => (
                  <div
                    key={index}
                    onClick={() => handleSlotClick(index)}
                    className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center text-xl font-bold cursor-pointer transition-all shadow-sm ${
                      selectedSlot === index
                        ? 'border-amber-500 bg-amber-100 ring-2 ring-amber-400'
                        : letter
                        ? 'border-amber-400 bg-gradient-to-br from-amber-100 to-yellow-100 text-amber-900'
                        : 'border-amber-300 bg-white hover:border-amber-400 hover:bg-amber-50'
                    }`}
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
            </div>
          )}

          {gameStatus === 'won' && (
            <div className="bg-gradient-to-r from-amber-100 to-yellow-100 border-2 border-amber-400 rounded-xl p-4 mb-4 text-center">
              <p className="text-2xl mb-2">🎉</p>
              <p className="text-amber-800 font-bold text-lg">Delicious!</p>
              <p className="text-amber-700 text-sm">
                You got it in {guesses.length} {guesses.length === 1 ? 'guess' : 'guesses'}!
              </p>
              <p className="text-2xl mt-2">{'🥞'.repeat(Math.max(1, 6 - guesses.length))}</p>
            {/* Puzzle Feedback */}
            <div className="mt-2">
              {!feedbackSent ? (
                <div>
                  <p className="text-xs text-amber-700 font-semibold mb-1">How was today's puzzle?</p>
                  <div className="flex justify-center gap-3">
                    {['😍', '😊', '😐', '😕'].map((emoji) => (
                      <button key={emoji} onClick={() => handleFeedback(emoji)} className="text-2xl hover:scale-125 transition-transform" title={emoji}>
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-amber-600 font-semibold">Thanks for the feedback! {puzzleFeedback}</p>
              )}
            </div>
          </div>
            
          )}

          {gameStatus === 'lost' && (
            <div className="bg-gradient-to-r from-amber-100 to-orange-100 border-2 border-amber-400 rounded-xl p-4 mb-4 text-center">
              <p className="text-2xl mb-2">🥞</p>
              <p className="text-amber-800 font-bold text-lg">Nice effort!</p>
              <p className="text-amber-700 text-sm">
                The word was: <span className="font-bold">{puzzle.word}</span>
              </p>
              <p className="text-amber-600 text-xs mt-2">Every puzzle makes you stronger! 💪</p>
            </div>
          )}

          {mode === 'syrup' && gameStatus === 'playing' && (
            <div className="text-center mb-4">
              <button
                onClick={() => setShowHint(!showHint)}
                className="text-amber-600 text-sm hover:text-amber-800 underline"
              >
                {showHint ? 'Hide hint' : 'Need a hint?'}
              </button>
              {showHint && (
                <div className="bg-amber-50 rounded-lg p-3 mt-2 border border-amber-200">
                  <p className="text-amber-800 text-sm">{puzzle.hint}</p>
                </div>
              )}
            </div>
          )}

          {gameStatus === 'playing' && (
            <div className="bg-gradient-to-br from-amber-700 to-amber-800 rounded-xl p-4 shadow-lg">
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="text-xl">🍳</span>
                <h3 className="text-amber-200 font-bold" style={{ fontFamily: 'Georgia, serif' }}>
                  Letter Griddle
                </h3>
                <span className="text-xl">🍳</span>
              </div>
              <div className="flex flex-wrap gap-2 justify-center mb-3 min-h-[88px]">
                {shuffledPool.map((letter, index) => (
                  <button
                    key={index}
                    onClick={() => handleLetterClick(letter)}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-300 to-amber-400 border-2 border-amber-500 text-amber-900 font-bold text-lg shadow-md hover:shadow-lg"
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    {letter}
                  </button>
                ))}
              </div>
              <div className="flex justify-center gap-2">
                <button
                  onClick={handleShuffle}
                  className="bg-amber-600 hover:bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold"
                >
                  Shuffle
                </button>
                <button
                  onClick={handleBackspace}
                  className="bg-amber-600 hover:bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold"
                >
                  ⌫ Back
                </button>
                <button
                  onClick={handleClear}
                  className="bg-amber-600 hover:bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold transition-all"
                >
                  ✕ Clear
                </button>
              </div>
              <p className="text-amber-300 text-xs text-center mt-2">
                You can also type on your keyboard!
              </p>
            </div>
          )}

          {gameStatus === 'playing' && (
            <button
              onClick={handleSubmit}
              disabled={currentGuess.some(l => l === '')}
              className={`w-full mt-4 py-3 rounded-full font-bold text-lg shadow-lg ${
                currentGuess.some(l => l === '')
                  ? 'bg-amber-200 text-amber-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white'
              }`}
            >
              Check Answer
            </button>
          )}

          {gameStatus !== 'playing' && (
            <div className="space-y-3">
              <button
                onClick={() => setShowShareModal(true)}
                className="w-full py-3 rounded-full font-bold text-lg shadow-lg bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white transition-all flex items-center justify-center gap-2"
              >
                Share Results
              </button>
              <div className="text-center">
                <p className="text-amber-600 text-sm mb-2">New puzzle daily at 7:15 PM EST!</p>
                <a 
                  href="https://lettergriddle.com" 
                  className="inline-block bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 text-white px-6 py-2 rounded-full font-bold shadow-lg transition-all"
                >
                  🥞 Play Letter Griddle
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 text-center text-amber-700 text-sm bg-amber-50 rounded-xl p-3 border border-amber-200">
  <p className="font-semibold mb-1">🍯 How to Play</p>
  <p>The yellow letter IS in the word, but NOT in that position.</p>
  <p>Use the letter griddle to guess the 5-letter word!</p>
  <p className="mt-2 text-xs text-amber-600">
    🟩 Correct spot • 🟨 Wrong spot • ⬜ Not in word
  </p>
  <p className="mt-1 text-xs text-amber-500">
    ⌨️ Type letters • Backspace to delete • Enter to submit
  </p>
  <div className="mt-2 pt-2 border-t border-amber-200 text-xs text-amber-600">
    <p className="font-semibold mb-1">🥞 Plain Stack vs 🍯 With Syrup</p>
    <p>Plain Stack is pure word deduction:  No hints, no theme.</p>
<p>Start with Plain Stack and switch to With Syrup anytime but once the syrup is poured, it can't be un-poured! 🍯</p>
  </div>
</div>

        <div className="text-center mt-4 text-sm text-amber-800 font-semibold">
          <p>Part of The Letter Griddle Games 🥞</p>
          <p className="mt-1">
            <a href="/privacy" className="hover:text-amber-900 underline">Privacy Policy</a>
{' | '}
<a href="/terms" className="hover:text-amber-900 underline">Terms of Service</a>
          </p>
        </div>
      </div>
    {showStatsModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{background: 'rgba(120, 60, 0, 0.45)'}} onClick={() => setShowStatsModal(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl relative max-h-[90vh] overflow-y-auto modal-scroll" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowStatsModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>

            <div className="text-center mb-4">
              <p className="text-3xl mb-2">📊</p>
              <h2 className="text-xl font-bold text-amber-800" style={{fontFamily: 'Georgia, serif'}}>Your Mini Stats</h2>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-amber-50 rounded-xl p-3 text-center">
                <div className="text-2xl font-bold text-amber-800">{stats.puzzlesCompleted}</div>
                <div className="text-xs text-amber-600 mt-1">Puzzles Won</div>
              </div>
              <div className="bg-amber-50 rounded-xl p-3 text-center">
                <div className="text-2xl font-bold text-amber-800">{stats.currentStreak}</div>
                <div className="text-xs text-amber-600 mt-1">Win Streak 🔥</div>
              </div>
              <div className="bg-amber-50 rounded-xl p-3 text-center">
                <div className="text-2xl font-bold text-amber-800">{stats.maxStreak}</div>
                <div className="text-xs text-amber-600 mt-1">Best Streak</div>
              </div>
              <div className="bg-amber-50 rounded-xl p-3 text-center">
                <div className="text-2xl font-bold text-amber-800">
                  {stats.totalPlayed > 0 ? Math.round((stats.puzzlesCompleted / stats.totalPlayed) * 100) : 0}%
                </div>
                <div className="text-xs text-amber-600 mt-1">Win Rate</div>
              </div>
            </div>

            <div className="bg-amber-50 rounded-xl p-3 mb-4">
              <p className="text-xs font-bold text-amber-700 mb-2 text-center">Guess Distribution</p>
              {[1, 2, 3, 4, 5].map(num => {
                const count = stats.guessDistribution?.[num] || 0;
                const max = Math.max(...Object.values(stats.guessDistribution || {}), 1);
                const width = Math.round((count / max) * 100);
                return (
                  <div key={num} className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-amber-700 w-3">{num}</span>
                    <div className="flex-1 bg-amber-200 rounded-full h-4 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full flex items-center justify-end pr-1 transition-all"
                        style={{width: `${width}%`, minWidth: count > 0 ? '1.5rem' : '0'}}
                      >
                        {count > 0 && <span className="text-white text-[10px] font-bold">{count}</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-amber-50 rounded-xl p-3 mb-4">
              <p className="text-xs font-bold text-amber-700 mb-2 text-center">Mode Preference</p>
              <div className="flex justify-around">
                <div className="text-center">
                  <div className="text-xl font-bold text-amber-800">{stats.plainStackWins}</div>
                  <div className="text-xs text-amber-600">🥞 Plain Stack</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-amber-800">{stats.syrupWins}</div>
                  <div className="text-xs text-amber-600">🍯 With Syrup</div>
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-gray-400">Stats saved locally on your device</p>
          </div>
        </div>
      )}
    {showHowToPlay && (
  <div
    className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{background: 'rgba(120, 60, 0, 0.45)'}}
    onClick={() => setShowHowToPlay(false)}
  >
    <div
      className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl relative max-h-[90vh] overflow-y-auto modal-scroll"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => setShowHowToPlay(false)}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
      >
        <X size={24} />
      </button>

      <div className="text-center mb-4">
        <p className="text-3xl mb-2">🍯</p>
        <h2 className="text-xl font-bold text-amber-800" style={{fontFamily: 'Georgia, serif'}}>
          How to Play
        </h2>
        <p className="text-amber-600 text-sm mt-1">Letter Griddle Mini</p>
      </div>

      {/* Yellow Letter Clue */}
      <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-4 mb-3 border border-amber-200">
        <p className="font-bold text-amber-800 mb-1" style={{fontFamily: 'Georgia, serif'}}>
          🟨 The Yellow Letter
        </p>
        <p className="text-amber-700 text-sm">
          Every puzzle starts with a clue of one letter shown in yellow. That letter <span className="font-bold">is</span> in the word, but <span className="font-bold">not</span> in the position shown. Use it to narrow down your guesses! Occasionally, a letter may appear more than once in the word; if so, the clue will let you know!
        </p>
      </div>

      {/* The Guessing */}
      <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-4 mb-3 border border-amber-200">
        <p className="font-bold text-amber-800 mb-1" style={{fontFamily: 'Georgia, serif'}}>
          🥞 Making Your Guess
        </p>
        <p className="text-amber-700 text-sm mb-2">
          Tap letters from the griddle to fill your 5-letter guess, then hit <span className="font-bold">Check Answer</span>. You have 5 guesses!
        </p>
        <div className="flex justify-center gap-3 text-sm">
          <span>🟩 Right spot</span>
          <span>🟨 Wrong spot</span>
          <span>⬜ Not in word</span>
        </div>
      </div>

      {/* Plain Stack vs With Syrup */}
      <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-4 mb-3 border border-amber-200">
        <p className="font-bold text-amber-800 mb-2" style={{fontFamily: 'Georgia, serif'}}>
          🥞 Plain Stack vs 🍯 With Syrup
        </p>
        <div className="text-amber-700 text-sm space-y-2">
          <p>
            <span className="font-bold">Plain Stack</span> is pure word deduction. No theme, no hints. Just you and the letters!
          </p>
          <p>
            <span className="font-bold">With Syrup</span> reveals today's theme and unlocks a hint if you need a nudge in the right direction.
          </p>
          <p className="text-amber-500 text-xs">
            Start with Plain Stack and switch to With Syrup anytime, but once the syrup is poured, it can't be un-poured! 🍯
          </p>
        </div>
      </div>

      {/* Keyboard tip */}
      <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-4 mb-4 border border-amber-200">
        <p className="font-bold text-amber-800 mb-1" style={{fontFamily: 'Georgia, serif'}}>
          ⌨️ Keyboard Shortcuts
        </p>
        <p className="text-amber-700 text-sm">
          Playing on desktop? Type your letters directly, use <span className="font-bold">Backspace</span> to delete, and hit <span className="font-bold">Enter</span> to submit your guess.
        </p>
      </div>

      <button
        onClick={() => setShowHowToPlay(false)}
        className="w-full py-3 rounded-full font-bold text-lg shadow-lg bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white transition-all"
        style={{fontFamily: 'Georgia, serif'}}
      >
        Let's Play! 🥞
      </button>
    </div>
  </div>
)}

      {showShareModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{background: 'rgba(120, 60, 0, 0.45)'}}
          onClick={() => setShowShareModal(false)}
        >
          <div 
            className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowShareModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
            
            <div className="text-center mb-4">
              <p className="text-3xl mb-2">🍯</p>
              <h2 className="text-xl font-bold text-amber-800" style={{ fontFamily: 'Georgia, serif' }}>
                Share Your Results!
              </h2>
            </div>
            
            <div className="bg-amber-50 rounded-xl p-4 mb-4 font-mono text-sm whitespace-pre-wrap text-amber-900 border border-amber-200">
              {generateShareText()}
            </div>
            
            <button
              onClick={handleShare}
              className="w-full py-3 rounded-full font-bold text-lg shadow-lg bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white transition-all"
            >
              {shareCopied ? '✓ Copied!' : 'Copy to Clipboard'}
            </button>
            
            <button
              onClick={() => setShowShareModal(false)}
              className="w-full mt-2 py-2 text-amber-600 hover:text-amber-800 text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LetterGriddleMini;
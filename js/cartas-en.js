/* Baralho em inglês (Nope!). Não é tradução do português: são cartas que fazem sentido pra quem joga em inglês.
   Mesmo formato de cartas.js:  Palavra | cinco palavras proibidas, da mais forte pra mais fraca | três dicas dos robôs */
(() => {
globalThis.NP.poeBaralhos('en', {
food: { nome: 'Food and drinks', cor: '#ff7a59', cartas: `
Pizza|cheese,slice,pepperoni,Italy,dough|it shows up at your door in a square box;pineapple on it starts wars;ninja turtles live on this stuff
Hamburger|beef,bun,McDonald's,patty,grill|the clown sells billions of them;comes with fries and a drink;you need both hands and a napkin
Sushi|raw,fish,rice,Japan,roll|the green stuff on the side will make you cry;you eat it with two little sticks;it rides around on a conveyor belt
Taco|Mexico,shell,Tuesday,tortilla,salsa|it falls apart on the first bite;you tilt your head sideways to eat it;there is a whole bell of these
Popcorn|movie,kernel,butter,microwave,snack|there is always a bit stuck in your teeth;it jumps around when it gets hot;a giant bucket of it costs more than the ticket
Pancake|breakfast,syrup,flat,flip,stack|you toss it in the air and hope;the first one always comes out ugly;round and golden with a square of butter on top
Ice cream|cold,cone,scoop,vanilla,dessert|a truck plays a creepy song to sell it;eat it fast or it runs down your arm;best cure for a breakup, straight from the tub
Coffee|caffeine,mug,morning,espresso,Starbucks|do not talk to me before I have had mine;they always spell your name wrong on it;black, or with two sugars
Hot dog|sausage,bun,mustard,ketchup,baseball|nobody really wants to know what is in it;there is a contest to eat dozens in ten minutes;a street cart in New York sells it
Spaghetti|pasta,Italian,noodle,sauce,meatball|two pups shared a plate in an alley and kissed;never wear a white shirt with it;you twirl it with a fork
Donut|hole,glazed,police,Homer Simpson,ring|the middle is missing;comes a dozen to a pink box;sprinkles on top and jelly inside
Chocolate|cocoa,sweet,candy,Willy Wonka,bar|life is like a box of these;dogs should never eat it;Switzerland and Belgium brag about theirs
Cheese|mouse,milk,cheddar,yellow,pizza|say it and smile for the camera;the Swiss kind is full of holes;the stinkier it is, the more it costs
Banana|yellow,monkey,peel,fruit,split|cartoon characters always slip on it;Minions go crazy for these;it comes in its own wrapper
Pineapple|SpongeBob,Hawaii,fruit,spiky,tropical|it wears a green crown;someone lives in one under the sea;it bites your tongue back
Watermelon|seeds,red,summer,fruit,picnic|heavy green ball with stripes;you spit part of it out;you knock on it to see if it is ready
Avocado|guacamole,toast,green,pit,millennial|ripe for about ten minutes and then it is over;the reason you cannot afford a house;looks like a pear with bumpy skin
Onion|cry,layers,rings,chop,smell|ogres are like this;hold the breath mints after this one;it hides its true self under many coats
Garlic|vampire,bread,clove,smell,breath|Dracula runs from it;you break a piece off the bulb and crush it;no kissing after dinner
Egg|chicken,shell,omelet,breakfast,yolk|which came first?;Humpty Dumpty was one;you can have it scrambled or sunny side up
Bacon|pig,breakfast,strips,crispy,sizzle|even some vegetarians dream about it;Kevin has it as a last name;the smell wakes up the whole house
Sandwich|bread,slice,lunch,ham,Subway|an earl invented it so he could keep playing cards;someone always wants the crust cut off;Joey does not share this
Soup|bowl,spoon,hot,broth,chicken|there is a fly in it, waiter!;what you eat when you have a cold;Andy Warhol painted cans of it
Salad|lettuce,healthy,dressing,vegetable,green|what you order when you feel guilty;Caesar has one named after him;you do not win friends with this
Ketchup|tomato,red,bottle,fries,Heinz|you hit the bottom and nothing comes out, then everything does;stage blood on a low budget;kids put it on absolutely everything
Peanut butter|jelly,spread,sandwich,nut,jar|it sticks to the roof of your mouth;comes smooth or crunchy;give some to a dog and watch the tongue go
Honey|bee,sweet,hive,sticky,Pooh|a bear with no pants loves it;also what you call your sweetheart;it never spoils, not even in a pharaoh's tomb
Cookie|chocolate chip,bake,Oreo,milk,monster|a website keeps asking if you accept one;a blue puppet eats them with crumbs flying;girl scouts ring your doorbell to sell these
Birthday cake|candle,party,wish,frosting,slice|everyone sings and you do not know where to look;you blow all over it and people still eat it;it says your name in icing
Milkshake|straw,thick,vanilla,diner,blend|mine brings all the boys to the yard;two people share it in old movies;your cheeks hurt when you try to sip it
Beer|alcohol,drunk,bottle,Germany,foam|Homer keeps the fridge full of Duff;October has a whole festival for it;it makes a dad's belly round
Wine|grape,red,bottle,glass,alcohol|gets better with age, unlike me;people sniff it and say it has notes of oak;you need a corkscrew
Lemonade|lemon,stand,sour,summer,squeeze|a kid's first business on the sidewalk;what to make when life is hard on you;Beyoncé named an album after it
French fries|potato,ketchup,McDonald's,salt,burger|they are always better from someone else's plate;Belgium swears it invented them;the last ones at the bottom of the bag are the best
Barbecue|grill,meat,smoke,sauce,ribs|dad in a funny apron guards the fire;every neighbor suddenly shows up;Texas takes this very seriously
Chewing gum|bubble,mint,sticky,blow,flavor|there is always some under the school desk;swallow it and it stays seven years, they say;do not step on it on the sidewalk
` },
animals: { nome: 'Animal kingdom', cor: '#7bc950', cartas: `
Dog|bark,puppy,pet,best friend,bone|he ate my homework;goes crazy when you grab the leash;who is a good boy?
Cat|meow,kitten,whiskers,litter,pet|knocks your glass off the table while looking at you;has nine lives;always lands on its feet
Elephant|trunk,big,tusk,Dumbo,ears|there is one in the room and nobody mentions it;never forgets a face;scared of mice in the cartoons
Giraffe|neck,tall,spots,long,Africa|needs the world's biggest scarf;eats straight from the treetops;could look into a second floor window
Penguin|ice,Antarctica,tuxedo,bird,waddle|always dressed for a wedding;the dads keep the egg warm on their toes;four of them escaped from the zoo in Madagascar
Shark|fin,teeth,Jaws,ocean,attack|two notes on a cello mean it is close;the baby one has a very annoying song;you are going to need a bigger boat
Kangaroo|Australia,pouch,hop,jump,joey|carries the baby in a built-in pocket;could beat you in a boxing match;its tail works like a third leg
Koala|Australia,eucalyptus,bear,tree,cuddly|sleeps about twenty hours a day;fluffy gray ears and a big black nose;hugs a trunk like it is Monday morning
Panda|China,bamboo,black and white,bear,endangered|looks like it has two black eyes;does kung fu at the movies;spends the whole day chewing sticks
Lion|roar,king,mane,Simba,jungle|MGM movies start with one;the ladies do all the hunting;the boss of the savanna has great hair
Zebra|stripes,horse,black and white,Africa,crossing|looks like it escaped from prison;Marty from Madagascar;last word in many alphabet books
Monkey|banana,ape,chimp,swing,climb|you would hire a thousand of them to type Shakespeare;one hung out with Ross on Friends;see no evil, hear no evil
Cow|milk,moo,farm,beef,grass|jumped over the moon in the rhyme;sacred in India;has four stomachs and zero hurry
Pig|bacon,mud,oink,pink,farm|three of them built houses;your savings go into a china one;Babe wanted to herd sheep
Chicken|egg,rooster,cluck,wings,KFC|why did it cross the road?;what you call someone who is scared;everything tastes like it
Duck|quack,pond,Donald,bill,feather|a yellow rubber one lives in the bathtub;if it walks like one and talks like one...;tape has a name that sounds just like it
Horse|ride,gallop,saddle,cowboy,pony|a long face walks into a bar;the Greeks built a wooden one as a gift;I am so hungry I could eat one
Unicorn|horn,magic,rainbow,horse,fantasy|Scotland's national animal, believe it or not;every little girl's party has one;a startup worth a billion
Owl|night,hoot,wise,Hogwarts,bird|can turn its head almost all the way around;Harry's mail carrier;how many licks to the center of a lollipop?
Parrot|talk,repeat,pirate,feathers,Polly|rides on the shoulder of a man with a hook;never tell it your secrets;wants a cracker
Flamingo|pink,leg,bird,Florida,shrimp|the plastic one stands on the neighbor's lawn;looks like it is doing yoga all day;gets its color from its lunch
Bat|vampire,Bruce Wayne,cave,night,wings|sleeps upside down;blind as one of these;Halloween decoration that flies
Bee|honey,sting,hive,buzz,flower|has a queen but no king;Jerry Seinfeld played one in a cartoon;busy as one of these
Butterfly|caterpillar,wings,cocoon,fly,monarch|you feel some in your stomach before a date;flaps in Brazil and causes a storm in Texas;teenage makeover champion of nature
Spider|web,eight,legs,Peter Parker,creepy|the itsy bitsy one went up the water spout;Charlotte could write;you see it, you blink, and now it is gone
Snake|slither,venom,bite,hiss,python|talked Eve into the apple;Indiana Jones hates them;the old Nokia phone had a game with one
Frog|jump,prince,green,Kermit,pond|kiss it and see what happens;Miss Piggy's true love;you get one in your throat before a speech
Turtle|shell,slow,ninja,sea,Michelangelo|beat a rabbit in a race;Mario stomps on them;carries its house everywhere
Crocodile|alligator,teeth,Australia,swamp,reptile|its tears are fake;swallowed the clock that scares Captain Hook;looks like a log until it is too late
Dolphin|Flipper,ocean,smart,jump,mammal|sleeps with half of its brain at a time;Miami's football team;always seems to be smiling
Octopus|eight,tentacles,ink,arms,squid|Paul predicted the World Cup results;would be great at playing the drums;squeezes through tiny holes and escapes the tank
Crab|claw,beach,sideways,pinch,shell|SpongeBob's greedy boss is one;moves like it is avoiding an ex;Sebastian sings under the sea
Mosquito|bite,itch,blood,buzz,malaria|the world's most annoying sound at 3 a.m.;you slap your own face because of it;leaves a red bump as a souvenir
Cockroach|bug,kitchen,gross,insect,survive|you turn on the light and it runs;it would make it through a nuclear war;the slipper is the weapon of choice
Sloth|slow,lazy,tree,hang,sleep|works at the DMV in Zootopia;moss grows on it because it hardly moves;one of the seven deadly sins
Skunk|stink,spray,black and white,smell,stripe|Pepé Le Pew;if it lifts its tail, run;tomato juice bath afterwards
` },
places: { nome: 'Places', cor: '#3aa7ff', cartas: `
Beach|sand,ocean,waves,sunscreen,swim|you come home and find part of it in your shoes;seagulls steal your lunch there;Baywatch was filmed on one
Airport|plane,fly,gate,luggage,terminal|take off your shoes and your belt;a sandwich costs twenty dollars;every romantic comedy ends with someone running through it
Hospital|doctor,nurse,sick,emergency,ambulance|the gown is open at the back;you bring flowers and grapes;Grey's Anatomy never leaves it
School|teacher,student,class,learn,homework|snow is the best thing that can happen to it;the bell saves you;a yellow bus takes you there
Library|books,quiet,read,borrow,shelf|shhh!;they charge you for being late;Belle got one as a gift from a beast
Supermarket|groceries,cart,food,aisle,cashier|you went in for bread and left with twelve things;never go when you are hungry;unexpected item in the bagging area
Gym|exercise,muscle,treadmill,workout,weights|packed in January and empty in March;people take selfies in the mirror there;you pay every month and never go
Restaurant|menu,waiter,food,chef,table|do you have a reservation?;they sing happy birthday and embarrass you;Gordon Ramsay yells in one
Hotel|room,sleep,bed,vacation,lobby|everyone steals the little shampoos;you hang a sign on the door handle;Kevin had a great time at the Plaza
Movie theater|film,screen,popcorn,ticket,dark|someone always kicks your seat;please silence your phones;sticky floor and comfy chairs
Museum|art,paintings,history,exhibit,statue|do not touch anything;at night everything there comes to life with Ben Stiller;you walk slowly with your hands behind your back
Zoo|animals,cage,lion,monkey,visit|my messy bedroom, according to my mom;please do not feed anyone;four penguins once escaped from one
Amusement park|roller coaster,ride,Disney,Ferris wheel,fun|you must be this tall;two hours in line for two minutes of screaming;you win a giant teddy bear and carry it all day
Church|pray,priest,Sunday,God,cross|people get married there;keep your voice down and take off your hat;Notre-Dame is a famous one
Cemetery|dead,grave,bury,tombstone,funeral|people are dying to get in;the quietest neighborhood in town;zombies climb out of it in movies
Prison|jail,cell,criminal,bars,escape|orange is the new black there;Monopoly sends you straight to it;Andy crawled out of one in The Shawshank Redemption
Bank|money,rob,account,vault,loan|the pen is chained to the desk;Gringotts was one, run by goblins;the side of a river has the same name
Farm|cow,barn,tractor,crops,animals|Old MacDonald had one;you wake up with the rooster;George Orwell wrote about a rebellion on one
Desert|sand,hot,camel,cactus,dry|you see a lake and it is not there;add one letter and it becomes something sweet;Las Vegas was built in the middle of one
Jungle|Tarzan,trees,animals,Amazon,tropical|Mowgli grew up in it;welcome to it, sang Guns N' Roses;you need a machete to get through
Island|water,Hawaii,ocean,stranded,palm|Tom Hanks and a volleyball;Gilligan got stuck on one;Britain is one, and so is Iceland
Volcano|lava,erupt,mountain,Pompeii,hot|every kid makes one for the science fair with vinegar;the villain's secret base is inside it;Hawaii is full of them
Castle|king,princess,knight,moat,tower|kids build one with a bucket and wet sand;Dracula lives in one;a dragon guards it and Shrek breaks in
Bathroom|toilet,shower,pee,sink,mirror|everyone sings well in there;someone is always knocking on the door;first door on the left, your mom told the guests
Kitchen|cook,stove,food,fridge,sink|every party ends up in there;if you cannot stand the heat, get out of it;the junk drawer lives in it
Elevator|up,down,button,floor,stairs|awkward silence with strangers;it has its own kind of music;hold the door, please!
Basement|underground,dark,downstairs,stairs,cellar|never go down there in a horror movie;the washing machine lives there;a grown man still at his parents' house
Haunted house|ghost,scary,spooky,Halloween,creak|the rent is suspiciously cheap;the doors open by themselves;why would you split up in there?!
Parking lot|car,space,shopping,garage,drive|you forget where you left it and press the alarm;lost grocery carts roam free;teenagers hang out there at night
Gas station|fuel,car,pump,tank,fill|you stop for a snack and a dirty restroom;the numbers on the display go up way too fast;no smoking here, seriously
Swimming pool|water,chlorine,dive,lifeguard,summer|no running!;the neighbor who has one is suddenly your best friend;your eyes turn red and your fingers wrinkle
Casino|gambling,Vegas,poker,slot machine,chips|there are no clocks and no windows;the house always wins;George Clooney robbed three with his ten friends
Barbershop|hair,cut,shave,beard,scissors|you nod at the mirror even if you hate it;a red, white and blue pole spins outside;a quartet sings in it
Train station|rails,platform,ticket,travel,tracks|nine and three quarters;mind the gap!;a big clock and people hugging goodbye
Moon|night,Armstrong,sky,astronaut,space|werewolves watch out for it;a cow jumped over it;one small step for man
Bakery|bread,cake,oven,flour,pastry|you smell it from around the corner;the workers wake up at 4 a.m.;a dozen there means thirteen
` },
people: { nome: 'People and jobs', cor: '#ff5fa2', cartas: `
Firefighter|flames,hose,truck,burn,ladder|slides down a pole to go to work;rescues cats from trees;poses shirtless for calendars
Doctor|hospital,sick,medicine,patient,nurse|an apple a day keeps this person away;nobody can read the handwriting;Who travels through time in a blue box?
Dentist|teeth,cavity,drill,mouth,braces|asks you questions while your face is numb;you lie to them about flossing;the chair leans back and you hold on tight
Teacher|school,class,student,learn,blackboard|has eyes in the back of the head;you accidentally called this person mom once;gets an apple and very little pay
Chef|cook,kitchen,restaurant,food,recipe|wears a tall white hat;a rat became one in Paris;Gordon Ramsay, yelling
Pilot|plane,fly,cockpit,airline,captain|mumbles into the speaker and nobody understands;the first episode of a TV show;Tom Cruise in Top Gun
Astronaut|space,moon,NASA,rocket,helmet|Houston, we have a problem;drinks juice that floats in little balls;Buzz and Neil
Pirate|ship,treasure,parrot,eye patch,Jack Sparrow|arrr!;walk the plank!;someone who downloads movies for free
Ninja|Japan,sword,black,stealth,turtle|you never see one coming;throws little metal stars;disappears in a puff of smoke
Vampire|blood,Dracula,fangs,bat,Twilight|cannot check the hair in the mirror;you have to invite him in;sparkles in the sun, if his name is Edward
Zombie|brains,dead,undead,Walking Dead,apocalypse|me, before coffee;walks slowly with the arms out;Michael Jackson danced with a bunch of them
Witch|broom,magic,spell,Halloween,hat|you find her in a candy house in the forest;a big wart and a loud laugh;Dorothy melted one with a bucket
Mermaid|Ariel,tail,fish,ocean,sing|traded her voice for a pair of legs;sailors fall in love and hit the rocks;sits on a stone in Copenhagen
Clown|circus,red nose,makeup,funny,balloon|ten of them come out of one tiny car;Pennywise lives in the sewer;some people are terrified of them
Magician|trick,rabbit,hat,wand,cards|saws someone in half and gets applause;pulls a coin from behind your ear;never reveals the secret
King|queen,crown,throne,royal,castle|Elvis was one;you protect this piece in chess at all costs;Stephen writes horror books
Cowboy|horse,hat,ranch,lasso,West|Woody has a snake in his boot;this town is not big enough for the two of us;Dallas has a football team of them
Detective|crime,clue,Sherlock,solve,mystery|elementary, my dear Watson;long coat and a magnifying glass;gathers everybody in the living room at the end
Spy|secret,James Bond,agent,undercover,CIA|shaken, not stirred;hides behind a newspaper with two holes in it;the gadget explodes in ten seconds
Santa Claus|Christmas,presents,reindeer,beard,red|works only one night a year;you leave him cookies and milk;knows if you have been naughty
Cupid|arrow,love,Valentine,wings,bow|a flying baby with a weapon;busy in February;terrible aim, judging by my dating life
Bride|wedding,dress,white,groom,marry|here she comes, down the aisle on her dad's arm;throws flowers at her friends;late on purpose, everybody waits
Baby|cry,diaper,born,bottle,crib|everyone says it has your nose;nobody puts this one in the corner;turns your sleep into a distant memory
Twins|two,same,identical,brother,sister|they swap places to fool the teacher;Mary-Kate and Ashley;Danny DeVito and Arnold, somehow
Grandma|mother,old,knit,cookies,grandpa|you are too thin, eat some more;got run over by a reindeer;a wolf in her nightgown fooled a little girl
Mother-in-law|wife,husband,marriage,spouse,parent|the star of every bad joke;her cooking will always be better than yours;coming to stay for just a few days
Neighbor|next door,house,fence,street,live|borrows a cup of sugar;his party starts at 2 a.m. on a Tuesday;Ned Flanders is a very polite one
Babysitter|kids,parents,watch,children,teenager|eats everything in your fridge and gets paid;Mrs. Doubtfire took it to another level;in horror movies the call comes from inside
Lifeguard|swim,pool,beach,rescue,drown|runs in slow motion in a red swimsuit;sits on a tall chair with a whistle;zinc on the nose all summer
Influencer|Instagram,followers,social media,famous,post|use my code for ten percent off;hey guys, welcome back!;the food gets cold while they take the photo
Goalkeeper|soccer,net,gloves,save,ball|the only one who can use hands;faces the penalty alone;wears a different color from everybody else
Referee|whistle,game,foul,card,sports|the most hated person in the stadium;everybody shouts that he needs glasses;striped shirt and running backwards
Plumber|pipe,toilet,leak,sink,Mario|you call one when the bathroom floods;charges a fortune on weekends;when he bends over, you look away
Taxi driver|cab,yellow,car,passenger,Uber|follow that vehicle!;you talking to me? said Robert De Niro;always knows a shortcut and has an opinion
Waiter|restaurant,tip,serve,food,menu|there is a fly in my soup!;comes to ask if everything is fine when your mouth is full;balances five plates on one arm
Intern|unpaid,coffee,company,student,summer|makes copies and gets blamed for everything;first job, no money, great experience they say;Grey's Anatomy started with five of them
` },
house: { nome: 'Around the house', cor: '#ffb020', cartas: `
Umbrella|rain,wet,open,dry,weather|bad luck if you use it indoors;Mary Poppins flies with one;Rihanna sang it, ella, ella
Toothbrush|teeth,paste,mouth,clean,bristles|you should change it every three months;the electric one buzzes;you use it before bed and when you wake up
Fridge|cold,food,kitchen,door,magnets|you open it, stare, and close it again;kids' drawings hang on it;does the little light really turn off?
Microwave|heat,oven,food,popcorn,seconds|beep, beep, beep;you stop it at one so nobody wakes up;never put a fork in there
Remote control|TV,channel,button,batteries,couch|it is always lost between the cushions;whoever holds it rules the living room;you press harder when it is dying
Mirror|reflection,glass,look,face,wall|who is the fairest of them all?;seven years of bad luck;vampires have no use for one
Pillow|head,bed,sleep,soft,feathers|you flip it to the cold side;the tooth fairy checks under it;kids fight with these at sleepovers
Blanket|warm,bed,cover,cold,sleep|your partner always steals it;Linus never lets go of his;monsters cannot get you under it
Couch|sit,sofa,living room,TV,cushion|you sleep on it when you are in trouble;coins disappear inside it;a lazy potato lives there
Light bulb|lamp,Edison,electric,bright,idea|how many people does it take to change one?;pops up over your head in cartoons;screw it in and flip the switch
Candle|wax,flame,birthday,wick,light|you need one when the power goes out;Lumière in Beauty and the Beast;scented like vanilla and very expensive
Vacuum cleaner|dust,carpet,suck,floor,Dyson|the dog's worst enemy;the robot one bumps into every wall;so loud nobody hears the phone
Broom|sweep,witch,floor,clean,dust|a curling team uses them on the ice;you fly on it to play Quidditch;hit the ceiling with it when upstairs is noisy
Washing machine|clothes,laundry,dirty,spin,detergent|it eats one sock every time;a red shirt in there turns everything pink;round window you can watch like TV
Toilet paper|bathroom,wipe,roll,butt,white|everybody panicked and bought tons of it in 2020;over or under, the eternal debate;you wrap yourself in it to be a mummy
Soap|wash,clean,bubbles,hands,bar|slippery thing you never want to drop;a dramatic TV show with evil twins;grandma put it in your mouth for swearing
Towel|dry,beach,shower,wet,bathroom|do not leave it on the floor!;reserves your chair by the pool;you throw it in when you give up
Key|lock,door,open,car,ring|always in the last pocket you check;hidden under the doormat;a piano has eighty-eight
Alarm clock|wake,morning,ring,snooze,time|the most hated sound in the world;you smack it with your eyes closed;Bill Murray smashed his on Groundhog Day
Scissors|cut,paper,blades,rock,sharp|never run with them;Edward had them for fingers;left-handed people suffer with these
Duct tape|stick,silver,fix,roll,gray|MacGyver's best friend;if it does not hold, you did not use enough;kidnappers in movies always have some
Hammer|nail,hit,tool,Thor,bang|only the worthy can lift it;you miss and hurt your thumb;MC told us we can't touch this
Ladder|climb,steps,tall,rungs,roof|bad luck to walk under it;you need it to clean the gutters;a snake sends you down, this takes you up
Suitcase|travel,clothes,pack,wheels,trip|you sit on it so it closes;yours is always the last one on the belt;weighs one pound more than allowed
Backpack|school,books,shoulders,straps,carry|Dora's is purple and it talks;there is an old banana at the bottom of it;hikers live out of one
Glasses|eyes,see,lenses,read,frame|you look for them and they are on your head;Clark Kent's entire disguise;Harry's were always broken
Socks|feet,shoes,pair,wool,stink|one always goes missing;the most boring Christmas gift;Dobby was set free by one
Slippers|feet,shoes,comfy,indoors,warm|Cinderella's were made of glass;Dorothy clicked hers three times;grandpa's favorite footwear
Phone charger|battery,cable,plug,cell,power|everyone at the party asks if you have one;too short to reach the bed;one percent! quick!
Trash can|garbage,throw,waste,bin,lid|Oscar the Grouch lives in one;raccoons love to dive in it;whose turn is it to take it out?
Toaster|bread,breakfast,slice,crumbs,burn|things pop up and scare you;never take it into the bathtub;two slots and a little lever
Fan|air,cool,blades,spin,hot|you talk into it to sound like a robot;also someone who screams at concerts;the only friend you have in August without AC
Fork|eat,knife,spoon,prongs,utensil|Ariel brushed her hair with it;when you come to one in the road, take it;never stick it in the outlet
Chair|sit,table,legs,wooden,furniture|there is one full of clothes in every bedroom;wrestlers hit each other with it;four on the floor, do not lean back!
Mattress|bed,sleep,springs,soft,memory foam|a princess felt a pea under twenty of them;people hide money under it;two friends, a small car and a rope on the roof
Headphones|music,ears,listen,sound,Beats|the universal sign for do not talk to me;they always come out of the pocket in a knot;you sing out loud and forget people can hear you
` },
world: { nome: 'World tour', cor: '#17b978', cartas: `
Halloween|costume,candy,October,pumpkin,trick or treat|you knock on strangers' doors at night;the store sells spider webs;Michael Myers' favorite day
Thanksgiving|turkey,November,family,Pilgrims,pie|an uncle brings up politics at the table;everyone needs a nap afterwards;Snoopy floats over New York that day
Christmas tree|Santa,ornaments,star,lights,presents|the cat will bring it down sooner or later;needles all over the carpet until February;Rockefeller Center has a huge one
Easter egg|bunny,hunt,chocolate,paint,basket|a secret hidden in a video game;kids search the whole yard for it;Fabergé made some covered in jewels
New Year's Eve|midnight,countdown,champagne,December,resolution|ten, nine, eight...;a big ball drops in Times Square;you kiss someone and promise to join a gym
Valentine's Day|February,love,hearts,roses,Cupid|restaurants double their prices;single people hate it;a box of chocolates and a cheesy card
St. Patrick's Day|green,Irish,beer,shamrock,March|Chicago dyes its river;you get pinched if you wear the wrong color;leprechauns take the day off
Eiffel Tower|Paris,France,tall,iron,romantic|guys kneel in front of it with a ring;sellers offer you tiny ones on a keychain;everybody hated it when it was built in 1889
Statue of Liberty|New York,torch,green,freedom,crown|a very big gift from France;the Ghostbusters made her walk;she was half buried at the end of Planet of the Apes
Big Ben|London,clock,England,tower,bell|Peter Pan flew right past it;bong, bong, bong;tourists photograph it next to a red bus
Great Wall of China|long,Asia,brick,Mongols,Mulan|people say you can see it from space, but you cannot;the biggest keep out sign in history;tourists walk on it for miles
Pyramid|Egypt,pharaoh,triangle,mummy,desert|some people swear aliens built it;a scheme where only the first ones get rich;the Louvre has a glass one
Mona Lisa|painting,smile,da Vinci,Louvre,Paris|she has no eyebrows;much smaller than everyone expects;her eyes follow you around
Hollywood|movie,actor,California,stars,sign|nine white letters on a hill;you go there to be famous and end up waiting tables;celebrities put their hands in wet cement
Las Vegas|casino,Nevada,gambling,Elvis,desert|what happens there stays there;three friends lost the groom in The Hangover;you can get married in five minutes
Samurai|Japan,sword,warrior,armor,honor|Tom Cruise was the last one;lived by a strict code called bushido;there were seven in Kurosawa's film
Kung fu|fight,Bruce Lee,panda,China,martial art|be like water, my friend;everybody was doing it in that disco song;wax on, wax off is actually karate
Yoga|stretch,pose,mat,flexible,meditate|downward dog;you fall asleep in the last five minutes;the pants are more popular than the classes
Origami|paper,fold,Japan,crane,art|you follow the steps and get a sad swan;no scissors and no glue allowed;a thousand birds grant you a wish
Carnival|Brazil,Rio,samba,parade,costume|a huge party right before Lent;feathers, glitter and no sleep for five days;Venice does it with masks
Soccer|ball,goal,Messi,kick,World Cup|the rest of the world has another name for it;ninety minutes and it can still end zero to zero;players roll on the grass as if they were shot
Baseball|bat,pitcher,home run,diamond,Yankees|three strikes and you're out;nine innings and a lot of spitting;catch a foul one and take it home
Super Bowl|football,NFL,commercials,halftime,touchdown|people watch it for the ads;Janet Jackson had a little problem on stage there;America eats a billion chicken wings on that Sunday
Olympics|rings,medal,athletes,sport,gold|every four years you become an expert in gymnastics;someone runs around the world with a torch;the Greeks started it, and they did it naked
World Cup|soccer,FIFA,trophy,Brazil,country|every four years nobody works for a month;Germany won one by beating the hosts seven to one;Shakira sang waka waka for it
Marathon|run,miles,race,long,finish|your toenails may fall off;a Greek messenger did the first one and dropped dead;also a whole weekend of one series
Siesta|nap,sleep,Spain,afternoon,lunch|all the shops close from two to five;the best invention of hot countries;do not call me now, I am horizontal
Passport|travel,country,stamp,airport,border|nobody looks good in that photo;Jason Bourne had a box full of them;you panic and check your pocket every five minutes
Jet lag|plane,time zone,tired,sleep,travel|wide awake at 3 a.m. and a wreck at noon;your body is still in another continent;you crossed the ocean and now lunch feels like breakfast
Viking|horns,Norway,ship,Thor,warrior|Ragnar and his braided beard;reached America way before Columbus;Minnesota's football team
Igloo|ice,snow,Arctic,cold,dome|a house with no heating bill;you crawl in through a little tunnel;the walls melt if you turn up the heat
Kilt|Scotland,skirt,plaid,men,bagpipes|what do they wear under it?;Mel Gibson fought in one in Braveheart;be careful on windy days
Sombrero|hat,Mexico,wide,mariachi,sun|every tourist brings one home and never uses it;you could fit a family in its shade;Speedy Gonzales never takes it off
Tango|dance,Argentina,passion,rose,Buenos Aires|it takes two;Al Pacino did it blind in Scent of a Woman;dramatic steps, leg around the waist
Royal family|queen,king,England,prince,Buckingham|Netflix made a series about them;Harry quit and moved to California;they wave without moving the wrist
Boomerang|Australia,throw,return,curved,back|like an ex who keeps texting;a short video that goes forward and rewinds;if it does not work, it is just a stick
` },
screens: { nome: 'Screen time', cor: '#8b6cff', cartas: `
Harry Potter|wizard,Hogwarts,wand,scar,Voldemort|lived in a cupboard under the stairs;he is still waiting to be an ordinary boy;Daniel Radcliffe's most famous role
Titanic|ship,iceberg,sink,Jack,Rose|there was room on that door for two;the band kept playing until the end;Celine Dion's heart will go on
Spider-Man|web,Peter Parker,Marvel,superhero,climb|with great power comes great responsibility;friendly guy from the neighborhood in red and blue;kissed Mary Jane upside down
Shrek|ogre,green,donkey,swamp,Fiona|get out of my home!;somebody once told me the world is gonna roll me;married a princess and lives in the mud
Batman|Gotham,Joker,Robin,cape,Bruce Wayne|his butler is called Alfred;speaks as if he has a sore throat;a light in the sky calls him at night
Barbie|doll,Ken,pink,blonde,toy|Margot Robbie wore the heels;she has had two hundred jobs and still smiles;her dream house has a slide
Frozen|Elsa,ice,snow,Disney,Anna|let it go, let it go!;Olaf loves warm hugs;every parent heard that song a thousand times
Star Wars|Darth Vader,Jedi,lightsaber,space,force|I am your father;a long time ago in a galaxy far, far away;Baby Yoda came later
Pokémon|Pikachu,Ash,catch,ball,Nintendo|gotta get 'em all!;in 2016 everyone was walking around the park looking for them;a yellow mouse that shoots lightning
Netflix|series,stream,watch,movie,binge|are you still there?;and chill;ta-dum!
Password|login,secret,type,account,forgot|must contain a capital letter, a number and a hieroglyph;please don't let it be 123456;it is on a sticky note on the monitor
Selfie|photo,phone,camera,myself,stick|raise your arm, tilt your chin, and smile;Ellen's one at the Oscars broke Twitter;duck face
Meme|internet,funny,image,viral,joke|a surprised cat with words on top;grandma sends you one from five years ago;the distracted boyfriend became a famous one
Wi-Fi|internet,password,wireless,signal,router|first thing you ask for when you visit a friend;kids today cannot live without it;stand near the window, it works better there
Emoji|smiley,text,face,yellow,symbol|the eggplant does not mean eggplant;crying with laughter is the champion;hieroglyphs of the twenty-first century
Podcast|listen,microphone,episode,Spotify,audio|two guys talking for three hours;everyone and their cousin has one;true crime while you wash the dishes
Video game|play,console,controller,PlayStation,Mario|just one more level, mom!;you die and start again;I can't pause it, it's online!
Google|search,internet,website,browser,Chrome|you have a headache and it says you have a week to live;knows everything about you;it became a verb
Computer virus|infect,hacker,software,antivirus,malware|you won a free iPad, click here!;the Trojan horse is one kind;never open that strange attachment
TikTok|dance,video,short,app,viral|you open it for five minutes and it is 2 a.m.;the sound of a clock;teenagers point at words floating in the air
The Lion King|Simba,Mufasa,Disney,Africa,Scar|hakuna matata;everybody cried with the stampede;a warthog and a meerkat adopt an orphan
SpongeBob|pineapple,square,Patrick,yellow,sea|I'm ready! I'm ready!;flips Krabby Patties for a living;his neighbor plays the clarinet and hates him
Artificial intelligence|robot,ChatGPT,computer,machine,smart|it does your homework and invents half of it;draws people with six fingers;it said it would be back, in the voice of Arnold
Ghostbusters|spirits,slime,proton,New York,haunted|who you gonna call?;Bill Murray in a beige jumpsuit;a giant marshmallow man walks through the city
Spoiler|ending,movie,ruin,plot,reveal|Bruce Willis was dead the whole time;la la la, I can't hear you!;also a wing on the back of a sports car
Karaoke|sing,microphone,song,lyrics,Japan|after two drinks everybody is Whitney Houston;Don't Stop Believin' at 1 a.m.;the words change color on the screen
The Oscars|award,Hollywood,movie,golden,red carpet|Will Smith slapped Chris Rock;Leonardo DiCaprio waited forever for his;I would like to thank my mom
Jurassic Park|dinosaur,T. rex,Spielberg,island,DNA|the glass of water starts to shake;life finds a way;clever girl
Email|send,inbox,message,spam,computer|this meeting could have been one;I hope this finds you well;a Nigerian prince wrote to me
Screenshot|phone,capture,image,screen,picture|you send it to the group chat as evidence;proof of what he said before he deleted it;your gallery has two thousand of them
Friends|Ross,Rachel,Monica,Joey,sitcom|we were on a break!;they sat on the same orange couch for ten years;I'll be there for you, clap clap clap clap
Lego|bricks,build,blocks,toy,Denmark|the worst thing to step on barefoot;everything is awesome;the little people have yellow heads and claw hands
Super Mario|Luigi,plumber,mushroom,Nintendo,mustache|it's-a me!;your princess is in another castle;jumps on turtles and collects coins
Indiana Jones|whip,hat,archaeologist,Harrison Ford,adventure|runs away from a giant rolling boulder;why did it have to be snakes?;that belongs in a museum!
James Bond|spy,007,agent,martini,secret|Sean Connery, Roger Moore, Daniel Craig;his boss is just a letter;drives an Aston Martin with rockets
The Simpsons|Homer,Bart,yellow,Springfield,cartoon|they predicted everything;d'oh!;a baby who never grows up and a mom with tall blue hair
` },
life: { nome: 'Life happens', cor: '#00b8d4', cartas: `
Hangover|drink,alcohol,headache,party,drunk|I am never doing that again, said every Sunday;sunglasses indoors and a greasy breakfast;three guys and a tiger in the bathroom
First date|dinner,nervous,romantic,Tinder,meet|you check for spinach in your teeth;who pays the bill?;a friend calls with a fake emergency to save you
Moving day|boxes,house,truck,furniture,pack|you find out who your real friends are;pizza on the floor of an empty room;pivot! pivot!
Job interview|hire,work,resume,boss,suit|where do you see yourself in five years?;my biggest flaw is being a perfectionist;you sit very straight and laugh at everything
Secret Santa|gift,Christmas,office,draw,names|you got the one coworker you never talk to;it ends in a mug, always;twenty dollar limit
Traffic jam|cars,stuck,rush hour,highway,honk|you could walk faster;you sing the whole album and move ten feet;the other lane is always quicker
Monday|week,Sunday,work,start,weekend|Garfield hates it;the coffee has to be stronger;somebody has a case of these
Awkward silence|quiet,talk,uncomfortable,nobody,speak|so... nice weather, huh?;crickets;you told a joke and everybody is looking at the floor
Diet|weight,food,lose,healthy,calories|it always starts tomorrow;one little brownie won't hurt;a can of Coke that tastes slightly sad
Nap|sleep,tired,bed,afternoon,short|twenty minutes that turn into three hours;kids hate it and adults dream about it;you wake up and don't know what year it is
Waiting in line|queue,stand,people,long,patience|the other one always moves faster;someone tries to cut in;the British are world champions at this
Karma|bad,good,universe,revenge,Buddhism|what goes around comes around;he stole my parking spot and then got a flat tire;Earl made a list because of it
Prank|joke,fool,April,trick,laugh|Ashton Kutcher jumps out with a camera;a whoopee cushion on the boss's seat;is your refrigerator running?
Birthday party|cake,balloons,gifts,candles,age|a clown, a magician and thirty kids full of sugar;everybody hides in the dark and jumps out;musical games and goody bags at the end
Fear of heights|tall,fall,high,ladder,vertigo|whatever you do, don't look down;your knees shake on the balcony;no Ferris wheel for me, thanks
Missing the bus|late,run,stop,driver,wait|he saw you waving and stepped on it;the next one is in forty minutes;a useless sprint with your bag open
Sunburn|red,skin,beach,lotion,peel|you look like a lobster;don't touch my shoulders!;a white stripe where the watch was
Brain freeze|cold,ice cream,head,pain,Slurpee|you ate it way too fast;press your tongue to the roof of your mouth;ten seconds of agony in July
Stubbing your toe|foot,pain,furniture,kick,hurt|five seconds of silence and then the scream;the coffee table did it on purpose;you invent new swear words in the dark
Horoscope|zodiac,stars,sign,astrology,Leo|your lucky number today is seven;it is all Mercury's fault;Scorpio is jealous and Gemini is two-faced
Meeting|work,office,boss,Zoom,agenda|this could have been an email;you're on mute!;let's circle back and schedule another one
Driving test|license,car,DMV,parallel park,exam|the instructor writes something down and sighs;hands at ten and two;you hit a cone and still hoped
Spring cleaning|dust,tidy,house,closet,broom|you find an old photo and stop for two hours;does this spark joy?;once a year behind the fridge
Tattoo|ink,needle,skin,permanent,arm|your ex's name is now a panther;mom will kill me;Chinese letters that actually say soup
Hide-and-seek|find,count,game,kids,closet|ready or not, here I come!;the little one covers his eyes and thinks he's invisible;behind the curtain with the feet showing
Tickling|laugh,feet,armpit,feather,fingers|stop, stop, I'm going to pee!;you can't do it to yourself;Elmo's favorite torture
Hiccups|drink water,breath,scare,burp,throat|hold your nose and count to ten;the drunk guy in cartoons always has them;they show up in the middle of a speech
Sleepwalking|night,bed,dream,awake,sleep|raided the fridge and doesn't remember a thing;arms out, in pajamas, down the hall;they say you should never disturb someone who does it
Musical chairs|sit,song,game,circle,stop|there is always one missing;elbows, hips and somebody's kid in tears;how politicians swap jobs
Lottery|win,ticket,numbers,million,jackpot|if this works, I'm not coming in tomorrow;you're more likely to be hit by lightning;the balls bounce around in a machine on TV
Road trip|car,drive,highway,travel,miles|are we there yet?;gas station snacks and one good playlist;nobody agrees on the music or the temperature
Camping|tent,fire,outdoors,woods,marshmallow|you pay to live like you have no home;there's a rock right under your back;scary stories with a flashlight under the chin
Bad hair day|comb,frizzy,messy,brush,style|a hat solves it;you woke up looking like Einstein;of course it's the day of the class photo
Sore loser|win,game,angry,bad,cheat|flips the Monopoly board;I wasn't even trying!;he wants a rematch and blames the dice
Small talk|weather,chat,conversation,stranger,polite|so, what do you do?;the elevator specialty;hot enough for you?
Snooze button|alarm,sleep,clock,morning,wake|five more minutes;you hit it six times and skip breakfast;nine minutes of happiness
` }
});
})();

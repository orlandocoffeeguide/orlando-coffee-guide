// One line per shop: name | region | town or neighborhood | address | lat,lng | signature drinks | tags | hours
// region: core (Mills 50 + Downtown), south, west, north, east, pop (pop-ups & carts)
// hours: "all 7-18" or "mon-fri 7-18; sat-sun 8-16" (24h). Empty = not added yet.
const RAW = `
Bamita|core|E. Colonial|2100 E Colonial Dr, Orlando|28.5530,-81.3530|Egg coffee, Vietnamese iced coffee (cà phê sữa đá)|vietnamese|
Bin Bong|core|E. Colonial|1200 E Colonial Dr, Orlando|28.5529,-81.3663|Salted egg cream coffee, crème caramel drinks|vietnamese,boba,desserts,open late|mon-thu 9-23; fri-sun 8.30-24
Lineage Coffee (Mills 50)|core|E. Colonial|1011 E Colonial Dr, Orlando|28.5529,-81.3690|Iced honey oat latte, white cold brew with maple, s'mores cappuccino|honey,maple,pour over,roaster|all 7-19
Lineage Coffee (East End Market)|east|Audubon Park (East End Market)|3201 Corrine Dr, Orlando|28.5703,-81.3534|Iced honey latte|honey,pour over,roaster|
Deli Desires|core|E. Colonial (Colonialtown)|715 N Fern Creek Ave, Orlando|28.5520,-81.3560|Gold Rush coffee, cold brew; seasonal Tomato Leaf Latte and Candied Orange Latte|sandwiches,seasonal|all 7-15
Drunken Monkey Coffee Bar|core|Milk District|444 N Bumby Ave, Orlando|28.5489,-81.3468|Mojo Jojo, Turmeric latte, homemade coconut soda|turmeric,vegan friendly|mon-fri 7-20; sat-sun 8-20
Haan Coffee|core|Mills 50|1235 E Colonial Dr, Orlando|28.5531,-81.3654|Black Sesame Latte; seasonal Blueberry Chai and Pumpkin Cream|black sesame,chai,korean,croffles|mon-sat 7-19; sun closed
Ligature Coffee|core|SoDo|419 E Michigan St, Orlando|28.5262,-81.3720||house-made syrups|all 7-15
Framework Craft Coffee House|core|Mills 50|1201 N Mills Ave, Orlando|28.5560,-81.3645|Chai with cold foam, flat white|chai,house-made syrups,pay what you want|all 7-19
Qreate Coffee|core|Mills 50|1212 Woodward St, Orlando|28.5540,-81.3628|Iced Viet Coffee, Hazy Daisy, Fruity Loop Matcha, "You're a Barista, Harry!" butterscotch latte, Crème Brûlée latte|matcha,vietnamese,butterscotch|mon-fri 7.30-18; sat-sun 8-18
The Burrow Cafe and Play|core|Mills 50|618 N Mills Ave, Orlando|28.5510,-81.3645|Iced matcha latte with mint, iced coffee with matcha foam|matcha,play cafe,kid friendly|all 8-19
Kōri|core|Mills 50|721 N Mills Ave, Orlando|28.5525,-81.3645|Matcha milk tea with brown sugar cold foam, iced matcha latte|matcha,japanese,desserts,boba|all 11.30-22.30
Z Co Space|core|Mills 50|1413 Haven Dr, Orlando|28.5560,-81.3605||kava,coworking|
Eola General|core|Downtown (Thornton Park)|522 E Amelia St, Orlando|28.5480,-81.3700||wine,general store|mon-thu 7-20; fri 7-21; sat 8-21; sun 8-20
Johnson's Coffee|core|SoDo||||matcha|
Bynx|core|Downtown (Church St)|420 E Church St #118, Orlando|28.5405,-81.3720|Cardamom cold brew, Roseberry Bliss, Coquito Sobrio|cardamom,coquito|mon-thu 7-22; fri-sat 7-23; sun 7-19
Craft & Common|core|Downtown|47 E Robinson St, Orlando|28.5468,-81.3784|The Dunes, Wild Child, Pacific Fog, Banana Chai, Cherry Pie Chai|chai,banana|all 7-18
Deeply Cafe & Bottle Shop|core|Downtown|111 N Magnolia Ave, Orlando|28.5435,-81.3765|Key lime pie latte, Piña colada matcha, Iced Nutella latte|matcha,nutella,pour over|all 7-18
Stemma Craft Coffee|core|Downtown|328 N Orange Ave, Orlando|28.5470,-81.3795|El Güerito, Dirty Mama (espresso with house horchata), nitro cold brew; seasonal Peach Cobbler Matcha|horchata,matcha,empanadas,roaster|mon-fri 7-17; sat-sun 8-16
Bellhop|core|Downtown (Angebilt Hotel)|37 N Orange Ave, Orlando|28.5415,-81.3790|Espresso martini, ¡Ojo!|cocktail bar,evenings|
The Monroe|core|Downtown (Parramore)|448 N Terry Ave, Orlando|28.5476,-81.3880|Velvet Elvis, Root beer latte; seasonal Sweet Potato Latte|restaurant|tue-sun 8-16; mon closed
Otro Coffee Bar|core|Curry Ford West|1320 S Crystal Lake Dr, Orlando|28.5300,-81.3380|||
Mariam Coffee|core|Downtown|361 N Rosalind Ave, Orlando|28.5465,-81.3745|Turkish coffee, house-made Adeni chai served in a pot|turkish,chai,cardamom|
Catche|core|Mills 50|||||
Snowbean|core|E. Colonial|5310 E Colonial Dr, Orlando|28.5530,-81.3150|Bean Snow (espresso over shaved ice with condensed milk), affogatos|desserts,croffles,open late|all 11-24
Lucid Beans|core|SoDo area|1480 E Michigan St, Orlando|28.5262,-81.3580|White Lotus Chai Coffee Latte, Cookie butter cappuccino|cookie butter,chai|
Easy Luck Coffee & Bodega|core|Milk District|221 S Bumby Ave, Orlando|28.5405,-81.3470|Bananaman (banana bread) Latte, pistachio matcha, pandan matcha, dirty chai|matcha,chai,banana,pistachio|mon 7-15; tue-sun 7-18
Great Harvest Bakery & Cafe|core|Downtown|101 Lake Ave, Orlando|28.5370,-81.3800|Bee's Knees, Harvest Moon latte, iced lavender honey latte|lavender,honey,bakery|mon-fri 7-15; sat-sun 9-14
Earthgrounds|core|Mills 50|||||
Seek First|south|Pine Castle||||cafe|mon-fri 8-15; sat 9-14; sun closed
Barb's Coffee House|south|South Orlando|1649 Florida Mall Ave, Orlando|28.4480,-81.3940|Caramel White Mocha, iced lattes|matcha|sun-thu 8-14; fri-sat closed
Saikō|south|South Orlando|7059 S Orange Blossom Trl, Orlando|28.4630,-81.3960|Blackberry Biscoff Matcha, Banana Cream Matcha, Mango Sticky Matcha, Miso Caramel Latte|matcha,biscoff,pistachio|mon-fri 11-21; sat-sun 11-17
Lucky Goat|south|South Orlando||||roaster|
Achilles Art Cafe|south|MetroWest|2295 S Hiawassee Rd Unit 100, Orlando|28.5150,-81.4810|Crème Brûlée Chai|latte art,chai|mon-sat 8-20; sun closed
Kolumbia Cafe|south|South Orlando||||colombian|
Barakah Beans|south|Kissimmee (Vineland Rd)|3262 Vineland Rd, Kissimmee|28.3420,-81.4900||middle eastern|
XO Coffee|south|Kissimmee|4965 W Irlo Bronson Memorial Hwy, Kissimmee|28.3310,-81.4890|Matcha latte with homemade syrups, fun rotating seasonals|seasonal,matcha|all 7-18
Madilynn's|south|St. Cloud|1022 10th St, St. Cloud|28.2490,-81.2810|House blends roasted weekly|roaster|mon-sat 8-16; sun 9-13
World of Coffee|south|South Orlando|||||
Aroma Art Cafe|south|MetroWest||||latte art|
Chez Lui Cafe|south|South Orlando|||||
Blossom Coffee|south|Kissimmee|||||
Jabal|south|South Orlando|8335 S John Young Pkwy, Orlando|28.4440,-81.4240|Adeni chai, Lotus Biscoff latte|yemeni,chai,biscoff,late night|mon-thu 8-24; fri-sat 8-26; sun 8-24
John Caffe|south|St. Cloud|||||
Fortuna Cafe|south|St. Cloud||||bakery|
El Punto Cafe|south|Kissimmee||||puerto rican,cafecito|
Rico Pan|south|Kissimmee||||bakery,puerto rican,cafecito|
Cafe Barista|south|Kissimmee|530 W Emmett St, Kissimmee|28.2925,-81.4110||quesitos,waffles|mon-fri 8-15; sat 9-14; sun closed
Coquitos|south|Kissimmee||||puerto rican,cafecito|
Coffee Hour|south|St. Cloud|||||
Susana's Cafe|south|Kissimmee||||costa rican,seasonal|
Vanessa's Coffee Shop|south|Lake Nona|9474 Narcoossee Rd, Orlando|28.4590,-81.2445|Cookie Butter Latte, Mocha Nutella-Oreo Latte|cookie butter,nutella|
Puro Dulzor by Karolene|south|South Orlando||||sweets|
Buchito|south|Kissimmee|131 Broadway, Kissimmee|28.2920,-81.4060|Café con leche, Cuban coffee|cuban,cafecito|mon-fri 8.30-16; sat 9-14; sun closed
Piccolo Coffee Co.|west|Winter Garden (downtown)|18 N Boyd St, Winter Garden|28.5660,-81.5860|Vanilla lavender latte; seasonal Salted Maple Latte|lavender,maple|
Axum Coffee|west|Winter Garden (Plant St)|146 W Plant St Ste 110, Winter Garden|28.5655,-81.5875|Crème brûlée espresso, Pumpkin chai latte; seasonals like the Cinnabee|ethiopian,chai,roaster|mon-fri 7-21; sat 7.30-21; sun 7.30-19
Three Birds Cafe|west|Minneola (Three Birds Express at Crooked Can)||28.5744,-81.7462|Rose lavender honey latte, Banana crème latte, Blueberry cobbler chai, Cinnamon Toast Crunch latte|lavender,chai,banana|
Filigree Coffee|west|Winter Garden (Hamlin, next to Home State Brewing)|16016 New Independence Pkwy Ste 110, Winter Garden|28.4970,-81.6190|Seasonal coconut guava matcha, salted honey-orange latte|matcha,chai,honey,pour over|all 7-18
Gingers Baking Co.|west|Winter Garden (downtown)|99 S Main St, Winter Garden|28.5640,-81.5860||bakery|
Prairie House Coffee|west|Oakland|4 S Tubb St, Oakland|28.5550,-81.6330||gluten free,organic|
Paloma Coffee|west|Windermere (downtown)|507 Main St, Windermere|28.4955,-81.5350|Vanilla latte||
Rosallie Le French Cafe|west|Winter Garden (Plant St)|141 W Plant St, Winter Garden|28.5655,-81.5880|Nutella latte, luxury hot chocolates|french,bakery,nutella|mon-sat 7-21; sun 8-20
Social Blends|west|Ocoee|||Cinnamon Toast Crunch coffee, PB protein coffee|peanut butter|
Deeply Coffee (Winter Garden)|west|Winter Garden (W Colonial)|12639 W Colonial Dr, Winter Garden|28.5560,-81.5650||matcha,pour over|
Island Touch|west|Ocoee|||Iced Horchata Latte, Spanish Latte|horchata|
Bike Life Cafe|west|Ocoee|||||
House Blend Cafe|west|Ocoee|||||
Tail Feather|west|Minneola|||||
DG Doughnuts|west|Ocoee|||Cold brew|donuts|
Energy Lab Cafe|west|Clermont (downtown)|528 8th St, Clermont|28.5520,-81.7730|Macadamia Almond Macchiato, Cherry Blush, Ethiopian Honey brew, date shake|smoothies,honey|mon-fri 8-17; sat-sun 8-15
The Black Rabbit|west|Clermont (downtown)|650 7th St, Clermont|28.5530,-81.7720||matcha,bookbar|
The Station|west|Clermont (downtown)|750 W Desoto St, Clermont|28.5540,-81.7760||live music,brunch|
Blue Deep Sea Coffee|west|Clermont (Montrose St)|793 W Montrose St, Clermont|28.5500,-81.7770|Gingerbread chai, iced chai|chai|
Harvest Market|west|Clermont|||||
Minch Coffee|west|Clermont|||||
Gurch Coffee Co.|west|Clermont (WestEnd Plaza)|821 W Minneola Ave, Clermont|28.5530,-81.7790|Sparkling americano||
One Utopia|west|Clermont|||||
Toastique|west|Winter Garden||||toast,smoothies|
Citrus Coffee Co.|west|Clermont (at Citrus Tower)|141 N Hwy 27, Clermont|28.5610,-81.7560|Orange Crème Latte, Snickerdoodle latte|orange,open late|sun-thu 7-22; fri-sat 7-23
Holy Grain Coffee Shop|west|Dr. Phillips / Conroy|6735 Conroy Rd Ste 109, Orlando|28.4990,-81.4560|Lavender latte, Brazilian cappuccino|brazilian,lavender|mon-fri 8-17; sat 9-15; sun closed
Seven Made|west|Clermont|||||
True Coffee (by Canon)|north|Apopka||||sister shop of Canon|
Propagate Social House|north|Apopka|40 E 5th St, Apopka|28.6770,-81.5105|Cardamom-Rose Cappuccino, Peachy Passion Cold Brew|cardamom,plant shop|mon-thu 7-18; fri 7-22; sat 8-22; sun 8-16
Calypso Coffee Bar|north|Apopka|1466 Rock Springs Rd, Apopka|28.6990,-81.5140|The Calypso, Aphrodite's Love Potion, Hades' Wrath, Apollo's Sun, Persephone's Garden|guatemalan|mon 7-14; tue closed; wed-fri 7-14; sat 8-15; sun 9-14
Canon Coffee|north|Apopka (downtown)|74 W 2nd St, Apopka|28.6765,-81.5125|The Artist, The Librarian, The Philosopher, Banana crème brûlée latte; seasonal Maple Macchiato|matcha,maple|mon-thu 6-21; fri 6-19; sat 7-19; sun closed
Boston Coffeehouse|north|Altamonte Springs|851 S State Rd 434 Ste 1190, Altamonte Springs|28.6550,-81.3900|Vanilla cold brew||
Azal Coffee|north|Altamonte Springs (Cranes Roost)|150 Cranes Roost Blvd, Altamonte Springs|28.6650,-81.3870|Pistachio Pleasure, Dates Cinnamon Cold Latte, Azal Latte, Adeni tea, Mofawar coffee|yemeni,pistachio,chai,open late|mon-thu 7-23; fri-sun 7-24
Baldwin Perk Caffè|north|Baldwin Park|4833 New Broad St, Orlando|28.5690,-81.3240|||all 7-22
Rosso Coffee Bar|north|Longwood|840 E State Rd 434, Longwood|28.6990,-81.3360|Cortado, matcha|matcha|mon-fri 7.30-17; sat-sun 8-18
Claro's Coffeehouse|north|Longwood|315 N Ronald Reagan Blvd, Longwood|28.7040,-81.3380|||
Coffee Touch|north|Apopka|||||
TK Coffee + Donuts|north|Longwood|1155 W State Rd 434 Ste 103, Longwood|28.6990,-81.3600||donuts,boba|
CFS (Coffee For The Soul)|north|Altamonte Springs|||||
Lujan Coffee|north|Altamonte Springs|1161 E Altamonte Dr #1019, Altamonte Springs|28.6620,-81.3480||colombian,empanadas|
The Glass Knife|north|Winter Park|276 S Orlando Ave, Winter Park|28.5960,-81.3640|Crème brûlée cortado, Lavender vanilla cinnamon latte, Southern Weather brew|lavender,bakery,desserts|sun-thu 8-21.75; fri-sat 8-22.75
Bloom Lounge|north|Apopka (Wekiva Riverwalk)|2121 E Semoran Blvd, Apopka|28.6750,-81.4850||florist cafe,coworking|
Palate Coffee Roasters|north|Sanford (downtown)|105 W 2nd St, Sanford|28.8110,-81.2690|Dark Chocolate Pistachio Latte, Salty Monkey latte, Sanford Fog, Iced Mangrove Latte|pistachio,roaster|mon-thu 7-17; fri 7-20; sat 8-20; sun 8-17
Caffè Di Riverwalk|north|Sanford (riverfront)|225 W Seminole Blvd #106, Sanford|28.8140,-81.2700|Espresso shake, lattes||mon-sat 8-14; sun closed
Quigley Coffee Co.|north|Sanford|1730 Rinehart Rd, Sanford|28.7900,-81.3550|Koda Brew (brown butter cold brew with pistachio cold foam), Florida Boi; seasonal Karat Cake Latte|pistachio|
Gateway City Coffee Co.|north|Sanford (downtown)|212 W 1st St, Sanford|28.8115,-81.2700|Dulce de leche latte|smoothies,dulce de leche|
Somo T|north|Winter Park (Aloma)|6760 Aloma Ave, Winter Park|28.6010,-81.2730|Vietnamese coffee; seasonal Taro Birthday Cake Latte|vietnamese,taro|mon 10-15; tue-sun 7-17
Donutste Doughnuts|north|Lake Mary|605 Crescent Executive Ct Ste 120, Lake Mary|28.7600,-81.3530||donuts,vegan|
Trilogy Coffee Roasting|north|DeLand (downtown)|136 W Georgia Ave, DeLand|29.0270,-81.3040|Vanilla latte|roaster|mon-fri 7.30-13; sat-sun 8.30-13
Velvet Brew|north|Casselberry|||||
Kiwi Coffee Cafe|north|DeLand|600 S Kepler Rd, DeLand|29.0200,-81.2780|Red Velvet Latte||mon closed; tue-fri 8-17; sat 9-16; sun 10-15
Cachitos|north|Altamonte Springs|||||
NewCity Coffee Co.|north|Lake Mary (downtown)|124 N 4th St Ste 1500, Lake Mary|28.7570,-81.3190|Peanut butter latte, Ube latte, seasonal coffee flights|ube,peanut butter|all 7.30-16.5
Matcha K|north|Winter Park||||matcha|
Luminescent|east|East Orlando (near UCF)|12286 E Colonial Dr #100, Orlando|28.5680,-81.2140|D's Delight (gulab jamun latte), Keral's Kulfi (pistachio cold foam latte), Chā (spiced Indian tea)|indian,pistachio,chai,cocktails at night|
Haraz Coffee House|east|UCF area|1737 N Alafaya Trail, Orlando|28.5650,-81.2075|Pistachio latte, Turkish coffee, matcha|yemeni,pistachio,matcha,open late|mon-thu 7-24; fri-sat 7-25; sun 7-24
Donut Central & Fuelpresso|east|Winter Park (Semoran)|495 N Semoran Blvd, Winter Park|28.6000,-81.3070||donuts|mon-fri 6-18; sat 7-17; sun 7-16
Shokupan Bakehouse|east|UCF area|12140 Collegiate Way #105, Orlando|28.5900,-81.2160||japanese,bakery|all 11-21
Weekday Coffee & Matcha|east|UCF campus (Memory Mall)||28.6020,-81.2000|Golden Shoyu, The Citronaut, Weekday Blend|matcha,house-made syrups|
Light on the Sugar|east|East Orlando (Waterford Lakes)||28.5600,-81.2050|Biscoff latte with mascarpone whip, pistachio latte|bakery,french,biscoff,pistachio|
Craft & Common (Oviedo)|east|Oviedo|20 Alexandria Blvd Ste 1400, Oviedo|28.6560,-81.2120|The Dunes, Wild Child, Pacific Fog, Banana Chai|chai,banana|
Good Roast at Kool Bear|east|East Orlando (Curry Ford)|10226 Curry Ford Rd Ste 105, Orlando|28.5220,-81.2560|Biscoff Vietnamese coffee, brown sugar boba|boba,biscoff,vietnamese|
Cup of Love Cafe|east|Oviedo|1500 Alafaya Trail Ste 1024, Oviedo|28.6460,-81.2080|||
The Bakery Colombian Cafe|east|East Orlando|13001 Founders Square Dr, Orlando|28.5610,-81.1950||colombian,bakery|mon-sat 7-18; sun 8-16
Cafe Coquí|east|Avalon Park|3819 Avalon Park E Blvd, Orlando|28.5110,-81.1490|Coquí Latte, Nutella cream iced latte, Spicy Latina, coffee flights|puerto rican,cafecito,nutella,pistachio|mon-thu 7.30-14; fri-sat 7.30-15.30; sun 7.30-14
Vespr Craft Coffee|east|UCF area|626 N Alafaya Trail #105, Orlando|28.5520,-81.2070|The Froggie, butterscotch latte, pistachio rose matcha, blackberry basil fairy tonic|butterscotch,matcha,pistachio,craft cocktails|mon-fri 8-20; sat-sun 9-19
Fable Coffee & Pastries|east|East Orlando|11909 E Colonial Dr, Orlando|28.5680,-81.2240|Ube latte|ube,bakery|
Flakes & Fables|east|Oviedo|115 Geneva Dr, Oviedo|28.6700,-81.2080||bakery,board games|
Grounding Roots|east|Winter Park (Aloma)|4270 Aloma Ave Ste 162, Winter Park|28.6010,-81.2870|Autumn Crisp, Harvest Spice, Balanced Brew|juice,smoothies|
407 Cafe|east|Lake Nona / Narcoossee|9161 Narcoossee Rd, Orlando|28.4640,-81.2440|||
Jacob's Cafe|east|East Orlando (Waterford Lakes)|12789 Waterford Lakes Pkwy Ste 1, Orlando|28.5590,-81.2050||smoothies|
Cultivo Coffee|east|East Orlando (Primrose)|1530 S Primrose Dr, Orlando|28.5280,-81.3520|Purple Ocean Latte, coconut latte||mon-sat 8-18; sun closed
The Muddy Root|east|UCF area|12082 Collegiate Way, Orlando|28.5905,-81.2165|Kava mocha|kava|
Duo 58|east|East Orlando (Alafaya)|2842 S Alafaya Trail Ste 150, Orlando|28.5150,-81.2075|The Lorax, PB Cup Latte, Masala Chai Latte, Lavender orange latte|peanut butter,chai,lavender,matcha|mon-thu 8-19; fri 8-16; sat 9-14.30; sun closed
For the Plot Bookstore & Café|east|Avalon Park|3885 Avalon Park E Blvd, Orlando|28.5115,-81.1495|Book-themed lattes and coffee flights|bookstore|
Paperback|pop||||||
Otaku|pop||||||
Foreign Grounds|pop||||||
Those Guys|pop||||Blueberry Dream Iced Latte|blueberry|
Electric Camel|pop||||||
Drip Caphe|pop|||||vietnamese|
Soul Beans|pop||||||
Cafecito Mio|pop|||||cafecito|
Trinibean|pop|||||caribbean|
Jos|pop||||||
Cafe Calle|pop||||||
Peko Peko|pop||||||
Borio Coffee|pop||||||
Cafe Bombon|pop||||||
Catalina Coffee|pop||||||
Brew Street|pop||||||
Snobby|pop||||||
Take a Shot|pop||||||
Glass Menagerie|pop|||||bottled|
Fourty Winks|pop||||||
Diablicos|pop||||||
New Rich|pop||||||
Bahala Coffee|pop|||||filipino,ube|
Hayashi Cafe|pop|||||japanese|
Vbee's|pop||||||
The Coffee Post|pop||||||
Kuzco's|pop||||||
Kineo|pop||||||
Wicked Sips|pop||||||
Tens|pop||||||
Svea|pop|4Roots Farmers Market (Saturdays)|1101 N John Young Pkwy, Orlando|28.5560,-81.4210||scandinavian,bakery|
Luna Coffee|pop||||||
Green Pea Coffee|pop||||||
Masa Creative|pop||||||
Cafe Sakuna|pop||||||
Mercury Rising|pop||||||
Tazabar|pop||||||
She Believes Coffee|pop||||||
Lonesome Pine|pop||||||
Pre & Post|pop||||||
Flying Manatee Coffee|pop||||||
Milanna Cafe|pop||||||
Tonia Coffee|pop||||||
Sweet Spot Cafe|pop||||||
Wake Up|pop||||||
Greka Coffee|pop||||||
Notch Coffee|pop||||||
Brulee Coffee|pop||||||
Rustic Roast|pop||||||
Tiki x Kiki Coffee|pop||||||
Brewave Coffee|pop||||||
The Manor Cafe|pop||||||
The Pink Seahorse|pop||||||
Heavenly Homestead|pop||||||
Black Phin Coffee Bar|north|Winter Park|1152 Harmon Ave, Winter Park|28.5910,-81.3640|Vietnamese phin coffee|vietnamese|
KOS Coffee|north|Maitland|449 S Orlando Ave, Maitland|28.6230,-81.3640|Cardamom flat white, pour overs|cardamom,pour over|all 8-16
The Gnarly Cuban|core|College Park|2545 Coolidge Ave Ste C, Orlando|28.5620,-81.3930|Cuban coffee from the ventanita|cuban,cafecito|
Gideon's Bakehouse|east|Audubon Park (East End Market)|3203 Corrine Dr, Orlando|28.5700,-81.3390|Giant cookies to go with your coffee|bakery,cookies|all 10-19
The Salty Donut|east|Audubon Park|3025 Corrine Dr, Orlando|28.5700,-81.3415|Small-batch donuts and coffee|donuts|
Blackbird Comics & Coffeehouse|north|Maitland|500 E Horatio Ave, Maitland|28.6220,-81.3580|Monthly themed drink menu|seasonal,comics|
New General|north|Winter Park|155 E New England Ave, Winter Park|28.5960,-81.3500|Smooth cold brew|cold brew|tue-sun 8-16; mon closed
Dr. Drips Coffee Lounge|core|Ivanhoe Village|1618 N Orange Ave, Orlando|28.5680,-81.3750|||
Águila Coffee|core|Ivanhoe Village|1215 N Orange Ave, Orlando|28.5620,-81.3770|Topo Espresso, guava matcha, Mexican hot chocolate|mexican,matcha,horchata|
Lobos Coffee Roasters|east|Audubon Park|3000 Corrine Dr, Orlando|28.5705,-81.3420|House-roasted coffee, seasonal drinks|roaster,seasonal|all 7-20
Chiffon Culture Bakery Cafe|east|Audubon Park|3122 Corrine Dr, Orlando|28.5700,-81.3400|Chiffon cakes with coffee|bakery|
Oh Hey Cafe|north|Lee Rd|1325 Lee Rd, Orlando|28.6060,-81.4040|||
Thirsty Husky Coffee|pop|Winter Park|150 N New York Ave, Winter Park|28.5975,-81.3520|Lavender cold brew, white chocolate latte|lavender,coffee truck|sat 8-13; sun 10-15; mon-fri closed
Cups & Pups Coffee|core|College Park|2413 Edgewater Dr, Orlando|28.5770,-81.3900|Honey Nut Cheerio Latte, Brown Sugar Pop-Tart Latte, Lavender Cold Brew|honey,lavender,dog friendly|mon-sat 7-19; sun 7-16
Barnie's Coffee & Tea|north|Winter Park|118 S Park Ave, Winter Park|28.5975,-81.3505||roaster|
Austin's Coffee|north|Winter Park|2240 W Fairbanks Ave, Winter Park|28.5930,-81.3900|Open late with live music|late night|all 7-24.30
Stardust Video & Coffee|east|Audubon Park|1842 E Winter Park Rd, Orlando|28.5790,-81.3470|Americano on ice|late night|
Beignets & Brew|core|Downtown (North Quarter)|885 N Orange Ave, Orlando|28.5560,-81.3790|Cookie butter latte, Biscoff iced coffee, Nutella latte|cookie butter,biscoff,nutella|
Cafe 906|north|Baldwin Park|4932 New Broad St, Orlando|28.5680,-81.3260|Cookie butter latte|cookie butter|
Bora Bora Smoothie Cafe|south|International Drive|8000 International Dr Ste 1, Orlando|28.4510,-81.4710|Lotus (Biscoff) latte|biscoff,late night|all 8-28
`;

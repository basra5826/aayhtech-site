// Every line holds English, then Arabic, split by §. In TRIVIA the first answer is the right one.
const L = s => s.trim().split('\n').map(l => l.split('§').map(x => x.split('|')));
window.CONTENT = {
TRIVIA: L(`
Which app started out with the name Burbn?|Instagram|Snapchat|TikTok|Pinterest§أي تطبيق كان اسمه في البداية Burbn؟|إنستغرام|سناب شات|تيك توك|بنترست
In what year did the first iPhone go on sale?|2007|2003|2010|2012§في أي سنة نزل أول آيفون للبيع؟|2007|2003|2010|2012
Which company bought YouTube in 2006?|Google|Microsoft|Yahoo|Apple§أي شركة اشترت يوتيوب عام 2006؟|غوغل|مايكروسوفت|ياهو|أبل
What was Twitter renamed in 2023?|X|Threads|Chirp|Post§ماذا أصبح اسم تويتر عام 2023؟|X|ثريدز|تشيرب|بوست
Who directed Inception?|Christopher Nolan|James Cameron|Quentin Tarantino|Ridley Scott§من أخرج فيلم Inception؟|كريستوفر نولان|جيمس كاميرون|كوينتن تارانتينو|ريدلي سكوت
Which country is Squid Game from?|South Korea|Japan|China|Thailand§من أي دولة مسلسل لعبة الحبار؟|كوريا الجنوبية|اليابان|الصين|تايلاند
In which city is Breaking Bad set?|Albuquerque|Las Vegas|Phoenix|Miami§في أي مدينة تدور أحداث Breaking Bad؟|ألباكركي|لاس فيغاس|فينيكس|ميامي
Which club plays Real Madrid in El Clásico?|Barcelona|Atlético Madrid|Valencia|Sevilla§من يواجه ريال مدريد في الكلاسيكو؟|برشلونة|أتلتيكو مدريد|فالنسيا|إشبيلية
Which country has won the most men's World Cups?|Brazil|Germany|Italy|Argentina§أي دولة فازت بأكبر عدد من كؤوس العالم للرجال؟|البرازيل|ألمانيا|إيطاليا|الأرجنتين
Which coffee is espresso with hot water added?|Americano|Latte|Cappuccino|Mocha§أي قهوة هي إسبريسو مع ماء ساخن؟|أمريكانو|لاتيه|كابتشينو|موكا
Which company makes the PlayStation?|Sony|Microsoft|Nintendo|Sega§أي شركة تصنع البلايستيشن؟|سوني|مايكروسوفت|نينتندو|سيغا
Which planet spins on its side?|Uranus|Mars|Saturn|Venus§أي كوكب يدور وهو مائل على جنبه؟|أورانوس|المريخ|زحل|الزهرة
How many hearts does an octopus have?|3|1|2|8§كم قلبًا للأخطبوط؟|3|1|2|8
Which bird lays the biggest egg?|Ostrich|Eagle|Penguin|Owl§أي طائر يضع أكبر بيضة؟|النعامة|النسر|البطريق|البومة
What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth§ما عاصمة أستراليا؟|كانبرا|سيدني|ملبورن|بيرث
What is the main ingredient of hummus?|Chickpeas|Lentils|Beans|Rice§ما المكوّن الأساسي للحمص بطحينة؟|الحمص|العدس|الفاصوليا|الأرز
Which two rivers run through Iraq?|Tigris and Euphrates|Nile and Jordan|Indus and Ganges|Danube and Rhine§أي نهرين يجريان في العراق؟|دجلة والفرات|النيل والأردن|السند والغانج|الدانوب والراين
How many players does a soccer team have on the pitch?|11|10|9|12§كم لاعبًا لفريق كرة القدم داخل الملعب؟|11|10|9|12
Which country won the 2022 men's World Cup?|Argentina|France|Brazil|Croatia§من فاز بكأس العالم 2022؟|الأرجنتين|فرنسا|البرازيل|كرواتيا
Which country hosted the 2022 men's World Cup?|Qatar|Russia|Japan|Morocco§أي دولة استضافت كأس العالم 2022؟|قطر|روسيا|اليابان|المغرب
What is the largest ocean?|Pacific|Atlantic|Indian|Arctic§ما أكبر محيط في العالم؟|الهادئ|الأطلسي|الهندي|المتجمد الشمالي
What is the fastest land animal?|Cheetah|Lion|Horse|Greyhound§ما أسرع حيوان على اليابسة؟|الفهد الصياد|الأسد|الحصان|الكلب السلوقي
How many bones does an adult human have?|206|150|306|96§كم عظمة في جسم الإنسان البالغ؟|206|150|306|96
What gas do plants take in to make food?|Carbon dioxide|Oxygen|Nitrogen|Helium§أي غاز يأخذه النبات ليصنع غذاءه؟|ثاني أكسيد الكربون|الأكسجين|النيتروجين|الهيليوم
Who was the first person in space?|Yuri Gagarin|Neil Armstrong|Buzz Aldrin|John Glenn§من أول إنسان وصل إلى الفضاء؟|يوري غاغارين|نيل أرمسترونغ|باز ألدرين|جون غلين
In which year did people first walk on the Moon?|1969|1959|1979|1989§في أي سنة مشى الإنسان على القمر أول مرة؟|1969|1959|1979|1989
What is the hardest natural material?|Diamond|Gold|Iron|Marble§ما أقسى مادة في الطبيعة؟|الألماس|الذهب|الحديد|الرخام
Which country has the city of Petra?|Jordan|Egypt|Syria|Oman§في أي دولة تقع مدينة البتراء؟|الأردن|مصر|سوريا|عُمان
What is the tallest building in the world?|Burj Khalifa|Eiffel Tower|Empire State Building|Big Ben§ما أطول مبنى في العالم؟|برج خليفة|برج إيفل|إمباير ستيت|بيغ بن
Which spice comes from crocus flowers?|Saffron|Turmeric|Cumin|Cinnamon§أي بهار غالٍ يُقطف خيوطًا من زهرة بنفسجية؟|الزعفران|الكركم|الكمون|القرفة
What do bees collect to make honey?|Nectar|Leaves|Rain|Sand§ماذا يجمع النحل ليصنع العسل؟|الرحيق|الأوراق|المطر|الرمل
How many strings does a standard violin have?|4|5|6|8§كم وترًا للكمان؟|4|5|6|8
How many strings does a standard guitar have?|6|4|5|8§كم وترًا للغيتار العادي؟|6|4|5|8
Which animal is called the ship of the desert?|Camel|Horse|Donkey|Elephant§من يُلقَّب بسفينة الصحراء؟|الجمل|الحصان|الحمار|الفيل
What is the longest river in Africa?|Nile|Congo|Niger|Zambezi§ما أطول نهر في أفريقيا؟|النيل|الكونغو|النيجر|زمبيزي
Which planet is known as the Red Planet?|Mars|Jupiter|Mercury|Neptune§أي كوكب يُسمى الكوكب الأحمر؟|المريخ|المشتري|عطارد|نبتون
Which mammal can truly fly?|Bat|Squirrel|Monkey|Cat§ما الحيوان الثديي الذي يطير فعلًا؟|الخفاش|السنجاب|القرد|القط
Who painted the Mona Lisa?|Leonardo da Vinci|Picasso|Van Gogh|Michelangelo§من رسم الموناليزا؟|ليوناردو دافنشي|بيكاسو|فان غوخ|مايكل أنجلو
What is the currency of Japan?|Yen|Won|Yuan|Rupee§ما عملة اليابان؟|الين|الوون|اليوان|الروبية
Who tells the stories in One Thousand and One Nights?|Scheherazade|Cleopatra|Morgiana|Zenobia§من تروي الحكايات في ألف ليلة وليلة؟|شهرزاد|كليوباترا|مرجانة|زنوبيا
Which ancient land invented cuneiform writing?|Mesopotamia|Greece|Rome|China§أين ظهرت الكتابة المسمارية؟|بلاد الرافدين|اليونان|روما|الصين
What is the largest animal ever known to live?|Blue whale|Elephant|T. rex|Giraffe§ما أكبر حيوان عرفته الأرض؟|الحوت الأزرق|الفيل|الديناصور تي ركس|الزرافة
How many minutes is a soccer match without extra time?|90|60|80|100§كم دقيقة مباراة كرة القدم بدون وقت إضافي؟|90|60|80|100
In chess, which piece moves in an L shape?|Knight|Bishop|Rook|Queen§في الشطرنج، أي قطعة تتحرك على شكل حرف L؟|الحصان|الفيل|القلعة|الوزير
Which city sits on two continents?|Istanbul|Cairo|Paris|Dubai§أي مدينة تقع في قارتين؟|إسطنبول|القاهرة|باريس|دبي
What is the smallest country in the world?|Vatican City|Monaco|Bahrain|Malta§ما أصغر دولة في العالم؟|الفاتيكان|موناكو|البحرين|مالطا
Which fruit has its seeds on the outside?|Strawberry|Apple|Grape|Orange§أي فاكهة بذورها من الخارج؟|الفراولة|التفاح|العنب|البرتقال
What is sushi rice seasoned with?|Vinegar|Butter|Honey|Ketchup§بماذا يُتبَّل أرز السوشي؟|الخل|الزبدة|العسل|الكاتشب
Which ocean animal has a horn-like tusk?|Narwhal|Dolphin|Shark|Seal§أي حيوان بحري له ناب طويل يشبه القرن؟|كركدن البحر|الدلفين|القرش|الفقمة
How many zeros are in one million?|6|5|7|9§كم صفرًا في المليون؟|6|5|7|9
What is the capital of Canada?|Ottawa|Toronto|Vancouver|Montreal§ما عاصمة كندا؟|أوتاوا|تورونتو|فانكوفر|مونتريال
What is the capital of Morocco?|Rabat|Casablanca|Marrakesh|Fez§ما عاصمة المغرب؟|الرباط|الدار البيضاء|مراكش|فاس
Which country gave the Statue of Liberty to the US?|France|Italy|Spain|Britain§أي دولة أهدت تمثال الحرية لأمريكا؟|فرنسا|إيطاليا|إسبانيا|بريطانيا
Which bird can fly backwards?|Hummingbird|Eagle|Pigeon|Owl§أي طائر يستطيع الطيران إلى الخلف؟|الطائر الطنان|النسر|الحمامة|البومة
Which metal is liquid at room temperature?|Mercury|Silver|Copper|Lead§أي معدن يكون سائلًا في حرارة الغرفة؟|الزئبق|الفضة|النحاس|الرصاص
How many cards are in a deck without jokers?|52|48|54|60§كم ورقة في الكوتشينة بدون الجوكر؟|52|48|54|60
What is a perfect score in bowling?|300|100|200|500§ما النتيجة الكاملة في البولينغ؟|300|100|200|500
In Minecraft, which mob hisses and explodes?|Creeper|Zombie|Skeleton|Enderman§في ماينكرافت، من الوحش الذي يقترب وينفجر؟|كريبر|زومبي|سكيليتون|إندرمان
How long does sunlight take to reach Earth?|About 8 minutes|About 8 seconds|About 1 hour|About 1 day§كم يستغرق ضوء الشمس ليصل إلى الأرض؟|حوالي 8 دقائق|حوالي 8 ثوانٍ|حوالي ساعة|حوالي يوم
What is the largest organ of the body?|Skin|Heart|Brain|Liver§ما أكبر عضو في جسم الإنسان؟|الجلد|القلب|الدماغ|الكبد
Which language has the most native speakers?|Mandarin Chinese|English|Arabic|French§أي لغة لديها أكبر عدد من المتحدثين الأصليين؟|الصينية|الإنجليزية|العربية|الفرنسية
Dates grow on which tree?|Palm|Olive|Fig|Oak§على أي شجرة ينمو التمر؟|النخلة|الزيتون|التين|البلوط
What is baklava usually layered with?|Nuts|Cheese|Rice|Fish§بماذا تُحشى البقلاوة عادةً؟|المكسرات|الجبن|الأرز|السمك
Which sense do dogs rely on most?|Smell|Sight|Taste|Touch§على أي حاسة يعتمد الكلب أكثر؟|الشم|البصر|التذوق|اللمس
How many Olympic rings are there?|5|4|6|7§كم حلقة في شعار الأولمبياد؟|5|4|6|7
How long is a marathon?|About 42 km|About 21 km|About 30 km|About 60 km§كم طول الماراثون؟|حوالي 42 كم|حوالي 21 كم|حوالي 30 كم|حوالي 60 كم
Which volcano buried Pompeii?|Vesuvius|Etna|Fuji|Kilimanjaro§أي بركان دفن مدينة بومبي؟|فيزوف|إتنا|فوجي|كليمنجارو
Who was the first woman to win a Nobel Prize?|Marie Curie|Ada Lovelace|Mother Teresa|Jane Austen§من أول امرأة فازت بجائزة نوبل؟|ماري كوري|آدا لوفلايس|الأم تيريزا|جين أوستن
Which sea is so salty that people float easily?|Dead Sea|Red Sea|Black Sea|Baltic Sea§أي بحر ملوحته تجعلك تطفو بسهولة؟|البحر الميت|البحر الأحمر|البحر الأسود|بحر البلطيق
In which country is Machu Picchu?|Peru|Mexico|Chile|Brazil§في أي دولة تقع ماتشو بيتشو؟|بيرو|المكسيك|تشيلي|البرازيل
How many days are in a leap year?|366|365|364|360§كم يومًا في السنة الكبيسة؟|366|365|364|360
`),
WHO: L(`
leave you on read for three days§يشوف رسالتك وما يرد ثلاث أيام
go viral for the wrong reason§يصير ترند لسبب غلط
start a business and quit in a week§يفتح مشروع ويسكره بعد أسبوع
buy something at 3 a.m. and regret it§يشتري شي الساعة 3 الفجر ويندم
cancel plans five minutes before§يلغي الطلعة قبلها بخمس دقائق
laugh at the worst moment§يضحك في أسوأ لحظة
get lost even with a map§يضيع حتى مع الخريطة
eat the last slice and say nothing§يأكل آخر قطعة ويسكت
fall asleep during the movie§ينام قبل ما يخلص الفيلم
become famous by accident§يصير مشهور بالصدفة
talk to cats as if they answer§يسولف مع القطط كأنها ترد
walk into a room and forget why§يدخل الغرفة وينسى ليش دخل
win an argument with a wall§يتجادل مع الحائط ويفوز
burn the toast§يحرق الخبز المحمص
cry at a commercial§يبكي من إعلان
survive on a desert island§ينجو في جزيرة مهجورة
show up an hour late§يوصل متأخر ساعة
say "I'm on my way" from bed§يقول "أنا بالطريق" وهو بالسرير
sing loudly with the wrong words§يغني بصوت عالي وبكلمات غلط
tell the same story twice in one night§يعيد نفس القصة مرتين بنفس الليلة
text the wrong person§يرسل رسالة للشخص الغلط
make a friend while waiting in line§يصادق شخصًا وهو واقف بالطابور
look for the phone that is in their hand§يدور على الجوال وهو بيده
cheat at a board game§يغش باللعبة
dance first at every wedding§أول من يرقص بكل عرس
pack three suitcases for one night§ياخذ ثلاث حقائب لليلة وحدة
spend all their money on snacks§يصرف كل فلوسه على الأكل
take 50 photos before eating§يصور الأكل 50 صورة قبل ما ياكل
answer a call with "who is this?"§يرد على التلفون "منو معي؟"
send ten voice notes instead of one text§يرسل عشر رسائل صوتية بدل جملة
fight over who pays the bill§يتخانق على من يدفع الحساب
give advice nobody asked for§يعطي نصائح محد طلبها
wake up everyone on a holiday§يصحي الكل يوم العطلة
beat everyone at video games§يغلب الكل بألعاب الفيديو
become the boss of a big company§يصير مدير شركة كبيرة
know everybody's news first§يعرف أخبار الكل قبل الكل
drink tea at 2 a.m.§يشرب شاي الساعة 2 الفجر
`),
RATHER: L(`
Work from a beach|Work with your best friends§تشتغل من البحر|تشتغل مع أعز أصحابك
Lose all your photos|Lose all your chats§تفقد كل صورك|تفقد كل محادثاتك
Be famous online|Be rich and unknown§مشهور على الإنترنت|غني وما يعرفك أحد
Always know when people lie|Always get away with lying§تعرف كل من يكذب عليك|محد يكشف كذبك أبدًا
Restart your life at 15|Skip ahead to 40§ترجع لعمر 15|تقفز لعمر 40
No music for a year|No movies for a year§سنة بدون موسيقى|سنة بدون أفلام
Sing instead of talking|Dance instead of walking§تغني بدل ما تتكلم|ترقص بدل ما تمشي
Only breakfast food forever|Only dinner food forever§أكل الفطور طول العمر|أكل العشاء طول العمر
Fly, but only knee-high|Be invisible, but only when alone§تطير بس على ارتفاع ركبتك|تختفي بس لما تكون وحدك
Live in a treehouse|Live on a boat§تعيش في بيت على شجرة|تعيش في قارب
Know every language|Play every instrument§تعرف كل اللغات|تعزف كل الآلات
Meet your ancestors|Meet your great-grandchildren§تقابل أجدادك القدماء|تقابل أحفاد أحفادك
Have a rewind button|Have a pause button§عندك زر رجوع بالزمن|عندك زر إيقاف الزمن
Always ten minutes late|Always one hour early§دائمًا متأخر 10 دقائق|دائمًا مبكر ساعة
No phone for a month|No sweets for a month§شهر بدون جوال|شهر بدون حلويات
Funniest in the room|Smartest in the room§أكثر واحد يضحّك|أذكى واحد بالقعدة
Camp in the desert|Stay in a city hotel§تخييم بالبر|فندق بالمدينة
Eat a whole lemon|Eat a whole onion§تاكل ليمونة كاملة|تاكل بصلة كاملة
Never wash dishes again|Never fold clothes again§ما تغسل صحون أبدًا|ما تطوي ملابس أبدًا
A theme song when you walk in|A narrator for your whole day§موسيقى كلما دخلت مكان|معلّق يوصف يومك كله
Be a famous chef|Be a famous athlete§طباخ مشهور|رياضي مشهور
A robot that cooks|A robot that cleans§روبوت يطبخ|روبوت ينظف
Tea forever|Coffee forever§شاي طول العمر|قهوة طول العمر
Summer all year|Winter all year§صيف طول السنة|شتاء طول السنة
Free travel for life|Free food for life§سفر مجاني للأبد|أكل مجاني للأبد
Lose your voice for a day|Lose your phone for a day§تفقد صوتك يومًا|تفقد جوالك يومًا
Read minds|See the future§تقرأ الأفكار|تشوف المستقبل
Win a match on penalties|Win a match 7-0§تفوز بركلات الترجيح|تفوز 7-0
`),
FIB: L(`
The national animal of Scotland is the ___.|unicorn§الحيوان الوطني لاسكتلندا هو ___.|اليونيكورن
Wombat poop is shaped like ___.|cubes§براز حيوان الومبت شكله ___.|مكعبات
Bubble wrap was first invented to be ___.|wallpaper§اختُرع نايلون الفقاعات أول مرة ليكون ___.|ورق جدران
In 1932, soldiers in Australia lost a "war" against ___.|emus§في عام 1932 خسر جنود أستراليا "حربًا" ضد ___.|طيور الإيمو
In 1518, people in the city of Strasbourg could not stop ___.|dancing§في عام 1518 لم يستطع سكان مدينة ستراسبورغ التوقف عن ___.|الرقص
The first product ever scanned with a supermarket barcode was ___.|chewing gum§أول منتج مُسح باركوده في سوبرماركت كان ___.|علكة
In the 1830s in America, ketchup was sold as ___.|medicine§في ثلاثينيات القرن التاسع عشر في أمريكا بيع الكاتشب على أنه ___.|دواء
Before orange ones became common, many carrots were ___.|purple§قبل انتشار الجزر البرتقالي كان لون كثير من الجزر ___.|بنفسجي
While they sleep, sea otters sometimes hold ___.|paws§أثناء النوم تمسك ثعالب البحر أحيانًا ___.|أيدي بعضها
A story says Napoleon was once chased by a crowd of ___.|rabbits§تقول الحكاية إن نابليون طاردته مجموعة من ___.|الأرانب
On hot days, the Eiffel Tower can become ___.|taller§في الأيام الحارة يصبح برج إيفل ___.|أطول
Nintendo started in 1889 by making ___.|playing cards§بدأت نينتندو عام 1889 بصناعة ___.|أوراق اللعب
By number made each year, LEGO is one of the world's biggest makers of ___.|tires§من حيث العدد، ليغو من أكبر مصنّعي العالم في ___.|الإطارات
In Iceland, road plans have been changed to avoid disturbing ___.|elves§في آيسلندا تغيّرت خطط طرق حتى لا تُزعج ___.|الجن (الإلف)
Tennis balls became yellow so people could see them better on ___.|TV§أصبحت كرات التنس صفراء لتظهر أوضح على ___.|التلفزيون
Koalas have ___ that look almost human.|fingerprints§لدى الكوالا ___ تشبه البشر كثيرًا.|بصمات أصابع
The shortest war in history lasted about ___.|38 minutes§أقصر حرب في التاريخ استمرت حوالي ___.|38 دقيقة
In seahorses, the males are the ones that ___.|give birth§في فرس البحر، الذكر هو الذي ___.|يلد
Hippos make their own sunscreen, and its color is ___.|red§يفرز فرس النهر واقي شمس طبيعيًا لونه ___.|أحمر
House cats cannot taste ___.|sweetness§القطط لا تستطيع تذوق ___.|الحلاوة
Some male penguins win a partner by giving her ___.|a pebble§بعض ذكور البطريق تكسب قلب الأنثى بهدية هي ___.|حصاة
Astronauts say space smells a little like ___.|burnt steak§يقول رواد الفضاء إن رائحة الفضاء تشبه ___.|لحمًا مشويًا محروقًا
In Switzerland, the law says you should not keep only one ___.|guinea pig§في سويسرا لا يسمح القانون بتربية ___ واحد لوحده.|خنزير غينيا
The man who designed the Pringles can had some of his ashes buried in ___.|a Pringles can§مصمم علبة برينغلز دُفن جزء من رماده في ___.|علبة برينغلز
On Venus, one day is longer than one ___.|year§على كوكب الزهرة، اليوم أطول من ___.|السنة
Japan has a small island famous for being full of ___.|rabbits§في اليابان جزيرة صغيرة مشهورة بأنها مليئة بـ___.|الأرانب
Legend says Britain will fall if the ___ leave the Tower of London.|ravens§تقول الأسطورة إن بريطانيا ستسقط إذا غادرت ___ برج لندن.|الغربان
Scientists found that cows are calmer when they are with their ___.|best friend§وجد العلماء أن البقرة تهدأ عندما تكون مع ___.|صديقتها المفضلة
`),
// Odd Bird Out: a topic, then its words
TOPICS: `
Food§أكل: Pizza§بيتزا, Kebab§كباب, Sushi§سوشي, Falafel§فلافل, Burger§برغر, Soup§شوربة, Ice cream§آيس كريم, Pancakes§بان كيك, Biryani§برياني, Popcorn§فشار, Watermelon§بطيخ, Shawarma§شاورما
Places§أماكن: Airport§مطار, Beach§شاطئ, School§مدرسة, Hospital§مستشفى, Cinema§سينما, Zoo§حديقة حيوان, Gym§نادي رياضي, Desert§صحراء, Supermarket§سوبرماركت, Wedding hall§قاعة أعراس, Library§مكتبة, Barber shop§حلاق
Animals§حيوانات: Cat§قطة, Camel§جمل, Penguin§بطريق, Elephant§فيل, Shark§قرش, Monkey§قرد, Parrot§ببغاء, Giraffe§زرافة, Snake§أفعى, Rabbit§أرنب, Lion§أسد, Turtle§سلحفاة
At home§بالبيت: Fridge§ثلاجة, Sofa§كنبة, Mirror§مرآة, Remote control§ريموت, Pillow§مخدة, Kettle§غلاية, Vacuum§مكنسة, Doorbell§جرس الباب, Slippers§نعال, Charger§شاحن, Blanket§بطانية, Oven§فرن
Jobs§مهن: Doctor§طبيب, Teacher§معلم, Pilot§طيار, Chef§طباخ, Firefighter§إطفائي, Farmer§مزارع, Taxi driver§سائق تكسي, Goalkeeper§حارس مرمى, Dentist§طبيب أسنان, Photographer§مصور, Astronaut§رائد فضاء, Judge§قاضي
Fun§ترفيه: Football match§مباراة كرة قدم, Birthday party§عيد ميلاد, Camping§تخييم, Swimming§سباحة, Video games§ألعاب فيديو, Karaoke§كاريوكي, Picnic§نزهة, Roller coaster§قطار الملاهي, Fishing§صيد سمك, Shopping§تسوق, Bowling§بولينغ, Road trip§رحلة بالسيارة
`.trim().split('\n').map(l => { const i = l.indexOf(':'); return {n: l.slice(0, i).split('§'), w: l.slice(i + 1).split(',').map(x => x.trim().split('§'))}; }),
DRAW: `Cat§قطة,Sun§شمس,House§بيت,Car§سيارة,Fish§سمكة,Tree§شجرة,Banana§موزة,Airplane§طائرة,Umbrella§مظلة,Camel§جمل,Pizza§بيتزا,Glasses§نظارة,Snake§أفعى,Clock§ساعة,Guitar§غيتار,Rocket§صاروخ,Teapot§إبريق شاي,Spider§عنكبوت,Crown§تاج,Boat§قارب,Bicycle§دراجة,Ice cream§آيس كريم,Elephant§فيل,Ghost§شبح,Key§مفتاح,Football§كرة قدم,Lamp§مصباح,Shoe§حذاء,Mountain§جبل,Moon§هلال,Palm tree§نخلة,Butterfly§فراشة,Toothbrush§فرشاة أسنان,Phone§جوال,Chair§كرسي,Ladder§سلم,Snowman§رجل ثلج,Octopus§أخطبوط,Cake§كيكة,Fire§نار,Tent§خيمة,Robot§روبوت,Egg§بيضة,Scissors§مقص,Heart§قلب,Star§نجمة,Mushroom§فطر,Turtle§سلحفاة,Hat§قبعة,Bridge§جسر,Volcano§بركان,Balloon§بالون,Fork§شوكة,Train§قطار,Rabbit§أرنب,Cactus§صبار`.split(',').map(x => x.split('§')),
DEFEND: L(`
defend yourself in 20 seconds!§دافع عن نفسك في 20 ثانية!
tell us about the last time it happened.§احكِ لنا آخر مرة صارت.
act it out for everyone.§مثّلها قدام الكل.
take a bow. You earned it.§انحنِ للجمهور، تستاهل.
name who should have won instead.§قل لنا من كان المفروض يفوز بدلك.
`),
FORFEIT: L(`
Speak like a robot until the next game.§تكلم مثل الروبوت حتى اللعبة القادمة.
Give everyone here a compliment.§امدح كل شخص موجود.
Sing one line of any song, with feeling.§غنِّ سطرًا من أي أغنية، بإحساس.
Impersonate someone here until they guess who.§قلّد شخصًا من الموجودين حتى يعرفوه.
Bring everyone a drink or a snack.§جيب للكل شي يشربونه أو ياكلونه.
Tell your worst joke with a serious face.§قل أسخف نكتة عندك وأنت جاد.
Balance something on your head for 20 seconds.§وازن شيئًا على رأسك 20 ثانية.
Dance with no music for 15 seconds.§ارقص 15 ثانية بدون موسيقى.
Take the next group photo.§أنت مصور الصورة الجماعية القادمة.
Speak only in questions for two minutes.§تكلم بالأسئلة فقط لمدة دقيقتين.
Talk in slow motion for one minute.§تكلم وتحرك بالحركة البطيئة دقيقة كاملة.
`)
};

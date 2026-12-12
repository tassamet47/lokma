/* Lokma İngilizce — içerik
   Kelime satırı:  ingilizce | türkçe anlamı | örnek cümle
   Kalıp satırı:   kalıp | anlamı | örnek cümle
   Görev satırı:   tür (write = yazmalı, do = yapmalı) | görev | ipucu
   Yeni içerik eklemek için ilgili listeye aynı biçimde satır eklemen yeterli. */

const WORDS_RAW = {
A1: `apple|elma|I eat an apple every morning.
water|su|Can I have a glass of water?
house|ev|My house is near the school.
family|aile|I love my family.
friend|arkadaş|She is my best friend.
book|kitap|This book is very interesting.
car|araba|His car is red.
dog|köpek|The dog is sleeping.
cat|kedi|My cat likes milk.
school|okul|The school starts at nine.
teacher|öğretmen|Our teacher is very kind.
student|öğrenci|He is a good student.
morning|sabah|I drink coffee in the morning.
night|gece|Good night, see you tomorrow.
day|gün|Have a nice day!
week|hafta|I go to the gym three times a week.
year|yıl|This year was great.
time|zaman / saat|What time is it?
money|para|I don't have much money.
food|yemek / yiyecek|The food here is delicious.
bread|ekmek|We buy fresh bread every day.
milk|süt|Do you want milk in your tea?
tea|çay|Turkish people drink a lot of tea.
coffee|kahve|I need a cup of coffee.
city|şehir|Istanbul is a big city.
street|sokak|The street is very quiet.
door|kapı|Please close the door.
window|pencere|Open the window, please.
table|masa|The keys are on the table.
chair|sandalye|Sit on this chair.
room|oda|My room is small but cozy.
kitchen|mutfak|Mom is cooking in the kitchen.
bed|yatak|I go to bed at eleven.
phone|telefon|My phone is on the desk.
happy|mutlu|I am happy today.
sad|üzgün|Why are you sad?
big|büyük|They live in a big house.
small|küçük|I have a small bag.
hot|sıcak|It is very hot in summer.
cold|soğuk|The water is cold.
new|yeni|I bought a new phone.
old|eski / yaşlı|This is an old song.
good|iyi|That is a good idea.
bad|kötü|The weather is bad today.
beautiful|güzel|What a beautiful view!
easy|kolay|This test is easy.
hard|zor|Learning a language is not hard.
fast|hızlı|He runs very fast.
slow|yavaş|The bus is slow today.
cheap|ucuz|This shirt is cheap.
expensive|pahalı|The hotel is too expensive.
hungry|aç|I am hungry, let's eat.
tired|yorgun|She is tired after work.
eat|yemek yemek|We eat dinner at seven.
drink|içmek|Drink more water.
go|gitmek|I go to work by bus.
come|gelmek|Come here, please.
see|görmek|I can see the sea from here.
look|bakmak|Look at this photo!
listen|dinlemek|Listen to the teacher.
speak|konuşmak|Do you speak English?
read|okumak|I read before I sleep.
write|yazmak|Write your name here.
close|kapatmak|Close your eyes.
buy|satın almak|I want to buy a ticket.
sleep|uyumak|Babies sleep a lot.
work|çalışmak / iş|I work in an office.
play|oynamak|The kids play in the park.
want|istemek|I want a new bike.
like|sevmek / hoşlanmak|I like pizza.
know|bilmek|I know the answer.
help|yardım etmek|Can you help me?
walk|yürümek|We walk to school.
run|koşmak|I run every morning.
today|bugün|Today is Monday.
tomorrow|yarın|See you tomorrow.
yesterday|dün|I was at home yesterday.
always|her zaman|She is always late.
never|asla / hiç|I never eat meat.
often|sık sık|We often go to the cinema.
here|burada / buraya|I am here.
there|orada / oraya|Put the bag there.
now|şimdi|I am busy now.
weather|hava durumu|The weather is sunny.
rain|yağmur|I love the sound of rain.
sun|güneş|The sun is shining.
red|kırmızı|She has a red dress.
blue|mavi|The sky is blue.
green|yeşil|The trees are green.
mother|anne|My mother is a nurse.
father|baba|My father works in a bank.
brother|erkek kardeş|My brother is ten years old.
sister|kız kardeş|I have one sister.
child|çocuk|The child is playing.
name|isim|What is your name?
hand|el|Raise your hand.
head|baş / kafa|My head hurts.
eye|göz|I have something in my eye.
shop|dükkân / mağaza|The shop opens at ten.
ticket|bilet|I lost my ticket.`,

A2: `borrow|ödünç almak|Can I borrow your pen?
lend|ödünç vermek|I can lend you some money.
choose|seçmek|Choose one color.
decide|karar vermek|I can't decide what to wear.
forget|unutmak|Don't forget your keys.
remember|hatırlamak|I remember his face.
arrive|varmak / ulaşmak|The train will arrive at five.
leave|ayrılmak / bırakmak|We leave home at eight.
travel|seyahat etmek|I want to travel around the world.
visit|ziyaret etmek|We visit my grandparents on Sundays.
invite|davet etmek|They always invite us to dinner.
explain|açıklamak|Can you explain this word?
practice|pratik yapmak|I practice English every day.
improve|geliştirmek|Reading helps you improve your vocabulary.
prepare|hazırlamak|She is going to prepare breakfast.
spend|harcamak / geçirmek|I spend too much time on my phone.
save|biriktirmek / kaydetmek|I save money for a holiday.
wait|beklemek|Please wait a minute.
worry|endişelenmek|Don't worry, it will be fine.
hope|umut etmek|I hope you feel better.
believe|inanmak|I believe in you.
agree|katılmak / aynı fikirde olmak|I agree with you.
answer|cevap|Do you know the answer?
question|soru|Can I ask a question?
problem|sorun|There is a problem with my computer.
idea|fikir|That's a great idea!
reason|sebep|Tell me the reason.
mistake|hata|Everyone makes a mistake sometimes.
chance|şans / fırsat|Give me a chance.
holiday|tatil|We are on holiday next week.
journey|yolculuk|The journey takes two hours.
luggage|bagaj|Where is my luggage?
airport|havalimanı|I'll pick you up at the airport.
hospital|hastane|He works at a hospital.
health|sağlık|Sleep is important for your health.
medicine|ilaç|Take this medicine twice a day.
neighbor|komşu|Our neighbor has a big dog.
guest|misafir|We have a guest tonight.
customer|müşteri|The customer is always right.
price|fiyat|What is the price of this bag?
bill|hesap / fatura|Can we have the bill, please?
appointment|randevu|I have a doctor's appointment.
meeting|toplantı|The meeting starts at ten.
weekend|hafta sonu|What did you do at the weekend?
noise|gürültü|The noise is too loud.
gift|hediye|This gift is for you.
dream|rüya / hayal|I had a strange dream last night.
memory|anı / hafıza|That is my favorite memory.
busy|meşgul|I'm busy right now.
free|boş / ücretsiz|Are you free tonight?
early|erken|I wake up early.
late|geç|Sorry, I'm late.
ready|hazır|Are you ready?
quiet|sessiz|The library is quiet.
loud|yüksek sesli|The music is too loud.
dangerous|tehlikeli|Swimming here is dangerous.
safe|güvenli|This area is safe.
strong|güçlü|He is very strong.
weak|zayıf / güçsüz|I feel weak today.
kind|nazik|She is kind to everyone.
polite|kibar|Be polite to customers.
funny|komik|That movie was so funny.
boring|sıkıcı|The lesson was boring.
interesting|ilginç|What an interesting story!
famous|ünlü|He is a famous singer.
healthy|sağlıklı|Eat healthy food.
comfortable|rahat|These shoes are comfortable.
crowded|kalabalık|The bus was crowded.
empty|boş|The fridge is empty.
full|dolu / tok|I'm full, thank you.
different|farklı|We are very different.
same|aynı|We have the same phone.
enough|yeterli / yeterince|Do we have enough time?
almost|neredeyse|I'm almost ready.
already|zaten / çoktan|I have already eaten.
yet|henüz|I haven't finished yet.
still|hâlâ|Are you still at work?
together|birlikte|Let's work together.
maybe|belki|Maybe we can meet tomorrow.
usually|genellikle|I usually walk to work.
sometimes|bazen|Sometimes I cook at home.
outside|dışarıda|Let's eat outside.
inside|içeride / içeri|It's cold, come inside.
through|içinden / arasından|We walked through the park.
during|sırasında|Don't talk during the film.
until|-e kadar|Wait until I come back.
because|çünkü|I stayed home because it was raining.
although|-e rağmen / -dığı halde|Although it was cold, we went out.
however|ancak / fakat|It's expensive. However, it's good.
pay|ödemek|Can I pay by card?
send|göndermek|Send me a message.
win|kazanmak|I hope our team will win.
lose|kaybetmek|Don't lose your ticket.
grow|büyümek / yetiştirmek|Children grow fast.
build|inşa etmek|They want to build a new bridge.
carry|taşımak|Can you carry this box?
fix|tamir etmek|Can you fix my bike?
share|paylaşmak|Let's share the pizza.
check|kontrol etmek|Check your email.
miss|özlemek / kaçırmak|I miss you.`,

B1: `achieve|başarmak|You can achieve your goals.
afford|(parası) yetmek|I can't afford a new car.
avoid|kaçınmak|Try to avoid sugar.
complain|şikâyet etmek|Don't complain about small things.
consider|göz önünde bulundurmak|Consider all your options.
convince|ikna etmek|I tried to convince him to come.
deal with|başa çıkmak / ilgilenmek|I can deal with this problem.
depend|bağlı olmak|The result will depend on you.
encourage|cesaretlendirmek|My parents always encourage me.
expect|beklemek / ummak|I didn't expect to see you here.
manage|yönetmek / başarmak|She can manage a big team.
mention|bahsetmek|Did he mention the party?
notice|fark etmek|Did you notice his new haircut?
offer|teklif etmek / sunmak|They offer free coffee here.
pretend|-mış gibi yapmak|Don't pretend you didn't hear me.
recommend|tavsiye etmek|Can you recommend a good book?
refuse|reddetmek|I refuse to give up.
reduce|azaltmak|We need to reduce waste.
replace|değiştirmek / yerine koymak|We should replace the old batteries.
require|gerektirmek|This job will require patience.
solve|çözmek|We can solve this together.
suggest|önermek|I suggest we take a taxi.
support|destek / desteklemek|Thank you for your support.
trust|güvenmek|I trust my friends.
waste|boşa harcamak / israf|Don't waste your time.
apologize|özür dilemek|I want to apologize for my mistake.
attend|katılmak (bir etkinliğe)|I will attend the meeting.
compare|karşılaştırmak|Don't compare yourself to others.
describe|tarif etmek / betimlemek|Can you describe the man?
develop|geliştirmek|We need to develop new skills.
discover|keşfetmek|I want to discover new places.
earn|kazanmak (para)|How much do you earn?
fail|başarısız olmak|Don't be afraid to fail.
gain|kazanmak / elde etmek|You will gain experience.
hesitate|tereddüt etmek|Don't hesitate to ask.
increase|artmak / artırmak|Prices increase every year.
involve|içermek / kapsamak|The job will involve travel.
lack|eksiklik / yokluk|The problem is a lack of time.
opinion|görüş / fikir|In my opinion, it's a good idea.
advice|tavsiye / öğüt|Can I give you some advice?
experience|deneyim|She has a lot of experience.
opportunity|fırsat|This is a great opportunity.
habit|alışkanlık|Reading is a good habit.
goal|hedef|My goal is to speak English fluently.
skill|beceri|Cooking is a useful skill.
knowledge|bilgi|Knowledge is power.
environment|çevre|We must protect the environment.
society|toplum|Social media changes society.
solution|çözüm|We found a solution.
result|sonuç|The result was surprising.
effect|etki|Coffee has an effect on sleep.
benefit|fayda|What is the benefit of this plan?
challenge|zorluk / meydan okuma|Learning English is a fun challenge.
attitude|tutum / tavır|She has a positive attitude.
behavior|davranış|His behavior was strange.
argument|tartışma / argüman|We had an argument yesterday.
relationship|ilişki|They have a good relationship.
career|kariyer|She wants a career in medicine.
salary|maaş|The salary is good.
deadline|son teslim tarihi|The deadline is Friday.
schedule|program / takvim|My schedule is full this week.
reservation|rezervasyon|I have a reservation for two.
receipt|fiş / makbuz|Can I have a receipt?
advantage|avantaj|Speaking two languages is an advantage.
emergency|acil durum|Call 112 in an emergency.
accident|kaza|There was an accident on the road.
available|müsait / mevcut|Is this room available?
aware|farkında|I'm aware of the problem.
confident|kendinden emin|Be confident when you speak.
curious|meraklı|Children are curious about everything.
disappointed|hayal kırıklığına uğramış|I was disappointed with the film.
embarrassed|utanmış / mahcup|I felt embarrassed when I fell.
grateful|minnettar|I'm grateful for your help.
honest|dürüst|Please be honest with me.
jealous|kıskanç|He is jealous of his brother.
nervous|gergin|I'm nervous about the exam.
patient|sabırlı|Be patient, it takes time.
proud|gururlu|I'm proud of you.
reliable|güvenilir|She is a reliable friend.
responsible|sorumlu|Who is responsible for this?
similar|benzer|Our ideas are similar.
suitable|uygun|This film is not suitable for children.
upset|üzgün / morali bozuk|Why are you upset?
useful|faydalı / işe yarar|This app is very useful.
various|çeşitli|There are various ways to learn.
obvious|bariz / apaçık|The answer is obvious.
actually|aslında|Actually, I don't like coffee.
eventually|sonunda|Eventually, he found a job.
probably|muhtemelen|It will probably rain.
recently|son zamanlarda|I've been busy recently.
suddenly|aniden|Suddenly, the lights went out.
unfortunately|maalesef|Unfortunately, the shop is closed.
instead|onun yerine|Let's walk instead.
whether|-ıp -mayacağı|I don't know whether he will come.
otherwise|aksi takdirde|Hurry, otherwise we'll be late.
despite|-e rağmen|We went out despite the rain.
figure out|anlamak / çözmek|I can't figure out this puzzle.
give up|vazgeçmek / pes etmek|Never give up.
look forward to|dört gözle beklemek|I look forward to meeting you.
take care of|ilgilenmek / bakmak|I take care of my little sister.
come up with|(fikir) bulmak|She can come up with great ideas.
find out|öğrenmek / ortaya çıkarmak|I want to find out the truth.
put off|ertelemek|Don't put off your homework.
run out of|tükenmek / bitmek|We will run out of milk soon.`,

B2: `acknowledge|kabul etmek|He refused to acknowledge his mistake.
anticipate|öngörmek / beklemek|We anticipate some delays.
assume|varsaymak|Don't assume anything.
clarify|netleştirmek / açıklığa kavuşturmak|Could you clarify what you mean?
commit|kendini adamak / taahhüt etmek|I commit to studying every day.
contribute|katkıda bulunmak|Everyone can contribute to the project.
emphasize|vurgulamak|I want to emphasize this point.
evaluate|değerlendirmek|We need to evaluate the results.
exaggerate|abartmak|Don't exaggerate, it wasn't that bad.
implement|uygulamaya koymak|They will implement the new rules.
interpret|yorumlamak|How do you interpret this poem?
justify|gerekçelendirmek|Can you justify your decision?
maintain|sürdürmek / korumak|It's hard to maintain a healthy diet.
negotiate|pazarlık etmek / müzakere etmek|We need to negotiate the price.
overcome|üstesinden gelmek|You can overcome your fears.
overlook|gözden kaçırmak|It's easy to overlook small details.
pursue|peşinden gitmek|She decided to pursue her dreams.
reveal|ortaya çıkarmak|The study will reveal the truth.
struggle|zorlanmak / mücadele etmek|Many students struggle with grammar.
undermine|baltalamak / zayıflatmak|Lack of sleep can undermine your health.
adapt|uyum sağlamak|We must adapt to change.
enhance|geliştirmek / artırmak|Music can enhance your mood.
ensure|sağlamak / garantilemek|Please ensure the door is locked.
highlight|öne çıkarmak / vurgulamak|The report will highlight the main problems.
postpone|ertelemek|They had to postpone the meeting.
prioritize|önceliklendirmek|Learn to prioritize your tasks.
restore|onarmak / eski haline getirmek|They want to restore the old building.
thrive|gelişmek / serpilmek|Plants thrive in sunlight.
tackle|ele almak / uğraşmak|Let's tackle this problem together.
withdraw|(para) çekmek / geri çekilmek|I need to withdraw some cash.
approach|yaklaşım|We need a new approach.
assumption|varsayım|That's a dangerous assumption.
burden|yük|I don't want to be a burden.
consequence|(olumsuz) sonuç|Every action has a consequence.
controversy|tartışma / polemik|The decision caused controversy.
criticism|eleştiri|She can handle criticism well.
drawback|sakınca / dezavantaj|The main drawback is the cost.
evidence|kanıt|There is no evidence for that.
feedback|geri bildirim|Thanks for your feedback.
insight|içgörü / derin kavrayış|The book gives great insight into history.
issue|mesele / sorun|This is a serious issue.
outcome|sonuç / netice|We're happy with the outcome.
perspective|bakış açısı|Try to see it from my perspective.
priority|öncelik|Health is my top priority.
procedure|prosedür / işlem|Follow the procedure carefully.
resource|kaynak|Time is a valuable resource.
strategy|strateji|We need a better strategy.
tendency|eğilim|He has a tendency to exaggerate.
threat|tehdit|Climate change is a global threat.
trend|akım / eğilim|This is the latest trend.
accurate|doğru / kesin|The information is accurate.
ambitious|hırslı|She is very ambitious.
appropriate|uygun|Is this dress appropriate for the party?
competent|yetkin|He is a competent manager.
crucial|çok önemli / kritik|Sleep is crucial for learning.
deliberate|kasıtlı|It was a deliberate mistake.
efficient|verimli|This is an efficient method.
essential|gerekli / temel|Water is essential for life.
genuine|gerçek / içten|She showed genuine interest.
inevitable|kaçınılmaz|Change is inevitable.
reluctant|isteksiz|He was reluctant to help.
relevant|ilgili / alakalı|That's not relevant to our topic.
reasonable|makul|The price is reasonable.
significant|önemli / kayda değer|There was a significant change.
straightforward|basit / anlaşılır|The instructions are straightforward.
subtle|ince / belli belirsiz|There is a subtle difference.
sustainable|sürdürülebilir|We need sustainable energy.
thorough|titiz / kapsamlı|She did a thorough check.
vague|belirsiz / muğlak|His answer was vague.
versatile|çok yönlü|He is a versatile actor.
willing|istekli / gönüllü|Are you willing to help?
worthwhile|zahmete değer|Learning English is worthwhile.
consistent|tutarlı / istikrarlı|Be consistent with your practice.
overwhelmed|bunalmış|I feel overwhelmed with work.
apparently|görünüşe göre|Apparently, the shop is closing.
furthermore|üstelik / ayrıca|Furthermore, it's cheaper.
nevertheless|yine de|It was hard; nevertheless, we finished.
merely|sadece / yalnızca|It was merely a suggestion.
hardly|neredeyse hiç / zar zor|I can hardly hear you.
regardless|-e bakmaksızın|We'll go regardless of the weather.
whereas|oysa / -iken|I like tea, whereas she likes coffee.
somewhat|biraz / bir ölçüde|I was somewhat surprised.
bring up|(konu) açmak / yetiştirmek|Don't bring up politics at dinner.
carry out|gerçekleştirmek / yürütmek|They will carry out a survey.
cut down on|azaltmak|I'm trying to cut down on sugar.
get over|atlatmak|It took weeks to get over the flu.
hold on|beklemek (kısa süre)|Hold on, I'll check.
keep up with|ayak uydurmak|It's hard to keep up with technology.
look into|incelemek / araştırmak|We will look into the problem.
make up for|telafi etmek|I'll make up for lost time.
point out|belirtmek / dikkat çekmek|Let me point out one thing.
rule out|olasılık dışı bırakmak|We can't rule out that option.
set up|kurmak / ayarlamak|Let's set up a meeting.
stand out|öne çıkmak / göze çarpmak|Your CV should stand out.
take over|devralmak|Who will take over the company?
turn out|ortaya çıkmak / sonuçlanmak|Things will turn out fine.
wear off|(etkisi) geçmek|The pain will wear off soon.
bear in mind|aklında tutmak|Bear in mind that it's expensive.
get along with|iyi geçinmek|I get along with my colleagues.
come across|rastlamak|You may come across new words.`
};

const PHRASES_RAW = `How's it going?|Nasıl gidiyor?|Hey Tom, how's it going?
Nice to meet you.|Tanıştığıma memnun oldum.|Hi, I'm Ali. Nice to meet you.
Could you say that again?|Tekrar söyler misiniz?|Sorry, could you say that again?
What do you mean?|Ne demek istiyorsun?|What do you mean by that?
I'm just looking.|Sadece bakıyorum.|No thanks, I'm just looking.
Can I get the bill, please?|Hesabı alabilir miyim?|Excuse me, can I get the bill, please?
It's up to you.|Sana kalmış.|Pizza or pasta? It's up to you.
No worries.|Dert etme / Sorun değil.|"Sorry I'm late." "No worries."
I'm on my way.|Yoldayım, geliyorum.|I'm on my way, see you in ten minutes.
Take your time.|Acele etme.|Take your time, there's no rush.
That makes sense.|Mantıklı.|Oh, that makes sense now.
Let me think.|Bir düşüneyim.|Hmm, let me think about it.
Sounds good!|Olur! / Kulağa iyi geliyor!|Dinner at eight? Sounds good!
Never mind.|Boş ver / Önemli değil.|Never mind, I found it.
How much is it?|Ne kadar?|Excuse me, how much is it?
I'm looking forward to it.|Dört gözle bekliyorum.|The trip is next week. I'm looking forward to it.
Break a leg!|Bol şans! (sahneye çıkmadan önce)|Break a leg at your concert tonight!
It's a piece of cake.|Çocuk oyuncağı.|Don't worry, the test is a piece of cake.
Hang in there.|Dayan, pes etme.|Hang in there, it will get better.
Better late than never.|Geç olsun, güç olmasın.|You finally started? Better late than never!
Once in a blue moon.|Kırk yılda bir.|I eat fast food once in a blue moon.
Let's call it a day.|Bugünlük bu kadar.|We're tired. Let's call it a day.
I'm all ears.|Can kulağıyla dinliyorum.|Tell me the story, I'm all ears.
I'm under the weather.|Biraz keyifsizim / Hastayım.|I can't come today, I'm under the weather.
It costs an arm and a leg.|Çok pahalı / Dudak uçuklatan fiyat.|That phone costs an arm and a leg.
You'll get the hang of it.|Zamanla alışırsın.|English is hard at first, but you'll get the hang of it.
On second thought...|Bir daha düşündüm de...|On second thought, I'll have tea.
By the way...|Bu arada...|By the way, did you call Mom?
As far as I know...|Bildiğim kadarıyla...|As far as I know, the shop opens at nine.
To be honest...|Açıkçası...|To be honest, I didn't like the film.
In the long run...|Uzun vadede...|Exercise pays off in the long run.
Keep in touch!|İrtibatta kalalım!|It was nice seeing you. Keep in touch!
What's up?|Naber?|Hey, what's up?
I can't help it.|Elimde değil.|I laugh at his jokes, I can't help it.
It's not a big deal.|Büyütecek bir şey değil.|Don't worry, it's not a big deal.
I'm running late.|Geç kalıyorum.|Sorry, I'm running late. Start without me.
Make yourself at home.|Kendi evin gibi rahat ol.|Come in, make yourself at home.
Help yourself.|Buyur, çekinme (kendin al).|There's cake in the kitchen, help yourself.
Could you speak more slowly?|Daha yavaş konuşabilir misiniz?|Sorry, could you speak more slowly?
I didn't catch that.|Tam anlayamadım / duyamadım.|Sorry, I didn't catch that.
How do you say this in English?|Bu İngilizcede nasıl denir?|How do you say this in English? "Simit"?
I see what you mean.|Ne demek istediğini anlıyorum.|Yes, I see what you mean.
That's a good point.|Haklısın, iyi bir nokta.|That's a good point, I didn't think of that.
I'd rather not.|Yapmasam daha iyi.|"Want to go out?" "I'd rather not, I'm tired."
Same here.|Bende de öyle.|"I'm so hungry." "Same here!"
You made my day!|Günümü güzelleştirdin!|Thanks for the flowers, you made my day!
It's on me.|Benden / Ben ısmarlıyorum.|Put your wallet away, it's on me.
Speak of the devil!|İti an, çomağı hazırla!|Speak of the devil! We were just talking about you.
The ball is in your court.|Top sende / Karar senin.|I made my offer. The ball is in your court.
Let's get started.|Hadi başlayalım.|Everyone is here. Let's get started.
I'm really into it.|Buna bayılıyorum / çok ilgimi çekiyor.|Photography? Yeah, I'm really into it.
It slipped my mind.|Aklımdan çıkmış.|Sorry I forgot your birthday. It slipped my mind.
Fingers crossed!|Umarım olur! (şans dileği)|The results come tomorrow. Fingers crossed!
Practice makes perfect.|Pratik mükemmelleştirir.|Keep going! Practice makes perfect.
Step by step.|Adım adım.|You can learn English step by step.
Not bad at all!|Hiç fena değil!|Your English is not bad at all!
I'm doing my best.|Elimden geleni yapıyorum.|It's hard, but I'm doing my best.
Excuse me, where is the restroom?|Affedersiniz, tuvalet nerede?|Excuse me, where is the restroom?
Can you give me a hand?|Bana yardım eder misin?|This box is heavy. Can you give me a hand?
I'll keep that in mind.|Bunu aklımda tutarım.|Thanks for the tip, I'll keep that in mind.
What a small world!|Dünya ne kadar küçük!|You know my cousin? What a small world!`;

const TASKS_RAW = `write|Bugün yaptığın 3 şeyi İngilizce yaz.|Örn: I woke up at seven. I drank tea. I went to work.
do|Telefonunun dilini bugünlüğüne İngilizceye çevir.|Ayarlar → Dil. Gün sonunda geri alabilirsin.
write|Kendini İngilizce 3 cümleyle tanıt.|My name is… I'm from… I like…
do|Sevdiğin bir İngilizce şarkının sözlerini oku ve bilmediğin 1 kelimeyi bul.|Kelimeyi buraya not edebilirsin.
do|Bir videoyu İngilizce altyazıyla 5 dakika izle.|YouTube'da altyazı ayarından İngilizceyi seç.
write|Odandaki 5 eşyanın İngilizce adını yaz.|bed, lamp, window…
do|1 dakika boyunca iç sesinle İngilizce düşün.|Ne yapıyorsun, ne görüyorsun, sonra ne yapacaksın?
write|Yarın için 3 maddelik İngilizce yapılacaklar listesi yaz.|Tomorrow I will…
write|Şu an nasıl hissettiğini İngilizce anlat.|Today I feel… because…
do|Bugünün kelimelerinden biriyle sesli bir cümle kur.|Önce kafanda kur, sonra yüksek sesle söyle.
write|En sevdiğin yemeği 2–3 cümleyle İngilizce anlat.|My favorite food is… It has…
do|Aynanın karşısında 30 saniye İngilizce konuş.|Konu: Bugünüm nasıl geçti?
write|Bir arkadaşına İngilizce kısa bir mesaj yaz (göndermen şart değil).|Hi! How are you? I just wanted to say…
do|Bir ürün etiketini ya da menüyü İngilizce oku.|Tanıdık kelimeleri fark et.
write|Pencereden gördüklerini İngilizce yaz.|I can see…
do|İngilizce bir podcast'ten 5 dakika dinle.|Her şeyi anlaman gerekmez, kulağın alışsın.
write|Hafta sonu planını İngilizce yaz.|This weekend I'm going to…
write|Hayalindeki tatili 3 cümleyle anlat.|I would like to go to…
do|Etrafında gördüğün 5 nesnenin adını yüksek sesle İngilizce söyle.|
write|Dünü geçmiş zamanla anlat.|Yesterday I…
write|Hayatındaki önemli bir kişiyi İngilizce anlat.|My best friend is… She/He is…
do|Bir film sahnesi izle ve bir repliği taklit et.|Vurguya ve tonlamaya dikkat et.
write|Bir alışkanlığını İngilizce anlat.|I usually… / I never…
write|"If I were rich, I would…" cümlesini 3 farklı şekilde tamamla.|
do|Bir uygulamanın ya da oyunun dilini İngilizce yap.|
write|Bugünün kelimelerinden 3'üyle mini bir hikâye yaz.|
write|Sevdiğin bir dizi ya da filmi İngilizce öner.|You should watch… because…
do|İngilizce bir haber başlığı oku ve kafanda Türkçeye çevir.|
write|Bugün minnettar olduğun 3 şeyi İngilizce yaz.|I'm grateful for…
do|Alışveriş listeni İngilizce hazırla.|eggs, bread, tomatoes…
write|Sabah rutinini İngilizce anlat.|First I…, then I…
write|5 yıl sonra nerede olmak istediğini yaz.|In five years, I want to…
do|Bir kelimeyi İngilizce–İngilizce sözlükte ara.|Cambridge ya da Oxford sözlüğünü deneyebilirsin.
write|En sevdiğin mevsimi ve nedenini yaz.|My favorite season is… because…
do|Sevdiğin bir İngilizce şarkıya sesli eşlik et.|
write|Bir arkadaşına İngilizce tavsiye ver.|You should… / You shouldn't…
write|Evini ya da mahalleni İngilizce anlat.|There is… / There are…
do|Bugün karşına çıkan 3 İngilizce kelimeyi fark et.|Tabela, reklam, uygulama…
write|Yaptığın bir hatayı ve ondan ne öğrendiğini yaz.|I made a mistake when… I learned…
write|Kendine İngilizce motive edici bir not yaz.|You can do it because…
write|Bir hayvanı adını söylemeden İngilizce tarif et.|It has four legs. It likes…
write|Hayalindeki işi anlat.|I want to be a… because…
do|Gölge tekrar: İngilizce bir videodaki cümleleri duyar duymaz 2 dakika tekrarla.|Buna "shadowing" denir, telaffuzu hızla geliştirir.
write|Çocukluğuna dair bir anıyı yaz.|When I was a child…
write|"I used to…" ile eskiden yaptığın 3 şeyi yaz.|I used to play football every day.
do|Bugünün kalıbını gün içinde bir kez kullan.|Sesli ya da bir mesajda.
write|Şehir mi köy mü? Birini seç ve nedenini yaz.|… is better than … because…
write|En son aldığın bir şeye İngilizce kısa bir yorum yaz.|I bought… It's…
do|Telefonuna 30 saniyelik İngilizce bir sesli not kaydet.|Sonra dinle; düşündüğünden iyi olduğunu göreceksin.
write|Bir arkadaşını İngilizce bir şeye davet et.|Would you like to…?
write|Bugün seni gülümseten bir şeyi yaz.|Today I smiled because…
write|Yarın için kendine 1 İngilizce hedef koy.|Tomorrow I will…
do|Yemek hazırlarken adımları İngilizce söyle.|First I cut the tomatoes…
write|Kendine 3 İngilizce soru sor ve cevapla.|What do I like? Where do I live?
write|Bugünkü havayı İngilizce anlat.|Today it's sunny and…
do|5 dakika boyunca gördüğün her şeyi İngilizce adlandır.|
write|Sevdiğin bir ünlüye İngilizce kısa bir mektup yaz.|Dear …,
write|Güçlü yönlerini İngilizce yaz.|I'm good at…`;

const LEVEL_INFO = {
  A1: ["Başlangıç", "Sıfırdan ya da çok az biliyorum"],
  A2: ["Temel", "Basit cümleler kurabiliyorum"],
  B1: ["Orta", "Günlük konuşmaları anlıyorum"],
  B2: ["İyi", "Rahat anlaşıyorum, derinleşmek istiyorum"]
};
const LEVEL_ORDER = ["A1", "A2", "B1", "B2"];

function parseRows(raw) { return raw.trim().split("\n").map(l => l.split("|").map(s => s.trim())); }
const WORDS = {};
const WORD_INDEX = {};
for (const lv of LEVEL_ORDER) {
  WORDS[lv] = parseRows(WORDS_RAW[lv]).map((r, i) => ({ id: lv + ":" + i, lv, en: r[0], tr: r[1], ex: r[2] || "" }));
  WORDS[lv].forEach(w => WORD_INDEX[w.id] = w);
}
const PHRASES = parseRows(PHRASES_RAW).map(r => ({ en: r[0], tr: r[1], ex: r[2] || "" }));
const TASKS = parseRows(TASKS_RAW).map(r => ({ kind: r[0], text: r[1], hint: r[2] || "" }));

/*
 * Built-in offline Hindi -> English data.
 * WORDS:   "roman spellings (comma separated) | देवनागरी | English meaning"
 * PHRASES: "roman phrase | देवनागरी phrase | English meaning"
 * Used when online translation is unavailable, and to explain each word.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.HindiData = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const WORDS = `
main,mai|मैं|I
mein,me,men|में|in / inside
hum,ham|हम|we
tum|तुम|you (familiar)
tu,too|तू|you (very informal)
aap,ap|आप|you (respectful)
woh,wo,vo,voh,vah|वह|he / she / that
ye,yeh,yah|यह|this / he / she
ve,wey|वे|they / those
mera,meraa|मेरा|my / mine
meri|मेरी|my / mine (feminine)
mere,merey|मेरे|my / mine (plural / respectful)
tera|तेरा|your (very informal)
teri|तेरी|your (very informal, feminine)
tere|तेरे|your (very informal, plural)
tumhara,tumhaara|तुम्हारा|your (familiar)
tumhari,tumhaari|तुम्हारी|your (familiar, feminine)
tumhare,tumhaare|तुम्हारे|your (familiar, plural)
aapka,apka,aapkaa|आपका|your (respectful)
aapki,apki|आपकी|your (respectful, feminine)
aapke,apke|आपके|your (respectful, plural)
hamara,humara,hamaara|हमारा|our
hamari,humari|हमारी|our (feminine)
hamare,humare|हमारे|our (plural)
uska,uskaa|उसका|his / her
uski|उसकी|his / her (feminine)
uske|उसके|his / her (plural)
unka|उनका|their / his (respectful)
unki|उनकी|their (feminine)
unke|उनके|their (plural)
iska|इसका|its / of this
iski|इसकी|its (feminine)
iske|इसके|its (plural)
mujhe,mujhko,mujhey|मुझे|to me / me
tumhe,tumhein,tumko|तुम्हें|to you / you
aapko,apko|आपको|to you (respectful)
use,usko,usey|उसे|to him / to her
unhe,unhein,unko|उन्हें|to them
hume,humein,hamein,humko,hamko|हमें|to us / us
mujhse|मुझसे|from me / with me
tumse|तुमसे|from you / with you
aapse,apse|आपसे|from you / with you (respectful)
usse|उससे|from him / her
khud|ख़ुद|oneself
apna,apnaa|अपना|one's own
apni|अपनी|one's own (feminine)
apne|अपने|one's own (plural)
koi|कोई|someone / any
kuch,kuchh|कुछ|some / something
sab,sabhi|सब|all / everyone
sabko|सबको|to everyone
kaun|कौन|who
kya,kyaa,kia|क्या|what / (question marker)
kyun,kyon,kyu,kyoon|क्यों|why
kaise,kaisey,kese|कैसे|how
kaisa,kesa|कैसा|how / what kind (masculine)
kaisi,kesi|कैसी|how / what kind (feminine)
kahan,kaha,kahaan|कहाँ|where
kab|कब|when
kitna,kitnaa|कितना|how much
kitni|कितनी|how much / how many (feminine)
kitne|कितने|how many
konsa,kaunsa|कौनसा|which
jab|जब|when (relative)
tab|तब|then
ab|अब|now
abhi|अभी|right now / just now
phir,fir|फिर|then / again
kabhi|कभी|ever / sometimes
hamesha|हमेशा|always
aaj,aj|आज|today
kal|कल|tomorrow / yesterday
parson|परसों|day after tomorrow / day before yesterday
subah,subha|सुबह|morning
shaam,sham|शाम|evening
raat,rat|रात|night
din|दिन|day
dopahar,dopehar|दोपहर|afternoon
samay,samai|समय|time
waqt,vakt,waqat|वक़्त|time
der|देर|delay / late
jaldi|जल्दी|quickly / early / hurry
yahan,yaha,yahaan|यहाँ|here
wahan,waha,vahan,wahaan|वहाँ|there
yahin|यहीं|right here
wahin|वहीं|right there
upar,oopar|ऊपर|up / above
neeche,niche|नीचे|down / below
andar|अंदर|inside
bahar,baahar|बाहर|outside
aage,age|आगे|ahead / forward
peeche,piche|पीछे|behind
paas,pas|पास|near / have (with "ke paas")
door,dur|दूर|far
saath,sath|साथ|together / with
bina|बिना|without
hai,he,h,hay|है|is
hain,hein|हैं|are
hoon,hun,hu,hoo|हूँ|am
ho|हो|are (with tum) / be
tha,thaa|था|was
thi|थी|was (feminine)
the,they|थे|were
hoga|होगा|will be
hogi|होगी|will be (feminine)
honge|होंगे|will be (plural)
hona|होना|to be / to happen
hua,huaa|हुआ|happened
hui|हुई|happened (feminine)
nahi,nahin,nhi,nai,nahee|नहीं|no / not
na,naa|ना|no / not / right? (tag)
mat|मत|don't
haan,han,ha|हाँ|yes
ji,jee|जी|sir / madam (respect marker) / yes
theek,thik,teek|ठीक|fine / okay / correct
accha,acha,achha,achcha|अच्छा|good / okay / I see
acchi,achi,achhi|अच्छी|good (feminine)
acche,ache,achhe|अच्छे|good (plural)
bura|बुरा|bad
buri|बुरी|bad (feminine)
bahut,bohot,bahot,bohut|बहुत|very / a lot
zyada,jyada,zyaada|ज़्यादा|more / too much
kam|कम|less / few
thoda,thora|थोड़ा|a little
thodi,thori|थोड़ी|a little (feminine)
bilkul|बिल्कुल|absolutely / exactly
sirf|सिर्फ़|only
bhi|भी|also / too
hi|ही|only / just (emphasis)
to,toh|तो|then / so (emphasis)
aur,or|और|and / more
ya|या|or
lekin|लेकिन|but
magar|मगर|but
kyunki,kyonki,kyuki|क्योंकि|because
isliye,isiliye|इसलिए|therefore / that's why
agar|अगर|if
shayad|शायद|maybe / perhaps
zaroor,jaroor,zarur|ज़रूर|definitely / surely
sach|सच|truth / true
jhooth,jhoot|झूठ|lie / false
ka,kaa|का|of / 's
ki,kee|की|of / 's (feminine)
ke,key|के|of / 's (plural)
ko|को|to / for (object marker)
se,say|से|from / with / by / than
par,pe|पर|on / at
tak|तक|until / up to
liye|लिए|for
wala,waala|वाला|the one (who/that)
wali,waali|वाली|the one (feminine)
wale,waale|वाले|the ones
jana,jaana|जाना|to go
ja,jaa|जा|go
jao,jaao|जाओ|go (request)
jaiye,jaaiye|जाइए|please go
jaraha|जा रहा|going
gaya,gya|गया|went
gayi,gai,gyi|गई|went (feminine)
gaye,gae|गए|went (plural)
aana,ana|आना|to come
aa,aao,ao|आओ|come
aaiye,aaie,aiye|आइए|please come / welcome
aaya,aya|आया|came
aayi,ayi,aai|आई|came (feminine)
aaye,aye,aae|आए|came (plural)
karna,karnaa|करना|to do
kar|कर|do
karo|करो|do (request)
kariye,kijiye,keejiye|कीजिए|please do
karta,kartaa|करता|do / does (masculine)
karti|करती|do / does (feminine)
karte|करते|do (plural)
kiya|किया|did
karunga,karoonga|करूँगा|I will do
karenge|करेंगे|we will do / will do
jaunga,jaoonga,jaaunga|जाऊँगा|I will go
jaungi,jaoongi|जाऊँगी|I will go (feminine)
jayenge,jaenge,jaayenge|जाएँगे|will go (plural)
jayega,jaega|जाएगा|will go
aaunga,aunga|आऊँगा|I will come
aayega,ayega,aaega|आएगा|will come
khaunga,khaoonga|खाऊँगा|I will eat
dunga,doonga|दूँगा|I will give
lunga,loonga|लूँगा|I will take
dena|देना|to give
de|दे|give
dijiye,deejiye|दीजिए|please give
diya|दिया|gave
lena|लेना|to take
lo,le|लो|take
lijiye,leejiye|लीजिए|please take
liya|लिया|took
khana,khaana|खाना|food / to eat
kha,khao|खाओ|eat
khaya,khaaya|खाया|ate
khata,khaata|खाता|eat / eats
peena,pina|पीना|to drink
piyo,pio|पियो|drink
piya|पिया|drank
pani,paani|पानी|water
chai,chaay|चाय|tea
doodh,dudh|दूध|milk
roti|रोटी|flatbread / bread
chawal,chaawal|चावल|rice
daal,dal|दाल|lentils
sabzi,sabji|सब्ज़ी|vegetable(s)
phal,fal|फल|fruit
meetha,mitha|मीठा|sweet
namak|नमक|salt
bhookh,bhook,bhukh|भूख|hunger
pyaas,pyas|प्यास|thirst
lagi|लगी|felt / attached (feminine)
laga|लगा|felt / seemed
lagta,lagtaa|लगता|seems / feels
lagti|लगती|seems / feels (feminine)
dekhna,dekhnaa|देखना|to see / to watch
dekho|देखो|look / see
dekha|देखा|saw
sunna,sunnaa|सुनना|to listen
suno|सुनो|listen
suna|सुना|heard
bolna,bolnaa|बोलना|to speak
bolo|बोलो|speak / say
bola|बोला|said / spoke
kehna,kahna|कहना|to say
kaho|कहो|say
kaha_said,kahaa_said|कहा|said
batana,bataana|बताना|to tell
batao,bataao|बताओ|tell (me)
bataiye,bataaiye|बताइए|please tell
samajhna,samajna|समझना|to understand
samjha,samajh|समझ|understand / understanding
samjhe|समझे|understood?
padhna,parhna|पढ़ना|to read / to study
padho|पढ़ो|read / study
likhna|लिखना|to write
likho|लिखो|write
sona,sonaa|सोना|to sleep / gold
so|सो|sleep
uthna|उठना|to get up
utho|उठो|get up
baithna,baithnaa|बैठना|to sit
baitho,baitho|बैठो|sit
baithiye,baithie|बैठिए|please sit
ruko,rukho|रुको|wait / stop
rukiye,rukie|रुकिए|please wait
chalo,chalo|चलो|let's go / come on
chalna|चलना|to walk / to move
chal|चल|walk / go
milna,milnaa|मिलना|to meet / to get
milte,milenge|मिलेंगे|will meet
mila|मिला|met / got
milkar,milke|मिलकर|having met / together
jaanna,janna|जानना|to know
jaanta,janta|जानता|know (masculine)
jaanti,janti|जानती|know (feminine)
pata|पता|known / address
chahiye,chaahiye,chahie|चाहिए|need / want / should
chahta,chaahta|चाहता|want (masculine)
chahti,chaahti|चाहती|want (feminine)
sakta,saktaa|सकता|can (masculine)
sakti|सकती|can (feminine)
sakte|सकते|can (plural)
raha,rahaa|रहा|-ing (ongoing, masculine) / stayed
rahi|रही|-ing (ongoing, feminine)
rahe|रहे|-ing (ongoing, plural)
rehna,rahna|रहना|to stay / to live
rehta,rahta|रहता|live / stay
rehti,rahti|रहती|live / stay (feminine)
pyaar,pyar,pyaar|प्यार|love
mohabbat|मोहब्बत|love
ishq|इश्क़|love (romantic)
dil|दिल|heart
dost|दोस्त|friend
yaar,yar|यार|friend / buddy
dushman|दुश्मन|enemy
ghar|घर|house / home
kamra,kamraa|कमरा|room
darwaza,darwaja|दरवाज़ा|door
khidki,khirki|खिड़की|window
sadak,sarak|सड़क|road
shahar,sheher,shehar|शहर|city
gaon,gaanv,gaav|गाँव|village
desh|देश|country
duniya,duniyaa|दुनिया|world
bazaar,bazar,baazar|बाज़ार|market
dukaan,dukan|दुकान|shop
paisa,paise,paisey|पैसा|money
rupaye,rupee,rupye|रुपये|rupees
kaam,kam_work|काम|work
naukri,nokri|नौकरी|job
school,skool|स्कूल|school
kitaab,kitab|किताब|book
gaadi,gadi|गाड़ी|vehicle / car / train
train,tren|ट्रेन|train
bas,bus|बस|enough / that's all / bus
safar|सफ़र|journey / travel
rasta,raasta|रास्ता|way / path
naam,nam|नाम|name
log|लोग|people
aadmi,admi|आदमी|man / person
aurat|औरत|woman
ladka,larka|लड़का|boy
ladki,larki|लड़की|girl
bachcha,bacha,baccha|बच्चा|child
bachche,bache,bacche|बच्चे|children
maa,ma,maan|माँ|mother
mummy,mumma,mammi|मम्मी|mom
papa,pappa|पापा|dad
pita,pitaa|पिता|father
mata,maataa|माता|mother
bhai,bhaai,bhaiya,bhaiyya|भाई|brother
behen,bahan,behan|बहन|sister
didi|दीदी|elder sister
beta,betaa|बेटा|son / kid (affectionate)
beti|बेटी|daughter
pati|पति|husband
patni|पत्नी|wife
dada,daada|दादा|grandfather (paternal)
dadi,daadi|दादी|grandmother (paternal)
nana,naana|नाना|grandfather (maternal)
nani,naani|नानी|grandmother (maternal)
chacha,chaacha|चाचा|uncle (father's brother)
mama,maama|मामा|uncle (mother's brother)
parivar,pariwar|परिवार|family
sir|सिर|head (also 'sir')
aankh,ankh|आँख|eye
haath,hath|हाथ|hand
pair,paer|पैर|foot / leg
pet|पेट|stomach
dard|दर्द|pain
bimar,beemar|बीमार|sick / ill
dawai,dawaai,dawa|दवाई|medicine
doctor,daktar|डॉक्टर|doctor
aspatal,aspataal,hospital|अस्पताल|hospital
madad|मदद|help
bachao,bachaao|बचाओ|help! / save (me)
khushi,khushee|ख़ुशी|happiness / joy
khush|ख़ुश|happy
dukh,dukhi|दुख|sadness / sorrow
gussa,ghussa|गुस्सा|anger / angry
dar,darr|डर|fear
pareshan,pareshaan|परेशान|worried / troubled
thaka,thakaa|थका|tired
thak|थक|tire / get tired
mushkil|मुश्किल|difficult / difficulty
aasaan,asaan,aasan|आसान|easy
sundar|सुंदर|beautiful
khoobsurat,khubsurat|ख़ूबसूरत|beautiful
bada,bara,badaa|बड़ा|big / elder
badi,bari|बड़ी|big (feminine)
bade,bare|बड़े|big (plural) / elders
chhota,chota|छोटा|small / younger
chhoti,choti|छोटी|small (feminine)
naya,nayaa|नया|new
nayi,nai_new|नई|new (feminine)
purana,puraana|पुराना|old (things)
garam,garm|गरम|hot / warm
thanda,thandaa|ठंडा|cold
thand|ठंड|cold (weather)
garmi|गर्मी|heat / summer
barish,baarish|बारिश|rain
mausam,mosam|मौसम|weather
dhoop,dhup|धूप|sunshine
lamba,lambaa|लंबा|long / tall
sasta,sastaa|सस्ता|cheap
mehenga,mehnga,mahanga|महँगा|expensive
sahi,sahee|सही|right / correct
galat,ghalat|ग़लत|wrong
pehla,pahla|पहला|first
pehle,pahle|पहले|before / first
baad|बाद|after / later
ek|एक|one / a
do|दो|two / give
teen,tin|तीन|three
char,chaar|चार|four
paanch,panch|पाँच|five
chhe,chhah,che|छह|six
saat,sat|सात|seven
aath,ath|आठ|eight
nau,no_nine|नौ|nine
das|दस|ten
sau|सौ|hundred
hazaar,hazar,hajar|हज़ार|thousand
namaste,namastey,namaskar|नमस्ते|hello / greetings
dhanyavaad,dhanyawad,dhanyavad|धन्यवाद|thank you
shukriya,shukria|शुक्रिया|thank you
maaf,maf|माफ़|forgive / sorry
kripya,kripaya|कृपया|please
swagat,svagat|स्वागत|welcome
alvida,alwida|अलविदा|goodbye
janamdin,janmdin|जन्मदिन|birthday
mubarak,mubaarak|मुबारक|congratulations / blessed
badhai,badhaai|बधाई|congratulations
shubh|शुभ|auspicious / good
hindi|हिंदी|Hindi
bhasha,bhaasha|भाषा|language
angrezi,angreji|अंग्रेज़ी|English (language)
bharat,bhaarat|भारत|India
hindustan,hindustaan|हिंदुस्तान|India
pasand|पसंद|like / liking
zindagi,jindagi|ज़िंदगी|life
jeevan,jivan|जीवन|life
sapna,sapnaa|सपना|dream
yaad,yad|याद|memory / remember
intezaar,intezar,intjar|इंतज़ार|wait / waiting
baat,bat|बात|talk / matter / thing
sawaal,sawal|सवाल|question
jawab,jawaab|जवाब|answer
kahani,kahaani|कहानी|story
gaana,gana|गाना|song / to sing
khel|खेल|game / sport
kutta,kuttaa|कुत्ता|dog
billi|बिल्ली|cat
gaay,gai_cow|गाय|cow
suraj,sooraj|सूरज|sun
chaand,chand|चाँद|moon
aasmaan,asman|आसमान|sky
hawa,hava|हवा|air / wind
aag|आग|fire
ped,per|पेड़|tree
phool,phul,fool|फूल|flower
`;

  const PHRASES = `
namaste|नमस्ते|Hello / Greetings
aap kaise hain|आप कैसे हैं|How are you? (respectful)
aap kaise ho|आप कैसे हो|How are you?
tum kaise ho|तुम कैसे हो|How are you? (familiar)
kaise ho|कैसे हो|How are you?
kya haal hai|क्या हाल है|How are things? / What's up?
kya haal chaal hai|क्या हालचाल है|How is everything?
main theek hoon|मैं ठीक हूँ|I am fine.
main thik hu|मैं ठीक हूँ|I am fine.
main accha hoon|मैं अच्छा हूँ|I am good.
sab theek hai|सब ठीक है|Everything is fine.
theek hai|ठीक है|Okay / Alright.
koi baat nahi|कोई बात नहीं|No problem / It's okay.
aapka naam kya hai|आपका नाम क्या है|What is your name?
tumhara naam kya hai|तुम्हारा नाम क्या है|What is your name?
aap kahan se hain|आप कहाँ से हैं|Where are you from?
aap kahan se ho|आप कहाँ से हो|Where are you from?
main bharat se hoon|मैं भारत से हूँ|I am from India.
aapse milkar khushi hui|आपसे मिलकर ख़ुशी हुई|Nice to meet you.
aapse milkar accha laga|आपसे मिलकर अच्छा लगा|It was nice meeting you.
dhanyavaad|धन्यवाद|Thank you.
bahut dhanyavaad|बहुत धन्यवाद|Thank you very much.
shukriya|शुक्रिया|Thank you.
bahut shukriya|बहुत शुक्रिया|Thank you very much.
aapka swagat hai|आपका स्वागत है|You are welcome.
maaf kijiye|माफ़ कीजिए|Excuse me / I'm sorry.
mujhe maaf karo|मुझे माफ़ करो|Forgive me / I'm sorry.
mujhe maaf kar do|मुझे माफ़ कर दो|Please forgive me.
phir milenge|फिर मिलेंगे|See you again.
fir milte hain|फिर मिलते हैं|See you later.
alvida|अलविदा|Goodbye.
shubh ratri|शुभ रात्रि|Good night.
suprabhat|सुप्रभात|Good morning.
haan|हाँ|Yes.
nahi|नहीं|No.
ji haan|जी हाँ|Yes (respectful).
ji nahi|जी नहीं|No (respectful).
mujhe nahi pata|मुझे नहीं पता|I don't know.
mujhe pata hai|मुझे पता है|I know.
mujhe samajh nahi aaya|मुझे समझ नहीं आया|I didn't understand.
main samjha nahi|मैं समझा नहीं|I didn't understand.
kya aap angrezi bolte hain|क्या आप अंग्रेज़ी बोलते हैं|Do you speak English?
mujhe hindi nahi aati|मुझे हिंदी नहीं आती|I don't know Hindi.
mujhe thodi hindi aati hai|मुझे थोड़ी हिंदी आती है|I know a little Hindi.
dheere boliye|धीरे बोलिए|Please speak slowly.
phir se boliye|फिर से बोलिए|Please say that again.
iska matlab kya hai|इसका मतलब क्या है|What does this mean?
yeh kya hai|यह क्या है|What is this?
ye kitne ka hai|यह कितने का है|How much does this cost?
kitne ka hai|कितने का है|How much is it?
kitna hua|कितना हुआ|How much is it (the total)?
bahut mehenga hai|बहुत महँगा है|It's very expensive.
thoda kam kijiye|थोड़ा कम कीजिए|Please reduce (the price) a little.
kya time hua hai|क्या टाइम हुआ है|What time is it?
kitne baje hain|कितने बजे हैं|What time is it?
bathroom kahan hai|बाथरूम कहाँ है|Where is the bathroom?
yeh kahan hai|यह कहाँ है|Where is this?
station kahan hai|स्टेशन कहाँ है|Where is the station?
mujhe bhookh lagi hai|मुझे भूख लगी है|I am hungry.
mujhe pyaas lagi hai|मुझे प्यास लगी है|I am thirsty.
mujhe paani chahiye|मुझे पानी चाहिए|I need water.
mujhe madad chahiye|मुझे मदद चाहिए|I need help.
meri madad kijiye|मेरी मदद कीजिए|Please help me.
bachao|बचाओ|Help! / Save me!
doctor ko bulao|डॉक्टर को बुलाओ|Call a doctor.
mujhe dard ho raha hai|मुझे दर्द हो रहा है|I am in pain.
main bimar hoon|मैं बीमार हूँ|I am sick.
khana bahut accha hai|खाना बहुत अच्छा है|The food is very good.
khana kha liya|खाना खा लिया|Have you eaten? / I have eaten.
khana khaya|खाना खाया|Did you eat?
chai piyoge|चाय पियोगे|Will you have some tea?
chalo chalte hain|चलो चलते हैं|Let's go.
jaldi karo|जल्दी करो|Hurry up.
ruko|रुको|Wait / Stop.
ek minute|एक मिनट|One minute / Just a moment.
idhar aao|इधर आओ|Come here.
baith jao|बैठ जाओ|Sit down.
main tumse pyaar karta hoon|मैं तुमसे प्यार करता हूँ|I love you. (said by a male)
main tumse pyaar karti hoon|मैं तुमसे प्यार करती हूँ|I love you. (said by a female)
main aapse pyaar karta hoon|मैं आपसे प्यार करता हूँ|I love you. (respectful, said by a male)
mujhe tumhari yaad aati hai|मुझे तुम्हारी याद आती है|I miss you.
tumhari bahut yaad aati hai|तुम्हारी बहुत याद आती है|I miss you a lot.
janamdin mubarak|जन्मदिन मुबारक|Happy birthday.
janamdin ki shubhkamnayein|जन्मदिन की शुभकामनाएँ|Best wishes on your birthday.
diwali ki shubhkamnayein|दिवाली की शुभकामनाएँ|Happy Diwali (best wishes).
naya saal mubarak|नया साल मुबारक|Happy New Year.
bahut badhiya|बहुत बढ़िया|Very nice / Excellent.
kya baat hai|क्या बात है|Wow! / What's the matter?
chinta mat karo|चिंता मत करो|Don't worry.
tension mat lo|टेंशन मत लो|Don't worry / Don't stress.
koi nahi|कोई नहीं|It's okay / Never mind. (also: nobody)
pata nahi|पता नहीं|Don't know / No idea.
kya kar rahe ho|क्या कर रहे हो|What are you doing?
aap kya kar rahe hain|आप क्या कर रहे हैं|What are you doing? (respectful)
kahan ja rahe ho|कहाँ जा रहे हो|Where are you going?
main ghar ja raha hoon|मैं घर जा रहा हूँ|I am going home.
main aa raha hoon|मैं आ रहा हूँ|I am coming.
aaj mausam accha hai|आज मौसम अच्छा है|The weather is nice today.
bahut garmi hai|बहुत गर्मी है|It is very hot.
bahut thand hai|बहुत ठंड है|It is very cold.
mujhe nahi chahiye|मुझे नहीं चाहिए|I don't want it.
mujhe yeh chahiye|मुझे यह चाहिए|I want this.
mujhe pasand hai|मुझे पसंद है|I like it.
mujhe pasand nahi hai|मुझे पसंद नहीं है|I don't like it.
sab log|सब लोग|Everyone.
jo hoga dekha jayega|जो होगा देखा जाएगा|Whatever happens, we'll deal with it.
der aaye durust aaye|देर आए दुरुस्त आए|Better late than never.
`;

  function parse(block, fields) {
    return block
      .trim()
      .split('\n')
      .map((line) => line.split('|').map((s) => s.trim()))
      .filter((parts) => parts.length === fields);
  }

  // A spelling with a "_note" suffix is low priority: it is only used when no
  // other entry already claims that spelling (e.g. "kam_work" vs "kam" = less).
  const words = parse(WORDS, 3).map(([variants, dev, meaning]) => {
    const list = variants.split(',').map((v) => v.trim()).filter(Boolean);
    return {
      roman: list.filter((v) => !v.includes('_')),
      lowPriority: list.filter((v) => v.includes('_')).map((v) => v.split('_')[0]),
      dev,
      meaning,
    };
  });

  const phrases = parse(PHRASES, 3).map(([roman, dev, meaning]) => ({ roman, dev, meaning }));

  return { words, phrases };
});

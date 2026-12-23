// Nährwerte ohne Internet: Richtwerte pro 100 g (roh).
// Namen | kcal Eiweiß Kohlenhydrate Fett Zucker Ballaststoffe Salz | Gewicht pro Stück in g | Besonderheiten: el = 1 EL, dose, pck, bund, scheibe, becher, zehe, glas, tasse in g
const FOOD=`
wasser,eiswürfel,eis zum kühlen|0 0 0 0 0 0 0|0|el15
salz,meersalz,salzflocken|0 0 0 0 0 0 100|1|el15
pfeffer,pfefferkörner,muskat,muskatnuss,zimt,zimtstange,lorbeer,lorbeerblatt,lorbeerblätter,nelken,wacholder,wacholderbeeren,kardamom,sternanis,safran,natron,vanilleschote,piment|0 0 0 0 0 0 0|1|el6 pck5
paprikapulver,currypulver,curry,kreuzkümmel,kümmel,kurkuma,chilipulver,chiliflocken,cayennepfeffer,koriandersamen,knoblauchpulver,zwiebelpulver,oregano,majoran,garam masala,kräuter der provence,italienische kräuter|300 12 35 10 8 25 0.1|1|el6
grillgewürz,bbq-rub,rub,gewürzmischung,steakgewürz,brathähnchengewürz|230 9 35 5 18 12 25|5|el8 pck30
petersilie,schnittlauch,basilikum,dill,minze,koriander,kerbel,estragon,kresse,kräuter|40 3.5 4 0.7 1 4 0.1|1|el3 bund30 handvoll15
rosmarin,thymian,salbei|100 4 14 4 0 12 0|2|el3 bund20
rinderhackfleisch,rinderhack,hackfleisch vom rind|212 20 0 14.5 0 0 0.2|125|
hackfleisch,gehacktes,faschiertes,gemischtes hack,hack|248 18.5 0 19.5 0 0 0.2|125|
putenhackfleisch,geflügelhack,hähnchenhack|150 20 0 8 0 0 0.2|125|
schweinehack,mett|280 17 0 23 0 0 0.3|125|
rinderhüftsteak,hüftsteak,rinderhüfte,rindersteak,steak|130 22 0 4.5 0 0 0.1|200|
rinderfilet|121 21 0 4 0 0 0.1|180|
entrecote,entrecôte,ribeye,rib-eye|205 20 0 14 0 0 0.1|250|
rumpsteak,roastbeef|160 22 0 8 0 0 0.1|220|
rinderbraten,rinderschulter,rindergulasch,rindfleisch,tafelspitz,rouladen,rinderroulade|150 21 0 7 0 0 0.1|160|
brisket,rinderbrust|220 18 0 16 0 0 0.1|1500|
short ribs,beef ribs,ochsenschwanz|300 16 0 26 0 0 0.1|350|
schweinenacken,schweineschulter,schweinefleisch,pulled pork,nackensteak,schweinebraten,schweinegulasch|200 18 0 14 0 0 0.2|180|
schweinefilet,schweinelende|106 22 0 2 0 0 0.1|400|
schweineschnitzel,schnitzel,schweinesteak,minutensteak|106 22 0 1.9 0 0 0.1|150|
kotelett,schweinekotelett|150 21 0 7 0 0 0.1|200|
schweinebauch,bauchfleisch|260 17 0 21 0 0 0.1|150|
spareribs,rippchen,schälrippchen|265 17 0 22 0 0 0.2|700|
kasseler|150 20 0.5 7 0.5 0 2.2|180|
lammkeule,lammfleisch,lamm,lammkotelett|200 19 0 13.5 0 0 0.2|150|
hähnchenbrust,hähnchenbrustfilet,hühnerbrust,hühnchenbrust,hähnchenfilet,hähnchen,hühnchen,hühnerfleisch|106 23.5 0 1.2 0 0 0.2|170|
hähnchenschenkel,hähnchenkeule,hähnchenkeulen,hähnchenunterschenkel,hähnchenoberkeule|175 18.5 0 11 0 0 0.2|180|
hähnchenflügel,chicken wings,wings|200 18 0 14 0 0 0.2|60|
ganzes hähnchen,suppenhuhn,brathähnchen|165 19 0 9.6 0 0 0.2|800|
putenbrust,putenfilet,putenschnitzel,pute,truthahn|107 24 0 1 0 0 0.2|150|
entenbrust,ente|200 18.5 0 14 0 0 0.2|300|
gans,gänsebraten,gänsekeule|300 16 0 26 0 0 0.2|400|
reh,rehrücken,hirsch,wildschwein,wildfleisch,wildgulasch|110 22 0 2.5 0 0 0.2|180|
bacon,frühstücksspeck,speck,bauchspeck,pancetta,speckwürfel|300 16 0.5 26 0.5 0 2.5|10|scheibe10 pck125
kochschinken,gekochter schinken,schinken|110 20 1 3 1 0 2.2|25|scheibe25
rohschinken,serrano,serranoschinken,parmaschinken,schwarzwälder schinken,schinkenwürfel|230 27 0.5 13 0 0 5|12|scheibe12 pck125
salami|370 21 1 31 1 0 4|5|scheibe5
chorizo|400 22 2 34 1 0 3.5|80|
bratwurst,bratwürste,grillwurst,würstchen,wiener,wurst|290 13 1 26 0.5 0 2|100|
lachs,lachsfilet,lachsforelle|200 20 0 13 0 0 0.1|150|
räucherlachs|180 22 0 10 0 0 3|25|scheibe25
kabeljau,seelachs,dorsch,skrei,fischfilet,zander,rotbarsch,weißfisch|80 17.7 0 0.8 0 0 0.2|150|
forelle,dorade,wolfsbarsch|110 20 0 3 0 0 0.2|300|
thunfisch|115 25 0 1 0 0 0.8|150|dose150
garnelen,garnele,shrimps,scampi|85 19 0.5 1 0 0 0.6|15|
muscheln,miesmuscheln|70 10 3 2 0 0 0.7|10|
tintenfisch,calamari|85 16 2 1.2 0 0 0.6|50|
sardellen,sardelle,anchovis|180 25 0 9 0 0 12|4|
ei,eier|137 12 0.7 9.5 0.6 0 0.35|55|
eigelb,eigelbe,dotter|350 16 0.6 31 0.5 0 0.15|19|
eiweiß,eiweiße,eiklar|50 11 0.7 0.2 0.7 0 0.4|33|
milch,vollmilch|65 3.4 4.8 3.6 4.8 0 0.1|0|el15
buttermilch|38 3.3 4 0.8 4 0 0.1|0|el15 becher500
hafermilch,haferdrink|45 0.8 7 1.4 4 0.8 0.1|0|el15
mandelmilch,sojamilch|30 1.5 1.5 1.8 1 0.4 0.1|0|el15
sahne,schlagsahne,schlagobers|300 2.4 3.2 31 3.2 0 0.1|0|el15 becher200
kochsahne,kochcreme|160 3 5 15 4 0 0.1|0|el15 becher200
saure sahne,sauerrahm|115 3 3.5 10 3.5 0 0.1|0|el20 becher200
schmand|240 2.6 3.2 24 3.2 0 0.1|0|el20 becher200
creme fraiche,crème fraîche,créme fraîche|290 2.3 2.7 30 2.7 0 0.1|0|el20 becher200
joghurt,naturjoghurt|65 3.8 4.8 3.6 4.8 0 0.1|0|el20 becher150
griechischer joghurt|120 5 4 10 4 0 0.1|0|el20 becher150
skyr|63 11 4 0.2 4 0 0.1|0|el20 becher450
magerquark|67 12 4 0.2 4 0 0.1|0|el25 becher500 pck500
quark,speisequark,topfen|110 11 3.5 5.5 3.5 0 0.1|0|el25 becher250 pck250
butter|740 0.7 0.6 82 0.6 0 0|0|el12 pck250
butterschmalz,schmalz,ghee,schweineschmalz|890 0 0 99 0 0 0|0|el12
margarine|700 0.2 0.4 79 0.4 0 0.3|0|el12
öl,olivenöl,rapsöl,sonnenblumenöl,pflanzenöl,sesamöl,erdnussöl,kokosöl,walnussöl|890 0 0 99 0 0 0|0|el12 dichte0.92
frischkäse|250 6 3.5 24 3.5 0 0.7|0|el20 pck200 becher200
mascarpone|390 5 4 40 4 0 0.1|0|el20 becher250 pck250
ricotta|150 9 3.5 11 3.5 0 0.3|0|el20 becher250 pck250
mozzarella|250 18 1 19 1 0 0.5|125|pck125
feta,schafskäse,hirtenkäse|265 16 1 22 1 0 2.8|200|pck200
halloumi,grillkäse|320 22 2 25 1 0 2.8|225|pck225
parmesan,grana padano,pecorino|400 35 0 29 0 0 1.7|0|el8
gouda,käse,edamer,emmentaler,bergkäse,cheddar,reibekäse,geriebener käse,gratinkäse,raclettekäse,pizzakäse|370 25 0.5 30 0.3 0 1.6|25|scheibe25 el10 pck200
camembert,brie,backcamembert|300 20 0.5 24 0.5 0 1.6|125|
gorgonzola,blauschimmelkäse|350 19 1 30 0.5 0 2.5|0|
ziegenkäse,ziegenfrischkäse|280 17 2 23 2 0 1.2|40|
mehl,weizenmehl,dinkelmehl,pizzamehl|345 10.5 71 1 1 4 0|0|el10 tasse125
vollkornmehl,roggenmehl|325 11 61 2 1 11 0|0|el10 tasse125
speisestärke,stärke,maisstärke,kartoffelstärke|350 0.3 86 0.1 0 0.5 0|0|el9
paniermehl,semmelbrösel,panko|360 11 72 3 4 4 1.2|0|el8
grieß,hartweizengrieß,polenta,maisgrieß|345 10 71 1 1 4 0|0|el12
haferflocken|370 13.5 59 7 0.7 10 0|0|el8 tasse90
backpulver|100 0 25 0 0 0 25|0|pck16 el10
hefe,trockenhefe,frischhefe|110 14 5 1.5 0 7 0.1|42|pck7 el9 würfel42
zucker,puderzucker,brauner zucker,rohrzucker,rohrohrzucker|400 0 100 0 100 0 0|0|el14 tasse200
vanillezucker|395 0 98 0 98 0 0|0|pck8 el12
gelierzucker|395 0 99 0 99 0 0|0|
honig,ahornsirup,agavendicksaft,zuckerrübensirup|310 0.3 76 0 75 0 0|0|el20
reis,basmatireis,jasminreis,langkornreis,risottoreis,milchreis,naturreis|350 7.5 77 1 0.3 1.5 0|0|el15 tasse180 beutel125
nudeln,spaghetti,penne,tagliatelle,pasta,fusilli,makkaroni,farfalle,lasagneplatten,lasagneblätter|355 12.5 71 1.5 3 3 0|20|
spätzle,schupfnudeln,gnocchi|165 5 32 1.5 1 2 0.9|0|pck500
couscous,bulgur|355 12 71 1.5 1 6 0|0|el12 tasse180
quinoa,hirse,amaranth|360 13 62 6 1 7 0|0|el12 tasse180
linsen,rote linsen,berglinsen|330 24 50 1.5 1.5 15 0|0|el12 dose240
brot,mischbrot,bauernbrot|230 7 46 1.3 2 5 1.2|45|scheibe45
toast,toastbrot,sandwichtoast|260 8 48 3.5 4 3 1.2|25|scheibe25
baguette,ciabatta,weißbrot|260 8.5 53 1.5 2 3 1.3|250|scheibe25
brötchen,semmel,semmeln|270 9 54 1.6 2 3 1.3|55|
burgerbrötchen,burger buns,burger bun,brioche|300 9 49 7 7 2.5 1.1|65|
wraps,wrap,tortilla,tortillas,tortillafladen|305 8 50 7.5 2 3 1.2|60|
knödel,semmelknödel,kartoffelknödel|120 3 25 0.8 1 2 1|90|
blätterteig|380 5.5 34 24 1.5 2 0.9|275|pck275
pizzateig|260 7.5 48 4 2 2.5 1.3|400|pck400
mürbeteig|460 6 55 24 20 2 0.5|300|pck300
kartoffeln,kartoffel,drillinge|76 2 15.5 0.1 0.8 2 0|120|
süßkartoffeln,süßkartoffel|86 1.6 18 0.1 5 3 0.1|250|
pommes,pommes frites,kartoffelecken,kroketten|150 2.5 24 5 0.5 3 0.3|0|
zwiebeln,zwiebel,schalotten,gemüsezwiebel|36 1.2 6.5 0.2 5 1.8 0|90|
schalotte|45 1.5 8.5 0.2 6 2 0|30|
frühlingszwiebeln,frühlingszwiebel,lauchzwiebeln,lauchzwiebel|30 1.5 5 0.3 3 2 0|20|bund130
knoblauch,knoblauchzehen,knoblauchzehe|140 6 28 0.5 1 2 0|4|zehe4 kopf50 knolle50
ingwer|70 1.8 14 0.8 1.7 2 0|20|cm8 el8
tomaten,tomate,strauchtomaten|18 0.9 2.7 0.2 2.6 1.2 0|100|
cocktailtomaten,cherrytomaten,kirschtomaten,datteltomaten|25 1 4 0.3 3.5 1.2 0|12|
gehackte tomaten,passierte tomaten,dosentomaten,stückige tomaten,pizzatomaten,passata,geschälte tomaten,tomaten gehackt,tomaten in stücken|28 1.4 4.5 0.2 4 1.2 0.1|0|dose400 pck500 flasche690 el15
tomatenmark|100 5 18 0.5 13 4 0.3|0|el18 tube200 dose70
getrocknete tomaten|230 8 25 9 20 9 4|5|glas180
paprika,paprikaschote,paprikaschoten,spitzpaprika|30 1.1 5 0.4 4.5 2.5 0|160|
chili,chilischote,chilischoten,peperoni,jalapeño,jalapeños|40 2 7 0.4 5 2 0|10|
zucchini|19 1.6 2.2 0.3 2.2 1.1 0|220|
aubergine,auberginen|20 1.2 2.5 0.2 2.4 2.8 0|280|
gurke,salatgurke,gurken,minigurken|13 0.6 1.8 0.2 1.7 0.7 0|400|
gewürzgurken,gewürzgurke,essiggurken,cornichons|25 0.7 4.5 0.2 4 1 1.7|30|glas360
möhren,möhre,karotten,karotte,mohrrüben|36 0.8 6.8 0.2 6 3 0.1|80|bund500
sellerie,knollensellerie|20 1.5 2.3 0.3 1.8 4 0.2|600|
staudensellerie,stangensellerie|16 1 2 0.2 1.8 2 0.2|45|bund400
suppengrün,suppengemüse|27 1.3 4 0.3 3 3 0.1|400|bund400
lauch,porree|28 2 3.3 0.3 2.8 2.5 0|200|
brokkoli,broccoli|33 3.3 2.7 0.4 1.7 3 0|450|
blumenkohl|25 2.4 2.4 0.3 2 2.7 0|900|
weißkohl,rotkohl,kohl,wirsing,chinakohl,spitzkohl,blaukraut|25 1.4 4 0.2 3.5 2.8 0|1000|
sauerkraut|18 1.4 1 0.2 0.8 2.5 1.2|0|dose500 beutel500
rosenkohl,grünkohl|42 4.3 3.5 0.5 2.5 4.3 0|12|
kohlrabi|25 2 3.7 0.2 3.6 1.5 0|300|
spinat,blattspinat,rahmspinat|22 2.8 0.7 0.4 0.4 2.3 0.2|0|handvoll30 pck450
mangold|20 2 1 0.3 0.7 2 0.4|500|
salat,blattsalat,kopfsalat,eisbergsalat,feldsalat,rucola,romana|15 1.4 1.4 0.2 1 1.6 0|250|handvoll30 bund50
spargel|18 2 2 0.2 1.8 1.4 0|60|bund500
champignons,champignon,pilze,pfifferlinge,steinpilze,austernpilze,kräuterseitlinge|22 3 0.6 0.3 0.2 2 0|18|dose230
kürbis,hokkaido,butternut|35 1.2 6.5 0.2 4 2 0|1000|
fenchel|25 1.4 3 0.2 2.8 3.3 0.1|280|
rote bete,rote beete|42 1.5 8.5 0.1 8.4 2.5 0.2|130|
radieschen,rettich|15 1 2 0.1 2 1.6 0|10|bund150
mais,zuckermais|85 3 15 1.3 5 3 0.4|250|dose285
maiskolben|90 3.3 16 1.3 5 3 0|250|
erbsen|80 6 11 0.5 5 5 0|0|dose280
bohnen,grüne bohnen,prinzessbohnen|33 2.4 5 0.2 2.5 3 0|0|dose220
kidneybohnen,weiße bohnen,schwarze bohnen,baked beans|105 7.5 15 0.6 2 7 0.5|0|dose250
kichererbsen|120 7 17 2.2 1 6 0.5|0|dose260 glas230
oliven|150 1.2 2 15 0.5 3 3|4|glas180
kapern|25 2.5 2.5 0.8 0.4 3 6|0|el9 glas60
avocado,avocados|160 2 1.8 15 0.7 6.5 0|160|
tofu,räuchertofu|130 14 2 8 0.5 1 0.1|200|pck200
äpfel,apfel|53 0.3 11.5 0.2 10.5 2 0|160|
birnen,birne|55 0.4 12 0.3 10 3 0|170|
bananen,banane|90 1.1 20 0.2 17 2 0|120|
zitronen,zitrone,limetten,limette|35 0.8 3 0.5 2.5 2.5 0|60|
zitronensaft,limettensaft|25 0.4 2.4 0.2 2.4 0 0|0|el15
zitronenschale,zitronenabrieb,orangenabrieb,orangenschale,limettenabrieb|0 0 0 0 0 0 0|1|el6
orangen,orange|45 1 8.5 0.2 8.5 2 0|160|
orangensaft,apfelsaft,ananassaft|45 0.6 10 0.1 10 0.2 0|0|el15
ananas|55 0.5 12.5 0.2 12 1.2 0|900|dose340 scheibe80
mango,mangos|60 0.7 13 0.4 12.5 1.7 0|300|
pfirsiche,pfirsich,nektarine,aprikosen,aprikose,pflaumen,pflaume,zwetschgen|45 0.8 9.5 0.2 9 1.8 0|80|dose480
erdbeeren,himbeeren,brombeeren,heidelbeeren,blaubeeren,johannisbeeren,beeren|38 0.9 6 0.5 5.5 4 0|12|
kirschen,sauerkirschen|60 0.9 13 0.3 12.5 1.3 0|7|glas370
trauben,weintrauben|68 0.7 15 0.3 15 1.5 0|6|
rosinen,cranberries,datteln,getrocknete pflaumen,getrocknete aprikosen|290 2.5 66 0.5 62 6 0|8|el12
mandeln,mandel,mandelblättchen,gemahlene mandeln,mandelstifte|600 22 6 51 5 12 0|1.2|el8
walnüsse,walnusskerne,haselnüsse,nüsse,pekannüsse,cashewkerne,cashews,erdnüsse,pistazien|630 17 10 57 5 7 0|3|el8
pinienkerne,sonnenblumenkerne,kürbiskerne,sesam,leinsamen,chiasamen|570 21 11 48 2 9 0|0|el9
erdnussbutter,erdnussmus,tahini,mandelmus|610 24 13 50 6 7 0.5|0|el18
kokosmilch|190 1.8 3 19 2.5 0.5 0|0|el15 dose400
kokosraspeln,kokosflocken|650 6 7 63 6 14 0|0|el6
schokolade,zartbitterschokolade,kuvertüre,vollmilchschokolade,schokodrops|530 7 50 33 47 7 0.1|100|pck200
kakao,kakaopulver,backkakao|350 20 12 21 1 30 0|0|el7
marmelade,konfitüre,preiselbeeren|250 0.4 60 0.1 58 1 0|0|el20
gelatine|340 85 0 0 0 0 0.7|1.7|blatt1.7 pck9
puddingpulver,vanillepuddingpulver|360 0.5 88 0.2 0 1 0.3|0|pck37
brühe,gemüsebrühe,rinderbrühe,hühnerbrühe,fleischbrühe,fond,rinderfond,kalbsfond,wildfond,bratenfond|6 0.4 0.6 0.2 0.3 0 0.9|0|glas400
brühwürfel,gemüsebrühepulver,brühpulver,suppenwürze|200 10 20 9 8 1 45|10|el10
sojasauce,sojasoße|70 8 8 0 2 0 15|0|el16
worcestersauce,worcestershiresauce,fischsauce,maggi|80 4 15 0 12 0 10|0|el16
senf,dijonsenf|100 6 6 5 4 4 5|0|el15
ketchup,tomatenketchup|105 1.2 24 0.1 22 1 2|0|el17
bbq-sauce,bbq-soße,barbecuesauce,bbq sauce,grillsauce|160 1 37 0.3 32 1 2.2|0|el18
mayonnaise,mayo|720 1 2 79 2 0 1.2|0|el14
essig,apfelessig,weißweinessig,rotweinessig,weinessig|20 0.4 0.6 0 0.6 0 0|0|el15
balsamico,balsamicoessig,balsamicocreme|100 0.5 20 0 19 0 0.1|0|el15
rotwein,weißwein,wein,sekt|80 0.1 2 0 0.8 0 0|0|el15 glas200 flasche750
bier,malzbier|42 0.5 3 0 0.2 0 0|0|el15 flasche500 dose500
pesto|450 5 6 45 3 2 2.5|0|el17 glas190
röstzwiebeln|590 6 40 44 9 5 1.3|0|el7
sambal oelek,tabasco,sriracha,harissa|60 1.5 10 1 7 2 5|0|el15
`.trim().split('\n').flatMap(l=>{const[n,v,st,o]=l.split('|'),[kcal,p,c,f,z,b,s]=v.split(' ').map(Number),x={kcal,p,c,f,z,b,s,st:+st,o:{}};for(const m of(o||'').matchAll(/([a-zäöü]+)([\d.]+)/g))x.o[m[1]]=+m[2];return n.split(',').map(a=>({a,x}))});
const isL=c=>!!c&&/[a-zäöüßéèêñîû]/.test(c);
function findFood(name){const n=name.toLowerCase().replace(/\s+/g,' ');let best=null;
 for(const{a,x}of FOOD){let i=-1;while((i=n.indexOf(a,i+1))>=0){const e=i+a.length,start=!isL(n[i-1]),end=!isL(n[e])||/^(n|en|e|s)(?![a-zäöüß])/.test(n.slice(e));
  // deutsche Zusammensetzungen: das Grundwort steht hinten. Kurze Namen (Ei, Öl, Reis) nur als ganzes Wort.
  if(!end||(!start&&a.length<5))continue;const sc=a.length*10+(start?4:0)+i/100;if(!best||sc>best.sc)best={sc,x}}}
 return best?.x||null}
const U_G={el:12,tl:4,prise:.3,msp:.5,bund:50,zehe:4,dose:400,becher:200,glas:200,scheibe:25,zweig:2,blatt:1,tasse:200,handvoll:30,spritzer:1,schuss:15,kugel:125,flasche:500,beutel:125,tube:200,pck:250,cm:5};
const U_K=u=>{u=u.toLowerCase().replace('.','');return{prisen:'prise',zehen:'zehe',dosen:'dose',gläser:'glas',scheiben:'scheibe',zweige:'zweig',blätter:'blatt',tassen:'tasse',kugeln:'kugel',flaschen:'flasche',tuben:'tube',packung:'pck',packungen:'pck',päckchen:'pck',pkg:'pck',köpfe:'kopf',stangen:'stange',stk:'stück'}[u]||u};
function grams(o,x){const u=U_K(o.u||''),a=o.b?(o.a+o.b)/2:o.a,w=x.o,d=w.dichte||1;
 if(u==='g'||u==='gramm')return a;if(u==='kg')return a*1000;if(u==='mg')return a/1000;
 if(u==='ml')return a*d;if(u==='cl')return a*10*d;if(u==='dl')return a*100*d;if(u==='l'||u==='liter')return a*1000*d;
 const m=o.n.match(/(je(?:weils)?\s*)?(?:ca\.?\s*|à\s*)?(\d+(?:[.,]\d+)?)\s*(kg|g)(?![a-zäöü])/i);if(m){const g=parseFloat(m[2].replace(',','.'))*(m[3].toLowerCase()==='kg'?1000:1);return m[1]||u||/à/.test(m[0])?a*g:g}
 if(u==='tl')return a*(w.el||12)/3;if(u&&w[u])return a*w[u];if((u===''||u==='stück'||u==='kopf'||u==='stange'||u==='würfel'))return x.st?a*x.st:null;return U_G[u]?a*U_G[u]:null}
// Ergebnis pro Portion; miss = nicht erkannt, open = ohne brauchbare Menge
function calcNut(items,serv){const t={kcal:0,p:0,c:0,f:0,z:0,b:0,s:0},miss=[],open=[];let n=0;
 for(const o of items){if(o.head)continue;const nm=o.n.split(/[,(]/)[0].trim(),x=findFood(nm)||(nm!==o.n?findFood(o.n):null);if(!x){miss.push(nm);continue}
  if(o.a==null){if(x.kcal>45||x.s>50)open.push(nm);n++;continue}const g=grams(o,x);if(g==null){open.push(nm);continue}n++;for(const k in t)t[k]+=x[k]*g/100}
 if(!n||!t.kcal)return null;for(const k in t)t[k]=Math.round(t[k]/(serv||1)*10)/10;t.kcal=Math.round(t.kcal);return{...t,src:'calc',miss:miss.slice(0,20),open:open.slice(0,20)}}

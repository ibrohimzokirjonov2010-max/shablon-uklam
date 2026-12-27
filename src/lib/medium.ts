import type { Product, SiteLook } from "./data/types";

/** MEDIUM: the men's clothing shop the "Medium" design was taken from. Pictures are in public/medium. */
const SHOT = (name: string) => `/medium/p/${name}.webp`;
const LOOK = (name: string) => (name ? `/medium/look/${name}.webp` : "");
export const MEDIUM_TITLE = "Boshdan oyoq tayyor obraz";
export const MEDIUM_LEAD = "Kurtka, shim va oyoq kiyim bir-biriga moslab terilgan. Yoqqanini qoldiring, qolganini belgidan chiqaring.";
export const MEDIUM_SHOP = LOOK("dokon");

// model | colour key | name | category | price | old price | shown first | text | colour | pictures | sizes, ":2" = two pieces left
const LIST = `
tikma-kurtka|kok|Yengil tikma kurtka|Kurtkalar|995000||1|Yelka va yengida to'lqinsimon tikuv, ko'kragida kontrast cho'ntak. Knopkali.|To'q ko'k|10787_1 10787_0 10718_1|M,L,XL,2XL,3XL
zamsh-bomber|vish|Zamsh ko'rinishli bomber|Kurtkalar|549000||1|Oldi zamsh ko'rinishida, yengi va beli trikotaj. Ikki katta cho'ntak, zamok.|Vishnya|10902_1 10902_0|M,L,XL,2XL,3XL
zamsh-bomber|kok|Zamsh ko'rinishli bomber|Kurtkalar|549000||1|Oldi zamsh ko'rinishida, yengi va beli trikotaj. Ikki katta cho'ntak, zamok.|To'q ko'k|10902_2 10902_3|M,L,XL,2XL,3XL
moyna-yoqali-kurtka|vish|Mo'yna yoqali kurtka|Kurtkalar|549000||1|Mo'yna yoqa, zamok, ikki qopqoqli cho'ntak. Yeng va belida trikotaj manjet.|Vishnya|10912_1 10912_0|M,L,XL,2XL,3XL
moyna-yoqali-kurtka|kok|Mo'yna yoqali kurtka|Kurtkalar|549000||1|Mo'yna yoqa, zamok, ikki qopqoqli cho'ntak. Yeng va belida trikotaj manjet.|To'q ko'k|10883_1 10883_0|M,L,XL,2XL,3XL
qishki-kalta-kurtka|kul|Mo'yna yoqali kalta kurtka|Kurtkalar|549000||1|To'g'ri bichim, mo'yna yoqa, zamok va knopka.|Kulrang|10919_3 10919_4|M,L,XL,2XL,3XL
qishki-kalta-kurtka|qq|Mo'yna yoqali kalta kurtka|Kurtkalar|549000||1|To'g'ri bichim, mo'yna yoqa, zamok va knopka.|Qora-qizil|10919_1 10919_2|M,L,XL,2XL,3XL
qishki-kalta-kurtka|kok|Mo'yna yoqali kalta kurtka|Kurtkalar|549000||1|To'g'ri bichim, mo'yna yoqa, zamok va knopka.|To'q ko'k|10919_5|M,L,XL,2XL,3XL
puxovik-qora|qora|Qalin puxovik|Kurtkalar|399000||1|Hajmli bichim, zamokli yon cho'ntaklar, tik yoqa.|Qora|10934_0|L,XL,2XL,3XL,4XL
gibrid-kurtka|kok|Trikotaj yengli kurtka|Kurtkalar|549000|||Oldi tikma, yengi trikotaj, zamokli.|To'q ko'k|10889_1 10889_0|M,L,XL,2XL,3XL
moyna-yoqali-palto|kul|Mo'yna yoqali palto kurtka|Kurtkalar|650000||1|Palto bichimi, ichida zamokli old qismi, yechiladigan ko'rinishdagi mo'yna yoqa.|Kulrang|10792_1 10792_0|M,L,XL,2XL
moyna-yoqali-palto|qora|Mo'yna yoqali palto kurtka|Kurtkalar|650000||1|Palto bichimi, ichida zamokli old qismi, yechiladigan ko'rinishdagi mo'yna yoqa.|Qora|10796_1 10796_2 10796_0|M,L,XL,2XL
moyna-yoqali-palto|kokk|Mo'yna yoqali palto kurtka|Kurtkalar|650000||1|Palto bichimi, ichida zamokli old qismi, yechiladigan ko'rinishdagi mo'yna yoqa.|Ko'k|10748_1 10748_2 10748_0|M,L,XL,2XL,3XL
klassik-palto-kurtka|kok|Klassik uzun kurtka|Kurtkalar|499000|||To'g'ri bichim, yashirin knopkalar. Ko'ylak va kostyum ustidan kiyiladi.|To'q ko'k|10772_1 10772_0 10772_2|M,L,XL,2XL,3XL
dala-kurtka|jig|To'rt cho'ntakli kurtka|Kurtkalar|995000|||To'rtta qopqoqli cho'ntak, tik yoqa, bel qismi biroz toraygan.|Jigarrang|10677_1 10677_0|M,L,XL,2XL,3XL
aviator-kurtka|kokk|Jingalak yoqali kurtka|Kurtkalar|499000|750000|1|Jingalak mo'yna yoqa, knopka va zamok, qalin astar.|Ko'k|10695_0 10695_1|M,L,XL,2XL,3XL
aviator-kurtka|jig|Jingalak yoqali kurtka|Kurtkalar|499000|750000|1|Jingalak mo'yna yoqa, knopka va zamok, qalin astar.|Jigarrang|10695_3|M,L,XL,2XL,3XL
aviator-kurtka|kok|Jingalak yoqali kurtka|Kurtkalar|499000|750000|1|Jingalak mo'yna yoqa, knopka va zamok, qalin astar.|To'q ko'k|10695_4|M,L,XL,2XL,3XL
rasmiy-kurtka|kok|Rasmiy kurtka|Kurtkalar|649000|||Galstuk va ko'ylak bilan kiyiladigan qat'iy bichim. Tugmalari yashirin.|To'q ko'k|10688_2 10688_1 10688_0|M,L,XL,2XL,3XL
tik-yoqali-kurtka|kok|Ikki yoqali kurtka|Kurtkalar|995000|||Ichki yoqasi zamokli, tashqisi knopkali. Belida rezinka.|To'q ko'k|10665_1 10665_2 10665_0|M,L,XL,2XL,3XL
tugmali-bomber|kok|Tugmali bomber|Kurtkalar|995000|||Tugmali, trikotaj manjet va bel. Faqat 56 o'lcham qolgan.|To'q ko'k|10821_1 10821_0|56:2
yengil-puxovik|jig|Zamokli puxovik|Kurtkalar|699000|||Tik yoqa, kumushrang zamok, belida rezinka.|Jigarrang|10713_1 10713_0|M,L,XL,2XL,3XL
uzun-issiq-kurtka|kok|Uzun issiq kurtka|Kurtkalar|749000|||Baland yoqa, yashirin zamok, knopkali qopqoq.|To'q ko'k|10724_1 10724_0|M,L,XL,2XL,3XL
tikma-gibrid|qora|Knopkali tikma kurtka|Kurtkalar|749000|||Oldi tikma, yelkasi va yengi yumshoq mato. Ichki cho'ntagi zamokli.|Qora|10729_1 10729_0|M,L,XL,2XL,3XL
cho-ntakli-jaket|kok|Cho'ntakli yengil jaket|Kurtkalar|249000|||Ko'krak cho'ntaklari tugmali, manjeti trikotaj.|To'q ko'k|10652_1 10652_0|M,L,XL,2XL,3XL
trikotaj-dvoyka|kul|Trikotaj dvoyka|Dvoykalar|600000|1200000|1|Zamokli kofta va shim bir xil trikotajdan. Beli rezinkali, bog'ichli.|Kulrang|10895_1 10895_0|M,L,XL,2XL,3XL
trikotaj-dvoyka|kok|Trikotaj dvoyka|Dvoykalar|600000|1200000|1|Zamokli kofta va shim bir xil trikotajdan. Beli rezinkali, bog'ichli.|To'q ko'k|10895_3 10895_2|M,L,XL,2XL,3XL
trikotaj-dvoyka|bej|Trikotaj dvoyka|Dvoykalar|600000|1200000|1|Zamokli kofta va shim bir xil trikotajdan. Beli rezinkali, bog'ichli.|Bej|10895_5 10895_4|M,L,XL,2XL,3XL
kostyum-dvoyka|grafit|Kurtka-shim dvoyka|Dvoykalar|799000||1|Kostyum matosidan qisqa kurtka va bog'ichli shim.|Grafit|10860_1 10860_0 10860_2|M,L,XL,2XL,3XL
ikki-matoli-dvoyka|kul|Ikki matoli dvoyka|Dvoykalar|995000||1|Koftaning oldi silliq, yengi yumshoq mato. Shimi yengi bilan bir xil.|Kulrang|10813_1 10813_0 10813_2|M,L,XL,2XL,3XL
ikki-matoli-dvoyka|kok|Ikki matoli dvoyka|Dvoykalar|995000||1|Koftaning oldi silliq, yengi yumshoq mato. Shimi yengi bilan bir xil.|To'q ko'k|10808_1 10808_0 10808_2|M,L,XL,2XL,3XL
ikki-matoli-dvoyka|bej|Ikki matoli dvoyka|Dvoykalar|995000||1|Koftaning oldi silliq, yengi yumshoq mato. Shimi yengi bilan bir xil.|Bej|10803_1 10803_0 10803_2|M,L,XL,2XL,3XL
jun-dvoyka|kok|Kostyum dvoyka|Dvoykalar|1189000||1|Tik yoqali tugmali pidjak va shim. Yoqasining ichi mo'ynali.|To'q ko'k|10743_1 10743_0 10743_2|M,L,XL,2XL,3XL
jun-dvoyka|grafit|Kostyum dvoyka|Dvoykalar|1189000||1|Tik yoqali tugmali pidjak va shim. Yoqasining ichi mo'ynali.|Grafit|10739_1 10739_0 10739_2|M,L,XL,2XL,3XL
jun-dvoyka|jig|Kostyum dvoyka|Dvoykalar|1189000||1|Tik yoqali tugmali pidjak va shim. Yoqasining ichi mo'ynali.|Jigarrang|10735_1 10735_0 10735_2|M,L,XL,2XL,3XL
kapyushonli-dvoyka|jig|Kapyushonli dvoyka|Dvoykalar|299000|||Zamokli xudi va rezinkali shim.|Jigarrang|10782_1 10782_0 10782_2|M,L,XL,2XL
kapyushonli-dvoyka|kok|Kapyushonli dvoyka|Dvoykalar|299000|||Zamokli xudi va rezinkali shim.|To'q ko'k|10777_1 10777_0 10777_2|M,L,XL,2XL
zamokli-dvoyka|yashil|Zamokli dvoyka|Dvoykalar|249000|||Tik yoqali kofta va bog'ichli shim.|Zaytun|10767_1 10767_0 10767_2|M,L,XL,2XL
yoqali-dvoyka|kok|Yoqali dvoyka|Dvoykalar|299000|||Ko'ylak yoqali kofta va rezinkali shim.|To'q ko'k|10701_1 10701_0 10701_2|M,L,XL,2XL,3XL
sport-dvoyka-3xl|jig|Dvoyka, 3XL o'lcham|Dvoykalar|519200|649000||Faqat 3XL qolgan, 20% chegirma bilan.|Jigarrang|10707_1|3XL:1
sport-dvoyka-3xl|grafit|Dvoyka, 3XL o'lcham|Dvoykalar|519200|649000||Faqat 3XL qolgan, 20% chegirma bilan.|Grafit|10707_0|3XL:1
sport-dvoyka-3xl|kul|Dvoyka, 3XL o'lcham|Dvoykalar|519200|649000||Faqat 3XL qolgan, 20% chegirma bilan.|Kulrang|10707_2|3XL:1
sport-dvoyka-3xl|kokk|Dvoyka, 3XL o'lcham|Dvoykalar|519200|649000||Faqat 3XL qolgan, 20% chegirma bilan.|Ko'k|10707_3|3XL:1
finka-polo|kok|Trikotaj polo (finka)|Trikotaj|299000|369000|1|Uch tugmali yoqa, zich to'qima.|To'q ko'k|10851_2|M,L,XL,2XL,3XL
finka-polo|vish|Trikotaj polo (finka)|Trikotaj|299000|369000|1|Uch tugmali yoqa, zich to'qima.|Vishnya|10851_4|M,L,XL,2XL,3XL
finka-polo|grafit|Trikotaj polo (finka)|Trikotaj|299000|369000|1|Uch tugmali yoqa, zich to'qima.|Grafit|10851_3|M,L,XL,2XL,3XL
finka-polo|oq|Trikotaj polo (finka)|Trikotaj|299000|369000|1|Uch tugmali yoqa, zich to'qima.|Oq|10851_1|M,L,XL,2XL,3XL
finka-polo|och|Trikotaj polo (finka)|Trikotaj|299000|369000|1|Uch tugmali yoqa, zich to'qima.|Och ko'k|10851_5|M,L,XL,2XL,3XL
kardigan|bej|Zamokli kardigan|Trikotaj|299000|399000||Faqat 56 o'lcham qolgan.|Bej|10858_0|56:1
amerikanka|yashil|Amerikanka futbolka|Trikotaj|199000||1|Mayda to'qimali trikotaj, baland yoqa o'mizi.|Zaytun|10761_3|M,L,XL,2XL,3XL
amerikanka|kok|Amerikanka futbolka|Trikotaj|199000||1|Mayda to'qimali trikotaj, baland yoqa o'mizi.|To'q ko'k|10761_0|M,L,XL,2XL,3XL
amerikanka|oq|Amerikanka futbolka|Trikotaj|199000||1|Mayda to'qimali trikotaj, baland yoqa o'mizi.|Oq|10761_1|M,L,XL,2XL,3XL
amerikanka|qora|Amerikanka futbolka|Trikotaj|199000||1|Mayda to'qimali trikotaj, baland yoqa o'mizi.|Qora|10761_2|M,L,XL,2XL,3XL
amerikanka|bej|Amerikanka futbolka|Trikotaj|199000||1|Mayda to'qimali trikotaj, baland yoqa o'mizi.|Bej|10761_4|M,L,XL,2XL,3XL
relef-futbolka|bej|Relyefli trikotaj futbolka|Trikotaj|279200|349000||Katta o'lchamlar: 2XL va 3XL.|Bej|10658_0|2XL,3XL
relef-futbolka|kok|Relyefli trikotaj futbolka|Trikotaj|279200|349000||Katta o'lchamlar: 2XL va 3XL.|To'q ko'k|10658_1|2XL,3XL
relef-futbolka|och|Relyefli trikotaj futbolka|Trikotaj|279200|349000||Katta o'lchamlar: 2XL va 3XL.|Och ko'k|10658_2|2XL,3XL
relef-futbolka|kul|Relyefli trikotaj futbolka|Trikotaj|279200|349000||Katta o'lchamlar: 2XL va 3XL.|Kulrang|10658_3|2XL,3XL
relef-futbolka|oq|Relyefli trikotaj futbolka|Trikotaj|279200|349000||Katta o'lchamlar: 2XL va 3XL.|Oq|10658_4|2XL,3XL
relef-futbolka|vish|Relyefli trikotaj futbolka|Trikotaj|279200|349000||Katta o'lchamlar: 2XL va 3XL.|Vishnya|10658_5|2XL,3XL
klassik-shim|vish|Klassik shim|Shimlar|399000||1|Zich qishki mato, to'g'ri bichim.|Vishnya|10912_2|M,L,XL,2XL,3XL
klassik-shim|kul|Klassik shim|Shimlar|399000||1|Zich qishki mato, to'g'ri bichim.|Kulrang|10713_2|M,L,XL,2XL,3XL
klassik-shim|kok|Klassik shim|Shimlar|399000||1|Zich qishki mato, to'g'ri bichim.|To'q ko'k|10688_4|M,L,XL,2XL,3XL
klassik-shim|qora|Klassik shim|Shimlar|399000||1|Zich qishki mato, to'g'ri bichim.|Qora|10729_3|M,L,XL,2XL,3XL
toraygan-shim|kokk|Kundalik shim|Shimlar|249000|||Beli yon tomondan rezinkali, pochasi toraygan.|Ko'k|10787_2|M,L,XL,2XL
toraygan-shim|kul|Kundalik shim|Shimlar|249000|||Beli yon tomondan rezinkali, pochasi toraygan.|Kulrang|10821_2|M,L,XL,2XL,3XL
toraygan-shim|bej|Kundalik shim|Shimlar|249000|||Beli yon tomondan rezinkali, pochasi toraygan.|Bej|10665_3|M,L,XL,2XL,3XL
kostyum-shim|kok|Kostyum shim|Shimlar|349000|||Silliq mato, yozuvi yo'q, ofis uchun.|To'q ko'k|10724_2 10748_4|M,L,XL,2XL,3XL
kostyum-shim|qora|Kostyum shim|Shimlar|349000|||Silliq mato, yozuvi yo'q, ofis uchun.|Qora|10652_3|M,L,XL,2XL,3XL
klassik-shim-basic|qora|Silliq shim|Shimlar|199000|||Kundalik klassika: to'g'ri bichim, yashirin cho'ntaklar.|Qora|10796_4|M,L,XL,2XL,3XL
klassik-shim-basic|kok|Silliq shim|Shimlar|199000|||Kundalik klassika: to'g'ri bichim, yashirin cho'ntaklar.|To'q ko'k|10883_3 10772_3|M,L,XL,2XL,3XL
klassik-shim-basic|kul|Silliq shim|Shimlar|199000|||Kundalik klassika: to'g'ri bichim, yashirin cho'ntaklar.|Kulrang|10792_2|M,L,XL,2XL
ko-k-shim|kok|Tor bichimli shim|Shimlar|149000|||Bomber va kalta kurtkalar bilan kiyish uchun.|To'q ko'k|10902_3-1_36_9_1 10889_3|M,L,XL,2XL,3XL
jinsi|kok|To'q ko'k jinsi|Shimlar|349000|||To'q rang, jigarrang ip bilan tikilgan.|To'q ko'k|10638_2|M,L,XL,2XL,3XL
mayda-naqsh-shim|bej|Mayda naqshli shim|Shimlar|399000|||Jigarrang kurtka va loferlar bilan yaxshi tushadi.|Bej|10677_2|M,L,XL,2XL,3XL
zamsh-baland-lofer|vish|Baland loferlar|Oyoq kiyim|549000||1|Oq yumshoq taglik, bog'ichsiz. Ichiga mo'ynali patak qo'yiladi.|Vishnya|c10875_4|39,40,41,42,43,44
zamsh-baland-lofer|kok|Baland loferlar|Oyoq kiyim|549000||1|Oq yumshoq taglik, bog'ichsiz. Ichiga mo'ynali patak qo'yiladi.|To'q ko'k|10652_4 10912_3 c10875_1|39,40,41,42,43,44
zamsh-baland-lofer|bej|Baland loferlar|Oyoq kiyim|549000||1|Oq yumshoq taglik, bog'ichsiz. Ichiga mo'ynali patak qo'yiladi.|Bej|c10875_5|39,40,41,42,43,44
zamsh-baland-lofer|jig|Baland loferlar|Oyoq kiyim|549000||1|Oq yumshoq taglik, bog'ichsiz. Ichiga mo'ynali patak qo'yiladi.|Jigarrang|c10875_2 c10875_3|39,40,41,42,43,44
zamsh-baland-lofer|qora|Baland loferlar|Oyoq kiyim|549000||1|Oq yumshoq taglik, bog'ichsiz. Ichiga mo'ynali patak qo'yiladi.|Qora|c10875_0 10638_3|39,40,41,42,43,44
trikotaj-krossovka|qora|Trikotaj yoqali krossovka|Oyoq kiyim|349000|469000|1|Oxirgi juftliklar.|Qora|c10932_0|39:1,40:1,43:2
trikotaj-krossovka|kok|Trikotaj yoqali krossovka|Oyoq kiyim|349000|469000|1|Oxirgi juftliklar.|To'q ko'k|c10930_0|40:1
trikotaj-krossovka|jig|Trikotaj yoqali krossovka|Oyoq kiyim|349000|469000|1|Oxirgi juftliklar.|Jigarrang|c10928_0|41:1
tog-botinka|jig|Tvid botinka|Oyoq kiyim|500000|700000|1|Metall ilgakli bog'ich, qalin taglik, trikotaj qo'nj.|Jigarrang|10868_0|40:1,44:1
tog-botinka|kul|Tvid botinka|Oyoq kiyim|500000|700000|1|Metall ilgakli bog'ich, qalin taglik, trikotaj qo'nj.|Kulrang|10866_0|39:1,44:1
tog-botinka|kok|Tvid botinka|Oyoq kiyim|500000|700000|1|Metall ilgakli bog'ich, qalin taglik, trikotaj qo'nj.|To'q ko'k|10865_0|44:1
penni-lofer|jig|Klassik penni lofer|Oyoq kiyim|249000|399000|1|Oxirgi juftliklar.|Jigarrang|10847_0|41:1
penni-lofer|qora|Klassik penni lofer|Oyoq kiyim|249000|399000|1|Oxirgi juftliklar.|Qora|10845_0|39:1
penni-lofer|kok|Klassik penni lofer|Oyoq kiyim|249000|399000|1|Oxirgi juftliklar.|To'q ko'k|10843_0|41:1
qalin-taglik-lofer|jig|Qalin taglikli lofer|Oyoq kiyim|249000|379000|1|Tishli yengil taglik.|Jigarrang|10841_0 10835_0|40:1,41:1,42:1,43:1
qalin-taglik-lofer|qora|Qalin taglikli lofer|Oyoq kiyim|249000|379000|1|Tishli yengil taglik.|Qora|10839_0|40:1,41:1,42:1,43:1
qalin-taglik-lofer|kok|Qalin taglikli lofer|Oyoq kiyim|249000|379000|1|Tishli yengil taglik.|To'q ko'k|10837_0 10833_0|39:1,40:1,41:1
monk|kok|To'qali monk|Oyoq kiyim|249000|379000||Yon to'qali, ikki xil yuzali.|To'q ko'k|10831_0|41:2,42:1
monk|qora|To'qali monk|Oyoq kiyim|249000|379000||Yon to'qali, ikki xil yuzali.|Qora|10829_0|40:2,41:1,43:1
monk|jig|To'qali monk|Oyoq kiyim|249000|379000||Yon to'qali, ikki xil yuzali.|Jigarrang|10827_0|41:1
slipon|kok|Bog'ichsiz krossovka|Oyoq kiyim|249000|379000||Oxirgi juftlik.|To'q ko'k|10849_0|41:1
moynali-krossovka|qora|Mo'ynali krossovka|Oyoq kiyim|369000||1|Ichi mo'ynali, tashqarisi charm ko'rinishida.|Qora|10681_0 10681_2|39,40,41,42,43,44
moynali-krossovka|kok|Mo'ynali krossovka|Oyoq kiyim|369000||1|Ichi mo'ynali, tashqarisi charm ko'rinishida.|To'q ko'k|10681_1|39,40,41,42,43,44
moynali-botinka|kul|Mo'ynali qishki botinka|Oyoq kiyim|399000|||Ichi mo'ynali, tishli taglik, tez bog'lanadigan ip.|Kulrang|10671_3|39,40,41,42,43,44
moynali-botinka|kok|Mo'ynali qishki botinka|Oyoq kiyim|399000|||Ichi mo'ynali, tishli taglik, tez bog'lanadigan ip.|To'q ko'k|10671_0|39,40,41,42,43,44
moynali-botinka|qora|Mo'ynali qishki botinka|Oyoq kiyim|399000|||Ichi mo'ynali, tishli taglik, tez bog'lanadigan ip.|Qora|10671_1 10671_2|39,40,41,42,43,44
moynali-botinka|jig|Mo'ynali qishki botinka|Oyoq kiyim|399000|||Ichi mo'ynali, tishli taglik, tez bog'lanadigan ip.|Jigarrang|10671_4|39,40,41,42,43,44
to-qali-lofer|kok|To'qali lofer|Oyoq kiyim|399000|||Metall to'qa, tishli taglik.|To'q ko'k|10685_0|39,40,41,42,43,44
to-qali-lofer|qora|To'qali lofer|Oyoq kiyim|399000|||Metall to'qa, tishli taglik.|Qora|10685_1|39,40,41,42,43,44
oq-kedi|oq|Oq kedi|Oyoq kiyim|369000|||Bir rangli oq, dvoyka va jinsi bilan.|Oq|10803_3 10777_3|39,40,41,42,43,44
tvid-krossovka|kul|Tvid krossovka|Oyoq kiyim|369000|||Kulrang tvid va zamsh, oq taglik.|Kulrang|10813_3|39,40,41,42,43,44
qora-tvid-krossovka|qora|Qora tvid krossovka|Oyoq kiyim|699000|||Charm va tvid birga, yaxlit qora taglik.|Qora|10808_3|39,40,41,42,43,44
derbi|kok|To'q ko'k derbi|Oyoq kiyim|499000|||Bog'ichsiz, qalin tishli taglik.|To'q ko'k|10821_3|39,40,41,42,43,44
klassik-botinka|qora|Klassik botinka|Oyoq kiyim|499000|||Bog'ichsiz, kostyum va palto ostiga.|Qora|10688_5 10796_5|39,40,41,42,43,44
zamsh-lofer|kok|Zamsh lofer|Oyoq kiyim|399000|||Yumshoq zamsh, kundalik kiyish uchun.|To'q ko'k|10748_5|39,40,41,42,43,44
zamsh-lofer|jig|Zamsh lofer|Oyoq kiyim|399000|||Yumshoq zamsh, kundalik kiyish uchun.|Jigarrang|10792_2-3_44_95_1 10677_2-3_44_95_1|39,40,41,42,43,44
zamsh-kedi|kok|Zamsh kedi|Oyoq kiyim|499000|||Bog'ichsiz, qalin taglik.|To'q ko'k|10772_3-1_44_75_1|39,40,41,42,43,44
zamsh-ranner|kokk|Zamsh krossovka|Oyoq kiyim|599000|||Bog'ichli, yengil taglik.|Ko'k|10787_2-22_46_9_1|39,40,41,42,43,44
qora-zamsh-kedi|qora|Qora zamsh krossovka|Oyoq kiyim|929000|||Bog'ichli, yaxlit qora.|Qora|10860_3-22_48_9_1|39,40,41,42,43,44
kepka|och|Mato kepka|Kepkalar|299000||1|Kostyum matosidan, orqasi sozlanadi.|Och ko'k|10647_0|Universal
kepka|kul|Mato kepka|Kepkalar|299000||1|Kostyum matosidan, orqasi sozlanadi.|Kulrang|10647_1|Universal
kepka|kok|Mato kepka|Kepkalar|299000||1|Kostyum matosidan, orqasi sozlanadi.|To'q ko'k|10647_2|Universal
kepka|jig|Mato kepka|Kepkalar|299000||1|Kostyum matosidan, orqasi sozlanadi.|Jigarrang|10647_3|Universal
`.trim().split("\n");
export const MEDIUM_COUNT = new Set(LIST.map((line) => line.split("|")[0])).size;

/** Every colour is a product of its own, so its photos, sizes and count are kept in the panel; the page shows the colours of one model together. */
export function mediumGoods(): Product[] {
  const slugs = LIST.map((line) => line.split("|")[0]);
  return LIST.map((line, index) => {
    const [slug, key, name, category, price, old, first, description, color, photos, range] = line.split("|");
    const sku = `MD-${String(index + 1).padStart(3, "0")}`, [image, ...images] = photos.split(" ").map(SHOT);
    const variants = range.split(",").map((one) => { const [size, count] = one.split(":"); return { size, color, sku: `${sku}-${size}`, stock: count ? Number(count) : 10 }; });
    const many = slugs.filter((one) => one === slug).length > 1;
    return {
      id: `medium-${slug}-${key}`, name: many ? `${name}, ${color.toLowerCase()}` : name, sku, category, price: Number(old || price), ...(old ? { salePrice: Number(price) } : {}), stock: variants.reduce((sum, one) => sum + one.stock, 0), active: true,
      image, images, description, sizes: variants.map((one) => one.size), colors: [color], variants, ...(first ? { featured: true } : {}),
    };
  });
}

// look | name | cut-out | photo | on the first screen | goods: model/colour/left %/top %
const LOOKS = `
ko-k-ustiga-ko-k|Ko'k ustiga ko'k|ko-k-ustiga-ko-k|ko-k-ustiga-ko-k-foto|1|tikma-kurtka/kok/62.2/35.1 kepka/kok/46.8/5.3 toraygan-shim/kokk/36.5/64.0 zamsh-ranner/kokk/28.8/94.9
vishnya-bomber|Vishnya bomber|vishnya-bomber-kesik|vishnya-bomber-foto|1|zamsh-bomber/vish/30.6/30.0 ko-k-shim/kok/40.7/66.0 zamsh-baland-lofer/vish/67.4/89.0
kulrang-palto|Kulrang palto|kulrang-palto|kulrang-palto-foto|1|moyna-yoqali-palto/kul/48.5/27.3 klassik-shim-basic/kul/38.6/66.3 zamsh-lofer/jig/53.5/88.4
grafit-dvoyka|Grafit dvoyka|grafit-dvoyka|grafit-dvoyka-foto|1|kostyum-dvoyka/grafit/57.1/33.6 qora-zamsh-kedi/qora/29.8/94.6
ko-ylak-ustidan|Ko'ylak ustidan|ko-ylak-ustidan|ko-ylak-ustidan-foto|1|klassik-palto-kurtka/kok/68.6/42.6 klassik-shim-basic/kok/27.0/83.6 zamsh-kedi/kok
jigarrang-safari|Jigarrang safari|jigarrang-safari|jigarrang-safari-foto|1|dala-kurtka/jig/30.6/43.7 mayda-naqsh-shim/bej/33.1/70.4 zamsh-lofer/jig/30.6/94.0
rasmiy-kun|Rasmiy kun||rasmiy-kun-foto||rasmiy-kurtka/kok klassik-shim/kok klassik-botinka/qora
och-ranglar|Och ranglar||och-ranglar-foto||ikki-matoli-dvoyka/bej oq-kedi/oq
vishnya-toliq|Boshdan oyoq vishnya||vishnya-toliq-foto||moyna-yoqali-kurtka/vish klassik-shim/vish zamsh-baland-lofer/kok
har-kungi-ko-k|Har kungi ko'k||har-kungi-ko-k-foto||gibrid-kurtka/kok ko-k-shim/kok zamsh-baland-lofer/kok
kulrang-toplam|Kulrang to'plam||kulrang-toplam-foto||ikki-matoli-dvoyka/kul tvid-krossovka/kul kepka/kul
klassik-bomber|Tugmali bomber||klassik-bomber-foto||tugmali-bomber/kok toraygan-shim/kul derbi/kok
`.trim().split("\n");
/** Ready looks; one is shown only while its goods are in the shop. */
export const MEDIUM_LOOKS: SiteLook[] = LOOKS.map((line) => {
  const [id, name, image, photo, hero, items] = line.split("|");
  return { id, name, ...(image ? { image: LOOK(image) } : {}), photo: LOOK(photo), ...(hero ? { hero: true } : {}), items: items.split(" ").map((one) => { const [model, color, x, y] = one.split("/"); return { id: `medium-${model}-${color}`, ...(x ? { x: Number(x), y: Number(y) } : {}) }; }) };
});
/** One two-piece set in three colours, cut out of its photos. */
export const MEDIUM_TRIO = [["kul", "trio-kul"], ["kok", "trio-kok"], ["bej", "trio-bej"]].map(([key, file]) => ({ id: `medium-trikotaj-dvoyka-${key}`, image: LOOK(file) }));

const HEX: [RegExp, string][] = [
  [/to'q ko'k/i, "#1b2744"], [/och ko'k|havo|moviy/i, "#8fa3bd"], [/vishnya|bordo/i, "#5a2333"], [/qora-qizil/i, "#8e1f2c"], [/^qora/i, "#17181b"], [/grafit/i, "#3b3d42"], [/kul/i, "#85898f"], [/^ko'k/i, "#2c3a70"], [/jigar/i, "#4a3529"], [/bej/i, "#b8a58e"],
  [/zaytun|xaki/i, "#55562f"], [/^oq/i, "#eceae5"], [/pushti/i, "#e39bb6"], [/qizil/i, "#b3262f"], [/yashil/i, "#3f7a52"], [/to'q sariq|apelsin/i, "#e88032"], [/sariq/i, "#e8c53a"], [/binafsha/i, "#7a4fb5"], [/oltin/i, "#c9a227"], [/kumush/i, "#b9bab8"],
];
export const hexOf = (color: string) => HEX.find(([test]) => test.test(color.replace(/[‘’ʻ`]/g, "'")))?.[1] ?? "#a9a9b0";

/** Facts of the shop itself, shown on the template's own page and never copied to an owner's site. */
export type ShopFacts = { channel: string; pay: string; ship: string };
export const MEDIUM_FACTS: ShopFacts = { channel: "Medium_mens_wear", pay: "To'lov buyurtmani olganda", ship: "Narxi manzilga qarab kelishiladi" };

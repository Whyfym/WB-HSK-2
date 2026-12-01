// ===== Struktur bagian soal HSK 2 =====
// kind: 'pic' = tiap soal punya gambar sendiri | 'txt' = tiap soal punya pilihan teks sendiri | 'shared' = pilihan bersama di atas bagian | 'write' = jawaban diketik (1 hanzi)
// part = kunci penilaian (L1..W2); jika kosong sama dengan id.
const SECS = [
 {id:'L1',from:1,to:3,kind:'pic',zh:'第1—3题：听一句话，选择正确图片。每题听两次。',en:'Questions 1–3: Listen to each sentence and choose the correct picture. Each sentence will be played twice.',
  how:'Dengarkan tiap kalimat (diputar 2 kali), lalu pilih gambar yang sesuai (A, B, atau C).',
  ex:{zh:'我每天坐公交车去上班。',py:'Wǒ měi tiān zuò gōngjiāochē qù shàngbān.',en:'I take the bus to work every day.',a:'A',opts:['A','B','C'].map(k=>({img:`img/ex/L1${k}.jpg`}))}},
 {id:'L2',from:4,to:6,kind:'shared',zh:'第4—6题：听对话，选择最匹配的图片。每题听两次。',en:'Questions 4–6: Listen to each dialogue and choose the correct picture. Each dialogue will be played twice.',
  how:'Dengarkan dialog (diputar 2 kali), lalu pilih gambar yang paling cocok dari gambar di atas. Gambar bertanda “Contoh” tidak dipakai sebagai jawaban.',
  ex:{zh:'男：你喜欢什么运动？　女：我最喜欢踢足球。',py:'Nǐ xǐhuan shénme yùndòng? Wǒ zuì xǐhuan tī zúqiú.',en:'What sport do you like? I like playing soccer best.'}},
 {id:'L3',from:7,to:10,kind:'txt',zh:'第7—10题：听对话，选择正确答案。每题听两次。',en:'Questions 7–10: Listen and choose the correct answer. Each dialogue and question will be played twice.',
  how:'Dengarkan dialog dan pertanyaannya (diputar 2 kali), lalu pilih jawaban yang benar.',
  ex:{zh:'男：给您笔，请在这儿写一下您的姓名。　女：好的，是这儿吗？',py:'Gěi nín bǐ, qǐng zài zhèr xiě yíxià nín de xìngmíng. Hǎo de, shì zhèr ma?',en:'Here is a pen. Please write your full name here. — Okay, is it here?',q:'问：女的要写什么？',qen:'What should the woman write?',a:'A',opts:[{zh:'姓名',py:'xìngmíng',en:'full name'},{zh:'时间',py:'shíjiān',en:'time'},{zh:'问题',py:'wèntí',en:'question'}]}},
 {id:'R1',from:11,to:13,kind:'shared',zh:'第11—13题：选择与句子最匹配的图片。',en:'Questions 11–13: Choose the correct picture for each sentence.',
  how:'Baca kalimat, lalu pilih gambar yang paling cocok. Gambar bertanda “Contoh” tidak dipakai sebagai jawaban.',
  ex:{zh:'每个星期六，我都去打篮球。',py:'Měi gè Xīngqīliù, wǒ dōu qù dǎ lánqiú.',en:'I go to play basketball every Saturday.'}},
 {id:'R2',from:14,to:17,kind:'shared',zh:'第14—17题：选词填空。',en:'Questions 14–17: Choose the correct answer to fill in each blank.',
  how:'Pilih kata yang tepat dari daftar di atas untuk mengisi bagian kosong ( ). Kata bertanda “Contoh” tidak dipakai.',
  ex:{zh:'题太多了，所以我没做（ E ）。',py:'Tí tài duō le, suǒyǐ wǒ méi zuò',en:'There were too many test questions, so I didn’t finish them.'}},
 {id:'R3',from:18,to:21,kind:'shared',zh:'第18—21题：匹配句子。',en:'Questions 18–21: Match the sentences.',
  how:'Baca kalimat, lalu cocokkan dengan kalimat yang tepat dari daftar di atas. Kalimat bertanda “Contoh” tidak dipakai.',
  ex:{zh:'请问李老师在吗？',py:'Qǐngwèn Lǐ lǎoshī zài ma?',en:'Excuse me, is Mr. Li here?'}},
 {id:'R4',from:22,to:24,kind:'txt',zh:'第22—24题：选择正确答案。',en:'Questions 22–24: Choose the correct answer for each question.',
  how:'Baca teks pendek, lalu jawab pertanyaan ★ dengan memilih pilihan yang benar.',
  ex:{zh:'我爱跳舞，但跳得不太好。',py:'Wǒ ài tiàowǔ, dàn tiào de bú tài hǎo.',en:'I love dancing, but I’m not good at it.',q:'★他：',qen:'He:',a:'B',opts:[{zh:'下课了',py:'xiàkè le',en:'finished class'},{zh:'喜欢跳舞',py:'xǐhuan tiàowǔ',en:'likes dancing'},{zh:'是小学生',py:'shì xiǎoxuéshēng',en:'is a primary school student'}]}},
 {id:'W1',from:25,to:27,kind:'shared',zh:'第25—27题：根据部件组字。',en:'Questions 25–27: Form Chinese characters using the given components.',
  how:'Setiap soal menampilkan sebuah kata yang salah satu hurufnya kehilangan komponen. Pilih komponen yang tepat (A–C) dari daftar di atas untuk melengkapinya. Komponen bertanda “Contoh” tidak dipakai.',
  ex:{zh:'什么',py:'shén me',en:'Huruf 什 (bagian merah 十) melengkapi kata ini.'}},
 {id:'W2',from:28,to:30,kind:'write',zh:'第28—30题：根据拼音写汉字。',en:'Questions 28–30: Write the Chinese character for each Pinyin.',
  how:'Lihat pinyin di atas kalimat, lalu ketik SATU huruf Hanzi yang tepat untuk mengisi tanda kurung ( ).',
  ex:{zh:'你想喝茶还（　是　）喝咖啡？',py:'Nǐ xiǎng hē chá hái shi hē kāfēi?',en:'Would you like tea or coffee?',ans:'是'}}
];
const PARTS = [{id:'L1',from:1,to:3},{id:'L2',from:4,to:6},{id:'L3',from:7,to:10},{id:'R1',from:11,to:13},{id:'R2',from:14,to:17},{id:'R3',from:18,to:21},{id:'R4',from:22,to:24},{id:'W1',from:25,to:27},{id:'W2',from:28,to:30}];
// ===== Mock Test: 9 bagian penilaian, 11 blok tampilan =====
const SECS_MOCK = [
 {id:'L1',from:1,to:5,kind:'pic',zh:'听力 第一部分 · 第1—5题',en:'Listening Part 1 · Questions 1–5: Listen and choose the correct picture.',
  how:'Dengarkan tiap kalimat, lalu pilih gambar yang sesuai (A, B, atau C).',ex:SECS[0].ex},
 {id:'L2a',part:'L2',from:6,to:10,kind:'shared',zh:'听力 第二部分 · 第6—10题',en:'Listening Part 2 · Questions 6–10: Listen to each dialogue and choose the correct picture.',
  how:'Dengarkan dialog, lalu pilih gambar yang paling cocok dari gambar A–F di atas. Gambar bertanda “Contoh” tidak dipakai sebagai jawaban.',ex:SECS[1].ex},
 {id:'L2b',part:'L2',from:11,to:15,kind:'shared',zh:'听力 第二部分 · 第11—15题',en:'Listening Part 2 · Questions 11–15: Listen to each dialogue and choose the correct picture.',
  how:'Dengarkan dialog, lalu pilih gambar yang paling cocok dari gambar A–E di atas. Pada kelompok ini tidak ada contoh dan semua gambar dipakai.'},
 {id:'L3',from:16,to:25,kind:'txt',zh:'听力 第三部分 · 第16—25题',en:'Listening Part 3 · Questions 16–25: Listen and choose the correct answer.',
  how:'Dengarkan dialog dan pertanyaannya, lalu pilih jawaban yang benar.',ex:SECS[2].ex},
 {id:'R1',from:26,to:30,kind:'shared',zh:'阅读 第一部分 · 第26—30题',en:'Reading Part 1 · Questions 26–30: Choose the correct picture for each sentence.',
  how:'Baca kalimat, lalu pilih gambar yang paling cocok dari gambar A–F di atas. Gambar bertanda “Contoh” tidak dipakai sebagai jawaban.',ex:SECS[3].ex},
 {id:'R2',from:31,to:35,kind:'shared',zh:'阅读 第二部分 · 第31—35题',en:'Reading Part 2 · Questions 31–35: Choose the correct word to fill in each blank.',
  how:'Pilih kata yang tepat dari daftar A–F di atas untuk mengisi bagian kosong ( ). Kata bertanda “Contoh” tidak dipakai.',ex:SECS[4].ex},
 {id:'R3a',part:'R3',from:36,to:40,kind:'shared',zh:'阅读 第三部分 · 第36—40题',en:'Reading Part 3 · Questions 36–40: Match the sentences.',
  how:'Baca kalimat, lalu cocokkan dengan kalimat yang tepat dari daftar A–F di atas. Kalimat bertanda “Contoh” tidak dipakai.',ex:SECS[5].ex},
 {id:'R3b',part:'R3',from:41,to:45,kind:'shared',zh:'阅读 第三部分 · 第41—45题',en:'Reading Part 3 · Questions 41–45: Match the sentences.',
  how:'Baca kalimat, lalu cocokkan dengan kalimat yang tepat dari daftar A–E di atas. Pada kelompok ini tidak ada contoh dan semua kalimat dipakai.'},
 {id:'R4',from:46,to:50,kind:'txt',zh:'阅读 第四部分 · 第46—50题',en:'Reading Part 4 · Questions 46–50: Choose the correct answer.',
  how:'Baca teks pendek, lalu jawab pertanyaan ★ dengan memilih pilihan yang benar.',ex:SECS[6].ex},
 {id:'W1',from:51,to:55,kind:'shared',zh:'书写 第一部分 · 第51—55题',en:'Writing Part 1 · Questions 51–55: Form Chinese characters using the given components.',
  how:'Setiap soal menampilkan sebuah kata yang salah satu hurufnya kehilangan komponen. Pilih komponen yang tepat dari daftar A–F di atas. Komponen bertanda “Contoh” tidak dipakai.',ex:SECS[7].ex},
 {id:'W2',from:56,to:60,kind:'write',zh:'书写 第二部分 · 第56—60题',en:'Writing Part 2 · Questions 56–60: Write the Chinese character for each Pinyin.',
  how:'Lihat pinyin di atas kalimat, lalu ketik SATU huruf Hanzi yang tepat untuk mengisi tanda kurung ( ).',ex:SECS[8].ex}
];
const PARTS_MOCK = [{id:'L1',from:1,to:5},{id:'L2',from:6,to:15},{id:'L3',from:16,to:25},{id:'R1',from:26,to:30},{id:'R2',from:31,to:35},{id:'R3',from:36,to:45},{id:'R4',from:46,to:50},{id:'W1',from:51,to:55},{id:'W2',from:56,to:60}];
// ===== Pembantu =====
// qs: {n, zh?, py?, q?, qpy?, opts?}  (kunci jawaban ada di server, bukan di sini)
const PICS = (d,p,k) => 'ABCDEF'.slice(0,k).split('').map(c => ({img:`img/${d}/${p}${c}.jpg`}));
const T = (zh,py) => ({zh,py});
const Q = (zh,py,q,qpy,opts) => ({zh,py,q,qpy,opts});          // teks bacaan + pertanyaan ★ + 3 pilihan
// Pembuat bab (Bab 1-15, 30 soal)
// o: l3=[[opsi q7],[q8],[q9],[q10]] r1=[T,T,T] r2=[5 item A-E] r2q=[T×4] r3=[5 item A-E] r3q=[T×4] r4=[Q×3] w1=[4 komponen] w1q=[T×3] w2q=[T×3]
const LS_ = (n,o) => ({ audio:`audio/bab_${n}.mp3`,
  shared:{ L2:{ex:'D',items:PICS('b'+n,'p4',4)}, R1:{ex:'D',items:PICS('b'+n,'p11',4)}, R2:{ex:'E',items:o.r2}, R3:{ex:'E',items:o.r3}, W1:{ex:'D',items:o.w1} },
  qs:[ ...[1,2,3].map(i=>({n:i,opts:PICS('b'+n,'q'+i,3)})), {n:4},{n:5},{n:6},
    ...o.l3.map((opts,i)=>({n:7+i,opts})), ...o.r1.map((t,i)=>({n:11+i,...t})), ...o.r2q.map((t,i)=>({n:14+i,...t})),
    ...o.r3q.map((t,i)=>({n:18+i,...t})), ...o.r4.map((t,i)=>({n:22+i,...t})), ...o.w1q.map((t,i)=>({n:25+i,...t})), ...o.w2q.map((t,i)=>({n:28+i,...t})) ] });
const BABS = {};
const COMP = ['氵','纟','忄','十'];   // contoh umum; tiap bab mengisi komponennya sendiri

// ===== Bab 1 =====
BABS[1] = LS_(1,{
  l3:[[T('饭店','fàndiàn'),T('超市','chāoshì'),T('学校','xuéxiào')],[T('北京','Běijīng'),T('上海','Shànghǎi'),T('西安','Xī’ān')],[T('学习','xuéxí'),T('下班','xiàbān'),T('买菜','mǎi cài')],[T('今天','jīntiān'),T('明天','míngtiān'),T('星期天','Xīngqītiān')]],
  r1:[T('我们是来旅游的。','Wǒmen shì lái lǚyóu de.'),T('我给你介绍几个新朋友。','Wǒ gěi nǐ jièshào jǐ gè xīn péngyou.'),T('天中，请你说一下这个字的意思。','Tiānzhōng, qǐng nǐ shuō yíxià zhège zì de yìsi.')],
  r2:[T('次','cì'),T('懂','dǒng'),T('给','gěi'),T('不好意思','bù hǎoyìsi'),T('完','wán')],
  r2q:[T('我是昨天（　　）妈妈打的电话。','Wǒ shì zuótiān māma dǎ de diànhuà.'),T('这已经是我第三（　　）来西安旅游了。','Zhè yǐjīng shì wǒ dì-sān lái Xī’ān lǚyóu le.'),T('女：这几个字的意思我都不（　　）。　男：我们去找老师问一下吧。','Zhè jǐ gè zì de yìsi wǒ dōu bù. Wǒmen qù zhǎo lǎoshī wèn yíxià ba.'),T('男：（　　），我家里有点儿事，今天不能去了。　女：好的，那你就明天再来吧。','wǒ jiā li yǒu diǎnr shì, jīntiān bù néng qù le. Hǎo de, nà nǐ jiù míngtiān zài lái ba.')],
  r3:[T('不是，我是来上学的。','Bú shì, wǒ shì lái shàngxué de.'),T('不客气，有事就给我打电话。','Bú kèqi, yǒu shì jiù gěi wǒ dǎ diànhuà.'),T('王老师，她说这儿的饺子非常好吃。','Wáng lǎoshī, tā shuō zhèr de jiǎozi fēicháng hǎochī.'),T('我爸爸，他是中国人。','Wǒ bàba, tā shì Zhōngguó rén.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('你是来旅游的吧？','Nǐ shì lái lǚyóu de ba?'),T('是谁给你介绍的这家饭店？','Shì shéi gěi nǐ jièshào de zhè jiā fàndiàn?'),T('谢谢你这几天都来帮忙。','Xièxie nǐ zhè jǐ tiān dōu lái bāngmáng.'),T('是谁让你学中文的？','Shì shéi ràng nǐ xué Zhōngwén de?')],
  r4:[Q('到了西安，朋友来接我们，还给我们介绍了一家饭店。我们开车去了那里，菜都很好吃。','Dàole Xī’ān, péngyou lái jiē wǒmen, hái gěi wǒmen jièshàole yì jiā fàndiàn. Wǒmen kāichē qùle nàlǐ, cài dōu hěn hǎochī.','★朋友介绍了什么？','Péngyou jièshàole shénme?',[T('车','chē'),T('饭店','fàndiàn'),T('西安','Xī’ān')]),
      Q('我在北京旅游的时候，一雪姐请我吃了烤鸭，还给我介绍了很多东西。现在，我们已经是好朋友了。','Wǒ zài Běijīng lǚyóu de shíhou, Yīxuě jiě qǐng wǒ chīle kǎoyā, hái gěi wǒ jièshàole hěn duō dōngxi. Xiànzài, wǒmen yǐjīng shì hǎo péngyou le.','★他在北京旅游时，一雪：','Tā zài Běijīng lǚyóu shí, Yīxuě:',[T('请他吃饭','qǐng tā chī fàn'),T('开车接他','kāichē jiē tā'),T('不在北京','bú zài Běijīng')]),
      Q('我家在北京，我爸爸现在在上海工作，他让我和妈妈这个星期六坐火车去上海看他。爸爸说，他会接我们。','Wǒ jiā zài Běijīng, wǒ bàba xiànzài zài Shànghǎi gōngzuò, tā ràng wǒ hé māma zhège Xīngqīliù zuò huǒchē qù Shànghǎi kàn tā. Bàba shuō, tā huì jiē wǒmen.','★爸爸现在在哪儿工作？','Bàba xiànzài zài nǎr gōngzuò?',[T('北京','Běijīng'),T('上海','Shànghǎi'),T('西安','Xī’ān')])],
  w1:[T('冫',''),T('纟',''),T('忄',''),T('十','')],
  w1q:[T('不董','bù dǒng'),T('合他','gěi tā'),T('两欠','liǎng cì')],
  w2q:[T('他（　　）时候不吃晚饭。','Tā yǒu shíhou bù chī wǎnfàn.'),T('我现在（　　）经到北京了。','Wǒ xiànzài yǐ jīng dào Běijīng le.'),T('这个不太贵，（　　）我们买这个吧。','Zhège bú tài guì, nà wǒmen mǎi zhège ba.')]
});

// ===== Bab 2 =====
BABS[2] = LS_(2,{
  l3:[[T('公交站','gōngjiāozhàn'),T('出租车里','chūzūchē li'),T('公交车上','gōngjiāochē shang')],[T('菜','cài'),T('米饭','mǐfàn'),T('饺子','jiǎozi')],[T('打车','dǎchē'),T('坐火车','zuò huǒchē'),T('坐公交车','zuò gōngjiāochē')],[T('爸爸','bàba'),T('妈妈','māma'),T('老师','lǎoshī')]],
  r1:[T('我和朋友去看电影了，是她买的票。','Wǒ hé péngyou qù kàn diànyǐng le, shì tā mǎi de piào.'),T('这是我们的教室，但学生们都去外边玩了。','Zhè shì wǒmen de jiàoshì, dàn xuéshengmen dōu qù wàibian wán le.'),T('这家饭店的菜都不贵，一个菜十多块钱，还很好吃。','Zhè jiā fàndiàn de cài dōu bú guì, yí gè cài shí duō kuài qián, hái hěn hǎochī.')],
  r2:[T('万','wàn'),T('远','yuǎn'),T('教室','jiàoshì'),T('车站','chēzhàn'),T('完','wán')],
  r2q:[T('下课了，但外边下雨了，我还是在（　　）里看书吧。','Xiàkè le, dàn wàibian xià yǔ le, wǒ háishi zài lǐ kàn shū ba.'),T('那个（　　）没有到北京大学的公交车。','Nàge méiyǒu dào Běijīng Dàxué de gōngjiāochē.'),T('女：我让一雪来接我们吧。　男：一雪家有点儿（　　），别让她来接我们了。','Wǒ ràng Yīxuě lái jiē wǒmen ba. Yīxuě jiā yǒudiǎnr bié ràng tā lái jiē wǒmen le.'),T('男：你们学校有多少学生？　女：有一（　　）多名中国学生，还有两千多名外国学生。','Nǐmen xuéxiào yǒu duōshao xuésheng? Yǒu yī duō míng Zhōngguó xuésheng, hái yǒu liǎngqiān duō míng wàiguó xuésheng.')],
  r3:[T('我去找几个人过来帮忙。','Wǒ qù zhǎo jǐ gè rén guòlái bāngmáng.'),T('他五岁多了。','Tā wǔ suì duō le.'),T('天气不好，我们还是在家看电视吧。','Tiānqì bù hǎo, wǒmen háishi zài jiā kàn diànshì ba.'),T('我没事，你别过来了。','Wǒ méishì, nǐ bié guòlái le.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('小王说你生病了，我下班后就去看你。','Xiǎo Wáng shuō nǐ shēngbìng le, wǒ xiàbān hòu jiù qù kàn nǐ.'),T('王老师，你儿子几岁了？','Wáng lǎoshī, nǐ érzi jǐ suì le?'),T('今天星期天，我们去看电影吧。','Jīntiān Xīngqītiān, wǒmen qù kàn diànyǐng ba.'),T('今天工作太多了。','Jīntiān gōngzuò tài duō le.')],
  r4:[Q('我今年要去外国上大学，我妈有个朋友在那儿工作，她让我有事就给她的朋友打电话。','Wǒ jīnnián yào qù wàiguó shàng dàxué, wǒ mā yǒu gè péngyou zài nàr gōngzuò, tā ràng wǒ yǒu shì jiù gěi tā de péngyou dǎ diànhuà.','★他要到外国做什么？','Tā yào dào wàiguó zuò shénme?',[T('找朋友','zhǎo péngyou'),T('上大学','shàng dàxué'),T('打电话','dǎ diànhuà')]),
      Q('我在网上认识了一个外国朋友。他九月要来北京学中文，他说到时候来西安找我玩。','Wǒ zài wǎngshang rènshile yí gè wàiguó péngyou. Tā Jiǔyuè yào lái Běijīng xué Zhōngwén, tā shuō dào shíhou lái Xī’ān zhǎo wǒ wán.','★外国朋友来北京做什么？','Wàiguó péngyou lái Běijīng zuò shénme?',[T('旅游','lǚyóu'),T('找朋友','zhǎo péngyou'),T('学中文','xué Zhōngwén')]),
      Q('下雪天不好打车，但坐公交车太冷。爸爸说：“你还是去学开车吧，开车上下班就不会冷了。”','Xiàxuětiān bù hǎo dǎchē, dàn zuò gōngjiāochē tài lěng. Bàba shuō: “Nǐ háishi qù xué kāichē ba, kāichē shàng-xiàbān jiù bú huì lěng le.”','★爸爸让他：','Bàba ràng tā:',[T('开车上班','kāichē shàngbān'),T('打车上学','dǎchē shàngxué'),T('坐公交车上班','zuò gōngjiāochē shàngbān')])],
  w1:[T('攵',''),T('辶',''),T('刂',''),T('十','')],
  w1q:[T('很元','hěn yuǎn'),T('孝室','jiào shì'),T('另去','bié qù')],
  w2q:[T('我是在（　　）上买的电影票。','Wǒ shì zài wǎng shang mǎi de diànyǐngpiào.'),T('王老师在那（　　）教室上课。','Wáng lǎoshī zài nà jiān jiàoshì shàngkè.'),T('我们下次再过（　　）看电影吧。','Wǒmen xià cì zài guò lái kàn diànyǐng ba.')]
});

// ===== Bab 3 =====
BABS[3] = LS_(3,{
  l3:[[T('书店','shūdiàn'),T('教室','jiàoshì'),T('家里','jiā li')],[T('上课了','shàngkè le'),T('听歌了','tīng gē le'),T('看电影了','kàn diànyǐng le')],[T('鸡蛋','jīdàn'),T('包子','bāozi'),T('面包','miànbāo')],[T('手里','shǒu li'),T('椅子上','yǐzi shang'),T('桌子上','zhuōzi shang')]],
  r1:[T('去洗洗手吧，洗完手来吃饭。','Qù xǐxi shǒu ba, xǐwán shǒu lái chī fàn.'),T('不到五点，她就做完工作了。','Bú dào wǔ diǎn, tā jiù zuòwán gōngzuò le.'),T('这家饭店的菜很不错，你看看想吃什么。','Zhè jiā fàndiàn de cài hěn búcuò, nǐ kànkan xiǎng chī shénme.')],
  r2:[T('每','měi'),T('自己','zìjǐ'),T('这么','zhème'),T('出去','chūqù'),T('完','wán')],
  r2q:[T('学校里（　　）间教室都有学生在上课。','Xuéxiào li jiān jiàoshì dōu yǒu xuésheng zài shàngkè.'),T('这几天工作忙，我都是早上七点多（　　），晚上八点多回来的。','Zhè jǐ tiān gōngzuò máng, wǒ dōu shì zǎoshang qī diǎn duō, wǎnshang bā diǎn duō huílái de.'),T('女：在我们学校，20多块钱就能看个电影。　男：学校电影院的电影票（　　）便宜啊！','Zài wǒmen xuéxiào, èrshí duō kuài qián jiù néng kàn gè diànyǐng. Xuéxiào diànyǐngyuàn de diànyǐngpiào piányi a!'),T('男：今天接你吗？　女：今天下班后我（　　）回去，你别来接我了。','Jīntiān jiē nǐ ma? Jīntiān xiàbān hòu wǒ huíqù, nǐ bié lái jiē wǒ le.')],
  r3:[T('她去医院看病了。','Tā qù yīyuàn kànbìng le.'),T('我这个星期工作太多了。','Wǒ zhège xīngqī gōngzuò tài duō le.'),T('给我吧，我去洗一洗。','Gěi wǒ ba, wǒ qù xǐ yi xǐ.'),T('是的，今天的菜非常好吃。','Shì de, jīntiān de cài fēicháng hǎochī.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('你们都吃好了吗？','Nǐmen dōu chīhǎole ma?'),T('家月为什么没有来上课？','Jiāyuè wèi shénme méiyǒu lái shàngkè?'),T('你看，我今天买了这么多苹果。','Nǐ kàn, wǒ jīntiān mǎile zhème duō píngguǒ.'),T('你为什么每天都这么晚回来啊？','Nǐ wèi shénme měi tiān dōu zhème wǎn huílái a?')],
  r4:[Q('我这几天看完了一本书。这本书很不错，我想给我的学生们介绍一下，让他们也看看。','Wǒ zhè jǐ tiān kànwánle yì běn shū. Zhè běn shū hěn búcuò, wǒ xiǎng gěi wǒ de xuéshēngmen jièshào yíxià, ràng tāmen yě kànkan.','★他想让谁看看那本书？','Tā xiǎng ràng shéi kànkan nà běn shū?',[T('朋友','péngyou'),T('学生','xuésheng'),T('老师','lǎoshī')]),
      Q('我买了这个星期六的电影票，想和女朋友一起去看电影，但她公司有事，我就和同学去看电影了。','Wǒ mǎile zhège Xīngqīliù de diànyǐngpiào, xiǎng hé nǚpéngyou yìqǐ qù kàn diànyǐng, dàn tā gōngsī yǒu shì, wǒ jiù hé tóngxué qù kàn diànyǐng le.','★他是和谁一起看的电影？','Tā shì hé shéi yìqǐ kàn de diànyǐng?',[T('自己','zìjǐ'),T('同学','tóngxué'),T('女朋友','nǚpéngyou')]),
      Q('我是和朋友一起来北京旅游的。昨天我们到北京大学看了看。北京大学很大，人也很多。网上说有三千多名外国学生在这里学习。','Wǒ shì hé péngyou yìqǐ lái Běijīng lǚyóu de. Zuótiān wǒmen dào Běijīng Dàxué kànle kàn. Běijīng Dàxué hěn dà, rén yě hěn duō. Wǎngshang shuō yǒu sānqiān duō míng wàiguó xuésheng zài zhèlǐ xuéxí.','★他到北京大学做什么？','Tā dào Běijīng Dàxué zuò shénme?',[T('旅游','lǚyóu'),T('学习','xuéxí'),T('看朋友','kàn péngyou')])],
  w1:[T('辶',''),T('宀',''),T('氵',''),T('十','')],
  w1q:[T('关你','sòng nǐ'),T('先手','xǐ shǒu'),T('写元','xiě wán')],
  w2q:[T('你今天（　　）什么来晚了？','Nǐ jīntiān wèi shénme láiwǎn le?'),T('外边（　　）么热，我们还是回去吧。','Wàibian zhè me rè, wǒmen háishi huíqù ba.'),T('这个电影很（　　）错，你也可以看看。','Zhège diànyǐng hěn bú cuò, nǐ yě kěyǐ kànkan.')]
});

// ===== Bab 4 =====
BABS[4] = LS_(4,{
  l3:[[T('超市','chāoshì'),T('家里','jiā li'),T('水果店','shuǐguǒdiàn')],[T('很贵','hěn guì'),T('很漂亮','hěn piàoliang'),T('颜色不好看','yánsè bù hǎokàn')],[T('白色','báisè'),T('黑色','hēisè'),T('绿色','lǜsè')],[T('米饭','mǐfàn'),T('饺子','jiǎozi'),T('包子','bāozi')]],
  r1:[T('孩子是和妈妈一起去的商场。','Háizi shì hé māma yìqǐ qù de shāngchǎng.'),T('我觉得这个杯子的颜色很好看。','Wǒ juéde zhège bēizi de yánsè hěn hǎokàn.'),T('我吃过烤鸭，但我不知道烤鸭是怎么做的。','Wǒ chīguo kǎoyā, dàn wǒ bù zhīdào kǎoyā shì zěnme zuò de.')],
  r2:[T('条','tiáo'),T('因为','yīnwèi'),T('过去','guòqù'),T('书包','shūbāo'),T('完','wán')],
  r2q:[T('我想给孩子买（　　）裤子。','Wǒ xiǎng gěi háizi mǎi kùzi.'),T('前边有一家商场，我们（　　）看看吧。','Qiánbian yǒu yì jiā shāngchǎng, wǒmen kànkan ba.'),T('女：这是你的（　　）吗？　男：不是，我的是黑色的。','Zhè shì nǐ de ma? Bú shì, wǒ de shì hēisè de.'),T('男：你们是坐公交车来的吗？　女：我们是打车过来的，（　　）公交站有点儿远。','Nǐmen shì zuò gōngjiāochē lái de ma? Wǒmen shì dǎchē guòlái de, gōngjiāozhàn yǒudiǎnr yuǎn.')],
  r3:[T('因为工作太累了，我想休息休息。','Yīnwèi gōngzuò tài lèi le, wǒ xiǎng xiūxi xiūxi.'),T('有几个包子，还有点儿饺子，你想吃什么？','Yǒu jǐ gè bāozi, hái yǒu diǎnr jiǎozi, nǐ xiǎng chī shénme?'),T('去过，学校很漂亮，人也很多。','Qùguo, xuéxiào hěn piàoliang, rén yě hěn duō.'),T('我不喜欢这个颜色。','Wǒ bù xǐhuan zhège yánsè.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('家里还有吃的吗？','Jiā li hái yǒu chī de ma?'),T('你去过北京大学吗？','Nǐ qùguo Běijīng Dàxué ma?'),T('你为什么想出去旅游？','Nǐ wèi shénme xiǎng chūqù lǚyóu?'),T('你看这件怎么样？','Nǐ kàn zhè jiàn zěnmeyàng?')],
  r4:[Q('因为饭店的菜很好吃，也很便宜，所以店里的人非常多。我和朋友要了饺子，还要了两个菜，不到80块钱。','Yīnwèi fàndiàn de cài hěn hǎochī, yě hěn piányi, suǒyǐ diàn li de rén fēicháng duō. Wǒ hé péngyou yàole jiǎozi, hái yàole liǎng gè cài, bú dào bāshí kuài qián.','★饭店里为什么人很多？','Fàndiàn li wèi shénme rén hěn duō?',[T('饭菜好吃','fàncài hǎochī'),T('饺子不要钱','jiǎozi bú yào qián'),T('能认识新朋友','néng rènshi xīn péngyou')]),
      Q('王老师生病了，我和家月去超市买了牛奶和一些好吃的，想去看看她。但我们没去过她家，不知道怎么坐车。','Wáng lǎoshī shēngbìng le, wǒ hé Jiāyuè qù chāoshì mǎile niúnǎi hé yìxiē hǎochī de, xiǎng qù kànkan tā. Dàn wǒmen méi qùguo tā jiā, bù zhīdào zěnme zuò chē.','★他们要去哪儿看王老师？','Tāmen yào qù nǎr kàn Wáng lǎoshī?',[T('超市','chāoshì'),T('医院','yīyuàn'),T('王老师家','Wáng lǎoshī jiā')]),
      Q('小王给我介绍了一家新开的商场。商场里卖的衣服颜色很多，也很漂亮。我想买一条红色的裤子，但朋友说白色的好看，所以我就买了白色的。','Xiǎo Wáng gěi wǒ jièshàole yì jiā xīn kāi de shāngchǎng. Shāngchǎng li mài de yīfu yánsè hěn duō, yě hěn piàoliang. Wǒ xiǎng mǎi yì tiáo hóngsè de kùzi, dàn péngyou shuō báisè de hǎokàn, suǒyǐ wǒ jiù mǎile báisè de.','★朋友觉得哪个颜色的裤子好看？','Péngyou juéde nǎ gè yánsè de kùzi hǎokàn?',[T('黑色','hēisè'),T('白色','báisè'),T('红色','hóngsè')])],
  w1:[T('纟',''),T('衤',''),T('辶',''),T('十','')],
  w1q:[T('井去','jìn qù'),T('库子','kù zi'),T('工色','hóng sè')],
  w2q:[T('她没买（　　）绿色的衣服。','Tā méi mǎi guo lǜsè de yīfu.'),T('这家商（　　）是新开的，我想去看看。','Zhè jiā shāng chǎng shì xīn kāi de, wǒ xiǎng qù kànkan.'),T('因为明天不上班，所（　　）今天可以晚点儿睡。','Yīnwèi míngtiān bú shàngbān, suǒ yǐ jīntiān kěyǐ wǎn diǎnr shuì.')]
});

// ===== Bab 5 =====
BABS[5] = LS_(5,{
  l3:[[T('看书','kàn shū'),T('睡觉','shuìjiào'),T('玩手机','wán shǒujī')],[T('奶茶店','nǎichádiàn'),T('火车站','huǒchēzhàn'),T('公交站','gōngjiāozhàn')],[T('茶','chá'),T('牛奶','niúnǎi'),T('水果','shuǐguǒ')],[T('天气不好','tiānqì bù hǎo'),T('家里有吃的','jiā li yǒu chī de'),T('孩子要来看她','háizi yào lái kàn tā')]],
  r1:[T('儿子给我拿来一个苹果。','Érzi gěi wǒ nálái yí gè píngguǒ.'),T('孩子跟妈妈一起走出了酒店。','Háizi gēn māma yìqǐ zǒuchūle jiǔdiàn.'),T('她拿出一本书，问我这是谁的书。','Tā náchū yì běn shū, wèn wǒ zhè shì shéi de shū.')],
  r2:[T('等','děng'),T('跟','gēn'),T('下去','xiàqù'),T('进来','jìnlái'),T('完','wán')],
  r2q:[T('同学们在教室里（　　）老师来上课。','Tóngxuémen zài jiàoshì li lǎoshī lái shàngkè.'),T('外边太冷了，你（　　）喝杯热茶吧。','Wàibian tài lěng le, nǐ hē bēi rè chá ba.'),T('女：下面怎么有那么多人？　男：我们（　　）看看吧。','Xiàmiàn zěnme yǒu nàme duō rén? Wǒmen kànkan ba.'),T('男：你快吃，吃完饭（　　）我去超市买点儿东西。　女：好，你等我一下。','Nǐ kuài chī, chīwán fàn wǒ qù chāoshì mǎi diǎnr dōngxi. Hǎo, nǐ děng wǒ yíxià.')],
  r3:[T('我跟他说过，他不来。','Wǒ gēn tā shuōguo, tā bù lái.'),T('不是我买的，是小王送来的。','Bú shì wǒ mǎi de, shì Xiǎo Wáng sònglái de.'),T('他打电话了，说还在公司。','Tā dǎ diànhuà le, shuō hái zài gōngsī.'),T('今天星期天，你能不能别叫我起床？','Jīntiān Xīngqītiān, nǐ néng bu néng bié jiào wǒ qǐchuáng?'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('你怎么买这么多水果？','Nǐ zěnme mǎi zhème duō shuǐguǒ?'),T('都十点了，快起来吧！','Dōu shí diǎn le, kuài qǐlái ba!'),T('让爷爷过来跟我们一起住吧。','Ràng yéye guòlái gēn wǒmen yìqǐ zhù ba.'),T('都八点了，爸爸还没回家。','Dōu bā diǎn le, bàba hái méi huí jiā.')],
  r4:[Q('我的小猫生病了，但我要去上班。爷爷跟我说，小猫可以送他那儿去，下班后，我再接小猫回来。','Wǒ de xiǎomāo shēngbìng le, dàn wǒ yào qù shàngbān. Yéye gēn wǒ shuō, xiǎomāo kěyǐ sòng tā nàr qù, xiàbān hòu, wǒ zài jiē xiǎomāo huílái.','★他为什么送小猫去爷爷那儿？','Tā wèi shénme sòng xiǎomāo qù yéye nàr?',[T('有好吃的','yǒu hǎochī de'),T('小猫生病了','xiǎomāo shēngbìng le'),T('爷爷想小猫了','yéye xiǎng xiǎomāo le')]),
      Q('今天中午李文打来电话，让我晚上去他家吃饭。晚上，天中也过来了。李文做菜，我洗水果，天中出去买奶茶。','Jīntiān zhōngwǔ Lǐ Wén dǎlái diànhuà, ràng wǒ wǎnshang qù tā jiā chī fàn. Wǎnshang, Tiānzhōng yě guòlái le. Lǐ Wén zuò cài, wǒ xǐ shuǐguǒ, Tiānzhōng chūqù mǎi nǎichá.','★李文做什么了？','Lǐ Wén zuò shénme le?',[T('做菜','zuò cài'),T('买奶茶','mǎi nǎichá'),T('洗水果','xǐ shuǐguǒ')]),
      Q('我第一次去男朋友家，他们一家人都下来接我，让我觉得很不好意思。他的家人都很好，还送了我礼物。','Wǒ dì-yī cì qù nánpéngyou jiā, tāmen yì jiā rén dōu xiàlái jiē wǒ, ràng wǒ juéde hěn bù hǎoyìsi. Tā de jiārén dōu hěn hǎo, hái sòngle wǒ lǐwù.','★她为什么觉得不好意思？','Tā wèi shénme juéde bù hǎoyìsi?',[T('来晚了','láiwǎn le'),T('没准备礼物','méi zhǔnbèi lǐwù'),T('很多人来接她','hěn duō rén lái jiē tā')])],
  w1:[T('⺮',''),T('冫',''),T('女',''),T('十','')],
  w1q:[T('寺一下','děng yí xià'),T('乃茶','nǎi chá'),T('隹备','zhǔn bèi')],
  w2q:[T('你（　　）来吧，我已经到了。','Nǐ xià lái ba, wǒ yǐjīng dào le.'),T('你今天（　　）我一起去爷爷家吗？','Nǐ jīntiān gēn wǒ yìqǐ qù yéye jiā ma?'),T('我一（　　）儿就下去，你等一下。','Wǒ yí huì ér jiù xiàqù, nǐ děng yíxià.')]
});

// ===== Bab 6 =====
BABS[6] = LS_(6,{
  l3:[[T('饭店','fàndiàn'),T('家里','jiā li'),T('酒店','jiǔdiàn')],[T('很忙','hěn máng'),T('很舒服','hěn shūfu'),T('不太累','bú tài lèi')],[T('男的过生日','nán de guò shēngrì'),T('男的很快乐','nán de hěn kuàilè'),T('男的喜欢吃','nán de xǐhuan chī')],[T('不舒服','bù shūfu'),T('小小的','xiǎoxiǎo de'),T('有点儿大','yǒudiǎnr dà')]],
  r1:[T('妈妈今天做了几个肉菜。','Māma jīntiān zuòle jǐ gè ròucài.'),T('他打开书包，拿出一本书。','Tā dǎkāi shūbāo, náchū yì běn shū.'),T('孩子们高高兴兴地去学校了。','Háizimen gāogāoxìngxìng de qù xuéxiào le.')],
  r2:[T('长','cháng'),T('忘','wàng'),T('过','guò'),T('画笔','huàbǐ'),T('完','wán')],
  r2q:[T('书啊、（　　）啊什么的都在书包里。','Shū a, a shénmede dōu zài shūbāo li.'),T('爷爷，今年生日您想怎么（　　）？','Yéye, jīnnián shēngrì nín xiǎng zěnme?'),T('女：很（　　）时间没吃鱼了。　男：那今天晚上我做条鱼。','Hěn shíjiān méi chī yú le. Nà jīntiān wǎnshang wǒ zuò tiáo yú.'),T('男：生日快乐！这是送你的蛋糕。　女：啊！我都（　　）了今天是我的生日。','Shēngrì kuàilè! Zhè shì sòng nǐ de dàngāo. À! Wǒ dōu le jīntiān shì wǒ de shēngrì.')],
  r3:[T('这么长时间？我们去北京旅游吧？','Zhème cháng shíjiān? Wǒmen qù Běijīng lǚyóu ba?'),T('我们能吃完吗？','Wǒmen néng chīwán ma?'),T('喜欢，我和弟弟都很喜欢。','Xǐhuan, wǒ hé dìdi dōu hěn xǐhuan.'),T('他累了，早早地去睡觉了。','Tā lèi le, zǎozǎo de qù shuìjiào le.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('爸爸为什么不来看电视？','Bàba wèi shénme bù lái kàn diànshì?'),T('你喜欢学画画吗？','Nǐ xǐhuan xué huà huà ma?'),T('你看，我给你买了一个大大的生日蛋糕。','Nǐ kàn, wǒ gěi nǐ mǎile yí gè dàdà de shēngrì dàngāo.'),T('公司让我休息一下，下个星期再上班。','Gōngsī ràng wǒ xiūxi yíxià, xià gè xīngqī zài shàngbān.')],
  r4:[Q('今年过生日，爷爷给我买了新的画笔，有36个颜色。有了新画笔后，我每次都高高兴兴地去上画画课。','Jīnnián guò shēngrì, yéye gěi wǒ mǎile xīn de huàbǐ, yǒu sānshíliù gè yánsè. Yǒule xīn huàbǐ hòu, wǒ měi cì dōu gāogāoxìngxìng de qù shàng huàhuàkè.','★爷爷为什么给他买画笔？','Yéye wèi shénme gěi tā mǎi huàbǐ?',[T('他过生日','tā guò shēngrì'),T('老师让买的','lǎoshī ràng mǎi de'),T('他的画笔颜色少','tā de huàbǐ yánsè shǎo')]),
      Q('我的小猫每天都要到我的床上来跟我玩。今天我不太舒服，没让它上来。它有点儿不高兴，自己到床下面睡觉去了。','Wǒ de xiǎomāo měi tiān dōu yào dào wǒ de chuáng shang lái gēn wǒ wán. Jīntiān wǒ bú tài shūfu, méi ràng tā shànglái. Tā yǒudiǎnr bù gāoxìng, zìjǐ dào chuáng xiàmiàn shuìjiào qù le.','★他今天为什么不跟小猫玩？','Tā jīntiān wèi shénme bù gēn xiǎomāo wán?',[T('他不高兴','tā bù gāoxìng'),T('他不舒服','tā bù shūfu'),T('他想睡觉','tā xiǎng shuìjiào')]),
      Q('小李生病了，今天没去上班，在家好好地睡了一觉。起床后，他去超市买了点儿水果、面包和奶茶什么的。','Xiǎo Lǐ shēngbìng le, jīntiān méi qù shàngbān, zài jiā hǎohǎo de shuìle yí jiào. Qǐchuáng hòu, tā qù chāoshì mǎile diǎnr shuǐguǒ, miànbāo hé nǎichá shénmede.','★小李为什么没去上班？','Xiǎo Lǐ wèi shénme méi qù shàngbān?',[T('生病了','shēngbìng le'),T('去超市了','qù chāoshì le'),T('要买东西','yào mǎi dōngxi')])],
  w1:[T('辶',''),T('忄',''),T('月',''),T('十','')],
  w1q:[T('夬乐','kuài lè'),T('寸生日','guò shēng rì'),T('舒艮','shū fu')],
  w2q:[T('他舒舒服服（　　）睡了一觉。','Tā shūshūfúfú de shuìle yí jiào.'),T('我妈妈做的鸡（　　）饭很好吃。','Wǒ māma zuò de jī ròu fàn hěn hǎochī.'),T('这条裤子有点儿（　　）。','Zhè tiáo kùzi yǒudiǎnr cháng.')]
});

// ===== Bab 7 =====
BABS[7] = LS_(7,{
  l3:[[T('打球','dǎ qiú'),T('回家','huí jiā'),T('做饭','zuò fàn')],[T('很好','hěn hǎo'),T('不错','búcuò'),T('不太好','bú tài hǎo')],[T('很好','hěn hǎo'),T('不好','bù hǎo'),T('不太好','bú tài hǎo')],[T('要出去旅游','yào chūqù lǚyóu'),T('要去接爸妈','yào qù jiē bà-mā'),T('这几天不高兴','zhè jǐ tiān bù gāoxìng')]],
  r1:[T('他字写得很漂亮。','Tā zì xiě de hěn piàoliang.'),T('孩子们玩得很高兴。','Háizimen wán de hěn gāoxìng.'),T('她一有时间就去旅游。','Tā yì yǒu shíjiān jiù qù lǚyóu.')],
  r2:[T('往','wǎng'),T('爱好','àihào'),T('运动','yùndòng'),T('跑步','pǎobù'),T('完','wán')],
  r2q:[T('你（　　）前走，那边有一个公交站。','Nǐ qián zǒu, nàbiān yǒu yí gè gōngjiāozhàn.'),T('爷爷、奶奶的（　　）是看书、画画和写字。','Yéye, nǎinai de shì kàn shū, huà huà hé xiě zì.'),T('女：你的爱好是什么？　男：我喜欢运动，游泳、（　　）什么的。','Nǐ de àihào shì shénme? Wǒ xǐhuan yùndòng, yóuyǒng, shénmede.'),T('男：我们叫小李一起去打篮球吧？　女：他不爱（　　），还是我们去打吧。','Wǒmen jiào Xiǎo Lǐ yìqǐ qù dǎ lánqiú ba? Tā bú ài, háishi wǒmen qù dǎ ba.')],
  r3:[T('鱼做得很好，这两个菜也可以。','Yú zuò de hěn hǎo, zhè liǎng gè cài yě kěyǐ.'),T('会，但踢得不太好。','Huì, dàn tī de bú tài hǎo.'),T('那我们出去运动运动吧。','Nà wǒmen chūqù yùndòng yùndòng ba.'),T('是，我一下班就过来。','Shì, wǒ yí xiàbān jiù guòlái.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('你会踢球吗？','Nǐ huì tī qiú ma?'),T('今天晚上的菜怎么样？','Jīntiān wǎnshang de cài zěnmeyàng?'),T('你每天都来这儿游泳吗？','Nǐ měi tiān dōu lái zhèr yóuyǒng ma?'),T('你们不要在家看电视、玩手机了。','Nǐmen búyào zài jiā kàn diànshì, wán shǒujī le.')],
  r4:[Q('朋友们都知道我是学中文的，他们问我中文说得怎么样，我会跟他们说不太好，但我的中文老师觉得我说得不错。','Péngyoumen dōu zhīdào wǒ shì xué Zhōngwén de, tāmen wèn wǒ Zhōngwén shuō de zěnmeyàng, wǒ huì gēn tāmen shuō bú tài hǎo, dàn wǒ de Zhōngwén lǎoshī juéde wǒ shuō de búcuò.','★老师觉得他的中文怎么样？','Lǎoshī juéde tā de Zhōngwén zěnmeyàng?',[T('不错','búcuò'),T('不好','bù hǎo'),T('不太好','bú tài hǎo')]),
      Q('我喜欢旅游，一有时间就往外跑。我去过泰国、加拿大，但我还没去过中国。今年我想去中国看一看。','Wǒ xǐhuan lǚyóu, yì yǒu shíjiān jiù wǎng wài pǎo. Wǒ qùguo Tàiguó, Jiānádà, dàn wǒ hái méi qùguo Zhōngguó. Jīnnián wǒ xiǎng qù Zhōngguó kàn yi kàn.','★他想去哪儿旅游？','Tā xiǎng qù nǎr lǚyóu?',[T('泰国','Tàiguó'),T('中国','Zhōngguó'),T('加拿大','Jiānádà')]),
      Q('今天是奶奶的80岁生日。爸爸、妈妈从早上起床就开始准备饭菜，有鱼、肉什么的，妈妈还做了长长的生日面。奶奶说这个生日过得很高兴。','Jīntiān shì nǎinai de bāshí suì shēngrì. Bàba, māma cóng zǎoshang qǐchuáng jiù kāishǐ zhǔnbèi fàncài, yǒu yú, ròu shénmede, māma hái zuòle chángcháng de shēngrìmiàn. Nǎinai shuō zhège shēngrì guò de hěn gāoxìng.','★生日面是谁做的？','Shēngrìmiàn shì shéi zuò de?',[T('爸爸','bàba'),T('爷爷','yéye'),T('妈妈','māma')])],
  w1:[T('彳',''),T('⺩',''),T('⻊',''),T('十','')],
  w1q:[T('主前','wǎng qián'),T('包步','pǎo bù'),T('篮求','lán qiú')],
  w2q:[T('你汉字写（　　）怎么样？','Nǐ Hànzì xiě de zěnmeyàng?'),T('我爸爸的（　　）好是游泳。','Wǒ bàba de ài hào shì yóuyǒng.'),T('我现在在足球场（　　）球呢。','Wǒ xiànzài zài zúqiúchǎng tī qiú ne.')]
});

// ===== Bab 8 =====
BABS[8] = LS_(8,{
  l3:[[T('不喜欢吃鱼','bù xǐhuan chī yú'),T('鱼做得不好','yú zuò de bù hǎo'),T('不太想吃饭','bú tài xiǎng chī fàn')],[T('奶奶','nǎinai'),T('爷爷','yéye'),T('爸爸','bàba')],[T('教室大','jiàoshì dà'),T('桌椅新','zhuōyǐ xīn'),T('他们人太多','tāmen rén tài duō')],[T('飞机快','fēijī kuài'),T('机票便宜','jīpiào piányi'),T('火车票卖完了','huǒchēpiào màiwán le')]],
  r1:[T('你看看手表，都几点了？','Nǐ kànkan shǒubiǎo, dōu jǐ diǎn le?'),T('我点了几个菜，还要了一条鱼。','Wǒ diǎnle jǐ gè cài, hái yàole yì tiáo yú.'),T('你往左边走，一会儿就能看见那家商场。','Nǐ wǎng zuǒbian zǒu, yíhuìr jiù néng kànjiàn nà jiā shāngchǎng.')],
  r2:[T('点','diǎn'),T('手表','shǒubiǎo'),T('右边','yòubian'),T('饭馆','fànguǎn'),T('完','wán')],
  r2q:[T('丈夫跟妻子看完电影就去（　　）吃饭了。','Zhàngfu gēn qīzi kànwán diànyǐng jiù qù chī fàn le.'),T('你看看，我（　　）这个人是不是你的中学同学？','Nǐ kànkan, wǒ zhège rén shì bu shì nǐ de zhōngxué tóngxué?'),T('女：我（　　）了一条鱼。　男：好，我看看再要点儿什么。','Wǒ le yì tiáo yú. Hǎo, wǒ kànkan zài yào diǎnr shénme.'),T('男：你们今天做什么了？　女：我们去新开的商场买了一块（　　）。','Nǐmen jīntiān zuò shénme le? Wǒmen qù xīn kāi de shāngchǎng mǎile yí kuài.')],
  r3:[T('我觉得比昨天冷。','Wǒ juéde bǐ zuótiān lěng.'),T('是啊，网上的东西比超市的便宜。','Shì a, wǎngshang de dōngxi bǐ chāoshì de piányi.'),T('没事，你来了我们再点菜。','Méishì, nǐ láile wǒmen zài diǎn cài.'),T('我准备给她唱个歌，歌的名字叫《爱你一万年》。','Wǒ zhǔnbèi gěi tā chàng gè gē, gē de míngzi jiào 《Ài Nǐ Yíwàn Nián》.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('这些都是在网上买的吗？','Zhèxiē dōu shì zài wǎngshang mǎi de ma?'),T('今天天气怎么样？','Jīntiān tiānqì zěnmeyàng?'),T('不好意思，我一会儿就到。','Bù hǎoyìsi, wǒ yíhuìr jiù dào.'),T('今天是我妻子的生日。','Jīntiān shì wǒ qīzi de shēngrì.')],
  r4:[Q('这几天天气都很冷，今天比昨天更冷。但是爸爸还是早早地叫我起床，让我跟他一起去跑步。','Zhè jǐ tiān tiānqì dōu hěn lěng, jīntiān bǐ zuótiān gèng lěng. Dànshì bàba háishi zǎozǎo de jiào wǒ qǐchuáng, ràng wǒ gēn tā yìqǐ qù pǎobù.','★爸爸早早叫他起床去做什么？','Bàba zǎozǎo jiào tā qǐchuáng qù zuò shénme?',[T('看病','kànbìng'),T('跑步','pǎobù'),T('吃早饭','chī zǎofàn')]),
      Q('今天我是坐出租车去的公司，一个人坐在车上玩玩手机、听听歌，很快就到了。但是不能每天都坐出租车，因为坐出租车比坐公交车贵。','Jīntiān wǒ shì zuò chūzūchē qù de gōngsī, yí gè rén zuò zài chē shang wánwan shǒujī, tīngting gē, hěn kuài jiù dào le. Dànshì bù néng měi tiān dōu zuò chūzūchē, yīnwèi zuò chūzūchē bǐ zuò gōngjiāochē guì.','★他觉得坐出租车怎么样？','Tā juéde zuò chūzūchē zěnmeyàng?',[T('很贵','hěn guì'),T('没意思','méi yìsi'),T('不太快','bú tài kuài')]),
      Q('我喜欢请朋友们来家里吃饭，但是我不会做菜，所以每次我都在网上点好菜，让他们送家里来。鱼啊肉啊什么的都可以点，比自己做的还好吃。','Wǒ xǐhuan qǐng péngyoumen lái jiā li chī fàn, dànshì wǒ bú huì zuò cài, suǒyǐ měi cì wǒ dōu zài wǎngshang diǎnhǎo cài, ràng tāmen sòng jiā li lái. Yú a ròu a shénmede dōu kěyǐ diǎn, bǐ zìjǐ zuò de hái hǎochī.','★朋友来家里吃饭，他会：','Péngyou lái jiā li chī fàn, tā huì:',[T('自己做','zìjǐ zuò'),T('去饭馆买','qù fànguǎn mǎi'),T('在网上点','zài wǎngshang diǎn')])],
  w1:[T('灬',''),T('艹',''),T('饣',''),T('十','')],
  w1q:[T('虽肰','suī rán'),T('化钱','huā qián'),T('反馆','fàn guǎn')],
  w2q:[T('小王坐在小红的左（　　）。','Xiǎo Wáng zuò zài Xiǎohóng de zuǒ bian.'),T('今天他们（　　）了很多菜。','Jīntiān tāmen diǎn le hěn duō cài.'),T('红色的衣服（　　）黑色的贵。','Hóngsè de yīfu bǐ hēisè de guì.')]
});

// ===== Bab 9 =====
BABS[9] = LS_(9,{
  l3:[[T('打车','dǎchē'),T('走路','zǒulù'),T('跑步','pǎobù')],[T('安妮的老师','Ānnī de lǎoshī'),T('安妮的同学','Ānnī de tóngxué'),T('安妮的男朋友','Ānnī de nánpéngyou')],[T('商店','shāngdiàn'),T('学校','xuéxiào'),T('火车站','huǒchēzhàn')],[T('没有肉菜','méiyǒu ròucài'),T('女的爱吃鱼','nǚ de ài chī yú'),T('鱼做得好吃','yú zuò de hǎochī')]],
  r1:[T('商场旁边是一家饭馆。','Shāngchǎng pángbiān shì yì jiā fànguǎn.'),T('那个男孩儿坐在咖啡店门口看书。','Nàge nánháir zuò zài kāfēidiàn ménkǒu kàn shū.'),T('学校离家很近，所以他们每天一起走路上学。','Xuéxiào lí jiā hěn jìn, suǒyǐ tāmen měi tiān yìqǐ zǒulù shàngxué.')],
  r2:[T('离','lí'),T('周','zhōu'),T('走路','zǒulù'),T('这样','zhèyàng'),T('完','wán')],
  r2q:[T('你看，我（　　）写，对吗？','Nǐ kàn, wǒ xiě, duì ma?'),T('车站（　　）酒店很近，从酒店出去往左边走五分钟就能到。','Chēzhàn jiǔdiàn hěn jìn, cóng jiǔdiàn chūqù wǎng zuǒbian zǒu wǔ fēn zhōng jiù néng dào.'),T('女：下（　　）我休息，我们出去旅游吧。　男：你休息几天？时间长我们可以去上海。','Xià wǒ xiūxi, wǒmen chūqù lǚyóu ba. Nǐ xiūxi jǐ tiān? Shíjiān cháng wǒmen kěyǐ qù Shànghǎi.'),T('男：你每天怎么上下班？　女：因为公司离家很近，所以我每天（　　）上下班。','Nǐ měi tiān zěnme shàng-xiàbān? Yīnwèi gōngsī lí jiā hěn jìn, suǒyǐ wǒ měi tiān shàng-xiàbān.')],
  r3:[T('来了两周了。','Láile liǎng zhōu le.'),T('没问题，这儿没人。','Méi wèntí, zhèr méi rén.'),T('不知道为什么，我觉得没有昨天好。','Bù zhīdào wèi shénme, wǒ juéde méiyǒu zuótiān hǎo.'),T('你都看了一天了，休息休息吧。','Nǐ dōu kànle yìtiān le, xiūxi xiūxi ba.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('这本书真有意思。','Zhè běn shū zhēn yǒu yìsi.'),T('你今天好点儿了吧？','Nǐ jīntiān hǎo diǎnr le ba?'),T('我可以坐在你旁边吗？','Wǒ kěyǐ zuò zài nǐ pángbiān ma?'),T('你什么时候来上海的？','Nǐ shénme shíhou lái Shànghǎi de?')],
  r4:[Q('我家离爷爷、奶奶家不远，我每个星期六都去。每次奶奶都会给我做好吃的，爷爷会跟我一起看书、写字。','Wǒ jiā lí yéye, nǎinai jiā bù yuǎn, wǒ měi gè Xīngqīliù dōu qù. Měi cì nǎinai dōu huì gěi wǒ zuò hǎochī de, yéye huì gēn wǒ yìqǐ kàn shū, xiě zì.','★爷爷：','Yéye:',[T('走路来看他','zǒulù lái kàn tā'),T('给他做吃的','gěi tā zuò chī de'),T('和他一起学习','hé tā yìqǐ xuéxí')]),
      Q('老师打来电话，说我儿子不舒服，让我过去接孩子。我公司离儿子的学校很近，走十分钟就到了。我走到学校，就看见儿子已经在门口等我了。','Lǎoshī dǎlái diànhuà, shuō wǒ érzi bù shūfu, ràng wǒ guòqù jiē háizi. Wǒ gōngsī lí érzi de xuéxiào hěn jìn, zǒu shí fēn zhōng jiù dào le. Wǒ zǒudào xuéxiào, jiù kànjiàn érzi yǐjīng zài ménkǒu děng wǒ le.','★他是怎么去儿子学校的？','Tā shì zěnme qù érzi xuéxiào de?',[T('走路','zǒulù'),T('跑步','pǎobù'),T('打车','dǎchē')]),
      Q('我女儿今年15岁，她爱好运动，一下课就去打篮球，所以个子高高的，很多男同学都没她高。','Wǒ nǚ’ér jīnnián shíwǔ suì, tā àihào yùndòng, yí xiàkè jiù qù dǎ lánqiú, suǒyǐ gèzi gāogāo de, hěn duō nán tóngxué dōu méi tā gāo.','★女儿喜欢做什么？','Nǚ’ér xǐhuan zuò shénme?',[T('上课','shàngkè'),T('睡觉','shuìjiào'),T('打篮球','dǎ lánqiú')])],
  w1:[T('⻊',''),T('木',''),T('方',''),T('十','')],
  w1q:[T('走各','zǒu lù'),T('这羊','zhè yàng'),T('产边','páng biān')],
  w2q:[T('我的（　　）子比爸爸还高。','Wǒ de gè zi bǐ bàba hái gāo.'),T('我的手表（　　）了。','Wǒ de shǒubiǎo huài le.'),T('丈夫这两（　　）太忙了，每天都很晚回家。','Zhàngfu zhè liǎng zhōu tài máng le, měi tiān dōu hěn wǎn huí jiā.')]
});

// ===== Bab 10 =====
BABS[10] = LS_(10,{
  l3:[[T('水','shuǐ'),T('奶茶','nǎichá'),T('咖啡','kāfēi')],[T('小雨的同学','Xiǎoyǔ de tóngxué'),T('小雨的哥哥','Xiǎoyǔ de gēge'),T('小雨的男朋友','Xiǎoyǔ de nánpéngyou')],[T('书包里','shūbāo li'),T('桌子上','zhuōzi shang'),T('椅子下面','yǐzi xiàmiàn')],[T('看书','kàn shū'),T('出去玩','chūqù wán'),T('在家休息','zài jiā xiūxi')]],
  r1:[T('就要开学了，今天我去买了一个新书包。','Jiù yào kāixué le, jīntiān wǒ qù mǎile yí gè xīn shūbāo.'),T('请帮我拿一下本子。','Qǐng bāng wǒ ná yíxià běnzi.'),T('这次考试我考得非常好。','Zhè cì kǎoshì wǒ kǎo de fēicháng hǎo.')],
  r2:[T('题','tí'),T('考试','kǎoshì'),T('本子','běnzi'),T('后面','hòumiàn'),T('完','wán')],
  r2q:[T('这个（　　）你做错了，再看一下。','Zhège nǐ zuòcuò le, zài kàn yíxià.'),T('这是你的（　　）吧？上边有你的名字。','Zhè shì nǐ de ba? Shàngbian yǒu nǐ de míngzi.'),T('女：这次（　　）你考得怎么样？　男：这次比上次好。','Zhè cì nǐ kǎo de zěnmeyàng? Zhè cì bǐ shàng cì hǎo.'),T('男：小红坐在哪儿？　女：她个子比我高，坐在我（　　）。','Xiǎohóng zuò zài nǎr? Tā gèzi bǐ wǒ gāo, zuò zài wǒ.')],
  r3:[T('我26号回去。','Wǒ èrshíliù hào huíqù.'),T('我也不知道，你去问问老师吧。','Wǒ yě bù zhīdào, nǐ qù wènwen lǎoshī ba.'),T('都不是，是我自己。','Dōu bú shì, shì wǒ zìjǐ.'),T('别去了，我有两个本子，给你一个。','Bié qù le, wǒ yǒu liǎng gè běnzi, gěi nǐ yí gè.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('谁帮你准备的画笔？是爸爸还是妈妈？','Shéi bāng nǐ zhǔnbèi de huàbǐ? Shì bàba háishi māma?'),T('你看，这个题做对了还是做错了？','Nǐ kàn, zhège tí zuòduìle háishi zuòcuò le?'),T('我忘了拿本子，现在去商店买一个。','Wǒ wàngle ná běnzi, xiànzài qù shāngdiàn mǎi yí gè.'),T('快要开学了，你什么时候回来？','Kuàiyào kāixué le, nǐ shénme shíhou huílái?')],
  r4:[Q('女儿已经上小学了，她学习不错，她的本子我看过，错题不多，字写得也很好。','Nǚ’ér yǐjīng shàng xiǎoxué le, tā xuéxí búcuò, tā de běnzi wǒ kànguo, cuò tí bù duō, zì xiě de yě hěn hǎo.','★女儿现在：','Nǚ’ér xiànzài:',[T('很少写字','hěn shǎo xiě zì'),T('是小学生','shì xiǎoxuéshēng'),T('没有本子','méiyǒu běnzi')]),
      Q('还有一个星期爷爷就要过生日了。爸爸想去饭馆给爷爷过生日，但是爷爷觉得饭馆的菜没有家里的好吃，所以今年还是在家里过。','Hái yǒu yí gè xīngqī yéye jiù yào guò shēngrì le. Bàba xiǎng qù fànguǎn gěi yéye guò shēngrì, dànshì yéye juéde fànguǎn de cài méiyǒu jiā li de hǎochī, suǒyǐ jīnnián háishi zài jiā li guò.','★爷爷要在家里过生日，因为：','Yéye yào zài jiā li guò shēngrì, yīnwèi:',[T('饭馆人太多','fànguǎn rén tài duō'),T('爸爸不去饭馆','bàba bú qù fànguǎn'),T('家里的菜好吃','jiā li de cài hǎochī')]),
      Q('就要开学了，儿子的笔、本子什么的都没有准备好。我在网上看了看，网上有很多，今天买完，明天就能送到家，真不错！','Jiù yào kāixué le, érzi de bǐ, běnzi shénmede dōu méiyǒu zhǔnbèi hǎo. Wǒ zài wǎngshang kànle kàn, wǎngshang yǒu hěn duō, jīntiān mǎiwán, míngtiān jiù néng sòngdào jiā, zhēn búcuò!','★他在网上给儿子买什么？','Tā zài wǎngshang gěi érzi mǎi shénme?',[T('笔','bǐ'),T('衣服','yīfu'),T('电影票','diànyǐngpiào')])],
  w1:[T('是',''),T('钅',''),T('⺮',''),T('十','')],
  w1q:[T('写昔','xiě cuò'),T('做页','zuò tí'),T('天了','xiào le')],
  w2q:[T('你的书包在门（　　）面呢。','Nǐ de shūbāo zài mén hòu miàn ne.'),T('我们明天就要开（　　）了。','Wǒmen míngtiān jiù yào kāi xué le.'),T('这个（　　）写得对还是错？','Zhège cí xiě de duì háishi cuò?')]
});

// ===== Bab 11 =====
BABS[11] = LS_(11,{
  l3:[[T('看电视','kàn diànshì'),T('洗水果','xǐ shuǐguǒ'),T('去吃饭','qù chī fàn')],[T('开车','kāichē'),T('看病','kànbìng'),T('休息','xiūxi')],[T('家里','jiā li'),T('公司','gōngsī'),T('医院','yīyuàn')],[T('白色','báisè'),T('黑色','hēisè'),T('红色','hóngsè')]],
  r1:[T('这是我们店里最贵的手表。','Zhè shì wǒmen diàn li zuì guì de shǒubiǎo.'),T('下雪时，路上的车都开得很慢。','Xià xuě shí, lùshang de chē dōu kāi de hěn màn.'),T('虽然吃了药，但她还是觉得疼。','Suīrán chīle yào, dàn tā háishi juéde téng.')],
  r2:[T('药店','yàodiàn'),T('疼','téng'),T('最','zuì'),T('进','jìn'),T('完','wán')],
  r2q:[T('我一（　　）门就看见爷爷在那儿坐着。','Wǒ yí mén jiù kànjiàn yéye zài nàr zuòzhe.'),T('我儿子是学校里个子（　　）高的男孩儿。','Wǒ érzi shì xuéxiào li gèzi gāo de nánháir.'),T('女：你怎么了？　男：这几天我晚上没睡好，现在头很（　　）。','Nǐ zěnme le? Zhè jǐ tiān wǒ wǎnshang méi shuìhǎo, xiànzài tóu hěn.'),T('男：请问，这儿有（　　）吗？　女：有一个，从这儿往右走，十分钟就到了。','Qǐngwèn, zhèr yǒu ma? Yǒu yí gè, cóng zhèr wǎng yòu zǒu, shí fēn zhōng jiù dào le.')],
  r3:[T('你打电话时，我正在上课呢。','Nǐ dǎ diànhuà shí, wǒ zhèngzài shàngkè ne.'),T('没事，我慢点儿开。','Méishì, wǒ màn diǎnr kāi.'),T('好的，我会跟他说的。','Hǎo de, wǒ huì gēn tā shuō de.'),T('现在没有昨天那么疼了。','Xiànzài méiyǒu zuótiān nàme téng le.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('你怎么没接电话？','Nǐ zěnme méi jiē diànhuà?'),T('外边下着雪，你别开车了。','Wàibian xiàzhe xuě, nǐ bié kāichē le.'),T('你现在动一动手，看看还疼不疼。','Nǐ xiànzài dòng yi dòng shǒu, kànkan hái téng bu téng.'),T('爷爷身体不好，你记得让他吃药。','Yéye shēntǐ bù hǎo, nǐ jìde ràng tā chī yào.')],
  r4:[Q('女儿生病了，医生开了很多药。白色的药一天三次，绿色的药一天两次，红色的药一天一次。','Nǚ’ér shēngbìng le, yīshēng kāile hěn duō yào. Báisè de yào yì tiān sān cì, lǜsè de yào yì tiān liǎng cì, hóngsè de yào yì tiān yí cì.','★白色的药怎么吃？','Báisè de yào zěnme chī?',[T('一天一次','yì tiān yí cì'),T('一天两次','yì tiān liǎng cì'),T('一天三次','yì tiān sān cì')]),
      Q('上小学时，爷爷经常走路送我上学。上中学后，爷爷就没送过我了，学校离家远，我都是自己坐车去。','Shàng xiǎoxué shí, yéye jīngcháng zǒulù sòng wǒ shàngxué. Shàng zhōngxué hòu, yéye jiù méi sòngguo wǒ le, xuéxiào lí jiā yuǎn, wǒ dōu shì zìjǐ zuò chē qù.','★上小学时，爷爷是怎么送他的？','Shàng xiǎoxué shí, yéye shì zěnme sòng tā de?',[T('开车','kāichē'),T('坐车','zuò chē'),T('走路','zǒulù')]),
      Q('我经常早早地到公司。但是今天早上我头疼，路上我开得很慢，是最晚到公司的。','Wǒ jīngcháng zǎozǎo de dào gōngsī. Dànshì jīntiān zǎoshang wǒ tóu téng, lùshang wǒ kāi de hěn màn, shì zuì wǎn dào gōngsī de.','★他今天：','Tā jīntiān:',[T('头疼','tóu téng'),T('起床晚了','qǐchuáng wǎn le'),T('没休息好','méi xiūxi hǎo')])],
  w1:[T('纟',''),T('艹',''),T('疒',''),T('十','')],
  w1q:[T('头冬','tóu téng'),T('至常','jīng cháng'),T('约店','yào diàn')],
  w2q:[T('李爷爷，您请（　　）。','Lǐ yéye, nín qǐng jìn.'),T('我到家（　　），妈妈已经做好了饭菜。','Wǒ dào jiā shí, māma yǐjīng zuòhǎole fàncài.'),T('我每天都去跑步，但是跑得很（　　）。','Wǒ měi tiān dōu qù pǎobù, dànshì pǎo de hěn màn.')]
});

// ===== Bab 12 =====
BABS[12] = LS_(12,{
  l3:[[T('看书','kàn shū'),T('看电视','kàn diànshì'),T('看电影','kàn diànyǐng')],[T('超市','chāoshì'),T('饭店','fàndiàn'),T('商店','shāngdiàn')],[T('跑步','pǎobù'),T('踢球','tī qiú'),T('打球','dǎ qiú')],[T('坐地铁','zuò dìtiě'),T('喝奶茶','hē nǎichá'),T('送东西','sòng dōngxi')]],
  r1:[T('你看，小狗跑得比他还快。','Nǐ kàn, xiǎogǒu pǎo de bǐ tā hái kuài.'),T('他正开着车呢，你一会儿再打来吧。','Tā zhèng kāizhe chē ne, nǐ yíhuìr zài dǎlái ba.'),T('上午还是个大晴天，现在天就阴了。','Shàngwǔ hái shì gè dàqíngtiān, xiànzài tiān jiù yīn le.')],
  r2:[T('晴','qíng'),T('地铁','dìtiě'),T('楼','lóu'),T('从小','cóngxiǎo'),T('完','wán')],
  r2q:[T('我家就在电影院后面那个（　　）里。','Wǒ jiā jiù zài diànyǐngyuàn hòumiàn nàge lǐ.'),T('他（　　）就爱吃肉，不爱吃菜。','Tā jiù ài chī ròu, bú ài chī cài.'),T('女：你每天怎么上下班？　男：我每天都坐（　　）上下班。','Nǐ měi tiān zěnme shàng-xiàbān? Wǒ měi tiān dōu zuò shàng-xiàbān.'),T('男：下午我们做什么？　女：外面天气好，是个（　　）天，我们去踢球吧。','Xiàwǔ wǒmen zuò shénme? Wàimiàn tiānqì hǎo, shì gè tiān, wǒmen qù tī qiú ba.')],
  r3:[T('我觉得比昨天好多了。','Wǒ juéde bǐ zuótiān hǎo duō le.'),T('不太远，坐三站地铁就到了。','Bú tài yuǎn, zuò sān zhàn dìtiě jiù dào le.'),T('我喜欢游泳，每个星期天都跟爸爸去游泳。','Wǒ xǐhuan yóuyǒng, měi gè Xīngqītiān dōu gēn bàba qù yóuyǒng.'),T('我觉得红色的比黑色的好看多了。','Wǒ juéde hóngsè de bǐ hēisè de hǎokàn duō le.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('你家离学校远不远？','Nǐ jiā lí xuéxiào yuǎn bu yuǎn?'),T('你小时候有什么爱好？','Nǐ xiǎoshíhou yǒu shénme àihào?'),T('你今天身体好一些了吗？','Nǐ jīntiān shēntǐ hǎo yìxiē le ma?'),T('这两个杯子哪个好看？','Zhè liǎng gè bēizi nǎge hǎokàn?')],
  r4:[Q('我觉得一个人旅游比跟朋友一起旅游好得多。一个人旅游，玩累了，我就在酒店休息，读读书，看看电视，休息好再出去。','Wǒ juéde yí gè rén lǚyóu bǐ gēn péngyou yìqǐ lǚyóu hǎo de duō. Yí gè rén lǚyóu, wánlèi le, wǒ jiù zài jiǔdiàn xiūxi, dúdu shū, kànkan diànshì, xiūxi hǎo zài chūqù.','★他为什么喜欢一个人旅游？','Tā wèi shénme xǐhuan yí gè rén lǚyóu?',[T('不会累','bú huì lèi'),T('有更多时间','yǒu gèng duō shíjiān'),T('能做想做的事','néng zuò xiǎng zuò de shì')]),
      Q('我经常走路去上学。但是今天是阴天，电视上说会下雨，所以我就坐地铁去学校了。坐地铁比走路快多了，我今天是第一个到教室的。','Wǒ jīngcháng zǒulù qù shàngxué. Dànshì jīntiān shì yīn tiān, diànshì shang shuō huì xià yǔ, suǒyǐ wǒ jiù zuò dìtiě qù xuéxiào le. Zuò dìtiě bǐ zǒulù kuàiduō le, wǒ jīntiān shì dì-yī gè dào jiàoshì de.','★他今天为什么很早就到学校了？','Tā jīntiān wèi shénme hěn zǎo jiù dào xuéxiào le?',[T('地铁很快','dìtiě hěn kuài'),T('今天没下雨','jīntiān méi xià yǔ'),T('他走路很快','tā zǒulù hěn kuài')]),
      Q('我从小个子就高。上小学时，我就坐在教室最后面。到了中学，我还是比同学们高得多，所以老师就让我学习打篮球。','Wǒ cóngxiǎo gèzi jiù gāo. Shàng xiǎoxué shí, wǒ jiù zuò zài jiàoshì zuì hòumiàn. Dàole zhōngxué, wǒ háishi bǐ tóngxuémen gāo de duō, suǒyǐ lǎoshī jiù ràng wǒ xuéxí dǎ lánqiú.','★老师为什么让他学习打篮球？','Lǎoshī wèi shénme ràng tā xuéxí dǎ lánqiú?',[T('他爱打球','tā ài dǎ qiú'),T('他学习好','tā xuéxí hǎo'),T('他个子很高','tā gèzi hěn gāo')])],
  w1:[T('阝',''),T('日',''),T('木',''),T('十','')],
  w1q:[T('月天','yīn tiān'),T('大娄','dà lóu'),T('小寸候','xiǎo shí hou')],
  w2q:[T('我（　　）小就经常来这里玩。','Wǒ cóng xiǎo jiù jīngcháng lái zhèlǐ wán.'),T('坐（　　）铁比坐公交车快多了。','Zuò dì tiě bǐ zuò gōngjiāochē kuàiduō le.'),T('小李个子（　　）高啊！','Xiǎo Lǐ gèzi hǎo gāo a!')]
});

// ===== Bab 13 =====
BABS[13] = LS_(13,{
  l3:[[T('水果','shuǐguǒ'),T('奶茶','nǎichá'),T('晚饭','wǎnfàn')],[T('学生','xuésheng'),T('朋友','péngyou'),T('男朋友','nánpéngyou')],[T('打车','dǎchē'),T('坐地铁','zuò dìtiě'),T('坐公交车','zuò gōngjiāochē')],[T('旅游','lǚyóu'),T('回国','huí guó'),T('上网','shàngwǎng')]],
  r1:[T('学生们都在教室里面坐着。','Xuéshēngmen dōu zài jiàoshì lǐmiàn zuòzhe.'),T('左边是男洗手间，右边是女洗手间。','Zuǒbian shì nán xǐshǒujiān, yòubian shì nǚ xǐshǒujiān.'),T('桌子上的花好漂亮，是谁送的？','Zhuōzi shang de huā hǎo piàoliang, shì shéi sòng de?')],
  r2:[T('教','jiāo'),T('那样','nàyàng'),T('上面','shàngmiàn'),T('新年','xīnnián'),T('完','wán')],
  r2q:[T('我送你一个本子，（　　）你就可以写字了。','Wǒ sòng nǐ yí gè běnzi, nǐ jiù kěyǐ xiě zì le.'),T('桌子（　　）的咖啡和奶茶都是我点的。','Zhuōzi de kāfēi hé nǎichá dōu shì wǒ diǎn de.'),T('女：你们喜欢上谁的课？　男：我们都喜欢上王老师的课，因为她（　　）得很好。','Nǐmen xǐhuan shàng shéi de kè? Wǒmen dōu xǐhuan shàng Wáng lǎoshī de kè, yīnwèi tā de hěn hǎo.'),T('男：你下午要去商场吗？　女：对，（　　）快要到了，我想给奶奶准备一个礼物。','Nǐ xiàwǔ yào qù shāngchǎng ma? Duì, kuàiyào dào le, wǒ xiǎng gěi nǎinai zhǔnbèi yí gè lǐwù.')],
  r3:[T('但是我没有女朋友，找谁一起去看电影呢？','Dànshì wǒ méiyǒu nǚpéngyou, zhǎo shéi yìqǐ qù kàn diànyǐng ne?'),T('可能会下雨。','Kěnéng huì xià yǔ.'),T('没有，我还比他高一点儿呢。','Méiyǒu, wǒ hái bǐ tā gāo yìdiǎnr ne.'),T('我就是想告诉你，我要去上海旅游了。','Wǒ jiù shì xiǎng gàosu nǐ, wǒ yào qù Shànghǎi lǚyóu le.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('你找我有什么事情吗？','Nǐ zhǎo wǒ yǒu shénme shìqing ma?'),T('明天天气怎么样？','Míngtiān tiānqì zěnmeyàng?'),T('你儿子现在比你高了吧？','Nǐ érzi xiànzài bǐ nǐ gāole ba?'),T('家月送了我两张电影票。','Jiāyuè sòngle wǒ liǎng zhāng diànyǐngpiào.')],
  r4:[Q('我教会奶奶上网买东西了，她很高兴。她说：“在家就能买东西，还比去商场买便宜一些，真不错！”','Wǒ jiāohuì nǎinai shàngwǎng mǎi dōngxi le, tā hěn gāoxìng. Tā shuō: “Zài jiā jiù néng mǎi dōngxi, hái bǐ qù shāngchǎng mǎi piányi yìxiē, zhēn búcuò!”','★奶奶为什么很高兴？','Nǎinai wèi shénme hěn gāoxìng?',[T('买的东西好','mǎi de dōngxi hǎo'),T('能去商场了','néng qù shāngchǎng le'),T('会上网买东西了','huì shàngwǎng mǎi dōngxi le')]),
      Q('过完新年，我们就要开学了。陈天中告诉我，李老师要回国了，我们班会有一个新老师。他说新老师比李老师小两岁，个子高高的，还很爱笑。','Guòwán xīnnián, wǒmen jiù yào kāixué le. Chén Tiānzhōng gàosu wǒ, Lǐ lǎoshī yào huí guó le, wǒmen bān huì yǒu yí gè xīn lǎoshī. Tā shuō xīn lǎoshī bǐ Lǐ lǎoshī xiǎo liǎng suì, gèzi gāogāo de, hái hěn ài xiào.','★新老师：','Xīn lǎoshī:',[T('回国了','huí guó le'),T('个子高','gèzi gāo'),T('比我们大两岁','bǐ wǒmen dà liǎng suì')]),
      Q('今天下班回到家，我一开门，丈夫就送给我一个礼物。没想到，他记得我的生日，早早地回来做了生日面，还给我准备了生日礼物。','Jīntiān xiàbān huídào jiā, wǒ yì kāi mén, zhàngfu jiù sòng gěi wǒ yí gè lǐwù. Méi xiǎngdào, tā jìde wǒ de shēngrì, zǎozǎo de huílái zuòle shēngrìmiàn, hái gěi wǒ zhǔnbèile shēngrì lǐwù.','★丈夫：','Zhàngfu:',[T('没有去上班','méiyǒu qù shàngbān'),T('没有准备礼物','méiyǒu zhǔnbèi lǐwù'),T('记得妻子生日','jìde qīzi shēngrì')])],
  w1:[T('讠',''),T('阝',''),T('⺮',''),T('十','')],
  w1q:[T('写一毛','xiě yì bǐ'),T('月样','nà yàng'),T('告斥','gào su')],
  w2q:[T('（　　）望能再见到你。','Xī wàng néng zài jiàndào nǐ.'),T('朋友送给我一个新（　　）礼物。','Péngyou sòng gěi wǒ yí gè xīn nián lǐwù.'),T('我还不舒服，（　　）能下周再去上班。','Wǒ hái bù shūfu, kě néng xiàzhōu zài qù shàngbān.')]
});

// ===== Bab 14 =====
BABS[14] = LS_(14,{
  l3:[[T('跑步','pǎobù'),T('跳舞','tiàowǔ'),T('打球','dǎ qiú')],[T('比北京冷','bǐ Běijīng lěng'),T('没北京冷','méi Běijīng lěng'),T('房子里不冷','fángzi li bù lěng')],[T('眼睛红了','yǎnjing hóng le'),T('晚上没睡好','wǎnshang méi shuìhǎo'),T('头有点儿疼','tóu yǒudiǎnr téng')],[T('上海','Shànghǎi'),T('西安','Xī’ān'),T('国外','guówài')]],
  r1:[T('买吧，这条裤子多好看啊。','Mǎi ba, zhè tiáo kùzi duō hǎokàn a.'),T('男朋友来接我了，手里还拿着花。','Nánpéngyou lái jiē wǒ le, shǒu li hái názhe huā.'),T('你好好看看，小猫这边的眼睛比那边的眼睛大一点儿。','Nǐ hǎohǎo kànkan, xiǎomāo zhèbiān de yǎnjing bǐ nàbiān de yǎnjing dà yìdiǎnr.')],
  r2:[T('包','bāo'),T('小孩儿','xiǎoháir'),T('前面','qiánmiàn'),T('没意思','méi yìsi'),T('完','wán')],
  r2q:[T('他家（　　）今年七岁，已经上小学了。','Tā jiā jīnnián qī suì, yǐjīng shàng xiǎoxué le.'),T('你个子没有他高，就站在他（　　）吧。','Nǐ gèzi méiyǒu tā gāo, jiù zhàn zài tā ba.'),T('女：你（　　）里有吃的？快拿出来吧。　男：好，这些都是给你准备的。','Nǐ lǐ yǒu chī de? Kuài ná chūlái ba. Hǎo, zhèxiē dōu shì gěi nǐ zhǔnbèi de.'),T('男：这个电影你看过了吧？觉得怎么样？　女：你别看了，这个电影（　　）。','Zhège diànyǐng nǐ kànguole ba? Juéde zěnmeyàng? Nǐ bié kàn le, zhège diànyǐng.')],
  r3:[T('是啊，一看就知道她是从小学的。','Shì a, yí kàn jiù zhīdào tā shì cóngxiǎo xué de.'),T('太好了，我们多准备点儿他们爱吃的东西。','Tài hǎo le, wǒmen duō zhǔnbèi diǎnr tāmen ài chī de dōngxi.'),T('电视前面那个是你的吗？','Diànshì qiánmiàn nàge shì nǐ de ma?'),T('从这儿走过去，十分钟就到了。','Cóng zhèr zǒu guòqù, shí fēn zhōng jiù dào le.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('那个女孩儿跳舞跳得真好！','Nàge nǚháir tiàowǔ tiào de zhēn hǎo!'),T('我的手表呢？你看见了吗？','Wǒ de shǒubiǎo ne? Nǐ kànjiànle ma?'),T('今年过年，女儿和儿子都会回来。','Jīnnián guònián, nǚ’ér hé érzi dōu huì huílái.'),T('你的新房子真不错，离公司很近。','Nǐ de xīn fángzi zhēn búcuò, lí gōngsī hěn jìn.')],
  r4:[Q('弟弟经常很晚睡觉，还喜欢玩手机。他经常说眼睛很累，很不舒服。','Dìdi jīngcháng hěn wǎn shuìjiào, hái xǐhuan wán shǒujī. Tā jīngcháng shuō yǎnjing hěn lèi, hěn bù shūfu.','★弟弟：','Dìdi:',[T('睡得很早','shuì de hěn zǎo'),T('眼睛不舒服','yǎnjing bù shūfu'),T('不爱玩手机','bú ài wán shǒujī')]),
      Q('中国人过年的时候，孩子们都会回到爸妈家里。爸妈会做很多好吃的，在家等孩子们回来。孩子们会送给爸妈礼物。大家在一起高高兴兴地过个年。','Zhōngguó rén guònián de shíhou, háizimen dōu huì huídào bà-mā jiā li. Bà-mā huì zuò hěn duō hǎochī de, zài jiā děng háizimen huílái. Háizimen huì sòng gěi bà-mā lǐwù. Dàjiā zài yìqǐ gāogāoxìngxìng de guò gè nián.','★过年时，爸妈会做什么？','Guònián shí, bà-mā huì zuò shénme?',[T('准备礼物','zhǔnbèi lǐwù'),T('准备好吃的','zhǔnbèi hǎochī de'),T('跟孩子一起回家','gēn háizi yìqǐ huí jiā')]),
      Q('家月有一个好看的新包，上面还写着她的名字。她告诉我，这个包是在网上买的，那家店还卖本子和咖啡杯什么的，上面可以写些自己喜欢的字。','Jiāyuè yǒu yí gè hǎokàn de xīn bāo, shàngmiàn hái xiězhe tā de míngzi. Tā gàosu wǒ, zhège bāo shì zài wǎngshang mǎi de, nà jiā diàn hái mài běnzi hé kāfēibēi shénmede, shàngmiàn kěyǐ xiě xiē zìjǐ xǐhuan de zì.','★家月的包上面有什么？','Jiāyuè de bāo shàngmiàn yǒu shénme?',[T('漂亮的花','piàoliang de huā'),T('好看的画','hǎokàn de huà'),T('她的名字','tā de míngzi')])],
  w1:[T('目',''),T('亻',''),T('⻊',''),T('十','')],
  w1q:[T('一立','yí wèi'),T('眼青','yǎn jing'),T('兆舞','tiào wǔ')],
  w2q:[T('我（　　）王，叫王一飞。','Wǒ xìng Wáng, jiào Wáng Yīfēi.'),T('我们班男孩儿比（　　）孩儿少。','Wǒmen bān nánháir bǐ nǚ háir shǎo.'),T('这本书（　　）意思，我不想看了。','Zhè běn shū méi yìsi, wǒ bù xiǎng kàn le.')]
});

// ===== Bab 15 =====
BABS[15] = LS_(15,{
  l3:[[T('开车','kāichē'),T('等她','děng tā'),T('买门票','mǎi ménpiào')],[T('手表','shǒubiǎo'),T('手机','shǒujī'),T('电脑','diànnǎo')],[T('爸妈','bà-mā'),T('朋友','péngyou'),T('高中同学','gāozhōng tóngxué')],[T('女儿病了','nǚ’ér bìng le'),T('儿子要考大学','érzi yào kǎo dàxué'),T('他去过很多次了','tā qùguo hěn duō cì le')]],
  r1:[T('我这个月已经出国两次了。','Wǒ zhège yuè yǐjīng chūguó liǎng cì le.'),T('不到七点，他就出门上班了。','Bú dào qī diǎn, tā jiù chūmén shàngbān le.'),T('这些鸟每天都来，因为奶奶会给它们准备吃的。','Zhèxiē niǎo měi tiān dōu lái, yīnwèi nǎinai huì gěi tāmen zhǔnbèi chī de.')],
  r2:[T('路','lù'),T('出国','chūguó'),T('机票','jīpiào'),T('高中','gāozhōng'),T('完','wán')],
  r2q:[T('这条（　　）很长，我每天都来这里跑步。','Zhè tiáo hěn cháng, wǒ měi tiān dōu lái zhèlǐ pǎobù.'),T('姐姐比我大三岁，我上（　　）时，她都上大学了。','Jiějie bǐ wǒ dà sān suì, wǒ shàng shí, tā dōu shàng dàxué le.'),T('女：请问，有没有明天到上海的（　　）？　男：我看一下。','Qǐngwèn, yǒu méiyǒu míngtiān dào Shànghǎi de? Wǒ kàn yíxià.'),T('男：你是第一次（　　）吗？　女：不是，出过一次了。','Nǐ shì dì-yī cì ma? Bú shì, chūguo yí cì le.')],
  r3:[T('没有，她就比我大四岁。','Méiyǒu, tā jiù bǐ wǒ dà sì suì.'),T('是的，她说要去中国上大学。','Shì de, tā shuō yào qù Zhōngguó shàng dàxué.'),T('这条路我开过很多次，没事。','Zhè tiáo lù wǒ kāiguo hěn duō cì, méishì.'),T('我们一起去买吧。','Wǒmen yìqǐ qù mǎi ba.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.')],
  r3q:[T('你在这儿等着，我去买门票。','Nǐ zài zhèr děngzhe, wǒ qù mǎi ménpiào.'),T('你们的中文老师有30岁吗？','Nǐmen de Zhōngwén lǎoshī yǒu sānshí suì ma?'),T('安妮就要出国了，她告诉你了吗？','Ānnī jiù yào chūguó le, tā gàosu nǐ le ma?'),T('可能要下雨了，你别开车了。','Kěnéng yào xià yǔ le, nǐ bié kāichē le.')],
  r4:[Q('大家都说坐飞机比坐火车贵，但是有时候机票比火车票还便宜。你早一点儿买，就可能买到便宜的机票。','Dàjiā dōu shuō zuò fēijī bǐ zuò huǒchē guì, dànshì yǒu shíhou jīpiào bǐ huǒchēpiào hái piányi. Nǐ zǎo yìdiǎnr mǎi, jiù kěnéng mǎidào piányi de jīpiào.','★机票：','Jīpiào:',[T('都很贵','dōu hěn guì'),T('都很便宜','dōu hěn piányi'),T('有时很便宜','yǒushí hěn piányi')]),
      Q('我去过一次北京的新机场。新机场很大，也很漂亮。网上说每天有十多万人在那里坐飞机。','Wǒ qùguo yí cì Běijīng de xīn jīchǎng. Xīn jīchǎng hěn dà, yě hěn piàoliang. Wǎngshang shuō měi tiān yǒu shí duō wàn rén zài nàlǐ zuò fēijī.','★北京的新机场怎么样？','Běijīng de xīn jīchǎng zěnmeyàng?',[T('人不多','rén bù duō'),T('很漂亮','hěn piàoliang'),T('不太大','bú tài dà')]),
      Q('我每个星期上七次中文课，每天上午都有课，有时候下午也上课。我们的老师是从中国来的。她教得很好，所以我很喜欢上她的中文课。','Wǒ měi gè xīngqī shàng qī cì Zhōngwén kè, měi tiān shàngwǔ dōu yǒu kè, yǒu shíhou xiàwǔ yě shàngkè. Wǒmen de lǎoshī shì cóng Zhōngguó lái de. Tā jiāo de hěn hǎo, suǒyǐ wǒ hěn xǐhuan shàng tā de Zhōngwén kè.','★他为什么喜欢那位中文老师的课？','Tā wèi shénme xǐhuan nà wèi Zhōngwén lǎoshī de kè?',[T('她的课多','tā de kè duō'),T('她是中国人','tā shì Zhōngguórén'),T('她教得很好','tā jiāo de hěn hǎo')])],
  w1:[T('木',''),T('夕',''),T('覀',''),T('十','')],
  w1q:[T('门示','mén piào'),T('几场','jī chǎng'),T('姓口','xìng míng')],
  w2q:[T('小月是我的高（　　）同学。','Xiǎoyuè shì wǒ de gāo zhōng tóngxué.'),T('这条到学校的（　　），我每天都要走。','Zhè tiáo dào xuéxiào de lù, wǒ měi tiān dōu yào zǒu.'),T('还有半个月，我就要出（　　）上学了。','Hái yǒu bàn gè yuè, wǒ jiù yào chū guó shàngxué le.')]
});

// ===== MOCK TEST HSK 2 (bab ke-16, 60 soal) =====
BABS[16] = { audio:'audio/mocktest.mp3', secs:SECS_MOCK, parts:PARTS_MOCK,
  shared:{
    L2a:{ex:'D',items:PICS('bm','p6',6)},
    L2b:{items:PICS('bm','p11',5)},
    R1:{ex:'D',items:PICS('bm','p26',6)},
    R2:{ex:'E',items:[T('长','cháng'),T('拿','ná'),T('丈夫','zhàngfu'),T('高中','gāozhōng'),T('完','wán'),T('告诉','gàosu')]},
    R3a:{ex:'E',items:[T('回来，我就回去过个年。','Huílái, wǒ jiù huíqù guò gè nián.'),T('您出门往左走，很快就能看到。','Nín chū mén wǎng zuǒ zǒu, hěn kuài jiù néng kàndào.'),T('我也做错了，我们一起去问老师吧。','Wǒ yě zuòcuò le, wǒmen yìqǐ qù wèn lǎoshī ba.'),T('这几天没有好看的电影，还是别去了吧。','Zhè jǐ tiān méiyǒu hǎokàn de diànyǐng, háishi bié qù le ba.'),T('他出去了，一会儿就回来。','Tā chūqù le, yíhuìr jiù huílái.'),T('昨天是我的生日，这是朋友送给我的。','Zuótiān shì wǒ de shēngrì, zhè shì péngyou sòng gěi wǒ de.')]},
    R3b:{items:[T('还有一个多星期。','Hái yǒu yí gè duō xīngqī.'),T('女孩儿比男孩儿多一些。','Nǚháir bǐ nánháir duō yìxiē.'),T('因为这是我最喜欢的颜色。','Yīnwèi zhè shì wǒ zuì xǐhuan de yánsè.'),T('爷爷去买菜了，奶奶在准备晚饭。','Yéye qù mǎi cài le, nǎinai zài zhǔnbèi wǎnfàn.'),T('还不错，但我记得家里有一件这样的衣服。','Hái búcuò, dàn wǒ jìde jiā li yǒu yí jiàn zhèyàng de yīfu.')]},
    W1:{ex:'E',items:[T('灬',''),T('纟',''),T('亻',''),T('巾',''),T('十',''),T('忄','')]} },
  qs:[
    ...[1,2,3,4,5].map(i=>({n:i,opts:PICS('bm','q'+i,3)})),
    {n:6},{n:7},{n:8},{n:9},{n:10},{n:11},{n:12},{n:13},{n:14},{n:15},
    {n:16,opts:[T('家里','jiā li'),T('饭馆','fànguǎn'),T('电影院','diànyǐngyuàn')]},
    {n:17,opts:[T('上课','shàngkè'),T('游泳','yóuyǒng'),T('踢球','tī qiú')]},
    {n:18,opts:[T('药店','yàodiàn'),T('学校','xuéxiào'),T('咖啡店','kāfēidiàn')]},
    {n:19,opts:[T('走路','zǒulù'),T('做菜','zuò cài'),T('吃饭','chī fàn')]},
    {n:20,opts:[T('东西贵','dōngxi guì'),T('不太近','bú tài jìn'),T('东西不好','dōngxi bù hǎo')]},
    {n:21,opts:[T('打车','dǎchē'),T('坐地铁','zuò dìtiě'),T('坐公交车','zuò gōngjiāochē')]},
    {n:22,opts:[T('休息','xiūxi'),T('去跑步','qù pǎobù'),T('洗衣服','xǐ yīfu')]},
    {n:23,opts:[T('今天','jīntiān'),T('星期六','Xīngqīliù'),T('星期天','Xīngqītiān')]},
    {n:24,opts:[T('火车站','huǒchēzhàn'),T('火车上','huǒchē shang'),T('出租车上','chūzūchē shang')]},
    {n:25,opts:[T('商店','shāngdiàn'),T('超市','chāoshì'),T('水果店','shuǐguǒdiàn')]},
    {n:26,...T('这家饭馆的鱼做得真不错！','Zhè jiā fànguǎn de yú zuò de zhēn búcuò!')},
    {n:27,...T('这间教室里没有人，我们进去学习吧。','Zhè jiān jiàoshì li méiyǒu rén, wǒmen jìnqù xuéxí ba.')},
    {n:28,...T('我坐地铁过去，这样能快一些。','Wǒ zuò dìtiě guòqù, zhèyàng néng kuài yìxiē.')},
    {n:29,...T('这是我新买的手表，你觉得怎么样？','Zhè shì wǒ xīn mǎi de shǒubiǎo, nǐ juéde zěnmeyàng?')},
    {n:30,...T('我身体不舒服，今天没去学校。','Wǒ shēntǐ bù shūfu, jīntiān méi qù xuéxiào.')},
    {n:31,...T('你手里（　　）的是什么？','Nǐ shǒu li de shì shénme?')},
    {n:32,...T('我弟弟今年16岁，正在上（　　）。','Wǒ dìdi jīnnián shíliù suì, zhèngzài shàng')},
    {n:33,...T('请（　　）我这个字是什么意思。','Qǐng wǒ zhège zì shì shénme yìsi.')},
    {n:34,...T('女：这些题你做了多（　　）时间？　男：我做了半个多小时。','Zhèxiē tí nǐ zuòle duō shíjiān? Wǒ zuòle bàn gè duō xiǎoshí.')},
    {n:35,...T('男：昨天来找你的那个人是你（　　）吗？　女：不是，那是我弟弟。','Zuótiān lái zhǎo nǐ de nàge rén shì nǐ ma? Bú shì, nà shì wǒ dìdi.')},
    {n:36,...T('请问，洗手间在哪儿？','Qǐngwèn, xǐshǒujiān zài nǎr?')},
    {n:37,...T('我们晚上去看电影吧。','Wǒmen wǎnshang qù kàn diànyǐng ba.')},
    {n:38,...T('你帮我看看这个题怎么做。','Nǐ bāng wǒ kànkan zhège tí zěnme zuò.')},
    {n:39,...T('这是你新买的包？真漂亮。','Zhè shì nǐ xīn mǎi de bāo? Zhēn piàoliang.')},
    {n:40,...T('小李说你要回国了，还回来吗？','Xiǎo Lǐ shuō nǐ yào huí guó le, hái huílái ma?')},
    {n:41,...T('你爷爷、奶奶呢？','Nǐ yéye, nǎinai ne?')},
    {n:42,...T('你们什么时候开学？','Nǐmen shénme shíhou kāixué?')},
    {n:43,...T('你怎么买了个绿色的？','Nǐ zěnme mǎile gè lǜsè de?')},
    {n:44,...T('你觉得这件衣服怎么样？','Nǐ juéde zhè jiàn yīfu zěnmeyàng?')},
    {n:45,...T('你们班男孩儿多还是女孩儿多？','Nǐmen bān nánháir duō háishi nǚháir duō?')},
    {n:46,...Q('虽然左边的花比右边的贵一些，但是颜色很好看，还是买左边的吧。','Suīrán zuǒbian de huā bǐ yòubian de guì yìxiē, dànshì yánsè hěn hǎokàn, háishi mǎi zuǒbian de ba.','★为什么买左边的花？','Wèi shénme mǎi zuǒbian de huā?',[T('很便宜','hěn piányi'),T('颜色多','yánsè duō'),T('很好看','hěn hǎokàn')])},
    {n:47,...Q('我从小就喜欢踢足球，踢球时我不觉得累，每次踢完球都很高兴。','Wǒ cóngxiǎo jiù xǐhuan tī zúqiú, tī qiú shí wǒ bù juéde lèi, měi cì tīwán qiú dōu hěn gāoxìng.','★踢球让他觉得：','Tī qiú ràng tā juéde:',[T('很累','hěn lèi'),T('很快乐','hěn kuàilè'),T('没意思','méi yìsi')])},
    {n:48,...Q('小李的桌子下面放着她的书包，桌子上放着一杯奶茶，那是她最喜欢喝的。','Xiǎo Lǐ de zhuōzi xiàmiàn fàngzhe tā de shūbāo, zhuōzi shang fàngzhe yì bēi nǎichá, nà shì tā zuì xǐhuan hē de.','★奶茶在哪儿？','Nǎichá zài nǎr?',[T('桌子上','zhuōzi shang'),T('桌子下','zhuōzi xià'),T('书包里','shūbāo li')])},
    {n:49,...Q('我这几周工作很忙，经常头疼，眼睛也不舒服，就去医院看了看。医生说问题不大，让我多休息。','Wǒ zhè jǐ zhōu gōngzuò hěn máng, jīngcháng tóu téng, yǎnjing yě bù shūfu, jiù qù yīyuàn kànle kàn. Yīshēng shuō wèntí bú dà, ràng wǒ duō xiūxi.','★医生让他做什么？','Yīshēng ràng tā zuò shénme?',[T('工作','gōngzuò'),T('休息','xiūxi'),T('去医院','qù yīyuàn')])},
    {n:50,...Q('就要过年了，我和丈夫去超市买了一些肉、菜和水果回来。但是，今天去的时候鱼卖完了，所以我们明天还要再去一次。','Jiù yào guònián le, wǒ hé zhàngfu qù chāoshì mǎile yìxiē ròu, cài hé shuǐguǒ huílái. Dànshì, jīntiān qù de shíhou yú màiwán le, suǒyǐ wǒmen míngtiān hái yào zài qù yí cì.','★他们明天去买什么？','Tāmen míngtiān qù mǎi shénme?',[T('鱼','yú'),T('菜','cài'),T('水果','shuǐguǒ')])},
    {n:51,...T('邦忙','bāng máng')},{n:52,...T('工色','hóng sè')},{n:53,...T('旦是','dàn shì')},{n:54,...T('不董','bù dǒng')},{n:55,...T('占菜','diǎn cài')},
    {n:56,...T('我到（　　）校门口了，你呢？','Wǒ dào xué xiào ménkǒu le, nǐ ne?')},
    {n:57,...T('这次考试他考了第一（　　）。','Zhè cì kǎoshì tā kǎole dì-yī míng.')},
    {n:58,...T('电影院（　　）面开了一家大超市。','Diànyǐngyuàn hòu miàn kāile yì jiā dà chāoshì.')},
    {n:59,...T('我是新来的，所以您（　　）能没见过我。','Wǒ shì xīn lái de, suǒyǐ nín kě néng méi jiànguo wǒ.')},
    {n:60,...T('都十点了，你（　　）什么还不去机场？','Dōu shí diǎn le, nǐ wèi shénme hái bú qù jīchǎng?')}
  ] };

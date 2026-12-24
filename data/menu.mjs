// メニューデータ。価格は「税別」で入力 → 税込は自動計算（店内10% / テイクアウト8%、四捨五入）。
// 現行サイトの掲載価格と計算が合わない品だけ dineFix / takeFix に税込価格を直接書く。
// d(写真, 日本語名, 英語名, 日本語説明, 英語説明, 税別価格 または [[ラベル, 税別], …], オプション)
const d = (img, ja, en, dja, den, price, opt = {}) =>
  ({ img, name: { ja, en }, desc: { ja: dja, en: den }, prices: Array.isArray(price) ? price : [['', price]], take: true, ...opt });

export const curries = [
  { id: 'chicken', items: [
    d('chicken_curry','チキンカレー','Chicken Curry','チキンが入った定番カレー','The classic chicken curry',850),
    d('butter_chicken','バターチキン','Butter Chicken','チキン、バター、トマト、カシューナッツのマイルドカレー','Mild curry with butter, tomato and cashew nuts',900),
    d('chicken_sag','チキンサグ','Chicken Saag','チキンとほうれん草のカレー','Chicken and spinach',880),
    d('chicken_mushroom','チキンマッシュルーム','Chicken Mushroom','チキンとマッシュルームのカレー','Chicken and mushrooms',850),
    d('chicken_curry','チキンチーズカレー','Chicken Cheese Curry','チキンカレーにチーズが入ったカレー','Chicken curry with cheese',880),
    d('pork_masara','チキンティッカマサラ','Chicken Tikka Masala','チキンティッカ、トマト、玉ねぎが入ったカレー','Chicken tikka, tomato and onion',950),
    d('chicken_kadai','チキンカダイ','Chicken Kadai','チキン、ピーマン、玉ねぎの甘みあるカレー','Chicken, green pepper and sweet onion',950),
    d('chili_chicken','チリチキン','Chili Chicken','チキン、トマト、玉ねぎのカレー','Chicken, tomato and onion',950),
  ]},
  { id: 'veg', items: [
    d('vegetables_curry','ベジタブルカレー','Vegetable Curry','野菜がたっぷり入ったカレー','Loaded with vegetables',850),
    d('darubaraku','パラクパニール','Palak Paneer','ほうれん草ベースのチーズが入ったカレー','Spinach curry with cheese',880),
    d('dahl_curry','ダルカレー','Dal Curry','インドの豆カレー','Indian lentil curry',800),
    d('nasumasara','ナスマサラ','Eggplant Masala','揚げナスとピーマンを炒めたカレー','Fried eggplant and green pepper',900),
    d('darubaraku','アルパラク','Aloo Palak','じゃがいもとほうれん草のみじん切りが入ったカレー','Potato and chopped spinach',850),
    d('darubaraku','ダルパラク','Dal Palak','ほうれん草のみじん切りと豆のカレー','Lentils and chopped spinach',850),
  ]},
  { id: 'pork', items: [
    d('pork_curry','ポークカレー','Pork Curry','大きい豚肉たっぷりのカレー','Big, generous pieces of pork',900),
    d('pork_masara','ポークマサラ','Pork Masala','豚肉、トマト、玉ねぎのカレー','Pork, tomato and onion',950),
    d('pork_sag','ポークサグ','Pork Saag','ほうれん草とポークのカレー','Pork and spinach',880),
  ]},
  { id: 'keema', items: [
    d('seafood_curry','チキンキーマ','Chicken Keema','チキンのひき肉のカレー','Minced chicken',850),
    d('nasu_kima','ナスキーマ','Eggplant Keema','揚げナスとひき肉のカレー','Fried eggplant and minced meat',850),
    d('baraku_kima','パラクキーマ','Palak Keema','ほうれん草とひき肉のカレー','Spinach and minced meat',880),
    d('mushroom_kima','マッシュルームキーマ','Mushroom Keema','マッシュルームとひき肉のカレー','Mushrooms and minced meat',850),
    d('pork_curry','マトンキーマ','Mutton Keema','羊肉のひき肉のカレー','Minced mutton',850),
  ]},
  { id: 'seafood', items: [
    d('seafood_curry','シーフードカレー','Seafood Curry','海の幸のカレー（ココナッツ風味）','Seafood with a hint of coconut',850),
    d('prawn_curry','プラウンカレー','Prawn Curry','ぷりぷりのエビカレー','Plump, springy prawns',950),
    d('baraku_kima','プラウンサグ','Prawn Saag','エビとほうれん草のカレー','Prawns and spinach',880),
    d('chili_chicken','プラウンチリ','Prawn Chili','エビと野菜のドライタイプのカレー','Dry-style curry with prawns and vegetables',980),
    d('pork_masara','プラウンマサラカレー','Prawn Masala','エビとトマト、玉ねぎのカレー','Prawns, tomato and onion',980),
    d('butter_prawn_curry','バタープラウンカレー','Butter Prawn Curry','バターでコクが増したエビカレー','Prawns in a rich butter sauce',950),
  ]},
  { id: 'mutton', items: [
    d('mutton_curry','マトンカレー','Mutton Curry','羊肉のカレー','Mutton curry',850),
    d('mutton_sag','マトンサグ','Mutton Saag','羊肉とほうれん草のカレー','Mutton and spinach',900),
    d('mutton_rara','マトンララ','Mutton Rara','羊肉と羊のひき肉のカレー','Mutton pieces with minced mutton',980),
    d('mutton_masara','マトンマサラ','Mutton Masala','羊肉と野菜とゆで卵のカレー','Mutton, vegetables and boiled egg',1000),
    d('mutton_masara','マトンカダイ','Mutton Kadai','羊肉とピーマン、玉ねぎの甘味あるカレー','Mutton, green pepper and sweet onion',950),
  ]},
];

export const others = [
  { id: 'naan', items: [
    d('plane_nan','プレーンナン','Plain Naan','インドの窯焼きパン','Indian bread from the clay oven',300),
    d('cheese_nan','チーズナン','Cheese Naan','とろ～りチーズがたっぷり入ったナン','Packed with melting cheese',600),
    d('honey_cheese_nan','ハニーチーズナン','Honey Cheese Naan','チーズとたっぷりハチミツの絶妙な組み合わせ','Cheese and plenty of honey',600),
    d('garlic_cheese_nan','ガーリックチーズナン','Garlic Cheese Naan','チーズナンにガーリックをトッピング','Cheese naan topped with garlic',650),
    d('pizza_nan','ピザナン','Pizza Naan','ピザが中に入ったナン','Naan with a pizza filling',650),
    d('choco_nan','チョコナン','Chocolate Naan','チョコがたっぷり入ったナン','Filled with chocolate',600),
    d('honey_nan','ハニーナン','Honey Naan','はちみつをトッピングしたナン','Topped with honey',400),
    d('garlic_nan','ガーリックナン','Garlic Naan','ガーリックが香ばしいナン','Fragrant with garlic',400),
    d('goma_nan','ゴマナン','Sesame Naan','ゴマをたっぷりかけて焼いたナン','Baked with plenty of sesame',400),
  ]},
  { id: 'rice', items: [
    d('chicken_biriyani1','チキンビリヤニ','Chicken Biryani','インド風チキン入りチャーハン','Indian spiced rice with chicken',900),
    d('chicken_biriyani1','シーフードビリヤニ','Seafood Biryani','インド風シーフードチャーハン','Indian spiced rice with seafood',990,{ dineFix:[1090] }),
    d('chicken_biriyani1','マトンビリヤニ','Mutton Biryani','インド風羊肉入りチャーハン','Indian spiced rice with mutton',1090,{ dineFix:[1200] }),
    d('saffron_rice','サフランライス','Saffron Rice','サフランと一緒に炊いた香り高いライス','Aromatic rice cooked with saffron',300),
    d('bastima_rice','バスマティライス','Basmati Rice','インド米の独特な芳香とパラパラとした食感','Fragrant, light-grained Indian rice',400,{ takeFix:[440] }),
  ]},
  { id: 'tandoori', items: [
    d('mix_grill','ミックスグリル','Mixed Grill','タンドリー料理5種類が味わえるお得な欲張りセット','Five kinds of tandoori in one',1200),
    d('tandoori_chicken','タンドリーチキン','Tandoori Chicken','骨付きチキンの窯焼き','Bone-in chicken from the clay oven',[['1P',450],['2P',900]]),
    d('chicken_tikka','チキンティッカ','Chicken Tikka','骨なしスパイシーチキン','Spicy boneless chicken',[['2P',440],['3P',600],['4P',800]]),
    d('garlic_tikka','ガーリックティッカ','Garlic Tikka','ガーリックの香ばしいチキン窯焼き','Clay-oven chicken with garlic',[['2P',500],['3P',700],['4P',900]]),
    d('marai_kabab','マライカバブ','Malai Kebab','骨なしチキンのマイルドな窯焼き','Mild boneless chicken from the clay oven',[['2P',500],['3P',700],['4P',900]]),
    d('seek_kabab','シークカバブ','Seekh Kebab','羊肉のつくねの窯焼き','Minced mutton skewers from the clay oven',[['2P',500],['4P',900]]),
    d('tandori_sausage','タンドリーソーセージ','Tandoori Sausage','ソーセージの窯焼き','Clay-oven sausages',[['2P',400]]),
    d('steak1','チキンステーキ','Chicken Steak','シンプルでおいしい鶏もも肉ステーキ','Simple, tasty chicken thigh steak',491),
    d('steak1','ポークステーキ','Pork Steak','やわらかジューシーなポークステーキ','Tender, juicy pork steak',582),
  ]},
  { id: 'small', items: [
    d('momo','モモ','Momo','ネパール風羊肉の水餃子','Nepali mutton dumplings',[['4P',350],['8P',700]]),
    d('soup_momo','スープモモ','Soup Momo','ネパール風羊肉のスープ餃子','Nepali mutton dumplings in soup',650),
    d('samosa','サモサ','Samosa','インドの代表的なスナック（揚げ春巻き風）','India’s best-known fried snack',[['2P',500]]),
    d('chicken_pacoda','チキンパコダ','Chicken Pakora','インド風のスパイシーなチキン天ぷら','Spicy Indian-style fried chicken',650),
    d('spicy_potato','スパイシーポテト','Spicy Potato','オリジナルスパイスで炒めたフライドポテト','Fries tossed in our own spices',500),
    d('masara_poteto','マサラポテト','Masala Potato','フライドポテトにマサラをトッピング','Fries topped with masala',400,{ take:false }),
    d('egg_brazzi','エッグブレジ','Egg Bhurji','卵、ピーマンをオリジナルスパイスで炒めたもの','Egg and green pepper fried with our own spices',400),
    d('chicken_nugget','チキンナゲット','Chicken Nuggets','外はカリッと中はジューシー','Crisp outside, juicy inside',[['4P',200],['8P',400]]),
    d('papado','パパド','Papad','インド豆の薄焼きせんべい','Thin, crisp Indian lentil crackers',[['2P',150],['3P',250]]),
    d('edamame','枝豆','Edamame','おつまみの定番！','The classic beer snack',280),
  ]},
  { id: 'salad', items: [
    d('green_salad','グリーンサラダ','Green Salad','シェフおすすめサラダ','The chef’s recommended salad',350),
    d('chicken_salad','チキンサラダ','Chicken Salad','タンドリーチキンと野菜のサラダ','Tandoori chicken and vegetables',500),
    d('shrimp_salad','エビサラダ','Shrimp Salad','グリーンサラダにエビをトッピング','Green salad topped with shrimp',600),
    d('ebimayo','エビマヨ','Shrimp Mayo','エビのマヨネーズ炒め','Shrimp sautéed in mayonnaise',[['4P',600],['8P',1000]],{ take:false }),
    d('namaharumaki','生春巻き','Fresh Spring Rolls','エビ、チキン、春雨、野菜入り','Shrimp, chicken, glass noodles and vegetables',[['3P',300],['6P',600]]),
    d('','ライタ','Raita','トマトときゅうりのヨーグルトサラダ','Yogurt salad with tomato and cucumber',228,{ take:false, dineFix:[250] }),
  ]},
];

// セット: s(写真, 日本語名, 英語名, 税別, [日本語の内容], [英語の内容], オプション)
const s = (img, ja, en, price, cja, cen, opt = {}) => ({ img, name:{ ja, en }, price, contents:{ ja:cja, en:cen }, ...opt });
const [C1, C2, NR, SP, SA, SD, DE] = ['カレー 1品', 'カレー 2品', 'ナン or サフランライス', '日替わりスープ', 'サラダ', 'ソフトドリンク', 'デザート'];
const [c1, c2, nr, sp, sa, sd, de] = ['1 curry', '2 curries', 'Naan or saffron rice', 'Soup of the day', 'Salad', 'Soft drink', 'Dessert'];

export const lunchSets = [
  s('a_lunch','Aランチ','A Lunch',900,[C1,NR,SP,SA,SD],[c1,nr,sp,sa,sd]),
  s('double_curry_set','ダブルカレーランチ','Double Curry Lunch',1300,[C2,NR,SP,SA,SD],[c2,nr,sp,sa,sd]),
  s('cheese_nan_lunch1','チーズナンランチ','Cheese Naan Lunch',1600,[C2,'チーズナン or ナン or サフランライス','生春巻き 3P',SP,SA,SD,DE],[c2,'Cheese naan, naan or saffron rice','Fresh spring rolls (3)',sp,sa,sd,de]),
  s('garlic_tikka_lunchset','ガーリックティッカランチ','Garlic Tikka Lunch',1500,['ナスチキンカレー','ガーリックティッカ 3P',NR,SP,SA,SD],['Eggplant chicken curry','Garlic tikka (3)',nr,sp,sa,sd]),
  s('special_lunch','ハルカスペシャルランチ','Haruka Special Lunch',1800,[C1,'ナン or お好きなナン or サフランライス','エビマヨ 4P','タンドリーチキン 1P',SP,SA,SD,DE],[c1,'Naan, any special naan or saffron rice','Shrimp mayo (4)','Tandoori chicken (1)',sp,sa,sd,de]),
  s('beer_lunch','ビールランチセット','Beer Lunch Set',1700,[C1,NR,'チキンティッカ 1P',SP,SA,'生ビール or 瓶ビール'],[c1,nr,'Chicken tikka (1)',sp,sa,'Draft or bottled beer']),
  s('asian_set','アジアンセット','Asian Set',1700,[C2,'ハーフチーズナン','サフランライス','生春巻き 3P','チキンティッカ 1P','マライティッカ 1P','スープ','ミニサラダ',SD,DE],[c2,'Half cheese naan','Saffron rice','Fresh spring rolls (3)','Chicken tikka (1)','Malai tikka (1)','Soup','Mini salad',sd,de]),
  s('nepal_set','ネパールセット','Nepal Set',1540,['豆カレーと、野菜・チキン・マトンから1品','インドライス','サグ（ほうれん草のバター炒め）','パパド','アチャール（漬け物）','スープ','ミニサラダ',SD,'デザート（グラブジャムン）'],['Dal, plus vegetable, chicken or mutton curry','Indian rice','Saag (buttered spinach)','Papad','Achar (pickles)','Soup','Mini salad',sd,'Dessert (gulab jamun)'],{ badge:'weekday' }),
  s('pair_lunch1','ペアランチセット','Lunch Set for Two',2700,[C2,'お好きなナン 1品',NR,'チキンティッカ 2P','日替わりスープ 2品','サラダ 2品','ソフトドリンク 2杯','デザート 2品'],[c2,'1 special naan of your choice',nr,'Chicken tikka (2)','2 soups','2 salads','2 soft drinks','2 desserts'],{ badge:'two' }),
  s('child_set','お子様セット','Kids’ Set',700,['チキンカレー or バターチキンカレー','ミニナン or ミニライス','オレンジジュース or ラッシー or カルピス','アイス'],['Chicken or butter chicken curry','Mini naan or mini rice','Orange juice, lassi or Calpis','Ice cream'],{ badge:'kids' }),
];

export const dinnerSets = [
  s('haruka_dinner','ハルカディナーセット','Haruka Dinner Set',1300,['カレー 1品（14種類から）',NR,SP,SA,'ドリンク'],['1 curry (from 14)',nr,sp,sa,'Drink']),
  s('ladies_set1','レディースセット','Ladies’ Set',1600,['カレー 1品（14種類から）',NR,'生春巻き 3P','マライカバブ 1P',SP,SA,'ドリンク',DE],['1 curry (from 14)',nr,'Fresh spring rolls (3)','Malai kebab (1)',sp,sa,'Drink',de]),
  s('tandori_dinner','タンドリーディナーセット','Tandoori Dinner Set',1800,['カレー 1品（14種類から）',NR,'タンドリーチキン 1P','シークカバブ 1P',SP,SA,'ドリンク',DE],['1 curry (from 14)',nr,'Tandoori chicken (1)','Seekh kebab (1)',sp,sa,'Drink',de]),
  s('dinner_special','ディナースペシャルセット','Dinner Special Set',1800,['カレー 1品（全種類から）','ナン 1品（全種類から）or サフランライス','タンドリー 1品（チキンティッカ 2P・マライティッカ 2P・シークカバブ 2P・ガーリックティッカ 2P・タンドリーチキン 1P から）','スープ',SA,'ドリンク（全種類から）'],['Any 1 curry','Any 1 naan, or saffron rice','1 tandoori: chicken tikka (2), malai tikka (2), seekh kebab (2), garlic tikka (2) or tandoori chicken (1)','Soup',sa,'Any drink']),
  s('ebimayo_dinner','エビマヨディナーセット','Shrimp Mayo Dinner Set',2000,['カレー 1品（14種類から）',NR,'生春巻き 3P','エビマヨ 6P',SP,SA,'ドリンク',DE],['1 curry (from 14)',nr,'Fresh spring rolls (3)','Shrimp mayo (6)',sp,sa,'Drink',de]),
  s('chees_nan_dinner','チーズナンセット','Cheese Naan Set',1800,['カレー 2品（14種類から）','チーズナン or ナン or サフランライス','タンドリーチキン 1P',SP,SA,SD,DE],['2 curries (from 14)','Cheese naan, naan or saffron rice','Tandoori chicken (1)',sp,sa,sd,de]),
  s('asian_set','アジアンセット','Asian Set',1700,[C2,'ハーフチーズナン','サフランライス','生春巻き 3P','チキンティッカ 1P','マライティッカ 1P','スープ','ミニサラダ',SD,DE],[c2,'Half cheese naan','Saffron rice','Fresh spring rolls (3)','Chicken tikka (1)','Malai tikka (1)','Soup','Mini salad',sd,de]),
  s('nepal_set','ネパールセット','Nepal Set',1750,['豆カレーと、野菜・チキン・マトンから1品','インドライス','焼きチキン','サグ（ほうれん草のバター炒め）','パパド','アチャール（漬け物）','スープ',SA,SD,'デザート（グラブジャムン）'],['Dal, plus vegetable, chicken or mutton curry','Indian rice','Grilled chicken','Saag (buttered spinach)','Papad','Achar (pickles)','Soup',sa,sd,'Dessert (gulab jamun)']),
  s('tandoori_chicken_soup_curry_set1','タンドリーチキン スープカレーセット','Tandoori Chicken Soup Curry Set',1600,['タンドリーチキンスープカレー',NR,SP,SA,SD,DE],['Tandoori chicken soup curry',nr,sp,sa,sd,de]),
  s('vegetable_soup_curry_set1','ベジタブル スープカレーセット','Vegetable Soup Curry Set',1400,['ベジタブルスープカレー',NR,SP,SA,SD,DE],['Vegetable soup curry',nr,sp,sa,sd,de]),
  s('pair_dinner','ペアセット','Dinner Set for Two',3300,['カレー 2品（14種類から）','お好きなナン 1品',NR,'チキンティッカ 2P','シークカバブ 2P','日替わりスープ 2品','サラダ 2品','ソフトドリンク 2杯','デザート 2品'],['2 curries (from 14)','1 special naan of your choice',nr,'Chicken tikka (2)','Seekh kebab (2)','2 soups','2 salads','2 soft drinks','2 desserts'],{ badge:'two' }),
  s('child_set','お子様セット','Kids’ Set',800,['チキンカレー','ミニナン or ミニライス','オレンジジュース'],['Chicken curry','Mini naan or mini rice','Orange juice'],{ badge:'kids' }),
];

const n = (ja, en, v = '') => ({ name:{ ja, en }, v });
// 店内メニューの「セットカレー 14種類」と同じ並び（2026年12月に確認）
export const setCurries = [n('チキン','Chicken'),n('ポーク','Pork'),n('マトン','Mutton'),n('バターチキン','Butter chicken'),n('ポークサグ（ほうれん草）','Pork saag (spinach)'),n('チキンサグ（ほうれん草）','Chicken saag (spinach)'),n('チキンマッシュルーム','Chicken mushroom'),n('チキンキーマ','Chicken keema'),n('マトンキーマ','Mutton keema'),n('パラクキーマ（ほうれん草とひき肉）','Palak keema (spinach and minced meat)'),n('ベジタブル','Vegetable'),n('シーフード','Seafood'),n('ダル（豆）','Dal (lentil)'),n('アルパラク（じゃがいもとほうれん草）','Aloo palak (potato and spinach)')];
export const naanSwap = [['220',[n('ゴマナン','Sesame'),n('ハニーナン','Honey'),n('ガーリックナン','Garlic')]],['330',[n('チーズナン','Cheese'),n('チョコナン','Chocolate')]],['385',[n('ハニーチーズナン','Honey cheese'),n('ガーリックチーズナン','Garlic cheese'),n('ピザナン','Pizza')]]];
export const takeNaanSwap = [['216',naanSwap[0][1]],['324',naanSwap[1][1]],['378',naanSwap[2][1]]];
export const lunchDrinks = [n('ラッシー','Lassi'),n('オレンジジュース','Orange juice'),n('カルピス','Calpis'),n('コーラ','Cola'),n('ジンジャーエール','Ginger ale'),n('ウーロン茶','Oolong tea'),n('コーヒー（ホット / アイス）','Coffee (hot / iced)'),n('チャイ（アイス）','Chai (iced)'),n('チャイ（ホット）','Chai (hot)','110'),n('マンゴーラッシー','Mango lassi','110'),n('マンゴージュース','Mango juice','110'),n('生ビール','Draft beer','220'),n('ハイボール','Highball','220')];
export const dinnerDrinks = [n('ラッシー','Lassi'),n('マンゴーラッシー','Mango lassi'),n('マンゴージュース','Mango juice'),n('オレンジジュース','Orange juice'),n('カルピス','Calpis'),n('カルピスソーダ','Calpis soda'),n('メロンソーダ','Melon soda'),n('コーラ','Cola'),n('ウーロン茶','Oolong tea'),n('ジンジャーエール','Ginger ale'),n('コーヒー（ホット / アイス）','Coffee (hot / iced)'),n('チャイ（ホット / アイス）','Chai (hot / iced)'),n('生ビール','Draft beer','220'),n('ハイボール','Highball','220')];
export const lunchExtras = [n('チキンティッカ 1P','Chicken tikka (1)','242'),n('ガーリックティッカ 1P','Garlic tikka (1)','275'),n('タンドリーチキン 1P','Tandoori chicken (1)','495'),n('チキンナゲット 4P','Chicken nuggets (4)','220'),n('チキンナゲット 8P','Chicken nuggets (8)','440'),n('ネパールアチャール','Nepali achar (pickles)','275'),n('アイスクリーム シングル','Ice cream, single','198'),n('アイスクリーム ダブル','Ice cream, double','297')];

// ドリンク（税込）
export const drinks = [
  [n('ビール','Beer'),[n('生ビール','Draft beer','440'),n('瓶ビール','Bottled beer','550'),n('ネパールビール','Nepali beer','660'),n('キングフィッシャー','Kingfisher','660'),n('コロナビール','Corona','660'),n('ノンアルコール','Non-alcoholic','440')]],
  [n('サワー','Sours'),[n('レモンサワー','Lemon sour','330'),n('ウーロンサワー','Oolong sour','330'),n('カシスサワー','Cassis sour','330')]],
  [n('カクテル','Cocktails'),[n('カシスオレンジ','Cassis orange','330'),n('ジンオレンジ','Gin & orange','330'),n('カシスラッシー','Cassis lassi','330'),n('ラムラッシー','Rum lassi','330')]],
  [n('ハイボール','Highballs'),[n('コークハイ','Whisky & cola','385'),n('ジンジャーハイ','Whisky & ginger','385'),n('炭酸水','Whisky & soda','385')]],
  [n('インドウイスキー マクダウェル','McDowell’s Indian whisky'),[n('シングル','Single','440'),n('ダブル','Double','715'),n('ボトル','Bottle','3,850')]],
  [n('ネパールラム','Nepali rum'),[n('シングル','Single','440'),n('ダブル','Double','715'),n('ボトル','Bottle','3,850')]],
  [n('ワイン','Wine'),[n('グラス','Glass','440'),n('ハーフボトル','Half bottle','1,320'),n('ボトル','Bottle','2,200')]],
  [n('ラッシー・チャイ・タピオカ','Lassi, chai & tapioca'),[n('ラッシー','Lassi','330'),n('マンゴーラッシー','Mango lassi','330'),n('マンゴージュース','Mango juice','330'),n('チャイ（ホット / アイス）','Chai (hot / iced)','330'),n('タピオカラッシー','Tapioca lassi','385'),n('タピオカマンゴー','Tapioca mango','385'),n('タピオカマンゴーラッシー','Tapioca mango lassi','385'),n('タピオカアイスチャイ','Tapioca iced chai','385')]],
  [n('ソフトドリンク','Soft drinks'),[n('コーラ','Cola','275'),n('ジンジャーエール','Ginger ale','275'),n('カルピス','Calpis','275'),n('ミニッツメイド オレンジ100%','Minute Maid orange 100%','275'),n('コーヒー（ホット / アイス）','Coffee (hot / iced)','275'),n('煌 ウーロン茶','Oolong tea','220')]],
];

// テイクアウト（税込）
const t = (img, ja, en) => ({ img, name:{ ja, en } });
export const takeLunch = [
  ['A','756',[t('chicken_curry','チキンカレー','Chicken'),t('vegetables_curry','ベジタブルカレー','Vegetable'),t('darubaraku','アルパラク','Aloo palak'),t('dahl_curry','ダルカレー','Dal'),t('higawari_curry','日替りカレー','Curry of the day')]],
  ['B','864',[t('pork_curry','ポークカレー','Pork'),t('chicken_sag','チキンサグカレー','Chicken saag'),t('seafood_curry','シーフードカレー','Seafood'),t('pork_curry','マトンキーマカレー','Mutton keema')]],
  ['C','972',[t('butter_chicken','バターチキンカレー','Butter chicken'),t('prawn_curry','プラウンカレー','Prawn'),t('seafood_curry','チキンキーマカレー','Chicken keema'),t('mutton_curry','マトンカレー','Mutton')]],
];
export const takeDinner = ['1,026',[t('chicken_curry','チキンカレー','Chicken'),t('butter_chicken','バターチキンカレー','Butter chicken'),t('chicken_sag','チキンサグカレー','Chicken saag'),t('pork_curry','ポークカレー','Pork'),t('seafood_curry','シーフードカレー','Seafood'),t('darubaraku','アルパラクカレー','Aloo palak'),t('dahl_curry','ダルカレー','Dal'),t('darubaraku','ダルパラク','Dal palak'),t('chicken_mushroom','チキンマッシュルームカレー','Chicken mushroom'),t('mutton_curry','マトンカレー','Mutton'),t('mutton_sag','マトンサグカレー','Mutton saag'),t('baraku_kima','パラクキーマカレー','Palak keema'),t('mushroom_kima','マッシュルームキーマ','Mushroom keema')]];
export const takeLunchSingles = [
  d('tandoori_chicken','タンドリーチキン＆サラダ','Tandoori Chicken & Salad','骨付きチキン（1P）の窯焼き＆サラダ','1 bone-in piece with salad',450),
  d('chicken_tikka','チキンティッカ＆サラダ','Chicken Tikka & Salad','骨なしスパイシーチキン（2P）＆サラダ','2 spicy boneless pieces with salad',440),
  d('nan_roll_1','チキンティッカナンロール','Chicken Tikka Naan Roll','チキンティッカと野菜をナンで巻きました','Chicken tikka and vegetables rolled in naan',600),
  d('nan_roll_1','エッグナンロール','Egg Naan Roll','ゆで卵と野菜をナンで巻きました','Boiled egg and vegetables rolled in naan',550),
  d('egg_brazzi','エッグブレジ','Egg Bhurji','卵、ピーマンをオリジナルスパイスで炒めたもの','Egg and green pepper fried with our own spices',400),
  d('namaharumaki','生春巻き','Fresh Spring Rolls','エビ、チキン、春雨、野菜入り','Shrimp, chicken, glass noodles and vegetables',[['3P',300],['6P',600]]),
  d('green_salad','グリーンサラダ','Green Salad','シェフおすすめサラダ','The chef’s recommended salad',350),
  d('egg_salad','エッグボイルサラダ','Boiled Egg Salad','ゆで卵のサラダ','Salad with boiled egg',300),
];
export const takeDrinks = [n('タピオカラッシー','Tapioca lassi'),n('タピオカマンゴー','Tapioca mango'),n('タピオカマンゴーラッシー','Tapioca mango lassi'),n('タピオカアイスチャイ','Tapioca iced chai'),n('ラッシー','Lassi'),n('マンゴーラッシー','Mango lassi'),n('マンゴージュース','Mango juice'),n('チャイ（ホット / アイス）','Chai (hot / iced)'),n('コカ・コーラ','Coca-Cola'),n('ジンジャーエール','Ginger ale'),n('煌 ウーロン茶','Oolong tea'),n('コーヒー（ホット / アイス）','Coffee (hot / iced)'),n('ミニッツメイド オレンジ100%','Minute Maid orange 100%')];
export const takeBeer = [n('キングフィッシャービール','Kingfisher beer','648'),n('ネパールアイスビール','Nepal Ice beer','648')];

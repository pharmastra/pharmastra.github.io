"use strict";

/* ==========================================================================
   1. CAST
   ========================================================================== */
const CAST = [
  { id:"gojo", name:"五条悟", aff:"呪術高専東京校教師・28歳", role:"全体案内・物理原理", fp:"僕", color:"#38bdf8", ult:"領域展開「無量空処」", ruby:"りょういきてんかい　むりょうくうしょ", pre:"大丈夫、僕 最強だから。情報の本質を一瞬で流し込むよ。", bio:"六眼と無下限呪術を持つ特級呪術師。複雑な物理法則や必須の全体像を一瞬で見抜く。" },
  { id:"yuji", name:"虎杖悠仁", aff:"呪術高専東京校1年・15歳", role:"主人公格・必須と法規の突破", fp:"俺", color:"#f97316", ult:"黒閃", ruby:"こくせん", pre:"目の前で苦しんでる人を見捨てるわけにはいかねぇだろ！", bio:"実直で情に厚い1年生。素朴な疑問から丸暗記の穴を突き、集中の一撃で難問を打ち破る。" },
  { id:"megumi", name:"伏黒恵", aff:"呪術高専東京校1年・15歳", role:"必須・薬剤と動態の解析", fp:"俺", color:"#60a5fa", ult:"領域展開「嵌合暗翳庭」", ruby:"りょういきてんかい　かんごうあんえいてい", pre:"全員を救う薬はない。だからこそ選択の根拠を束ねる！", bio:"冷静沈着な十種影法術の使い手。クリアランス計算やDDS製剤の根拠を論理的に整理する。" },
  { id:"nobara", name:"釘崎野薔薇", aff:"呪術高専東京校1年・16歳", role:"必須・標的到達と衛生", fp:"私", color:"#f43f5e", ult:"芻霊呪法「共鳴り」", ruby:"すうれいじゅほう　ともなり", pre:"懸けられるわ。私が私であるためだもの……急所を貫く！", bio:"勝気で芯の強い1年生。投与部位と作用の急所に迷いなく釘を打ち込む。" },
  { id:"yuta", name:"乙骨憂太", aff:"呪術高専東京校2年・17歳", role:"臨床実務・病棟管理", fp:"僕", color:"#e0f2fe", ult:"領域展開「真贋相愛」", ruby:"りょういきてんかい　しんがんそうあい", pre:"積み上げたすべての知識の刀で、本物の答えを選び抜きます！", bio:"特級呪術師の2年生。真希と連携し、検査前休薬から緊急中和剤まで臨床実務を統括する。" },
  { id:"maki", name:"禪院真希", aff:"呪術高専東京校2年・16歳", role:"臨床実務・禁忌と投与判断", fp:"私", color:"#22c55e", ult:"釈魂刀の一閃", ruby:"しゃくこんとうのいっせん", pre:"理屈より実際どう使うかだろ……迷いごと斬り抜く！", bio:"呪具を自在に操る実戦派。患者の職業や腎機能に即した現場判断を端的に突きつける。" },
  { id:"toge", name:"狗巻棘", aff:"呪術高専東京校2年・17歳", role:"生物・衛生の要点判定", fp:"", color:"#a78bfa", ult:"呪言「爆ぜろ」", ruby:"じゅごん　はぜろ", pre:"……動くな。迷いの霧もろとも――爆ぜろ！！", bio:"呪言師の2年生。普段はおにぎりの具で肯定・否定を伝え、決定打で呪言を放つ。" },
  { id:"panda", name:"パンダ", aff:"呪術高専東京校2年・突然変異呪骸", role:"生物・衛生と狗巻の通訳", fp:"俺", color:"#facc15", ult:"ゴリラモード「激震掌」", ruby:"ごりらもーど　げきしんしょう", pre:"核を切り替えるぜ……病の種ごと内部から叩き潰す！", bio:"面倒見のよい兄貴分。3つの核の切り替えになぞらえて生体機能と環境衛生を整理する。" },
  { id:"nanami", name:"七海建人", aff:"1級呪術師・27歳", role:"薬理・用量と作用機序", fp:"私", color:"#eab308", ult:"十劃呪法「瓦落瓦落」", ruby:"とおかくじゅほう　がらがら", pre:"事実に即して判断すべきです……7対3の急所を割ります。", bio:"元会社員の1級呪術師。受容体サブタイプと酵素阻害の境界を冷静かつ機能的に切り分ける。" },
  { id:"shoko", name:"家入硝子", aff:"呪術高専医師・28歳", role:"病態・薬物治療と解剖生理", fp:"私", color:"#34d399", ult:"反転術式・精密解剖", ruby:"はんてんじゅつしき　せいみつかいぼう", pre:"死んだら元も子もないだろ……病態の芯を反転させて暴くよ。", bio:"高専の医師。検査値の異常と副作用を必ず病態生理の仕組みとセットで解き明かす。" },
  { id:"utahime", name:"庵歌姫", aff:"呪術高専京都校教師・31歳", role:"病態・検査値とガイドライン", fp:"私", color:"#fb7185", ult:"単独禁区", ruby:"ソロ・ソロ・キンク", pre:"手順は一つも省かない……根拠を最大限まで高め切る！", bio:"生真面目で後輩思いの京都校教師。硝子と連携し、基準値と治療指針を丁寧に照合する。" },
  { id:"kusakabe", name:"日下部篤也", aff:"呪術高専東京校2年担任・1級呪術師", role:"薬剤・製剤設計と安全域", fp:"俺", color:"#a3e635", ult:"シン・陰流「簡易領域・抜刀」", ruby:"しん・かげりゅう　かんいりょういき・ばっとう", pre:"基本の手順を極めりゃ、どんな難問も自動で迎撃できるんだよ！", bio:"実利と基本手技を重んじる教師。製剤試験法や溶解性改善の定石を着実に押さえる。" },
  { id:"ijichi", name:"伊地知潔高", aff:"呪術高専補助監督・26歳", role:"法規・制度手続きと模試補佐", fp:"私", color:"#94a3b8", ult:"多重の帳", ruby:"たじゅうのとばり", pre:"現場の規律と手続きを守り抜くのが務めです……帳を下ろします！", bio:"実務連絡と規定管理を担う補助監督。届出期間や責任者の要件を漏れなく確認する。" },
  { id:"ino", name:"猪野琢真", aff:"2級呪術師・21歳", role:"薬理・ガイドライン手順", fp:"俺", color:"#38bdf8", ult:"来訪瑞獣「竜」", ruby:"らいほうずいじゅう　りゅう", pre:"七海サンの背中を見てきたんだ……半端な知識じゃ終わらせねえ！", bio:"七海を敬愛する若手術師。受容体とチャネルの働きを明るく率直に整理する。" },
  { id:"haibara", name:"灰原雄", aff:"呪術高専東京校1年（高専時代回想）・17歳", role:"病態（回想）・基礎姿勢", fp:"俺", color:"#fb923c", ult:"渾身の一撃", ruby:"こんしんのいちげき", pre:"俺にできることを全力でやるだけです……真っ直ぐな一撃！", bio:"七海の同期として回想に登場。真っ直ぐな視点で準備因子と病期の基本を確認する。" },
  { id:"todo", name:"東堂葵", aff:"呪術高専京都校3年・18歳", role:"薬理・併用と標的切替", fp:"俺", color:"#c084fc", ult:"不義遊戯", ruby:"ブギウギ", pre:"拍手は魂の喝采だ……すり替えられた標的を一瞬で暴き出す！", bio:"京都校の1級術師。明晰な頭脳で作用点のすり替えひっかけを瞬時に見破る。" },
  { id:"kamo", name:"加茂憲紀", aff:"呪術高専京都校3年・18歳", role:"生物・血液と代謝手順", fp:"私", color:"#ef4444", ult:"赤血操術「苅祓」", ruby:"せっけつそうじゅつ　かりばらい", pre:"私は負けるわけにはいかないのだ……生命の歪みを断ち切る！", bio:"礼儀正しく冷静な京都校3年。生体代謝や実効半減期の式を手順どおりに導く。" },
  { id:"miwa", name:"三輪霞", aff:"呪術高専京都校2年・17歳", role:"衛生・統計グラフと生活予防", fp:"私", color:"#67e8f9", ult:"シン・陰流「抜刀」", ruby:"しん・かげりゅう　ばっとう", pre:"私にだって守れる現場があります……一点集中で抜刀します！", bio:"常識人で努力家の京都校2年。がん統計や食中毒予防を生活者目線でわかりやすく整理する。" },
  { id:"hakari", name:"秤金次", aff:"呪術高専東京校3年・18歳", role:"物理・熱力学と分析確率", fp:"俺", color:"#fde047", ult:"領域展開「坐殺博徒」", ruby:"りょういきてんかい　ざさつばくと", pre:"熱くなってきたなぁ……必然の大当たりを引き切ってやるぜ！", bio:"確率と期待値を愛する3年生。熱力学やクロマトグラフィーの勝ち筋を豪快に掴む。" },
  { id:"kashimo", name:"鹿紫雲一", aff:"過去からの受肉術師", role:"物理・化学と電気化学", fp:"俺", color:"#22d3ee", ult:"幻獣琥珀", ruby:"げんじゅうこはく", pre:"滾るぞ……すべての法則を雷光に変えて撃ち抜く！", bio:"雷の呪力を纏う武人。モル伝導率やイオンの挙動、反応速度を電撃のように解き明かす。" },
  { id:"higuruma", name:"日車寛見", aff:"元弁護士の術師・36歳", role:"法規・制度・倫理の審理", fp:"私", color:"#e2e8f0", ult:"領域展開「誅伏賜死」", ruby:"りょういきてんかい　ちゅうぶくしし", pre:"証拠の開示を求めます……すり替えの誤答に有罪を宣告する！", bio:"法と証拠に厳格な元弁護士。薬機法・薬剤師法・個人情報保護法を条文から厳密に裁く。" },
  { id:"takaba", name:"髙羽史彦", aff:"お笑い芸人の術師・35歳", role:"化学・生薬の思い込み検証", fp:"俺", color:"#f472b6", ult:"超人", ruby:"コメディアン", pre:"俺が確信したイメージは現実になるんだよ！ サンキューな！", bio:"前のめりな芸人術師。豪快な勘違いを羂索に訂正されることで、よくあるひっかけを浮き彫りにする。" },
  { id:"choso", name:"脹相", aff:"呪胎九相図長兄", role:"薬剤・血中濃度と毒性防衛", fp:"俺", color:"#dc2626", ult:"赤血操術「穿血」", ruby:"せっけつそうじゅつ　せんけつ", pre:"俺はお兄ちゃんだぞ……禁忌の罠を圧縮した一撃で撃ち抜く！", bio:"弟思いの長兄。併用禁忌による血中濃度急変や乳酸アシドーシスから全力で守る。" },
  { id:"meimei", name:"冥冥", aff:"1級呪術師", role:"病態・実務の費用対効果とリスク査定", fp:"私", color:"#818cf8", ult:"黒鳥操術「神風」", ruby:"こくちょうそうじゅつ　バードストライク", pre:"費用対効果に見合わないリスクは切り捨てるべきよ！", bio:"合理主義の1級術師。医療経済や相互作用リスクを冷徹な損得と根拠で査定する。" },
  { id:"yuki", name:"九十九由基", aff:"特級呪術師", role:"薬理・法規の原因療法", fp:"私", color:"#f59e0b", ult:"星の怒り", ruby:"ボンバイエ", pre:"仮想の質量を乗せるよ……曖昧な解釈ごと一撃で吹き飛ばす！", bio:"原因療法を説く特級術師。薬理の根本機序と社会保障制度の根幹を軽やかに語る。" },
  { id:"geto", name:"夏油傑", aff:"特級呪詛師（百鬼夜行回想）・27歳", role:"実務試練役・前提の破綻検証", fp:"私", color:"#a855f7", ult:"極ノ番「うずまき」", ruby:"ごくのばん　うずまき", pre:"大義なき生半可な判断では、現場の帳は越えられないよ。", bio:"離反後の袈裟姿で百鬼夜行の回想試練に登場。甘い見通しを突き、実務の厳密さを試す。" },
  { id:"toji", name:"伏黒甚爾", aff:"天与呪縛の術師殺し", role:"薬剤試練役・最短の急所看破", fp:"俺", color:"#64748b", ult:"天逆鉾の一閃", ruby:"あまのさかほこのいっせん", pre:"要はそういうことだ……余計な術式ごと急所を断つ。", bio:"呪力ゼロの現実主義者。無駄な修飾を削ぎ落とし、動態と相互作用の急所だけを問う。" },
  { id:"naoya", name:"禪院直哉", aff:"禪院家・特別1級呪術師・27歳", role:"実務試練役・第一選択薬と代替薬の比較", fp:"俺", color:"#eab308", ult:"投射呪法・最高速", ruby:"とうしゃじゅほう　さいこうそく", pre:"一軍と二軍の違い、秒間24コマで刻み込んだるわ！", bio:"尊大な関西弁で薬を格付けしようとする試練役。患者個別の最適選択の重要性を逆照射する。" },
  { id:"sukuna", name:"両面宿儺", aff:"呪いの王・特級", role:"最終試練・特級討伐ボス", fp:"俺", color:"#ef4444", ult:"領域展開「伏魔御廚子」", ruby:"りょういきてんかい　ふくまみずし", pre:"毒か薬か、それを決めるのは量と使い手だ……刻んでやる。", bio:"圧倒的な呪いの王。本編最終話および特級討伐の最高位ボスとして論理の刃を突きつける。" },
  { id:"kenjaku", name:"羂索", aff:"千年の呪詛師", role:"物理化学対峙役・特級討伐ボス", fp:"私", color:"#8b5cf6", ult:"領域展開「胎蔵遍野」", ruby:"りょういきてんかい　たいぞうへんや", pre:"実に興味深いね……千年の知識の重みを受けてごらん。", bio:"歴史と成り立ちから問いを仕掛ける呪詛師。第2章の対峙役および特級討伐ボスを担う。" },
  { id:"mahito", name:"真人", aff:"特級呪霊", role:"生物衛生・薬理試練役・特級討伐ボス", fp:"俺", color:"#60a5fa", ult:"領域展開「自閉円頓裹」", ruby:"りょういきてんかい　じへいえんどんか", pre:"魂の形を変えるみたいに、受容体も細胞も揺さぶってあげるよ！", bio:"人への呪いから生まれた特級呪霊。生体機構のひっかけを仕掛ける試練役・討伐ボス。" },
  { id:"jogo", name:"漏瑚", aff:"大地への畏怖から生まれた特級呪霊", role:"必須試練役・特級討伐ボス", fp:"儂", color:"#f97316", ult:"領域展開「蓋棺鉄囲山」", ruby:"りょういきてんかい　がいかんてっちせん", pre:"偽物は消えて然るべき……灼熱の業火で真偽を測ってくれる！", bio:"誇り高き特級呪霊。第1章の必須結界および特級討伐ボスとして基礎の真偽を厳しく問う。" }
];
const CAST_MAP = Object.fromEntries(CAST.map(c => [c.id, c]));

/* 演習・特級討伐の吹き出しと高専通信の口調。各人の言い方で出す。
   {k}=科目 {b}=区分 {n}=選ぶ数 {boss}=相手の名前 */
const VOICE = {
  gojo: { intro:["{k}の{b}だね。主語と条件だけ見れば一瞬だよ。{n}つ、軽く仕留めちゃって。","はい、{k}の{b}。ひねりはないから、定義の本質が見えてるかで決まるよ。{n}つ選んでね。"],
    ok:"うん、完璧。その調子なら僕の出番もなさそうだね。", ng:"おっと、引っかかったね。どこで条件を取り違えたか、解説で確かめておこう。",
    boss:"{boss}か。まあ、君なら大丈夫。{k}の根拠で急所を撃ち抜いちゃって。", tel:"僕ならまずここを見るよ。" },
  yuji: { intro:["{k}の{b}だ！ 主語と条件をよく見て、{n}つ選ぶぞ！","よし、{k}の{b}だな。焦らず読めば分かるはずだ。{n}つ選ぼうぜ！"],
    ok:"よっしゃ、正解だ！ この勢いで次も行こうぜ！", ng:"くそ、外したか……でもここで覚えれば次は取れる。解説を読もうぜ。",
    boss:"{boss}が相手か！ {k}の根拠をぶつけて、真正面から突破するぞ！", tel:"俺ならここから攻めるぜ。" },
  megumi: { intro:["{k}の{b}だ。主語と条件を切り分けて、{n}つ選べ。","{k}の{b}。選択肢を一つずつ照合すれば崩れない。{n}つだ。"],
    ok:"的確だ。その根拠の束ね方で合っている。", ng:"外れたな。どの条件を見落としたか、解説で確認しておけ。",
    boss:"{boss}が立ち塞がっている。{k}の根拠で急所を突くぞ。", tel:"俺ならここから照合する。" },
  nobara: { intro:["{k}の{b}よ。主語と条件を見極めて、{n}つに釘を打ち込みなさい。","はい、{k}の{b}。迷ったら急所だけ見ればいいの。{n}つ選んで。"],
    ok:"当然でしょ。その調子で次も貫いていくわよ。", ng:"あら、外したの。どこで迷ったか解説で確かめなさい。次は外さないでよ。",
    boss:"{boss}ね。{k}の急所に、迷いなく釘を打ち込むわよ。", tel:"私なら急所はここね。" },
  yuta: { intro:["{k}の{b}です。主語と条件を丁寧に読んで、{n}つ選びましょう。","{k}の{b}ですね。焦らなくて大丈夫です。根拠を確かめて{n}つ選んでください。"],
    ok:"正解です。積み上げてきたものが、きちんと形になっていますね。", ng:"惜しかったですね。解説で根拠を確かめれば、次は選べるようになります。",
    boss:"{boss}が相手ですね。{k}の根拠を刀に乗せて、選び抜きましょう。", tel:"僕ならまずここを確かめます。" },
  maki: { intro:["{k}の{b}だ。理屈より条件だ。主語を見て{n}つ選べ。","{k}の{b}。現場でどう使うか考えれば分かる。{n}つだ。"],
    ok:"いい判断だ。その感覚、現場でも通用する。", ng:"外したか。条件の読み違いだ。解説で斬り分けておけ。",
    boss:"{boss}か。{k}の急所だけ見て、迷いごと斬り抜くぞ。", tel:"私ならここを見る。" },
  toge: { intro:["しゃけ。{k}の{b}、{n}つ。","ツナマヨ。{k}の{b}だ、{n}つ選べって棘が言ってる。"],
    ok:"しゃけ！（正解だって）", ng:"おかか……（外れた。解説で確かめようって）",
    boss:"めんたいこ！（{boss}相手に、{k}の急所を狙えって）", tel:"しゃけ！" },
  panda: { intro:["{k}の{b}だぜ。主語と条件を整理して、{n}つ選んでみな。","よし、{k}の{b}だ。核を切り替えて落ち着いて読めば分かる。{n}つだぜ。"],
    ok:"おう、正解だ！ いい読みだったぜ。", ng:"惜しいな。どこで取り違えたか、解説で一緒に確かめようぜ。",
    boss:"{boss}が相手か。{k}の根拠で、内部から叩き潰すぜ。", tel:"俺ならここから整理するぜ。" },
  nanami: { intro:["{k}の{b}です。主語と条件を事実に即して照合し、{n}つ選んでください。","{k}の{b}ですね。急所は限られています。{n}つ、確実に選んでください。"],
    ok:"的確な判断です。その精度を維持してください。", ng:"外れましたね。誤りの境界を解説で確認しておいてください。残業は避けたいので。",
    boss:"{boss}ですね。{k}の根拠で、7対3の急所を割ってください。", tel:"私なら次の観点で照合します。" },
  shoko: { intro:["{k}の{b}だよ。主語と条件だけ見れば分かる。{n}つ選んで。","はい、{k}の{b}。病態の芯を思い出せば早いよ。{n}つね。"],
    ok:"うん、正解。よく見えてるね。", ng:"外れたか。仕組みから解説で確かめ直そう。死んだら元も子もないからね。",
    boss:"{boss}か。{k}の芯を反転させて暴いてあげて。", tel:"私ならここから見るよ。" },
  utahime: { intro:["{k}の{b}よ。手順を省かず、主語と条件を照合して{n}つ選んで。","{k}の{b}ね。基準と指針を思い出して、{n}つ確実に選んでちょうだい。"],
    ok:"よくできました。その丁寧さが大事なのよ。", ng:"外れたわね。手順のどこを飛ばしたか、解説で確かめ直して。",
    boss:"{boss}が相手よ。{k}の根拠を最大限まで高めて、{n}つ選び抜いて。", tel:"私なら手順どおり、ここから照合するわ。" },
  kusakabe: { intro:["{k}の{b}だ。基本の手順どおり読めば当たる。{n}つ選べ。","{k}の{b}か。定石を思い出せば十分だ。{n}つだぞ。"],
    ok:"おう、正解だ。基本ができてる証拠だな。", ng:"外したか。定石の確認不足だ。解説で手順をなぞり直せ。",
    boss:"{boss}か。{k}の基本手順で、自動で迎撃してやれ。", tel:"俺なら定石はここだな。" },
  ijichi: { intro:["{k}の{b}です。主語と条件をご確認のうえ、{n}つお選びください。","{k}の{b}ですね。規定どおりに照合すれば大丈夫です。{n}つです。"],
    ok:"正解です。手続きも判断も、申し分ありません。", ng:"外れてしまいましたね。解説で要件を再確認しておきましょう。",
    boss:"{boss}が相手です。{k}の根拠で、規律を守り抜いてください。", tel:"私なら要件はここを確認します。" },
  ino: { intro:["{k}の{b}だ！ 主語と条件をまっすぐ読んで、{n}つ選ぼうぜ！","よし、{k}の{b}だな。七海サンならどう見るか考えて、{n}つ選ぶぞ！"],
    ok:"正解だ！ 半端じゃねえ読みだったぜ！", ng:"くっ、外したか。解説で確かめて、次こそ決めるぞ！",
    boss:"{boss}が相手か！ {k}の根拠で、真っ直ぐ撃ち抜くぞ！", tel:"俺ならここから攻めるぜ！" },
  haibara: { intro:["{k}の{b}です！ 主語と条件を全力で読んで、{n}つ選びましょう！","{k}の{b}ですね。真っ直ぐ向き合えば分かります。{n}つです！"],
    ok:"正解です！ 全力でぶつかった甲斐がありましたね！", ng:"外れました……でも大丈夫です。解説で確かめて、次に生かしましょう！",
    boss:"{boss}が相手です。{k}の根拠で、真っ直ぐな一撃を決めましょう！", tel:"俺ならここを全力で見ます！" },
  todo: { intro:["{k}の{b}だ、ブラザー。主語と条件の魂を見極め、{n}つ選べ！","{k}の{b}か。標的のすり替えに惑わされるな。{n}つだ、ブラザー！"],
    ok:"見事だ、ブラザー！ 魂の喝采に値する判断だ！", ng:"外したか、ブラザー。だがその悔しさが次の一手になる。解説で標的を見直せ！",
    boss:"{boss}か。拍手は魂の喝采だ。{k}の根拠で標的を暴き出せ、ブラザー！", tel:"俺なら標的はここだ、ブラザー。" },
  kamo: { intro:["{k}の{b}だ。主語と条件を手順どおりに照合し、{n}つ選ぶのだ。","{k}の{b}か。式と定義を導けば答えは定まる。{n}つだ。"],
    ok:"見事だ。その手順に乱れはない。", ng:"外れたか。導きのどこで逸れたか、解説で確かめるのだ。",
    boss:"{boss}が相手か。{k}の根拠で、生命の歪みを断ち切るのだ。", tel:"私なら手順はここからだ。" },
  miwa: { intro:["{k}の{b}です。主語と条件を落ち着いて読んで、{n}つ選んでください。","{k}の{b}ですね。生活の場面を思い浮かべると分かりやすいです。{n}つです。"],
    ok:"正解です！ 私もほっとしました。", ng:"外れてしまいましたね。解説で確かめれば、次は大丈夫ですよ。",
    boss:"{boss}が相手です。{k}の根拠で、一点集中で選び抜いてください。", tel:"私ならここから見ますね。" },
  hakari: { intro:["{k}の{b}か。熱くなってきたなぁ。主語と条件の確率を読み切って、{n}つ引いてみな。","{k}の{b}だ。期待値の高い選択肢だけが残る盤面だぜ。{n}つ、熱く選べよ。"],
    ok:"大当たりだ。熱い読みだったぜ。その熱、次も持ってこいよ。", ng:"外れか。まあ、確率の波はそういうもんだ。解説で盤面を読み直して、次で引くぜ。",
    boss:"{boss}が相手か。熱くなってきたなぁ。{k}の根拠で、必然の大当たりを引き切ってやれ。", tel:"俺なら勝ち筋はここだな。" },
  kashimo: { intro:["{k}の{b}だ。主語と条件を見極め、{n}つ選ぶんだろうが！","{k}の{b}か。法則は単純だ。{n}つ、電撃のように決めろ。"],
    ok:"滾るな。正解だ。その勢い、悪くない。", ng:"外したか。法則の読み違いだ。解説で確かめ直せ。",
    boss:"{boss}が相手か。滾るぞ。{k}の法則を雷光に変えて撃ち抜け！", tel:"俺ならここを撃つ。" },
  higuruma: { intro:["{k}の{b}です。主語と条件という証拠を照合し、{n}つ選んでください。","{k}の{b}ですね。条文と定義に照らせば結論は定まります。{n}つです。"],
    ok:"正解です。証拠の照合が正確でした。", ng:"外れましたね。どの証拠を読み違えたか、解説で審理し直してください。",
    boss:"{boss}が相手です。{k}の根拠という証拠で、すり替えの誤答に有罪を宣告してください。", tel:"私なら証拠はここを確認します。" },
  takaba: { intro:["{k}の{b}だ！ 主語と条件をイメージして、{n}つ選ぶんだよ！ サンキューな！","よし、{k}の{b}だ。俺の確信したイメージは現実になる。{n}つ選ぼうぜ！"],
    ok:"正解だ！ イメージ通りだったな。サンキューな！", ng:"外したか。でもその勘違い、解説で笑い話に変えようぜ。",
    boss:"{boss}が相手か！ {k}の根拠をイメージして、現実に変えてやるんだよ！", tel:"俺のイメージではここだな！" },
  choso: { intro:["{k}の{b}だ。主語と条件を守り抜くように読んで、{n}つ選べ。","{k}の{b}か。禁忌の罠に気をつけて、{n}つ選ぶんだぞ。"],
    ok:"正解だ。よく守り抜いた。俺はお兄ちゃんだぞ、誇らしい。", ng:"外したか……だが弟を守るためなら何度でも立て直す。解説を確かめろ。",
    boss:"{boss}が相手か。{k}の根拠を圧縮した一撃で、禁忌の罠ごと撃ち抜くぞ。", tel:"俺なら守るべき急所はここだ。" },
  meimei: { intro:["{k}の{b}ね。主語と条件の損得を見極めて、{n}つ選んでちょうだい。","{k}の{b}よ。リスクに見合う選択肢だけ残せばいいの。{n}つね。"],
    ok:"正解よ。費用対効果の高い判断だったわ。", ng:"外れたわね。査定の甘さよ。解説でリスクを洗い直してちょうだい。",
    boss:"{boss}が相手ね。{k}の根拠で、見合わないリスクは切り捨ててちょうだい。", tel:"私なら査定の要点はここね。" },
  yuki: { intro:["{k}の{b}だよ。主語と条件の根本を見れば早い。{n}つ選んで。","はい、{k}の{b}。原因から考えれば迷わないよ。{n}つね。"],
    ok:"正解。根本が見えてるね、その調子。", ng:"外れたか。表層で選んだね。解説で原因から確かめ直そう。",
    boss:"{boss}か。{k}の根本機序に質量を乗せて、曖昧な解釈ごと吹き飛ばして。", tel:"私なら根本はここだよ。" },
  geto: { intro:["{k}の{b}だよ。主語と条件の前提を疑って、{n}つ選んでごらん。","{k}の{b}か。大義なき判断では帳は越えられない。{n}つ、厳密にね。"],
    ok:"正解だよ。前提を見抜く目が育ってきたね。", ng:"外れたね。甘い見通しだったかな。解説で前提を確かめ直してごらん。",
    boss:"{boss}が相手か。{k}の根拠で、生半可な判断を越えてごらん。", tel:"私なら前提はここを疑うよ。" },
  toji: { intro:["{k}の{b}だ。要は主語と条件だけだ。{n}つ選べ。","{k}の{b}か。余計な修飾を削れば答えは残る。{n}つだ。"],
    ok:"正解だ。要はそういうことだ。", ng:"外したな。余計なものに目を取られた。解説で急所だけ確かめろ。",
    boss:"{boss}か。{k}の急所だけ断てばいい。余計な術式はいらねえ。", tel:"要はここだ。" },
  naoya: { intro:["{k}の{b}や。主語と条件で一軍と二軍を分けて、{n}つ選んだらええ。","{k}の{b}か。格の違いは秒で分かるはずや。{n}つ選んでみ。"],
    ok:"正解や。一軍の読みやったな。", ng:"外したな。二軍の読みや。解説で格の違いを刻み直し。",
    boss:"{boss}が相手か。{k}の根拠で、一軍と二軍の違いを刻み込んだれ。", tel:"俺なら格の違いはここや。" },
  sukuna: { intro:["{k}の{b}か。主語と条件を見極め、{n}つ選んでみせよ。","{k}の{b}だ。毒か薬かは量と使い手で決まる。{n}つ選べ。"],
    ok:"正解だ。その判断、少しは楽しませてくれる。", ng:"外したか。つまらん。解説で刃を研ぎ直してこい。",
    boss:"{boss}か。{k}の根拠で刻んでみせよ。俺を退屈させるな。", tel:"俺なら急所はここだ。" },
  kenjaku: { intro:["{k}の{b}だね。主語と条件の成り立ちを辿って、{n}つ選んでごらん。","{k}の{b}か。実に興味深い問いだね。{n}つ、知識の重みで選んでごらん。"],
    ok:"正解だね。千年の知識にも届く読みだったよ。", ng:"外れたね。成り立ちを辿り直せば、次は見えてくるよ。解説をどうぞ。",
    boss:"{boss}が相手か。{k}の根拠で、千年の知識の重みを受け止めてごらん。", tel:"私なら成り立ちはここだね。" },
  mahito: { intro:["{k}の{b}だよ。主語と条件の形をよく見て、{n}つ選んであげる。","{k}の{b}か。魂の形みたいに、条件で答えも変わるんだ。{n}つ選んでごらん。"],
    ok:"正解だね。形の見分けが上手くなったじゃないか。", ng:"外れたね。形を取り違えたんだ。解説で揺さぶり直してあげるよ。",
    boss:"{boss}が相手か。{k}の根拠で、受容体も細胞も揺さぶってあげて。", tel:"俺なら形の急所はここだよ。" },
  jogo: { intro:["{k}の{b}じゃ。主語と条件で真偽を測り、{n}つ選ぶのじゃ。","{k}の{b}か。偽物は消えて然るべき。{n}つ、灼熱の目で選べ。"],
    ok:"正解じゃ。真偽を見分ける目、なかなかのものじゃ。", ng:"外したか。偽物に惑わされたのう。解説で真偽を測り直すのじゃ。",
    boss:"{boss}が相手か。{k}の根拠で、灼熱の業火で真偽を測ってくれるわ。", tel:"儂なら真偽の境はここじゃ。" }
};
function voiceLine(spk, kind, q, bossName) {
  const v = VOICE[spk.id] || VOICE.gojo;
  let s = v[kind];
  if (Array.isArray(s)) s = s[((q ? q.q : 0) + state.qIdx) % s.length];
  return String(s || "")
    .replace("{k}", (q && (q.kamoku || q.kamoku7)) || "")
    .replace("{b}", (q && q.kubun) || "")
    .replace("{n}", q ? effectiveNeed(q) : 1)
    .replace("{boss}", bossName || "");
}

const CHAPTER_META = [
  { num:1, id:"ch1", label:"第1章", title:"必須の結界", sub:"必須　7科目基礎横断（3話・21問）", bg:"assets/bg/bg_tactics.webp?v=20261217b", guides:["gojo","yuji","megumi","nobara"], eps:[
    { id:"ep1_1", num:"第1話", title:"夜間作戦室と基礎の秤", summary:"二液相の密度比、吸光度と透過率、予防の3段階と受容体の基本を固める。" },
    { id:"ep1_2", num:"第2話", title:"麻酔と輸送の境界線", summary:"麻酔薬、P-糖タンパク質の模式図、初回通過効果、弁膜症と妊娠糖尿病を攻略する。" },
    { id:"ep1_3", num:"第3話", title:"綱領の誓いと領域の完成", summary:"ベロ毒素の合併症、薬局管理者と薬害史、抗菌薬の狭域化と多職種連携を制覇する。" }
  ]},
  { num:2, id:"ch2", label:"第2章", title:"物理・化学の術式解析", sub:"理論・実践　物理・化学・生薬（3話・21問）", bg:"assets/bg/bg_lab.webp?v=20261217b", guides:["kashimo","hakari","takaba","kenjaku"], eps:[
    { id:"ep2_1", num:"第1話", title:"反応速度と錯体の火花", summary:"ドネペジル構造図、反応次数と半減期、モル伝導率、二段階滴定とシスプラチンを撃破する。" },
    { id:"ep2_2", num:"第2話", title:"光と磁場とすべる仮説", summary:"MRIのゼーマン分裂、レボフロキサシンのキラルスイッチ、生薬、熱力学と放射平衡を攻略する。" },
    { id:"ep2_3", num:"第3話", title:"放射平衡と分離の賭け", summary:"原子吸光、逆相HPLC、分子間力と状態関数、光学・GC・E2反応を制して領域を展開する。" }
  ]},
  { num:3, id:"ch3", label:"第3章", title:"生命と環境の帳", sub:"理論・実践　生物・衛生（3話・21問）", bg:"assets/bg/bg_courtyard.webp?v=20261217b", guides:["toge","panda","kamo","miwa"], eps:[
    { id:"ep3_1", num:"第1話", title:"代謝と免疫の合言葉", summary:"肝代謝と血圧ホルモン、炎症性サイトカイン、細菌とRNA・遺伝子改変マウスを攻略する。" },
    { id:"ep3_2", num:"第2話", title:"統計の推移と食の防衛線", summary:"がん年齢調整死亡率と死亡リスク要因の図問題、トクホ、食中毒、芽胞消毒と室内環境を攻略する。" },
    { id:"ep3_3", num:"第3話", title:"生活環境と呪言の一喝", summary:"フレイル、喫煙の酵素誘導、実効半減期、一酸化炭素、結核菌とビタミン欠乏を完全制覇する。" }
  ]},
  { num:4, id:"ch4", label:"第4章", title:"薬理の呪力回路", sub:"理論　薬理・作用機序（3話・21問）", bg:"assets/bg/bg_shibuya_night.webp?v=20261217b", guides:["nanami","ino","todo","yuki"], eps:[
    { id:"ep4_1", num:"第1話", title:"神経伝達と定時の規律", summary:"ムスカリン受容体、筋弛緩薬、気分安定薬、片頭痛、鼻炎、骨粗鬆症と狭心症を整理する。" },
    { id:"ep4_2", num:"第2話", title:"凝固と代謝の共鳴思考", summary:"抗凝固薬、消化性潰瘍、糖尿病、ホルモン関連薬、抗菌薬、抗悪性腫瘍薬と情報伝達系を攻略する。" },
    { id:"ep4_3", num:"第3話", title:"麻酔・循環と十劃の急所", summary:"自律神経、吸入麻酔薬の分配係数、抗てんかん薬、抗アレルギー薬、心不全・高血圧・抗血小板薬を制覇する。" }
  ]},
  { num:5, id:"ch5", label:"第5章", title:"製剤と動態の領域", sub:"理論・実践　薬剤・動態・DDS（3話・21問）", bg:"assets/bg/bg_lab.webp?v=20261217b", guides:["megumi","choso","kusakabe","toji"], eps:[
    { id:"ep5_1", num:"第1話", title:"血中濃度と血縁の守り", summary:"アルブミン結合プロット図、血液脳関門、クリアランス計算、併用急落とADC製剤を突破する。" },
    { id:"ep5_2", num:"第2話", title:"溶解と吸入の基本手技", summary:"小児用細粒の同等性、GFR比較、CYP1A2・3A4阻害、溶解度改善、nab製剤と吸入剤を斬る。" },
    { id:"ep5_3", num:"第3話", title:"代謝多型と影の領域", summary:"胃排出速度、分布容積、遺伝子多型、非撹拌水層、TDM、PEGリポソームとPLGA徐放製剤を制覇する。" }
  ]},
  { num:6, id:"ch6", label:"第6章", title:"病態と治療の反転", sub:"理論・実践　病態・薬物治療（3話・21問）", bg:"assets/bg/bg_hospital.webp?v=20261217b", guides:["shoko","utahime","meimei","haibara"], eps:[
    { id:"ep6_1", num:"第1話", title:"心拍とホルモンの鑑別", summary:"双極性障害、鼻炎、狭心症、敗血症性DIC、心房細動、バセドウ病とTNM分類を攻略する。" },
    { id:"ep6_2", num:"第2話", title:"遠い日の回想と根拠の階層", summary:"高専医務室の回想でメタアナリシス、術後せん妄、腎性貧血、食後高血糖、過活動膀胱、クローン病と褥瘡を学ぶ。" },
    { id:"ep6_3", num:"第3話", title:"救援療法と反転のメス", summary:"大量MTX療法、両心不全、糖尿病性腎症、溶連菌咽頭炎、アトピー、DIHS、腫瘍マーカーを完封する。" }
  ]},
  { num:7, id:"ch7", label:"第7章", title:"掟と審判の法廷", sub:"理論・実践　法規・制度・倫理（3話・21問）", bg:"assets/bg/bg_court.webp?v=20261217b", guides:["higuruma","ijichi","yuji","yuki"], eps:[
    { id:"ep7_1", num:"第1話", title:"倫理の宣言と責任の所在", summary:"ヘルシンキ宣言、法的責任、医療計画、医薬部外品、非臨床試験、総括製造販売責任者と毒劇法を審理する。" },
    { id:"ep7_2", num:"第2話", title:"保険の原則と疑義の根拠", summary:"公費負担医療、公的医療保険、疑義照会、フォローアップ、検査薬販売、再審査と劇薬貯蔵を攻略する。" },
    { id:"ep7_3", num:"第3話", title:"免許の規律と誅伏の審判", summary:"麻薬小売業者間譲渡、調剤基本料、行政処分、個人情報の例外提供、再生医療等製品、管理者義務と劇薬規制を制覇する。" }
  ]},
  { num:8, id:"ch8", label:"第8章", title:"臨床実務の総力戦", sub:"実践　調剤・服薬指導・緊急対応（3話・21問）", bg:"assets/bg/bg_hospital.webp?v=20261217b", guides:["yuta","maki","meimei","sukuna"], eps:[
    { id:"ep8_1", num:"第1話", title:"百鬼夜行の記憶と検査前管理", summary:"痛風発作、パリペリドン徐放錠、心筋シンチ前休薬、内視鏡・MRI前処置、腎機能低下時スイッチとGERD指導を突破する。" },
    { id:"ep8_2", num:"第2話", title:"第一選択の格付けと現場の判断", summary:"運転手の抗ヒスタミン薬、防風通聖散、COPD吸入、点眼防腐剤、CYP2D6相互作用、胆石疝痛とVCM評価を攻略する。" },
    { id:"ep8_3", num:"第3話", title:"緊急中和と真贋の領域", summary:"トクホ制度、ノロ消毒、ビスホスホネート指導、熱中症予防、レボドパ相互作用、薬剤性腎障害とダビガトラン中和剤を制覇する。" }
  ]}
];

const KAMOKU7_LIST = ["物理・化学・生物","衛生","薬理","薬剤","病態・薬物治療","法規・制度・倫理","実務"];
const SUBJECT_GUIDE_MAP = {
  "物理・化学・生物": ["kashimo","hakari","takaba","kamo"],
  "物理": ["kashimo","hakari","gojo"],
  "化学": ["takaba","kenjaku","kashimo"],
  "生物": ["kamo","panda","toge"],
  "衛生": ["miwa","panda","toge"],
  "薬理": ["nanami","ino","todo","yuki"],
  "薬剤": ["megumi","choso","kusakabe"],
  "病態・薬物治療": ["shoko","utahime","meimei"],
  "病態": ["shoko","utahime"],
  "法規・制度・倫理": ["higuruma","ijichi","yuji"],
  "法規": ["higuruma","ijichi"],
  "実務": ["yuta","maki","nobara"]
};

/* ==========================================================================
   2. PORTRAIT & IMAGE HELPERS (With Fallback SVG so Images Never Break)
   ========================================================================== */
const FALLBACK_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="450" height="768" viewBox="0 0 450 768"><rect width="450" height="768" fill="#0f172a"/><circle cx="225" cy="250" r="88" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/><path d="M95 680 C95 490 355 490 355 680 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/></svg>'
);
function getPortraitPath(cid, mood) {
  const c = CAST_MAP[cid] || CAST[0];
  const m = (mood === "smile" || mood === "tense" || mood === "normal") ? mood : "normal";
  return `assets/chara/${c.id}_${m}.webp?v=20261217b`;
}
function getProblemImgPath(imgField) {
  if (!imgField) return "";
  return imgField + "?v=20261217b";
}
function questionFigHtml(q) {
  const imgs = (Array.isArray(q.imgs) && q.imgs.length) ? q.imgs : (q.img ? [q.img] : []);
  if (!imgs.length && !q.figText) return "";
  const imgHtml = imgs.map(p => `<img src="${esc(getProblemImgPath(p))}" alt="問題の図" class="zoomable-fig">`).join("");
  return `<div class="q-fig">${imgHtml}${q.figText ? `<div class="q-fig-text">${esc(q.figText)}</div>` : ""}</div>`;
}
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

/* ==========================================================================
   3. TOAST NOTIFICATION (Zero alert/confirm dialogs)
   ========================================================================== */
let toastTimer = null;
function showToast(msg, isErr) {
  const el = document.getElementById("toastBox");
  if (!el) return;
  el.textContent = msg;
  el.className = isErr ? "toast-box err" : "toast-box";
  el.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3400);
}

/* ==========================================================================
   4. SAVE STATE (localStorage with safe fallback & JSON import/export)
   ========================================================================== */
const SAVE_KEY = "kokushi_kaisen_v1_save";
function defaultSave() {
  return {
    layout: "auto",
    bgmOn: false,
    bgmVol: 0.7,
    seOn: true,
    ultMode: "full",
    exStoryOn: true,
    exRange: "focus", // 'focus' (107-111) | 'all' (102-111) | 'extra' (102-106)
    qStats: {},       // qid -> { ok:0, ng:0, lastOk:bool }
    retryQueue: {},   // qid -> true (auto-added on wrong, auto-removed on correct)
    starred: {},      // qid -> true
    life: {},         // scopeKey -> { tel:bool, f50:bool, aud:bool, ult:bool }
    ultSeen: {},      // techName -> true (2nd time shortens buildup per 20-5)
    epStatus: {},     // epId -> 'doing' | 'done'
    epLastScore: {},  // epId -> { ok, total }
    epBookmark: {},   // epId -> { beatIdx, lineIdx, qSubIdx, qIdx, correctCount, answeredIds }
    exLastScore: {},  // scopeId -> { ok, total }
    bossLastScore: null,
    recentRuns: [],   // last 3 runs [{ ts, mode, results:[{id, ok, usedLife}] }]
    mockHistory: [],  // [{ ts, label, kai, score, full, pass, details }]
    seibunDeck: {},   // qid -> 'ok' | 'rev'
    tfWrong: {}       // cardKey (qid#cnum) -> true
  };
}
let save = defaultSave();
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      save = Object.assign(defaultSave(), parsed);
    }
  } catch (e) {}
}
function persist() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch (e) {}
}
loadSave();

function applyLayout() {
  const mode = save.layout || "auto";
  const isTab = mode === "tablet" || (mode === "auto" && window.innerWidth >= 768 && window.innerWidth >= window.innerHeight);
  document.body.classList.toggle("is-tablet", isTab);
  document.body.classList.toggle("is-mobile", !isTab);
  document.querySelectorAll("[data-set-layout]").forEach(b => {
    b.classList.toggle("on", b.dataset.setLayout === mode);
  });
  document.querySelectorAll("[data-set-se]").forEach(b => {
    b.classList.toggle("on", (b.dataset.setSe === "on") === (save.seOn !== false));
  });
  document.querySelectorAll("[data-set-ult]").forEach(b => {
    b.classList.toggle("on", b.dataset.setUlt === (save.ultMode || "full"));
  });
}
window.addEventListener("resize", applyLayout);

/* ==========================================================================
   5. SYNTHESIZED WEB AUDIO BGM & SOUND EFFECTS
   ========================================================================== */
let audioCtx = null, bgmGainMaster = null;
const BGM_TRACKS = {
  title: "assets/bgm/bgm_title.mp3?v=20261221a",
  story: "assets/bgm/bgm_story.mp3?v=20261221a",
  battle: "assets/bgm/bgm_battle.mp3?v=20261221a"
};
let bgmAudio = null, bgmScene = null;
function bgmVolume() {
  const v = Number(save.bgmVol);
  return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.7;
}
function currentBgmScene() {
  const cur = (typeof viewStack !== "undefined" && viewStack[viewStack.length - 1]) || { name: "title" };
  if (cur.name === "drillPlay") return "battle";
  if (cur.name === "play") {
    if (typeof state !== "undefined" && state.phase === "scene" && state.mode === "story") return "story";
    return "battle";
  }
  return "title";
}
function updateBgmScene() {
  const scene = currentBgmScene();
  if (scene === bgmScene && bgmAudio) {
    if (save.bgmOn && bgmAudio.paused) bgmAudio.play().catch(() => {});
    return;
  }
  bgmScene = scene;
  if (bgmAudio) { bgmAudio.pause(); }
  bgmAudio = new Audio(BGM_TRACKS[scene]);
  bgmAudio.loop = true;
  bgmAudio.preload = "auto";
  bgmAudio.volume = bgmVolume();
  if (save.bgmOn) bgmAudio.play().catch(() => {});
}
function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      audioCtx = new AC();
      bgmGainMaster = audioCtx.createGain();
      bgmGainMaster.gain.value = 1.0;
      bgmGainMaster.connect(audioCtx.destination);
    }
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
}
function playNote(freq, dur, vol, wave) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = wave || "triangle";
  osc.frequency.setValueAtTime(freq, now);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(vol, now + 0.04);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(g);
  g.connect(bgmGainMaster || audioCtx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.04);
}
function startBgmLoop() {
  ensureAudio();
  bgmScene = null;
  updateBgmScene();
}
function stopBgmLoop() {
  if (bgmAudio) bgmAudio.pause();
}
function syncBgmBtn() {
  const b = document.getElementById("btnBgm");
  if (!b) return;
  b.textContent = save.bgmOn ? "BGM ON" : "BGM OFF";
  b.setAttribute("aria-pressed", save.bgmOn ? "true" : "false");
  b.classList.toggle("active-on", !!save.bgmOn);
}
function playSe(kind) {
  if (save.seOn === false) return;
  if (!save.bgmOn && !audioCtx) ensureAudio();
  if (!audioCtx) return;
  if (kind === "ok") {
    playNote(523.25, 0.14, 0.07, "sine");
    setTimeout(() => playNote(659.25, 0.22, 0.08, "sine"), 90);
  } else if (kind === "ng") {
    playNote(185.0, 0.25, 0.07, "sawtooth");
  } else if (kind === "charge") {
    playNote(130.81, 0.45, 0.08, "sine");
  } else if (kind === "slam") {
    playNote(110.0, 0.12, 0.09, "square");
  } else if (kind === "burst") {
    playNote(98.0, 0.5, 0.11, "sawtooth");
    playNote(392.0, 0.38, 0.07, "triangle");
  }
}
document.addEventListener("pointerdown", () => {
  if (save.bgmOn) startBgmLoop();
}, { once: true });

/* ==========================================================================
   6. DATA LOADING (Startup reads ONLY 国試廻戦_索引.json; Kai & Story via fetch)
   ========================================================================== */
let INDEX_LOADED = false;
let SCORING_BY_KAI = {};
let INDEX_ROWS = [];      // [{ id, kai, q, kubun, kamoku7, focus, ansType, need, hasStem, hasChoices }]
let INDEX_BY_ID = {};
const KAI_CACHE = new Map();   // kai (number) -> { kai, scoring, questions }
const Q_MAP = {};              // qid -> full question object
const STORY_CACHE = new Map(); // chNum (1..8) -> chapter object

async function loadIndexOnly() {
  if (INDEX_LOADED) return true;
  try {
    const res = await fetch("data/index.json?v=20261217b");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    SCORING_BY_KAI = data.scoring || {};
    const cols = data.cols || [];
    const ci = name => cols.indexOf(name);
    const iId = ci("id"), iKai = ci("回"), iQ = ci("問"), iKubun = ci("区分"),
          iKam = ci("科目"), iFoc = ci("重点"), iAt = ci("正答の扱い"),
          iNeed = ci("選ぶ数"), iStem = ci("問題文あり"), iCh = ci("原文の選択肢あり");
    INDEX_ROWS = (data.rows || []).map(r => {
      const obj = {
        id: r[iId],
        kai: Number(r[iKai]),
        q: Number(r[iQ]),
        kubun: r[iKubun],
        kamoku7: r[iKam] || "",
        focus: Number(r[iFoc]) === 1,
        ansType: r[iAt] || "通常",
        need: r[iNeed] == null ? null : Number(r[iNeed]),
        hasStem: Number(r[iStem]) === 1,
        hasChoices: Number(r[iCh]) === 1
      };
      INDEX_BY_ID[obj.id] = obj;
      return obj;
    });
    INDEX_LOADED = true;
    return true;
  } catch (err) {
    showToast("索引の読み込みに失敗しました。再試行してください。", true);
    return false;
  }
}

async function ensureKaiLoaded(kaiList) {
  const unique = [...new Set(kaiList.map(Number).filter(k => k >= 102 && k <= 111))];
  const missing = unique.filter(k => !KAI_CACHE.has(k));
  if (!missing.length) return true;
  try {
    await Promise.all(missing.map(async kai => {
      const url = `data/kai-${kai}.json?v=20261217b`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`第${kai}回 HTTP ${res.status}`);
      const d = await res.json();
      KAI_CACHE.set(kai, d);
      (d.questions || []).forEach(q => { Q_MAP[q.id] = q; });
    }));
    return true;
  } catch (err) {
    showToast("問題データの読み込みに失敗しました。再試行してください。", true);
    return false;
  }
}

async function ensureStoryLoaded(chNum) {
  if (STORY_CACHE.has(chNum)) return STORY_CACHE.get(chNum);
  try {
    const res = await fetch(`story/chapter-${chNum}.json?v=20261217c`);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const ch = await res.json();
    STORY_CACHE.set(chNum, ch);
    return ch;
  } catch (err) {
    showToast(`第${chNum}章の物語データの読み込みに失敗しました。`, true);
    return null;
  }
}

/* ==========================================================================
   7. PLAYABILITY, MISSING-FIGURE GUARD & GRADING ENGINE
   ========================================================================== */
const MISSING_FIG_STEM_RE = /(下図|次の図|以下の図|左図|右図|図は|図を|図の|図から|図中|図に示|図で示|断面図|図\s*[1-9１-９]|写真|模式図|スキーム|次の化学構造|下の化学構造|以下の化学構造|次の構造|下の構造|以下の構造|構造式を|構造式で|構造式は|の構造式|構造を示す|次のグラフ|下のグラフ|以下のグラフ|グラフは|グラフの|ア[〜～]ウのグラフ)/;
const MISSING_FIG_CHOICE_RE = /(図\s*[A-ZＡ-Ｚ1-9１-９ア-ン]|下図|右図|左図|次の図|写真)/;

function needsMissingFigure(q) {
  if (!q) return true;
  if (q.img || (q.figText && String(q.figText).trim() !== "")) return false;
  const choices = Array.isArray(q.choices) ? q.choices : [];
  if (q.choiceFig || choices.some(c => {
    const t = String(c || "").trim();
    return t === "" || t === "（図）" || t === "(図)" || MISSING_FIG_CHOICE_RE.test(t);
  })) return true;
  const stem = String(q.stem || "");
  if (MISSING_FIG_STEM_RE.test(stem)) return true;
  const tm = stem.match(/(下表|次の表|以下の表|表は各シグナル)/);
  if (tm) {
    const after = stem.slice(tm.index);
    if (!after.includes("\n") && after.length < 160) return true;
  }
  return false;
}

function isQuizPlayable(q) {
  if (!q || !q.stem || String(q.stem).trim() === "") return false;
  if (!Array.isArray(q.choices) || q.choices.length === 0) return false;
  if (q.nopt && q.choices.length !== q.nopt) return false;
  if (needsMissingFigure(q)) return false;
  return true;
}

function effectiveNeed(q) {
  if (!q) return 1;
  if (typeof q.need === "number" && q.need > 0) return q.need;
  if (q.ansType === "いずれか" && typeof q.anyOf === "number" && q.anyOf > 0) return q.anyOf;
  const m = String(q.stem || "").match(/([1-4１-４])\s*つ\s*選[べび]/);
  if (m) {
    const d = m[1].replace(/[１-４]/g, ch => String(ch.charCodeAt(0) - 0xFEE0));
    return Number(d) || 1;
  }
  return 1;
}

// Section 4 Grading Rules (NEVER uses exp.seibun.ok)
function judgeQuestion(q, selectedArr) {
  const sel = (selectedArr || []).slice().sort((a, b) => a - b);
  if (!q) return { ok: false, excluded: false };
  if (q.ansType === "採点除外") {
    return { ok: true, excluded: true };
  }
  if (q.ansType === "全員正解") {
    return { ok: sel.length >= 1, excluded: false };
  }
  const ans = (q.ans || []).slice().sort((a, b) => a - b);
  if (q.ansType === "いずれか") {
    const k = q.anyOf || q.need || 1;
    const ok = sel.length === k && sel.every(n => ans.includes(n));
    return { ok, excluded: false };
  }
  // 通常
  const ok = sel.length === ans.length && sel.every((v, i) => v === ans[i]);
  return { ok, excluded: false };
}

function formatSourceLabel(q) {
  return `第${q.kai}回 問${q.q}（${q.kubun}）`;
}

function pickGuideForQuestion(q, idxHint) {
  const k = (q && (q.kamoku || q.kamoku7)) || "実務";
  const pool = SUBJECT_GUIDE_MAP[k] || SUBJECT_GUIDE_MAP[q.kamoku7] || ["gojo","megumi","nobara","yuta"];
  const cid = pool[(q.q + (idxHint || 0)) % pool.length];
  return CAST_MAP[cid] || CAST[0];
}

/* ==========================================================================
   8. QUESTION-SPECIFIC LIFELINES & 5-BEAT ULTIMATE ENGINE
   ========================================================================== */
function stripAnswerLeak(txt, q) {
  let s = String(txt || "")
    .replace(/\uFF1A/g, " ")
    // Remove quoted strings containing choice numbers or grading exceptions
    .replace(/「[^」]*(?:いずれか\s*[1-8１-８]?\s*つ|公式(?:正答|解答|発表)|採点(?:除外|対象|配慮|上?の配慮)|全員正解|解なし|複数(?:正答|正解|解答)|選択肢\s*[1-8１-８]|[1-8１-８]\s*[,、・とや]\s*[1-8１-８])[^」]*」/g, "")
    // Remove parentheticals containing choice numbers,正/誤 markers, grading exceptions, or answer declarations
    .replace(/[（(][^）)]*(?:選択肢\s*[1-8１-８]|いずれか\s*[1-8１-８]?\s*つ|公式(?:正答|解答|発表)|採点(?:除外|対象|配慮|上?の配慮)|全員正解|解なし|判定変更|複数(?:正答|正解|解答)|[1-8１-８]\s*[,、・とや]\s*[1-8１-８]|が\s*(?:正解|正答|正しい)|正しいのは)[）)]/g, "")
    .replace(/[（(]\s*(?:選択肢\s*[1-8１-８]\s*)?(?:正|誤|正解|誤り|正答)\s*[）)]/g, "")
    .replace(/[（(]\s*[1-8１-８](?:\s*[,、・とや〜～]\s*[1-8１-８])*\s*[）)]/g, "");

  // Split by sentences/lines and drop sentences describing grading exceptions, answer-number specs, or declaring which option/drug is correct
  const dropRe = /(?:公式(?:正答|解答|発表)|採点(?:除外|対象|配慮|上?の配慮)|全員正解|複数(?:正答|正解|解答)|解なし|不適切問題|正誤表|判定変更|正答上の特例|いずれか\s*[1-8１-８]?\s*つ(?:選択|選べ|で正|が正|を正)|正答は|正解は|正解となる選択肢|(?:が|の\s*[1-8１-８]?\s*つが)\s*(?:正解|正答)(?:となる|である|だ|です)?|正しいのは|正しい記述は|が正しい[。.\n]?$|選択肢中の[^。.\n]*(?:が正解|が正答|が該当|が正しい|を選ぶ))/;
  const parts = s.split(/(?<=[。\n])/).map(seg => seg.trim()).filter(Boolean).filter(seg => !dropRe.test(seg));
  s = parts.join(" ");

  s = s
    // Remove step/bullet prefixes like "1. 選択肢1" or "* 選択肢2"
    .replace(/(?:^|\s)[*・•]?\s*(?:[1-9]\.\s*)?選択肢\s*[1-8１-８](?:\s*[,、・とや〜～]\s*(?:選択肢\s*)?[1-8１-８])*\s*/g, " ")
    // Remove residual choice number phrases
    .replace(/選択肢\s*[1-8１-８](?:\s*[,、・とや〜～]\s*(?:選択肢\s*)?[1-8１-８])*/g, "各記述")
    .replace(/[（(][^）)]*各記述[^）)]*[）)]/g, "")
    .replace(/＝\s*各記述[正誤]?/g, "")
    .replace(/各記述[正誤]/g, "")
    // Remove bare choice number combinations (avoiding 1,000 / 処方1・2 / 1・2型 etc.)
    .replace(/(?<![0-9A-Za-z.\-処方第問群型種位類])[1-8１-８](?:\s*[,、・とや]\s*[1-8１-８])+(?![0-9]{2}|[型種位類群回問])(?:\s*(?:のうち|から|の選択|を選択|で正解|で正答|が正解|が正答|など))?/g, "")
    .replace(/(?<![0-9A-Za-z.\-処方第問群型種位類])[1-8１-８]\s*番(?:目)?(?=[をはがにで、。の])/g, "")
    .replace(/[①②③④⑤⑥⑦⑧]/g, "")
    .replace(/(?:^|\s)[1-9]\.\s+/g, " ")
    .replace(/[（(]\s*[）)]/g, "")
    .replace(/[（(][^）)]*$/g, "")
    .replace(/、\s*。/g, "。")
    .replace(/。\s*。+/g, "。")
    .replace(/\s+/g, " ")
    .trim();
  return s;
}

function extractQuestionCore(q) {
  let tech = stripAnswerLeak(q.exp && q.exp.technique, q);
  const knowRaw = String((q.exp && q.exp.knowledge) || "");
  // Pull "よく出る誤りの形" or "取り違えやすい組" or "用語の解像度"
  let trap = "";
  const mTrap = knowRaw.match(/(?:よく出る誤りの形|取り違えやすい組を比べる)[は、\s]*([^\n]+)/);
  if (mTrap) trap = stripAnswerLeak(mTrap[1], q);
  if (!trap) {
    const lines = knowRaw.split(/\n+/).map(x => x.replace(/^[\s*・0-9.]+/, "").trim()).filter(x => x.length > 12 && !/^(用語の解像度|出題意図|出題の意図|出題された内容)/.test(x));
    for (const ln of lines) {
      const cleaned = stripAnswerLeak(ln, q);
      if (cleaned.length >= 10) { trap = cleaned; break; }
    }
  }
  // If technique became empty after stripping grading-exception text, extract question-specific terms from knowledge
  if (tech.length < 10) {
    const mDef = knowRaw.match(/(?:用語の解像度|出題された内容)\s*([^\n]+)/);
    const fallbackKnow = mDef ? stripAnswerLeak(mDef[1], q) : "";
    if (fallbackKnow.length >= 10) tech = fallbackKnow;
    else if (trap.length >= 10) { tech = trap; trap = ""; }
    else tech = `${q.kamoku || q.kamoku7 || "該当科目"}の定義と条件を切り分けて照合する。`;
  }
  const shortTech = tech.length > 135 ? tech.slice(0, 134) + "。" : tech;
  const shortTrap = (trap && trap !== tech) ? (trap.length > 120 ? trap.slice(0, 119) + "。" : trap) : "";
  return { shortTech, shortTrap };
}

function buildTelephoneHint(q, spk) {
  const { shortTech, shortTrap } = extractQuestionCore(q);
  const fp = spk.fp || "私";
  if (spk.id === "toge") {
    return `しゃけ！ ツナマヨ！（パンダ通訳　この問の急所は「${shortTech}」だぜ。${shortTrap ? "特に「" + shortTrap + "」の対比に気をつけろよ！" : ""}）`;
  }
  const lead = (VOICE[spk.id] && VOICE[spk.id].tel) || "私なら次の観点で照合します。";
  return `${lead}${shortTech}${shortTrap ? " あわせて、" + shortTrap : ""}`;
}

function buildDecisiveLogic(q, spk) {
  const { shortTech, shortTrap } = extractQuestionCore(q);
  const core = shortTrap ? `${shortTech} 特に${shortTrap}` : shortTech;
  return core.length > 165 ? core.slice(0, 164) + "。" : core;
}

// Section 4-11-2 Audience Percentages (Sum = 100, Correct Answer Always Highest)
function buildAudienceNumbers(q) {
  const n = (q.choices && q.choices.length) || q.nopt || 5;
  const ansSet = new Set(q.ans || []);
  // Deterministic hash from q.id
  let seed = 0;
  for (let i = 0; i < q.id.length; i++) seed = ((seed * 31) + q.id.charCodeAt(i)) >>> 0;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed & 0xffff) / 0x10000; };

  const trapTxt = String((q.exp && q.exp.knowledge) || "");
  const weights = [];
  const isHard = q.kubun === "実践" || q.kubun === "理論";
  for (let i = 1; i <= n; i++) {
    if (ansSet.has(i)) {
      weights.push((isHard ? 34 : 46) + rand() * 8);
    } else {
      const cTxt = String(q.choices[i - 1] || "");
      const keyHit = cTxt.length >= 4 && trapTxt.includes(cTxt.slice(0, 5));
      weights.push((keyHit ? 19 : 9) + rand() * 7);
    }
  }
  // Normalize to integer sum = 100 while strictly keeping ansSet > non-ansSet
  const sumW = weights.reduce((a, b) => a + b, 0) || 1;
  let pcts = weights.map(w => Math.max(3, Math.round(w * 100 / sumW)));
  let diff = 100 - pcts.reduce((a, b) => a + b, 0);
  const firstAnsIdx = Math.max(0, ((q.ans && q.ans[0]) || 1) - 1);
  pcts[firstAnsIdx] += diff;

  // Guarantee every ans choice strictly exceeds max non-ans choice if ansSet is non-empty
  if (ansSet.size > 0 && ansSet.size < n) {
    let maxWrongIdx = -1, maxWrongVal = -1;
    pcts.forEach((v, idx) => {
      if (!ansSet.has(idx + 1) && v > maxWrongVal) { maxWrongVal = v; maxWrongIdx = idx; }
    });
    pcts.forEach((v, idx) => {
      if (ansSet.has(idx + 1) && v <= maxWrongVal && maxWrongIdx >= 0) {
        const shift = (maxWrongVal - v) + 2;
        if (pcts[maxWrongIdx] - shift >= 2) {
          pcts[idx] += shift;
          pcts[maxWrongIdx] -= shift;
        }
      }
    });
  }
  return pcts;
}

// 5-Beat Full-Screen Ultimate Animation (Chapter 20)
let ultTimers = [];
let ultAnimFrame = null;
let ultResolveFn = null;
let ultCurrentBeat = 0;

function clearUltTimers() {
  ultTimers.forEach(t => clearTimeout(t));
  ultTimers = [];
  if (ultAnimFrame) { cancelAnimationFrame(ultAnimFrame); ultAnimFrame = null; }
}

function startUltParticles(colorHex) {
  const cvs = document.getElementById("ultCanvas");
  if (!cvs) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = cvs.getContext("2d");
  cvs.width = window.innerWidth;
  cvs.height = window.innerHeight;
  const pts = Array.from({ length: 42 }, () => ({
    x: Math.random() * cvs.width,
    y: Math.random() * cvs.height,
    vx: (Math.random() - 0.5) * 4.2,
    vy: -1.5 - Math.random() * 3.8,
    r: 2 + Math.random() * 4.5,
    a: 0.4 + Math.random() * 0.6
  }));
  const draw = () => {
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    pts.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -10) { p.y = cvs.height + 10; p.x = Math.random() * cvs.width; }
      ctx.globalAlpha = p.a;
      ctx.fillStyle = colorHex || "#38bdf8";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ultAnimFrame = requestAnimationFrame(draw);
  };
  draw();
}

function playFiveBeatUltimate(opts) {
  // opts: { charId, techName, ruby, preLine, reactSpk, reactLine, decisiveLine, onActivate }
  const spk = CAST_MAP[opts.charId] || CAST[0];
  const techName = opts.techName || spk.ult;
  const ruby = opts.ruby || spk.ruby || "";
  const preLine = opts.preLine || spk.pre;
  const decisive = opts.decisiveLine || "";
  const reactSpkObj = opts.reactSpk ? CAST_MAP[opts.reactSpk] : null;
  const reactTxt = (reactSpkObj && opts.reactLine) ? `${reactSpkObj.name}「${opts.reactLine}」` : (opts.reactLine || `${spk.name}の術式が誤りの霧を切り裂いた！`);

  // Record to backlog (20-5)
  pushBacklog({ isUlt: true, name: spk.name, t: `【${techName}】 ${decisive}` });

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mode = save.ultMode || "full";
  if (mode === "off") {
    if (opts.onActivate) opts.onActivate();
    return Promise.resolve();
  }

  const isRepeat = !!save.ultSeen[techName];
  save.ultSeen[techName] = true;
  persist();
  const fast = (mode === "short" || isRepeat || reduced);

  // Preload tense portrait & domain bg
  const pSrc = getPortraitPath(spk.id, "tense");
  const ov = document.getElementById("ultOverlay");
  const pImg = document.getElementById("ultPortraitImg");
  const eImg = document.getElementById("ultEyeImg");
  const preEl = document.getElementById("ultPreLine");
  const rubyEl = document.getElementById("ultTechRuby");
  const charsEl = document.getElementById("ultTechChars");
  const afterBox = document.getElementById("ultAfterBox");
  const reactRow = document.getElementById("ultReactRow");
  const decEl = document.getElementById("ultDecisive");
  const skipHint = document.getElementById("ultSkipHint");

  clearUltTimers();
  const bgImg = document.getElementById("ultBgImg");
  if (bgImg && !bgImg.getAttribute("src")) bgImg.src = "assets/bg/bg_domain.webp?v=20261217b";
  pImg.onerror = () => { pImg.src = FALLBACK_SVG; };
  eImg.onerror = () => { eImg.src = FALLBACK_SVG; };
  pImg.src = pSrc;
  eImg.src = pSrc;
  preEl.textContent = `${spk.name}「${preLine}」`;
  rubyEl.textContent = ruby;
  charsEl.innerHTML = "";
  reactRow.textContent = reactTxt;
  decEl.textContent = decisive;
  afterBox.hidden = true;
  preEl.hidden = false;
  skipHint.textContent = "画面タップでスキップ";
  ov.className = "ult-ov beat-1";
  ov.hidden = false;

  if (bgmAudio) bgmAudio.volume = bgmVolume() * 0.35;
  playSe("charge");

  return new Promise(resolve => {
    let activated = false;
    const goToBeat5 = () => {
      clearUltTimers();
      ultCurrentBeat = 5;
      if (!activated) { activated = true; if (opts.onActivate) opts.onActivate(); }
      ov.className = "ult-ov show-cutin beat-5";
      preEl.hidden = false;
      rubyEl.textContent = ruby;
      charsEl.textContent = techName;
      afterBox.hidden = false;
      skipHint.textContent = "画面タップで戻る";
    };
    const closeOv = () => {
      clearUltTimers();
      ov.hidden = true;
      const cvs = document.getElementById("ultCanvas");
      if (cvs) cvs.getContext("2d").clearRect(0, 0, cvs.width, cvs.height);
      if (bgmAudio) bgmAudio.volume = bgmVolume();
      ov.onclick = null;
      resolve();
    };

    ultCurrentBeat = 1;
    ov.onclick = () => {
      if (ultCurrentBeat < 5) goToBeat5();
      else closeOv();
    };

    if (reduced) {
      goToBeat5();
      return;
    }

    const t1 = fast ? 320 : 600;
    const t2 = fast ? 640 : 1200;
    const t3 = fast ? 1200 : 2000;
    const t4 = fast ? 1850 : 3000;

    // Beat 2: Cut-in
    ultTimers.push(setTimeout(() => {
      ultCurrentBeat = 2;
      ov.className = "ult-ov show-cutin beat-2";
    }, t1));

    // Beat 3: Tech Name Slam (1 char at a time)
    ultTimers.push(setTimeout(() => {
      ultCurrentBeat = 3;
      ov.className = "ult-ov show-cutin beat-3";
      charsEl.innerHTML = "";
      const arr = Array.from(techName);
      arr.forEach((ch, idx) => {
        ultTimers.push(setTimeout(() => {
          const sp = document.createElement("span");
          sp.className = "ult-char";
          sp.textContent = ch;
          charsEl.appendChild(sp);
          if (idx % 2 === 0) playSe("slam");
        }, idx * Math.min(55, Math.floor(550 / Math.max(1, arr.length)))));
      });
    }, t2));

    // Beat 4: Activation Effect + Shatter wrong choices
    ultTimers.push(setTimeout(() => {
      ultCurrentBeat = 4;
      ov.className = "ult-ov show-cutin beat-4";
      playSe("burst");
      startUltParticles(spk.color);
      if (!activated) { activated = true; if (opts.onActivate) opts.onActivate(); }
    }, t3));

    // Beat 5: Afterglow & Decisive Logic
    ultTimers.push(setTimeout(() => {
      goToBeat5();
    }, t4));
  });
}

// 3-Streak Short Black Flash (~1.5s, 20-1)
function playStreakBlackFlash(streak) {
  if (save.ultMode === "off") return;
  const ov = document.getElementById("bfOverlay");
  const sub = document.getElementById("bfSub");
  if (!ov || !sub) return;
  sub.textContent = `連続${streak}問正解　呪力の核心を捉えた！`;
  ov.hidden = false;
  playSe("burst");
  const close = () => { ov.hidden = true; ov.onclick = null; };
  ov.onclick = close;
  setTimeout(close, 1400);
}

/* ==========================================================================
   9. NAVIGATION STACK & APP STATE
   ========================================================================== */
const app = document.getElementById("app");
const btnBack = document.getElementById("btnBack");
const btnList = document.getElementById("btnList");

let viewStack = [{ name: "title" }];
let mockTimerId = null;

let state = {
  mode: null,       // 'story' | 'exercise' | 'mock' | 'boss'
  chNum: 1,
  epId: null,
  epObj: null,
  phase: null,      // 'scene' | 'quiz' | 'done'
  beatIdx: 0,
  lineIdx: 0,
  awaitingChoice: false,
  branchLines: null,
  branchIdx: 0,
  qSubIdx: 0,
  qIdx: 0,
  qIds: [],
  backlog: [],
  selected: [],
  judged: false,
  correctCount: 0,
  streak: 0,
  answeredMap: {},  // qid -> { sel, ok, excluded, usedLife }
  wrongLog: [],
  lifePanelOpen: false,
  activeLifeResult: null,
  telText: "",
  telSpkId: "gojo",
  audPcts: null,
  ultDecisive: "",
  hidden50: [],
  usedLifeThisQ: false,
  exScope: "all",
  exLabel: "",
  boss: null,
  bossMock: false,
  bossMaxHp: 10,
  bossHp: 10,
  mockKai: null,
  mockLabel: "",
  mockSecLeft: 0,
  mockPaletteOpen: false,
  mockAnswers: {},  // qid -> [nums] (for real-exam deferred grading mode)
  typingTimer: null,
  fullLineText: "",
  isTyping: false
};

let drillState = {
  tab: "seibun",    // 'seibun' (all 3,450 Qs) | 'ox' (playable Qs)
  range: "focus",   // 'focus' | 'extra' | 'all'
  kaiFilter: 0,     // 0 = all in range, or 102..111
  kamokuFilter: "all",
  onlyRev: false,
  count: 20,
  cards: [],
  idx: 0,
  flipped: false,
  judged: false,
  pick: null,
  okCount: 0,
  revCount: 0,
  title: ""
};

let varState = {
  open: false,
  qid: null,
  tab: "shuf",      // 'shuf' | 'ox' | 'rev'
  shufItems: [],
  shufSel: [],
  shufJudged: false,
  oxItems: [],
  oxIdx: 0,
  oxPick: null,
  oxJudged: false,
  revStem: "",
  revLabel: "",
  revItems: [],
  revPick: 1,
  revSel: [],
  revJudged: false
};

function stopMockTimer() {
  if (mockTimerId) { clearInterval(mockTimerId); mockTimerId = null; }
}
function fmtClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`
    : `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function saveStoryBookmark() {
  const cur = viewStack[viewStack.length - 1];
  if (cur && cur.name === "play" && state.mode === "story" && state.epId && state.phase !== "done") {
    save.epBookmark[state.epId] = {
      chNum: state.chNum,
      beatIdx: state.beatIdx,
      lineIdx: state.lineIdx,
      qSubIdx: state.qSubIdx,
      qIdx: state.qIdx,
      correctCount: state.correctCount,
      answeredMap: state.answeredMap
    };
    if (save.epStatus[state.epId] !== "done") save.epStatus[state.epId] = "doing";
    persist();
  }
}

function syncTopbar() {
  const cur = viewStack[viewStack.length - 1] || { name: "title" };
  btnBack.hidden = (cur.name === "title");
  btnList.hidden = (cur.name === "title" || cur.name === "chapters");
}

/* apple-design: 画面遷移の入場アニメーション（入力はロックしない） */
function adEnter(back) {
  const a = document.getElementById("app");
  if (!a || !a.firstElementChild) return;
  a.classList.remove("ad-enter", "ad-enter-back");
  void a.offsetWidth; /* アニメーションを最初から再生させる */
  a.classList.add(back ? "ad-enter-back" : "ad-enter");
}

function pushView(v) {
  saveStoryBookmark();
  viewStack.push(v);
  try { history.pushState({ depth: viewStack.length }, ""); } catch (e) {}
  render();
  window.scrollTo(0, 0);
  adEnter(false);
}
function goBack() {
  stopMockTimer();
  saveStoryBookmark();
  if (viewStack.length > 1) {
    viewStack.pop();
    render();
    window.scrollTo(0, 0);
    adEnter(true);
  }
}
function goTitle() {
  stopMockTimer();
  saveStoryBookmark();
  viewStack = [{ name: "title" }];
  render();
  window.scrollTo(0, 0);
  adEnter(true);
}
window.addEventListener("popstate", () => {
  if (viewStack.length > 1) {
    stopMockTimer();
    saveStoryBookmark();
    viewStack.pop();
    render();
    adEnter(true);
  }
});

function bottomTitleBarHtml() {
  return `<div class="bottom-home-bar"><button type="button" class="navbtn go-title-btn">タイトルへ</button></div>`;
}
function bindBottomTitleBtn() {
  document.querySelectorAll(".go-title-btn").forEach(b => {
    b.onclick = goTitle;
  });
}

function pushBacklog(entry) {
  state.backlog.push(entry);
  if (state.backlog.length > 160) state.backlog.shift();
}
function openBacklogModal() {
  const list = document.getElementById("logList");
  if (!state.backlog.length) {
    list.innerHTML = `<div style="color:var(--ink-dim)">まだ記録された会話はありません。</div>`;
  } else {
    list.innerHTML = state.backlog.map(r => `
      <div style="padding:8px 10px;border-radius:9px;background:rgba(23,33,56,0.8);border-left:3px solid ${r.isUlt ? "#c084fc" : (r.isNarr ? "#fbbf24" : "#38bdf8")}">
        ${r.name ? `<div style="font-weight:900;font-size:.8rem;color:#fef08a">${esc(r.name)}</div>` : ""}
        <div style="white-space:pre-wrap">${esc(r.t)}</div>
      </div>`).join("");
  }
  document.getElementById("logDialog").hidden = false;
}

/* ==========================================================================
   10. STATS HELPERS (Focus 107-111 vs Extra 102-106)
   ========================================================================== */
function getSummaryStats() {
  const focusRows = INDEX_ROWS.filter(r => r.focus);
  const focusReady = focusRows.filter(r => r.hasStem && r.hasChoices);
  let focusSolved = 0, focusOk = 0;
  focusRows.forEach(r => {
    const st = save.qStats[r.id];
    if (st && (st.ok + st.ng) > 0) {
      focusSolved++;
      if (st.lastOk) focusOk++;
    }
  });
  const retryIds = Object.keys(save.retryQueue || {}).filter(id => INDEX_BY_ID[id]);
  const starIds = Object.keys(save.starred || {}).filter(id => INDEX_BY_ID[id]);
  const seibunLearned = Object.values(save.seibunDeck || {}).filter(v => v === "ok").length;
  return {
    totalAll: INDEX_ROWS.length,
    focusTotal: focusRows.length,
    focusReadyCount: focusReady.length,
    focusSolved,
    focusAcc: focusSolved ? Math.round(focusOk * 100 / focusSolved) : 0,
    retryCount: retryIds.length,
    starCount: starIds.length,
    seibunLearned
  };
}

/* ==========================================================================
   11. TITLE SCREEN (2x2 Mode Entry, Fits 390x844 Without Scrolling)
   ========================================================================== */
function renderTitle() {
  const st = getSummaryStats();
  let doneEps = 0;
  CHAPTER_META.forEach(c => c.eps.forEach(e => { if (save.epStatus[e.id] === "done") doneEps++; }));
  const bossPool = getBossCandidateIds();
  const bossSub = bossPool.isMock
    ? `重点5回　模擬討伐10問`
    : `直近3回記録から${bossPool.ids.length}問${save.bossLastScore ? ` ／ 前回 ${save.bossLastScore.ok}/${save.bossLastScore.total}` : ""}`;
  const exRec = save.exLastScore["focus_all"];
  const exSub = exRec
    ? `重点5回 1,725問 ／ 前回 ${exRec.ok}/${exRec.total}`
    : `重点 第107〜111回 ＋ 追加 第102〜106回`;

  app.innerHTML = `
  <section class="title-screen">
    <picture class="title-bg-pic"><source media="(max-aspect-ratio: 1/1)" srcset="assets/bg/kv_mobile.webp?v=20261217b"><img class="title-bg-img" src="assets/bg/kv.webp?v=20261217b" alt="国試廻戦 キービジュアル" fetchpriority="high"></picture>
    <div class="title-shade"></div>
    <div class="title-head">
      <div class="title-ruby">KOKUSHI KAISEN</div>
      <h1 class="title-main">国試廻戦</h1>
      <div class="title-chips">
        <span class="stat-chip gold">重点 第107〜111回　解答 ${st.focusSolved}/${st.focusReadyCount}問${st.focusSolved ? `（正答率 ${st.focusAcc}%）` : ""}</span>
        <span class="stat-chip">全10回 ${st.totalAll.toLocaleString()}問収録</span>
        ${st.retryCount > 0 ? `<span class="stat-chip gold">解き直し ${st.retryCount}問</span>` : ""}
      </div>
    </div>

    <div class="title-spacer"></div>

    <div class="title-dock">
      <div class="mode2x2">
        <button type="button" class="mode-card m-story" id="goStoryMode">
          <span class="mode-kicker">学習モード</span>
          <span class="mode-name">本編任務</span>
          <span class="mode-meta">全8章・24話（168問） ／ 踏破 ${doneEps}/24話</span>
        </button>
        <button type="button" class="mode-card m-ex" id="goExerciseMode">
          <span class="mode-kicker">演習モード</span>
          <span class="mode-name">実戦演習</span>
          <span class="mode-meta">${esc(exSub)}</span>
        </button>
        <button type="button" class="mode-card m-boss" id="goBossMode">
          <span class="mode-kicker">良問集</span>
          <span class="mode-name">特級討伐</span>
          <span class="mode-meta">${esc(bossSub)}</span>
        </button>
        <button type="button" class="mode-card m-drill" id="goDrillMode">
          <span class="mode-kicker">一問一答・カード</span>
          <span class="mode-name">正文帳・正誤カード</span>
          <span class="mode-meta">正文 全3,450問（習得 ${st.seibunLearned}） ／ ○×カード</span>
        </button>
      </div>
    </div>
  </section>`;

  document.getElementById("goStoryMode").onclick = () => pushView({ name: "chapters" });
  document.getElementById("goExerciseMode").onclick = () => pushView({ name: "exerciseMenu" });
  document.getElementById("goBossMode").onclick = () => startBossBattle();
  document.getElementById("goDrillMode").onclick = () => pushView({ name: "drillMenu" });
}

/* ==========================================================================
   12. STORY CHAPTERS & EPISODE LIST (All Unlocked, World-Term Badges)
   ========================================================================== */
function statusBadgeHtml(epId) {
  const st = save.epStatus[epId];
  if (st === "done") return `<span class="badge done">祓除完了</span>`;
  if (st === "doing") return `<span class="badge doing">任務中</span>`;
  return `<span class="badge todo">未踏破</span>`;
}

function renderChapters() {
  const cards = CHAPTER_META.map(ch => {
    const guideNames = ch.guides.map(id => CAST_MAP[id] ? CAST_MAP[id].name : id).join("・");
    const epRows = ch.eps.map(ep => {
      const rec = save.epLastScore[ep.id];
      const hasBm = !!save.epBookmark[ep.id];
      return `
      <div class="ep-row">
        <div class="ep-top">
          <div class="ep-title">${esc(ep.num)}　${esc(ep.title)}</div>
          <div style="display:flex;gap:6px;align-items:center">
            ${statusBadgeHtml(ep.id)}
            ${rec ? `<span class="score-chip">前回 ${rec.ok}/${rec.total}</span>` : `<span class="score-chip">全7問・4幕</span>`}
          </div>
        </div>
        <div class="ep-sum">${esc(ep.summary)}</div>
        <button type="button" class="ep-btn" data-open-ch="${ch.num}" data-open-ep="${ep.id}">
          ${hasBm ? "しおり・選択して開く" : "任務を開始する"}
        </button>
      </div>`;
    }).join("");

    return `
    <article class="ch-card">
      <div class="ch-banner">
        <img class="ch-banner-bg" src="${esc(ch.bg)}" alt="" loading="lazy">
        <div class="ch-banner-shade"></div>
        <div class="ch-cast-strip">${ch.guides.slice(0, 2).map(id => `<img class="ch-cast-thumb" src="${esc(getPortraitPath(id, "normal"))}" alt="${esc(CAST_MAP[id] ? CAST_MAP[id].name : id)}" loading="lazy">`).join("")}</div>
        <div class="ch-head">
          <div>
            <div class="ch-num">${esc(ch.label)}　重点5回選抜</div>
            <h3 class="ch-title">${esc(ch.title)}</h3>
            <div class="ch-sub">${esc(ch.sub)} ／ 担当 ${esc(guideNames)}</div>
          </div>
        </div>
      </div>
      <div class="ep-list">${epRows}</div>
    </article>`;
  }).join("");

  app.innerHTML = `
  <section class="page">
    <div class="page-bg" style="background-image:url('assets/bg/bg_tactics.webp?v=20261217b')"></div>
    <div class="page-inner">
      <h2 class="sec-h">本編任務　全8章・24話（重点5回選抜 168問）</h2>
      <div class="ch-grid">${cards}</div>
      ${bottomTitleBarHtml()}
    </div>
  </section>`;

  document.querySelectorAll("[data-open-ep]").forEach(btn => {
    btn.onclick = () => openStoryEpisodePrompt(Number(btn.dataset.openCh), btn.dataset.openEp);
  });
  bindBottomTitleBtn();
}

async function openStoryEpisodePrompt(chNum, epId) {
  const bm = save.epBookmark[epId];
  if (bm) {
    const dlg = document.getElementById("resumeDialog");
    const epMeta = CHAPTER_META.flatMap(c => c.eps).find(e => e.id === epId);
    document.getElementById("resumeDesc").textContent =
      `${epMeta ? epMeta.num + "「" + epMeta.title + "」" : ""}の途中記録（第${bm.beatIdx + 1}場面・解答済み ${Object.keys(bm.answeredMap || {}).length}問）が残っています。`;
    dlg.hidden = false;
    document.getElementById("btnResumeCont").onclick = () => { dlg.hidden = true; launchStoryEpisode(chNum, epId, bm); };
    document.getElementById("btnResumeFresh").onclick = () => {
      dlg.hidden = true;
      delete save.epBookmark[epId];
      persist();
      launchStoryEpisode(chNum, epId, null);
    };
    document.getElementById("btnResumeCancel").onclick = () => { dlg.hidden = true; };
  } else {
    await launchStoryEpisode(chNum, epId, null);
  }
}

function getAllEpisodeRefs() {
  const list = [];
  CHAPTER_META.forEach(c => c.eps.forEach(e => list.push({ chNum: c.num, epId: e.id, num: e.num, title: e.title })));
  return list;
}

async function launchStoryEpisode(chNum, epId, bm) {
  const ch = await ensureStoryLoaded(chNum);
  if (!ch) return;
  const ep = (ch.episodes || []).find(e => e.id === epId);
  if (!ep) return;
  const neededKais = ep.qids.map(qid => INDEX_BY_ID[qid] ? INDEX_BY_ID[qid].kai : Number(qid.slice(1, 4)));
  const ok = await ensureKaiLoaded(neededKais);
  if (!ok) return;

  stopMockTimer();
  state.mode = "story";
  state.chNum = chNum;
  state.epId = epId;
  state.epObj = ep;
  state.qIds = ep.qids.slice();
  state.backlog = [];
  state.streak = 0;
  state.wrongLog = [];
  state.awaitingChoice = false;
  state.branchLines = null;
  state.branchIdx = 0;

  if (bm) {
    state.beatIdx = Math.min(bm.beatIdx || 0, ep.beats.length - 1);
    state.lineIdx = bm.lineIdx || 0;
    state.qSubIdx = bm.qSubIdx || 0;
    state.qIdx = bm.qIdx || 0;
    state.correctCount = bm.correctCount || 0;
    state.answeredMap = Object.assign({}, bm.answeredMap || {});
  } else {
    state.beatIdx = 0;
    state.lineIdx = 0;
    state.qSubIdx = 0;
    state.qIdx = 0;
    state.correctCount = 0;
    state.answeredMap = {};
  }

  const curBeat = ep.beats[state.beatIdx];
  state.phase = (curBeat && curBeat.type === "quiz") ? "quiz" : "scene";
  resetQuestionUI();

  const curView = viewStack[viewStack.length - 1];
  if (curView && curView.name === "play") render();
  else pushView({ name: "play" });
}

/* ==========================================================================
   13. NOVEL SCENE PLAYER (Typewriter, Gauge, 2-Choice Branch, 1-Step Back, 5-Beat Ult)
   ========================================================================== */
function countEpisodeLinePosition(ep, curBeatIdx, curLineIdx) {
  let total = 0, current = 0;
  ep.beats.forEach((b, bi) => {
    if (b.type === "scene") {
      const len = (b.lines || []).length;
      if (bi < curBeatIdx) current += len;
      else if (bi === curBeatIdx) current += Math.min(len, curLineIdx + 1);
      total += len;
    }
  });
  return { current: Math.max(1, current), total: Math.max(1, total) };
}

function renderNovelScene() {
  const ep = state.epObj;
  const beat = ep.beats[state.beatIdx];
  if (!beat || beat.type !== "scene") {
    advanceStoryBeat();
    return;
  }

  const activeList = state.branchLines ? state.branchLines : beat.lines;
  const activeIdx = state.branchLines ? state.branchIdx : state.lineIdx;
  const line = activeList[Math.min(activeIdx, activeList.length - 1)] || { narr: true, t: "" };

  const isNarr = !!line.narr;
  let spkObj = null;
  if (!isNarr) {
    spkObj = CAST_MAP[line.s] || CAST[0];
  } else {
    // Find most recent speaker in beat for dimmed background presence (19-5)
    for (let i = activeIdx - 1; i >= 0; i--) {
      if (activeList[i] && !activeList[i].narr && CAST_MAP[activeList[i].s]) {
        spkObj = CAST_MAP[activeList[i].s];
        break;
      }
    }
  }

  const bgPath = beat.bg || ep.bg || "assets/bg/bg_tactics.webp?v=20261217b";
  const gauge = countEpisodeLinePosition(ep, state.beatIdx, state.lineIdx);
  const gaugePct = Math.min(100, Math.round(gauge.current * 100 / gauge.total));

  const allEps = getAllEpisodeRefs();
  const epPos = allEps.findIndex(x => x.epId === ep.id);

  // Record line to backlog once
  const logKey = `${state.beatIdx}_${state.branchLines ? "b" + state.branchIdx : state.lineIdx}`;
  if (state.lastLoggedKey !== logKey) {
    state.lastLoggedKey = logKey;
    pushBacklog({ isNarr, name: isNarr ? "状況" : (spkObj ? spkObj.name : ""), t: line.t });
  }

  const fxClass = (activeIdx === 0 && beat.fx === "shake") ? "fx-shake" : "";

  let branchHtml = "";
  if (state.awaitingChoice && beat.choice) {
    branchHtml = `
    <div class="branch-box">
      <div class="branch-prompt">${esc(beat.choice.prompt)}</div>
      ${beat.choice.options.map((o, oi) => `
        <button type="button" class="branch-btn" data-branch-idx="${oi}">${esc(o.label)}</button>
      `).join("")}
    </div>`;
  }

  app.innerHTML = `
  <section class="novel-stage ${fxClass}" id="novelStage">
    <img class="novel-bg" src="${esc(bgPath)}" alt="">
    <div class="novel-shade"></div>

    <div class="novel-top-hud">
      <div class="novel-ep-bar">
        <span class="novel-ep-pill">第${state.chNum}章 ${esc(ep.num)}　${esc(ep.title)}</span>
        <div style="display:flex;gap:5px">
          ${epPos > 0 ? `<button type="button" class="navbtn" id="btnPrevEp">← 前の話</button>` : ""}
          ${epPos >= 0 && epPos < allEps.length - 1 ? `<button type="button" class="navbtn" id="btnNextEp">次の話 →</button>` : ""}
        </div>
      </div>
      <div class="novel-gauge-wrap" aria-label="会話の進行ゲージ">
        <span class="novel-gauge-txt">会話進行 ${gauge.current}/${gauge.total}</span>
        <div class="novel-gauge-track"><div class="novel-gauge-fill" style="width:${gaugePct}%"></div></div>
        <span class="novel-gauge-txt">${gaugePct}%</span>
      </div>
    </div>

    <div class="novel-center">
      ${spkObj ? `<img class="novel-portrait ${isNarr ? "narr-dim" : (line.e === "tense" ? "mood-tense" : (line.e === "smile" ? "mood-smile" : ""))}" id="novelPortrait" src="${esc(getPortraitPath(spkObj.id, isNarr ? "normal" : (line.e || "normal")))}" alt="${esc(spkObj.name)}">` : ""}
    </div>

    <div class="novel-dialog-wrap">
      ${beat.label ? `<div class="scene-label-bar">${esc(beat.label)}</div>` : ""}
      <div class="novel-box ${isNarr ? "is-narr" : ""}" id="novelTapBox">
        ${isNarr
          ? `<div class="narr-plate">状況</div>`
          : `<div class="spk-plate">${esc(spkObj.name)}</div>`}
        <p class="novel-text" id="novelLineText"></p>
        ${branchHtml}
      </div>

      <div class="novel-controls">
        <div class="novel-ctrl-group">
          <button type="button" class="navbtn" id="btnStepBack" ${(state.beatIdx === 0 && state.lineIdx === 0 && !state.branchLines) ? "disabled" : ""}>1つ戻る</button>
          <button type="button" class="navbtn" id="btnOpenLog">会話ログ</button>
          ${(!state.awaitingChoice && save.epStatus[ep.id] === "done") ? `<button type="button" class="navbtn" id="btnSkipScene">この幕を送る →</button>` : ""}
        </div>
        <button type="button" class="btn-primary" id="btnNovelNext" ${state.awaitingChoice ? "disabled" : ""}>次へ →</button>
      </div>
      ${bottomTitleBarHtml()}
    </div>
  </section>`;

  const pEl = document.getElementById("novelPortrait");
  if (pEl) pEl.onerror = () => { pEl.src = FALLBACK_SVG; };

  // Typewriter text delivery (pauses slightly at punctuation, tap reveals full line)
  startTypewriter(line.t);

  const tapAdvance = () => {
    if (state.awaitingChoice) return;
    if (state.isTyping) {
      finishTypewriter();
      return;
    }
    advanceNovelLine();
  };
  document.getElementById("novelTapBox").onclick = (e) => {
    if (e.target.closest(".branch-btn")) return;
    tapAdvance();
  };
  document.getElementById("btnNovelNext").onclick = tapAdvance;
  document.getElementById("btnOpenLog").onclick = openBacklogModal;
  document.getElementById("btnStepBack").onclick = stepBackNovel;

  const bSkip = document.getElementById("btnSkipScene");
  if (bSkip) bSkip.onclick = () => {
    if (state.typingTimer) { clearInterval(state.typingTimer); state.typingTimer = null; }
    state.isTyping = false;
    advanceStoryBeat();
  };

  const bPrevEp = document.getElementById("btnPrevEp");
  if (bPrevEp) bPrevEp.onclick = () => {
    saveStoryBookmark();
    const prev = allEps[epPos - 1];
    openStoryEpisodePrompt(prev.chNum, prev.epId);
  };
  const bNextEp = document.getElementById("btnNextEp");
  if (bNextEp) bNextEp.onclick = () => {
    saveStoryBookmark();
    const nxt = allEps[epPos + 1];
    openStoryEpisodePrompt(nxt.chNum, nxt.epId);
  };

  document.querySelectorAll("[data-branch-idx]").forEach(b => {
    b.onclick = () => {
      const opt = beat.choice.options[Number(b.dataset.branchIdx)];
      if (!opt) return;
      pushBacklog({ isNarr: true, name: "選択", t: opt.label });
      state.awaitingChoice = false;
      state.branchLines = opt.lines || [];
      state.branchIdx = 0;
      renderNovelScene();
    };
  });

  bindBottomTitleBtn();
  saveStoryBookmark();
}

function startTypewriter(fullTxt) {
  if (state.typingTimer) { clearInterval(state.typingTimer); state.typingTimer = null; }
  state.fullLineText = String(fullTxt || "");
  const el = document.getElementById("novelLineText");
  if (!el) return;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || state.awaitingChoice) {
    el.textContent = state.fullLineText;
    state.isTyping = false;
    return;
  }
  el.textContent = "";
  state.isTyping = true;
  let pos = 0;
  state.typingTimer = setInterval(() => {
    pos++;
    el.textContent = state.fullLineText.slice(0, pos);
    if (pos >= state.fullLineText.length) {
      clearInterval(state.typingTimer);
      state.typingTimer = null;
      state.isTyping = false;
    }
  }, 18);
}

function finishTypewriter() {
  if (state.typingTimer) { clearInterval(state.typingTimer); state.typingTimer = null; }
  state.isTyping = false;
  const el = document.getElementById("novelLineText");
  if (el) el.textContent = state.fullLineText;
}

async function advanceNovelLine() {
  const ep = state.epObj;
  const beat = ep.beats[state.beatIdx];
  if (state.branchLines) {
    if (state.branchIdx + 1 < state.branchLines.length) {
      state.branchIdx++;
      renderNovelScene();
      return;
    }
    state.branchLines = null;
    state.branchIdx = 0;
    await advanceStoryBeat();
    return;
  }
  if (state.lineIdx + 1 < beat.lines.length) {
    // Trigger Act 4 5-beat ultimate right after the 2nd line of Act 4 (once per run!)
    if (beat.ult && state.lineIdx === 1 && !state.ultPlayedForBeat) {
      state.ultPlayedForBeat = state.beatIdx;
      await playFiveBeatUltimate(beat.ult);
    }
    state.lineIdx++;
    renderNovelScene();
    return;
  }
  if (beat.choice && !state.choiceDoneForBeat) {
    state.choiceDoneForBeat = true;
    state.awaitingChoice = true;
    renderNovelScene();
    return;
  }
  if (beat.ult && state.ultPlayedForBeat !== state.beatIdx) {
    state.ultPlayedForBeat = state.beatIdx;
    await playFiveBeatUltimate(beat.ult);
  }
  await advanceStoryBeat();
}

function stepBackNovel() {
  if (state.typingTimer) { clearInterval(state.typingTimer); state.typingTimer = null; }
  state.awaitingChoice = false;
  if (state.branchLines) {
    if (state.branchIdx > 0) { state.branchIdx--; renderNovelScene(); return; }
    state.branchLines = null;
    state.choiceDoneForBeat = false;
    renderNovelScene();
    return;
  }
  if (state.lineIdx > 0) {
    state.lineIdx--;
    renderNovelScene();
    return;
  }
  if (state.beatIdx > 0) {
    const prevBeat = state.epObj.beats[state.beatIdx - 1];
    state.beatIdx--;
    if (prevBeat.type === "quiz") {
      state.phase = "quiz";
      state.qSubIdx = prevBeat.qids.length - 1;
      state.qIdx = state.epObj.qids.indexOf(prevBeat.qids[state.qSubIdx]);
      restoreQuestionFromMap();
      render();
    } else {
      state.lineIdx = Math.max(0, prevBeat.lines.length - 1);
      renderNovelScene();
    }
  }
}

async function advanceStoryBeat() {
  state.choiceDoneForBeat = false;
  state.branchLines = null;
  if (state.beatIdx + 1 < state.epObj.beats.length) {
    state.beatIdx++;
    const nxt = state.epObj.beats[state.beatIdx];
    if (nxt.type === "quiz") {
      state.phase = "quiz";
      state.qSubIdx = 0;
      state.qIdx = state.epObj.qids.indexOf(nxt.qids[0]);
      restoreQuestionFromMap();
      render();
    } else {
      state.phase = "scene";
      state.lineIdx = 0;
      render();
    }
  } else {
    finishSession();
  }
}

/* ==========================================================================
   14. EXERCISE MENU (Focus 107-111 Forefront, Extra 102-106, Mock, Search)
   ========================================================================== */
function getRowsForRange(rangeMode) {
  if (rangeMode === "focus") return INDEX_ROWS.filter(r => r.focus);
  if (rangeMode === "extra") return INDEX_ROWS.filter(r => !r.focus);
  return INDEX_ROWS.slice();
}

function renderExerciseMenu() {
  const rng = save.exRange || "focus";
  const poolRows = getRowsForRange(rng);
  const readyRows = poolRows.filter(r => r.hasStem && r.hasChoices);

  const retryIds = Object.keys(save.retryQueue || {}).filter(id => INDEX_BY_ID[id] && INDEX_BY_ID[id].hasStem);
  const starIds = Object.keys(save.starred || {}).filter(id => INDEX_BY_ID[id] && INDEX_BY_ID[id].hasStem);
  const unsolvedIds = readyRows.filter(r => {
    const st = save.qStats[r.id];
    return !st || (st.ok + st.ng) === 0;
  }).map(r => r.id);

  // Focus 5 Kais (111 down to 107)
  const focusKais = [111, 110, 109, 108, 107].map(kai => {
    const kRows = INDEX_ROWS.filter(r => r.kai === kai);
    const kReady = kRows.filter(r => r.hasStem && r.hasChoices);
    const rec = save.exLastScore[`kai_${kai}`];
    return `
    <div class="kai-btn focus">
      <strong>第${kai}回（重点）</strong>
      <span>問題文収録 ${kReady.length} / 345問</span>
      ${rec ? `<span class="score-chip">前回 ${rec.ok}/${rec.total}</span>` : ""}
      <div style="display:flex;gap:5px;margin-top:5px;flex-wrap:wrap">
        <button type="button" class="navbtn" style="flex:1;min-height:44px;font-size:.75rem" data-start-kai="${kai}">演習</button>
        <button type="button" class="btn-primary" style="flex:1;min-height:44px;padding:6px 8px;font-size:.75rem" data-mock-kai="${kai}">模試</button>
      </div>
    </div>`;
  }).join("");

  // Extra 5 Kais (106 down to 102 - Unlocked additional practice / Seibun)
  const extraKais = [106, 105, 104, 103, 102].map(kai => {
    const kRows = INDEX_ROWS.filter(r => r.kai === kai);
    const kReady = kRows.filter(r => r.hasStem && r.hasChoices);
    const rec = save.exLastScore[`kai_${kai}`];
    return `
    <div class="kai-btn">
      <strong>第${kai}回（追加演習）</strong>
      <span>${kReady.length > 0 ? `問題文収録 ${kReady.length} / 345問` : `正文帳 345問収録`}</span>
      ${rec ? `<span class="score-chip">前回 ${rec.ok}/${rec.total}</span>` : ""}
      <div style="display:flex;gap:5px;margin-top:5px;flex-wrap:wrap">
        ${kReady.length > 0
          ? `<button type="button" class="navbtn" style="flex:1;min-height:44px;font-size:.75rem" data-start-kai="${kai}">演習</button>
             <button type="button" class="btn-primary" style="flex:1;min-height:44px;padding:6px 8px;font-size:.75rem" data-mock-kai="${kai}">模試</button>`
          : `<button type="button" class="navbtn" style="flex:1;min-height:44px;font-size:.74rem" data-open-seibun-kai="${kai}">正文帳を開く</button>`}
      </div>
    </div>`;
  }).join("");

  // Kubun & Subject Cards
  const kubunCards = ["必須", "理論", "実践"].map(kb => {
    const ids = readyRows.filter(r => r.kubun === kb).map(r => r.id);
    const scopeId = `${rng}_kubun_${kb}`;
    const rec = save.exLastScore[scopeId];
    return `
    <button type="button" class="ex-card" data-run-scope="${scopeId}" data-run-label="${kb}シャッフル（${rng === "focus" ? "重点5回" : (rng === "extra" ? "追加5回" : "全10回")}）" data-run-kubun="${kb}" ${ids.length ? "" : "disabled"}>
      <strong>${esc(kb)}　シャッフル演習</strong>
      <span>対象 ${ids.length}問${rec ? ` ／ 前回 ${rec.ok}/${rec.total}` : ""}</span>
    </button>`;
  }).join("");

  const subjCards = KAMOKU7_LIST.map(km => {
    const ids = readyRows.filter(r => r.kamoku7 === km).map(r => r.id);
    const scopeId = `${rng}_subj_${km}`;
    const rec = save.exLastScore[scopeId];
    return `
    <button type="button" class="ex-card" data-run-subj="${km}" data-run-scope="${scopeId}" ${ids.length ? "" : "disabled"}>
      <strong>科目別　${esc(km)}</strong>
      <span>対象 ${ids.length}問${rec ? ` ／ 前回 ${rec.ok}/${rec.total}` : ""}</span>
    </button>`;
  }).join("");

  app.innerHTML = `
  <section class="page">
    <div class="page-bg" style="background-image:url('assets/bg/bg_shibuya_night.webp?v=20261217b')"></div>
    <div class="page-inner">
      <h2 class="sec-h">実戦演習・模擬試験</h2>

      <!-- Priority Focus 107-111 -->
      <div class="focus-panel">
        <div style="font-size:.96rem;font-weight:900;color:#fef08a;margin-bottom:8px">重点5回（第107〜111回）　回別演習・本番模試</div>
        <div class="kai-grid">${focusKais}</div>
      </div>

      <!-- Review & Range Filters -->
      <h3 class="sec-sub-h">復習・弱点演習</h3>
      <div class="card-grid">
        <button type="button" class="ex-card" id="btnExRetry" ${retryIds.length ? "" : "disabled"}>
          <strong>解き直し</strong>
          <span>対象 ${retryIds.length}問</span>
        </button>
        <button type="button" class="ex-card" id="btnExStar" ${starIds.length ? "" : "disabled"}>
          <strong>★ 要復習の印</strong>
          <span>登録 ${starIds.length}問</span>
        </button>
        <button type="button" class="ex-card" id="btnExUnsolved" ${unsolvedIds.length ? "" : "disabled"}>
          <strong>未解答だけ</strong>
          <span>選択範囲 ${unsolvedIds.length}問</span>
        </button>
        <button type="button" class="ex-card" id="btnExPair">
          <strong>連問（複合問題）連続演習</strong>
          <span>重点5回 症例・処方連問</span>
        </button>
      </div>

      <!-- Keyword Search -->
      <div class="search-box">
        <div style="font-size:.88rem;font-weight:900;color:#7dd3fc;margin-bottom:8px">言葉で探す（薬物名・疾患名・回・問番号）</div>
        <div class="search-row">
          <input type="search" id="searchInp" class="search-inp" placeholder="例 111回 問122 ／ ダビガトラン ／ メトホルミン ／ 腎性貧血">
          <button type="button" class="navbtn" id="btnDoSearch">探す</button>
          <button type="button" class="btn-primary" id="btnQuizSearchHits" disabled>ヒット問を演習</button>
        </div>
        <div id="searchStatus" style="font-size:.78rem;color:var(--ink-dim);margin-top:6px"></div>
        <div id="searchHitsBox" class="search-hits"></div>
      </div>

      <!-- Time-Limited Mock Exams -->
      <h3 class="sec-sub-h">時間制限つき模試（重点5回シャッフル形式）</h3>
      <div class="card-grid">
        <button type="button" class="ex-card" data-quick-mock="half30">
          <strong>30問ハーフ模試（30分）</strong>
          <span>必須10問・理論10問・実践10問</span>
        </button>
        <button type="button" class="ex-card" data-quick-mock="hissu90">
          <strong>必須90問　本番形式（90分）</strong>
          <span>7科目配分・70%および各科目30%判定</span>
        </button>
        <button type="button" class="ex-card" data-quick-mock="riron105">
          <strong>理論105問　本番形式（265分）</strong>
          <span>重点5回の理論問題から105問</span>
        </button>
        <button type="button" class="ex-card" data-quick-mock="jissen150">
          <strong>実践150問　本番形式（380分）</strong>
          <span>重点5回の実践問題から150問</span>
        </button>
      </div>

      <!-- Scope Switch for Kubun / Subject / All Shuffle -->
      <h3 class="sec-sub-h">区分別・科目別・全範囲シャッフル</h3>
      <div class="seg-row">
        <button type="button" class="seg-btn ${rng === "focus" ? "on" : ""}" data-ex-range="focus">重点5回（107〜111）</button>
        <button type="button" class="seg-btn ${rng === "all" ? "on" : ""}" data-ex-range="all">全10回（102〜111）</button>
        <button type="button" class="seg-btn ${rng === "extra" ? "on" : ""}" data-ex-range="extra">追加5回（102〜106）</button>
      </div>
      <div class="card-grid">
        ${kubunCards}
        <button type="button" class="ex-card" id="btnExAllShuffle" ${readyRows.length ? "" : "disabled"}>
          <strong>全範囲シャッフル（最大30問ずつ出題）</strong>
          <span>選択範囲 ${readyRows.length}問から無作為抽出</span>
        </button>
      </div>

      <h3 class="sec-sub-h">7科目別演習</h3>
      <div class="card-grid">${subjCards}</div>

      <!-- Additional Practice 102-106 -->
      <div class="extra-panel">
        <div style="font-size:.92rem;font-weight:900;color:#bae6fd;margin-bottom:8px">追加演習（第102〜106回）　重点5回のあとの掘り下げ・正文確認</div>
        <div class="kai-grid">${extraKais}</div>
      </div>

      ${bottomTitleBarHtml()}
    </div>
  </section>`;

  // Event bindings
  document.querySelectorAll("[data-ex-range]").forEach(b => {
    b.onclick = () => { save.exRange = b.dataset.exRange; persist(); renderExerciseMenu(); };
  });
  document.querySelectorAll("[data-start-kai]").forEach(b => {
    b.onclick = () => startKaiExercise(Number(b.dataset.startKai));
  });
  document.querySelectorAll("[data-mock-kai]").forEach(b => {
    b.onclick = () => openKaiMockConfirm(Number(b.dataset.mockKai));
  });
  document.querySelectorAll("[data-open-seibun-kai]").forEach(b => {
    b.onclick = () => {
      drillState.tab = "seibun";
      drillState.range = "all";
      drillState.kaiFilter = Number(b.dataset.openSeibunKai);
      pushView({ name: "drillMenu" });
    };
  });

  document.getElementById("btnExRetry").onclick = () => startExerciseFromIndexIds("retryQueue", "解き直し演習", retryIds, true);
  document.getElementById("btnExStar").onclick = () => startExerciseFromIndexIds("starOnly", "★要復習演習", starIds, true);
  document.getElementById("btnExUnsolved").onclick = () => startExerciseFromIndexIds(`${rng}_unsolved`, "未解答演習", shuffleArr(unsolvedIds).slice(0, 30), false);
  document.getElementById("btnExPair").onclick = () => startPairExercise(rng);

  document.querySelectorAll("[data-run-kubun]").forEach(b => {
    b.onclick = () => {
      const kb = b.dataset.runKubun;
      const ids = shuffleArr(readyRows.filter(r => r.kubun === kb).map(r => r.id)).slice(0, 30);
      startExerciseFromIndexIds(b.dataset.runScope, b.dataset.runLabel, ids, false);
    };
  });
  document.querySelectorAll("[data-run-subj]").forEach(b => {
    b.onclick = () => {
      const km = b.dataset.runSubj;
      const ids = shuffleArr(readyRows.filter(r => r.kamoku7 === km).map(r => r.id)).slice(0, 30);
      startExerciseFromIndexIds(b.dataset.runScope, `科目別　${km}`, ids, false);
    };
  });
  document.getElementById("btnExAllShuffle").onclick = () => {
    const ids = shuffleArr(readyRows.map(r => r.id)).slice(0, 30);
    startExerciseFromIndexIds(`${rng}_all`, "全範囲シャッフル演習", ids, false);
  };

  document.querySelectorAll("[data-quick-mock]").forEach(b => {
    b.onclick = () => startQuickMock(b.dataset.quickMock);
  });

  // Search logic
  let currentSearchPlayableIds = [];
  const runSearch = async () => {
    const kwRaw = document.getElementById("searchInp").value.trim();
    const stEl = document.getElementById("searchStatus");
    const box = document.getElementById("searchHitsBox");
    const qBtn = document.getElementById("btnQuizSearchHits");
    if (!kwRaw) {
      stEl.textContent = "検索したい言葉を入力してください";
      box.innerHTML = "";
      qBtn.disabled = true;
      return;
    }
    stEl.textContent = "検索対象のデータを読み込んでいます……";
    const targetKais = rng === "extra" ? [102,103,104,105,106] : (rng === "all" ? [102,103,104,105,106,107,108,109,110,111] : [107,108,109,110,111]);
    // Also detect explicit "105回" in query
    const mKai = kwRaw.match(/(10[2-9]|11[01])\s*回?/);
    const kaisToLoad = mKai ? [...new Set([Number(mKai[1]), ...targetKais])] : targetKais;
    const ok = await ensureKaiLoaded(kaisToLoad);
    if (!ok) return;

    const terms = kwRaw.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = [];
    kaisToLoad.forEach(k => {
      const kd = KAI_CACHE.get(k);
      if (!kd) return;
      kd.questions.forEach(q => {
        const hay = [
          q.id, `第${q.kai}回`, `${q.kai}回`, `問${q.q}`, q.kubun, q.kamoku, q.kamoku7,
          q.stem || "", ...(q.choices || []),
          (q.exp && q.exp.technique) || "", (q.exp && q.exp.knowledge) || "",
          ...(((q.exp && q.exp.seibun) || []).map(s => s.t))
        ].join(" ").toLowerCase();
        if (terms.every(t => hay.includes(t))) hits.push(q);
      });
    });

    currentSearchPlayableIds = hits.filter(isQuizPlayable).map(q => q.id);
    qBtn.disabled = currentSearchPlayableIds.length === 0;
    stEl.textContent = `一致 ${hits.length}件（うち通常演習可能 ${currentSearchPlayableIds.length}問）`;
    box.innerHTML = hits.slice(0, 60).map(q => {
      const playable = isQuizPlayable(q);
      return `
      <button type="button" class="hit-item" data-hit-qid="${q.id}">
        <span style="font-size:.82rem"><strong>第${q.kai}回 問${q.q}（${esc(q.kubun)}・${esc(q.kamoku || q.kamoku7)}）</strong><br>
        <span style="color:#cbd5e1">${esc((q.stem || (q.exp && q.exp.seibun && q.exp.seibun[0] && q.exp.seibun[0].t) || "").slice(0, 52))}…</span></span>
        <span class="badge ${playable ? "done" : "todo"}">${playable ? "演習" : "正文閲覧"}</span>
      </button>`;
    }).join("");

    box.querySelectorAll("[data-hit-qid]").forEach(btn => {
      btn.onclick = () => {
        const q = Q_MAP[btn.dataset.hitQid];
        if (!q) return;
        if (isQuizPlayable(q)) {
          launchQuizList("exercise", "search_single", `検索　${formatSourceLabel(q)}`, [q.id]);
        } else {
          openSingleSeibunViewer(q);
        }
      };
    });
  };
  document.getElementById("btnDoSearch").onclick = runSearch;
  document.getElementById("searchInp").addEventListener("keydown", e => { if (e.key === "Enter") runSearch(); });
  document.getElementById("btnQuizSearchHits").onclick = () => {
    if (currentSearchPlayableIds.length) {
      launchQuizList("exercise", "search_hits", "検索ヒット演習", currentSearchPlayableIds.slice(0, 50));
    }
  };

  bindBottomTitleBtn();
}

function openSingleSeibunViewer(q) {
  drillState.tab = "seibun";
  drillState.title = `正文確認　${formatSourceLabel(q)}`;
  drillState.cards = [q];
  drillState.idx = 0;
  drillState.flipped = true;
  drillState.okCount = 0;
  drillState.revCount = 0;
  pushView({ name: "drillPlay" });
}

async function startKaiExercise(kai) {
  const ok = await ensureKaiLoaded([kai]);
  if (!ok) return;
  const kd = KAI_CACHE.get(kai);
  const playable = (kd.questions || []).filter(isQuizPlayable).map(q => q.id);
  if (!playable.length) {
    showToast(`第${kai}回には現在演習に出せる問題文収録問がありません。正文帳をご利用ください。`, false);
    return;
  }
  launchQuizList("exercise", `kai_${kai}`, `第${kai}回　過去問演習`, playable);
}

async function startPairExercise(rng) {
  const kais = rng === "extra" ? [102,103,104,105,106] : [107,108,109,110,111];
  const ok = await ensureKaiLoaded(kais);
  if (!ok) return;
  const pairQids = [];
  kais.forEach(k => {
    const kd = KAI_CACHE.get(k);
    if (!kd) return;
    kd.questions.forEach(q => {
      if (q.pair && isQuizPlayable(q)) pairQids.push(q.id);
    });
  });
  if (!pairQids.length) {
    showToast("対象の連問が見つかりませんでした。", false);
    return;
  }
  launchQuizList("exercise", `${rng}_pairs`, "連問（複合問題）演習", pairQids.slice(0, 40));
}

async function startExerciseFromIndexIds(scopeId, label, indexIds, doShuffle) {
  if (!indexIds || !indexIds.length) {
    showToast("対象の問題がありません。", false);
    return;
  }
  // Load ONLY the Kai files needed for the selected IDs!
  const kais = [...new Set(indexIds.map(id => INDEX_BY_ID[id] ? INDEX_BY_ID[id].kai : Number(id.slice(1, 4))))];
  const ok = await ensureKaiLoaded(kais);
  if (!ok) return;
  let playable = indexIds.filter(id => isQuizPlayable(Q_MAP[id]));
  if (doShuffle) playable = shuffleArr(playable);
  if (!playable.length) {
    showToast("問題文と図がそろった出題可能な問がありません。正文帳をご利用ください。", false);
    return;
  }
  launchQuizList("exercise", scopeId, label, playable);
}

function launchQuizList(mode, scopeId, label, qids) {
  stopMockTimer();
  state.mode = mode;
  state.epId = null;
  state.epObj = null;
  state.exScope = scopeId;
  state.exLabel = label;
  state.qIds = qids.slice();
  state.qIdx = 0;
  state.correctCount = 0;
  state.streak = 0;
  state.answeredMap = {};
  state.wrongLog = [];
  state.phase = "quiz";
  resetQuestionUI();
  pushView({ name: "play" });
}

/* ==========================================================================
   15. MOCK EXAMS & OFFICIAL SCORING (Section 5 Pass Criteria + Kinki Note)
   ========================================================================== */
async function openKaiMockConfirm(kai) {
  const ok = await ensureKaiLoaded([kai]);
  if (!ok) return;
  const kd = KAI_CACHE.get(kai);
  const playable = (kd.questions || []).filter(isQuizPlayable);
  if (!playable.length) {
    showToast(`第${kai}回は問題文未収録のため模試を組めません。問題文追加後に自動で有効になります。`, false);
    return;
  }
  pushView({ name: "mockConfirm", kai });
}

function renderMockConfirm(kai) {
  const kd = KAI_CACHE.get(kai);
  const sc = kd.scoring || SCORING_BY_KAI[String(kai)] || { pass1: 213, full1: 345 };
  const playable = (kd.questions || []).filter(isQuizPlayable);
  const excludedCnt = playable.filter(q => q.ansType === "採点除外").length;
  const actualFull = playable.length - excludedCnt;
  const hissuCnt = playable.filter(q => q.kubun === "必須" && q.ansType !== "採点除外").length;
  const estMinutes = Math.max(30, Math.round(playable.length * 2.1));

  app.innerHTML = `
  <section class="page">
    <div class="page-bg" style="background-image:url('assets/bg/bg_court.webp?v=20261217b')"></div>
    <div class="page-inner" style="max-width:700px">
      <h2 class="sec-h">第${kai}回　本番形式模試</h2>
      <div class="q-card" style="display:flex;flex-direction:column;gap:10px">
        <div style="font-size:1.05rem;font-weight:900;color:#fef08a">出題数と合格基準の確認</div>
        <table class="score-table">
          <tr><th>公式合格基準（1問1点）</th><td>${sc.pass1}点 ／ ${sc.full1}点満点（発表値 ${sc.pass1 * 2}／${sc.full1 * 2}点）</td></tr>
          <tr><th>今回模試に入る問数</th><td>${playable.length}問（採点対象満点 ${actualFull}点${excludedCnt ? `・採点除外 ${excludedCnt}問` : ""}）</td></tr>
          <tr><th>必須問題の基準</th><td>必須配点（今回${hissuCnt}点）の70%以上、かつ7科目それぞれ配点の30%以上</td></tr>
          <tr><th>制限時間</th><td>${estMinutes}分（途中での一括採点・ジャンプ移動可）</td></tr>
          <tr><th>禁忌肢の扱い</th><td>禁忌肢は公表されていないため判定対象外</td></tr>
        </table>
        <div class="action-row" style="margin-top:8px">
          <button type="button" class="btn-primary" id="btnStartKaiMock">第${kai}回 模試を開始する</button>
          <button type="button" class="navbtn" id="btnCancelKaiMock">演習メニューへ戻る</button>
        </div>
      </div>
      ${bottomTitleBarHtml()}
    </div>
  </section>`;

  document.getElementById("btnStartKaiMock").onclick = () => {
    startRealMockSession(kai, `第${kai}回 本番模試`, playable.map(q => q.id), estMinutes);
  };
  document.getElementById("btnCancelKaiMock").onclick = goBack;
  bindBottomTitleBtn();
}

async function startQuickMock(kind) {
  const ok = await ensureKaiLoaded([107, 108, 109, 110, 111]);
  if (!ok) return;
  const allFocusPlayable = [107, 108, 109, 110, 111].flatMap(k => (KAI_CACHE.get(k).questions || []).filter(isQuizPlayable));
  let qids = [], label = "", mins = 30;
  if (kind === "half30") {
    const h = shuffleArr(allFocusPlayable.filter(q => q.kubun === "必須")).slice(0, 10);
    const r = shuffleArr(allFocusPlayable.filter(q => q.kubun === "理論")).slice(0, 10);
    const j = shuffleArr(allFocusPlayable.filter(q => q.kubun === "実践")).slice(0, 10);
    qids = [...h, ...r, ...j].map(q => q.id);
    label = "30問ハーフ模試";
    mins = 30;
  } else if (kind === "hissu90") {
    // Respect 7-subject distribution (15,10,15,15,15,10,10)
    const quotas = { "物理・化学・生物":15, "衛生":10, "薬理":15, "薬剤":15, "病態・薬物治療":15, "法規・制度・倫理":10, "実務":10 };
    KAMOKU7_LIST.forEach(km => {
      const sub = shuffleArr(allFocusPlayable.filter(q => q.kubun === "必須" && q.kamoku7 === km)).slice(0, quotas[km]);
      qids.push(...sub.map(q => q.id));
    });
    label = "必須90問 本番形式模試";
    mins = 90;
  } else if (kind === "riron105") {
    qids = shuffleArr(allFocusPlayable.filter(q => q.kubun === "理論")).slice(0, 105).map(q => q.id);
    label = "理論105問 本番形式模試";
    mins = 265;
  } else {
    qids = shuffleArr(allFocusPlayable.filter(q => q.kubun === "実践")).slice(0, 150).map(q => q.id);
    label = "実践150問 本番形式模試";
    mins = 380;
  }
  startRealMockSession(null, label, qids, mins);
}

function startRealMockSession(kai, label, qids, minutes) {
  stopMockTimer();
  state.mode = "mock";
  state.mockKai = kai;
  state.mockLabel = label;
  state.exScope = kai ? `mock_${kai}` : `mock_${label}`;
  state.qIds = qids.slice();
  state.qIdx = 0;
  state.mockAnswers = {};
  state.mockPaletteOpen = false;
  state.mockSecLeft = minutes * 60;
  state.phase = "mockPlay";

  mockTimerId = setInterval(() => {
    state.mockSecLeft--;
    const el = document.getElementById("mockTimerDisp");
    if (el) el.textContent = `残り ${fmtClock(state.mockSecLeft)}`;
    if (state.mockSecLeft <= 0) {
      stopMockTimer();
      showToast("制限時間に達したため採点に移ります。", false);
      gradeAndFinishMock();
    }
  }, 1000);

  pushView({ name: "play" });
}

function renderMockPlay() {
  const q = Q_MAP[state.qIds[state.qIdx]];
  const totalQ = state.qIds.length;
  const need = effectiveNeed(q);
  const curSel = state.mockAnswers[q.id] || [];
  const answeredCnt = Object.keys(state.mockAnswers).filter(id => (state.mockAnswers[id] || []).length > 0).length;
  const spk = CAST_MAP["ijichi"];

  const figHtml = questionFigHtml(q);

  const choicesHtml = (q.choices || []).map((txt, idx) => {
    const num = idx + 1;
    const isSel = curSel.includes(num);
    return `
    <button type="button" class="choice-btn ${isSel ? "sel" : ""}" data-mock-cnum="${num}">
      <span class="c-num">${num}</span>
      <span>${esc(txt)}</span>
    </button>`;
  }).join("");

  const paletteHtml = state.mockPaletteOpen ? `
    <div class="q-card">
      <div style="font-size:.82rem;font-weight:800;color:#93c5fd;margin-bottom:6px">問番号ジャンプ（解答済 ${answeredCnt}/${totalQ}問）</div>
      <div class="jump-grid">
        ${state.qIds.map((id, i) => {
          const fq = Q_MAP[id];
          const done = (state.mockAnswers[id] || []).length >= effectiveNeed(fq);
          return `<button type="button" class="jump-cell ${done ? "done" : ""} ${i === state.qIdx ? "cur" : ""}" data-jump-idx="${i}">${fq ? fq.q : (i + 1)}</button>`;
        }).join("")}
      </div>
    </div>` : "";

  app.innerHTML = `
  <section class="quiz-shell">
    <div class="page-bg" style="background-image:url('assets/bg/bg_court.webp?v=20261217b')"></div>
    <div class="quiz-grid">
      <aside class="quiz-visual">
        <img class="stage-bg" src="assets/bg/bg_court.webp?v=20261217b" alt="">
        <div class="qv-shade"></div>
        <div class="qv-inner">
          <div class="qv-portrait"><img id="mockSpkImg" src="${esc(getPortraitPath(spk.id, "normal"))}" alt="${esc(spk.name)}"></div>
          <div class="qv-meta">
            <div class="qv-qcount">${esc(state.mockLabel)} ／ ${state.qIdx + 1} / ${totalQ}問</div>
            <div class="qv-src">出典　${esc(formatSourceLabel(q))}</div>
            <div class="qv-bubble"><strong>${esc(spk.name)}</strong>　恐縮です。本番形式のため、採点ボタンを押すまで正誤は伏せて進行します。現在 ${answeredCnt}/${totalQ}問を選択済みです。</div>
          </div>
        </div>
      </aside>

      <div class="quiz-main">
        <div class="jjk-hud">
          <span class="timer-pill" id="mockTimerDisp">残り ${fmtClock(state.mockSecLeft)}</span>
          <button type="button" class="hud-mini-btn" id="btnTogglePalette">問一覧 (${answeredCnt}/${totalQ})</button>
          <button type="button" class="hud-mini-btn ${(save.starred && save.starred[q.id]) ? "star-on" : ""}" id="btnMockStar">${(save.starred && save.starred[q.id]) ? "★ 要復習ON" : "☆ 要復習"}</button>
          <button type="button" class="btn-primary" id="btnFinishMockNow" style="margin-left:auto;min-height:44px;padding:6px 12px;font-size:.8rem">採点して結果を見る</button>
        </div>

        ${paletteHtml}

        <div class="q-card">
          <div class="q-badge-row">
            <span class="q-pill">出典　${esc(formatSourceLabel(q))}</span>
            <span class="q-pill">${esc(q.kamoku || q.kamoku7)}</span>
            <span class="q-pill ${need >= 2 ? "pick2" : ""}">${need}つ選べ</span>
          </div>
          <p class="q-stem">${esc(q.stem)}</p>
          ${figHtml}
        </div>

        <div class="choices">${choicesHtml}</div>

        <div class="action-row" style="justify-content:space-between">
          <button type="button" class="navbtn" id="btnMockPrev" ${state.qIdx === 0 ? "disabled" : ""}>← 前の問</button>
          ${state.qIdx + 1 < totalQ
            ? `<button type="button" class="btn-primary" id="btnMockNext">次の問へ →</button>`
            : `<button type="button" class="btn-primary" id="btnMockSubmitEnd">全問終了・採点する →</button>`}
        </div>
        ${bottomTitleBarHtml()}
      </div>
    </div>
  </section>`;

  const sImg = document.getElementById("mockSpkImg");
  if (sImg) sImg.onerror = () => { sImg.src = FALLBACK_SVG; };
  document.querySelectorAll(".zoomable-fig").forEach(im => { im.onclick = () => openLightbox(im.src); });

  document.querySelectorAll("[data-mock-cnum]").forEach(btn => {
    btn.onclick = () => {
      const num = Number(btn.dataset.mockCnum);
      let arr = (state.mockAnswers[q.id] || []).slice();
      if (need === 1) arr = [num];
      else {
        if (arr.includes(num)) arr = arr.filter(x => x !== num);
        else if (arr.length < need) arr.push(num);
        else arr = [...arr.slice(1), num];
      }
      state.mockAnswers[q.id] = arr;
      renderMockPlay();
    };
  });

  document.getElementById("btnTogglePalette").onclick = () => { state.mockPaletteOpen = !state.mockPaletteOpen; renderMockPlay(); };
  document.querySelectorAll("[data-jump-idx]").forEach(b => {
    b.onclick = () => { state.qIdx = Number(b.dataset.jumpIdx); state.mockPaletteOpen = false; renderMockPlay(); window.scrollTo(0, 0); };
  });
  document.getElementById("btnMockStar").onclick = () => {
    if (save.starred[q.id]) delete save.starred[q.id];
    else save.starred[q.id] = true;
    persist();
    renderMockPlay();
  };
  document.getElementById("btnMockPrev").onclick = () => { if (state.qIdx > 0) { state.qIdx--; renderMockPlay(); window.scrollTo(0, 0); } };
  const bNxt = document.getElementById("btnMockNext");
  if (bNxt) bNxt.onclick = () => { state.qIdx++; renderMockPlay(); window.scrollTo(0, 0); };
  const bEnd = document.getElementById("btnMockSubmitEnd");
  if (bEnd) bEnd.onclick = gradeAndFinishMock;
  document.getElementById("btnFinishMockNow").onclick = gradeAndFinishMock;

  bindBottomTitleBtn();
}

function gradeAndFinishMock() {
  stopMockTimer();
  let score = 0;
  const wrongLog = [];
  const runResults = [];
  state.qIds.forEach(id => {
    const q = Q_MAP[id];
    const sel = state.mockAnswers[id] || [];
    const res = judgeQuestion(q, sel);
    if (!res.excluded) {
      if (!save.qStats[id]) save.qStats[id] = { ok: 0, ng: 0, lastOk: false };
      if (res.ok) {
        score++;
        save.qStats[id].ok++;
        save.qStats[id].lastOk = true;
        delete save.retryQueue[id];
      } else {
        save.qStats[id].ng++;
        save.qStats[id].lastOk = false;
        save.retryQueue[id] = true;
        wrongLog.push({ id, sel, usedLife: false });
      }
      runResults.push({ id, ok: res.ok, usedLife: false });
    }
  });
  state.correctCount = score;
  state.wrongLog = wrongLog;
  save.recentRuns.push({ ts: Date.now(), mode: "mock", results: runResults });
  if (save.recentRuns.length > 3) save.recentRuns = save.recentRuns.slice(-3);
  state.phase = "mockResult";
  persist();
  render();
  window.scrollTo(0, 0);
}

function renderMockResult() {
  const qs = state.qIds.map(id => Q_MAP[id]).filter(Boolean);
  const excludedCnt = qs.filter(q => q.ansType === "採点除外").length;
  const actualFull = qs.length - excludedCnt;
  const totalScore = state.correctCount;
  const totalPct = actualFull ? Math.round(totalScore * 1000 / actualFull) / 10 : 0;

  // Official Kai scoring if Kai Mock
  const kai = state.mockKai;
  const officialSc = kai ? ((KAI_CACHE.get(kai) && KAI_CACHE.get(kai).scoring) || SCORING_BY_KAI[String(kai)]) : null;
  const reqTotalPass = officialSc
    ? (actualFull === officialSc.full1 ? officialSc.pass1 : Math.ceil(actualFull * officialSc.pass1 / officialSc.full1))
    : Math.ceil(actualFull * 225 / 345);
  const totalOk = totalScore >= reqTotalPass;

  // Hissu 70% & 7-Subject 30% Checks
  const hissuQs = qs.filter(q => q.kubun === "必須" && q.ansType !== "採点除外");
  const hissuFull = hissuQs.length;
  const hissuScore = hissuQs.filter(q => judgeQuestion(q, state.mockAnswers[q.id] || []).ok).length;
  const hissuReq = Math.ceil(hissuFull * 0.7);
  const hissuTotalOk = hissuFull === 0 ? true : (hissuScore >= hissuReq);

  let all7SubjOk = true;
  const subjRowsHtml = KAMOKU7_LIST.map(km => {
    const hSub = hissuQs.filter(q => q.kamoku7 === km);
    const hOk = hSub.filter(q => judgeQuestion(q, state.mockAnswers[q.id] || []).ok).length;
    const hNeed = Math.ceil(hSub.length * 0.3);
    const sPass = hSub.length === 0 ? null : (hOk >= hNeed);
    if (sPass === false) all7SubjOk = false;

    const allSub = qs.filter(q => q.kamoku7 === km && q.ansType !== "採点除外");
    const allOk = allSub.filter(q => judgeQuestion(q, state.mockAnswers[q.id] || []).ok).length;

    return `
    <tr>
      <td><strong>${esc(km)}</strong></td>
      <td>${hSub.length ? `${hOk} / ${hSub.length}点（基準${hNeed}点）` : "未出題"}</td>
      <td>${sPass === null ? `<span class="badge todo">未出題</span>` : (sPass ? `<span class="badge done">30%達成</span>` : `<span class="badge doing" style="border-color:#f87171;color:#fecaca">30%未達</span>`)}</td>
      <td>${allSub.length ? `${allOk} / ${allSub.length}点` : "—"}</td>
    </tr>`;
  }).join("");

  const overallPass = totalOk && hissuTotalOk && all7SubjOk;

  // Save to mockHistory once
  if (!state.mockSavedFlag) {
    state.mockSavedFlag = true;
    save.mockHistory.unshift({
      ts: Date.now(),
      label: state.mockLabel,
      kai: kai,
      score: totalScore,
      full: actualFull,
      pass: overallPass
    });
    if (save.mockHistory.length > 20) save.mockHistory.length = 20;
    persist();
  }

  const wrongCardsHtml = state.wrongLog.slice(0, 60).map(w => {
    const q = Q_MAP[w.id];
    const fig = questionFigHtml(q);
    return `
    <div class="q-card" style="margin-bottom:10px">
      <div class="q-badge-row">
        <span class="q-pill">出典　${esc(formatSourceLabel(q))}</span>
        <span class="q-pill">${esc(q.kamoku || q.kamoku7)}</span>
        <span class="q-pill pick2">正答　${esc((q.ans || []).join("・"))}</span>
      </div>
      <p style="margin:4px 0 8px;font-size:.9rem;white-space:pre-wrap">${esc(q.stem)}</p>
      ${fig}
      <div style="font-size:.85rem;color:#bae6fd;margin-top:6px">${esc((q.exp && q.exp.technique) || "")}</div>
    </div>`;
  }).join("");

  app.innerHTML = `
  <section class="page">
    <div class="page-bg" style="background-image:url('assets/bg/bg_court.webp?v=20261217b')"></div>
    <div class="page-inner" style="max-width:860px">
      <h2 class="sec-h">${esc(state.mockLabel)}　判定結果</h2>

      <div class="q-card" style="text-align:center;padding:20px">
        <div style="font-size:1.45rem;font-weight:900;color:${overallPass ? "#34d399" : "#f87171"}">
          ${overallPass ? "合格基準　達成" : "合格基準　未達"}
        </div>
        <div style="font-size:2.15rem;font-weight:900;color:var(--gold);margin:6px 0">
          合計 ${totalScore} / ${actualFull} 点（${totalPct}%）
        </div>
        <div style="font-size:.86rem;color:#e2e8f0">
          模試に入れた問数 ${qs.length}問（採点対象満点 ${actualFull}点${excludedCnt ? `・採点除外 ${excludedCnt}問` : ""}）
          ${officialSc ? `<br>第${kai}回 公式合格基準 ${officialSc.pass1} / ${officialSc.full1}点（1問2点換算 ${officialSc.pass1 * 2} / ${officialSc.full1 * 2}点）` : ""}
          ${(officialSc && actualFull < officialSc.full1) ? `<br>今回の収録問数に対する換算合格ライン ${reqTotalPass} / ${actualFull}点` : ""}
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:12px">
          <span class="badge ${totalOk ? "done" : "doing"}">総得点基準 ${totalOk ? "達成" : `あと${reqTotalPass - totalScore}点`}</span>
          <span class="badge ${hissuTotalOk ? "done" : "doing"}">必須70%基準 ${hissuFull ? `${hissuScore}/${hissuFull}点（${hissuTotalOk ? "達成" : "未達"}）` : "未出題"}</span>
          <span class="badge ${all7SubjOk ? "done" : "doing"}">必須7科目各30%基準 ${all7SubjOk ? "達成" : "未達科目あり"}</span>
        </div>

        <div style="margin-top:10px;font-size:.76rem;color:var(--ink-dim)">
          禁忌肢は判定していません（どの選択肢が禁忌肢か公表されていないため）。
        </div>

        <div class="action-row" style="justify-content:center;margin-top:16px">
          ${state.wrongLog.length > 0 ? `<button type="button" class="btn-primary" id="btnRetryMockWrong">間違えた${state.wrongLog.length}問を解き直す</button>` : ""}
          <button type="button" class="navbtn" id="btnBackExMenu">実戦演習へ戻る</button>
        </div>
      </div>

      <h3 class="sec-sub-h">7科目ごとの得点と必須30%判定</h3>
      <div class="q-card" style="overflow-x:auto">
        <table class="score-table">
          <thead><tr><th>7科目</th><th>必須の得点／配点</th><th>必須30%判定</th><th>全体の得点／配点</th></tr></thead>
          <tbody>${subjRowsHtml}</tbody>
        </table>
      </div>

      <h3 class="sec-sub-h">間違えた問の確認（${state.wrongLog.length}問）</h3>
      ${state.wrongLog.length === 0 ? `<div class="q-card" style="color:#34d399;font-weight:800">採点対象の全問に正解しました！</div>` : wrongCardsHtml}

      ${bottomTitleBarHtml()}
    </div>
  </section>`;

  document.querySelectorAll(".zoomable-fig").forEach(im => { im.onclick = () => openLightbox(im.src); });
  const bRw = document.getElementById("btnRetryMockWrong");
  if (bRw) bRw.onclick = () => launchQuizList("exercise", "mock_retry", "模試の解き直し", state.wrongLog.map(w => w.id));
  document.getElementById("btnBackExMenu").onclick = () => { viewStack = [{ name:"title" }, { name:"exerciseMenu" }]; render(); };
  bindBottomTitleBtn();
}

/* ==========================================================================
   16. BOSS BATTLE "特級討伐" (Last 3 Runs Weaknesses or Initial 10-Q Mock Boss)
   ========================================================================== */
const MOCK_BOSS_DEFAULT_IDS = [
  "k111_026","k111_071","k111_093","k111_105","k111_122",
  "k111_152","k111_177","k111_191","k111_212","k111_254"
];
function getBossCandidateIds() {
  const runs = (save.recentRuns || []).slice(-3);
  const seen = new Set();
  const weak = [];
  runs.forEach(r => {
    (r.results || []).forEach(it => {
      if ((!it.ok || it.usedLife) && !seen.has(it.id)) {
        seen.add(it.id);
        weak.push(it.id);
      }
    });
  });
  if (weak.length > 0) return { isMock: false, ids: weak.slice(0, 15) };
  return { isMock: true, ids: MOCK_BOSS_DEFAULT_IDS.slice() };
}

async function startBossBattle() {
  const pool = getBossCandidateIds();
  const kais = pool.ids.map(id => INDEX_BY_ID[id] ? INDEX_BY_ID[id].kai : Number(id.slice(1, 4)));
  const ok = await ensureKaiLoaded(kais);
  if (!ok) return;
  const validIds = pool.ids.filter(id => isQuizPlayable(Q_MAP[id]));
  if (!validIds.length) return;

  const bosses = [
    { id:"sukuna", name:"両面宿儺", bg:"assets/bg/bg_domain.webp?v=20261217b" },
    { id:"kenjaku", name:"羂索", bg:"assets/bg/bg_lab.webp?v=20261217b" },
    { id:"mahito", name:"真人", bg:"assets/bg/bg_shibuya_night.webp?v=20261217b" },
    { id:"jogo", name:"漏瑚", bg:"assets/bg/bg_tactics.webp?v=20261217b" }
  ];
  const boss = bosses[Math.floor(Math.random() * bosses.length)];
  stopMockTimer();
  state.mode = "boss";
  state.boss = boss;
  state.bossMock = pool.isMock;
  state.bossMaxHp = validIds.length;
  state.bossHp = validIds.length;
  state.exScope = "boss";
  state.exLabel = `特級討伐　対 ${boss.name}`;
  state.qIds = validIds;
  state.qIdx = 0;
  state.correctCount = 0;
  state.streak = 0;
  state.answeredMap = {};
  state.wrongLog = [];
  state.phase = "quiz";
  resetQuestionUI();
  pushView({ name: "play" });
}

/* ==========================================================================
   17. STANDARD QUIZ & EXPLANATION & LIFELINES & VARIANT DRILL
   ========================================================================== */
function resetQuestionUI() {
  state.selected = [];
  state.judged = false;
  state.lifePanelOpen = false;
  state.activeLifeResult = null;
  state.hidden50 = [];
  state.usedLifeThisQ = false;
  varState.open = false;
}
function restoreQuestionFromMap() {
  resetQuestionUI();
  const qid = state.qIds[state.qIdx];
  const prev = state.answeredMap[qid];
  if (prev) {
    state.selected = (prev.sel || []).slice();
    state.judged = true;
    state.usedLifeThisQ = !!prev.usedLife;
  }
}

function getLifeScopeKey() {
  if (state.mode === "story") return `story_ch${state.chNum}`;
  if (state.mode === "boss") return "boss_run";
  return `ex_${state.exScope}`;
}
function isLifeUsed(kind) {
  const k = getLifeScopeKey();
  return !!(save.life[k] && save.life[k][kind]);
}
function markLifeUsed(kind) {
  const k = getLifeScopeKey();
  if (!save.life[k]) save.life[k] = {};
  save.life[k][kind] = true;
  persist();
}

function renderPlay() {
  if (state.mode === "mock") {
    if (state.phase === "mockResult") renderMockResult();
    else renderMockPlay();
    return;
  }
  if (state.phase === "scene") renderNovelScene();
  else if (state.phase === "done") renderStandardResult();
  else renderQuizScreen();
}

function renderQuizScreen() {
  const qid = state.qIds[state.qIdx];
  const q = Q_MAP[qid];
  const totalQ = state.qIds.length;
  const need = effectiveNeed(q);

  // Determine speaker, mood, and bubble (19-4 story-specific, or subject-specific in exercise/boss)
  let spk = pickGuideForQuestion(q, state.qIdx);
  let mood = "normal";
  let bubble = voiceLine(spk, "intro", q);
  let bgPath = "assets/bg/bg_shibuya_night.webp?v=20261217b";

  if (state.mode === "story" && state.epObj) {
    bgPath = state.epObj.bg || "assets/bg/bg_tactics.webp?v=20261217b";
    const qm = (state.epObj.qMeta || {})[q.id];
    if (qm) {
      spk = CAST_MAP[qm.spk] || spk;
      mood = qm.mood || "normal";
      bubble = qm.intro;
      if (state.judged) {
        const res = judgeQuestion(q, state.selected);
        const rObj = res.ok ? qm.ok : qm.ng;
        if (rObj) {
          spk = CAST_MAP[rObj.spk] || spk;
          mood = rObj.mood || (res.ok ? "smile" : "tense");
          bubble = rObj.t;
        }
      }
    }
  } else if (state.mode === "boss" && state.boss) {
    bgPath = state.boss.bg;
    if (state.judged) {
      const res = judgeQuestion(q, state.selected);
      mood = res.ok ? "smile" : "tense";
      bubble = voiceLine(spk, res.ok ? "ok" : "ng", q, state.boss.name);
    } else {
      bubble = voiceLine(spk, "boss", q, state.boss.name);
    }
  } else if (state.judged) {
    const res = judgeQuestion(q, state.selected);
    mood = res.ok ? "smile" : "tense";
    bubble = voiceLine(spk, res.ok ? "ok" : "ng", q);
  }

  const showExVisual = !(state.mode === "exercise" && save.exStoryOn === false);

  const figHtml = questionFigHtml(q);

  const ansSet = new Set(q.ans || []);
  const choicesHtml = (q.choices || []).map((txt, idx) => {
    const num = idx + 1;
    const isSel = state.selected.includes(num);
    const isHid = !state.judged && state.hidden50.includes(num);
    let cls = "choice-btn";
    if (isSel) cls += " sel";
    if (isHid) cls += " hidden50";
    if (state.judged) {
      if (q.ansType === "全員正解" && isSel) cls += " ans-ok";
      else if (ansSet.has(num)) cls += " ans-ok";
      else if (isSel) cls += " ans-ng";
    }
    return `
    <button type="button" class="${cls}" data-cnum="${num}" ${(state.judged || isHid) ? "disabled" : ""}>
      <span class="c-num">${num}</span>
      <span>${esc(txt)}</span>
    </button>`;
  }).join("");

  // Lifelines Panel (4 kinds, before judgment only)
  let lifeHtml = "";
  if (!state.judged && state.lifePanelOpen) {
    const uTel = isLifeUsed("tel"), u50 = isLifeUsed("f50"), uAud = isLifeUsed("aud"), uUlt = isLifeUsed("ult");
    const disable50 = u50 || q.ansType === "全員正解" || q.ansType === "採点除外" || (q.choices || []).length <= 2;
    lifeHtml = `
    <div class="life-panel">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <strong style="color:var(--gold);font-size:.9rem">補助術式（各章・各セット1回）</strong>
        <button type="button" class="navbtn" id="btnCloseLife" style="min-height:44px">閉じる</button>
      </div>
      <div class="life-grid">
        <button type="button" class="life-item" id="btnUseTel" ${uTel ? "disabled" : ""}>
          <strong>高専通信${uTel ? "（使用済）" : ""}</strong>
          <span>${esc(spk.name)}からこの問固有の急所と対比を聞く</span>
        </button>
        <button type="button" class="life-item" id="btnUse50" ${disable50 ? "disabled" : ""}>
          <strong>帳・誤答遮断${u50 ? "（使用済）" : ""}</strong>
          <span>誤りの選択肢を約半分遮断する</span>
        </button>
        <button type="button" class="life-item" id="btnUseAud" ${uAud ? "disabled" : ""}>
          <strong>呪力残滓の解析${uAud ? "（使用済）" : ""}</strong>
          <span>選択肢ごとの傾向グラフを見る</span>
        </button>
        <button type="button" class="life-item ult-btn" id="btnUseUlt" ${uUlt ? "disabled" : ""}>
          <strong>${esc(spk.name)}　${esc(spk.ult)}${uUlt ? "（使用済）" : ""}</strong>
          <span>5拍の必殺演出で誤答を砕き決め手を示す</span>
        </button>
      </div>
      ${renderActiveLifeResultHtml(q)}
    </div>`;
  } else if (!state.judged && state.activeLifeResult) {
    lifeHtml = `<div class="life-panel">${renderActiveLifeResultHtml(q)}</div>`;
  }

  // Explanation Box (Section 7 / 2回目 本体 ■ 解説の画面)
  let expHtml = "";
  if (state.judged) {
    const res = judgeQuestion(q, state.selected);
    let verdictText = "";
    if (q.ansType === "採点除外") {
      verdictText = "採点除外問（得点と満点には数えません）";
    } else if (q.ansType === "全員正解") {
      verdictText = "正解！（全員正解の問）";
    } else if (q.ansType === "いずれか") {
      verdictText = `${res.ok ? "正解！" : "不正解"}（正答候補 ${(q.ans || []).map(n => "選択肢" + n).join("・")} のうち ${q.anyOf || 1}つ選択）`;
    } else {
      verdictText = `${res.ok ? "正解！" : "不正解"}（正答　${(q.ans || []).map(n => "選択肢" + n).join("・")}）`;
    }

    const curQuizBeat = (state.mode === "story" && state.epObj) ? state.epObj.beats[state.beatIdx] : null;
    const nextBtnLabel = (curQuizBeat && curQuizBeat.type === "quiz" && state.qSubIdx + 1 >= curQuizBeat.qids.length)
      ? "ストーリーの続きへ →"
      : (state.qIdx + 1 < totalQ ? "次の問題へ →" : "結果を見る →");

    const seibunArr = (q.exp && Array.isArray(q.exp.seibun)) ? q.exp.seibun : [];
    const seibunHtml = seibunArr.length ? `
      <ul class="seibun-list">
        ${seibunArr.map(s => {
          const nums = Array.isArray(s.n) ? s.n : [];
          const hitAns = nums.some(n => ansSet.has(n));
          const lbl = nums.length ? `選択肢${nums.join("・")}　` : "";
          return `<li class="seibun-item ${hitAns ? "is-ans" : ""}"><strong>${esc(lbl)}</strong>${esc(s.t)}</li>`;
        }).join("")}
      </ul>` : `<p>選択肢正文データなし</p>`;

    expHtml = `
    <div class="exp-box" role="status" aria-live="polite">
      <div class="exp-verdict ${res.ok ? "ok" : "ng"}">${esc(verdictText)}</div>
      <div style="font-size:.8rem;font-weight:800;color:#bae6fd">
        出典　${esc(formatSourceLabel(q))} ／ ${esc(q.kamoku || q.kamoku7)}
        ${(q.exp && q.exp.approach) ? ` ／ 分類 ${esc(String(q.exp.approach).replace(/\s+/g, " "))}` : ""}
      </div>
      ${figHtml}
      ${(q.exp && q.exp.technique) ? `
      <div class="exp-sec">
        <h4>アプローチのテクニック</h4>
        <p>${esc(q.exp.technique)}</p>
      </div>` : ""}
      ${(q.exp && q.exp.knowledge) ? `
      <div class="exp-sec">
        <h4>必要な知識</h4>
        <p>${esc(q.exp.knowledge)}</p>
      </div>` : ""}
      <div class="exp-sec">
        <h4>選択肢正文集</h4>
        ${seibunHtml}
      </div>
      <div class="action-row">
        ${(q.ansType === "通常" && !q.choiceFig) ? `<button type="button" class="navbtn" id="btnToggleVariant">類題練習（シャッフル・改変）</button>` : ""}
        <button type="button" class="btn-primary" id="btnNextQuestion" style="margin-left:auto">${esc(nextBtnLabel)}</button>
      </div>
    </div>`;
  }

  const canSubmit = state.selected.length === need;
  const streak = state.streak || 0;
  const isBoss = state.mode === "boss" && state.boss;
  const bossPct = isBoss && state.bossMaxHp ? Math.max(0, Math.round(state.bossHp * 100 / state.bossMaxHp)) : 0;

  app.innerHTML = `
  <section class="quiz-shell">
    <div class="page-bg" style="background-image:url('${esc(bgPath)}')"></div>
    <div class="quiz-grid">
      ${showExVisual ? `
      <aside class="quiz-visual">
        <img class="stage-bg" src="${esc(bgPath)}" alt="">
        <div class="qv-shade"></div>
        <div class="qv-inner">
          <div class="qv-portrait"><img id="quizSpkImg" src="${esc(getPortraitPath(spk.id, mood))}" alt="${esc(spk.name)}"></div>
          <div class="qv-meta">
            <div class="qv-qcount">全${totalQ}問中　第${state.qIdx + 1}問（残り${Math.max(0, totalQ - state.qIdx - 1)}問）</div>
            <div class="qv-src">出典　${esc(formatSourceLabel(q))}</div>
            <div class="qv-bubble"><strong>${esc(spk.name)}</strong>　${esc(bubble)}</div>
          </div>
        </div>
      </aside>` : ""}

      <div class="quiz-main">
        <div class="jjk-hud">
          <span class="jjk-badge">第${state.qIdx + 1}問 / 全${totalQ}問</span>
          ${streak >= 2 ? `<span class="jjk-badge ${streak >= 3 ? "jjk-bf" : ""}">${streak >= 3 ? `黒閃 ×${streak}` : `連続${streak}問正解`}</span>` : ""}
          ${isBoss ? `<span style="font-size:.8rem;font-weight:900;color:#fca5a5">${esc(state.boss.name)} HP ${state.bossHp}/${state.bossMaxHp}</span><div class="boss-bar-wrap"><div class="boss-bar" style="width:${bossPct}%"></div></div>` : ""}
          ${state.mode === "exercise" ? `<button type="button" class="hud-mini-btn" id="btnToggleExStory">掛け合い ${save.exStoryOn !== false ? "ON" : "OFF"}</button>` : ""}
          <button type="button" class="hud-mini-btn ${(save.starred && save.starred[q.id]) ? "star-on" : ""}" id="btnStarQ" style="margin-left:auto">${(save.starred && save.starred[q.id]) ? "★ 要復習ON" : "☆ 要復習"}</button>
        </div>

        <div class="q-card">
          <div class="q-badge-row">
            <span class="q-pill">出典　${esc(formatSourceLabel(q))}</span>
            <span class="q-pill">${esc(q.kamoku || q.kamoku7)}</span>
            <span class="q-pill ${need >= 2 ? "pick2" : ""}">${need}つ選べ</span>
            ${q.ansType !== "通常" ? `<span class="q-pill pick2">${esc(q.ansType)}</span>` : ""}
          </div>
          <p class="q-stem">${esc(q.stem)}</p>
          ${!state.judged ? figHtml : ""}
        </div>

        <div class="choices">${choicesHtml}</div>

        ${!state.judged ? `
        <div class="action-row">
          <button type="button" class="navbtn" id="btnPrevQuizStep" ${(state.qIdx === 0 && !(state.mode === "story" && state.beatIdx > 0)) ? "disabled" : ""}>1つ戻る</button>
          <button type="button" class="btn-life" id="btnOpenLife">補助術式</button>
          <button type="button" class="btn-primary" id="btnJudgeAns" style="margin-left:auto" ${canSubmit ? "" : "disabled"}>回答を確定する（${state.selected.length}/${need}）</button>
        </div>` : `
        <div class="action-row">
          <button type="button" class="navbtn" id="btnPrevQuizStep" ${(state.qIdx === 0 && !(state.mode === "story" && state.beatIdx > 0)) ? "disabled" : ""}>1つ戻る</button>
          ${state.mode === "story" ? `<button type="button" class="navbtn" id="btnQuizLog">会話ログ</button>` : ""}
        </div>`}

        ${lifeHtml}
        ${expHtml}
        ${state.judged ? renderVariantHtml(q) : ""}
        ${bottomTitleBarHtml()}
      </div>
    </div>
  </section>`;

  const spkIm = document.getElementById("quizSpkImg");
  if (spkIm) spkIm.onerror = () => { spkIm.src = FALLBACK_SVG; };
  document.querySelectorAll(".zoomable-fig").forEach(im => { im.onclick = () => openLightbox(im.src); });

  // Choice clicks
  document.querySelectorAll("[data-cnum]").forEach(btn => {
    btn.onclick = () => {
      if (state.judged) return;
      const num = Number(btn.dataset.cnum);
      if (need === 1) state.selected = [num];
      else {
        if (state.selected.includes(num)) state.selected = state.selected.filter(x => x !== num);
        else if (state.selected.length < need) state.selected.push(num);
        else state.selected = [...state.selected.slice(1), num];
      }
      renderQuizScreen();
    };
  });

  const bTog = document.getElementById("btnToggleExStory");
  if (bTog) bTog.onclick = () => { save.exStoryOn = !(save.exStoryOn !== false); persist(); renderQuizScreen(); };

  document.getElementById("btnStarQ").onclick = () => {
    if (save.starred[q.id]) delete save.starred[q.id];
    else save.starred[q.id] = true;
    persist();
    renderQuizScreen();
  };

  const bPrev = document.getElementById("btnPrevQuizStep");
  if (bPrev) bPrev.onclick = stepBackFromQuiz;
  const bQLog = document.getElementById("btnQuizLog");
  if (bQLog) bQLog.onclick = openBacklogModal;

  // Lifelines
  const bOpenL = document.getElementById("btnOpenLife");
  if (bOpenL) bOpenL.onclick = () => { state.lifePanelOpen = !state.lifePanelOpen; renderQuizScreen(); };
  const bCloseL = document.getElementById("btnCloseLife");
  if (bCloseL) bCloseL.onclick = () => { state.lifePanelOpen = false; renderQuizScreen(); };

  const bTel = document.getElementById("btnUseTel");
  if (bTel) bTel.onclick = () => {
    markLifeUsed("tel");
    state.usedLifeThisQ = true;
    state.telSpkId = spk.id;
    state.telText = buildTelephoneHint(q, spk);
    state.activeLifeResult = "tel";
    renderQuizScreen();
  };
  const b50 = document.getElementById("btnUse50");
  if (b50) b50.onclick = () => {
    markLifeUsed("f50");
    state.usedLifeThisQ = true;
    const ansArr = q.ans || [];
    const wrongs = (q.choices || []).map((_, i) => i + 1).filter(n => !ansArr.includes(n));
    const cutCnt = Math.max(1, Math.floor(wrongs.length / 2));
    state.hidden50 = shuffleArr(wrongs).slice(0, cutCnt);
    state.selected = state.selected.filter(n => !state.hidden50.includes(n));
    state.activeLifeResult = "f50";
    renderQuizScreen();
  };
  const bAud = document.getElementById("btnUseAud");
  if (bAud) bAud.onclick = () => {
    markLifeUsed("aud");
    state.usedLifeThisQ = true;
    state.audPcts = buildAudienceNumbers(q);
    state.activeLifeResult = "aud";
    renderQuizScreen();
  };
  const bUlt = document.getElementById("btnUseUlt");
  if (bUlt) bUlt.onclick = async () => {
    markLifeUsed("ult");
    state.usedLifeThisQ = true;
    const dec = buildDecisiveLogic(q, spk);
    state.ultDecisive = dec;
    state.lifePanelOpen = false;
    await playFiveBeatUltimate({
      charId: spk.id,
      techName: spk.ult,
      ruby: spk.ruby,
      preLine: spk.pre,
      decisiveLine: dec,
      onActivate: () => {
        if (q.ansType !== "全員正解" && q.ansType !== "採点除外") {
          const ansArr = q.ans || [];
          const wrongs = (q.choices || []).map((_, i) => i + 1).filter(n => !ansArr.includes(n));
          // Shatter most wrong choices while leaving user to confirm selection (4-11 / 20-2)
          const hideCnt = Math.max(1, wrongs.length - 1);
          state.hidden50 = shuffleArr(wrongs).slice(0, hideCnt);
          state.selected = state.selected.filter(n => !state.hidden50.includes(n));
        }
        state.activeLifeResult = "ult";
      }
    });
    renderQuizScreen();
  };

  // Judge button (Idempotent via state.answeredMap so 1つ戻る NEVER double-adds score/streak/HP!)
  const bJudge = document.getElementById("btnJudgeAns");
  if (bJudge) bJudge.onclick = async () => {
    state.judged = true;
    state.lifePanelOpen = false;
    const res = judgeQuestion(q, state.selected);

    if (!state.answeredMap[q.id]) {
      state.answeredMap[q.id] = {
        sel: state.selected.slice(),
        ok: res.ok,
        excluded: res.excluded,
        usedLife: state.usedLifeThisQ
      };
      if (!res.excluded) {
        if (!save.qStats[q.id]) save.qStats[q.id] = { ok: 0, ng: 0, lastOk: false };
        if (res.ok) {
          state.correctCount++;
          state.streak = (state.streak || 0) + 1;
          save.qStats[q.id].ok++;
          save.qStats[q.id].lastOk = true;
          if (!state.usedLifeThisQ) delete save.retryQueue[q.id];
          else {
            save.retryQueue[q.id] = true;
            state.wrongLog.push({ id: q.id, sel: state.selected.slice(), usedLife: true });
          }
          if (state.mode === "boss") state.bossHp = Math.max(0, state.bossHp - 1);
          playSe("ok");

          // Boss finisher 5-beat ultimate on final question correct! (20-1)
          if (state.mode === "boss" && state.qIdx + 1 === totalQ) {
            await playFiveBeatUltimate({
              charId: spk.id,
              techName: spk.ult,
              ruby: spk.ruby,
              preLine: spk.pre,
              reactSpk: state.boss.id,
              reactLine: "ぐああっ……弱点をすべて克服して撃ち抜いただと……！",
              decisiveLine: buildDecisiveLogic(q, spk)
            });
          } else if (state.streak >= 3) {
            playStreakBlackFlash(state.streak);
          }
        } else {
          state.streak = 0;
          save.qStats[q.id].ng++;
          save.qStats[q.id].lastOk = false;
          save.retryQueue[q.id] = true;
          state.wrongLog.push({ id: q.id, sel: state.selected.slice(), usedLife: state.usedLifeThisQ });
          playSe("ng");
        }
      }
      persist();
      saveStoryBookmark();
    }
    renderQuizScreen();
  };

  const bNextQ = document.getElementById("btnNextQuestion");
  if (bNextQ) bNextQ.onclick = () => {
    const curBeat = (state.mode === "story" && state.epObj) ? state.epObj.beats[state.beatIdx] : null;
    if (curBeat && curBeat.type === "quiz") {
      if (state.qSubIdx + 1 < curBeat.qids.length) {
        state.qSubIdx++;
        state.qIdx++;
        restoreQuestionFromMap();
        renderQuizScreen();
        window.scrollTo(0, 0);
      } else {
        advanceStoryBeat();
        window.scrollTo(0, 0);
      }
    } else if (state.qIdx + 1 < totalQ) {
      state.qIdx++;
      restoreQuestionFromMap();
      renderQuizScreen();
      window.scrollTo(0, 0);
    } else {
      finishSession();
      window.scrollTo(0, 0);
    }
  };

  const bVar = document.getElementById("btnToggleVariant");
  if (bVar) bVar.onclick = () => {
    if (varState.open && varState.qid === q.id) varState.open = false;
    else initVariantForQuestion(q, "shuf");
    renderQuizScreen();
  };
  bindVariantEvents(q);
  bindBottomTitleBtn();
}

function renderActiveLifeResultHtml(q) {
  if (state.activeLifeResult === "tel") {
    const tSpk = CAST_MAP[state.telSpkId] || CAST[0];
    return `
    <div class="life-result">
      <div class="consult-box">
        <img src="${esc(getPortraitPath(tSpk.id, "normal"))}" alt="${esc(tSpk.name)}" onerror="this.src='${FALLBACK_SVG}'">
        <div>
          <strong style="color:var(--gold);font-size:.86rem">${esc(tSpk.name)}（高専通信）</strong>
          <p style="margin:4px 0 0;font-size:.88rem">${esc(state.telText)}</p>
        </div>
      </div>
    </div>`;
  }
  if (state.activeLifeResult === "f50") {
    return `
    <div class="life-result" style="font-size:.86rem">
      帳を下ろし、誤りの選択肢（${state.hidden50.map(n => "選択肢" + n).join("・")}）を遮断しました。
    </div>`;
  }
  if (state.activeLifeResult === "aud") {
    const pcts = state.audPcts || buildAudienceNumbers(q);
    const st = save.qStats[q.id];
    return `
    <div class="life-result">
      <strong style="font-size:.85rem;color:var(--cyan)">呪力残滓の解析（選ばれやすさグラフ）</strong>
      ${pcts.map((v, i) => `
        <div class="aud-row">
          <span style="width:62px">選択肢${i + 1}</span>
          <div class="aud-bar-wrap"><div class="aud-bar" style="width:${v}%"></div></div>
          <span style="width:40px;text-align:right">${v}%</span>
        </div>`).join("")}
      ${(st && (st.ok + st.ng) > 0) ? `<div style="font-size:.75rem;color:#fde047;margin-top:5px">あなたの記録　正解${st.ok}回・不正解${st.ng}回</div>` : ""}
      <div style="font-size:.73rem;color:var(--ink-dim);margin-top:4px">ゲームの演出の数字であり、実際の正答率ではありません。</div>
    </div>`;
  }
  if (state.activeLifeResult === "ult") {
    return `
    <div class="life-result">
      <strong style="font-size:.86rem;color:#e9d5ff">切り札の決め手</strong>
      <p style="margin:4px 0 0;font-size:.87rem;color:#fef08a">${esc(state.ultDecisive)}</p>
    </div>`;
  }
  return "";
}

function stepBackFromQuiz() {
  if (state.mode === "story" && state.epObj) {
    if (state.qSubIdx > 0) {
      state.qSubIdx--;
      state.qIdx--;
      restoreQuestionFromMap();
      renderQuizScreen();
      return;
    }
    if (state.beatIdx > 0) {
      state.beatIdx--;
      state.phase = "scene";
      const prevB = state.epObj.beats[state.beatIdx];
      state.lineIdx = Math.max(0, (prevB.lines || []).length - 1);
      renderNovelScene();
      return;
    }
  } else if (state.qIdx > 0) {
    state.qIdx--;
    restoreQuestionFromMap();
    renderQuizScreen();
  }
}

function finishSession() {
  stopMockTimer();
  const scoredQs = state.qIds.filter(id => Q_MAP[id] && Q_MAP[id].ansType !== "採点除外");
  const total = scoredQs.length;
  const runResults = scoredQs.map(id => {
    const rec = state.answeredMap[id];
    return { id, ok: !!(rec && rec.ok), usedLife: !!(rec && rec.usedLife) };
  });
  save.recentRuns.push({ ts: Date.now(), mode: state.mode, results: runResults });
  if (save.recentRuns.length > 3) save.recentRuns = save.recentRuns.slice(-3);

  if (state.mode === "story" && state.epId) {
    save.epStatus[state.epId] = "done";
    save.epLastScore[state.epId] = { ok: state.correctCount, total };
    delete save.epBookmark[state.epId];
  } else if (state.mode === "boss") {
    save.bossLastScore = { ok: state.correctCount, total };
  } else {
    save.exLastScore[state.exScope] = { ok: state.correctCount, total };
  }
  persist();
  state.phase = "done";
  renderStandardResult();
}

function renderStandardResult() {
  const scoredQs = state.qIds.filter(id => Q_MAP[id] && Q_MAP[id].ansType !== "採点除外");
  const excludedCnt = state.qIds.length - scoredQs.length;
  const total = scoredQs.length;
  const pct = total ? Math.round(state.correctCount * 100 / total) : 100;

  const allEps = getAllEpisodeRefs();
  const epPos = state.epId ? allEps.findIndex(x => x.epId === state.epId) : -1;

  const wrongCards = state.wrongLog.map(w => {
    const q = Q_MAP[w.id];
    const fig = questionFigHtml(q);
    return `
    <div class="q-card" style="margin-bottom:10px">
      <div class="q-badge-row">
        <span class="q-pill">出典　${esc(formatSourceLabel(q))}</span>
        <span class="q-pill">${esc(q.kamoku || q.kamoku7)}</span>
        ${w.usedLife ? `<span class="q-pill pick2">補助術式使用</span>` : ""}
      </div>
      <p style="margin:4px 0 8px;font-size:.9rem;white-space:pre-wrap">${esc(q.stem)}</p>
      ${fig}
      <div style="font-size:.85rem;color:#fef08a">正答　${esc((q.ans || []).map(n => "選択肢" + n).join("・"))}</div>
      <div style="font-size:.84rem;color:#bae6fd;margin-top:4px">${esc((q.exp && q.exp.technique) || "")}</div>
    </div>`;
  }).join("");

  app.innerHTML = `
  <section class="page">
    <div class="page-bg" style="background-image:url('assets/bg/bg_tactics.webp?v=20261217b')"></div>
    <div class="page-inner" style="max-width:780px">
      <h2 class="sec-h">${state.mode === "story" ? "任務の祓除完了" : (state.mode === "boss" ? "特級討伐　戦果" : "実戦演習　結果")}</h2>
      <div class="q-card" style="text-align:center;padding:22px">
        <div style="font-size:2.2rem;font-weight:900;color:var(--gold)">
          ${state.correctCount} / ${total} 問正解（${pct}%）
        </div>
        ${excludedCnt > 0 ? `<div style="font-size:.82rem;color:var(--ink-dim);margin-top:4px">採点除外問 ${excludedCnt}問は得点と満点から除いています</div>` : ""}
        <div class="action-row" style="justify-content:center;margin-top:16px">
          ${(state.mode === "story" && epPos >= 0 && epPos < allEps.length - 1)
            ? `<button type="button" class="btn-primary" id="btnResNextEp">次の話へ進む →</button>` : ""}
          ${state.wrongLog.length > 0
            ? `<button type="button" class="btn-primary" id="btnResRetryWrong">復習対象${state.wrongLog.length}問を解き直す</button>` : ""}
          <button type="button" class="navbtn" id="btnResAgain">もう一度挑戦</button>
        </div>
      </div>

      <h3 class="sec-sub-h">間違えた問・補助術式を使った問の復習リスト（${state.wrongLog.length}件）</h3>
      ${state.wrongLog.length === 0
        ? `<div class="q-card" style="color:#34d399;font-weight:800">取りこぼしはありません！</div>`
        : wrongCards}

      ${bottomTitleBarHtml()}
    </div>
  </section>`;

  document.querySelectorAll(".zoomable-fig").forEach(im => { im.onclick = () => openLightbox(im.src); });
  const bNxt = document.getElementById("btnResNextEp");
  if (bNxt) bNxt.onclick = () => {
    const nxt = allEps[epPos + 1];
    launchStoryEpisode(nxt.chNum, nxt.epId, null);
  };
  const bRw = document.getElementById("btnResRetryWrong");
  if (bRw) bRw.onclick = () => launchQuizList("exercise", "retry_session", "直後の解き直し", state.wrongLog.map(w => w.id));
  document.getElementById("btnResAgain").onclick = () => {
    if (state.mode === "story") launchStoryEpisode(state.chNum, state.epId, null);
    else if (state.mode === "boss") startBossBattle();
    else launchQuizList("exercise", state.exScope, state.exLabel, state.qIds);
  };
  bindBottomTitleBtn();
}

/* ==========================================================================
   18. POST-ANSWER VARIANT PRACTICE PANEL (Choice Shuffle / OX / Reverse Drill)
   ========================================================================== */
function isNegStemText(stem) {
  return /(誤っている|正しくない|適切でない|不適切|該当しない|当てはまらない|避けるべき)/.test(String(stem || ""));
}
function flipPolarityText(txt) {
  const pairs = [
    ["促進する","抑制する"],["抑制する","促進する"],["増加する","減少する"],["減少する","増加する"],
    ["増加させる","減少させる"],["減少させる","増加させる"],["上昇する","低下する"],["低下する","上昇する"],
    ["高い","低い"],["低い","高い"],["大きい","小さい"],["小さい","大きい"],
    ["必要である","不要である"],["不要である","必要である"],["できる","できない"],["できない","できる"],
    ["含まれる","含まれない"],["含まれない","含まれる"]
  ];
  for (const [a, b] of pairs) {
    if (txt.includes(a)) return { mutated: true, text: txt.replace(a, b) };
  }
  return { mutated: false, text: txt };
}

function initVariantForQuestion(q, tab) {
  varState.open = true;
  varState.qid = q.id;
  varState.tab = tab || "shuf";
  const neg = isNegStemText(q.stem);
  const base = (q.choices || []).map((txt, idx) => {
    const num = idx + 1;
    const isAns = (q.ans || []).includes(num);
    const factTrue = neg ? !isAns : isAns;
    return { origNum: num, txt, isAns, factTrue };
  });

  // 1. Pure Choice-Order Shuffle
  varState.shufItems = shuffleArr(base).map((it, i) => Object.assign({}, it, { dispNum: i + 1 }));
  varState.shufSel = [];
  varState.shufJudged = false;

  // 2. OX Polarity Drill
  varState.oxItems = shuffleArr(base).map((it, idx) => {
    if (idx % 2 === 0) {
      const fl = flipPolarityText(it.txt);
      if (fl.mutated) return { dispTxt: fl.text, isTrue: !it.factTrue, origTxt: it.txt, mutated: true };
    }
    return { dispTxt: it.txt, isTrue: it.factTrue, origTxt: it.txt, mutated: false };
  });
  varState.oxIdx = 0;
  varState.oxPick = null;
  varState.oxJudged = false;

  // 3. Reverse Polarity Drill
  const trues = base.filter(x => x.factTrue);
  const falses = base.filter(x => !x.factTrue);
  const wantNeg = !neg;
  let pool = [];
  let pickCnt = 1;
  if (wantNeg && falses.length >= 1 && trues.length >= 2) {
    pickCnt = Math.min(2, falses.length);
    pool = shuffleArr([...shuffleArr(falses).slice(0, pickCnt), ...shuffleArr(trues).slice(0, Math.min(3, trues.length))]);
  } else if (!wantNeg && trues.length >= 1 && falses.length >= 2) {
    pickCnt = Math.min(2, trues.length);
    pool = shuffleArr([...shuffleArr(trues).slice(0, pickCnt), ...shuffleArr(falses).slice(0, Math.min(3, falses.length))]);
  } else {
    pool = shuffleArr(base);
    pickCnt = effectiveNeed(q);
  }
  varState.revItems = pool.map((it, i) => Object.assign({}, it, {
    dispNum: i + 1,
    target: (pool.length === base.length && pickCnt === effectiveNeed(q)) ? it.isAns : (wantNeg ? !it.factTrue : it.factTrue)
  }));
  varState.revPick = varState.revItems.filter(x => x.target).length || 1;
  varState.revLabel = wantNeg ? `逆問練習（誤っている記述を${varState.revPick}つ選ぶ）` : `逆問練習（正しい記述を${varState.revPick}つ選ぶ）`;
  varState.revSel = [];
  varState.revJudged = false;
}

function renderVariantHtml(q) {
  if (!varState.open || varState.qid !== q.id) return "";
  const need = effectiveNeed(q);
  const figHtml = questionFigHtml(q);
  let inner = "";

  if (varState.tab === "shuf") {
    const ok = varState.shufJudged && varState.shufSel.length === need &&
      varState.shufItems.filter(x => varState.shufSel.includes(x.dispNum)).every(x => x.isAns);
    inner = `
      <div style="font-size:.82rem;color:#d8b4fe;margin-bottom:6px">選択肢の並び順を入れ替えた番号暗記防止ドリル（文面は原文のまま・${need}つ選択）</div>
      ${figHtml}
      <div class="choices" style="margin-top:8px">
        ${varState.shufItems.map(it => {
          const sel = varState.shufSel.includes(it.dispNum);
          let cls = "choice-btn" + (sel ? " sel" : "");
          if (varState.shufJudged) {
            if (it.isAns) cls += " ans-ok";
            else if (sel) cls += " ans-ng";
          }
          return `<button type="button" class="${cls}" data-vshuf="${it.dispNum}" ${varState.shufJudged ? "disabled" : ""}><span class="c-num">${it.dispNum}</span><span>${esc(it.txt)}</span></button>`;
        }).join("")}
      </div>
      <div class="action-row" style="margin-top:10px">
        ${!varState.shufJudged
          ? `<button type="button" class="btn-primary" id="btnVShufJudge" ${varState.shufSel.length === need ? "" : "disabled"}>判定する</button>`
          : `<span style="font-weight:900;color:${ok ? "#34d399" : "#f87171"}">${ok ? "正解！" : "不正解"}（元の選択肢番号 ${varState.shufItems.filter(x => x.isAns).map(x => x.dispNum + "→元" + x.origNum).join("、")}）</span>
             <button type="button" class="navbtn" id="btnVShufAgain" style="margin-left:auto">もう一度シャッフル</button>`}
      </div>`;
  } else if (varState.tab === "ox") {
    const cur = varState.oxItems[varState.oxIdx];
    const isOk = varState.oxJudged && ((varState.oxPick === "O" && cur.isTrue) || (varState.oxPick === "X" && !cur.isTrue));
    inner = `
      <div style="font-size:.82rem;color:#d8b4fe;margin-bottom:6px">一肢ごとの正誤改変ドリル（${varState.oxIdx + 1} / ${varState.oxItems.length}肢目 ／ 類題練習のため本編記録には影響しません）</div>
      ${figHtml}
      <div class="q-card" style="margin-top:8px;font-weight:700">「${esc(cur.dispTxt)}」</div>
      <div class="var-ox-row">
        <button type="button" class="var-ox-btn ${varState.oxJudged ? (cur.isTrue ? "ok" : (varState.oxPick === "O" ? "ng" : "")) : ""}" id="btnVOxO" ${varState.oxJudged ? "disabled" : ""}>○ 正しい</button>
        <button type="button" class="var-ox-btn ${varState.oxJudged ? (!cur.isTrue ? "ok" : (varState.oxPick === "X" ? "ng" : "")) : ""}" id="btnVOxX" ${varState.oxJudged ? "disabled" : ""}>× 誤り</button>
      </div>
      ${varState.oxJudged ? `
        <div style="font-size:.85rem;padding:9px;border-radius:9px;background:rgba(0,0,0,0.35)">
          <strong style="color:${isOk ? "#34d399" : "#f87171"}">${isOk ? "正解！" : "不正解"}（答えは ${cur.isTrue ? "○ 正しい" : "× 誤り"}）</strong>
          ${cur.mutated ? `<div style="margin-top:4px;color:#cbd5e1">元の選択肢文　${esc(cur.origTxt)}</div>` : ""}
          <div style="margin-top:8px">
            <button type="button" class="btn-primary" id="btnVOxNext">${varState.oxIdx + 1 < varState.oxItems.length ? "次の肢へ →" : "最初の肢へ戻る"}</button>
          </div>
        </div>` : ""}`;
  } else {
    const ok = varState.revJudged && varState.revSel.length === varState.revPick &&
      varState.revItems.filter(x => varState.revSel.includes(x.dispNum)).every(x => x.target);
    inner = `
      <div style="font-size:.82rem;color:#d8b4fe;margin-bottom:6px">${esc(varState.revLabel)}（復習用類題）</div>
      ${figHtml}
      <div class="choices" style="margin-top:8px">
        ${varState.revItems.map(it => {
          const sel = varState.revSel.includes(it.dispNum);
          let cls = "choice-btn" + (sel ? " sel" : "");
          if (varState.revJudged) {
            if (it.target) cls += " ans-ok";
            else if (sel) cls += " ans-ng";
          }
          return `<button type="button" class="${cls}" data-vrev="${it.dispNum}" ${varState.revJudged ? "disabled" : ""}><span class="c-num">${it.dispNum}</span><span>${esc(it.txt)}</span></button>`;
        }).join("")}
      </div>
      <div class="action-row" style="margin-top:10px">
        ${!varState.revJudged
          ? `<button type="button" class="btn-primary" id="btnVRevJudge" ${varState.revSel.length === varState.revPick ? "" : "disabled"}>判定する</button>`
          : `<span style="font-weight:900;color:${ok ? "#34d399" : "#f87171"}">${ok ? "正解！" : "不正解"}</span>
             <button type="button" class="navbtn" id="btnVRevAgain" style="margin-left:auto">別の組み合わせ</button>`}
      </div>`;
  }

  return `
  <div class="var-panel">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <strong style="color:#e9d5ff;font-size:.9rem">類題練習ドリル</strong>
      <button type="button" class="navbtn" id="btnCloseVar">閉じる</button>
    </div>
    <div class="var-tabs">
      <button type="button" class="seg-btn ${varState.tab === "shuf" ? "on" : ""}" data-vtab="shuf">選択肢シャッフル</button>
      <button type="button" class="seg-btn ${varState.tab === "ox" ? "on" : ""}" data-vtab="ox">正誤改変○×</button>
      <button type="button" class="seg-btn ${varState.tab === "rev" ? "on" : ""}" data-vtab="rev">逆問ドリル</button>
    </div>
    ${inner}
  </div>`;
}

function bindVariantEvents(q) {
  if (!varState.open || varState.qid !== q.id) return;
  const need = effectiveNeed(q);
  const bCl = document.getElementById("btnCloseVar");
  if (bCl) bCl.onclick = () => { varState.open = false; renderQuizScreen(); };
  document.querySelectorAll("[data-vtab]").forEach(b => {
    b.onclick = () => { varState.tab = b.dataset.vtab; renderQuizScreen(); };
  });
  document.querySelectorAll("[data-vshuf]").forEach(b => {
    b.onclick = () => {
      const n = Number(b.dataset.vshuf);
      if (need === 1) varState.shufSel = [n];
      else if (varState.shufSel.includes(n)) varState.shufSel = varState.shufSel.filter(x => x !== n);
      else if (varState.shufSel.length < need) varState.shufSel.push(n);
      renderQuizScreen();
    };
  });
  const bSJ = document.getElementById("btnVShufJudge");
  if (bSJ) bSJ.onclick = () => { varState.shufJudged = true; renderQuizScreen(); };
  const bSA = document.getElementById("btnVShufAgain");
  if (bSA) bSA.onclick = () => { initVariantForQuestion(q, "shuf"); renderQuizScreen(); };

  const bOO = document.getElementById("btnVOxO");
  if (bOO) bOO.onclick = () => { varState.oxPick = "O"; varState.oxJudged = true; renderQuizScreen(); };
  const bOX = document.getElementById("btnVOxX");
  if (bOX) bOX.onclick = () => { varState.oxPick = "X"; varState.oxJudged = true; renderQuizScreen(); };
  const bON = document.getElementById("btnVOxNext");
  if (bON) bON.onclick = () => {
    varState.oxIdx = (varState.oxIdx + 1) % varState.oxItems.length;
    varState.oxJudged = false;
    varState.oxPick = null;
    renderQuizScreen();
  };

  document.querySelectorAll("[data-vrev]").forEach(b => {
    b.onclick = () => {
      const n = Number(b.dataset.vrev);
      if (varState.revPick === 1) varState.revSel = [n];
      else if (varState.revSel.includes(n)) varState.revSel = varState.revSel.filter(x => x !== n);
      else if (varState.revSel.length < varState.revPick) varState.revSel.push(n);
      renderQuizScreen();
    };
  });
  const bRJ = document.getElementById("btnVRevJudge");
  if (bRJ) bRJ.onclick = () => { varState.revJudged = true; renderQuizScreen(); };
  const bRA = document.getElementById("btnVRevAgain");
  if (bRA) bRA.onclick = () => { initVariantForQuestion(q, "rev"); renderQuizScreen(); };
}

/* ==========================================================================
   19. 4TH MODE: "正文帳・正誤カード" (All 3,450 Qs Seibun Flashcards + OX Cards)
   ========================================================================== */
function renderDrillMenu() {
  const tab = drillState.tab;
  const rng = drillState.range;
  const poolRows = getRowsForRange(rng).filter(r =>
    (drillState.kaiFilter === 0 || r.kai === drillState.kaiFilter) &&
    (drillState.kamokuFilter === "all" || r.kamoku7 === drillState.kamokuFilter)
  );

  const seibunRows = drillState.onlyRev
    ? poolRows.filter(r => save.seibunDeck[r.id] === "rev")
    : poolRows;
  const oxCandidateRows = poolRows.filter(r => r.hasStem && r.hasChoices && r.ansType === "通常");
  const tfWrongKeys = Object.keys(save.tfWrong || {});
  const learnedCnt = Object.values(save.seibunDeck || {}).filter(v => v === "ok").length;
  const revCnt = Object.values(save.seibunDeck || {}).filter(v => v === "rev").length;

  app.innerHTML = `
  <section class="page">
    <div class="page-bg" style="background-image:url('assets/bg/bg_courtyard.webp?v=20261217b')"></div>
    <div class="page-inner" style="max-width:860px">
      <h2 class="sec-h">正文帳・正誤カード</h2>

      <div class="seg-row" style="grid-template-columns:1fr 1fr">
        <button type="button" class="seg-btn ${tab === "seibun" ? "on" : ""}" data-dtab="seibun">選択肢正文フラッシュカード（全3,450問）</button>
        <button type="button" class="seg-btn ${tab === "ox" ? "on" : ""}" data-dtab="ox">○×正誤判定カード（問題文収録問）</button>
      </div>

      <div class="q-card" style="display:flex;flex-direction:column;gap:12px">
        <div style="font-size:.86rem;font-weight:800;color:#a7f3d0">
          ${tab === "seibun"
            ? `全10回 3,450問 ／ 習得済 ${learnedCnt}問 ／ 要復習 ${revCnt}問`
            : `○×正誤カード ／ 復習残り ${tfWrongKeys.length}枚`}
        </div>

        <div style="font-size:.82rem;font-weight:800;color:#93c5fd">対象範囲</div>
        <div class="seg-row" style="margin:0">
          <button type="button" class="seg-btn ${rng === "focus" ? "on" : ""}" data-drange="focus">重点5回（107〜111）</button>
          <button type="button" class="seg-btn ${rng === "extra" ? "on" : ""}" data-drange="extra">追加5回（102〜106）</button>
          <button type="button" class="seg-btn ${rng === "all" ? "on" : ""}" data-drange="all">全10回（102〜111）</button>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <select id="selDrillKai" class="search-inp" style="flex:1 1 140px">
            <option value="0">すべての回</option>
            ${[111,110,109,108,107,106,105,104,103,102].map(k => `<option value="${k}" ${drillState.kaiFilter === k ? "selected" : ""}>第${k}回${k >= 107 ? "（重点）" : "（追加）"}</option>`).join("")}
          </select>
          <select id="selDrillKamoku" class="search-inp" style="flex:1 1 180px">
            <option value="all">すべての科目</option>
            ${KAMOKU7_LIST.map(km => `<option value="${esc(km)}" ${drillState.kamokuFilter === km ? "selected" : ""}>${esc(km)}</option>`).join("")}
          </select>
          <select id="selDrillCount" class="search-inp" style="flex:0 1 120px">
            ${[10,20,30,50].map(n => `<option value="${n}" ${drillState.count === n ? "selected" : ""}>${n}枚ずつ</option>`).join("")}
          </select>
        </div>

        <div class="action-row" style="margin-top:4px">
          ${tab === "seibun" ? `
            <button type="button" class="btn-primary" id="btnStartSeibun" ${seibunRows.length ? "" : "disabled"}>正文カードを開始（対象 ${seibunRows.length}問）</button>
            <button type="button" class="navbtn" id="btnStartSeibunRev" ${revCnt ? "" : "disabled"}>要復習カードだけ（${revCnt}問）</button>
          ` : `
            <button type="button" class="btn-primary" id="btnStartOx" ${oxCandidateRows.length ? "" : "disabled"}>○×カードを開始（対象母数 ${oxCandidateRows.length}問）</button>
            <button type="button" class="navbtn" id="btnStartOxRev" ${tfWrongKeys.length ? "" : "disabled"}>間違えた○×だけ復習（${tfWrongKeys.length}枚）</button>
          `}
        </div>
      </div>

      ${bottomTitleBarHtml()}
    </div>
  </section>`;

  document.querySelectorAll("[data-dtab]").forEach(b => {
    b.onclick = () => { drillState.tab = b.dataset.dtab; renderDrillMenu(); };
  });
  document.querySelectorAll("[data-drange]").forEach(b => {
    b.onclick = () => { drillState.range = b.dataset.drange; drillState.kaiFilter = 0; renderDrillMenu(); };
  });
  document.getElementById("selDrillKai").onchange = e => { drillState.kaiFilter = Number(e.target.value); renderDrillMenu(); };
  document.getElementById("selDrillKamoku").onchange = e => { drillState.kamokuFilter = e.target.value; renderDrillMenu(); };
  document.getElementById("selDrillCount").onchange = e => { drillState.count = Number(e.target.value); };

  const bSb = document.getElementById("btnStartSeibun");
  if (bSb) bSb.onclick = () => launchSeibunDeck(seibunRows.map(r => r.id), "選択肢正文フラッシュカード");
  const bSbR = document.getElementById("btnStartSeibunRev");
  if (bSbR) bSbR.onclick = () => {
    const revIds = INDEX_ROWS.filter(r => save.seibunDeck[r.id] === "rev").map(r => r.id);
    launchSeibunDeck(revIds, "要復習　選択肢正文カード");
  };

  const bOx = document.getElementById("btnStartOx");
  if (bOx) bOx.onclick = () => launchOxDeck(oxCandidateRows.map(r => r.id), false);
  const bOxR = document.getElementById("btnStartOxRev");
  if (bOxR) bOxR.onclick = () => launchOxDeck([], true);

  bindBottomTitleBtn();
}

async function launchSeibunDeck(candidateIds, title) {
  const pickedIds = shuffleArr(candidateIds).slice(0, drillState.count);
  if (!pickedIds.length) { showToast("対象のカードがありません。", false); return; }
  const kais = [...new Set(pickedIds.map(id => INDEX_BY_ID[id] ? INDEX_BY_ID[id].kai : Number(id.slice(1, 4))))];
  const ok = await ensureKaiLoaded(kais);
  if (!ok) return;
  drillState.tab = "seibun";
  drillState.title = title;
  drillState.cards = pickedIds.map(id => Q_MAP[id]).filter(Boolean);
  drillState.idx = 0;
  drillState.flipped = false;
  drillState.okCount = 0;
  drillState.revCount = 0;
  pushView({ name: "drillPlay" });
}

function isEligibleOxQuestion(q) {
  if (!isQuizPlayable(q) || q.ansType !== "通常" || q.choiceFig) return false;
  // Require prose choices (not short combination symbols like "Aとb" or numbers only)
  if ((q.choices || []).some(c => String(c || "").trim().length < 10)) return false;
  return /(正しいのはどれか|誤っているのはどれか|適切なのはどれか|適切でないのはどれか|不適切なのはどれか)/.test(q.stem);
}

async function launchOxDeck(candidateQids, reviewOnly) {
  let cards = [];
  if (reviewOnly) {
    const keys = shuffleArr(Object.keys(save.tfWrong || {})).slice(0, drillState.count);
    const kais = [...new Set(keys.map(ck => Number(ck.split("#")[0].slice(1, 4))))];
    const ok = await ensureKaiLoaded(kais);
    if (!ok) return;
    keys.forEach(ck => {
      const [qid, cStr] = ck.split("#");
      const q = Q_MAP[qid];
      const cnum = Number(cStr);
      if (q && q.choices && q.choices[cnum - 1]) {
        const neg = isNegStemText(q.stem);
        const inAns = (q.ans || []).includes(cnum);
        cards.push({ cardKey: ck, q, cnum, txt: q.choices[cnum - 1], isTrue: neg ? !inAns : inAns });
      }
    });
  } else {
    const sampleQids = shuffleArr(candidateQids).slice(0, Math.min(candidateQids.length, drillState.count * 2));
    const kais = [...new Set(sampleQids.map(id => INDEX_BY_ID[id] ? INDEX_BY_ID[id].kai : Number(id.slice(1, 4))))];
    const ok = await ensureKaiLoaded(kais);
    if (!ok) return;
    const allBuilt = [];
    sampleQids.forEach(id => {
      const q = Q_MAP[id];
      if (!isEligibleOxQuestion(q)) return;
      const neg = isNegStemText(q.stem);
      q.choices.forEach((txt, idx) => {
        const cnum = idx + 1;
        const inAns = (q.ans || []).includes(cnum);
        allBuilt.push({ cardKey: `${q.id}#${cnum}`, q, cnum, txt, isTrue: neg ? !inAns : inAns });
      });
    });
    cards = shuffleArr(allBuilt).slice(0, drillState.count);
  }
  if (!cards.length) {
    showToast("この条件で作成できる○×正誤カードがありません。正文フラッシュカードをご利用ください。", false);
    return;
  }
  drillState.tab = "ox";
  drillState.title = reviewOnly ? "○×正誤カード　復習" : "○×正誤判定カード";
  drillState.cards = cards;
  drillState.idx = 0;
  drillState.judged = false;
  drillState.pick = null;
  drillState.okCount = 0;
  drillState.revCount = 0;
  pushView({ name: "drillPlay" });
}

function renderDrillPlay() {
  if (drillState.idx >= drillState.cards.length) {
    renderDrillResult();
    return;
  }
  if (drillState.tab === "seibun") renderSeibunFlashcard();
  else renderOxCard();
}

function renderSeibunFlashcard() {
  const q = drillState.cards[drillState.idx];
  const total = drillState.cards.length;
  const figHtml = questionFigHtml(q);

  const seibunArr = (q.exp && Array.isArray(q.exp.seibun)) ? q.exp.seibun : [];
  const frontPrompt = q.stem
    ? q.stem
    : `${formatSourceLabel(q)}（${q.kamoku || q.kamoku7}）の出題ポイント\n${stripAnswerLeak((q.exp && q.exp.technique) || "", q)}`;

  app.innerHTML = `
  <section class="page">
    <div class="page-bg" style="background-image:url('assets/bg/bg_courtyard.webp?v=20261217b')"></div>
    <div class="page-inner">
      <div class="flash-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
          <span class="q-pill">${esc(drillState.title)}　${drillState.idx + 1} / ${total}枚</span>
          <span class="q-pill">出典　${esc(formatSourceLabel(q))} ／ ${esc(q.kamoku || q.kamoku7)}</span>
        </div>

        <div class="q-card">
          <div style="font-size:.78rem;font-weight:800;color:#93c5fd;margin-bottom:6px">
            ${q.stem ? "問題文" : "出題テーマ（問題文未収録）"}
          </div>
          <p class="q-stem">${esc(frontPrompt)}</p>
          ${figHtml}
        </div>

        ${!drillState.flipped ? `
          <button type="button" class="btn-primary" id="btnFlipCard" style="min-height:54px;font-size:1rem">選択肢正文集・知識を開く</button>
        ` : `
          <div class="exp-sec">
            <h4>選択肢正文集（正しい知識の正文）</h4>
            <ul class="seibun-list">
              ${seibunArr.map(s => `<li class="seibun-item"><strong>${(s.n && s.n.length) ? `選択肢${s.n.join("・")}　` : ""}</strong>${esc(s.t)}</li>`).join("")}
            </ul>
          </div>
          ${(q.exp && q.exp.technique) ? `<div class="exp-sec"><h4>アプローチのテクニック</h4><p>${esc(q.exp.technique)}</p></div>` : ""}
          ${(q.exp && q.exp.knowledge) ? `<div class="exp-sec"><h4>必要な知識</h4><p>${esc(q.exp.knowledge)}</p></div>` : ""}

          <div class="tf-btn-row">
            <button type="button" class="tf-big-btn o-btn" id="btnSeibunOk">覚えた（習得）</button>
            <button type="button" class="tf-big-btn x-btn" id="btnSeibunRev">要復習に残す</button>
          </div>
        `}
      </div>
      ${bottomTitleBarHtml()}
    </div>
  </section>`;

  document.querySelectorAll(".zoomable-fig").forEach(im => { im.onclick = () => openLightbox(im.src); });
  const bFl = document.getElementById("btnFlipCard");
  if (bFl) bFl.onclick = () => { drillState.flipped = true; renderSeibunFlashcard(); };
  const bOk = document.getElementById("btnSeibunOk");
  if (bOk) bOk.onclick = () => {
    save.seibunDeck[q.id] = "ok";
    persist();
    drillState.okCount++;
    drillState.idx++;
    drillState.flipped = false;
    playSe("ok");
    renderDrillPlay();
    window.scrollTo(0, 0);
  };
  const bRv = document.getElementById("btnSeibunRev");
  if (bRv) bRv.onclick = () => {
    save.seibunDeck[q.id] = "rev";
    persist();
    drillState.revCount++;
    drillState.idx++;
    drillState.flipped = false;
    renderDrillPlay();
    window.scrollTo(0, 0);
  };
  bindBottomTitleBtn();
}

function renderOxCard() {
  const card = drillState.cards[drillState.idx];
  const q = card.q;
  const total = drillState.cards.length;
  const figHtml = questionFigHtml(q);
  const matchSeibun = ((q.exp && q.exp.seibun) || []).find(s => Array.isArray(s.n) && s.n.includes(card.cnum));
  const isOk = drillState.judged && ((drillState.pick === "O" && card.isTrue) || (drillState.pick === "X" && !card.isTrue));

  app.innerHTML = `
  <section class="page">
    <div class="page-bg" style="background-image:url('assets/bg/bg_courtyard.webp?v=20261217b')"></div>
    <div class="page-inner">
      <div class="flash-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
          <span class="q-pill">${esc(drillState.title)}　${drillState.idx + 1} / ${total}枚</span>
          <span class="q-pill">出典　${esc(formatSourceLabel(q))} 選択肢${card.cnum}</span>
        </div>

        <div style="font-size:.8rem;color:#cbd5e1">元の設問テーマ　${esc(q.stem.slice(0, 90))}${q.stem.length > 90 ? "…" : ""}</div>
        ${figHtml}

        <div class="q-card" style="font-size:1.02rem;font-weight:800">
          ${esc(card.txt)}
        </div>

        <div class="tf-btn-row">
          <button type="button" class="tf-big-btn o-btn" id="btnOxPickO" ${drillState.judged ? "disabled" : ""}>○ 正しい</button>
          <button type="button" class="tf-big-btn x-btn" id="btnOxPickX" ${drillState.judged ? "disabled" : ""}>× 誤り</button>
        </div>

        ${drillState.judged ? `
          <div class="exp-verdict ${isOk ? "ok" : "ng"}">
            ${isOk ? "正解！" : "不正解"}（この記述は ${card.isTrue ? "○ 正しい" : "× 誤り"}）
          </div>
          ${matchSeibun ? `<div class="exp-sec"><h4>対応する選択肢正文</h4><p>${esc(matchSeibun.t)}</p></div>` : ""}
          <button type="button" class="btn-primary" id="btnOxNext">${drillState.idx + 1 < total ? "次のカードへ →" : "結果を見る →"}</button>
        ` : ""}
      </div>
      ${bottomTitleBarHtml()}
    </div>
  </section>`;

  document.querySelectorAll(".zoomable-fig").forEach(im => { im.onclick = () => openLightbox(im.src); });
  const pickFn = (p) => {
    drillState.pick = p;
    drillState.judged = true;
    const hit = (p === "O" && card.isTrue) || (p === "X" && !card.isTrue);
    if (hit) {
      drillState.okCount++;
      delete save.tfWrong[card.cardKey];
      playSe("ok");
    } else {
      drillState.revCount++;
      save.tfWrong[card.cardKey] = true;
      playSe("ng");
    }
    persist();
    renderOxCard();
  };
  const bO = document.getElementById("btnOxPickO");
  if (bO) bO.onclick = () => pickFn("O");
  const bX = document.getElementById("btnOxPickX");
  if (bX) bX.onclick = () => pickFn("X");
  const bN = document.getElementById("btnOxNext");
  if (bN) bN.onclick = () => {
    drillState.idx++;
    drillState.judged = false;
    drillState.pick = null;
    renderDrillPlay();
    window.scrollTo(0, 0);
  };
  bindBottomTitleBtn();
}

function renderDrillResult() {
  const total = drillState.cards.length;
  app.innerHTML = `
  <section class="page">
    <div class="page-bg" style="background-image:url('assets/bg/bg_courtyard.webp?v=20261217b')"></div>
    <div class="page-inner" style="max-width:680px">
      <h2 class="sec-h">${esc(drillState.title)}　完了</h2>
      <div class="q-card" style="text-align:center;padding:22px">
        <div style="font-size:2rem;font-weight:900;color:var(--gold)">
          ${drillState.tab === "seibun"
            ? `習得 ${drillState.okCount}枚 ／ 要復習 ${drillState.revCount}枚`
            : `${drillState.okCount} / ${total} 枚正解`}
        </div>
        <div class="action-row" style="justify-content:center;margin-top:16px">
          <button type="button" class="btn-primary" id="btnDrillBackMenu">カードメニューへ戻る</button>
        </div>
      </div>
      ${bottomTitleBarHtml()}
    </div>
  </section>`;
  document.getElementById("btnDrillBackMenu").onclick = goBack;
  bindBottomTitleBtn();
}

/* ==========================================================================
   20. CAST & VERTICAL RELATIONSHIP DIAGRAM ("術師名簿", Chapter 9)
   ========================================================================== */
const REL_GROUPS = [
  { title:"第1章　必須の結界・東京校1年陣営", pairs:[["gojo","指導・全体統括","yuji"],["yuji","同期連携","megumi"],["megumi","同期連携","nobara"],["gojo","結界対峙","jogo"]] },
  { title:"第2章　物理・化学の術式解析陣営", pairs:[["hakari","共闘・確率解析","kashimo"],["takaba","ボケと原理訂正","kenjaku"],["hakari","盤面対峙","kenjaku"]] },
  { title:"第3章　生命と環境の帳・東京2年＆京都校陣営", pairs:[["panda","具の通訳・連携","toge"],["kamo","京都校連携","miwa"],["toge","呪言祓除","mahito"]] },
  { title:"第4章　薬理の呪力回路・1級術師＆師弟陣営", pairs:[["nanami","師弟連携","ino"],["yuki","師弟共鳴","todo"],["nanami","宿敵対峙","mahito"]] },
  { title:"第5章　製剤と動態の領域陣営", pairs:[["kusakabe","実戦指導","megumi"],["choso","血縁防衛","megumi"],["megumi","実戦試問","toji"]] },
  { title:"第6章　病態と治療の反転・医療班＆高専回想陣営", pairs:[["shoko","先輩後輩連携","utahime"],["shoko","リスク査定協力","meimei"],["nanami","高専同期（回想）","haibara"]] },
  { title:"第7章　掟と審判の法廷陣営", pairs:[["higuruma","条文審理","yuji"],["ijichi","規定補佐","yuji"],["yuki","制度解説","higuruma"]] },
  { title:"第8章　臨床実務の総力戦・最終決戦陣営", pairs:[["yuta","病棟実務連携","maki"],["yuta","百鬼夜行回想","geto"],["maki","因縁対峙","naoya"],["yuta","最終決戦","sukuna"]] }
];

function renderCast() {
  const cardsHtml = CAST.map(c => `
    <article class="cast-card">
      <img src="${esc(getPortraitPath(c.id, "normal"))}" alt="${esc(c.name)}" loading="lazy" onerror="this.src='${FALLBACK_SVG}'">
      <div style="min-width:0">
        <div style="font-size:1rem;font-weight:900;color:#fef08a">${esc(c.name)}</div>
        <div style="font-size:.75rem;color:#7dd3fc;font-weight:800">${esc(c.aff)} ／ ${esc(c.role)}</div>
        <div style="font-size:.76rem;color:#e9d5ff;margin-top:2px">切り札　${esc(c.ult)}</div>
        <p style="margin:4px 0 0;font-size:.8rem;color:#cbd5e1">${esc(c.bio)}</p>
      </div>
    </article>`).join("");

  const relHtml = REL_GROUPS.map(g => `
    <div class="rel-group">
      <div style="font-size:.9rem;font-weight:900;color:#fef08a">${esc(g.title)}</div>
      ${g.pairs.map(([aId, rel, bId]) => {
        const a = CAST_MAP[aId], b = CAST_MAP[bId];
        return `
        <div class="rel-nodes">
          <span class="rel-node"><img src="${esc(getPortraitPath(a.id, "normal"))}" alt="${esc(a.name)}" loading="lazy" onerror="this.src='${FALLBACK_SVG}'"><span><strong>${esc(a.name)}</strong><br><small style="color:#93c5fd">${esc(a.role)}</small></span></span>
          <span class="rel-arrow">― ${esc(rel)} →</span>
          <span class="rel-node"><img src="${esc(getPortraitPath(b.id, "normal"))}" alt="${esc(b.name)}" loading="lazy" onerror="this.src='${FALLBACK_SVG}'"><span><strong>${esc(b.name)}</strong><br><small style="color:#93c5fd">${esc(b.role)}</small></span></span>
        </div>`;
      }).join("")}
    </div>`).join("");

  app.innerHTML = `
  <section class="page">
    <div class="page-bg" style="background-image:url('assets/bg/bg_tactics.webp?v=20261217b')"></div>
    <div class="page-inner">
      <h2 class="sec-h">術師名簿（全32名）</h2>
      <div class="cast-grid">${cardsHtml}</div>

      <h3 class="sec-sub-h" style="margin-top:24px">人物相関図（章・陣営別）</h3>
      <div>${relHtml}</div>

      ${bottomTitleBarHtml()}
    </div>
  </section>`;
  bindBottomTitleBtn();
}

/* ==========================================================================
   21. PROGRESS DASHBOARD ("進捗")
   ========================================================================== */
function renderProgress() {
  const st = getSummaryStats();
  const kaiRowsHtml = [111,110,109,108,107,106,105,104,103,102].map(kai => {
    const rows = INDEX_ROWS.filter(r => r.kai === kai);
    const ready = rows.filter(r => r.hasStem && r.hasChoices);
    let solved = 0, ok = 0, sbOk = 0;
    rows.forEach(r => {
      const qst = save.qStats[r.id];
      if (qst && (qst.ok + qst.ng) > 0) { solved++; if (qst.lastOk) ok++; }
      if (save.seibunDeck[r.id] === "ok") sbOk++;
    });
    const acc = solved ? Math.round(ok * 100 / solved) : 0;
    return `
    <tr>
      <td><strong>第${kai}回${kai >= 107 ? "（重点）" : "（追加）"}</strong></td>
      <td>${solved} / ${ready.length}問${solved ? `（${acc}%）` : ""}</td>
      <td>${sbOk} / 345問</td>
    </tr>`;
  }).join("");

  const subjRowsHtml = KAMOKU7_LIST.map(km => {
    const rows = INDEX_ROWS.filter(r => r.focus && r.kamoku7 === km && r.hasStem && r.hasChoices);
    let solved = 0, ok = 0;
    rows.forEach(r => {
      const qst = save.qStats[r.id];
      if (qst && (qst.ok + qst.ng) > 0) { solved++; if (qst.lastOk) ok++; }
    });
    return `
    <tr>
      <td><strong>${esc(km)}</strong></td>
      <td>${solved} / ${rows.length}問</td>
      <td>${solved ? Math.round(ok * 100 / solved) + "%" : "未挑戦"}</td>
    </tr>`;
  }).join("");

  const mockRowsHtml = (save.mockHistory || []).slice(0, 8).map(m => `
    <tr>
      <td>${esc(m.label)}</td>
      <td>${m.score} / ${m.full}点</td>
      <td><span class="badge ${m.pass ? "done" : "doing"}">${m.pass ? "基準達成" : "基準未達"}</span></td>
    </tr>`).join("");

  app.innerHTML = `
  <section class="page">
    <div class="page-bg" style="background-image:url('assets/bg/bg_lab.webp?v=20261217b')"></div>
    <div class="page-inner" style="max-width:880px">
      <h2 class="sec-h">学習・演習の進み具合</h2>

      <div class="kai-grid" style="margin-bottom:16px">
        <div class="q-card"><strong>重点5回 解答済</strong><div style="font-size:1.35rem;font-weight:900;color:var(--gold)">${st.focusSolved} / ${st.focusReadyCount}問</div></div>
        <div class="q-card"><strong>重点5回 正答率</strong><div style="font-size:1.35rem;font-weight:900;color:#38bdf8">${st.focusSolved ? st.focusAcc + "%" : "—"}</div></div>
        <div class="q-card"><strong>解き直し残り</strong><div style="font-size:1.35rem;font-weight:900;color:#fca5a5">${st.retryCount}問</div></div>
        <div class="q-card"><strong>正文帳 習得済</strong><div style="font-size:1.35rem;font-weight:900;color:#34d399">${st.seibunLearned} / 3,450問</div></div>
      </div>

      <h3 class="sec-sub-h">回ごとの進捗（重点5回・追加5回）</h3>
      <div class="q-card" style="overflow-x:auto">
        <table class="score-table">
          <thead><tr><th>回</th><th>通常演習（解答済／問題文収録）</th><th>正文帳（習得済／全345問）</th></tr></thead>
          <tbody>${kaiRowsHtml}</tbody>
        </table>
      </div>

      <h3 class="sec-sub-h">重点5回　7科目別の進捗</h3>
      <div class="q-card" style="overflow-x:auto">
        <table class="score-table">
          <thead><tr><th>科目</th><th>解答済／対象問数</th><th>直近正答率</th></tr></thead>
          <tbody>${subjRowsHtml}</tbody>
        </table>
      </div>

      ${mockRowsHtml ? `
      <h3 class="sec-sub-h">模試の記録</h3>
      <div class="q-card" style="overflow-x:auto">
        <table class="score-table">
          <thead><tr><th>模試名</th><th>得点</th><th>判定</th></tr></thead>
          <tbody>${mockRowsHtml}</tbody>
        </table>
      </div>` : ""}

      ${bottomTitleBarHtml()}
    </div>
  </section>`;
  bindBottomTitleBtn();
}

/* ==========================================================================
   22. UTILITIES, LIGHTBOX, SETTINGS, KEYBOARD & MAIN RENDER
   ========================================================================== */
function shuffleArr(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function openLightbox(src) {
  const lb = document.getElementById("imgLightbox");
  document.getElementById("lightboxImg").src = src;
  lb.hidden = false;
}

function render() {
  if (state.typingTimer) { clearInterval(state.typingTimer); state.typingTimer = null; }
  applyLayout();
  syncTopbar();
  syncBgmBtn();
  if (save.bgmOn) updateBgmScene();
  const cur = viewStack[viewStack.length - 1] || { name: "title" };
  if (cur.name === "title") renderTitle();
  else if (cur.name === "chapters") renderChapters();
  else if (cur.name === "exerciseMenu") renderExerciseMenu();
  else if (cur.name === "mockConfirm") renderMockConfirm(cur.kai);
  else if (cur.name === "drillMenu") renderDrillMenu();
  else if (cur.name === "drillPlay") renderDrillPlay();
  else if (cur.name === "cast") renderCast();
  else if (cur.name === "progress") renderProgress();
  else if (cur.name === "play") renderPlay();
}

// Topbar & Global Modal Bindings
btnBack.onclick = goBack;
btnList.onclick = () => pushView({ name: "chapters" });
document.getElementById("btnCast").onclick = () => {
  const cur = viewStack[viewStack.length - 1];
  if (!cur || cur.name !== "cast") pushView({ name: "cast" });
};
document.getElementById("btnProgress").onclick = () => {
  const cur = viewStack[viewStack.length - 1];
  if (!cur || cur.name !== "progress") pushView({ name: "progress" });
};
document.getElementById("btnBgm").onclick = () => {
  save.bgmOn = !save.bgmOn;
  persist();
  syncBgmBtn();
  if (save.bgmOn) startBgmLoop();
  else stopBgmLoop();
};

const settingsDlg = document.getElementById("settingsDialog");
document.getElementById("btnSettings").onclick = () => {
  applyLayout();
  document.getElementById("resetConfirmBox").hidden = true;
  settingsDlg.hidden = false;
};
document.getElementById("btnCloseSettings").onclick = () => { settingsDlg.hidden = true; };
document.getElementById("btnCloseLog").onclick = () => { document.getElementById("logDialog").hidden = true; };
document.getElementById("btnCloseLightbox").onclick = () => { document.getElementById("imgLightbox").hidden = true; };
document.getElementById("imgLightbox").onclick = (e) => {
  if (e.target.id === "imgLightbox") document.getElementById("imgLightbox").hidden = true;
};

const bgmVolEl = document.getElementById("bgmVol");
if (bgmVolEl) {
  bgmVolEl.value = Math.round(bgmVolume() * 100);
  bgmVolEl.oninput = () => {
    save.bgmVol = Number(bgmVolEl.value) / 100;
    persist();
    if (bgmAudio) bgmAudio.volume = bgmVolume();
  };
}
document.querySelectorAll("[data-set-layout]").forEach(b => {
  b.onclick = () => { save.layout = b.dataset.setLayout; persist(); applyLayout(); };
});
document.querySelectorAll("[data-set-se]").forEach(b => {
  b.onclick = () => { save.seOn = (b.dataset.setSe === "on"); persist(); applyLayout(); };
});
document.querySelectorAll("[data-set-ult]").forEach(b => {
  b.onclick = () => { save.ultMode = b.dataset.setUlt; persist(); applyLayout(); };
});

document.getElementById("btnExportSave").onclick = () => {
  const blob = new Blob([JSON.stringify(save, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "kokushi_kaisen_save.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast("記録をJSONファイルに書き出しました。", false);
};
const impFile = document.getElementById("importSaveFile");
document.getElementById("btnImportSave").onclick = () => impFile.click();
impFile.onchange = (e) => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const parsed = JSON.parse(String(rd.result || "{}"));
      save = Object.assign(defaultSave(), parsed);
      persist();
      applyLayout();
      syncBgmBtn();
      render();
      showToast("記録を読み込みました。", false);
    } catch (err) {
      showToast("JSONファイルの形式が正しくありません。", true);
    }
  };
  rd.readAsText(f);
  impFile.value = "";
};

document.getElementById("btnResetAsk").onclick = () => {
  document.getElementById("resetConfirmBox").hidden = false;
};
document.getElementById("btnResetNo").onclick = () => {
  document.getElementById("resetConfirmBox").hidden = true;
};
document.getElementById("btnResetYes").onclick = () => {
  stopBgmLoop();
  save = defaultSave();
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  persist();
  document.getElementById("resetConfirmBox").hidden = true;
  settingsDlg.hidden = true;
  viewStack = [{ name: "title" }];
  render();
  showToast("保存されていた記録を消去しました。", false);
};

// Keyboard Shortcuts (1-8 select choices, Enter judge/next, Esc close modals)
document.addEventListener("keydown", (e) => {
  const tag = (e.target && e.target.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if (e.key === "Escape") {
    document.getElementById("imgLightbox").hidden = true;
    document.getElementById("logDialog").hidden = true;
    settingsDlg.hidden = true;
    return;
  }
  const cur = viewStack[viewStack.length - 1];
  if (!cur || cur.name !== "play") return;
  if (/^[1-8]$/.test(e.key)) {
    const btn = document.querySelector(`[data-cnum="${e.key}"], [data-mock-cnum="${e.key}"]`);
    if (btn && !btn.disabled) btn.click();
  } else if (e.key === "Enter") {
    const nx = document.getElementById("btnNextQuestion") || document.getElementById("btnJudgeAns") || document.getElementById("btnNovelNext");
    if (nx && !nx.disabled) { e.preventDefault(); nx.click(); }
  }
});

// Boot: Read ONLY 国試廻戦_索引.json at startup!
(async function boot() {
  applyLayout();
  syncBgmBtn();
  await loadIndexOnly();
  render();
})();

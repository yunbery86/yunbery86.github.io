// 설문 문항·향 분류·취향 유형 20종 (테이스팅 분류표 기준)
const AROMA={citrus:'시트러스',orchard:'사과·배',stone:'복숭아·살구',tropical:'열대과일',berry:'베리',dried:'건과일',whiteflower:'흰 꽃',redflower:'장미·제비꽃',blossom:'사과꽃·배꽃',grass:'신선한 풀',herb:'허브',hay:'마른 풀·차',sweetspice:'시나몬·정향',hotspice:'후추·생강',licorice:'감초·아니스',honey:'꿀',caramel:'캐러멜',vanilla:'바닐라',rawwood:'소나무·삼나무',toastoak:'구운 오크',nut:'견과',cocoa:'초콜릿',roast:'커피·구운 빵',smoke:'훈연·피트',yeast:'빵 반죽·효모',dairy:'요거트·버터',grain:'쌀·누룩·몰트',earth:'미네랄·젖은 돌',forest:'버섯·낙엽',animal:'가죽',oxidized:'셰리·숙성'};
const GROUPS=[
 {k:'fruit',t:'과일',d:'레몬, 사과, 복숭아, 베리',a:['citrus','orchard','stone','tropical','berry','dried']},
 {k:'flower',t:'꽃',d:'아카시아, 장미, 사과꽃',a:['whiteflower','redflower','blossom']},
 {k:'green',t:'풀·허브',d:'민트, 갓 벤 풀, 찻잎',a:['grass','herb','hay']},
 {k:'spice',t:'향신료',d:'시나몬, 후추, 감초',a:['sweetspice','hotspice','licorice']},
 {k:'sweet',t:'달콤한 향',d:'꿀, 캐러멜, 바닐라',a:['honey','caramel','vanilla']},
 {k:'wood',t:'오크·나무',d:'소나무, 구운 오크통',a:['rawwood','toastoak']},
 {k:'nutty',t:'견과·초콜릿',d:'아몬드, 헤이즐넛, 카카오',a:['nut','cocoa']},
 {k:'fire',t:'로스팅·스모키',d:'커피, 구운 빵, 모닥불',a:['roast','smoke']},
 {k:'ferment',t:'발효·곡물',d:'쌀, 누룩, 빵, 요거트',a:['yeast','dairy','grain']},
 {k:'aged',t:'흙·숙성',d:'젖은 돌, 버섯, 가죽',a:['earth','forest','animal','oxidized']}];
const DETAIL={citrus:'레몬, 자몽, 오렌지 껍질',orchard:'풋사과, 배, 모과',stone:'복숭아, 살구, 자두',tropical:'파인애플, 망고, 리치',berry:'딸기, 라즈베리, 블랙베리',dried:'건포도, 무화과, 대추',whiteflower:'아카시아, 재스민',redflower:'장미, 제비꽃',blossom:'사과꽃, 배꽃',grass:'갓 벤 풀, 풋고추',herb:'민트, 로즈마리',hay:'건초, 찻잎',sweetspice:'시나몬, 정향, 팔각',hotspice:'후추, 생강',licorice:'감초, 아니스',honey:'아카시아꿀, 밤꿀',caramel:'토피, 흑설탕',vanilla:'바닐라, 커스터드',rawwood:'삼나무, 소나무',toastoak:'토스트, 코코넛, 오크',nut:'아몬드, 호두',cocoa:'밀크·다크초콜릿',roast:'커피, 구운 빵',smoke:'모닥불, 피트',yeast:'빵 반죽, 비스킷',dairy:'버터, 요거트, 크림',grain:'쌀, 누룩, 몰트',earth:'젖은 돌, 부싯돌',forest:'버섯, 낙엽',animal:'가죽, 사향',oxidized:'셰리, 오래된 사과'};
const CATS={fruit:'과실주·와인',soju:'증류식소주',spirit:'일반증류주',whisky:'위스키',brandy:'브랜디',takju:'탁주',yakju:'약주',cheongju:'청주',pyakju:'살균약주',liqueur:'리큐르',etc:'기타주류'};
const CATD={fruit:'와인, 사과주, 복분자주',soju:'안동소주 같은 전통 소주',spirit:'진, 럼, 데킬라',whisky:'싱글몰트, 버번',brandy:'코냑, 칼바도스',takju:'막걸리',yakju:'맑은 우리 술',cheongju:'청주, 사케',pyakju:'실온 보관되는 약주',liqueur:'매실주, 과일 리큐르',etc:'맥주, 하이볼, 벌꿀술'};
const opt=(v,t,d)=>({v,t,d});
// 오늘의 기분·자리·음식. v: a=어울리는 향, f=맛 구조 목표, c=어울리는 주종, abv=도수 범위
const MOODS=[
 {k:'joy',t:'신나고 들떠요',d:'뭐든 축하하고 싶은 날',a:['citrus','berry','tropical'],f:{sparkle:2,acid:3,sweet:2},c:{etc:.6,fruit:.6}},
 {k:'love',t:'설레고 몽글몽글해요',d:'꽃향기가 어울리는 날',a:['redflower','whiteflower','blossom','stone','berry'],f:{sweet:2.6,heat:.8,body:1.6},c:{fruit:.6,liqueur:.4,yakju:.4}},
 {k:'calm',t:'편안하게 쉬고 싶어요',d:'아무 생각 없이 느긋하게',a:['grain','honey','dairy'],f:{heat:.6,body:2,bitter:.3},c:{yakju:.7,takju:.6,cheongju:.5},abv:[0,16]},
 {k:'tired',t:'지쳐서 위로가 필요해요',d:'달콤하고 따뜻한 게 필요한 날',a:['honey','caramel','vanilla','cocoa'],f:{sweet:3,body:2.8,bitter:.4},c:{liqueur:.6,takju:.4,brandy:.4}},
 {k:'angry',t:'스트레스를 날리고 싶어요',d:'속이 뻥 뚫려야 하는 날',a:['hotspice','herb','citrus'],f:{heat:3.2,sweet:.6},c:{soju:.7,spirit:.7,whisky:.4},abv:[21,60]},
 {k:'deep',t:'생각이 많은 밤이에요',d:'천천히 오래 마시고 싶은 날',a:['toastoak','smoke','dried','oxidized'],f:{finish:3.5,complexity:3.2,body:3},c:{whisky:.8,brandy:.8,soju:.4}}];
const WHOS=[
 {k:'solo',t:'나 혼자',d:'조용한 혼술',f:{finish:2.6},ml:[0,400]},
 {k:'lover',t:'연인과 둘이',d:'분위기 있는 자리',a:['berry','redflower','whiteflower','stone'],f:{sweet:2,acid:2},c:{fruit:.8,cheongju:.5},ml:[375,760]},
 {k:'friend',t:'친구들과 왁자지껄',d:'넉넉하게 나눠 마시는 자리',c:{takju:.8,etc:.6,soju:.4,fruit:.4},ml:[500,2000],price:[0,40000]},
 {k:'family',t:'가족, 어른과 함께',d:'편안하고 정갈한 자리',a:['grain','orchard'],c:{yakju:.9,cheongju:.6,soju:.6,fruit:.4,pyakju:.7},ml:[375,1000]},
 {k:'work',t:'동료들과 회식',d:'다 같이 건배하는 자리',c:{soju:.7,takju:.6,etc:.6,fruit:.3},ml:[360,1000],price:[0,50000]},
 {k:'gift',t:'선물하려고요',d:'받는 사람이 기억할 한 병',f:{finish:3,complexity:3},c:{soju:.7,whisky:.7,brandy:.7,yakju:.6,cheongju:.5},price:[35000,9999999]}];
const FOODS=[
 {k:'ko',t:'한식',d:'고기구이, 전, 찌개',m:[
  {k:'ko1',t:'삼겹살·고기구이',w:'기름진 고기에는 맑고 힘 있는 술이 입안을 씻어줘요.',a:['grain','earth','citrus'],f:{sweet:.8,heat:2.6,acid:1.5},c:{soju:1,yakju:.6,cheongju:.4}},
  {k:'ko2',t:'전·부침개',w:'고소한 기름 맛에는 새콤하고 부드러운 술이 짝이에요.',a:['dairy','grain','yeast'],f:{acid:2.2,body:2.6,sparkle:1},c:{takju:1,yakju:.4}},
  {k:'ko3',t:'회·해산물',w:'담백한 바다의 맛은 깔끔하고 산뜻한 술이 살려줘요.',a:['earth','citrus','orchard'],f:{sweet:.8,body:1,finish:1.4,acid:2},c:{cheongju:1,yakju:.8,soju:.6,fruit:.4}},
  {k:'ko4',t:'찌개·국물',w:'뜨끈한 국물에는 깔끔하게 끊어주는 곡물 술이 좋아요.',a:['grain','earth'],f:{heat:2.4,sweet:.8,body:1.6},c:{soju:1,yakju:.7,cheongju:.4}},
  {k:'ko5',t:'제육·닭갈비·떡볶이',w:'매콤한 양념에는 달큰하고 부드러운 술이 불을 꺼줘요.',a:['dairy','grain','orchard'],f:{sweet:2.8,heat:.6,body:2.6,acid:2},c:{takju:1,fruit:.5,liqueur:.3},abv:[0,14]},
  {k:'ko6',t:'갈비찜·한정식',w:'간장 양념의 감칠맛은 잘 익은 약주가 받아줘요.',a:['grain','dried','honey'],f:{umami:3,body:2.4,sweet:1.8},c:{yakju:1,pyakju:.9,cheongju:.5,fruit:.4}}]},
 {k:'cn',t:'중식',d:'마라, 탕수육, 양꼬치',m:[
  {k:'cn1',t:'마라탕·훠궈',w:'얼얼한 마라에는 과일 향 나는 달콤하고 시원한 술이에요.',a:['tropical','stone','orchard'],f:{sweet:2.8,acid:2.4,heat:.6,sparkle:1},c:{fruit:.8,takju:.6,etc:.6},abv:[0,14]},
  {k:'cn2',t:'탕수육·꿔바로우',w:'바삭하고 새콤한 튀김에는 산미와 기포가 잘 맞아요.',a:['orchard','citrus','tropical'],f:{acid:2.6,sparkle:1.5,sweet:1.6},c:{fruit:.8,etc:.6,yakju:.4}},
  {k:'cn3',t:'짜장·짬뽕',w:'진한 소스에는 향이 센 증류주가 뒤를 정리해줘요.',a:['grain','tropical','hotspice'],f:{heat:3,sweet:.8},c:{spirit:.8,soju:.8}},
  {k:'cn4',t:'양꼬치',w:'향신료 입은 고기에는 화끈한 고도주가 제격이에요.',a:['hotspice','sweetspice','herb'],f:{heat:3.2,finish:2.6},c:{spirit:1,soju:.8,whisky:.4},abv:[25,60]},
  {k:'cn5',t:'딤섬·만두',w:'촉촉한 만두에는 은은한 꽃과 차 향의 술이 어울려요.',a:['hay','whiteflower','blossom','orchard'],f:{sweet:1.2,body:1.4,bitter:.8},c:{yakju:.8,cheongju:.8,fruit:.4}}]},
 {k:'jp',t:'일식',d:'스시, 튀김, 라멘',m:[
  {k:'jp1',t:'스시·사시미',w:'생선의 단맛은 맑고 섬세한 술이 가장 잘 살려요.',a:['earth','orchard','whiteflower','grain'],f:{sweet:.8,body:1.2,acid:1.6},c:{cheongju:1,yakju:.7,fruit:.4}},
  {k:'jp2',t:'튀김·돈카츠',w:'바삭한 튀김에는 톡 쏘는 기포가 최고의 소스예요.',a:['citrus','herb'],f:{sparkle:2,acid:2.6,body:1},c:{etc:.9,fruit:.5,whisky:.4}},
  {k:'jp3',t:'라멘·우동',w:'진한 국물에는 가볍고 시원한 술로 쉼표를 찍어요.',a:['citrus','grain'],f:{body:1,sparkle:1,heat:1,sweet:1},c:{etc:.8,cheongju:.6,soju:.4}},
  {k:'jp4',t:'야키토리·꼬치구이',w:'불 향 입은 꼬치에는 구수하고 힘 있는 술이에요.',a:['smoke','toastoak','grain','roast'],f:{heat:2.4,body:2.2},c:{whisky:.8,soju:.8,cheongju:.5,etc:.4}},
  {k:'jp5',t:'스키야키·나베',w:'달큰한 간장 국물에는 쌀의 감칠맛이 잘 붙어요.',a:['grain','honey','orchard'],f:{umami:2.8,sweet:1.8,body:2},c:{cheongju:1,yakju:.8}}]},
 {k:'we',t:'양식',d:'스테이크, 파스타, 치즈',m:[
  {k:'we1',t:'스테이크',w:'육즙 가득한 고기에는 떫은맛과 묵직함이 필요해요.',a:['berry','toastoak','hotspice'],f:{tannin:3,body:3.4,sweet:.5,finish:3},c:{fruit:.9,whisky:.6}},
  {k:'we2',t:'파스타',w:'소스가 있는 파스타에는 산뜻한 산미가 균형을 잡아요.',a:['berry','citrus','herb'],f:{acid:2.6,body:2,sweet:.6},c:{fruit:1}},
  {k:'we3',t:'피자',w:'짭짤한 치즈와 도우에는 기포와 과일 향이 신나요.',a:['berry','citrus','grain'],f:{sparkle:1.6,acid:2.2,body:1.8},c:{fruit:.8,etc:.8}},
  {k:'we4',t:'치즈·하몽',w:'짭짤하고 진한 맛에는 달콤하고 묵직한 술이 멋져요.',a:['dried','honey','nut','oxidized'],f:{sweet:2.4,body:3,finish:3},c:{fruit:.8,brandy:.6,liqueur:.4,whisky:.3}},
  {k:'we5',t:'굴·새우 요리',w:'짭조름한 바다 향에는 미네랄과 시트러스예요.',a:['citrus','earth','orchard'],f:{acid:3.2,sweet:.4,body:1.2},c:{fruit:1,cheongju:.5}},
  {k:'we6',t:'샐러드·브런치',w:'가벼운 한 접시에는 가벼운 한 잔이 맞아요.',a:['grass','herb','citrus','blossom'],f:{body:.8,acid:2.6,heat:.6},c:{fruit:.9,etc:.5},abv:[0,14]}]},
 {k:'sea',t:'동남아',d:'쌀국수, 팟타이, 커리',m:[
  {k:'se1',t:'쌀국수·분짜',w:'고수와 라임에는 허브와 시트러스 향이 친구예요.',a:['herb','citrus','grass'],f:{acid:2.6,body:1,sweet:1},c:{spirit:.6,fruit:.6,etc:.6}},
  {k:'se2',t:'팟타이·볶음면',w:'새콤달콤한 볶음면에는 열대과일 향이 흥을 올려요.',a:['tropical','citrus','stone'],f:{sweet:2.2,acid:2.6,sparkle:1},c:{fruit:.8,takju:.5,etc:.6}},
  {k:'se3',t:'똠얌·커리',w:'향신료 강한 요리에는 달콤한 술이 매운맛을 감싸요.',a:['tropical','dairy','honey','stone'],f:{sweet:3,heat:.6,acid:2},c:{takju:.8,fruit:.8,liqueur:.4},abv:[0,14]},
  {k:'se4',t:'꼬치·바비큐',w:'달콤짭짤한 숯불에는 럼이나 위스키의 캐러멜 향이에요.',a:['caramel','smoke','sweetspice'],f:{heat:2.6,body:2.6},c:{spirit:.9,whisky:.8}},
  {k:'se5',t:'반미·월남쌈',w:'신선한 채소와 고기에는 가볍고 상큼한 술이 깔끔해요.',a:['grass','citrus','orchard'],f:{acid:2.4,body:1.2,sweet:1.2},c:{fruit:.7,cheongju:.5,etc:.5}}]},
 {k:'etc',t:'그 밖에',d:'치킨, 디저트, 마른안주',m:[
  {k:'et1',t:'치킨',w:'바삭하고 짭짤한 치킨에는 시원한 기포가 정답이에요.',a:['citrus','grain'],f:{sparkle:2,acid:2,body:1.2},c:{etc:1,fruit:.5,takju:.4}},
  {k:'et2',t:'버거·감자튀김',w:'기름지고 짭짤한 맛에는 톡 쏘거나 캐러멜 향 도는 술이에요.',a:['caramel','vanilla','citrus'],f:{sparkle:1.4,body:2.2},c:{etc:.9,whisky:.7,fruit:.3}},
  {k:'et3',t:'케이크·초콜릿',w:'디저트 옆에는 디저트만큼 달콤한 술을 놓아야 해요.',a:['cocoa','vanilla','berry','caramel','dried'],f:{sweet:3.6,body:3},c:{liqueur:.9,fruit:.6,brandy:.6}},
  {k:'et4',t:'과일',w:'상큼한 과일에는 꽃과 과일 향 나는 술이 이어달리기를 해요.',a:['stone','orchard','whiteflower','berry'],f:{sweet:2.4,acid:2.4,body:1.2},c:{fruit:.8,liqueur:.5,yakju:.5}},
  {k:'et5',t:'육포·견과·마른안주',w:'오래 씹는 안주에는 오래 남는 술이 어울려요.',a:['nut','toastoak','dried','animal'],f:{finish:3.4,heat:2.4},c:{whisky:.9,brandy:.8,soju:.4}},
  {k:'et6',t:'안주 없이 술만',w:'안주가 없는 날은 향이 풍부한 술이 곧 안주예요.',f:{complexity:3.4,finish:3.2},c:{whisky:.6,brandy:.6,cheongju:.4,soju:.4}}]}];
const CRAVES=[
 {k:'sweet',t:'달콤한 것',a:['honey','caramel','vanilla','cocoa'],f:{sweet:3.4},c:{liqueur:.6,fruit:.5}},
 {k:'spicy',t:'매운 것',a:['dairy','stone','tropical'],f:{sweet:2.6,heat:.6,acid:2},c:{takju:.8,fruit:.5},abv:[0,16]},
 {k:'salty',t:'짭짤한 것',a:['earth','citrus','dried'],f:{acid:2.4,sparkle:1},c:{etc:.6,cheongju:.6,fruit:.5}},
 {k:'sour',t:'새콤한 것',a:['citrus','berry'],f:{acid:3.4,body:1},c:{fruit:.7,etc:.4}},
 {k:'nutty',t:'고소한 것',a:['nut','grain','roast','yeast'],f:{body:2.4,umami:2},c:{takju:.6,yakju:.5,whisky:.4,soju:.4}},
 {k:'fatty',t:'기름진 것',a:['citrus','herb','grain'],f:{acid:2.6,heat:2.4,sweet:.6},c:{soju:.7,spirit:.5,fruit:.4}},
 {k:'plain',t:'담백한 것',a:['earth','grain','orchard'],f:{body:1,sweet:.8,finish:1.2},c:{cheongju:.8,yakju:.7,soju:.4}}];
// 생활 속 취향 문항. a·f·c·abv·ml·price 뜻은 위와 같다
const VIBES={
 place:[
  {k:'home',t:'우리 집 소파',d:'편한 옷 입고 느긋하게',f:{heat:1.2,body:2},c:{takju:.5,fruit:.5,etc:.5,yakju:.4,liqueur:.4},price:[0,50000]},
  {k:'dine',t:'분위기 좋은 식당',d:'음식과 함께 근사하게',f:{acid:2.2,finish:2.4,complexity:2.4},c:{fruit:.9,cheongju:.6,yakju:.6}},
  {k:'camp',t:'캠핑장이나 야외',d:'불 피우고 하늘 보면서',a:['smoke','citrus','caramel','toastoak'],f:{heat:2.4},c:{whisky:.7,etc:.7,soju:.5}},
  {k:'bar',t:'조용한 바',d:'낮은 조명과 음악',a:['toastoak','herb','vanilla','dried'],f:{finish:3.2,complexity:3},c:{whisky:.9,brandy:.8,spirit:.8,liqueur:.4},abv:[20,60]},
  {k:'trip',t:'여행지',d:'그 동네 술을 찾아서',a:['tropical','grain','berry','orchard'],c:{takju:.6,yakju:.7,soju:.6,fruit:.5}},
  {k:'picnic',t:'한강이나 공원 피크닉',d:'돗자리 펴고 가볍게',a:['citrus','stone','berry'],f:{sparkle:1.4,sweet:2,heat:.8},c:{fruit:.7,takju:.6,etc:.6},abv:[0,14]}],
 weather:[
  {k:'spring',t:'꽃 피는 봄날',a:['whiteflower','blossom','redflower','stone'],f:{body:1.4,sweet:2},c:{yakju:.5,fruit:.5,cheongju:.4}},
  {k:'summer',t:'쨍한 한여름',a:['citrus','tropical','herb'],f:{sparkle:2,acid:2.8,body:1},c:{etc:.8,fruit:.5,spirit:.4}},
  {k:'rain',t:'비 오는 날',a:['grain','dairy','yeast','earth'],f:{body:2.4,acid:1.8},c:{takju:1,yakju:.4}},
  {k:'fall',t:'선선한 가을밤',a:['dried','orchard','nut','honey'],f:{finish:2.8,body:2.6},c:{brandy:.6,yakju:.6,fruit:.5,soju:.4}},
  {k:'snow',t:'눈 내리는 겨울',a:['sweetspice','caramel','toastoak','cocoa'],f:{heat:2.6,body:3},c:{whisky:.7,cheongju:.5,soju:.5,brandy:.6}},
  {k:'chill',t:'쌀쌀한 환절기 저녁',a:['honey','grain','sweetspice'],f:{body:2.2,heat:1.8},c:{yakju:.6,cheongju:.6,liqueur:.4}}],
 why:[
  {k:'taste',t:'새로운 맛과 향이 궁금해서',f:{complexity:3.4,finish:3},c:{whisky:.5,brandy:.5,spirit:.5,yakju:.4}},
  {k:'people',t:'사람들과 어울리고 싶어서',f:{sparkle:1,heat:1.2},c:{takju:.7,etc:.6,soju:.5,fruit:.4},ml:[500,2000]},
  {k:'rest',t:'하루를 편히 마무리하려고',a:['honey','vanilla','grain'],f:{body:2.4,heat:1},c:{yakju:.5,whisky:.4,fruit:.4},ml:[0,500]},
  {k:'party',t:'특별한 날을 기념하려고',a:['berry','redflower','citrus'],f:{sparkle:1.6,finish:2.6},c:{fruit:.8,brandy:.4,whisky:.4},price:[30000,9999999]},
  {k:'meal',t:'음식을 더 맛있게 먹으려고',f:{acid:2.2,sweet:1,umami:2},c:{fruit:.6,cheongju:.8,yakju:.8,takju:.4}},
  {k:'sleep',t:'잠들기 전 한 잔이 좋아서',a:['honey','vanilla','dried'],f:{sweet:2.4,body:2.6,heat:1.6},c:{liqueur:.6,brandy:.5,yakju:.4},ml:[0,500]}],
 role:[
  {k:'mood',t:'흥을 돋우는 분위기 메이커',a:['tropical','citrus'],f:{sparkle:1.6,sweet:2},c:{etc:.7,spirit:.5,takju:.4}},
  {k:'ear',t:'이야기를 잘 들어주는 사람',a:['grain','honey','hay'],f:{body:2,heat:1},c:{yakju:.7,cheongju:.6}},
  {k:'critic',t:'향부터 맡는 맛 평론가',f:{complexity:3.5,finish:3.4},c:{whisky:.6,brandy:.6,fruit:.5}},
  {k:'cook',t:'안주를 챙기는 사람',f:{umami:2.4,acid:2},c:{yakju:.6,takju:.6,fruit:.4,cheongju:.5}},
  {k:'sip',t:'한 잔으로 오래 즐기는 사람',f:{finish:3.2,sweet:2},c:{brandy:.6,liqueur:.6,whisky:.6},ml:[0,500]},
  {k:'host',t:'자리를 만드는 모임 대장',a:['citrus','berry','grain'],f:{sparkle:1,heat:1.4},c:{takju:.6,soju:.6,fruit:.5,etc:.5},ml:[500,2000]}],
 serve:[
  {k:'cold',t:'차갑게 식혀서',a:['citrus','orchard','whiteflower'],f:{acid:2.4,body:1.4},c:{cheongju:.7,fruit:.7,yakju:.7,takju:.6,etc:.5},abv:[0,20]},
  {k:'rock',t:'얼음을 넣어서',f:{body:2.6,heat:2.2},c:{whisky:.9,soju:.7,liqueur:.7,spirit:.5},abv:[16,60]},
  {k:'neat',t:'상온 그대로',f:{finish:3.2,complexity:3},c:{whisky:.8,brandy:.9,soju:.5,fruit:.4}},
  {k:'warm',t:'따뜻하게 데워서',a:['grain','dried','sweetspice'],f:{umami:2.6,body:2.2,sparkle:0},c:{cheongju:1,yakju:.9,pyakju:.6}},
  {k:'mix',t:'탄산수나 음료에 섞어서',a:['citrus','herb','tropical'],c:{spirit:1,whisky:.6,liqueur:.8,soju:.5},abv:[14,60]},
  {k:'cocktail',t:'칵테일로 만들어서',a:['citrus','herb','berry'],c:{spirit:1,liqueur:.9,whisky:.4,brandy:.3},abv:[15,60]}],
 coffee:[
  {k:'black',t:'진한 에스프레소',a:['roast','cocoa','smoke'],f:{bitter:2.8,body:3,sweet:.5},c:{whisky:.4,soju:.3}},
  {k:'drip',t:'향긋한 핸드드립',a:['berry','whiteflower','citrus'],f:{acid:2.6,complexity:3,body:1.6},c:{fruit:.4,yakju:.3}},
  {k:'latte',t:'부드러운 라테',a:['dairy','nut','vanilla'],f:{body:3,bitter:.8,sweet:1.8},c:{takju:.5,liqueur:.3}},
  {k:'mocha',t:'달콤한 바닐라 라테나 모카',a:['vanilla','caramel','cocoa'],f:{sweet:3.4,body:3},c:{liqueur:.6}},
  {k:'tea',t:'커피보다는 차',a:['hay','herb','whiteflower'],f:{body:1.2,sweet:.8,bitter:1.4},c:{yakju:.4,cheongju:.4,spirit:.3}},
  {k:'ame',t:'시원한 아이스 아메리카노',a:['roast','nut','citrus'],f:{bitter:2,body:1.4,sweet:.3},c:{soju:.3,spirit:.3,cheongju:.3}}],
 dessert:[
  {k:'choco',t:'초콜릿 케이크',a:['cocoa','dried','berry'],f:{sweet:3,body:3.2,bitter:1.6},c:{liqueur:.4,brandy:.4,whisky:.3}},
  {k:'cream',t:'크림빵, 치즈케이크',a:['dairy','vanilla','yeast'],f:{sweet:2.8,body:3},c:{takju:.6}},
  {k:'sorbet',t:'과일 빙수, 소르베',a:['stone','tropical','berry','citrus'],f:{sweet:2.6,acid:3,body:1},c:{fruit:.6,liqueur:.4}},
  {k:'rice',t:'떡, 약과, 식혜',a:['grain','honey','sweetspice'],f:{sweet:2.6,body:2.2},c:{yakju:.6,takju:.5,cheongju:.3}},
  {k:'nutty',t:'구움과자, 견과',a:['nut','caramel','roast'],f:{sweet:1.6,body:2.4},c:{whisky:.5,brandy:.4,soju:.3}},
  {k:'none',t:'디저트는 사양할게요',f:{sweet:.3,bitter:1.6},c:{soju:.4,spirit:.3,cheongju:.3}}],
 fruit:[
  {k:'citrus',t:'귤, 자몽, 레몬',a:['citrus'],f:{acid:3}},
  {k:'apple',t:'사과, 배',a:['orchard','blossom'],f:{acid:1.8}},
  {k:'peach',t:'복숭아, 자두',a:['stone'],f:{sweet:2.6}},
  {k:'berry',t:'딸기, 포도, 블루베리',a:['berry'],f:{acid:2.4}},
  {k:'mango',t:'망고, 파인애플',a:['tropical'],f:{sweet:2.6}},
  {k:'dry',t:'곶감, 대추, 무화과',a:['dried','oxidized'],f:{body:3}}],
 scent:[
  {k:'forest',t:'비 온 뒤 숲',a:['forest','earth','rawwood','grass']},
  {k:'bakery',t:'아침 빵집',a:['yeast','roast','dairy','nut']},
  {k:'flower',t:'동네 꽃집',a:['whiteflower','redflower','blossom']},
  {k:'books',t:'오래된 서재',a:['oxidized','animal','toastoak','dried']},
  {k:'sea',t:'바람 부는 바닷가',a:['earth','citrus','smoke']},
  {k:'herb',t:'한약방, 향신료 가게',a:['sweetspice','licorice','hotspice','herb']}]};
const REGION={kr:['대한민국'],jp:['일본'],eu:['프랑스','이탈리아','스페인','독일','슬로베니아','라트비아','체코','네덜란드','우크라이나','조지아','핀란드','필란드'],uk:['스코틀랜드','아일랜드','영국'],am:['미국','아르헨티나','푸에르토리코','쿠바','과테말라','마티니크','칠레','멕시코','캐나다']};
const MENU=k=>FOODS.flatMap(x=>x.m).find(x=>x.k===k);
const oo=L=>L.map(x=>opt(x.k,x.t,x.d));
// 주원료: products.json의 main[0](pipeline/main_ingredient.py가 정함)과 맞춘다
const INGR={rice:['쌀·찹쌀','막걸리, 약주, 사케, 안동소주'],barley:['보리·몰트','스카치·싱글몰트 위스키'],corn:['옥수수','버번 위스키'],rye:['호밀','라이 위스키, 일부 진'],wheat:['밀','밀 소주, 보드카'],sorghum:['수수·고량','고량주'],potato:['고구마·감자','고구마 소주'],cane:['사탕수수','럼'],agave:['아가베','데킬라'],grape:['포도','와인, 브랜디'],apple:['사과·배','사과주, 칼바도스'],berry:['베리·복분자','복분자주, 체리 브랜디'],citrus:['감귤·유자','유자주, 감귤 와인'],plum:['매실·자두·복숭아','매실주, 살구주'],fruit2:['그 밖의 과일·열매','단감, 밤, 키위'],honey:['꿀','벌꿀술, 미드'],botanical:['허브·약재·꽃','진, 인삼주, 국화주']};
const QUESTIONS_RAW=[
// 순서 = 중요도(2026-12-20): ①단맛 ②도수 ③주원료 ④가격 ⑤용량 ⑥탄산 ⑦페어링 음식 → 주종·나라·세부 맛 → 향·여운 → 생활 취향
 {id:'sweet',q:'단맛은 얼마나 좋아하세요?',o:[opt('0','전혀 안 달게','드라이'),opt('0.8','거의 안 달게','세미드라이'),opt('1.6','달 듯 말 듯','오프드라이'),opt('2.4','적당히 달게','미디엄'),opt('3.2','달콤하게','스위트'),opt('4','디저트처럼 진하게','디저트급')]},
 {id:'abv',q:'도수는 어느 정도가 편한가요?',o:[opt('0-5.9','아주 가볍게','5도 이하, 맥주·저도주 정도'),opt('6-8.9','가볍게','6~8도, 막걸리 정도'),opt('9-14.9','적당하게','9~14도, 와인 정도'),opt('15-20.9','조금 세게','15~20도, 약주·소주 정도'),opt('21-39.9','확실하게','21~39도, 전통 소주 정도'),opt('40-99','제대로 세게','40도 이상, 위스키 정도')]},
 {id:'ingr',q:'어떤 원료로 빚은 술에 마음이 가나요?',h:'주원료 기준',o:Object.keys(INGR).map(k=>opt(k,INGR[k][0],INGR[k][1]))},
 {id:'price',q:'한 번 살 때, 얼마까지 괜찮나요?',h:'결제 1회 기준',o:[opt('0-10000','1만 원 이하'),opt('10000-20000','1만~2만 원'),opt('20000-40000','2만~4만 원'),opt('40000-70000','4만~7만 원'),opt('70000-120000','7만~12만 원'),opt('120000-9999999','12만 원 이상')]},
 {id:'ml',q:'어느 정도 크기의 병이 좋으세요?',o:[opt('0-200','한두 잔','200ml 이하'),opt('201-400','작은 병','375ml 안팎'),opt('401-600','중간 병','500ml 안팎'),opt('601-850','큰 병','700~750ml'),opt('851-1200','넉넉한 병','900ml~1.2L'),opt('1201-5000','대용량','1.5L 이상')]},
 {id:'sparkle',q:'탄산은 어떠세요?',o:[opt('0','없는 게 좋아요','스틸'),opt('0.5','아주 미세한 기포만','은은한 기포'),opt('1','살짝 간질간질하게','세미스파클링'),opt('1.5','부드러운 거품처럼','크리미한 기포'),opt('2','톡톡 터지게','스파클링'),opt('2.5','시원하게 쏘는 강탄산','하이볼·맥주처럼')]},
 {id:'food',s:'오늘의 나',q:'오늘 당기는 음식은요?',o:oo(FOODS)},
 {id:'menu',s:'오늘의 나',q:'그중에서도 어떤 메뉴인가요?',o:[]},
 {id:'cat',q:'평소 어떤 술에 손이 가나요?',o:Object.keys(CATS).map(k=>opt(k,CATS[k],CATD[k]))},
 {id:'origin',q:'어느 나라의 술이 궁금하세요?',o:[opt('kr','우리나라'),opt('jp','일본'),opt('eu','프랑스, 이탈리아 등 유럽'),opt('uk','스코틀랜드, 아일랜드'),opt('am','미국, 중남미'),opt('etc','그 밖의 나라','뉴질랜드, 호주, 대만 등')]},
 {id:'acid',q:'새콤한 맛은요?',o:[opt('0.3','거의 없는 게 좋아요','낮음'),opt('1','아주 살짝만','은은함'),opt('1.7','살짝 상큼한 정도','중간보다 낮음'),opt('2.4','상큼하게','중간'),opt('3.1','새콤하게','높음'),opt('3.8','침 고이게 새콤한 게 좋아요','아주 높음')]},
 {id:'bitter',q:'쌉쌀하거나 떫은맛은 어떠세요?',o:[opt('0.1','전혀 없는 게 좋아요'),opt('0.8','거의 없는 게 좋아요'),opt('1.5','은은하면 매력 있죠'),opt('2.2','적당히 쌉쌀하게'),opt('2.9','뚜렷해야 술맛이죠'),opt('3.6','떫고 진할수록 좋아요')]},
 {id:'umami',q:'짭짤함이나 감칠맛은 어떠세요?',h:'삼키고 난 뒤 남는 맛',o:[opt('mineral','바닷바람처럼 짭짤하게','미네랄감'),opt('umami','육수처럼 감칠맛 있게','효모·장기 숙성'),opt('clean','짠맛 없이 깨끗하게'),opt('sweet','달콤하게 남게','꿀·과일 여운'),opt('spice','알싸하게','후추·생강 여운'),opt('roast','고소하고 스모키하게','견과·오크·스모크 여운')]},
 {id:'group',q:'잔에 코를 댔을 때, 어떤 향이 반가운가요?',o:GROUPS.map(g=>opt(g.k,g.t,g.d))},
 {id:'detail',q:'조금 더 콕 집어볼까요?',o:[]},
 {id:'body',q:'입안에 머금었을 때 느낌은?',o:[opt('0.6|watery','물처럼 가볍게'),opt('1.2|watery','가볍고 산뜻하게'),opt('1.8|silky','실크처럼 매끈하게'),opt('2.4|waxy','꿀처럼 쫀득하게'),opt('3|creamy','우유처럼 부드럽고 크리미하게'),opt('3.7|oily','기름지고 묵직하게')]},
 {id:'heat',q:'목을 넘어갈 때 알코올 느낌은?',o:[opt('0.2','술인 줄 모르게'),opt('0.9','아주 은은하게'),opt('1.6','살짝 느껴지게'),opt('2.3','가슴이 따뜻해지게'),opt('3','확실하게'),opt('3.7','화끈하게')]},
 {id:'finish',q:'여운은 어느 쪽이 좋으세요?',o:[opt('0.4','바로 사라지게','아주 깔끔한 맛'),opt('1','짧고 깔끔하게','단순한 맛'),opt('1.7','살짝 머무르게'),opt('2.4','적당히 머무르게'),opt('3.1','길게 남게'),opt('3.8','길고 겹겹이','복합적인 맛')]},
 {id:'mood',s:'오늘의 나',q:'오늘 기분은 어떤가요?',o:oo(MOODS)},
 {id:'who',s:'오늘의 나',q:'누구와 마실 건가요?',o:oo(WHOS)},
 {id:'place',s:'오늘의 나',q:'어디에서 마실 건가요?',o:oo(VIBES.place)},
 {id:'weather',s:'오늘의 나',q:'지금 어떤 계절이면 좋겠어요?',o:oo(VIBES.weather)},
 {id:'why',s:'오늘의 나',q:'술을 마시는 가장 큰 이유는요?',o:oo(VIBES.why)},
 {id:'crave',s:'오늘의 나',q:'지금 어떤 맛이 당기나요?',o:oo(CRAVES)},
 {id:'brave',s:'오늘의 나',q:'처음 보는 메뉴 앞에서 나는?',o:[opt('new','일단 시켜 본다','모험하는 미식가'),opt('mix','반반 섞어 시킨다','균형 잡힌 미식가'),opt('safe','늘 먹던 걸 시킨다','확실한 행복파'),opt('ask','직원에게 추천을 묻는다','믿고 맡기는 미식가'),opt('peek','옆 테이블을 따라 시킨다','눈치 빠른 미식가'),opt('review','후기를 찾아보고 고른다','꼼꼼한 미식가')]},
 {id:'serve',q:'어떻게 마시는 걸 좋아하세요?',o:oo(VIBES.serve)},
 {id:'scent',q:'어떤 곳의 냄새를 좋아하세요?',o:oo(VIBES.scent)},
 {id:'fruit',q:'가장 좋아하는 과일은요?',o:oo(VIBES.fruit)},
 {id:'dessert',q:'디저트를 하나 고른다면요?',o:oo(VIBES.dessert)},
 {id:'coffee',q:'커피나 차는 어떻게 즐기세요?',o:oo(VIBES.coffee)}];
// 모든 문항은 '잘 모르겠음'을 빼고 5개 이상 선택지, 최대 3개까지 고른다
// 1개만 고르는 문항: 한 가지 정도·범위·상황을 재는 질문(여러 개를 고르면 기준이 흐려짐)
//  - 맛의 세기: 단맛·신맛·쓴맛·질감·탄산·알코올감·여운 / 범위: 도수·가격·용량 / 그날의 상황: 기분·누구와·장소·계절·이유·메뉴 앞 태도·디저트·커피
// 여러 개(최대 3개) 고르는 문항: 좋아하는 것이 여럿일 수 있는 목록형 질문
//  - 주원료·주종·나라·음식·메뉴·당기는 맛·끝맛·향 계열·세부 향·마시는 방식·좋아하는 냄새·과일
const SINGLE=['sweet','abv','price','ml','sparkle','acid','bitter','body','heat','finish','mood','who','place','weather','why','brave','dessert','coffee'];
const QUESTIONS=QUESTIONS_RAW.map(q=>SINGLE.includes(q.id)?{...q,max:undefined,h:'하나만 골라 주세요'+(q.h?' · '+q.h:'')}:{...q,max:3,h:'최대 3개'+(q.h?' · '+q.h:'')});
// 향 그룹이 작아 세부 향이 5개보다 적으면 이웃 그룹 향을 더 보여 준다
const GNEAR={fruit:['flower'],flower:['fruit','green'],green:['flower','spice'],spice:['sweet','green'],sweet:['nutty','fruit'],wood:['sweet','nutty','fire'],nutty:['sweet','fire','wood'],fire:['wood','nutty','sweet'],ferment:['nutty','sweet'],aged:['wood','fire']};
function detailCodes(gs){const out=[];const add=k=>{const G=GROUPS.find(x=>x.k===k);if(G)for(const c of G.a)if(!out.includes(c))out.push(c)};gs.forEach(add);for(const g of gs)for(const k of GNEAR[g]||[]){if(out.length>=5)break;add(k)}return out}
// 코스: ids에 적힌 문항만 묻는다
const COURSES=[
 {k:'quick',t:'간단하게 찾고 싶어요',m:'1분',ids:['sweet','abv','ingr','price','ml','sparkle','food','menu','cat','acid']},
 {k:'full',t:'다양한 질문을 받아볼래요',m:'3분',ids:QUESTIONS.map(q=>q.id)}];
// 구글 시트 열 순서: 처음 20문항(먼저 만든 시트와 같은 자리) 뒤에 나중에 더한 문항을 붙인다
const COL1=['mood','who','food','menu','crave','brave','cat','price','ml','abv','group','detail','sweet','acid','bitter','umami','body','sparkle','heat','finish'];
// 시트 열 순서는 고정(질문 순서를 바꿔도 열이 밀리지 않게). 새 문항은 끝에 붙인다
const COL2=['place','weather','why','role','origin','serve','scent','fruit','dessert','coffee','ingr'];
const QT=id=>{const q=QUESTIONS.find(x=>x.id===id);return id==='detail'?'상세 향':id==='menu'?'오늘 당기는 메뉴':q?q.q:({role:'술자리에서 나는 어떤 사람인가요?(지난 문항)'}[id]||id)};
const SHEET_HEAD=['유형','걸린시간(초)',...COL1.map(QT),'1순위','2순위','3순위','구매처 클릭','코스',...COL2.map(QT)];
// 취향 유형: a=향, r=구조 목표값, c=주종 가중, bg=카드색, ink=글자색
const TYPES=[
 {id:'t01',bg:'#ead36c',t:'상큼은 못 참지, 기포 폭죽단',n:'톡 쏘는 수달',d:'첫 모금에 눈이 번쩍 떠져야 "아, 마셨다" 싶은 타입. 레몬 한 조각과 톡톡 터지는 기포면 월요일도 금요일이 됩니다.',m:['레몬 폭죽','시트러스 향이 터지면 기분이 두 배'],w:'미지근한 술',a:{citrus:1,blossom:.3},r:{acid:3.6,sparkle:2,body:.6,sweet:1.5},c:{etc:.5,fruit:.4}},
 {id:'t02',bg:'#c0d283',t:'사과밭 반장님의 아삭한 하루',n:'반장 고슴도치',d:'풋사과와 잘 익은 배 사이 어딘가에 마음의 고향이 있습니다. 튀지 않지만 아삭하고 단정한 맛, 술자리에서도 반장감이에요.',m:['아삭 한입','사과·배 향에 명중률 상승'],w:'끈적한 단맛',a:{orchard:1,blossom:.6},r:{acid:2,sweet:1,body:1.5},c:{fruit:.4,brandy:.5,cheongju:.2}},
 {id:'t03',bg:'#db7c93',t:'빨간 맛 수집가, 베리 굿!',n:'베리 망토 여우',d:'딸기, 복분자, 블랙베리. 빨간 건 일단 맛보고 봅니다. 새콤과 달콤 사이에서 줄타기를 제일 잘하는 사람이에요.',m:['베리 러시','붉은 과일 향을 연속으로 수집'],w:'무채색 술맛',a:{berry:1,redflower:.5},r:{sweet:3,acid:2.5,bitter:1},c:{fruit:.8,liqueur:.4}},
 {id:'t04',bg:'#54a09b',t:'몸은 사무실, 마음은 발리행',n:'휴가 중인 앵무새',d:'망고와 파인애플 향만 맡아도 머릿속에 파도 소리가 재생됩니다. 연차 없이 떠나는 가장 빠른 휴가가 한 잔 안에 있어요.',m:['즉시 휴가','열대과일 향으로 순간이동'],w:'야근',a:{tropical:1,vanilla:.2},r:{sweet:2.6,acid:2,body:1.8},c:{spirit:.5,liqueur:.5,takju:.2}},
 {id:'t05',bg:'#edb69b',t:'말랑말랑 복숭아 로맨티스트',n:'복숭아 햄스터 신사',d:'향은 달콤하게, 목 넘김은 비단처럼. 술잔보다 분위기에 먼저 취하는 말랑한 심장의 소유자입니다.',m:['복숭아 포옹','핵과 향으로 긴장 해제'],w:'거친 첫인상',a:{stone:1,honey:.2},r:{sweet:3.4,body:1.8,bitter:.2,heat:.6},c:{liqueur:.7,yakju:.3,fruit:.3}},
 {id:'t06',bg:'#c8b2d7',t:'향기에 먼저 취하는 꽃밭의 시인',n:'꽃관 쓴 사슴',d:'마시기 전에 향부터 오래 맡는 당신, 이미 반쯤 취했습니다. 잔 속에서 아카시아 한 송이를 찾아내는 섬세한 코를 가졌어요.',m:['꽃잎 낭독','꽃 향을 남보다 먼저 감지'],w:'원샷 문화',a:{whiteflower:1,redflower:1,blossom:.9},r:{body:1.6,finish:2,sweet:2},c:{yakju:.4,cheongju:.4}},
 {id:'t07',bg:'#7eac75',t:'초록의 흔적을 쫓는 허브 탐정',n:'청개구리 탐정',d:'민트 한 잎, 로즈마리 한 줄기도 놓치지 않는 예리한 후각. 범인은 언제나 진 토닉 안에 있다고 믿습니다.',m:['잎사귀 추리','허브·풀 향의 단서를 포착'],w:'증거 없는 단맛',a:{herb:1,grass:.9,hay:.5},r:{sweet:.8,bitter:1.8,heat:2},c:{spirit:.8}},
 {id:'t08',bg:'#de8e55',t:'지도 없이 떠나는 향신료 방랑자',n:'낙타 상인',d:'심심한 맛 앞에서는 낙타도 고개를 젓습니다. 시나몬과 생강, 후추가 줄줄이 등장해야 비로소 여행이 시작되죠.',m:['향신료 보따리','매운 향·단 향을 교대로 시전'],w:'밍밍함',a:{sweetspice:1,hotspice:1,licorice:1},r:{heat:2.5,finish:3,bitter:1.8},c:{spirit:.5,liqueur:.4,whisky:.2}},
 {id:'t09',bg:'#deb050',t:'꿀단지는 내가 지킨다',n:'꿀단지 곰',d:'달콤함에는 타협이 없는 꿀단지 수호자. 술이 쓰다는 건 인생으로 충분하니, 잔만큼은 달아야 합니다.',m:['꿀 한 숟갈','꿀 향으로 쓴 하루 회복'],w:'쓴소리와 쓴맛',a:{honey:1,caramel:.2},r:{sweet:3.8,bitter:.2,body:3},c:{etc:.4,liqueur:.4,yakju:.4}},
 {id:'t10',bg:'#bd8b5a',t:'디저트 배는 따로 있는 캐러멜 재벌',n:'실크햇 다람쥐',d:'밥은 남겨도 디저트는 남기지 않는 확고한 경제관념. 바닐라와 캐러멜이 쌓인 잔을 보면 자산이 늘어난 기분이 듭니다.',m:['토피 투자','캐러멜·바닐라 향 수익률 최상'],w:'샐러드',a:{caramel:1,vanilla:1,toastoak:.4},r:{sweet:2.8,body:3,finish:3},c:{whisky:.6,spirit:.3}},
 {id:'t11',bg:'#664732',ink:'#fff',t:'오크통에 세 들어 사는 신사',n:'외알안경 올빼미',d:'급할 것 없습니다, 나무가 일하게 두세요. 오크와 견과 향을 천천히 세는 밤이 하루 중 가장 호화로운 시간입니다.',m:['느린 시계','오크·견과 향이 시간을 늦춤'],w:'원샷 건배사',a:{toastoak:1,rawwood:1,nut:.6},r:{finish:3.6,heat:2,body:3.2,sparkle:0},c:{whisky:.7,brandy:.7,soju:.3}},
 {id:'t12',bg:'#494d50',ink:'#fff',t:'모닥불 앞의 고독한 미식가',n:'불멍 늑대',d:'남들이 "소독약 냄새"라고 할 때 조용히 미소 짓는 사람. 연기 속에서만 보이는 맛이 있다는 걸 알고 있습니다.',m:['불멍','스모키 향에 집중력 최대'],w:'과일 맛 전부',a:{smoke:1},r:{heat:3.4,finish:3.6,sweet:.3,body:3},c:{whisky:.6,soju:.3}},
 {id:'t13',bg:'#572e23',ink:'#fff',t:'자정에 문 여는 쇼콜라티에',n:'앞치마 검은 고양이',d:'커피와 초콜릿, 갓 구운 빵의 향이 나는 쪽으로 걷다 보면 늘 잔 앞입니다. 어른의 쌉쌀한 달콤함을 이해하는 야행성 미식가예요.',m:['심야 로스팅','카카오·커피 향으로 야근 종료'],w:'아침 회의',a:{cocoa:1,roast:1,nut:.7},r:{sweet:2.4,bitter:2.2,body:3},c:{liqueur:.4,whisky:.3,soju:.2}},
 {id:'t14',bg:'#7f2c38',ink:'#fff',t:'곶감 깊은 맛을 아는 백 년 서재',n:'책 읽는 거북',d:'젊을 때부터 "입맛이 어르신 같다"는 말을 칭찬으로 들었습니다. 말린 대추, 무화과, 오래 묵은 술처럼 시간이 만든 맛 앞에서만 빨라져요.',m:['묵은 이야기','건과일·숙성 향을 정독'],w:'신상 유행',a:{dried:1,oxidized:1,animal:.5,forest:.5},r:{finish:3.6,body:3.2,sweet:2.2},c:{brandy:.7,whisky:.3,yakju:.2,fruit:.2}},
 {id:'t15',bg:'#364f79',ink:'#fff',t:'밥심으로 마시는 누룩 도령',n:'갓 쓴 호랑이',d:'쌀로 밥도 짓고 술도 빚은 조상님께 매번 감사 인사를 올립니다. 구수한 감칠맛 앞에서는 호랑이도 무릎을 꿇어요.',m:['누룩 호령','쌀·누룩 향에 감칠맛 추가'],w:'수입 안주',a:{grain:1,yeast:.4},r:{umami:3.5,body:2.2,sweet:1.5,sparkle:0},c:{yakju:.9,pyakju:.9,cheongju:.5,soju:.3}},
 {id:'t16',bg:'#87c0d9',t:'구름 위의 막걸리 낮잠꾼',n:'사발 안은 양',d:'부드러움이 곧 실력이라고 믿는 평화주의자. 뽀얗고 크리미한 한 사발이면 어디든 구름 위 낮잠 자리가 됩니다.',m:['뽀얀 구름','크리미한 질감으로 전원 무장 해제'],w:'알람 소리',a:{dairy:1,yeast:.8,grain:.4},r:{body:3,sweet:2.5,acid:2,heat:.6,sparkle:1},c:{takju:1}},
 {id:'t17',bg:'#d3e4ec',t:'이슬만 먹고 사는 얼음 선비',n:'얼음 부채 두루미',d:'군더더기는 글에서도 술에서도 질색. 맑고 차갑고 단정하게, 딱 떨어지는 한 잔을 최고의 교양으로 여깁니다.',m:['일필휘지','깔끔한 끝맛으로 단칼 정리'],w:'잔향과 잔소리',a:{earth:1,grass:.2},r:{sweet:0,body:.6,finish:.7,umami:.3,sparkle:0},c:{cheongju:.8,soju:.6,yakju:.2}},
 {id:'t18',bg:'#e1402f',ink:'#fff',t:'도수는 숫자일 뿐, 불꽃 용가리',n:'불 뿜는 용',d:'40도는 돼야 "이제 시작이군" 하고 자세를 고쳐 앉습니다. 화끈하게 들어와 길게 남는 한 잔, 다만 물도 한 잔 꼭 챙기세요.',m:['화끈한 한 모금','높은 도수에서 침착함 유지'],w:'무알코올',a:{hotspice:.3,grain:.2},r:{heat:3.8,abv:4,finish:2.5,sweet:.5},c:{soju:.8,spirit:.6,whisky:.3}},
 {id:'t19',bg:'#7d8555',t:'쌉쌀함을 아는 진짜 어른이',n:'정장 너구리',d:'떫은 감을 보고도 피하지 않는 대범함. 쓴맛 뒤에 오는 단맛을 기다릴 줄 아는, 식전주 같은 사람입니다.',m:['어른의 미간','쓴맛·떫은맛을 매력으로 전환'],w:'솜사탕',a:{hay:.4,cocoa:.2,earth:.2,licorice:.3},r:{bitter:3.4,sweet:.3,acid:2.2,body:2.8},c:{fruit:.5,liqueur:.3,spirit:.2}},
 {id:'t20',bg:'#3a60a7',ink:'#fff',t:'세상 모든 술이 궁금한 탐험대장',n:'배낭 멘 펭귄',d:'취향이 없는 게 아니라 아직 다 안 마셔봤을 뿐. 어느 문을 열어도 "오, 이것도 괜찮은데?" 하는 열린 혀의 탐험가입니다.',m:['일단 한 입','처음 보는 술에 가산점'],w:'늘 먹던 걸로',a:{},r:{},c:{}}];
// HORITOWN 주민(HORI TOWNERS): 번호(01~20)는 오프라인 가챠 번호와 같다. en=영문 이름, shop=마을에서 운영하는 가게, c=카드 그림 바탕색(빈티지 톤)
const RESIDENTS={
 t01:{en:'The Fizzing Otter',shop:'기포가 끓는 탄산수 가게',sd:'레몬 띄운 탄산수가 쉼 없이 보글대는 가게',c:'#D9C27A'},
 t02:{en:'The Prefect Hedgehog',shop:'사과주 펍',sd:'갓 딴 사과로 빚은 사과주를 내주는 동네 펍',c:'#B5BF8A'},
 t03:{en:'The Berry-Cloaked Fox',shop:'붉은 베리 잼 가게',sd:'딸기·라즈베리 잼이 줄지어 선 빨간 가게',c:'#C08A8E'},
 t04:{en:'The Parrot on Holiday',shop:'열대과일 여행사',sd:'망고·파인애플 향으로 휴가를 파는 여행사',c:'#6F9690'},
 t05:{en:'The Peach Hamster, Esq.',shop:'복숭아 제과점',sd:'말랑한 복숭아 디저트를 굽는 제과점',c:'#D9AE97'},
 t06:{en:'The Flower-Crowned Deer',shop:'꽃향 향수 가게',sd:'꽃잎 향을 병에 담아 파는 향수 가게',c:'#B4A6BC'},
 t07:{en:'The Tree Frog Detective',shop:'허브 리큐르 바',sd:'숲속 허브로 쌉싸름한 한 잔을 만드는 바',c:'#82987A'},
 t08:{en:'The Camel Merchant',shop:'떠돌이 향신료 상회',sd:'먼 길에서 모은 향신료를 파는 상회',c:'#C98F62'},
 t09:{en:'The Honey-Pot Bear',shop:'꿀단지 양봉 가게',sd:'벌통에서 갓 뜬 꿀을 파는 가게',c:'#CFA65A'},
 t10:{en:'The Top-Hat Squirrel',shop:'캐러멜 과자점',sd:'캐러멜과 토피가 가득한 과자점',c:'#AE8A66'},
 t11:{en:'The Monocled Owl',shop:'숙성주 라운지',sd:'오래 묵은 술을 천천히 음미하는 라운지',c:'#8A6A52'},
 t12:{en:'The Fireside Wolf',shop:'모닥불 훈연실',sd:'장작 연기로 향을 입히는 훈연실',c:'#6E7472'},
 t13:{en:'The Black Cat in an Apron',shop:'자정의 초콜릿 가게',sd:'한밤에 문을 여는 진한 초콜릿 가게',c:'#7E5A48'},
 t14:{en:'The Reading Tortoise',shop:'백 년 된 북카페',sd:'묵은 책 냄새와 오래된 술이 있는 북카페',c:'#94545A'},
 t15:{en:'The Tiger in a Gat',shop:'누룩 주막',sd:'누룩으로 빚은 우리 술을 내는 주막',c:'#5E7090'},
 t16:{en:'The Sheep with a Bowl',shop:'구름 우유 가게',sd:'구름처럼 뽀얀 막걸리를 사발에 담아 주는 가게',c:'#9DB8C2'},
 t17:{en:'The Crane with an Ice Fan',shop:'얼음 창고',sd:'맑고 차가운 술을 보관하는 얼음 창고',c:'#D0DCDD'},
 t18:{en:'The Fire-Breathing Dragon',shop:'불꽃 바',sd:'독하고 뜨거운 술이 불처럼 타오르는 바',c:'#B85A48'},
 t19:{en:'The Raccoon in a Suit',shop:'식전주 바',sd:'쌉쌀한 식전주로 저녁을 여는 바',c:'#7C7F5A'},
 t20:{en:'The Penguin with a Rucksack',shop:'여행용품점',sd:'세계의 술을 맛보러 떠날 채비를 하는 가게',c:'#5E7AA0'}};
// HORI MASTERS: 술을 만드는 장인·농부·상인 10인(설정 MASTERS.md). 번호는 마스터 번호(2026-12-19 재지정: 01 술병·02 큐레이터·03 블렌딩·04~10 퀘스트 순), q=퀘스트 순서(QUEST 01~10, 2026-12-19 순서 9→6→2→7→8→4→3→10→5→1)
const MASTERS=[
 {no:'01',en:'The Bottle Maker',ko:'술병 장인',nm:'피카',ne:'Pica',an:'까치',sp:'술병 공방',role:'주류 용기 및 패키지 개발',val:'술의 외형을 만들다',c:'#4F6B73',q:10,core:'병, 라벨 및 패키지 디자인',cv:'완성',
  qd:'나만의 술을 담을 병과 패키지를 설계하고, 술을 병에 담아 완성해요. 정말 매력적이고 가치 있는 술은 피카가 빚은 호리병에 담을 수 있어요.',
  why:'반짝이는 것을 모으는 새, 기쁜 소식을 전하는 새. 완성된 술을 세상에 내보내는 마지막 공방의 주인이에요.',
  per:'꼼꼼하고 자부심이 강해요. 겉은 까다롭지만, 정말 좋은 술을 만나면 먼저 "이건 호리병이어야 해"라고 말해요.',
  tool:'유리 부는 대롱, 막 빚은 호리병, 코르크 마개 상자',bd:{k:'arch',t:'호리타운의 설계자',en:'Architect of HORITOWN',d:'이 마을 호리타운을 처음 설계한 마스터예요. 마을 이름도 피카가 빚은 호리병에서 왔다고 전해져요.'},line:'술이 완성됐다고요? 그럼 이제 옷을 입혀 줄 차례예요.'},
 {no:'02',en:'The Curator',ko:'주류 큐레이터',nm:'아틀라스',ne:'Atlas',an:'코끼리',sp:'주류 도서관 및 취향 안내소',role:'주류 취향 진단, 큐레이션 및 마을 탐험 안내',val:'나만의 술을 발견하는 길을 열어주다',c:'#5F7A8C',q:1,core:'취향 진단 및 발견',cv:'발견',guide:'FIND YOUR SOOL',
  qd:'주민에게 받은 취향 카드를 들고 찾아와, 아틀라스와 함께 내 술 취향을 더 깊이 찾고 나에게 맞는 술을 추천받아요. 아틀라스와 이야기를 마치면 블렌딩 장인 파보가 찾아와, 그때부터 나만의 술을 만드는 여정을 함께해요.',
  why:'한 번 본 것을 잊지 않는 동물. 세상의 모든 술과 풍미를 기억해요. 이름 아틀라스는 지도책, 당신의 취향 지도를 함께 그려요.',
  per:'다정하고 박식해요. 취향 카드를 들고 온 손님을 반갑게 맞아 마을과 마스터들을 소개해요.',
  tool:'펼친 취향 지도책, 손님의 취향 카드를 읽는 돋보기',bd:{k:'guide',t:'FIND YOUR SOOL 가이드',en:'HORITOWN Guide · Find Your Sool',d:'나만의 술을 찾는 여정을 안내하는 가이드예요. 주민에게 받은 취향 카드를 들고 온 손님은 모두 아틀라스를 만나요.'},line:'카드를 잘 받아 왔군요. 이제 당신의 취향을 함께 더 깊이 읽어 볼까요?'},
 {no:'03',en:'The Master Blender',ko:'블렌딩 장인',nm:'파보',ne:'Pavo',an:'공작',sp:'블렌딩 공방',role:'주류 블렌딩 및 개인 맞춤형 주류 개발',val:'서로 다른 풍미를 하나의 세계로 완성하다',c:'#2F5D62',q:9,core:'향미 조합 및 블렌딩 설계',cv:'설계',guide:'MAKE YOUR SOOL',
  qd:'여정에서 모은 원재료와 풍미, 칵테일 재료를 파보와 함께 조합해, 세상에 하나뿐인 나만의 술을 설계해요.',
  why:'수많은 빛깔이 하나의 꼬리로 펼쳐져요. 서로 다른 풍미를 하나의 세계로 완성하는 블렌딩을 몸으로 보여 줘요. 이름 파보는 공작의 학명이에요.',
  per:'우아하고 감각이 날카로워요. 취향 안내소에서 이야기를 마친 여행자를 직접 찾아와, 머릿속에 그린 술을 먼저 들어 주는 예술가예요.',
  tool:'블렌딩 피펫, 색이 다른 원액 병',bd:{k:'guide',t:'MAKE YOUR SOOL 가이드',en:'HORITOWN Guide · Make Your Sool',d:'나만의 술을 만드는 여정을 안내하는 가이드예요. 취향 안내소에서 아틀라스와 이야기를 마친 여행자를 찾아와, 두 번째 퀘스트부터 마지막까지 곁에서 함께해요.'},line:'어떤 술을 꿈꾸세요? 함께 설계해 봐요. 한 병 안에 당신의 세계를.'},
 {no:'04',en:'The Grower',ko:'곡물·과수 농부',nm:'보리',ne:'Bori',an:'황소',sp:'곡물 농장 및 과수원',role:'주류의 핵심 원재료 재배 및 선별',val:'술의 시작을 만들다',c:'#C9A54E',q:2,core:'주재료 탐색 및 선택',cv:'원재료',
  qd:'쌀, 보리, 밀, 포도, 사과처럼 술의 바탕이 되는 원재료를 둘러보고 골라요.',
  why:'오랜 세월 밭을 갈아 온 농사의 동물. 술의 시작인 원재료를 상징해요.',
  per:'말보다 손이 먼저 움직여요. 하늘만 보고도 올해 수확을 알아요.',
  tool:'보리 이삭 한 단, 사과 한 알',line:'좋은 술은 좋은 흙에서 시작해요. 그건 제가 장담하죠.'},
 {no:'05',en:'The Fermentation Merchant',ko:'발효 원료 상인',nm:'탈파',ne:'Talpa',an:'두더지',sp:'발효 원료 전문점',role:'발효 원료 큐레이션',val:'술에 생명을 불어넣다',c:'#A3906F',q:3,core:'발효 원료 탐색',cv:'생명',
  qd:'누룩, 입국, 효모처럼 발효에 필요한 원료와 저마다의 특성을 알아봐요.',
  why:'어둡고 따뜻한 땅속을 아는 동물. 눈 대신 코로 세상을 읽으며 보이지 않는 미생물의 세계를 다뤄요.',
  per:'말수가 적고 차분해요. 손님의 이야기를 끝까지 듣고 꼭 맞는 누룩 한 덩이를 꺼내 줘요.',
  tool:'누룩 덩이, 효모 유리병, 저울',line:'향은 여기서 시작돼요. 아직 눈에 보이지 않을 뿐이죠.'},
 {no:'06',en:'The Brewer',ko:'양조 장인',nm:'멜로',ne:'Mellow',an:'카피바라',sp:'양조장',role:'발효주 개발 및 생산',val:'좋은 재료를 좋은 술로 바꾸다',c:'#B07A5A',q:4,core:'양조 및 발효',cv:'탄생',
  qd:'원재료가 발효를 거쳐 술이 되는 과정과 맛이 생기는 원리를 알아봐요.',
  why:'서두르지 않고 따뜻한 물을 좋아하는 동물. 온도와 시간을 지키는 발효와 닮았어요.',
  per:'느긋하지만 발효 온도만은 절대 놓치지 않아요. 기다릴 줄 아는 장인이에요.',
  tool:'긴 나무 젓개, 발효 항아리',line:'괜찮아요, 술은 기다려 주는 만큼 맛있어지니까요.'},
 {no:'07',en:'The Distiller',ko:'증류 장인',nm:'알렘',ne:'Alem',an:'미어캣',sp:'증류소',role:'증류주 개발 및 생산',val:'술의 본질을 이끌어내다',c:'#B26A45',q:5,core:'증류 및 풍미의 응축',cv:'본질',
  qd:'증류로 술의 향과 맛을 맑게 걸러 진하게 모으는 과정을 알아봐요.',
  why:'늘 곧게 서서 지켜보는 파수꾼. 증류에서 가장 좋은 부분을 가르는 순간을 놓치지 않아요. 이름은 증류기 알렘빅에서 왔어요.',
  per:'예민하고 집중력이 강해요. 증류기 앞에서는 말을 걸어도 대답하지 않아요.',
  tool:'작은 구리 증류기, 맑은 술이 떨어지는 유리잔',line:'쉿. 지금이 술의 심장이 흐르는 순간이에요.'},
 {no:'08',en:'The Botanical Farmer',ko:'보태니컬 농부',nm:'주니',ne:'Juni',an:'토끼',sp:'보태니컬 농장',role:'향미 원료 재배 및 큐레이션',val:'술에 새로운 향을 더하다',c:'#7E9A6B',q:6,core:'보태니컬 탐색 및 향미 구성',cv:'향',
  qd:'허브, 꽃, 과일, 향신료 같은 보태니컬을 둘러보며 새로운 향을 짜 봐요.',
  why:'풀과 꽃 사이를 누비는 예민한 코. 이름 주니는 진의 핵심 재료 주니퍼에서 왔어요.',
  per:'부지런하고 호기심이 많아요. 새로운 향을 찾으면 귀가 쫑긋 서요.',
  tool:'허브 바구니, 주니퍼베리 가지',line:'향 하나만 더해도 술은 전혀 다른 이야기를 해요.'},
 {no:'09',en:'The Cooper',ko:'오크통 장인',nm:'캐스터',ne:'Castor',an:'비버',sp:'오크통 공방',role:'숙성용 오크통 제작 및 숙성 방식 제안',val:'술에 시간과 깊이를 더하다',c:'#8C5A3C',q:7,core:'숙성 방식 탐색',cv:'시간과 깊이',
  qd:'나무와 숙성에 관한 지식으로 술에 시간과 깊이를 더하는 방법을 알아봐요.',
  why:'나무를 다루는 데 타고난 건축가. 이름 캐스터는 비버의 학명이자 술통(cask)을 떠올리게 해요.',
  per:'고집 있고 성실해요. 나무 향만 맡아 봐도 그 통에서 술이 몇 해를 보낼지 알아요.',
  tool:'나무망치, 오크통, 대패',line:'시간은 제가 넣어 드릴 수 없어요. 대신 시간이 머물 집은 지어 드리죠.'},
 {no:'10',en:'The Cocktail Merchant',ko:'칵테일 재료 상인',nm:'트위스트',ne:'Twist',an:'카멜레온',sp:'칵테일 재료 전문점',role:'칵테일 재료 큐레이션 및 풍미 조합 제안',val:'술에 새로운 가능성을 더하다',c:'#C98A4B',q:8,core:'풍미 조합 및 확장',cv:'새로운 가능성',
  qd:'리큐르, 비터스, 시럽, 토닉워터, 탄산수, 가니시를 둘러보며 새로운 풍미 조합과 즐기는 방법을 찾아봐요.',
  why:'무엇과 만나느냐에 따라 빛깔이 바뀌어요. 섞을수록 새로운 가능성이 생기는 칵테일 재료와 닮았어요.',
  per:'말이 많고 장난기가 있어요. 손님이 고른 재료의 색으로 몸빛이 바뀌어요.',
  tool:'셰이커, 비터스 병, 꼬리에 감은 레몬 껍질',line:'그 술에 이걸 한 방울? 좋아요, 제 색이 벌써 바뀌는걸요.'}];
// 위 지도(마스터 구역) 위 장소 위치: 마스터 번호 → [가로 %, 세로 %, 짧은 이름]
const MAPPOS={'02':[55,74,'취향 안내소'],'04':[19,70,'농장·과수원'],'05':[21,54,'발효 원료점'],'06':[17,30,'양조장'],'07':[36,19,'증류소'],'08':[72,19,'보태니컬 농장'],'09':[84,31,'오크통 공방'],'03':[83,52,'블렌딩 공방'],'10':[83,71,'칵테일 재료점'],'01':[52,36,'술병 공방']};
// 아래 지도(주민 거리) 위 가게 위치: [가로 %, 세로 %, 골목이 큰길과 만나는 세로 %] (아래 지도 기준)
const RPOS={t01:[17,22,28],t02:[63,21,28],t03:[37,21,28],t04:[85,23,28],t05:[16,38,45],t06:[63,36,45],t07:[37,37,45],t08:[84,38,45],t09:[16,53,60],t10:[63,53,60],t11:[37,52,60],t12:[84,53,60],t13:[16,69,76],t14:[64,68,76],t15:[36,67,76],t16:[84,69,76],t17:[17,85,92],t18:[63,83,92],t19:[37,83,92],t20:[83,85,92]};
// 퀘스트 단계 묶음(공식 정의 5장)
const QSTAGE=[{k:'발견',q:[1],j:'find'},{k:'탄생',q:[2,3,4],j:'make'},{k:'발전',q:[5,6,7],j:'make'},{k:'확장',q:[8],j:'make'},{k:'설계',q:[9],j:'make'},{k:'완성',q:[10],j:'make'}];
if(typeof module!=='undefined')module.exports={AROMA,GROUPS,DETAIL,CATS,QUESTIONS,TYPES,RESIDENTS,MASTERS,QSTAGE};

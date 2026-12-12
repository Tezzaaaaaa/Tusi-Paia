(() => {
  // A small rotation from the bundled editions, so showing today's verse
  // doesn't require downloading and parsing two full Bibles on the home page.
  const daily = [
    ["PSA/119/105", "Salamo 119:105 · Psalm 119:105", "O lau afioga o le sulu lea i o‘u vae, ma le malamalama i lo‘u ala.", "Thy word [is] a lamp unto my feet, and a light unto my path."],
    ["PSA/23/1", "Salamo 23:1 · Psalm 23:1", "O Ieova, o lo‘u leoleo mamoe o ia; e leai se mea ou te mativa ai.", "The LORD [is] my shepherd; I shall not want."],
    ["1JN/4/19", "1 Ioane 4:19 · 1 John 4:19", "O i tatou, ua tatou alolofa ia te ia, auā na ia muai alofa mai ia te i tatou.", "We love him, because he first loved us."],
    ["PRO/3/5", "Faataoto 3:5 · Proverbs 3:5", "Ia e faatuatua ia Ieova ma lou loto atoa; a e aua le faalagolago i lou lava atamai.", "Trust in the LORD with all thine heart; and lean not unto thine own understanding."],
    ["PSA/118/24", "Salamo 118:24 · Psalm 118:24", "O le aso lenei ua faia e Ieova; ia tatou olioli ma fiafia i ai.", "This [is] the day [which] the LORD hath made; we will rejoice and be glad in it."],
    ["JHN/10/11", "Ioane 10:11 · John 10:11", "O a‘u le leoleo mamoe lelei; e tuu atu e le leoleo mamoe lelei o lona ola e sui a‘i mamoe.", "I am the good shepherd: the good shepherd giveth his life for the sheep."],
    ["HEB/13/8", "Eperu 13:8 · Hebrews 13:8", "O Iesu Keriso e le liu lava ia o ananafi, ma le asō, e oo foi i le faavavau.", "Jesus Christ the same yesterday, and to day, and for ever."],
    ["PSA/46/1", "Salamo 46:1 · Psalm 46:1", "O le Atua, o lo tatou malu ia ma lo tatou malosi; e fai o ia ma fesoasoani silisili i puapuaga.", "God [is] our refuge and strength, a very present help in trouble."],
    ["PSA/56/3", "Salamo 56:3 · Psalm 56:3", "O le aso ou te mata‘u ai, ou te faatuatua ai ia te oe.", "What time I am afraid, I will trust in thee."],
    ["1TH/5/17", "1 Tesalonia 5:17 · 1 Thessalonians 5:17", "Ia tatalo e le aunoa.", "Pray without ceasing."],
    ["PSA/121/2", "Salamo 121:2 · Psalm 121:2", "O lo‘u fesoasoani mai ia Ieova lea, o le na faia le lagi atoa ma le lalolagi.", "My help [cometh] from the LORD, which made heaven and earth."],
    ["PHP/4/13", "Filipi 4:13 · Philippians 4:13", "Ou te mafaia mea uma lava i le faamalosi mai o Keriso ia te au.", "I can do all things through Christ which strengtheneth me."],
    ["MAT/5/9", "Mataio 5:9 · Matthew 5:9", "Amuia ē faatupuina le filemu; auā e ta‘ua i latou o atalii o le Atua.", "Blessed [are] the peacemakers: for they shall be called the children of God."],
    ["1CO/16/14", "1 Korinito 16:14 · 1 Corinthians 16:14", "Ia faia uma a outou mea i le alofa.", "Let all your things be done with charity."]
  ];

  function refreshHome() {
    const now = new Date();
    const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
    const [path, reference, sm, en] = daily[day % daily.length];
    document.getElementById('dailySm').textContent = `“${sm}”`;
    document.getElementById('dailyEn').textContent = `“${en}”`;
    document.getElementById('dailyRef').textContent = reference;
    document.getElementById('dailyLink').href = 'bible.html#/' + path;
    if (Tusi.store.get('last', null)?.book) {
      document.getElementById('startReading').textContent = Tusi.t('Continue reading', 'Faaauau le faitauga');
    }
  }
  refreshHome();
  window.addEventListener('pageshow', refreshHome);
  document.addEventListener('tp:language', refreshHome);
})();

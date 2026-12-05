
/* ── SOURCE SCRIPT: inline-script-02 ── */
/* ══════════════════════════════════════════════
   LISTEN & REFLECT — Audio Player
   Primary CDN : download.quranicaudio.com  (Quran.com / Quran Foundation)
                 — the most globally trusted source for Quranic audio.
   Single-ayah : everyayah.com
                 — used where a full surah CDN is not applicable (Āyat al-Kursī).
══════════════════════════════════════════════ */

const LR_TRACKS = [
  /* ── All 114 Suras × 3 Reciters (CDN: Quran Foundation / EveryAyah network) ── */

  /* Mishary Rashid Alafasy */
  {id:'surah-1-alafasy',surahNum:1,reciterKey:'alafasy',title:'Al-Fātiḥah — The Opening',arabic:'سُورَةُ الْفَاتِحَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/1.mp3'},
  {id:'surah-2-alafasy',surahNum:2,reciterKey:'alafasy',title:'Al-Baqarah — The Cow',arabic:'سُورَةُ الْبَقَرَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/2.mp3'},
  {id:'surah-3-alafasy',surahNum:3,reciterKey:'alafasy',title:'Āl ʿImrān — Family of Imran',arabic:'سُورَةُ آلِ عِمْرَان',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/3.mp3'},
  {id:'surah-4-alafasy',surahNum:4,reciterKey:'alafasy',title:'An-Nisāʾ — The Women',arabic:'سُورَةُ النِّسَاء',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/4.mp3'},
  {id:'surah-5-alafasy',surahNum:5,reciterKey:'alafasy',title:'Al-Māʾidah — The Table',arabic:'سُورَةُ الْمَائِدَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/5.mp3'},
  {id:'surah-6-alafasy',surahNum:6,reciterKey:'alafasy',title:'Al-Anʿām — The Cattle',arabic:'سُورَةُ الْأَنْعَام',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/6.mp3'},
  {id:'surah-7-alafasy',surahNum:7,reciterKey:'alafasy',title:'Al-Aʿrāf — The Heights',arabic:'سُورَةُ الْأَعْرَاف',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/7.mp3'},
  {id:'surah-8-alafasy',surahNum:8,reciterKey:'alafasy',title:'Al-Anfāl — The Spoils',arabic:'سُورَةُ الْأَنْفَال',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/8.mp3'},
  {id:'surah-9-alafasy',surahNum:9,reciterKey:'alafasy',title:'At-Tawbah — The Repentance',arabic:'سُورَةُ التَّوْبَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/9.mp3'},
  {id:'surah-10-alafasy',surahNum:10,reciterKey:'alafasy',title:'Yūnus — Jonah',arabic:'سُورَةُ يُونُس',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/10.mp3'},
  {id:'surah-11-alafasy',surahNum:11,reciterKey:'alafasy',title:'Hūd — Hud',arabic:'سُورَةُ هُود',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/11.mp3'},
  {id:'surah-12-alafasy',surahNum:12,reciterKey:'alafasy',title:'Yūsuf — Joseph',arabic:'سُورَةُ يُوسُف',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/12.mp3'},
  {id:'surah-13-alafasy',surahNum:13,reciterKey:'alafasy',title:'Ar-Raʿd — The Thunder',arabic:'سُورَةُ الرَّعْد',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/13.mp3'},
  {id:'surah-14-alafasy',surahNum:14,reciterKey:'alafasy',title:'Ibrāhīm — Abraham',arabic:'سُورَةُ إِبْرَاهِيم',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/14.mp3'},
  {id:'surah-15-alafasy',surahNum:15,reciterKey:'alafasy',title:'Al-Ḥijr — The Rock',arabic:'سُورَةُ الْحِجْر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/15.mp3'},
  {id:'surah-16-alafasy',surahNum:16,reciterKey:'alafasy',title:'An-Naḥl — The Bee',arabic:'سُورَةُ النَّحْل',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/16.mp3'},
  {id:'surah-17-alafasy',surahNum:17,reciterKey:'alafasy',title:'Al-Isrāʾ — The Night Journey',arabic:'سُورَةُ الْإِسْرَاء',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/17.mp3'},
  {id:'surah-18-alafasy',surahNum:18,reciterKey:'alafasy',title:'Al-Kahf — The Cave',arabic:'سُورَةُ الْكَهْف',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/18.mp3'},
  {id:'surah-19-alafasy',surahNum:19,reciterKey:'alafasy',title:'Maryam — Mary',arabic:'سُورَةُ مَرْيَم',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/19.mp3'},
  {id:'surah-20-alafasy',surahNum:20,reciterKey:'alafasy',title:'Ṭāhā — Ta-Ha',arabic:'سُورَةُ طه',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/20.mp3'},
  {id:'surah-21-alafasy',surahNum:21,reciterKey:'alafasy',title:'Al-Anbiyāʾ — The Prophets',arabic:'سُورَةُ الْأَنْبِيَاء',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/21.mp3'},
  {id:'surah-22-alafasy',surahNum:22,reciterKey:'alafasy',title:'Al-Ḥajj — The Pilgrimage',arabic:'سُورَةُ الْحَج',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/22.mp3'},
  {id:'surah-23-alafasy',surahNum:23,reciterKey:'alafasy',title:'Al-Muʾminūn — The Believers',arabic:'سُورَةُ الْمُؤْمِنُون',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/23.mp3'},
  {id:'surah-24-alafasy',surahNum:24,reciterKey:'alafasy',title:'An-Nūr — The Light',arabic:'سُورَةُ النُّور',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/24.mp3'},
  {id:'surah-25-alafasy',surahNum:25,reciterKey:'alafasy',title:'Al-Furqān — The Criterion',arabic:'سُورَةُ الْفُرْقَان',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/25.mp3'},
  {id:'surah-26-alafasy',surahNum:26,reciterKey:'alafasy',title:'Ash-Shuʿarāʾ — The Poets',arabic:'سُورَةُ الشُّعَرَاء',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/26.mp3'},
  {id:'surah-27-alafasy',surahNum:27,reciterKey:'alafasy',title:'An-Naml — The Ant',arabic:'سُورَةُ النَّمْل',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/27.mp3'},
  {id:'surah-28-alafasy',surahNum:28,reciterKey:'alafasy',title:'Al-Qaṣaṣ — The Stories',arabic:'سُورَةُ الْقَصَص',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/28.mp3'},
  {id:'surah-29-alafasy',surahNum:29,reciterKey:'alafasy',title:'Al-ʿAnkabūt — The Spider',arabic:'سُورَةُ الْعَنْكَبُوت',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/29.mp3'},
  {id:'surah-30-alafasy',surahNum:30,reciterKey:'alafasy',title:'Ar-Rūm — The Romans',arabic:'سُورَةُ الرُّوم',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/30.mp3'},
  {id:'surah-31-alafasy',surahNum:31,reciterKey:'alafasy',title:'Luqmān — Luqman',arabic:'سُورَةُ لُقْمَان',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/31.mp3'},
  {id:'surah-32-alafasy',surahNum:32,reciterKey:'alafasy',title:'As-Sajdah — The Prostration',arabic:'سُورَةُ السَّجْدَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/32.mp3'},
  {id:'surah-33-alafasy',surahNum:33,reciterKey:'alafasy',title:'Al-Aḥzāb — The Confederates',arabic:'سُورَةُ الْأَحْزَاب',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/33.mp3'},
  {id:'surah-34-alafasy',surahNum:34,reciterKey:'alafasy',title:'Sabaʾ — Sheba',arabic:'سُورَةُ سَبَأ',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/34.mp3'},
  {id:'surah-35-alafasy',surahNum:35,reciterKey:'alafasy',title:'Fāṭir — The Originator',arabic:'سُورَةُ فَاطِر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/35.mp3'},
  {id:'surah-36-alafasy',surahNum:36,reciterKey:'alafasy',title:'Yāsīn — Ya-Sin',arabic:'سُورَةُ يس',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/36.mp3'},
  {id:'surah-37-alafasy',surahNum:37,reciterKey:'alafasy',title:'Aṣ-Ṣāffāt — Those Ranged in Rows',arabic:'سُورَةُ الصَّافَّات',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/37.mp3'},
  {id:'surah-38-alafasy',surahNum:38,reciterKey:'alafasy',title:'Ṣād — Sad',arabic:'سُورَةُ ص',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/38.mp3'},
  {id:'surah-39-alafasy',surahNum:39,reciterKey:'alafasy',title:'Az-Zumar — The Groups',arabic:'سُورَةُ الزُّمَر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/39.mp3'},
  {id:'surah-40-alafasy',surahNum:40,reciterKey:'alafasy',title:'Ghāfir — The Forgiver',arabic:'سُورَةُ غَافِر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/40.mp3'},
  {id:'surah-41-alafasy',surahNum:41,reciterKey:'alafasy',title:'Fuṣṣilat — Explained in Detail',arabic:'سُورَةُ فُصِّلَت',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/41.mp3'},
  {id:'surah-42-alafasy',surahNum:42,reciterKey:'alafasy',title:'Ash-Shūrā — The Consultation',arabic:'سُورَةُ الشُّورَى',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/42.mp3'},
  {id:'surah-43-alafasy',surahNum:43,reciterKey:'alafasy',title:'Az-Zukhruf — The Ornaments',arabic:'سُورَةُ الزُّخْرُف',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/43.mp3'},
  {id:'surah-44-alafasy',surahNum:44,reciterKey:'alafasy',title:'Ad-Dukhān — The Smoke',arabic:'سُورَةُ الدُّخَان',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/44.mp3'},
  {id:'surah-45-alafasy',surahNum:45,reciterKey:'alafasy',title:'Al-Jāthiyah — The Crouching',arabic:'سُورَةُ الْجَاثِيَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/45.mp3'},
  {id:'surah-46-alafasy',surahNum:46,reciterKey:'alafasy',title:'Al-Aḥqāf — The Wind-Curved Sandhills',arabic:'سُورَةُ الْأَحْقَاف',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/46.mp3'},
  {id:'surah-47-alafasy',surahNum:47,reciterKey:'alafasy',title:'Muḥammad — Muhammad',arabic:'سُورَةُ مُحَمَّد',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/47.mp3'},
  {id:'surah-48-alafasy',surahNum:48,reciterKey:'alafasy',title:'Al-Fatḥ — The Victory',arabic:'سُورَةُ الْفَتْح',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/48.mp3'},
  {id:'surah-49-alafasy',surahNum:49,reciterKey:'alafasy',title:'Al-Ḥujurāt — The Rooms',arabic:'سُورَةُ الْحُجُرَات',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/49.mp3'},
  {id:'surah-50-alafasy',surahNum:50,reciterKey:'alafasy',title:'Qāf — Qaf',arabic:'سُورَةُ ق',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/50.mp3'},
  {id:'surah-51-alafasy',surahNum:51,reciterKey:'alafasy',title:'Adh-Dhāriyāt — The Winds',arabic:'سُورَةُ الذَّارِيَات',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/51.mp3'},
  {id:'surah-52-alafasy',surahNum:52,reciterKey:'alafasy',title:'Aṭ-Ṭūr — The Mount',arabic:'سُورَةُ الطُّور',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/52.mp3'},
  {id:'surah-53-alafasy',surahNum:53,reciterKey:'alafasy',title:'An-Najm — The Star',arabic:'سُورَةُ النَّجْم',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/53.mp3'},
  {id:'surah-54-alafasy',surahNum:54,reciterKey:'alafasy',title:'Al-Qamar — The Moon',arabic:'سُورَةُ الْقَمَر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/54.mp3'},
  {id:'surah-55-alafasy',surahNum:55,reciterKey:'alafasy',title:'Ar-Raḥmān — The Most Merciful',arabic:'سُورَةُ الرَّحْمَن',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/55.mp3'},
  {id:'surah-56-alafasy',surahNum:56,reciterKey:'alafasy',title:'Al-Wāqiʿah — The Inevitable',arabic:'سُورَةُ الْوَاقِعَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/56.mp3'},
  {id:'surah-57-alafasy',surahNum:57,reciterKey:'alafasy',title:'Al-Ḥadīd — The Iron',arabic:'سُورَةُ الْحَدِيد',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/57.mp3'},
  {id:'surah-58-alafasy',surahNum:58,reciterKey:'alafasy',title:'Al-Mujādilah — The Pleading',arabic:'سُورَةُ الْمُجَادِلَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/58.mp3'},
  {id:'surah-59-alafasy',surahNum:59,reciterKey:'alafasy',title:'Al-Ḥashr — The Exile',arabic:'سُورَةُ الْحَشْر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/59.mp3'},
  {id:'surah-60-alafasy',surahNum:60,reciterKey:'alafasy',title:'Al-Mumtaḥanah — The Examined',arabic:'سُورَةُ الْمُمْتَحَنَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/60.mp3'},
  {id:'surah-61-alafasy',surahNum:61,reciterKey:'alafasy',title:'Aṣ-Ṣaff — The Ranks',arabic:'سُورَةُ الصَّف',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/61.mp3'},
  {id:'surah-62-alafasy',surahNum:62,reciterKey:'alafasy',title:'Al-Jumuʿah — Friday',arabic:'سُورَةُ الْجُمُعَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/62.mp3'},
  {id:'surah-63-alafasy',surahNum:63,reciterKey:'alafasy',title:'Al-Munāfiqūn — The Hypocrites',arabic:'سُورَةُ الْمُنَافِقُون',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/63.mp3'},
  {id:'surah-64-alafasy',surahNum:64,reciterKey:'alafasy',title:'At-Taghābun — Mutual Disillusion',arabic:'سُورَةُ التَّغَابُن',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/64.mp3'},
  {id:'surah-65-alafasy',surahNum:65,reciterKey:'alafasy',title:'Aṭ-Ṭalāq — The Divorce',arabic:'سُورَةُ الطَّلَاق',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/65.mp3'},
  {id:'surah-66-alafasy',surahNum:66,reciterKey:'alafasy',title:'At-Taḥrīm — The Prohibition',arabic:'سُورَةُ التَّحْرِيم',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/66.mp3'},
  {id:'surah-67-alafasy',surahNum:67,reciterKey:'alafasy',title:'Al-Mulk — The Sovereignty',arabic:'سُورَةُ الْمُلْك',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/67.mp3'},
  {id:'surah-68-alafasy',surahNum:68,reciterKey:'alafasy',title:'Al-Qalam — The Pen',arabic:'سُورَةُ الْقَلَم',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/68.mp3'},
  {id:'surah-69-alafasy',surahNum:69,reciterKey:'alafasy',title:'Al-Ḥāqqah — The Reality',arabic:'سُورَةُ الْحَاقَّة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/69.mp3'},
  {id:'surah-70-alafasy',surahNum:70,reciterKey:'alafasy',title:'Al-Maʿārij — The Ascending Stairways',arabic:'سُورَةُ الْمَعَارِج',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/70.mp3'},
  {id:'surah-71-alafasy',surahNum:71,reciterKey:'alafasy',title:'Nūḥ — Noah',arabic:'سُورَةُ نُوح',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/71.mp3'},
  {id:'surah-72-alafasy',surahNum:72,reciterKey:'alafasy',title:'Al-Jinn — The Jinn',arabic:'سُورَةُ الْجِن',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/72.mp3'},
  {id:'surah-73-alafasy',surahNum:73,reciterKey:'alafasy',title:'Al-Muzzammil — The Enshrouded',arabic:'سُورَةُ الْمُزَّمِّل',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/73.mp3'},
  {id:'surah-74-alafasy',surahNum:74,reciterKey:'alafasy',title:'Al-Muddaththir — The Cloaked',arabic:'سُورَةُ الْمُدَّثِّر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/74.mp3'},
  {id:'surah-75-alafasy',surahNum:75,reciterKey:'alafasy',title:'Al-Qiyāmah — The Resurrection',arabic:'سُورَةُ الْقِيَامَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/75.mp3'},
  {id:'surah-76-alafasy',surahNum:76,reciterKey:'alafasy',title:'Al-Insān — The Human',arabic:'سُورَةُ الْإِنسَان',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/76.mp3'},
  {id:'surah-77-alafasy',surahNum:77,reciterKey:'alafasy',title:'Al-Mursalāt — The Emissaries',arabic:'سُورَةُ الْمُرْسَلَات',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/77.mp3'},
  {id:'surah-78-alafasy',surahNum:78,reciterKey:'alafasy',title:'An-Nabaʾ — The Announcement',arabic:'سُورَةُ النَّبَأ',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/78.mp3'},
  {id:'surah-79-alafasy',surahNum:79,reciterKey:'alafasy',title:'An-Nāziʿāt — Those who Pull Out',arabic:'سُورَةُ النَّازِعَات',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/79.mp3'},
  {id:'surah-80-alafasy',surahNum:80,reciterKey:'alafasy',title:'ʿAbasa — He Frowned',arabic:'سُورَةُ عَبَس',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/80.mp3'},
  {id:'surah-81-alafasy',surahNum:81,reciterKey:'alafasy',title:'At-Takwīr — The Overthrowing',arabic:'سُورَةُ التَّكْوِير',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/81.mp3'},
  {id:'surah-82-alafasy',surahNum:82,reciterKey:'alafasy',title:'Al-Infiṭār — The Cleaving',arabic:'سُورَةُ الِانفِطَار',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/82.mp3'},
  {id:'surah-83-alafasy',surahNum:83,reciterKey:'alafasy',title:'Al-Muṭaffifīn — The Defrauding',arabic:'سُورَةُ الْمُطَفِّفِين',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/83.mp3'},
  {id:'surah-84-alafasy',surahNum:84,reciterKey:'alafasy',title:'Al-Inshiqāq — The Splitting Open',arabic:'سُورَةُ الِانشِقَاق',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/84.mp3'},
  {id:'surah-85-alafasy',surahNum:85,reciterKey:'alafasy',title:'Al-Burūj — The Mansions of Stars',arabic:'سُورَةُ الْبُرُوج',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/85.mp3'},
  {id:'surah-86-alafasy',surahNum:86,reciterKey:'alafasy',title:'Aṭ-Ṭāriq — The Morning Star',arabic:'سُورَةُ الطَّارِق',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/86.mp3'},
  {id:'surah-87-alafasy',surahNum:87,reciterKey:'alafasy',title:'Al-Aʿlā — The Most High',arabic:'سُورَةُ الْأَعْلَى',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/87.mp3'},
  {id:'surah-88-alafasy',surahNum:88,reciterKey:'alafasy',title:'Al-Ghāshiyah — The Overwhelming',arabic:'سُورَةُ الْغَاشِيَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/88.mp3'},
  {id:'surah-89-alafasy',surahNum:89,reciterKey:'alafasy',title:'Al-Fajr — The Dawn',arabic:'سُورَةُ الْفَجْر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/89.mp3'},
  {id:'surah-90-alafasy',surahNum:90,reciterKey:'alafasy',title:'Al-Balad — The City',arabic:'سُورَةُ الْبَلَد',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/90.mp3'},
  {id:'surah-91-alafasy',surahNum:91,reciterKey:'alafasy',title:'Ash-Shams — The Sun',arabic:'سُورَةُ الشَّمْس',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/91.mp3'},
  {id:'surah-92-alafasy',surahNum:92,reciterKey:'alafasy',title:'Al-Layl — The Night',arabic:'سُورَةُ اللَّيْل',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/92.mp3'},
  {id:'surah-93-alafasy',surahNum:93,reciterKey:'alafasy',title:'Aḍ-Ḍuḥā — The Morning Hours',arabic:'سُورَةُ الضُّحَى',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/93.mp3'},
  {id:'surah-94-alafasy',surahNum:94,reciterKey:'alafasy',title:'Ash-Sharḥ — The Relief',arabic:'سُورَةُ الشَّرْح',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/94.mp3'},
  {id:'surah-95-alafasy',surahNum:95,reciterKey:'alafasy',title:'At-Tīn — The Fig',arabic:'سُورَةُ التِّين',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/95.mp3'},
  {id:'surah-96-alafasy',surahNum:96,reciterKey:'alafasy',title:'Al-ʿAlaq — The Clot',arabic:'سُورَةُ الْعَلَق',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/96.mp3'},
  {id:'surah-97-alafasy',surahNum:97,reciterKey:'alafasy',title:'Al-Qadr — The Night of Decree',arabic:'سُورَةُ الْقَدْر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/97.mp3'},
  {id:'surah-98-alafasy',surahNum:98,reciterKey:'alafasy',title:'Al-Bayyinah — The Clear Proof',arabic:'سُورَةُ الْبَيِّنَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/98.mp3'},
  {id:'surah-99-alafasy',surahNum:99,reciterKey:'alafasy',title:'Az-Zalzalah — The Earthquake',arabic:'سُورَةُ الزَّلْزَلَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/99.mp3'},
  {id:'surah-100-alafasy',surahNum:100,reciterKey:'alafasy',title:'Al-ʿĀdiyāt — The Courser',arabic:'سُورَةُ الْعَادِيَات',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/100.mp3'},
  {id:'surah-101-alafasy',surahNum:101,reciterKey:'alafasy',title:'Al-Qāriʿah — The Calamity',arabic:'سُورَةُ الْقَارِعَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/101.mp3'},
  {id:'surah-102-alafasy',surahNum:102,reciterKey:'alafasy',title:'At-Takāthur — The Rivalry',arabic:'سُورَةُ التَّكَاثُر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/102.mp3'},
  {id:'surah-103-alafasy',surahNum:103,reciterKey:'alafasy',title:'Al-ʿAṣr — The Declining Day',arabic:'سُورَةُ الْعَصْر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/103.mp3'},
  {id:'surah-104-alafasy',surahNum:104,reciterKey:'alafasy',title:'Al-Humazah — The Traducer',arabic:'سُورَةُ الْهُمَزَة',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/104.mp3'},
  {id:'surah-105-alafasy',surahNum:105,reciterKey:'alafasy',title:'Al-Fīl — The Elephant',arabic:'سُورَةُ الْفِيل',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/105.mp3'},
  {id:'surah-106-alafasy',surahNum:106,reciterKey:'alafasy',title:'Quraysh — Quraysh',arabic:'سُورَةُ قُرَيْش',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/106.mp3'},
  {id:'surah-107-alafasy',surahNum:107,reciterKey:'alafasy',title:'Al-Māʿūn — The Small Kindness',arabic:'سُورَةُ الْمَاعُون',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/107.mp3'},
  {id:'surah-108-alafasy',surahNum:108,reciterKey:'alafasy',title:'Al-Kawthar — The Abundance',arabic:'سُورَةُ الْكَوْثَر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/108.mp3'},
  {id:'surah-109-alafasy',surahNum:109,reciterKey:'alafasy',title:'Al-Kāfirūn — The Disbelievers',arabic:'سُورَةُ الْكَافِرُون',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/109.mp3'},
  {id:'surah-110-alafasy',surahNum:110,reciterKey:'alafasy',title:'An-Naṣr — The Divine Support',arabic:'سُورَةُ النَّصْر',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/110.mp3'},
  {id:'surah-111-alafasy',surahNum:111,reciterKey:'alafasy',title:'Al-Masad — The Palm Fibre',arabic:'سُورَةُ الْمَسَد',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/111.mp3'},
  {id:'surah-112-alafasy',surahNum:112,reciterKey:'alafasy',title:'Al-Ikhlāṣ — Sincerity',arabic:'سُورَةُ الْإِخْلَاص',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/112.mp3'},
  {id:'surah-113-alafasy',surahNum:113,reciterKey:'alafasy',title:'Al-Falaq — The Daybreak',arabic:'سُورَةُ الْفَلَق',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/113.mp3'},
  {id:'surah-114-alafasy',surahNum:114,reciterKey:'alafasy',title:'An-Nās — Mankind',arabic:'سُورَةُ النَّاس',reciter:'Mishary Rashid Alafasy',cat:'quran',src:'https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/114.mp3'},

  /* Abdul Basit Abdus Samad */
  {id:'surah-1-basit',surahNum:1,reciterKey:'basit',title:'Al-Fātiḥah — The Opening',arabic:'سُورَةُ الْفَاتِحَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/1.mp3'},
  {id:'surah-2-basit',surahNum:2,reciterKey:'basit',title:'Al-Baqarah — The Cow',arabic:'سُورَةُ الْبَقَرَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/2.mp3'},
  {id:'surah-3-basit',surahNum:3,reciterKey:'basit',title:'Āl ʿImrān — Family of Imran',arabic:'سُورَةُ آلِ عِمْرَان',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/3.mp3'},
  {id:'surah-4-basit',surahNum:4,reciterKey:'basit',title:'An-Nisāʾ — The Women',arabic:'سُورَةُ النِّسَاء',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/4.mp3'},
  {id:'surah-5-basit',surahNum:5,reciterKey:'basit',title:'Al-Māʾidah — The Table',arabic:'سُورَةُ الْمَائِدَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/5.mp3'},
  {id:'surah-6-basit',surahNum:6,reciterKey:'basit',title:'Al-Anʿām — The Cattle',arabic:'سُورَةُ الْأَنْعَام',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/6.mp3'},
  {id:'surah-7-basit',surahNum:7,reciterKey:'basit',title:'Al-Aʿrāf — The Heights',arabic:'سُورَةُ الْأَعْرَاف',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/7.mp3'},
  {id:'surah-8-basit',surahNum:8,reciterKey:'basit',title:'Al-Anfāl — The Spoils',arabic:'سُورَةُ الْأَنْفَال',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/8.mp3'},
  {id:'surah-9-basit',surahNum:9,reciterKey:'basit',title:'At-Tawbah — The Repentance',arabic:'سُورَةُ التَّوْبَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/9.mp3'},
  {id:'surah-10-basit',surahNum:10,reciterKey:'basit',title:'Yūnus — Jonah',arabic:'سُورَةُ يُونُس',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/10.mp3'},
  {id:'surah-11-basit',surahNum:11,reciterKey:'basit',title:'Hūd — Hud',arabic:'سُورَةُ هُود',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/11.mp3'},
  {id:'surah-12-basit',surahNum:12,reciterKey:'basit',title:'Yūsuf — Joseph',arabic:'سُورَةُ يُوسُف',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/12.mp3'},
  {id:'surah-13-basit',surahNum:13,reciterKey:'basit',title:'Ar-Raʿd — The Thunder',arabic:'سُورَةُ الرَّعْد',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/13.mp3'},
  {id:'surah-14-basit',surahNum:14,reciterKey:'basit',title:'Ibrāhīm — Abraham',arabic:'سُورَةُ إِبْرَاهِيم',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/14.mp3'},
  {id:'surah-15-basit',surahNum:15,reciterKey:'basit',title:'Al-Ḥijr — The Rock',arabic:'سُورَةُ الْحِجْر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/15.mp3'},
  {id:'surah-16-basit',surahNum:16,reciterKey:'basit',title:'An-Naḥl — The Bee',arabic:'سُورَةُ النَّحْل',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/16.mp3'},
  {id:'surah-17-basit',surahNum:17,reciterKey:'basit',title:'Al-Isrāʾ — The Night Journey',arabic:'سُورَةُ الْإِسْرَاء',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/17.mp3'},
  {id:'surah-18-basit',surahNum:18,reciterKey:'basit',title:'Al-Kahf — The Cave',arabic:'سُورَةُ الْكَهْف',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/18.mp3'},
  {id:'surah-19-basit',surahNum:19,reciterKey:'basit',title:'Maryam — Mary',arabic:'سُورَةُ مَرْيَم',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/19.mp3'},
  {id:'surah-20-basit',surahNum:20,reciterKey:'basit',title:'Ṭāhā — Ta-Ha',arabic:'سُورَةُ طه',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/20.mp3'},
  {id:'surah-21-basit',surahNum:21,reciterKey:'basit',title:'Al-Anbiyāʾ — The Prophets',arabic:'سُورَةُ الْأَنْبِيَاء',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/21.mp3'},
  {id:'surah-22-basit',surahNum:22,reciterKey:'basit',title:'Al-Ḥajj — The Pilgrimage',arabic:'سُورَةُ الْحَج',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/22.mp3'},
  {id:'surah-23-basit',surahNum:23,reciterKey:'basit',title:'Al-Muʾminūn — The Believers',arabic:'سُورَةُ الْمُؤْمِنُون',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/23.mp3'},
  {id:'surah-24-basit',surahNum:24,reciterKey:'basit',title:'An-Nūr — The Light',arabic:'سُورَةُ النُّور',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/24.mp3'},
  {id:'surah-25-basit',surahNum:25,reciterKey:'basit',title:'Al-Furqān — The Criterion',arabic:'سُورَةُ الْفُرْقَان',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/25.mp3'},
  {id:'surah-26-basit',surahNum:26,reciterKey:'basit',title:'Ash-Shuʿarāʾ — The Poets',arabic:'سُورَةُ الشُّعَرَاء',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/26.mp3'},
  {id:'surah-27-basit',surahNum:27,reciterKey:'basit',title:'An-Naml — The Ant',arabic:'سُورَةُ النَّمْل',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/27.mp3'},
  {id:'surah-28-basit',surahNum:28,reciterKey:'basit',title:'Al-Qaṣaṣ — The Stories',arabic:'سُورَةُ الْقَصَص',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/28.mp3'},
  {id:'surah-29-basit',surahNum:29,reciterKey:'basit',title:'Al-ʿAnkabūt — The Spider',arabic:'سُورَةُ الْعَنْكَبُوت',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/29.mp3'},
  {id:'surah-30-basit',surahNum:30,reciterKey:'basit',title:'Ar-Rūm — The Romans',arabic:'سُورَةُ الرُّوم',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/30.mp3'},
  {id:'surah-31-basit',surahNum:31,reciterKey:'basit',title:'Luqmān — Luqman',arabic:'سُورَةُ لُقْمَان',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/31.mp3'},
  {id:'surah-32-basit',surahNum:32,reciterKey:'basit',title:'As-Sajdah — The Prostration',arabic:'سُورَةُ السَّجْدَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/32.mp3'},
  {id:'surah-33-basit',surahNum:33,reciterKey:'basit',title:'Al-Aḥzāb — The Confederates',arabic:'سُورَةُ الْأَحْزَاب',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/33.mp3'},
  {id:'surah-34-basit',surahNum:34,reciterKey:'basit',title:'Sabaʾ — Sheba',arabic:'سُورَةُ سَبَأ',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/34.mp3'},
  {id:'surah-35-basit',surahNum:35,reciterKey:'basit',title:'Fāṭir — The Originator',arabic:'سُورَةُ فَاطِر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/35.mp3'},
  {id:'surah-36-basit',surahNum:36,reciterKey:'basit',title:'Yāsīn — Ya-Sin',arabic:'سُورَةُ يس',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/36.mp3'},
  {id:'surah-37-basit',surahNum:37,reciterKey:'basit',title:'Aṣ-Ṣāffāt — Those Ranged in Rows',arabic:'سُورَةُ الصَّافَّات',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/37.mp3'},
  {id:'surah-38-basit',surahNum:38,reciterKey:'basit',title:'Ṣād — Sad',arabic:'سُورَةُ ص',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/38.mp3'},
  {id:'surah-39-basit',surahNum:39,reciterKey:'basit',title:'Az-Zumar — The Groups',arabic:'سُورَةُ الزُّمَر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/39.mp3'},
  {id:'surah-40-basit',surahNum:40,reciterKey:'basit',title:'Ghāfir — The Forgiver',arabic:'سُورَةُ غَافِر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/40.mp3'},
  {id:'surah-41-basit',surahNum:41,reciterKey:'basit',title:'Fuṣṣilat — Explained in Detail',arabic:'سُورَةُ فُصِّلَت',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/41.mp3'},
  {id:'surah-42-basit',surahNum:42,reciterKey:'basit',title:'Ash-Shūrā — The Consultation',arabic:'سُورَةُ الشُّورَى',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/42.mp3'},
  {id:'surah-43-basit',surahNum:43,reciterKey:'basit',title:'Az-Zukhruf — The Ornaments',arabic:'سُورَةُ الزُّخْرُف',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/43.mp3'},
  {id:'surah-44-basit',surahNum:44,reciterKey:'basit',title:'Ad-Dukhān — The Smoke',arabic:'سُورَةُ الدُّخَان',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/44.mp3'},
  {id:'surah-45-basit',surahNum:45,reciterKey:'basit',title:'Al-Jāthiyah — The Crouching',arabic:'سُورَةُ الْجَاثِيَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/45.mp3'},
  {id:'surah-46-basit',surahNum:46,reciterKey:'basit',title:'Al-Aḥqāf — The Wind-Curved Sandhills',arabic:'سُورَةُ الْأَحْقَاف',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/46.mp3'},
  {id:'surah-47-basit',surahNum:47,reciterKey:'basit',title:'Muḥammad — Muhammad',arabic:'سُورَةُ مُحَمَّد',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/47.mp3'},
  {id:'surah-48-basit',surahNum:48,reciterKey:'basit',title:'Al-Fatḥ — The Victory',arabic:'سُورَةُ الْفَتْح',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/48.mp3'},
  {id:'surah-49-basit',surahNum:49,reciterKey:'basit',title:'Al-Ḥujurāt — The Rooms',arabic:'سُورَةُ الْحُجُرَات',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/49.mp3'},
  {id:'surah-50-basit',surahNum:50,reciterKey:'basit',title:'Qāf — Qaf',arabic:'سُورَةُ ق',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/50.mp3'},
  {id:'surah-51-basit',surahNum:51,reciterKey:'basit',title:'Adh-Dhāriyāt — The Winds',arabic:'سُورَةُ الذَّارِيَات',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/51.mp3'},
  {id:'surah-52-basit',surahNum:52,reciterKey:'basit',title:'Aṭ-Ṭūr — The Mount',arabic:'سُورَةُ الطُّور',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/52.mp3'},
  {id:'surah-53-basit',surahNum:53,reciterKey:'basit',title:'An-Najm — The Star',arabic:'سُورَةُ النَّجْم',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/53.mp3'},
  {id:'surah-54-basit',surahNum:54,reciterKey:'basit',title:'Al-Qamar — The Moon',arabic:'سُورَةُ الْقَمَر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/54.mp3'},
  {id:'surah-55-basit',surahNum:55,reciterKey:'basit',title:'Ar-Raḥmān — The Most Merciful',arabic:'سُورَةُ الرَّحْمَن',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/55.mp3'},
  {id:'surah-56-basit',surahNum:56,reciterKey:'basit',title:'Al-Wāqiʿah — The Inevitable',arabic:'سُورَةُ الْوَاقِعَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/56.mp3'},
  {id:'surah-57-basit',surahNum:57,reciterKey:'basit',title:'Al-Ḥadīd — The Iron',arabic:'سُورَةُ الْحَدِيد',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/57.mp3'},
  {id:'surah-58-basit',surahNum:58,reciterKey:'basit',title:'Al-Mujādilah — The Pleading',arabic:'سُورَةُ الْمُجَادِلَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/58.mp3'},
  {id:'surah-59-basit',surahNum:59,reciterKey:'basit',title:'Al-Ḥashr — The Exile',arabic:'سُورَةُ الْحَشْر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/59.mp3'},
  {id:'surah-60-basit',surahNum:60,reciterKey:'basit',title:'Al-Mumtaḥanah — The Examined',arabic:'سُورَةُ الْمُمْتَحَنَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/60.mp3'},
  {id:'surah-61-basit',surahNum:61,reciterKey:'basit',title:'Aṣ-Ṣaff — The Ranks',arabic:'سُورَةُ الصَّف',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/61.mp3'},
  {id:'surah-62-basit',surahNum:62,reciterKey:'basit',title:'Al-Jumuʿah — Friday',arabic:'سُورَةُ الْجُمُعَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/62.mp3'},
  {id:'surah-63-basit',surahNum:63,reciterKey:'basit',title:'Al-Munāfiqūn — The Hypocrites',arabic:'سُورَةُ الْمُنَافِقُون',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/63.mp3'},
  {id:'surah-64-basit',surahNum:64,reciterKey:'basit',title:'At-Taghābun — Mutual Disillusion',arabic:'سُورَةُ التَّغَابُن',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/64.mp3'},
  {id:'surah-65-basit',surahNum:65,reciterKey:'basit',title:'Aṭ-Ṭalāq — The Divorce',arabic:'سُورَةُ الطَّلَاق',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/65.mp3'},
  {id:'surah-66-basit',surahNum:66,reciterKey:'basit',title:'At-Taḥrīm — The Prohibition',arabic:'سُورَةُ التَّحْرِيم',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/66.mp3'},
  {id:'surah-67-basit',surahNum:67,reciterKey:'basit',title:'Al-Mulk — The Sovereignty',arabic:'سُورَةُ الْمُلْك',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/67.mp3'},
  {id:'surah-68-basit',surahNum:68,reciterKey:'basit',title:'Al-Qalam — The Pen',arabic:'سُورَةُ الْقَلَم',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/68.mp3'},
  {id:'surah-69-basit',surahNum:69,reciterKey:'basit',title:'Al-Ḥāqqah — The Reality',arabic:'سُورَةُ الْحَاقَّة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/69.mp3'},
  {id:'surah-70-basit',surahNum:70,reciterKey:'basit',title:'Al-Maʿārij — The Ascending Stairways',arabic:'سُورَةُ الْمَعَارِج',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/70.mp3'},
  {id:'surah-71-basit',surahNum:71,reciterKey:'basit',title:'Nūḥ — Noah',arabic:'سُورَةُ نُوح',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/71.mp3'},
  {id:'surah-72-basit',surahNum:72,reciterKey:'basit',title:'Al-Jinn — The Jinn',arabic:'سُورَةُ الْجِن',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/72.mp3'},
  {id:'surah-73-basit',surahNum:73,reciterKey:'basit',title:'Al-Muzzammil — The Enshrouded',arabic:'سُورَةُ الْمُزَّمِّل',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/73.mp3'},
  {id:'surah-74-basit',surahNum:74,reciterKey:'basit',title:'Al-Muddaththir — The Cloaked',arabic:'سُورَةُ الْمُدَّثِّر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/74.mp3'},
  {id:'surah-75-basit',surahNum:75,reciterKey:'basit',title:'Al-Qiyāmah — The Resurrection',arabic:'سُورَةُ الْقِيَامَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/75.mp3'},
  {id:'surah-76-basit',surahNum:76,reciterKey:'basit',title:'Al-Insān — The Human',arabic:'سُورَةُ الْإِنسَان',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/76.mp3'},
  {id:'surah-77-basit',surahNum:77,reciterKey:'basit',title:'Al-Mursalāt — The Emissaries',arabic:'سُورَةُ الْمُرْسَلَات',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/77.mp3'},
  {id:'surah-78-basit',surahNum:78,reciterKey:'basit',title:'An-Nabaʾ — The Announcement',arabic:'سُورَةُ النَّبَأ',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/78.mp3'},
  {id:'surah-79-basit',surahNum:79,reciterKey:'basit',title:'An-Nāziʿāt — Those who Pull Out',arabic:'سُورَةُ النَّازِعَات',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/79.mp3'},
  {id:'surah-80-basit',surahNum:80,reciterKey:'basit',title:'ʿAbasa — He Frowned',arabic:'سُورَةُ عَبَس',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/80.mp3'},
  {id:'surah-81-basit',surahNum:81,reciterKey:'basit',title:'At-Takwīr — The Overthrowing',arabic:'سُورَةُ التَّكْوِير',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/81.mp3'},
  {id:'surah-82-basit',surahNum:82,reciterKey:'basit',title:'Al-Infiṭār — The Cleaving',arabic:'سُورَةُ الِانفِطَار',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/82.mp3'},
  {id:'surah-83-basit',surahNum:83,reciterKey:'basit',title:'Al-Muṭaffifīn — The Defrauding',arabic:'سُورَةُ الْمُطَفِّفِين',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/83.mp3'},
  {id:'surah-84-basit',surahNum:84,reciterKey:'basit',title:'Al-Inshiqāq — The Splitting Open',arabic:'سُورَةُ الِانشِقَاق',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/84.mp3'},
  {id:'surah-85-basit',surahNum:85,reciterKey:'basit',title:'Al-Burūj — The Mansions of Stars',arabic:'سُورَةُ الْبُرُوج',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/85.mp3'},
  {id:'surah-86-basit',surahNum:86,reciterKey:'basit',title:'Aṭ-Ṭāriq — The Morning Star',arabic:'سُورَةُ الطَّارِق',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/86.mp3'},
  {id:'surah-87-basit',surahNum:87,reciterKey:'basit',title:'Al-Aʿlā — The Most High',arabic:'سُورَةُ الْأَعْلَى',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/87.mp3'},
  {id:'surah-88-basit',surahNum:88,reciterKey:'basit',title:'Al-Ghāshiyah — The Overwhelming',arabic:'سُورَةُ الْغَاشِيَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/88.mp3'},
  {id:'surah-89-basit',surahNum:89,reciterKey:'basit',title:'Al-Fajr — The Dawn',arabic:'سُورَةُ الْفَجْر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/89.mp3'},
  {id:'surah-90-basit',surahNum:90,reciterKey:'basit',title:'Al-Balad — The City',arabic:'سُورَةُ الْبَلَد',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/90.mp3'},
  {id:'surah-91-basit',surahNum:91,reciterKey:'basit',title:'Ash-Shams — The Sun',arabic:'سُورَةُ الشَّمْس',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/91.mp3'},
  {id:'surah-92-basit',surahNum:92,reciterKey:'basit',title:'Al-Layl — The Night',arabic:'سُورَةُ اللَّيْل',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/92.mp3'},
  {id:'surah-93-basit',surahNum:93,reciterKey:'basit',title:'Aḍ-Ḍuḥā — The Morning Hours',arabic:'سُورَةُ الضُّحَى',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/93.mp3'},
  {id:'surah-94-basit',surahNum:94,reciterKey:'basit',title:'Ash-Sharḥ — The Relief',arabic:'سُورَةُ الشَّرْح',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/94.mp3'},
  {id:'surah-95-basit',surahNum:95,reciterKey:'basit',title:'At-Tīn — The Fig',arabic:'سُورَةُ التِّين',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/95.mp3'},
  {id:'surah-96-basit',surahNum:96,reciterKey:'basit',title:'Al-ʿAlaq — The Clot',arabic:'سُورَةُ الْعَلَق',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/96.mp3'},
  {id:'surah-97-basit',surahNum:97,reciterKey:'basit',title:'Al-Qadr — The Night of Decree',arabic:'سُورَةُ الْقَدْر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/97.mp3'},
  {id:'surah-98-basit',surahNum:98,reciterKey:'basit',title:'Al-Bayyinah — The Clear Proof',arabic:'سُورَةُ الْبَيِّنَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/98.mp3'},
  {id:'surah-99-basit',surahNum:99,reciterKey:'basit',title:'Az-Zalzalah — The Earthquake',arabic:'سُورَةُ الزَّلْزَلَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/99.mp3'},
  {id:'surah-100-basit',surahNum:100,reciterKey:'basit',title:'Al-ʿĀdiyāt — The Courser',arabic:'سُورَةُ الْعَادِيَات',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/100.mp3'},
  {id:'surah-101-basit',surahNum:101,reciterKey:'basit',title:'Al-Qāriʿah — The Calamity',arabic:'سُورَةُ الْقَارِعَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/101.mp3'},
  {id:'surah-102-basit',surahNum:102,reciterKey:'basit',title:'At-Takāthur — The Rivalry',arabic:'سُورَةُ التَّكَاثُر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/102.mp3'},
  {id:'surah-103-basit',surahNum:103,reciterKey:'basit',title:'Al-ʿAṣr — The Declining Day',arabic:'سُورَةُ الْعَصْر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/103.mp3'},
  {id:'surah-104-basit',surahNum:104,reciterKey:'basit',title:'Al-Humazah — The Traducer',arabic:'سُورَةُ الْهُمَزَة',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/104.mp3'},
  {id:'surah-105-basit',surahNum:105,reciterKey:'basit',title:'Al-Fīl — The Elephant',arabic:'سُورَةُ الْفِيل',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/105.mp3'},
  {id:'surah-106-basit',surahNum:106,reciterKey:'basit',title:'Quraysh — Quraysh',arabic:'سُورَةُ قُرَيْش',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/106.mp3'},
  {id:'surah-107-basit',surahNum:107,reciterKey:'basit',title:'Al-Māʿūn — The Small Kindness',arabic:'سُورَةُ الْمَاعُون',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/107.mp3'},
  {id:'surah-108-basit',surahNum:108,reciterKey:'basit',title:'Al-Kawthar — The Abundance',arabic:'سُورَةُ الْكَوْثَر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/108.mp3'},
  {id:'surah-109-basit',surahNum:109,reciterKey:'basit',title:'Al-Kāfirūn — The Disbelievers',arabic:'سُورَةُ الْكَافِرُون',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/109.mp3'},
  {id:'surah-110-basit',surahNum:110,reciterKey:'basit',title:'An-Naṣr — The Divine Support',arabic:'سُورَةُ النَّصْر',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/110.mp3'},
  {id:'surah-111-basit',surahNum:111,reciterKey:'basit',title:'Al-Masad — The Palm Fibre',arabic:'سُورَةُ الْمَسَد',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/111.mp3'},
  {id:'surah-112-basit',surahNum:112,reciterKey:'basit',title:'Al-Ikhlāṣ — Sincerity',arabic:'سُورَةُ الْإِخْلَاص',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/112.mp3'},
  {id:'surah-113-basit',surahNum:113,reciterKey:'basit',title:'Al-Falaq — The Daybreak',arabic:'سُورَةُ الْفَلَق',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/113.mp3'},
  {id:'surah-114-basit',surahNum:114,reciterKey:'basit',title:'An-Nās — Mankind',arabic:'سُورَةُ النَّاس',reciter:'Abdul Basit Abdus Samad',cat:'quran',src:'https://download.quranicaudio.com/qdc/abdul_baset/murattal/114.mp3'},

  /* Mahmoud Khalil Al-Husary */
  {id:'surah-1-husary',surahNum:1,reciterKey:'husary',title:'Al-Fātiḥah — The Opening',arabic:'سُورَةُ الْفَاتِحَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/1.mp3'},
  {id:'surah-2-husary',surahNum:2,reciterKey:'husary',title:'Al-Baqarah — The Cow',arabic:'سُورَةُ الْبَقَرَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/2.mp3'},
  {id:'surah-3-husary',surahNum:3,reciterKey:'husary',title:'Āl ʿImrān — Family of Imran',arabic:'سُورَةُ آلِ عِمْرَان',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/3.mp3'},
  {id:'surah-4-husary',surahNum:4,reciterKey:'husary',title:'An-Nisāʾ — The Women',arabic:'سُورَةُ النِّسَاء',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/4.mp3'},
  {id:'surah-5-husary',surahNum:5,reciterKey:'husary',title:'Al-Māʾidah — The Table',arabic:'سُورَةُ الْمَائِدَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/5.mp3'},
  {id:'surah-6-husary',surahNum:6,reciterKey:'husary',title:'Al-Anʿām — The Cattle',arabic:'سُورَةُ الْأَنْعَام',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/6.mp3'},
  {id:'surah-7-husary',surahNum:7,reciterKey:'husary',title:'Al-Aʿrāf — The Heights',arabic:'سُورَةُ الْأَعْرَاف',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/7.mp3'},
  {id:'surah-8-husary',surahNum:8,reciterKey:'husary',title:'Al-Anfāl — The Spoils',arabic:'سُورَةُ الْأَنْفَال',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/8.mp3'},
  {id:'surah-9-husary',surahNum:9,reciterKey:'husary',title:'At-Tawbah — The Repentance',arabic:'سُورَةُ التَّوْبَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/9.mp3'},
  {id:'surah-10-husary',surahNum:10,reciterKey:'husary',title:'Yūnus — Jonah',arabic:'سُورَةُ يُونُس',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/10.mp3'},
  {id:'surah-11-husary',surahNum:11,reciterKey:'husary',title:'Hūd — Hud',arabic:'سُورَةُ هُود',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/11.mp3'},
  {id:'surah-12-husary',surahNum:12,reciterKey:'husary',title:'Yūsuf — Joseph',arabic:'سُورَةُ يُوسُف',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/12.mp3'},
  {id:'surah-13-husary',surahNum:13,reciterKey:'husary',title:'Ar-Raʿd — The Thunder',arabic:'سُورَةُ الرَّعْد',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/13.mp3'},
  {id:'surah-14-husary',surahNum:14,reciterKey:'husary',title:'Ibrāhīm — Abraham',arabic:'سُورَةُ إِبْرَاهِيم',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/14.mp3'},
  {id:'surah-15-husary',surahNum:15,reciterKey:'husary',title:'Al-Ḥijr — The Rock',arabic:'سُورَةُ الْحِجْر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/15.mp3'},
  {id:'surah-16-husary',surahNum:16,reciterKey:'husary',title:'An-Naḥl — The Bee',arabic:'سُورَةُ النَّحْل',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/16.mp3'},
  {id:'surah-17-husary',surahNum:17,reciterKey:'husary',title:'Al-Isrāʾ — The Night Journey',arabic:'سُورَةُ الْإِسْرَاء',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/17.mp3'},
  {id:'surah-18-husary',surahNum:18,reciterKey:'husary',title:'Al-Kahf — The Cave',arabic:'سُورَةُ الْكَهْف',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/18.mp3'},
  {id:'surah-19-husary',surahNum:19,reciterKey:'husary',title:'Maryam — Mary',arabic:'سُورَةُ مَرْيَم',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/19.mp3'},
  {id:'surah-20-husary',surahNum:20,reciterKey:'husary',title:'Ṭāhā — Ta-Ha',arabic:'سُورَةُ طه',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/20.mp3'},
  {id:'surah-21-husary',surahNum:21,reciterKey:'husary',title:'Al-Anbiyāʾ — The Prophets',arabic:'سُورَةُ الْأَنْبِيَاء',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/21.mp3'},
  {id:'surah-22-husary',surahNum:22,reciterKey:'husary',title:'Al-Ḥajj — The Pilgrimage',arabic:'سُورَةُ الْحَج',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/22.mp3'},
  {id:'surah-23-husary',surahNum:23,reciterKey:'husary',title:'Al-Muʾminūn — The Believers',arabic:'سُورَةُ الْمُؤْمِنُون',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/23.mp3'},
  {id:'surah-24-husary',surahNum:24,reciterKey:'husary',title:'An-Nūr — The Light',arabic:'سُورَةُ النُّور',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/24.mp3'},
  {id:'surah-25-husary',surahNum:25,reciterKey:'husary',title:'Al-Furqān — The Criterion',arabic:'سُورَةُ الْفُرْقَان',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/25.mp3'},
  {id:'surah-26-husary',surahNum:26,reciterKey:'husary',title:'Ash-Shuʿarāʾ — The Poets',arabic:'سُورَةُ الشُّعَرَاء',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/26.mp3'},
  {id:'surah-27-husary',surahNum:27,reciterKey:'husary',title:'An-Naml — The Ant',arabic:'سُورَةُ النَّمْل',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/27.mp3'},
  {id:'surah-28-husary',surahNum:28,reciterKey:'husary',title:'Al-Qaṣaṣ — The Stories',arabic:'سُورَةُ الْقَصَص',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/28.mp3'},
  {id:'surah-29-husary',surahNum:29,reciterKey:'husary',title:'Al-ʿAnkabūt — The Spider',arabic:'سُورَةُ الْعَنْكَبُوت',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/29.mp3'},
  {id:'surah-30-husary',surahNum:30,reciterKey:'husary',title:'Ar-Rūm — The Romans',arabic:'سُورَةُ الرُّوم',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/30.mp3'},
  {id:'surah-31-husary',surahNum:31,reciterKey:'husary',title:'Luqmān — Luqman',arabic:'سُورَةُ لُقْمَان',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/31.mp3'},
  {id:'surah-32-husary',surahNum:32,reciterKey:'husary',title:'As-Sajdah — The Prostration',arabic:'سُورَةُ السَّجْدَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/32.mp3'},
  {id:'surah-33-husary',surahNum:33,reciterKey:'husary',title:'Al-Aḥzāb — The Confederates',arabic:'سُورَةُ الْأَحْزَاب',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/33.mp3'},
  {id:'surah-34-husary',surahNum:34,reciterKey:'husary',title:'Sabaʾ — Sheba',arabic:'سُورَةُ سَبَأ',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/34.mp3'},
  {id:'surah-35-husary',surahNum:35,reciterKey:'husary',title:'Fāṭir — The Originator',arabic:'سُورَةُ فَاطِر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/35.mp3'},
  {id:'surah-36-husary',surahNum:36,reciterKey:'husary',title:'Yāsīn — Ya-Sin',arabic:'سُورَةُ يس',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/36.mp3'},
  {id:'surah-37-husary',surahNum:37,reciterKey:'husary',title:'Aṣ-Ṣāffāt — Those Ranged in Rows',arabic:'سُورَةُ الصَّافَّات',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/37.mp3'},
  {id:'surah-38-husary',surahNum:38,reciterKey:'husary',title:'Ṣād — Sad',arabic:'سُورَةُ ص',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/38.mp3'},
  {id:'surah-39-husary',surahNum:39,reciterKey:'husary',title:'Az-Zumar — The Groups',arabic:'سُورَةُ الزُّمَر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/39.mp3'},
  {id:'surah-40-husary',surahNum:40,reciterKey:'husary',title:'Ghāfir — The Forgiver',arabic:'سُورَةُ غَافِر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/40.mp3'},
  {id:'surah-41-husary',surahNum:41,reciterKey:'husary',title:'Fuṣṣilat — Explained in Detail',arabic:'سُورَةُ فُصِّلَت',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/41.mp3'},
  {id:'surah-42-husary',surahNum:42,reciterKey:'husary',title:'Ash-Shūrā — The Consultation',arabic:'سُورَةُ الشُّورَى',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/42.mp3'},
  {id:'surah-43-husary',surahNum:43,reciterKey:'husary',title:'Az-Zukhruf — The Ornaments',arabic:'سُورَةُ الزُّخْرُف',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/43.mp3'},
  {id:'surah-44-husary',surahNum:44,reciterKey:'husary',title:'Ad-Dukhān — The Smoke',arabic:'سُورَةُ الدُّخَان',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/44.mp3'},
  {id:'surah-45-husary',surahNum:45,reciterKey:'husary',title:'Al-Jāthiyah — The Crouching',arabic:'سُورَةُ الْجَاثِيَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/45.mp3'},
  {id:'surah-46-husary',surahNum:46,reciterKey:'husary',title:'Al-Aḥqāf — The Wind-Curved Sandhills',arabic:'سُورَةُ الْأَحْقَاف',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/46.mp3'},
  {id:'surah-47-husary',surahNum:47,reciterKey:'husary',title:'Muḥammad — Muhammad',arabic:'سُورَةُ مُحَمَّد',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/47.mp3'},
  {id:'surah-48-husary',surahNum:48,reciterKey:'husary',title:'Al-Fatḥ — The Victory',arabic:'سُورَةُ الْفَتْح',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/48.mp3'},
  {id:'surah-49-husary',surahNum:49,reciterKey:'husary',title:'Al-Ḥujurāt — The Rooms',arabic:'سُورَةُ الْحُجُرَات',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/49.mp3'},
  {id:'surah-50-husary',surahNum:50,reciterKey:'husary',title:'Qāf — Qaf',arabic:'سُورَةُ ق',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/50.mp3'},
  {id:'surah-51-husary',surahNum:51,reciterKey:'husary',title:'Adh-Dhāriyāt — The Winds',arabic:'سُورَةُ الذَّارِيَات',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/51.mp3'},
  {id:'surah-52-husary',surahNum:52,reciterKey:'husary',title:'Aṭ-Ṭūr — The Mount',arabic:'سُورَةُ الطُّور',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/52.mp3'},
  {id:'surah-53-husary',surahNum:53,reciterKey:'husary',title:'An-Najm — The Star',arabic:'سُورَةُ النَّجْم',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/53.mp3'},
  {id:'surah-54-husary',surahNum:54,reciterKey:'husary',title:'Al-Qamar — The Moon',arabic:'سُورَةُ الْقَمَر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/54.mp3'},
  {id:'surah-55-husary',surahNum:55,reciterKey:'husary',title:'Ar-Raḥmān — The Most Merciful',arabic:'سُورَةُ الرَّحْمَن',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/55.mp3'},
  {id:'surah-56-husary',surahNum:56,reciterKey:'husary',title:'Al-Wāqiʿah — The Inevitable',arabic:'سُورَةُ الْوَاقِعَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/56.mp3'},
  {id:'surah-57-husary',surahNum:57,reciterKey:'husary',title:'Al-Ḥadīd — The Iron',arabic:'سُورَةُ الْحَدِيد',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/57.mp3'},
  {id:'surah-58-husary',surahNum:58,reciterKey:'husary',title:'Al-Mujādilah — The Pleading',arabic:'سُورَةُ الْمُجَادِلَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/58.mp3'},
  {id:'surah-59-husary',surahNum:59,reciterKey:'husary',title:'Al-Ḥashr — The Exile',arabic:'سُورَةُ الْحَشْر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/59.mp3'},
  {id:'surah-60-husary',surahNum:60,reciterKey:'husary',title:'Al-Mumtaḥanah — The Examined',arabic:'سُورَةُ الْمُمْتَحَنَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/60.mp3'},
  {id:'surah-61-husary',surahNum:61,reciterKey:'husary',title:'Aṣ-Ṣaff — The Ranks',arabic:'سُورَةُ الصَّف',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/61.mp3'},
  {id:'surah-62-husary',surahNum:62,reciterKey:'husary',title:'Al-Jumuʿah — Friday',arabic:'سُورَةُ الْجُمُعَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/62.mp3'},
  {id:'surah-63-husary',surahNum:63,reciterKey:'husary',title:'Al-Munāfiqūn — The Hypocrites',arabic:'سُورَةُ الْمُنَافِقُون',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/63.mp3'},
  {id:'surah-64-husary',surahNum:64,reciterKey:'husary',title:'At-Taghābun — Mutual Disillusion',arabic:'سُورَةُ التَّغَابُن',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/64.mp3'},
  {id:'surah-65-husary',surahNum:65,reciterKey:'husary',title:'Aṭ-Ṭalāq — The Divorce',arabic:'سُورَةُ الطَّلَاق',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/65.mp3'},
  {id:'surah-66-husary',surahNum:66,reciterKey:'husary',title:'At-Taḥrīm — The Prohibition',arabic:'سُورَةُ التَّحْرِيم',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/66.mp3'},
  {id:'surah-67-husary',surahNum:67,reciterKey:'husary',title:'Al-Mulk — The Sovereignty',arabic:'سُورَةُ الْمُلْك',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/67.mp3'},
  {id:'surah-68-husary',surahNum:68,reciterKey:'husary',title:'Al-Qalam — The Pen',arabic:'سُورَةُ الْقَلَم',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/68.mp3'},
  {id:'surah-69-husary',surahNum:69,reciterKey:'husary',title:'Al-Ḥāqqah — The Reality',arabic:'سُورَةُ الْحَاقَّة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/69.mp3'},
  {id:'surah-70-husary',surahNum:70,reciterKey:'husary',title:'Al-Maʿārij — The Ascending Stairways',arabic:'سُورَةُ الْمَعَارِج',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/70.mp3'},
  {id:'surah-71-husary',surahNum:71,reciterKey:'husary',title:'Nūḥ — Noah',arabic:'سُورَةُ نُوح',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/71.mp3'},
  {id:'surah-72-husary',surahNum:72,reciterKey:'husary',title:'Al-Jinn — The Jinn',arabic:'سُورَةُ الْجِن',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/72.mp3'},
  {id:'surah-73-husary',surahNum:73,reciterKey:'husary',title:'Al-Muzzammil — The Enshrouded',arabic:'سُورَةُ الْمُزَّمِّل',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/73.mp3'},
  {id:'surah-74-husary',surahNum:74,reciterKey:'husary',title:'Al-Muddaththir — The Cloaked',arabic:'سُورَةُ الْمُدَّثِّر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/74.mp3'},
  {id:'surah-75-husary',surahNum:75,reciterKey:'husary',title:'Al-Qiyāmah — The Resurrection',arabic:'سُورَةُ الْقِيَامَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/75.mp3'},
  {id:'surah-76-husary',surahNum:76,reciterKey:'husary',title:'Al-Insān — The Human',arabic:'سُورَةُ الْإِنسَان',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/76.mp3'},
  {id:'surah-77-husary',surahNum:77,reciterKey:'husary',title:'Al-Mursalāt — The Emissaries',arabic:'سُورَةُ الْمُرْسَلَات',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/77.mp3'},
  {id:'surah-78-husary',surahNum:78,reciterKey:'husary',title:'An-Nabaʾ — The Announcement',arabic:'سُورَةُ النَّبَأ',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/78.mp3'},
  {id:'surah-79-husary',surahNum:79,reciterKey:'husary',title:'An-Nāziʿāt — Those who Pull Out',arabic:'سُورَةُ النَّازِعَات',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/79.mp3'},
  {id:'surah-80-husary',surahNum:80,reciterKey:'husary',title:'ʿAbasa — He Frowned',arabic:'سُورَةُ عَبَس',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/80.mp3'},
  {id:'surah-81-husary',surahNum:81,reciterKey:'husary',title:'At-Takwīr — The Overthrowing',arabic:'سُورَةُ التَّكْوِير',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/81.mp3'},
  {id:'surah-82-husary',surahNum:82,reciterKey:'husary',title:'Al-Infiṭār — The Cleaving',arabic:'سُورَةُ الِانفِطَار',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/82.mp3'},
  {id:'surah-83-husary',surahNum:83,reciterKey:'husary',title:'Al-Muṭaffifīn — The Defrauding',arabic:'سُورَةُ الْمُطَفِّفِين',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/83.mp3'},
  {id:'surah-84-husary',surahNum:84,reciterKey:'husary',title:'Al-Inshiqāq — The Splitting Open',arabic:'سُورَةُ الِانشِقَاق',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/84.mp3'},
  {id:'surah-85-husary',surahNum:85,reciterKey:'husary',title:'Al-Burūj — The Mansions of Stars',arabic:'سُورَةُ الْبُرُوج',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/85.mp3'},
  {id:'surah-86-husary',surahNum:86,reciterKey:'husary',title:'Aṭ-Ṭāriq — The Morning Star',arabic:'سُورَةُ الطَّارِق',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/86.mp3'},
  {id:'surah-87-husary',surahNum:87,reciterKey:'husary',title:'Al-Aʿlā — The Most High',arabic:'سُورَةُ الْأَعْلَى',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/87.mp3'},
  {id:'surah-88-husary',surahNum:88,reciterKey:'husary',title:'Al-Ghāshiyah — The Overwhelming',arabic:'سُورَةُ الْغَاشِيَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/88.mp3'},
  {id:'surah-89-husary',surahNum:89,reciterKey:'husary',title:'Al-Fajr — The Dawn',arabic:'سُورَةُ الْفَجْر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/89.mp3'},
  {id:'surah-90-husary',surahNum:90,reciterKey:'husary',title:'Al-Balad — The City',arabic:'سُورَةُ الْبَلَد',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/90.mp3'},
  {id:'surah-91-husary',surahNum:91,reciterKey:'husary',title:'Ash-Shams — The Sun',arabic:'سُورَةُ الشَّمْس',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/91.mp3'},
  {id:'surah-92-husary',surahNum:92,reciterKey:'husary',title:'Al-Layl — The Night',arabic:'سُورَةُ اللَّيْل',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/92.mp3'},
  {id:'surah-93-husary',surahNum:93,reciterKey:'husary',title:'Aḍ-Ḍuḥā — The Morning Hours',arabic:'سُورَةُ الضُّحَى',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/93.mp3'},
  {id:'surah-94-husary',surahNum:94,reciterKey:'husary',title:'Ash-Sharḥ — The Relief',arabic:'سُورَةُ الشَّرْح',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/94.mp3'},
  {id:'surah-95-husary',surahNum:95,reciterKey:'husary',title:'At-Tīn — The Fig',arabic:'سُورَةُ التِّين',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/95.mp3'},
  {id:'surah-96-husary',surahNum:96,reciterKey:'husary',title:'Al-ʿAlaq — The Clot',arabic:'سُورَةُ الْعَلَق',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/96.mp3'},
  {id:'surah-97-husary',surahNum:97,reciterKey:'husary',title:'Al-Qadr — The Night of Decree',arabic:'سُورَةُ الْقَدْر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/97.mp3'},
  {id:'surah-98-husary',surahNum:98,reciterKey:'husary',title:'Al-Bayyinah — The Clear Proof',arabic:'سُورَةُ الْبَيِّنَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/98.mp3'},
  {id:'surah-99-husary',surahNum:99,reciterKey:'husary',title:'Az-Zalzalah — The Earthquake',arabic:'سُورَةُ الزَّلْزَلَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/99.mp3'},
  {id:'surah-100-husary',surahNum:100,reciterKey:'husary',title:'Al-ʿĀdiyāt — The Courser',arabic:'سُورَةُ الْعَادِيَات',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/100.mp3'},
  {id:'surah-101-husary',surahNum:101,reciterKey:'husary',title:'Al-Qāriʿah — The Calamity',arabic:'سُورَةُ الْقَارِعَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/101.mp3'},
  {id:'surah-102-husary',surahNum:102,reciterKey:'husary',title:'At-Takāthur — The Rivalry',arabic:'سُورَةُ التَّكَاثُر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/102.mp3'},
  {id:'surah-103-husary',surahNum:103,reciterKey:'husary',title:'Al-ʿAṣr — The Declining Day',arabic:'سُورَةُ الْعَصْر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/103.mp3'},
  {id:'surah-104-husary',surahNum:104,reciterKey:'husary',title:'Al-Humazah — The Traducer',arabic:'سُورَةُ الْهُمَزَة',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/104.mp3'},
  {id:'surah-105-husary',surahNum:105,reciterKey:'husary',title:'Al-Fīl — The Elephant',arabic:'سُورَةُ الْفِيل',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/105.mp3'},
  {id:'surah-106-husary',surahNum:106,reciterKey:'husary',title:'Quraysh — Quraysh',arabic:'سُورَةُ قُرَيْش',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/106.mp3'},
  {id:'surah-107-husary',surahNum:107,reciterKey:'husary',title:'Al-Māʿūn — The Small Kindness',arabic:'سُورَةُ الْمَاعُون',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/107.mp3'},
  {id:'surah-108-husary',surahNum:108,reciterKey:'husary',title:'Al-Kawthar — The Abundance',arabic:'سُورَةُ الْكَوْثَر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/108.mp3'},
  {id:'surah-109-husary',surahNum:109,reciterKey:'husary',title:'Al-Kāfirūn — The Disbelievers',arabic:'سُورَةُ الْكَافِرُون',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/109.mp3'},
  {id:'surah-110-husary',surahNum:110,reciterKey:'husary',title:'An-Naṣr — The Divine Support',arabic:'سُورَةُ النَّصْر',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/110.mp3'},
  {id:'surah-111-husary',surahNum:111,reciterKey:'husary',title:'Al-Masad — The Palm Fibre',arabic:'سُورَةُ الْمَسَد',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/111.mp3'},
  {id:'surah-112-husary',surahNum:112,reciterKey:'husary',title:'Al-Ikhlāṣ — Sincerity',arabic:'سُورَةُ الْإِخْلَاص',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/112.mp3'},
  {id:'surah-113-husary',surahNum:113,reciterKey:'husary',title:'Al-Falaq — The Daybreak',arabic:'سُورَةُ الْفَلَق',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/113.mp3'},
  {id:'surah-114-husary',surahNum:114,reciterKey:'husary',title:'An-Nās — Mankind',arabic:'سُورَةُ النَّاس',reciter:'Mahmoud Khalil Al-Husary',cat:'quran',src:'https://download.quranicaudio.com/qdc/khalil_al_husary/murattal/114.mp3'},

  /* ── Āyat al-Kursī × 3 Reciters — EveryAyah.com (verse 2:255) ── */
  {id:'ayat-kursi-alafasy',surahNum:2,reciterKey:'alafasy',title:'Āyat al-Kursī — The Throne Verse',arabic:'آيَةُ الْكُرْسِي',reciter:'Mishary Rashid Alafasy',cat:'dua',src:'https://everyayah.com/data/Alafasy_128kbps/002255.mp3'},
  {id:'ayat-kursi-basit',surahNum:2,reciterKey:'basit',title:'Āyat al-Kursī — The Throne Verse',arabic:'آيَةُ الْكُرْسِي',reciter:'Abdul Basit Abdus Samad',cat:'dua',src:'https://everyayah.com/data/Abdul_Basit_Murattal_128kbps/002255.mp3'},
  {id:'ayat-kursi-husary',surahNum:2,reciterKey:'husary',title:'Āyat al-Kursī — The Throne Verse',arabic:'آيَةُ الْكُرْسِي',reciter:'Mahmoud Khalil Al-Husary',cat:'dua',src:'https://everyayah.com/data/Husary_128kbps/002255.mp3'},
];

/* ══════════════════════════════════════════════
   QURAN.COM / QURAN FOUNDATION RECITER CATALOG
   Chapter-reciter IDs mirror the current Quran.com reciter resources.
   Only the original three are stored as direct URLs above; the additional
   recordings resolve their official chapter URL on first play and cache it.
══════════════════════════════════════════════ */
const LR_RECITERS = {
  alafasy:        { label:'Mishary Rashid Alafasy',          style:'Murattal',   quranComId:7,   static:true },
  basit:          { label:'AbdulBaset AbdulSamad',           style:'Murattal',   quranComId:2,   static:true },
  'basit-mujawwad':{label:'AbdulBaset AbdulSamad',           style:'Mujawwad',   quranComId:1 },
  'ali-jaber':    { label:'Abdullah Ali Jabir',              style:'Murattal',   quranComId:158, beta:true },
  sudais:         { label:'Abdur-Rahman as-Sudais',          style:'Murattal',   quranComId:3 },
  shatri:         { label:'Abu Bakr al-Shatri',              style:'Murattal',   quranComId:4 },
  ajmy:           { label:'Ahmed ibn Ali al-Ajmy',           style:'Murattal',   quranComId:19,  beta:true },
  baleela:        { label:'Bandar Baleela',                   style:'Murattal',   quranComId:160, beta:true },
  rifai:          { label:'Hani ar-Rifai',                    style:'Murattal',   quranComId:5 },
  tunaiji:        { label:'Khalifah Al Tunaiji',              style:'Murattal',   quranComId:161 },
  maher:          { label:'Maher al-Muaiqly',                 style:'Murattal',   quranComId:159, beta:true },
  husary:         { label:'Mahmoud Khalil Al-Husary',         style:'Murattal',   quranComId:6,   static:true },
  'husary-muallim':{label:'Mahmoud Khalil Al-Husary',         style:'Muallim',    quranComId:12 },
  minshawi:       { label:'Mohamed Siddiq al-Minshawi',       style:'Murattal',   quranComId:9 },
  'minshawi-kids':{ label:'Mohamed Siddiq al-Minshawi',       style:'Kids repeat',quranComId:168 },
  ghamdi:         { label:'Saad al-Ghamdi',                   style:'Murattal',   quranComId:13 },
  shuraym:        { label:'Saʿud ash-Shuraym',                style:'Murattal',   quranComId:10 },
  tahoun:         { label:'Ahmed Abdelhamid Tahoun',          style:'Murattal',   quranComId:176, beta:true },
  'abu-sharida':  { label:'Abdullah Hamad Abu Sharida',       style:'Murattal',   quranComId:175, beta:true },
  dussary:        { label:'Yasser Ad Dussary',                style:'Murattal',   quranComId:174, beta:true }
};

const _lrQuranBase = LR_TRACKS
  .filter(t => t.cat === 'quran' && t.reciterKey === 'alafasy')
  .map(t => ({ surahNum:t.surahNum, title:t.title, arabic:t.arabic }));

Object.entries(LR_RECITERS).forEach(([key, reciter]) => {
  if (reciter.static) return;
  const displayReciter = reciter.style && reciter.style !== 'Murattal'
    ? `${reciter.label} · ${reciter.style}`
    : reciter.label;
  _lrQuranBase.forEach(base => {
    LR_TRACKS.push({
      id:`surah-${base.surahNum}-${key}`,
      surahNum:base.surahNum,
      reciterKey:key,
      quranComReciterId:reciter.quranComId,
      title:base.title,
      arabic:base.arabic,
      reciter:displayReciter,
      cat:'quran',
      src:''
    });
  });
});

const _lrResolvedAudioUrls = new Map();
let _lrPlayRequestToken = 0;
let _lrReciterSwitchToken = 0;

async function lrResolveTrackSrc(track) {
  if (!track) throw new Error('Missing track');
  if (track.src) return track.src;
  if (track.cat !== 'quran') throw new Error('Missing audio source');
  const reciter = LR_RECITERS[track.reciterKey];
  const reciterId = track.quranComReciterId || reciter?.quranComId;
  if (!reciterId || !track.surahNum) throw new Error('Unsupported recitation');

  const cacheKey = `${reciterId}:${track.surahNum}`;
  if (_lrResolvedAudioUrls.has(cacheKey)) {
    track.src = _lrResolvedAudioUrls.get(cacheKey);
    return track.src;
  }

  const response = await fetch(
    `https://api.quran.com/api/v4/chapter_recitations/${reciterId}/${track.surahNum}`,
    { headers:{ 'Accept':'application/json' }, referrerPolicy:'no-referrer' }
  );
  if (!response.ok) throw new Error(`Quran.com audio request failed (${response.status})`);
  const data = await response.json();
  const url = data?.audio_file?.audio_url || data?.audio_file?.url || '';
  if (!/^https:\/\//i.test(url)) throw new Error('Quran.com did not return an audio URL');
  _lrResolvedAudioUrls.set(cacheKey,url);
  track.src = url;
  return url;
}


let _lrCurrentIdx = -1;
let _lrSelectedIdx = 0;
let _lrPlaying    = false;
let _lrFilter     = 'quran';
let _lrFiltered   = [...LR_TRACKS];

const _lrAudio = document.getElementById('lrAudio');

/* ── Render tracks ── */

/* ── Surah Range Quick-Jump ── */
let lrCurrentRange = 'all';
function lrSetRange(range, btn) {
  lrCurrentRange = range;
  document.querySelectorAll('.lr-range-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  lrRender();
}

function lrNestedSyncSelection() {
  const track = LR_TRACKS[_lrSelectedIdx];
  const title = document.getElementById('lrSelectedTitle');
  const arabic = document.getElementById('lrSelectedArabic');
  const reciter = document.getElementById('lrSelectedReciter');
  const kicker = document.getElementById('lrSelectedKicker');
  const play = document.getElementById('lrSelectedPlayBtn');
  if (!track) {
    if (title) title.textContent = 'Choose an item from the library';
    if (arabic) arabic.textContent = '۞';
    if (reciter) reciter.textContent = '—';
    if (kicker) kicker.textContent = 'Library';
    if (play) play.disabled = true;
    return;
  }
  if (title) title.textContent = track.title;
  if (arabic) arabic.textContent = track.arabic.replace('سُورَةُ ','').replace('سُورَةُ','');
  if (reciter) reciter.textContent = track.reciter;
  if (kicker) kicker.textContent = track.cat === 'quran' ? `Surah ${String(track.surahNum).padStart(3,'0')}` : lrCatLabel(track.cat);
  if (play) {
    const isCurrent = _lrCurrentIdx === _lrSelectedIdx;
    play.disabled = false;
    const label = play.querySelector('strong');
    const icon = play.querySelector('span');
    if (label) label.textContent = isCurrent && _lrPlaying ? 'Pause' : 'Play selected';
    if (icon) icon.textContent = isCurrent && _lrPlaying ? 'Ⅱ' : '▶';
  }
  document.querySelectorAll('#lrGrid .lr-track').forEach(el => el.classList.remove('selected'));
  const selectedEl = document.getElementById(`lrt-${track.id}`);
  if (selectedEl) selectedEl.classList.add('selected');
}

function lrNestedSelectTrack(idx) {
  if (!LR_TRACKS[idx]) return;
  _lrSelectedIdx = idx;
  lrNestedSyncSelection();
  if (window.matchMedia && window.matchMedia('(max-width: 720px)').matches) {
    document.getElementById('lrLibrarySplit')?.classList.add('is-inspector-open');
  }
}

function lrPlaySelectedTrack() {
  if (_lrSelectedIdx < 0 || !LR_TRACKS[_lrSelectedIdx]) return;
  lrPlay(_lrSelectedIdx);
}

function lrCloseLibraryInspector() {
  document.getElementById('lrLibrarySplit')?.classList.remove('is-inspector-open');
}

function lrOpenWorkspacePane(name, btn) {
  const target = document.querySelector(`[data-lr-pane-view="${name}"]`);
  if (!target) return;
  document.querySelectorAll('[data-lr-pane-view]').forEach(p => {
    const active = p === target;
    p.hidden = !active;
    p.classList.toggle('active', active);
  });
  document.querySelectorAll('.lr-main-nav-item').forEach(b => {
    const active = b.dataset.lrPane === name;
    b.classList.toggle('active', active);
    if (active) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');
  });
  if (name !== 'library') lrCloseLibraryInspector();
  if (btn && btn.scrollIntoView && window.matchMedia && window.matchMedia('(max-width: 720px)').matches) {
    btn.scrollIntoView({block:'nearest',inline:'nearest'});
  }
}

function lrRender() {
  const grid = document.getElementById('lrGrid');
  /* Keep browsing focused on the selected Qurʾān reciter.
     Duʿāʾ / Reminders are shared library items and remain available
     regardless of which Qurʾān reciter is selected. */
  const base = LR_TRACKS.filter(t => {
    if (_lrFilter === 'quran') return t.cat === 'quran' && t.reciterKey === _lrReciter;
    if (_lrFilter === 'all') return t.cat !== 'quran' || t.reciterKey === _lrReciter;
    return t.cat === _lrFilter;
  });
  _lrFiltered = _lrSearchQuery
    ? base.filter(t => lrFuzzyMatch(t, _lrSearchQuery))
    : base;

  /* Apply surah range filter */
  if (lrCurrentRange !== 'all' && !_lrSearchQuery) {
    const [lo, hi] = lrCurrentRange.split('-').map(Number);
    _lrFiltered = _lrFiltered.filter(t => t.surahNum >= lo && t.surahNum <= hi);
  }
  /* Show range bar only for Quran/All category */
  const _rangeBar = document.getElementById('lrSurahRanges');
  if (_rangeBar) _rangeBar.style.display =
    (!_lrSearchQuery && (_lrFilter === 'quran' || _lrFilter === 'all')) ? 'flex' : 'none';

  const noResult = document.getElementById('lrNoResult');
  if (noResult) noResult.style.display = (_lrFiltered.length === 0 ? 'block' : 'none');

  const totalDisplay = _lrSearchQuery ? LR_TRACKS.length : base.length;
  lrUpdateTrackCount(_lrFiltered.length, totalDisplay);

  document.querySelectorAll('.lr-cat-btn').forEach(btn => {
    btn.style.opacity      = _lrSearchQuery ? '0.45' : '';
    btn.style.pointerEvents = _lrSearchQuery ? 'none' : '';
  });

  const quranMode = (_lrFilter === 'quran');
  if (!_lrFiltered.length) _lrSelectedIdx = -1;
  else if (!_lrFiltered.some(t => LR_TRACKS.indexOf(t) === _lrSelectedIdx)) _lrSelectedIdx = LR_TRACKS.indexOf(_lrFiltered[0]);
  grid.classList.toggle('quran-library-grid', quranMode);
  grid.classList.toggle('library-search-results', !!_lrSearchQuery);

  grid.innerHTML = _lrFiltered.map((t, i) => {
    const globalIdx = LR_TRACKS.indexOf(t);
    const playing = _lrCurrentIdx !== -1 && LR_TRACKS[_lrCurrentIdx]?.id === t.id;
    const selected = _lrSelectedIdx === globalIdx;
    if (t.cat === 'quran' && quranMode) {
      return `
      <div class="lr-track lr-surah-row${playing ? ' playing' : ''}${selected ? ' selected' : ''}"
           id="lrt-${t.id}" role="button" tabindex="0"
           aria-label="${t.title}, ${t.reciter}. ${playing && _lrPlaying ? 'Pause' : 'Play'}"
           onclick="lrNestedSelectTrack(${globalIdx})"
           onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();lrNestedSelectTrack(${globalIdx})}">
        <span class="lr-surah-number">${String(t.surahNum).padStart(3,'0')}</span>
        <div class="lr-track-meta">
          <span class="lr-track-title">${lrHL(t.title)}</span>
          <span class="lr-track-reciter">${lrHL(t.reciter)}</span>
        </div>
        <div class="lr-track-arabic">${lrHL(t.arabic.replace('سُورَةُ ','').replace('سُورَةُ',''))}</div>
        <button class="lr-track-play" type="button" aria-label="${playing && _lrPlaying ? 'Pause' : 'Play'} ${t.title}" onclick="event.stopPropagation();lrPlay(${globalIdx})">
          ${playing && _lrPlaying
            ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/></svg>`
            : `<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 3l14 9-14 9V3z" fill="currentColor"/></svg>`}
        </button>
        <div class="lr-surah-playback">
          <div class="lr-track-progress-wrap" onclick="event.stopPropagation()" onmousedown="lrSeek(event,${globalIdx})" id="lrpw-${t.id}">
            <div class="lr-track-progress-fill" id="lrpf-${t.id}"></div>
          </div>
          <div class="lr-track-time-row">
            <span class="lr-track-time current" id="lrtc-${t.id}">0:00</span>
            <span class="lr-track-time">/</span>
            <span class="lr-track-time" id="lrtd-${t.id}">—</span>
          </div>
        </div>
      </div>`;
    }
    return `
    <div class="lr-track${playing ? ' playing' : ''}${selected ? ' selected' : ''}"
         id="lrt-${t.id}" role="button" tabindex="0" onclick="lrNestedSelectTrack(${globalIdx})"
         onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();lrNestedSelectTrack(${globalIdx})}">
      <div class="lr-track-top">
        <button class="lr-track-play" type="button" aria-label="Play ${t.title}" onclick="event.stopPropagation();lrPlay(${globalIdx})">
          ${playing && _lrPlaying
            ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/></svg>`
            : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 3l14 9-14 9V3z" fill="currentColor"/></svg>`}
        </button>
        <div class="lr-track-meta">
          <span class="lr-track-title">${lrHL(t.title)}</span>
          <span class="lr-track-reciter">${lrHL(t.reciter)}</span>
        </div>
        <span class="lr-track-badge">${lrCatLabel(t.cat)}</span>
      </div>
      <div class="lr-track-arabic">${lrHL(t.arabic)}</div>
      <div class="lr-track-progress-wrap" onclick="event.stopPropagation()" onmousedown="lrSeek(event,${globalIdx})" id="lrpw-${t.id}">
        <div class="lr-track-progress-fill" id="lrpf-${t.id}"></div>
      </div>
      <div class="lr-track-time-row">
        <span class="lr-track-time current" id="lrtc-${t.id}">0:00</span>
        <span class="lr-track-time" id="lrtd-${t.id}">—</span>
      </div>
    </div>`;
  }).join('');

  lrUpdateWorkspaceLabels();
  lrNestedSyncSelection();
  if (_lrFilter === 'quran' && !_lrSearchQuery && !_lrDrawerOpen) lrToggleDrawer(true);
}

function lrCatLabel(cat) {
  return { quran:'Quranic', dua:'Duʿāʾ', nasheed:'Nasheed', lecture:'Reminder' }[cat] || cat;
}

/* ══════════════════════════════════════════════
   COLLAPSIBLE DRAWER
══════════════════════════════════════════════ */
let _lrDrawerOpen = false;

function lrToggleDrawer(forceOpen) {
  const drawer   = document.getElementById('lrDrawer');
  const chevron  = document.getElementById('lrDrawerChevron');
  const toggle   = document.getElementById('lrDrawerToggle');
  _lrDrawerOpen  = (forceOpen !== undefined) ? forceOpen : !_lrDrawerOpen;
  drawer.classList.toggle('open', _lrDrawerOpen);
  chevron.classList.toggle('open', _lrDrawerOpen);
  toggle.setAttribute('aria-expanded', _lrDrawerOpen);
}

/* ══════════════════════════════════════════════
   SEARCH
══════════════════════════════════════════════ */
let _lrSearchQuery = '';

function lrSearch(query) {
  _lrSearchQuery = query.trim().toLowerCase();
  const clearBtn = document.getElementById('lrSearchClear');
  clearBtn.classList.toggle('visible', _lrSearchQuery.length > 0);
  lrRender();
  if (_lrSearchQuery && !_lrDrawerOpen) lrToggleDrawer(true);
}

function lrClearSearch() {
  document.getElementById('lrSearchInput').value = '';
  _lrSearchQuery = '';
  document.getElementById('lrSearchClear').classList.remove('visible');
  /* Restore category buttons */
  document.querySelectorAll('.lr-cat-btn').forEach(btn => {
    btn.style.opacity = '';
    btn.style.pointerEvents = '';
  });
  lrRender();
}

/* Fuzzy / forgiving match — every word in query just needs to appear
   SOMEWHERE in the combined track text. Typos, partial words all work. */
function lrFuzzyMatch(track, query) {
  if (!query) return true;
  const catLabel = {quran:'quranic suras quran',dua:'dua supplication',
                    nasheed:'nasheed',lecture:'reminder lecture'}[track.cat] || track.cat;
  const haystack = [track.surahNum, track.title, track.arabic, catLabel, track.reciter]
    .join(' ').toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g,'')
    .replace(/[^a-z0-9؀-ۿ\s]/g,' ');
  const needle = query.toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g,'')
    .replace(/[^a-z0-9؀-ۿ\s]/g,' ');
  /* every space-separated word must appear somewhere in the haystack */
  return needle.split(/\s+/).filter(Boolean)
    .every(word => haystack.includes(word));
}

/* ── Highlight matched query words in text ──
   Builds a diacritic-aware regex per word so "fatiha" lights up "Fātiḥah",
   "mulk" lights up "Al-Mulk", Arabic script matched verbatim.        */
function lrHL(text) {
  if (!_lrSearchQuery || !text) return text;
  const DIAC = '[\u0300-\u036f\u064b-\u065f]*';
  const words = _lrSearchQuery
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .toLowerCase().split(/\s+/).filter(w => w.length > 0);
  let out = text;
  words.forEach(w => {
    const esc = w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const pat = esc.split('').join(DIAC);
    try {
      out = out.replace(new RegExp('(' + pat + ')', 'gi'),
                        '<mark class="lr-hl">$1</mark>');
    } catch(e) {}
  });
  return out;
}

function lrUpdateTrackCount(visible, total) {
  const el = document.getElementById('lrTrackCount');
  if (!el) return;
  if (_lrSearchQuery) {
    el.textContent = `${visible} result${visible !== 1 ? 's' : ''} across the listening library`;
  } else if (_lrFilter === 'quran') {
    el.textContent = `${visible} of ${total} Surahs · ${LR_RECITERS[_lrReciter]?.label || 'selected reciter'}`;
  } else {
    el.textContent = `${total} track${total !== 1 ? 's' : ''} available`;
  }
}

function lrUpdateWorkspaceLabels() {
  const label = document.getElementById('lrDrawerLabel');
  const heading = document.getElementById('lrLibraryHeading');
  const input = document.getElementById('lrSearchInput');
  const cats = document.querySelectorAll('.lr-cat-btn');
  cats.forEach(btn => btn.setAttribute('aria-selected', btn.classList.contains('active') ? 'true' : 'false'));

  const copy = {
    quran: {label:'Browse 114 Surahs', heading:'The complete Qurʾān, ready to play', placeholder:'Search Surah by name, number or Arabic…'},
    dua: {label:'Browse Duʿāʾ', heading:'Duʿāʾ and selected Qurʾānic listening', placeholder:'Search Duʿāʾ, title, Arabic or reciter…'},
    lecture: {label:'Browse Reminders', heading:'Short reminders for reflection', placeholder:'Search reminders…'},
    all: {label:'Browse Listening Library', heading:'Everything in Listen & Reflect', placeholder:'Search title, Surah, Arabic or reciter…'}
  }[_lrFilter] || {};
  if (label) label.textContent = copy.label || 'Browse Tracks';
  if (heading) heading.textContent = copy.heading || 'Listening Library';
  if (input && !_lrSearchQuery) input.placeholder = copy.placeholder || 'Search the listening library…';
}


/* ── Filter ── */
function lrFilter(cat, btn) {
  _lrFilter = cat;
  _lrSelectedIdx = -1;
  lrCurrentRange = 'all';
  document.querySelectorAll('.lr-range-btn').forEach((b,i) => b.classList.toggle('active', i === 0));
  document.querySelectorAll('.lr-cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  lrRender();
  lrToggleDrawer(true);
}

/* ── Play by index in LR_TRACKS ── */
async function lrPlay(idx) {
  const track = LR_TRACKS[idx];
  if (!track) return;
  _lrSelectedIdx = idx;
  lrNestedSyncSelection();

  if (_lrCurrentIdx === idx) {
    lrToggle(); return;
  }

  const requestToken = ++_lrPlayRequestToken;
  const status = document.getElementById('lrSelectionStatus');
  if (status) { status.textContent = 'Loading recitation…'; status.dataset.state = 'loading'; }

  let resolvedSrc = '';
  try {
    resolvedSrc = await lrResolveTrackSrc(track);
  } catch (error) {
    console.warn('[Tarbiyah] Recitation source unavailable:', error);
    if (requestToken !== _lrPlayRequestToken) return;
    _lrPlaying = false;
    if (status) { status.textContent = 'Audio unavailable — try again'; status.dataset.state = 'error'; }
    lrUpdatePlayBtn(false);
    lrRender();
    if (typeof lrSyncBar === 'function') lrSyncBar();
    return;
  }
  if (requestToken !== _lrPlayRequestToken) return;

  _lrCurrentIdx = idx;
  _lrPlaying    = true;
  if (typeof qpNoteTrack === 'function') qpNoteTrack(track);

  _lrAudio.src = resolvedSrc;
  _lrAudio.volume = (document.getElementById('lrVolSlider')?.value || 80) / 100;
  _lrAudio.load();
  _lrAudio.play().catch(() => {});

  /* Update now-playing banner */
  const np = document.getElementById('lrNowPlaying');
  np.classList.add('active');
  document.getElementById('lrNpTitle').textContent   = track.title;
  document.getElementById('lrNpReciter').textContent = track.reciter;
  /* Arabic badge */
  const _npBadge = document.getElementById('lrNpArabicBadge');
  if (_npBadge) _npBadge.textContent = track.arabic.replace('سُورَةُ ','').split('')[0] || '﷽';

  lrUpdatePlayBtn(true);
  lrRender();
  if (typeof lrSyncBar === 'function') lrSyncBar();

  /* Auto-load ayah translation for Quran tracks */
  _spCurrentAyah = null;
  if (track.cat === 'quran') {
    /* Pre-load ayah data silently — panel stays CLOSED until user taps the button */
    _spAyahActive = false;
    document.getElementById('spAyahPanel')?.classList.remove('visible');
    const _spBtn = document.getElementById('spAyahBtn');
    if (_spBtn) _spBtn.classList.remove('active');
    const _npAP = document.getElementById('lrNpAyahPanel');
    const _npNP = document.getElementById('lrNowPlaying');
    if (_npAP) _npAP.classList.remove('visible');
    if (_npNP) { _npNP.classList.add('no-ayah'); _npNP.classList.remove('has-ayah'); }
    const _npAB = document.getElementById('lrNpAyahBtn');
    if (_npAB) { _npAB.style.display=''; _npAB.classList.remove('active'); }
    spLoadAyahData(track); // silent background pre-load
  } else {
    document.getElementById('spAyahPanel')?.classList.remove('visible');
    const _npAP2 = document.getElementById('lrNpAyahPanel');
    const _npNP2 = document.getElementById('lrNowPlaying');
    if (_npAP2) _npAP2.classList.remove('visible');
    if (_npNP2) { _npNP2.classList.add('no-ayah'); _npNP2.classList.remove('has-ayah'); }
    const _npAB2 = document.getElementById('lrNpAyahBtn');
    if (_npAB2) { _npAB2.style.display='none'; _npAB2.classList.remove('active'); }
    _spVerseTimes = []; _spTranslations = {};
  }
}
function lrToggle() {
  if (_lrCurrentIdx === -1) return;
  if (_lrPlaying) { _lrAudio.pause(); _lrPlaying = false; }
  else            { _lrAudio.play().catch(()=>{}); _lrPlaying = true; }
  lrUpdatePlayBtn(_lrPlaying);
  lrRender();
  if (typeof lrSyncBar === 'function') lrSyncBar();
  lrNestedSyncSelection();
}

function lrPrev() {
  if (_lrCurrentIdx <= 0) lrPlay(LR_TRACKS.length - 1);
  else lrPlay(_lrCurrentIdx - 1);
}
function lrNext() {
  lrPlay((_lrCurrentIdx + 1) % LR_TRACKS.length);
}

function lrSetVol(v) {
  _lrAudio.volume = v / 100;
  /* Update gradient */
  const sl = document.getElementById('lrVolSlider');
  if (sl) sl.style.background = `linear-gradient(90deg, var(--gold) ${v}%, rgba(201,168,76,.15) ${v}%)`;
}

function lrUpdatePlayBtn(playing) {
  const icon = document.getElementById('lrNpPlayIcon');
  if (!icon) return;
  icon.innerHTML = playing
    ? `<rect x="5" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="15" y="4" width="4" height="16" rx="1" fill="currentColor"/>`
    : `<path d="M6 4l13 8-13 8V4z" fill="currentColor"/>`;
}

function lrSeek(e, idx) {
  if (idx !== _lrCurrentIdx) return;
  const bar = document.getElementById(`lrpw-${LR_TRACKS[idx]?.id}`);
  if (!bar || !_lrAudio.duration) return;
  const rect = bar.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  _lrAudio.currentTime = ratio * _lrAudio.duration;
}

/* ── Time updates ── */
_lrAudio.addEventListener('timeupdate', function() {
  const t = LR_TRACKS[_lrCurrentIdx];
  if (!t) return;
  const cur = _lrAudio.currentTime;
  const dur = _lrAudio.duration || 0;
  const pct = dur ? (cur / dur) * 100 : 0;

  const fill = document.getElementById(`lrpf-${t.id}`);
  if (fill) fill.style.width = pct + '%';

  const curEl = document.getElementById(`lrtc-${t.id}`);
  if (curEl) curEl.textContent = lrFmtTime(cur);

  const durEl = document.getElementById(`lrtd-${t.id}`);
  if (durEl && dur) durEl.textContent = lrFmtTime(dur);
});

_lrAudio.addEventListener('ended', function() {
  /* repeat-aware logic handled by sticky player block below */
});

_lrAudio.addEventListener('loadedmetadata', function() {
  const t = LR_TRACKS[_lrCurrentIdx];
  if (!t) return;
  const durEl = document.getElementById(`lrtd-${t.id}`);
  if (durEl) durEl.textContent = lrFmtTime(_lrAudio.duration);
});

function lrFmtTime(s) {
  if (!s || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return m + ':' + String(sec).padStart(2,'0');
}

/* ══ RECITER SWITCHER ══ */
let _lrReciter = 'alafasy';

async function lrSetReciter(key, btn) {
  if (!LR_RECITERS[key]) return;
  const picker = document.getElementById('lrReciterSelect');
  if (picker && picker.value !== key) picker.value = key;
  if (key === _lrReciter) return;

  const selectedBefore = LR_TRACKS[_lrSelectedIdx];
  _lrReciter = key;
  document.querySelectorAll('.lr-reciter-btn').forEach(b => b.classList.remove('active'));
  if (btn?.classList?.contains('lr-reciter-btn')) btn.classList.add('active');

  /* Keep the same selected Surah while changing reciter. */
  if (selectedBefore && selectedBefore.surahNum) {
    const selectedReplacement = LR_TRACKS.find(t =>
      t.surahNum === selectedBefore.surahNum &&
      t.reciterKey === key &&
      t.cat === selectedBefore.cat
    );
    if (selectedReplacement) _lrSelectedIdx = LR_TRACKS.indexOf(selectedReplacement);
  }

  const switchToken = ++_lrReciterSwitchToken;
  const currentBefore = _lrCurrentIdx !== -1 ? LR_TRACKS[_lrCurrentIdx] : null;
  const status = document.getElementById('lrSelectionStatus');

  /* If Qurʾān is currently active, switch the same Surah seamlessly. */
  if (currentBefore?.cat === 'quran') {
    const newTrack = LR_TRACKS.find(t =>
      t.cat === 'quran' &&
      t.surahNum === currentBefore.surahNum &&
      t.reciterKey === key
    );
    if (newTrack) {
      const wasPlaying = _lrPlaying;
      const wasTime = _lrAudio.currentTime || 0;
      if (status) { status.textContent = 'Changing reciter…'; status.dataset.state = 'loading'; }
      try {
        const source = await lrResolveTrackSrc(newTrack);
        if (switchToken !== _lrReciterSwitchToken || key !== _lrReciter) return;
        _lrCurrentIdx = LR_TRACKS.indexOf(newTrack);
        _lrSelectedIdx = _lrCurrentIdx;
        _lrAudio.src = source;
        _lrAudio.load();
        const restore = () => {
          try {
            if (Number.isFinite(_lrAudio.duration) && wasTime > 0) {
              _lrAudio.currentTime = Math.min(wasTime, Math.max(0,_lrAudio.duration-.25));
            }
          } catch (_) {}
          if (wasPlaying) _lrAudio.play().catch(()=>{});
        };
        if (_lrAudio.readyState >= 1) restore();
        else _lrAudio.addEventListener('loadedmetadata',restore,{once:true});
        document.getElementById('lrNpTitle').textContent = newTrack.title;
        document.getElementById('lrNpReciter').textContent = newTrack.reciter;
        if (typeof qpNoteTrack === 'function') qpNoteTrack(newTrack);
        if (typeof lrSyncBar === 'function') lrSyncBar();
        spLoadAyahData(newTrack);
      } catch (error) {
        console.warn('[Tarbiyah] Could not switch reciter:', error);
        if (switchToken === _lrReciterSwitchToken && status) {
          status.textContent = 'Recitation unavailable — choose another reciter';
          status.dataset.state = 'error';
        }
      }
    }
  }

  if (_lrCurrentIdx !== -1 && LR_TRACKS[_lrCurrentIdx]?.reciterKey === key) _lrSelectedIdx = _lrCurrentIdx;
  lrRender();
}


/* ══ Main-player ayah helpers ══ */
function lrNpBuildWordUnits(words) {
  if (!words || !words.length) return;
  /* ── Word-by-word panel ── */
  const c = document.getElementById('lrNpWordUnits');
  if (c) {
    c.style.animation = 'none'; void c.offsetWidth;
    c.style.animation = 'ayahRevealAr .45s cubic-bezier(.2,0,.4,1) both';
    c.innerHTML = words.map((w, i) =>
      `<div class="sp-word-unit" data-wi="${i}">
         <span class="sp-wu-ar">${escapeDisplayText(w.ar)}</span>
         <span class="sp-wu-en">${escapeDisplayText(w.en)}</span>
       </div>`
    ).join('');
    c.scrollLeft = 999999;
  }
  /* ── Ayah-by-Ayah panel: update if visible ── */
  const fullPanel = document.getElementById('lrNpAyahFullPanel');
  if (fullPanel && fullPanel.classList.contains('visible')) {
    const arEl = document.getElementById('lrNpFullAr');
    const enEl = document.getElementById('lrNpFullEn');
    const keyEl = document.getElementById('lrNpFullKey');
    if (arEl) {
      if (keyEl) keyEl.textContent = (typeof _spCurrentAyah !== 'undefined') ? _spCurrentAyah : '';
      arEl.textContent = words.map(w => w.ar).join(' ');
      enEl.textContent = words.map(w => w.en).join(' ');
      [arEl, enEl].forEach(el => { el.style.animation='none'; void el.offsetWidth; el.style.animation=''; });
    }
  }
}

function lrNpScrubTo(pct) {
  if (!_lrAudio || !_lrAudio.duration) return;
  _lrAudio.currentTime = (pct / 100) * _lrAudio.duration;
}

function lrNpToggleAyah() {
  const panel = document.getElementById('lrNpAyahPanel');
  const btn   = document.getElementById('lrNpAyahBtn');
  const card  = document.getElementById('lrNowPlaying');
  if (!panel) return;
  const open = panel.classList.toggle('visible');
  if (btn)  btn.classList.toggle('active', open);
  if (card) { card.classList.toggle('no-ayah', !open); card.classList.toggle('has-ayah', open); }
}


/* ══ Butter-lerp scroll engine ══
   Each panel gets its own animation target.
   Lerp factor 0.072 = very calm, silky deceleration.
   A new target cancels the old one gracefully.        */
const _lrLerpState = {};
let   _lrLerpRAF   = null;

function lrLerpScrollCenter(con, activeEl) {
  if (!con || !activeEl) return;
  const conRect = con.getBoundingClientRect();
  const elRect  = activeEl.getBoundingClientRect();
  /* row-reverse+ltr: word[0] on RIGHT, scrollLeft decreases as verse progresses (Arabic R→L style) */
  const target  = con.scrollLeft
                + (elRect.left  - conRect.left)
                - (conRect.width / 2)
                + (elRect.width / 2);
  _lrLerpState[con.id] = { con, target };
  if (!_lrLerpRAF) _lrLerpRAF = requestAnimationFrame(_lrLerpTick);
}

function _lrLerpTick() {
  let live = false;
  for (const id in _lrLerpState) {
    const { con, target } = _lrLerpState[id];
    const diff = target - con.scrollLeft;
    if (Math.abs(diff) < 0.6) {
      con.scrollLeft = target;
      delete _lrLerpState[id];
    } else {
      con.scrollLeft += diff * 0.038; /* ← loving gentle factor — silky slow deceleration */
      live = true;
    }
  }
  _lrLerpRAF = live ? requestAnimationFrame(_lrLerpTick) : null;
}

/* ══════════════════════════════════════════════
   STICKY BOTTOM PLAYER + REPEAT MODES
   Audio:     download.quranicaudio.com/qdc  (Quran Foundation / EveryAyah network)
   Structure: Quran.com chapter ordering + metadata
══════════════════════════════════════════════ */

/* Repeat state: 'none' | 'one' | 'all' */
/* ── Repeat modes: none → all → one (Apple Music order) ── */
let _lrRepeat = 'none';

/* ── Init ── */
lrRender();
lrRenderRepeatBtn();

/* Render repeat button to match Apple Music visual language */
function lrRenderRepeatBtn() {
  const btn = document.getElementById('spRepeatBtn');
  if (!btn) return;

  if (_lrRepeat === 'none') {
    btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M17 1l4 4-4 4" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M3 11V9a4 4 0 0 1 4-4h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M7 23l-4-4 4-4"  stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M21 13v2a4 4 0 0 1-4 4H3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`;
    btn.style.color   = 'rgba(201,168,76,.3)';
    btn.title = 'Repeat: off';

  } else if (_lrRepeat === 'all') {
    btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M17 1l4 4-4 4" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M3 11V9a4 4 0 0 1 4-4h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M7 23l-4-4 4-4"  stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M21 13v2a4 4 0 0 1-4 4H3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
    btn.style.color = 'var(--gold)';
    btn.title = 'Repeat: all';

  } else {
    /* Repeat One — icon + small "1" badge, Apple-style */
    btn.innerHTML = `<span style="position:relative;display:inline-flex;align-items:center;justify-content:center;">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M17 1l4 4-4 4" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M3 11V9a4 4 0 0 1 4-4h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path d="M7 23l-4-4 4-4"  stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M21 13v2a4 4 0 0 1-4 4H3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <span style="position:absolute;top:-4px;right:-5px;
                   background:var(--gold);color:var(--emerald);
                   font-family:'Cinzel',serif;font-size:.42rem;font-weight:700;
                   width:10px;height:10px;border-radius:50%;
                   display:flex;align-items:center;justify-content:center;
                   line-height:1;letter-spacing:0;">1</span>
    </span>`;
    btn.style.color = 'var(--gold-light)';
    btn.title = 'Repeat: one';
  }
  /* Mirror to main player */
  const _mpRpt = document.getElementById('lrNpRepeatBtn');
  if (_mpRpt) { _mpRpt.innerHTML = btn.innerHTML; _mpRpt.style.color = btn.style.color; _mpRpt.title = btn.title; }
}

function lrCycleRepeat() {
  const modes = ['none','all','one'];
  _lrRepeat = modes[(modes.indexOf(_lrRepeat) + 1) % 3];
  lrRenderRepeatBtn();
}

/* ── Sticky bar show / hide ── */
function lrShowBar() {
  document.getElementById('stickyPlayer').classList.add('visible');
  document.body.classList.add('sp-active');
}
function lrHideBar() {
  _lrPlaying && (_lrAudio.pause(), _lrPlaying = false);
  document.getElementById('stickyPlayer').classList.remove('visible');
  document.body.classList.remove('sp-active');
  lrUpdatePlayBtn(false);
  lrRender();
}

/* ── Sync sticky bar from current track state ── */
function lrSyncBar() {
  const t = LR_TRACKS[_lrCurrentIdx];
  if (!t) return;
  const titleEl   = document.getElementById('spTitleText');
  const reciterEl = document.getElementById('spReciterText');
  const arabicEl  = document.getElementById('spArabicBadge');
  if (titleEl)   titleEl.textContent   = t.title;
  if (reciterEl) reciterEl.textContent = t.reciter;
  if (arabicEl)  arabicEl.textContent  = t.arabic.replace('سُورَةُ ','').split('')[0] || '﷽';
  const _mbBadge = document.getElementById('lrNpArabicBadge');
  if (_mbBadge) _mbBadge.textContent = arabicEl?.textContent || '﷽';
  const npTag = document.getElementById('spNowPlayingTag');
  if (npTag) npTag.style.display = 'flex';

  /* Sync play icon */
  const icon = document.getElementById('spPlayIcon');
  const btn  = document.getElementById('spPlayBtn');
  if (icon) icon.innerHTML = _lrPlaying
    ? '<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>'
    : '<path d="M6 4l13 8-13 8V4z" fill="currentColor"/>';
  if (btn) btn.classList.toggle('playing', _lrPlaying);
  const _mbPlay = document.getElementById('lrNpPlayBtn');
  if (_mbPlay) _mbPlay.classList.toggle('playing', _lrPlaying);
  lrShowBar();
}

/* Scrub from sticky rail */
function lrScrubFromBar(pct) {
  if (!_lrAudio.duration) return;
  _lrAudio.currentTime = (pct / 100) * _lrAudio.duration;
}

/* ── Patch timeupdate to also drive sticky bar ── */
(function patchTimeUpdate() {
  _lrAudio.addEventListener('timeupdate', function() {
    const dur = _lrAudio.duration || 0;
    const cur = _lrAudio.currentTime;
    const pct = dur ? (cur / dur) * 100 : 0;
    const curEl  = document.getElementById('spCurrent');
    const durEl  = document.getElementById('spDuration');
    const fill   = document.getElementById('spRailFill');
    const scrub  = document.getElementById('spRailInput');
    if (curEl)  curEl.textContent  = lrFmtTime(cur);
    if (durEl && dur) durEl.textContent = lrFmtTime(dur);
    if (fill)   fill.style.width   = pct + '%';
    if (scrub)  scrub.value        = pct;
    /* main player scrub + time */
    const _mFill = document.getElementById('lrNpRailFill');
    const _mScr  = document.getElementById('lrNpScrub');
    const _mCur  = document.getElementById('lrNpCurTime');
    const _mDur  = document.getElementById('lrNpDurTime');
    if (_mFill) _mFill.style.width  = pct + '%';
    if (_mScr)  _mScr.value         = pct;
    if (_mCur)  _mCur.textContent   = lrFmtTime(cur);
    if (_mDur && dur) _mDur.textContent = lrFmtTime(dur);
    /* sync vol slider */
    const spVol = document.getElementById('spVolSlider');
    const lrVol = document.getElementById('lrVolSlider');
    if (spVol && lrVol) spVol.value = lrVol.value;
  });
})();

/* ── Patch ended event to respect repeat mode ── */
(function patchEnded() {
  _lrAudio.addEventListener('ended', function lrEndedRepeat() {
    if (_lrRepeat === 'one') {
      /* Repeat One — replay same track */
      _lrAudio.currentTime = 0;
      _lrAudio.play().catch(()=>{});
    } else {
      /* Default + Repeat All — auto-advance to next track.
         At end of filtered list: loop if repeat-all, stop if default. */
      const isLast = (_lrCurrentIdx >= LR_TRACKS.length - 1) ||
        (_lrFiltered.length > 0 &&
         LR_TRACKS.indexOf(_lrFiltered[_lrFiltered.length - 1]) === _lrCurrentIdx);

      if (isLast && _lrRepeat !== 'all') {
        /* End of list, no loop — stop gracefully */
        _lrPlaying = false;
        lrUpdatePlayBtn(false);
        lrSyncBar();
        lrRender();
      } else {
        /* Auto-play next */
        lrNext();
      }
    }
  });
})();


/* ══════════════════════════════════════════════
   AYAH WORD-BY-WORD SYNC
   Word data  : api.quran.com/v4  (words=true, text_uthmani + translation)
   Timing     : api.qurancdn.com  (verse_timings + word segments, ms-accurate)
   Layout     : Quran.com paired-unit style — Arabic word above its English
══════════════════════════════════════════════ */

const QDC_RECITER_IDS = Object.fromEntries(Object.entries(LR_RECITERS).map(([key,value]) => [key,value.quranComId]));

const _vtCache = {};  /* verse timings  — key: "surahNum-reciterKey" */
const _trCache = {};  /* word data      — key: surahNum */

let _spAyahActive  = false;
let _spCurrentAyah = null;
let _spVerseTimes  = [];
/* _trCache[n] = { "1:1": [{ar, en}, ...], "1:2": [...], ... } */

/* ── Toggle panel ── */
function spToggleAyah() {
  _spAyahActive = !_spAyahActive;
  document.getElementById('spAyahPanel').classList.toggle('visible', _spAyahActive);
  const btn = document.getElementById('spAyahBtn');
  if (btn) btn.classList.toggle('active', _spAyahActive);
  if (_spAyahActive && !_spVerseTimes.length && _lrCurrentIdx !== -1) {
    const t = LR_TRACKS[_lrCurrentIdx];
    if (t && t.cat === 'quran') spLoadAyahData(t);
  }
}

/* ── Fetch word data + timing for a track ── */
async function spLoadAyahData(track) {
  if (!track || track.cat !== 'quran') {
    _spVerseTimes = [];
    document.getElementById('spWordUnits').innerHTML =
      '<div class="sp-word-unit"><span class="sp-wu-ar" style="font-size:.9rem;opacity:.4">Quranic verses only</span></div>';
    return;
  }
  const surah = track.surahNum;
  const rkey  = track.reciterKey;
  const tKey  = surah + '-' + rkey;
  const rid   = QDC_RECITER_IDS[rkey] || 7;

  /* Loading state */
  document.getElementById('spWordUnits').innerHTML =
    '<div class="sp-word-unit"><span class="sp-wu-en loading">Loading…</span></div>';

  try {
    /* 1. Verse timings with word segments */
    if (!_vtCache[tKey]) {
      let timings = [];
      try {
        const r = await fetch(
          `https://api.quran.com/api/v4/chapter_recitations/${rid}/${surah}?segments=true`,
          { headers:{ 'Accept':'application/json' }, referrerPolicy:'no-referrer' }
        );
        if (r.ok) {
          const d = await r.json();
          timings = d.audio_file?.timestamps || [];
          const source = d.audio_file?.audio_url || d.audio_file?.url;
          if (source && !track.src) track.src = source;
        }
      } catch (_) {}
      /* Legacy QDC fallback for older resources if the chapter endpoint has no segments. */
      if (!timings.length) {
        const r = await fetch(
          `https://api.qurancdn.com/api/qdc/audio/reciters/${rid}/audio_files?chapter=${surah}&segments=true`
        );
        if (r.ok) {
          const d = await r.json();
          timings = d.audio_files?.[0]?.verse_timings || [];
        }
      }
      _vtCache[tKey] = timings;
    }
    _spVerseTimes = _vtCache[tKey];

    /* 2. Word-by-word data (Arabic + English per word) */
    if (!_trCache[surah]) {
      let all = {}, page = 1;
      while (true) {
        const r = await fetch(
          `https://api.quran.com/api/v4/verses/by_chapter/${surah}` +
          `?words=true&word_fields=text_uthmani,translation&language=en&per_page=300&page=${page}`
        );
        const d = await r.json();
        (d.verses || []).forEach(v => {
          all[v.verse_key] = (v.words || [])
            .filter(w => w.char_type_name === 'word')
            .map(w => ({ ar: w.text_uthmani || '', en: w.translation?.text || '' }));
        });
        if (!d.pagination?.next_page) break;
        page++;
      }
      _trCache[surah] = all;
    }
  } catch(e) {
    console.warn('[Tarbiyah] Ayah data fetch failed:', e);
    document.getElementById('spWordUnits').innerHTML =
      '<div class="sp-word-unit"><span class="sp-wu-en" style="opacity:.4">Unavailable — check connection</span></div>';
  }
}

/* ── Build word-unit DOM for a verse ── */
function spBuildWordUnits(words) {
  if (!words || !words.length) return;
  const container = document.getElementById('spWordUnits');
  if (!container) return;
  container.style.animation = 'none';
  void container.offsetWidth;
  container.style.animation = 'ayahRevealAr .45s cubic-bezier(.2,0,.4,1) both';
  const html = words.map((w, i) =>
    `<div class="sp-word-unit" data-wi="${i}">
       <span class="sp-wu-ar">${escapeDisplayText(w.ar)}</span>
       <span class="sp-wu-en">${escapeDisplayText(w.en)}</span>
     </div>`
  ).join('');
  container.innerHTML = html;
  /* row-reverse+ltr: word[0] is on RIGHT → scroll to right end */
  container.scrollLeft = 999999;
}

/* ── Highlight word by index ── */
function spSetActiveWord(idx) {
  document.querySelectorAll('.sp-word-unit').forEach(el => {
    const wi = +el.dataset.wi;
    el.classList.toggle('sp-word-active', wi === idx);
    el.classList.toggle('sp-word-done',   wi <  idx);
  });
  /* Butter-lerp: smoothly center active word in both panels */
  ['spWordUnits', 'lrNpWordUnits'].forEach(cid => {
    const con = document.getElementById(cid);
    if (!con) return;
    const active = con.querySelector('.sp-word-active');
    if (!active) return;
    lrLerpScrollCenter(con, active);
  });
}

/* ── timeupdate handler ── */
function spUpdateAyah() {
  /* Run if EITHER the sticky bar panel OR the main player panel is open */
  const _lrNpPanelOpen = document.getElementById('lrNpAyahPanel')?.classList.contains('visible')
                       || document.getElementById('lrNpAyahFullPanel')?.classList.contains('visible');
  if ((!_spAyahActive && !_lrNpPanelOpen) || !_spVerseTimes.length) return;
  const ms = _lrAudio.currentTime * 1000;

  /* Find current verse */
  let cur = _spVerseTimes[0];
  for (const vt of _spVerseTimes) {
    if (ms >= vt.timestamp_from) cur = vt; else break;
  }
  if (!cur) return;

  /* Progress bar */
  const dur = cur.timestamp_to - cur.timestamp_from;
  const pct = Math.min(100, ((ms - cur.timestamp_from) / dur) * 100);
  const pb  = document.getElementById('spAyahProgress');
  if (pb) pb.style.width = pct + '%';
  const _mpPb = document.getElementById('lrNpAyahProgress');
  if (_mpPb) _mpPb.style.width = pct + '%';

  /* New verse → rebuild word units */
  if (cur.verse_key !== _spCurrentAyah) {
    _spCurrentAyah = cur.verse_key;
    const keyEl = document.getElementById('spAyahKey');
    if (keyEl) keyEl.textContent = cur.verse_key;
    const _mpKey = document.getElementById('lrNpAyahKey');
    if (_mpKey) _mpKey.textContent = cur.verse_key;
    const words = _trCache[LR_TRACKS[_lrCurrentIdx]?.surahNum]?.[cur.verse_key];
    spBuildWordUnits(words);
    lrNpBuildWordUnits(words);
    if (pb) pb.style.width = '0%';
    if (_mpPb) _mpPb.style.width = '0%';
  }

  /* Word-level highlight via segments */
  const segs = (cur.segments || []).filter(s => s.length === 3);
  if (!segs.length) return;
  let wordIdx = -1;
  for (const s of segs) {
    if (ms >= s[1]) wordIdx = s[0] - 1; /* 1-indexed → 0-indexed */
    else break;
  }
  spSetActiveWord(wordIdx);
}

_lrAudio.addEventListener('timeupdate', spUpdateAyah);

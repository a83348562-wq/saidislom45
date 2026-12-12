// hudud: nom, devor, pol, tuman, nur
const THEMES=[['Ancient Temple',0x8a7a55,0x4a4030,0x1b1408,0xffb347],['Dark Dungeon',0x4a4a55,0x25252c,0x05050a,0xff8833],['Ice Maze',0x9fd4ee,0x56788c,0x1a3448,0x8fe4ff],['Lava Cavern',0x5a2a20,0x2c120c,0x2a0800,0xff5522],['Forest Ruins',0x4d6b3c,0x2f3d22,0x0c1c0c,0xc9ff8a],['Crystal Cave',0x5b4a9e,0x241c48,0x120830,0xc08bff],['Abandoned Castle',0x77706a,0x38332f,0x100c10,0xffd9a0],['Shadow Realm',0x231a33,0x0e0a16,0x02000a,0x7744ff]];
// nom, hp, tezlik, zarar, ko‘rish, shakl (h odam, s o‘rgimchak, g golem, p arvoh), rang
const FOES=[['Shadow Walker',40,2.6,8,14,'h',0x222233],['Stone Guardian',90,1.6,14,10,'g',0x8a8a80],['Cave Spider',30,3.6,6,12,'s',0x3a2418],['Dark Knight',80,2.3,13,13,'h',0x333a55],['Lava Beast',100,2,16,12,'g',0xdd4411],['Ice Monster',85,2.1,12,12,'g',0x88ddff],['Phantom',45,3,9,18,'p',0xbbccff],['Maze Hunter',60,3.3,11,22,'h',0x6b1d1d],['Crystal Golem',130,1.7,18,11,'g',0xaa66ff],['Final Guardian',160,2.4,20,16,'h',0xd4a63a]];
const BOSSES=['The Stone King','Fire Dragon','Ice Titan','Shadow Lord','The Maze Master'];
// nom, narx, zarar, masofa, kutish, rang, ta’sir
const WEAPONS=[['Iron Sword',0,18,2.8,.5,0xc8d0d8,''],['Shadow Dagger',300,14,2.2,.25,0x553388,'crit'],['Fire Sword',600,26,2.9,.55,0xff6622,'burn'],['Ice Sword',600,23,2.9,.55,0x88ddff,'slow'],['Crossbow',900,30,10,.9,0x8a5a30,''],['Magic Staff',1400,34,9,.8,0xc08bff,'burn'],['Crystal Hammer',2000,55,3,1.1,0x5ad1ff,'slow'],['Legendary Blade',4000,65,3.3,.45,0xffd700,'crit']];
const ARMOR=[['Kiyim',0,0],['Charm zirh',250,3],['Po‘lat zirh',900,7],['Ajdar zirhi',2500,12]];
// nom, narx, energiya, kutish, davomiyligi
const ABIL=[['Speed Boost',0,30,10,5],['Shield',500,40,15,5],['Night Vision',350,25,12,10],['Invisibility',900,50,20,6],['Teleport',800,45,12,0],['Enemy Detection',400,20,10,8]];
const SKINS=[['Sayohatchi',0,0x2d6cb5],['Qizil',150,0xb3352e],['O‘rmon',150,0x2e7d46],['Soya',400,0x1a1a22],['Oltin',1500,0xd4a63a]];
const POTIONS={hp:['Hayot dorisi',60],en:['Energiya dorisi',50],bat:['Fonar batareyasi',40],key:['Kalit',200]};
const UPS=['Health','Speed','Stamina','Defense','Attack','Jump','Ability'];
const STORY=['Siz yo‘qolgan sivilizatsiya qurgan labirint og‘zida turibsiz. Devordagi yozuv: “Kuchni izlagan qaytmaydi”.','Qadimiy kitobda yozilishicha, labirint har kirgan odam uchun o‘zini qayta quradi.','Me’morlar o‘z yaratganidan qo‘rqib, markazga besh qo‘riqchi qo‘yishgan.','Soya olamida ularning ovozlari hali eshitiladi: kuch bu xotira.','Yakuniy sir: labirint ustasi siz kabi bir sayohatchi edi. Endi tanlov sizniki.'];

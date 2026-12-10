// Chuqur savollar: "qanday ishlaydi", "usiz qanday yoziladi", "qadam-baqadam".
// Format: [mavzuId, qo'shimchami (1 = materialda yo'q, lekin bilish shart), "savol", ["qadam 1", "qadam 2", ...], `kod`, "tuzoq / eslatma"]
// Yangi savolni ro'yxat oxiriga qo'shing (tartib o'zgarsa, saqlangan belgilar adashadi).
// Qadamlar ichida `backtick` bilan yozilgan matn kod ko'rinishida chiqadi.

window.DEEP = [
// ---------- 1. O'rnatish va muhit ----------
[1, 0, "Terminalda `java Main` yozib Enter bossangiz, JVM ichida qadam-baqadam nima sodir bo'ladi?", [
  "JVM jarayoni ishga tushadi va heap, stack, metaspace uchun xotira ajratadi.",
  "Loading: Application ClassLoader `Main.class` faylini classpath'dan topib, bytecode'ni o'qiydi. `String`, `Object` kabi asosiy class'larni Bootstrap ClassLoader avvalroq yuklagan bo'ladi.",
  "Verification: bytecode tekshiriladi (stack buzilmaydimi, turlar to'g'rimi). Buzilgan .class ishga tushmaydi.",
  "Preparation: static field'larga joy ajratilib, ularga default qiymat beriladi (0, null, false).",
  "Initialization: static field'larning haqiqiy qiymatlari yoziladi va `static { }` bloklari yozilish tartibida bajariladi.",
  "JVM `public static void main(String[])` metodini topib, main thread'da chaqiradi.",
  "Bytecode avval interpreter orqali bajariladi; ko'p chaqiriladigan metodlarni JIT mashina kodiga kompilyatsiya qiladi."
], `class Main {
  static int x = init();            // Initialization bosqichida
  static { System.out.println("static blok"); }
  static int init() { System.out.println("init()"); return 5; }
  public static void main(String[] a) { System.out.println("main " + x); }
}
// Chiqish: init()  ->  static blok  ->  main 5`, "Class faqat birinchi marta kerak bo'lganda yuklanadi (lazy loading). Ishlatilmagan class'ning static bloki hech qachon ishlamaydi."],
[1, 0, "`package uz.app;` yozilgan Main.java'ni terminalda qanday kompilyatsiya qilib ishga tushirasiz? \"Could not find or load main class\" xatosi nega chiqadi?", [
  "Package papka tuzilishiga mos bo'lishi kerak: `src/uz/app/Main.java`.",
  "Kompilyatsiya: `javac -d out src/uz/app/Main.java`. `-d out` chiqishni `out/uz/app/Main.class` ga, ya'ni package papkalari bilan joylaydi.",
  "Ishga tushirish: `java -cp out uz.app.Main`. Bu yerda fayl yo'li emas, class'ning to'liq nomi (package + nom) yoziladi.",
  "Xato sabablari: `java Main` deb package'siz nom yozilgan; classpath (`-cp`) noto'g'ri; .class fayl package papkasida emas; yoki `java uz/app/Main.class` deb .class qo'shimchasi yozilgan."
], `// Papkalar:
// src/uz/app/Main.java
javac -d out src/uz/app/Main.java
java -cp out uz.app.Main`, "IntelliJ bularni o'zi qiladi, lekin intervyuda va serverda terminal orqali bilish shart."],
[1, 1, "Classpath nima va JVM class'ni qanday qidiradi?", [
  "Classpath: .class fayllar va .jar'lar qidiriladigan papkalar ro'yxati.",
  "Uni `-cp` (yoki `-classpath`) bilan beriladi. Berilmasa, joriy papka (.) olinadi.",
  "JVM `uz.app.Main` ni qidirganda har bir classpath elementida `uz/app/Main.class` yo'lini birma-bir tekshiradi; birinchi topilgani ishlatiladi.",
  "Windows'da elementlar `;` bilan, Linux/Mac'da `:` bilan ajratiladi."
], `java -cp "out;lib/gson.jar" uz.app.Main      // Windows
java -cp "out:lib/gson.jar" uz.app.Main      // Linux / Mac`, "Bir xil class ikki joyda bo'lsa, classpath'da birinchi turgani ishlatiladi. Kutubxona versiyalari to'qnashishining sabablaridan biri shu."],
[1, 1, "Ishga tushadigan .jar fayl qanday yaratiladi va `java -jar` uni qanday ishga tushiradi?", [
  "JAR — ichida .class fayllar va `META-INF/MANIFEST.MF` bo'lgan zip arxiv.",
  "Manifest'dagi `Main-Class:` qatori qaysi class'ning main metodi ishlashini aytadi.",
  "`jar cfe app.jar uz.app.Main -C out .` — c: yaratish, f: fayl nomi, e: entry point (Main-Class).",
  "`java -jar app.jar` manifest'ni o'qib, Main-Class'ni ishga tushiradi. Bunda `-cp` e'tiborga olinmaydi; tashqi kutubxonalar manifest'dagi `Class-Path:` orqali beriladi."
], `javac -d out src/uz/app/Main.java
jar cfe app.jar uz.app.Main -C out .
java -jar app.jar`, "Real loyihalarda buni Maven/Gradle qiladi (mvn package), lekin ichida xuddi shu narsa sodir bo'ladi."],
[1, 1, "JAVA_HOME va PATH nima, ular qanday farq qiladi?", [
  "PATH — terminal buyruqlarni (java, javac) qidiradigan papkalar ro'yxati. `java` ishlashi uchun `%JAVA_HOME%\\bin` PATH'da bo'lishi kerak.",
  "JAVA_HOME — JDK o'rnatilgan papka. Uni Maven, Gradle, IntelliJ, Tomcat kabi vositalar qaysi JDK'ni ishlatishni bilish uchun o'qiydi.",
  "Bir nechta JDK o'rnatilgan bo'lsa, PATH'da birinchi turgani ishlaydi. `java -version` va `where java` (Windows) / `which java` bilan tekshiriladi."
], `echo %JAVA_HOME%     (Windows cmd)
java -version
where java`, "\"javac is not recognized\" xatosi: PATH'da JRE turibdi yoki JDK'ning bin papkasi qo'shilmagan."],

// ---------- 2. Turlar ----------
[2, 0, "Nega `0.1 + 0.2 == 0.3` false? Ikki double'ni qanday to'g'ri taqqoslaysiz?", [
  "double IEEE 754 standartida ikkilik kasr sifatida saqlanadi. 0.1 ikkilikda cheksiz takrorlanuvchi kasr (0.000110011...), shuning uchun yaxlitlangan holda saqlanadi.",
  "0.1 va 0.2 ning yaxlitlash xatolari qo'shilib, natija 0.30000000000000004 bo'ladi.",
  "To'g'ri usul: farqni kichik son (epsilon) bilan taqqoslash: `Math.abs(a - b) < 1e-9`.",
  "Aniqlik muhim bo'lsa (pul), double emas, BigDecimal yoki butun son (tiyin) ishlatiladi."
], `double a = 0.1 + 0.2;
System.out.println(a == 0.3);                    // false
System.out.println(Math.abs(a - 0.3) < 1e-9);    // true

long tiyin = 10 + 20;     // pulni tiyinda saqlash`, "float/double'ni hech qachon == bilan taqqoslamang va pul uchun ishlatmang."],
[2, 0, "`byte a = 10, b = 20; byte c = a + b;` nega kompilyatsiya bo'lmaydi? `byte c = 10 + 20;` esa nega bo'ladi?", [
  "Numeric promotion qoidasi: arifmetik amalda byte, short va char avval int'ga aylantiriladi. `a + b` ning turi int.",
  "int'ni byte'ga yashirin aylantirish (narrowing) mumkin emas, chunki qiymat sig'masligi mumkin. Shuning uchun xato.",
  "`10 + 20` esa compile-time constant: kompilyator 30 ni oldindan hisoblaydi va u byte'ga sig'ishini biladi. Shuning uchun ruxsat beradi.",
  "Yechim: `byte c = (byte) (a + b);` yoki `final byte a = 10, b = 20;` (ikkalasi ham konstanta bo'ladi)."
], `byte a = 10, b = 20;
// byte c = a + b;          // XATO: int -> byte
byte c = (byte) (a + b);   // OK
a += b;                    // OK: += yashirin cast qiladi`, "Qoida: ifodada long bo'lsa natija long; float bo'lsa float; double bo'lsa double; aks holda kamida int."],
[2, 0, "char'dan raqam qiymatini va harfning alifbodagi o'rnini qanday olasiz? Ichkarida nima bo'ladi?", [
  "char ichida 16 bitli Unicode kodi saqlanadi: '0' = 48, 'A' = 65, 'a' = 97.",
  "Raqam qiymati: `c - '0'`. Masalan `'7' - '0'` = 55 - 48 = 7.",
  "Harf o'rni: `c - 'a'` ('c' → 2). Bu int[26] massivida harflarni sanashda ko'p ishlatiladi.",
  "Teskari: `(char) ('a' + 2)` → 'c'. Cast kerak, chunki natija int.",
  "Kutubxona usuli: `Character.getNumericValue(c)`, `Character.isDigit(c)`, `Character.isLetter(c)`."
], `String s = "a3b";
int sum = 0;
for (char c : s.toCharArray())
  if (Character.isDigit(c)) sum += c - '0';
System.out.println(sum);   // 3`, "`(int) '7'` → 55 bo'ladi, 7 emas. Raqam qiymati uchun albatta `- '0'` qiling."],
[2, 1, "`int x = 010;` nima uchun 8 ga teng? Java'da sonni yozishning qanday shakllari bor?", [
  "0 bilan boshlangan butun literal sakkizlik (octal) son: 010 = 1·8 + 0 = 8.",
  "`0x` — o'n oltilik: `0x1F` = 31. `0b` — ikkilik: `0b1010` = 10.",
  "`_` ajratuvchi o'qishni osonlashtiradi: `1_000_000`. Raqamlar orasida bo'lishi kerak.",
  "Suffikslar: `L` long, `f` float, `d` double."
], `System.out.println(010);        // 8
System.out.println(0x1F);       // 31
System.out.println(0b1010);     // 10
long big = 3_000_000_000L;`, "Telefon kodi yoki pochta indeksini int'ga 0 bilan yozish xato natija beradi. Bunday ma'lumotlar String bo'lishi kerak."],
[2, 1, "Integer overflow'ni qanday aniqlaysiz?", [
  "Odatiy `+` toshib ketsa xato bermaydi, jim aylanib ketadi.",
  "`Math.addExact(a, b)`, `multiplyExact`, `subtractExact`, `toIntExact` overflow bo'lsa ArithmeticException tashlaydi.",
  "Qo'lda tekshirish: `a > Integer.MAX_VALUE - b` (a, b musbat bo'lsa).",
  "Kattaroq son kerak bo'lsa long, undan ham katta bo'lsa BigInteger."
], `int a = Integer.MAX_VALUE;
System.out.println(a + 1);                 // -2147483648 (jim)
System.out.println(Math.addExact(a, 1));   // ArithmeticException`, "Massiv o'rtasini topishda `(low + high) / 2` ham overflow beradi. To'g'risi: `low + (high - low) / 2`."],

// ---------- 3. Operatorlar ----------
[3, 0, "`x++` va `++x` ichkarida qanday ishlaydi? `x = x++;` dan keyin x nimaga teng?", [
  "`x++`: eski qiymat vaqtinchalik joyga olinadi, x bittaga oshiriladi, ifoda natijasi sifatida eski qiymat qaytadi.",
  "`++x`: avval x oshiriladi, ifoda natijasi yangi qiymat.",
  "`x = x++;` (x = 5): (1) temp = 5; (2) x = 6; (3) o'ng tomon natijasi temp = 5; (4) x = 5 qilib yoziladi. Natija: x 5 ligicha qoladi.",
  "Shuning uchun bitta ifodada bir o'zgaruvchini bir necha marta ++ qilish kodni chalkashtiradi."
], `int x = 5;
x = x++;
System.out.println(x);   // 5

// x++ ning ekvivalenti:
int temp = x;
x = x + 1;
// ifoda qiymati: temp`, "Sikllarda `i++` va `++i` farqsiz, chunki natija ishlatilmaydi. Farq faqat qiymat ishlatilganda ko'rinadi."],
[3, 0, "Short-circuit (`&&`, `||`) qanday ishlaydi? `&` bilan almashtirilsa qayerda NPE chiqadi?", [
  "`A && B`: avval A hisoblanadi; A false bo'lsa natija false va B umuman bajarilmaydi.",
  "`A || B`: A true bo'lsa B bajarilmaydi.",
  "Shuning uchun null tekshiruvi chapda turadi: `s != null && s.length() > 0`. s null bo'lsa o'ng tomonga o'tilmaydi.",
  "`&` va `|` ikkala tomonni har doim hisoblaydi: `s != null & s.length() > 0` s null bo'lganda NPE beradi.",
  "Yon ta'sirli ifodalar (`i++`, metod chaqiruvi) o'ng tomonda bo'lsa, ular bajarilmay qolishi mumkin."
], `String s = null;
if (s != null && s.length() > 0) { }   // xavfsiz
if (s != null &  s.length() > 0) { }   // NullPointerException

int i = 0;
if (false && i++ > 0) { }
System.out.println(i);                  // 0`, "Tartib muhim: arzon yoki null tekshiruvchi shartni chapga qo'ying."],
[3, 0, "Operator ustuvorligi: `a + b * c > d && !e || f` qanday tartibda hisoblanadi?", [
  "Ustuvorlik (yuqoridan pastga): `++ --` (postfiks) → `++ -- ! ~` (unary) → `* / %` → `+ -` → `<< >> >>>` → `< > <= >= instanceof` → `== !=` → `&` → `^` → `|` → `&&` → `||` → `?:` → `= += ...`.",
  "Ifoda bunday guruhlanadi: `(((a + (b * c)) > d) && (!e)) || f`.",
  "Avval `b * c`, keyin `+`, keyin `>`, keyin `!e`, keyin `&&`, eng oxirida `||`.",
  "Amaliy qoida: shubha bo'lsa qavs qo'ying, kod o'qiladigan bo'ladi."
], `int a = 1, b = 2, c = 3, d = 5;
boolean e = false, f = false;
System.out.println(a + b * c > d && !e || f);  // 7 > 5 && true || false -> true`, "`&&` `||` dan kuchliroq: `a || b && c` = `a || (b && c)`."],
[3, 1, "Bitwise amallar bilan: sonning juftligini, 2 ning darajasi ekanini qanday tekshirasiz? `>>` va `>>>` farqi nima?", [
  "Juftlik: oxirgi bit 0 bo'lsa juft: `(n & 1) == 0`. Bu manfiy sonlarda ham to'g'ri ishlaydi, `n % 2 == 1` esa manfiy toq sonda xato beradi (-3 % 2 = -1).",
  "2 ning darajasi: bunday sonda faqat bitta bit 1. `n - 1` shu bitni 0 qilib, pastdagilarni 1 qiladi, shuning uchun `n > 0 && (n & (n - 1)) == 0`.",
  "`n << k` = n·2^k, `n >> k` = n / 2^k (ishora saqlanadi).",
  "`>>` chapdan ishora biti bilan to'ldiradi (manfiy son manfiyligicha qoladi). `>>>` doim 0 bilan to'ldiradi (manfiy son katta musbatga aylanadi)."
], `int n = 16;
System.out.println((n & 1) == 0);               // true: juft
System.out.println((n & (n - 1)) == 0);         // true: 2^4
System.out.println(-8 >> 1);                    // -4
System.out.println(-8 >>> 28);                  // 15`, "HashMap ichida `(n - 1) & hash` aynan shu bit hiylasi bilan indeks hisoblaydi (26-mavzu)."],
[3, 1, "Ikki o'zgaruvchini uchinchi o'zgaruvchisiz qanday almashtirasiz va nega amalda bunday qilinmaydi?", [
  "Arifmetika: `a = a + b; b = a - b; a = a - b;`. Ammo katta sonlarda overflow bo'lishi mumkin (natija baribir to'g'ri chiqadi, lekin chalkash).",
  "XOR: `a ^= b; b ^= a; a ^= b;`. Bunda `x ^ x = 0` va `x ^ 0 = x` xossalaridan foydalaniladi.",
  "Tuzoq: agar a va b bitta xotira joyi bo'lsa (masalan `arr[i]` va `arr[j]`, i == j), XOR qiymatni 0 qilib yuboradi.",
  "Amalda temp o'zgaruvchi ishlatiladi: u tushunarli va JIT uni baribir optimallashtiradi."
], `int a = 3, b = 7;
a ^= b; b ^= a; a ^= b;
System.out.println(a + " " + b);   // 7 3`, "Bu intervyu savoli. Kodda esa doim `int t = a; a = b; b = t;` yozing."],

// ---------- 4. Control flow ----------
[4, 0, "`for (init; shart; update)` sikli qadam-baqadam qanday bajariladi? Uni while bilan qanday yozasiz?", [
  "init bir marta bajariladi.",
  "shart tekshiriladi; false bo'lsa sikl tugaydi.",
  "tana bajariladi.",
  "update bajariladi va 2-qadamga qaytiladi.",
  "`continue` tananing qolganini o'tkazib yuboradi, lekin update baribir bajariladi. while'da esa continue update'ni ham o'tkazib yuborishi mumkin, bu cheksiz siklga olib keladi."
], `for (int i = 0; i < 3; i++) { System.out.print(i); }

// while ekvivalenti:
{
  int i = 0;
  while (i < 3) {
    System.out.print(i);
    i++;
  }
}`, "for'dagi i faqat sikl ichida ko'rinadi. while versiyasida shuning uchun tashqi { } blok qo'yildi."],
[4, 0, "for-each (`for (String s : list)`) ichkarida nimaga aylanadi? Unda nega element o'chirib bo'lmaydi?", [
  "Massiv uchun kompilyator oddiy indeksli siklga aylantiradi: `for (int i = 0; i < arr.length; i++) { T x = arr[i]; ... }`.",
  "Iterable (List, Set) uchun Iterator'ga aylantiradi: `Iterator<T> it = list.iterator(); while (it.hasNext()) { T x = it.next(); ... }`.",
  "Sikl ichida `list.remove(x)` chaqirilsa, ro'yxatning modCount'i oshadi, lekin iterator buni bilmaydi.",
  "Keyingi `it.next()` modCount va expectedModCount'ni taqqoslaydi; mos kelmasa ConcurrentModificationException tashlaydi.",
  "To'g'ri yo'l: iteratorni qo'lda olib `it.remove()` chaqirish yoki `list.removeIf(...)`."
], `for (String s : list) { ... }

// kompilyator yozadigan kod:
for (Iterator<String> it = list.iterator(); it.hasNext(); ) {
  String s = it.next();
  ...
}`, "for-each'da indeks yo'q va elementni almashtirib bo'lmaydi (s = \"x\" faqat lokal o'zgaruvchini o'zgartiradi)."],
[4, 0, "`switch` String bilan qanday ishlaydi (ichkarida)?", [
  "Kompilyator String switch'ni ikki bosqichga ajratadi.",
  "1-bosqich: `s.hashCode()` bo'yicha int switch qilinadi (int switch tez, jadval orqali ishlaydi).",
  "Hash bir xil bo'lgan turli satrlar bo'lishi mumkin, shuning uchun mos case ichida `s.equals(\"...\")` bilan aniq tekshiriladi.",
  "2-bosqich: topilgan indeks bo'yicha ikkinchi switch asl case kodini bajaradi.",
  "Shuning uchun s null bo'lsa, `hashCode()` chaqiruvi NullPointerException beradi."
], `switch (cmd) {          // cmd null bo'lsa -> NPE
  case "start" -> run();
  case "stop"  -> halt();
  default      -> help();
}`, "Java 21 dagi pattern-matching switch'da `case null ->` yozish mumkin."],
[4, 0, "Labeled break'siz ikki ichma-ich sikldan qanday chiqasiz? Qaysi usul yaxshiroq?", [
  "1-usul: label: `outer: for (...) { for (...) { if (topildi) break outer; } }`.",
  "2-usul: flag o'zgaruvchi: ichki siklda `found = true; break;`, tashqi siklda `if (found) break;`.",
  "3-usul (eng toza): ikki siklni alohida metodga olib, topilganda `return` qilish.",
  "Metodga ajratish kodni o'qiladigan va test qilinadigan qiladi, shuning uchun amalda ko'pincha shu tanlanadi."
], `static int[] find(int[][] m, int t) {
  for (int i = 0; i < m.length; i++)
    for (int j = 0; j < m[i].length; j++)
      if (m[i][j] == t) return new int[]{i, j};   // ikkala sikldan chiqadi
  return null;
}`, "`continue outer;` ham bor: tashqi siklning keyingi iteratsiyasiga o'tadi."],
[4, 1, "Java 21 pattern matching switch: tur bo'yicha switch qanday yoziladi va eski if-instanceof zanjiridan nima farqi bor?", [
  "case'da tur va o'zgaruvchi yoziladi: `case Circle c -> ...`. Tekshirish va cast bitta qadamda bo'ladi.",
  "`when` bilan qo'shimcha shart: `case Integer i when i > 0 -> ...`.",
  "`case null ->` null'ni alohida ushlaydi.",
  "Sealed tur bilan ishlatilsa, kompilyator barcha holatlar yozilganini tekshiradi va default kerak bo'lmaydi.",
  "Case'lar yuqoridan pastga tekshiriladi. Umumiyroq tur (`case Object o`) aniqroqdan oldin tursa, kompilyatsiya xatosi."
], `static String describe(Object o) {
  return switch (o) {
    case null                   -> "null";
    case Integer i when i > 0   -> "musbat son " + i;
    case Integer i              -> "son " + i;
    case String s               -> "matn, uzunligi " + s.length();
    default                     -> "boshqa";
  };
}`, "Java 17 da bu preview edi, Java 21 da rasmiy."],

// ---------- 5. Metodlar ----------
[5, 0, "Metod chaqirilganda stack'da nima sodir bo'ladi? `factorial(3)` misolida ko'rsating.", [
  "Har bir chaqiruv uchun stack'da yangi frame ochiladi. Unda parametrlar, lokal o'zgaruvchilar va qaytish manzili saqlanadi.",
  "`factorial(3)` → frame [n=3] ochiladi, u `factorial(2)` ni chaqiradi → [n=2] → `factorial(1)` → [n=1].",
  "n=1 base case: 1 qaytadi va uning frame'i yopiladi (stack'dan olinadi).",
  "[n=2] frame'i 2·1 = 2 ni hisoblab qaytaradi va yopiladi; [n=3] 3·2 = 6 ni qaytaradi.",
  "Base case bo'lmasa, frame'lar to'xtovsiz qo'shiladi va stack to'lib StackOverflowError beradi (odatda bir necha ming chuqurlikda)."
], `static int factorial(int n) {
  if (n <= 1) return 1;          // base case
  return n * factorial(n - 1);
}
// Stack:  f(3) -> f(2) -> f(1)
// Qaytish: 1 -> 2*1=2 -> 3*2=6`, "Har bir frame'ning o'z n'i bor, shuning uchun ular bir-biriga xalaqit bermaydi."],
[5, 0, "Nega `swap(int a, int b)` metodi ishlamaydi? Massivdagi ikki elementni almashtiradigan metod qanday yoziladi?", [
  "Java metodga argumentning nusxasini beradi (pass by value). `swap(x, y)` ichida a va b x, y ning nusxalari.",
  "Metod ichida a va b almashadi, lekin bu faqat lokal nusxalar; metod tugaganda ular yo'qoladi, x va y o'zgarmaydi.",
  "Ob'ektlarda ham reference'ning nusxasi beriladi: ob'ektning ichini o'zgartirish ko'rinadi, reference'ni almashtirish ko'rinmaydi.",
  "Massiv elementlarini almashtirish ishlaydi, chunki metod bitta massivning ichini o'zgartiradi."
], `static void swap(int a, int b) { int t = a; a = b; b = t; }      // foydasiz

static void swap(int[] arr, int i, int j) {                      // ishlaydi
  int t = arr[i];
  arr[i] = arr[j];
  arr[j] = t;
}`, "Java'da pass by reference umuman yo'q. \"Ob'ektlar reference bo'yicha beriladi\" degan gap noto'g'ri: reference'ning qiymati beriladi."],
[5, 0, "Overload qilingan metodlardan qaysi biri chaqirilishini kompilyator qanday tanlaydi?", [
  "1-bosqich: boxing va varargs'siz mos metod qidiriladi (aniq mos yoki widening: int → long → float → double).",
  "2-bosqich: topilmasa boxing/unboxing ruxsat etiladi (int → Integer → Object).",
  "3-bosqich: shunda ham topilmasa varargs ko'rib chiqiladi.",
  "Bir bosqichda bir nechtasi mos kelsa, eng aniq (most specific) tanlanadi; aniqlab bo'lmasa \"ambiguous\" kompilyatsiya xatosi.",
  "Tanlov kompilyatsiyada, argumentning e'lon qilingan (static) turiga qarab qilinadi."
], `static void f(long x)    { System.out.println("long"); }
static void f(Integer x) { System.out.println("Integer"); }
static void f(int... x)  { System.out.println("varargs"); }

f(5);   // long   (widening 1-bosqichda topildi)

Object o = "salom";
g(o);   // g(Object) chaqiriladi, g(String) emas — static tur Object`, "Overloading — compile time, overriding — runtime. Ikkalasini aralashtirib yuborish ko'p uchraydigan xato."],
[5, 0, "Varargs ichkarida qanday ishlaydi? `null` berilganda nima bo'ladi?", [
  "`sum(1, 2, 3)` chaqirig'ini kompilyator `sum(new int[]{1, 2, 3})` ga aylantiradi.",
  "`sum()` → `sum(new int[0])`: massiv bo'sh, lekin null emas.",
  "Massivni to'g'ridan-to'g'ri berish mumkin: `sum(arr)`.",
  "`sum(null)` → nums null bo'ladi va `nums.length` NPE beradi. Object... da `null` massiv deb qabul qilinadi."
], `static int sum(int... nums) {
  int s = 0;
  for (int n : nums) s += n;
  return s;
}
sum();               // 0
sum(1, 2, 3);        // 6
sum(new int[]{4, 5}); // 9`, "Har chaqiruvda yangi massiv yaratiladi. Juda ko'p chaqiriladigan joylarda (masalan List.of) shuning uchun 0..10 parametrli alohida overload'lar bor."],
[5, 1, "Fibonacci'ni rekursiya, memoization va sikl bilan yozing. Ularning tezligi nega bunchalik farq qiladi?", [
  "Oddiy rekursiya `fib(n-1) + fib(n-2)` bir xil qiymatlarni qayta-qayta hisoblaydi: chaqiruvlar soni taxminan 2^n. fib(45) sekundlab ishlaydi.",
  "Memoization: hisoblangan natija massiv yoki Map'da saqlanadi va qayta hisoblanmaydi. Bunda O(n).",
  "Sikl (iterativ) ham O(n), lekin stack ishlatmaydi va StackOverflowError xavfi yo'q.",
  "Rekursiyani siklga aylantirish usuli: oxirgi ikki qiymatni o'zgaruvchilarda saqlab, oldinga yurish."
], `static long fibRec(int n) { return n < 2 ? n : fibRec(n - 1) + fibRec(n - 2); }

static long[] memo = new long[100];
static long fibMemo(int n) {
  if (n < 2) return n;
  if (memo[n] != 0) return memo[n];
  return memo[n] = fibMemo(n - 1) + fibMemo(n - 2);
}

static long fibLoop(int n) {
  long a = 0, b = 1;
  for (int i = 0; i < n; i++) { long t = a + b; a = b; b = t; }
  return a;
}`, "Memoization — dynamic programming'ning birinchi qadami. Intervyularda juda ko'p so'raladi."],

// ---------- 6. String ----------
[6, 0, "`equals()` String'da qadam-baqadam qanday ishlaydi? O'zingiz yozib ko'ring.", [
  "`this == obj` bo'lsa, ya'ni bitta ob'ekt bo'lsa, darhol true.",
  "obj String bo'lmasa (null ham shu yerga kiradi), false.",
  "uzunliklar farq qilsa, false; bu belgilarni solishtirmasdan tez rad etadi.",
  "belgilar birma-bir solishtiriladi; birinchi farqda false.",
  "hammasi mos kelsa, true."
], `static boolean myEquals(String a, Object o) {
  if (a == o) return true;
  if (!(o instanceof String b)) return false;
  if (a.length() != b.length()) return false;
  for (int i = 0; i < a.length(); i++)
    if (a.charAt(i) != b.charAt(i)) return false;
  return true;
}`, "Shuning uchun `\"abc\".equals(s)` yozish `s.equals(\"abc\")` dan xavfsizroq: s null bo'lsa ham NPE bo'lmaydi."],
[6, 0, "String'ni `StringBuilder.reverse()` siz qanday teskari qilasiz? Palindromni qo'shimcha xotirasiz qanday tekshirasiz?", [
  "Teskari: char massiv olib, ikki uchidan (i = 0, j = n-1) markazga qarab almashtirib boriladi, keyin massivdan yangi String yasaladi.",
  "Har iteratsiyada `res = res + c` qilish O(n²) ishlaydi, chunki har safar yangi String yaratiladi.",
  "Palindrom: ikki ko'rsatkich (two pointers): i boshidan, j oxiridan. `charAt(i) != charAt(j)` bo'lsa, false; aks holda i++, j-- va i < j bo'lguncha davom etiladi.",
  "Bu O(n) vaqt va O(1) qo'shimcha xotira oladi."
], `static String reverse(String s) {
  char[] c = s.toCharArray();
  for (int i = 0, j = c.length - 1; i < j; i++, j--) {
    char t = c[i]; c[i] = c[j]; c[j] = t;
  }
  return new String(c);
}

static boolean isPal(String s) {
  for (int i = 0, j = s.length() - 1; i < j; i++, j--)
    if (s.charAt(i) != s.charAt(j)) return false;
  return true;
}`, "Katta-kichik harf va bo'sh joyni e'tiborsiz qoldirish kerak bo'lsa, avval `s.toLowerCase().replaceAll(\"[^a-z0-9]\", \"\")`."],
[6, 0, "Matndagi har bir harf necha marta uchrashini Map'siz va Map bilan qanday sanaysiz?", [
  "Map'siz (faqat kichik lotin harflari): `int[] cnt = new int[26]`; har bir harf uchun `cnt[c - 'a']++`.",
  "Natija: i-indeks `(char) ('a' + i)` harfi soni.",
  "Map bilan (istalgan belgi): `map.merge(c, 1, Integer::sum)`. Bu kalit bo'lmasa 1 qo'yadi, bo'lsa 1 qo'shadi.",
  "Tartibli natija kerak bo'lsa: TreeMap (alifbo tartibi) yoki LinkedHashMap (uchragan tartibi)."
], `String s = "banana";
int[] cnt = new int[26];
for (char c : s.toCharArray()) cnt[c - 'a']++;
// cnt['a'-'a']=3, cnt['b'-'a']=1, cnt['n'-'a']=2

Map<Character, Integer> m = new TreeMap<>();
for (char c : s.toCharArray()) m.merge(c, 1, Integer::sum);
System.out.println(m);   // {a=3, b=1, n=2}`, "Massiv usuli tezroq, lekin faqat oldindan ma'lum kichik alifboda ishlaydi."],
[6, 0, "`split()` aniq qanday ishlaydi? `\"a,b,,\".split(\",\")` nega 2 ta element qaytaradi va oxirgi bo'shlarni qanday saqlab qolasiz?", [
  "Argument oddiy matn emas, regex. Shuning uchun `.`, `|`, `$` kabi belgilarni escape qilish kerak: `split(\"\\\\.\")`, `split(\"\\\\|\")`.",
  "`split(regex)` aslida `split(regex, 0)`: limit 0 bo'lsa, oxiridagi bo'sh satrlar o'chiriladi.",
  "`\"a,b,,\"` → [\"a\", \"b\", \"\", \"\"] → oxirgi bo'shlar o'chadi → [\"a\", \"b\"].",
  "Saqlab qolish uchun manfiy limit: `split(\",\", -1)` → 4 element.",
  "Musbat limit n: ko'pi bilan n ta bo'lak; oxirgisi qolgan hamma narsani oladi."
], `"a,b,,".split(",").length       // 2
"a,b,,".split(",", -1).length   // 4
"a.b.c".split(".").length       // 0  (nuqta = istalgan belgi!)
"a.b.c".split("\\\\.").length     // 3
"k=v=w".split("=", 2)           // [k, v=w]`, "CSV qatorini o'qishda -1 limitni unutish bo'sh ustunlarni yo'qotib qo'yadi."],
[6, 1, "String'ning `hashCode()` qanday hisoblanadi va nega 31 soni ishlatiladi?", [
  "Formula: `s[0]·31^(n-1) + s[1]·31^(n-2) + ... + s[n-1]`.",
  "Sikl ko'rinishida: `h = 0; for (char c : s) h = 31 * h + c;` (Horner usuli).",
  "31 toq tub son: hash'lar yaxshi tarqaladi; `31 * h` ni JIT `(h << 5) - h` ga aylantirib tez hisoblaydi.",
  "String immutable bo'lgani uchun hash bir marta hisoblanib, ob'ekt ichida keshlanadi.",
  "Har xil satrlar bir xil hash berishi mumkin: \"Aa\" va \"BB\" ikkalasi ham 2112."
], `static int hash(String s) {
  int h = 0;
  for (int i = 0; i < s.length(); i++) h = 31 * h + s.charAt(i);
  return h;
}
System.out.println("Aa".hashCode() + " " + "BB".hashCode());   // 2112 2112`, "Bir xil hash teng degani emas. Shuning uchun HashMap hash'dan keyin equals ham chaqiradi."],

// ---------- 7. Immutable String ----------
[7, 0, "Siklda `s += x` yozilsa, ichkarida nima bo'ladi va nega bu sekin? StringBuilder qanday yordam beradi?", [
  "String o'zgarmas, shuning uchun `s += x` har safar yangi String yaratadi va eski s'ning barcha belgilarini unga nusxalaydi.",
  "Java 8 gacha kompilyator har iteratsiyada `new StringBuilder(s).append(x).toString()` yozardi. Java 9+ da invokedynamic ishlatiladi, lekin baribir har iteratsiyada yangi String yaratiladi.",
  "n ta iteratsiyada nusxalangan belgilar soni 1 + 2 + ... + n ≈ n²/2. Bu O(n²) va ko'p keraksiz ob'ekt degani.",
  "StringBuilder ichida o'zgaruvchan massiv bor. append oxiriga qo'shadi; joy tugasa massiv 2 baravar kattalashadi. Jami O(n).",
  "Bitta qatordagi `a + b + c` ni kompilyator o'zi optimallashtiradi, uni StringBuilder'ga o'tkazish shart emas."
], `String s = "";
for (int i = 0; i < 10000; i++) s += i;        // O(n²)

StringBuilder sb = new StringBuilder();
for (int i = 0; i < 10000; i++) sb.append(i);  // O(n)
String r = sb.toString();`, "StringBuffer — StringBuilder'ning synchronized (eski, sekinroq) versiyasi. Bitta thread'da doim StringBuilder."],
[7, 0, "`String s = new String(\"a\") + new String(\"b\");` nechta ob'ekt yaratadi?", [
  "\"a\" va \"b\" literal'lari pool'ga tushadi (agar u yerda hali bo'lmasa): 2 ta.",
  "`new String(\"a\")` va `new String(\"b\")` heap'da yana 2 ta ob'ekt.",
  "Ulash natijasi heap'da yangi \"ab\" ob'ekti: 1 ta. Java 8 da bunga oraliq StringBuilder ham qo'shiladi.",
  "Jami taxminan 5 ta. Natija \"ab\" pool'da emas, shuning uchun `s == \"ab\"` false. `s.intern() == \"ab\"` esa true."
], `String s = new String("a") + new String("b");
System.out.println(s == "ab");            // false
System.out.println(s.intern() == "ab");   // true`, "Bunday savollarda aniq son emas, mulohaza muhim: literal → pool, new → heap, runtime ulash → yangi ob'ekt."],
[7, 0, "List field'i bor immutable class'ni qanday yozasiz? Defensive copy nima va qayerda qilinadi?", [
  "Class `final`, field'lar `private final`, setter'lar yo'q.",
  "Field'ni final qilish yetarli emas: `final List` ga baribir element qo'shish mumkin.",
  "Constructor'da tashqaridan kelgan ro'yxatdan nusxa olinadi: `List.copyOf(list)`. Aks holda chaqiruvchi o'z ro'yxatini o'zgartirib, ob'ektingizni ham o'zgartiradi.",
  "Getter'da ham ichki ro'yxat to'g'ridan-to'g'ri berilmaydi. `List.copyOf` allaqachon o'zgarmas ro'yxat qaytaradi, shuning uchun uni bemalol qaytarish mumkin.",
  "O'zgarish kerak bo'lsa, yangi ob'ekt qaytaradigan metod yoziladi (withX)."
], `public final class Team {
  private final String name;
  private final List<String> members;

  public Team(String name, List<String> members) {
    this.name = name;
    this.members = List.copyOf(members);   // defensive copy
  }
  public List<String> members() { return members; }   // o'zgarmas ro'yxat
  public Team withMember(String m) {
    var list = new ArrayList<>(members);
    list.add(m);
    return new Team(name, list);
  }
}`, "Date, massiv kabi boshqa o'zgaruvchan field'lar ham nusxalanadi: `arr.clone()`, `new Date(d.getTime())`."],
[7, 0, "Nega String HashMap kaliti sifatida juda yaxshi? Kalit o'zgaruvchan bo'lsa nima bo'ladi?", [
  "HashMap kalitni joylashtirganda `hashCode()` asosida bucket tanlaydi.",
  "Kalitning hash'i keyin o'zgarsa, ob'ekt eski bucket'da qolib ketadi va `get()` uni yangi hash bo'yicha boshqa bucket'dan qidiradi. Natija: \"yo'qolgan\" yozuv.",
  "String o'zgarmas: hash hech qachon o'zgarmaydi, bundan tashqari bir marta hisoblanib keshlanadi.",
  "Shuning uchun kalitlar String, Integer, enum, record kabi immutable turlar bo'lgani yaxshi."
], `List<Integer> key = new ArrayList<>(List.of(1));
Map<List<Integer>, String> m = new HashMap<>();
m.put(key, "bir");
key.add(2);                       // hash o'zgardi
System.out.println(m.get(key));   // null — yozuv "yo'qoldi"`, "HashSet'ga qo'yilgan ob'ektning equals/hashCode'da ishtirok etuvchi field'ini o'zgartirish ham xuddi shunday xato."],
[7, 1, "StringBuilder ichkarida qanday ishlaydi (sig'im va kengayish)?", [
  "Ichida belgi massivi va `count` (to'ldirilgan uzunlik) bor. Standart sig'im 16.",
  "append: joy yetsa belgilar oxiriga yoziladi va count oshadi.",
  "Joy yetmasa, taxminan `(eski * 2) + 2` sig'imli yangi massiv yaratilib, eskisi nusxalanadi.",
  "Taxminiy uzunlik oldindan ma'lum bo'lsa, `new StringBuilder(1000)` qayta nusxalashlarni kamaytiradi.",
  "`toString()` ichki massivdan yangi String nusxasini yaratadi."
], `StringBuilder sb = new StringBuilder();     // sig'im 16
sb.append("salom").insert(0, ">> ").reverse();
sb.setLength(0);                            // tozalash, massiv qayta ishlatiladi`, "StringBuilder thread-safe emas. Bir nechta thread'da ishlatish kerak bo'lsa StringBuffer, lekin bunday holat kam uchraydi."],

// ---------- 8. Array ----------
[8, 0, "Binary search'ni `Arrays.binarySearch` siz yozing va qadam-baqadam tushuntiring.", [
  "Massiv saralangan bo'lishi shart. Qidiruv oralig'i: low = 0, high = n - 1.",
  "O'rta indeks: `mid = low + (high - low) / 2`. `(low + high) / 2` katta massivda overflow berishi mumkin.",
  "`arr[mid] == target` → topildi, mid qaytadi.",
  "`arr[mid] < target` → javob o'ngda: `low = mid + 1`. Aks holda chapda: `high = mid - 1`.",
  "`low > high` bo'lib qolsa, element yo'q. Har qadamda oraliq yarmiga qisqaradi, shuning uchun O(log n): 1 million elementda ~20 qadam."
], `static int bs(int[] a, int t) {
  int low = 0, high = a.length - 1;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (a[mid] == t) return mid;
    if (a[mid] < t) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`, "Arrays.binarySearch topilmaganda -1 emas, `-(qo'yilishi kerak bo'lgan joy) - 1` qaytaradi. Bu elementni qayerga qo'yish kerakligini ham bildiradi."],
[8, 0, "Massivni `Arrays.copyOf` siz qanday nusxalaysiz? `System.arraycopy` qanday ishlaydi?", [
  "Qo'lda: yangi massiv yaratiladi va sikl bilan har element ko'chiriladi.",
  "`System.arraycopy(src, srcPos, dest, destPos, length)` — native (tez) metod: src'ning srcPos'dan boshlab length ta elementini dest'ning destPos joyiga ko'chiradi.",
  "`Arrays.copyOf(a, n)` ichida aynan: yangi massiv + `System.arraycopy`. n katta bo'lsa, qolgani default qiymat bilan to'ldiriladi.",
  "Ob'ektlar massivida faqat reference'lar nusxalanadi (shallow copy): ikki massiv bir xil ob'ektlarga ishora qiladi."
], `int[] a = {1, 2, 3};
int[] b = new int[a.length];
for (int i = 0; i < a.length; i++) b[i] = a[i];     // qo'lda

int[] c = new int[5];
System.arraycopy(a, 0, c, 1, 3);                    // c = [0, 1, 2, 3, 0]`, "2D massivda `m.clone()` faqat qatorlar ro'yxatini nusxalaydi, qatorlarning o'zini emas (deep copy emas)."],
[8, 0, "Saralangan massivdan dublikatlarni qo'shimcha massivsiz qanday o'chirasiz (two pointers)?", [
  "Saralangan massivda bir xil elementlar yonma-yon turadi.",
  "`w` (yozish ko'rsatkichi) = 1. `r` (o'qish) 1 dan oxirigacha yuradi.",
  "`a[r] != a[w - 1]` bo'lsa, bu yangi element: `a[w] = a[r]; w++`.",
  "Oxirida birinchi w ta element noyob qiymatlar bo'ladi. Natija O(n) vaqt, O(1) xotira.",
  "Saralanmagan massivda avval sort (O(n log n)) qilinadi yoki LinkedHashSet ishlatiladi."
], `static int dedupe(int[] a) {
  if (a.length == 0) return 0;
  int w = 1;
  for (int r = 1; r < a.length; r++)
    if (a[r] != a[w - 1]) a[w++] = a[r];
  return w;   // noyob elementlar soni
}
// [1,1,2,3,3] -> [1,2,3,...], 3`, "Two pointers usuli ko'p masalada ishlaydi: palindrom, ikki son yig'indisi, birlashtirish (merge)."],
[8, 1, "`Arrays.sort` qaysi algoritmni ishlatadi? Nega primitivlar va ob'ektlar uchun turlicha?", [
  "Primitiv massivlar (int[], double[]): Dual-Pivot Quicksort, o'rtacha O(n log n), juda tez.",
  "Ob'ekt massivlari va `List.sort`: TimSort (merge sort + insertion sort aralashmasi), eng yomon holda ham O(n log n).",
  "Farq stabillikda: stabil sort teng elementlarning dastlabki tartibini saqlaydi.",
  "Primitivlarda teng sonlarni bir-biridan ajratib bo'lmaydi, shuning uchun stabillik kerak emas. Ob'ektlarda esa kerak (masalan, avval ism, keyin yosh bo'yicha saralash).",
  "TimSort qisman saralangan ma'lumotda juda tez: deyarli O(n)."
], `Person[] p = ...;
Arrays.sort(p, Comparator.comparing(Person::name));
Arrays.sort(p, Comparator.comparing(Person::age));
// yoshi teng odamlar ism bo'yicha tartibda qoladi (stabil)`, "Kichik massivlarda (taxminan 47 elementgacha) ikkala algoritm ham insertion sort'ga o'tadi."],
[8, 1, "`Arrays.asList(new int[]{1, 2, 3})` nega 1 elementli ro'yxat beradi?", [
  "`Arrays.asList(T... a)` generic varargs qabul qiladi, T esa faqat reference tur bo'la oladi.",
  "int[] butunligicha bitta ob'ekt, shuning uchun T = int[] bo'ladi va natija `List<int[]>`, ichida bitta massiv.",
  "Integer[] berilsa, T = Integer va 3 elementli ro'yxat chiqadi.",
  "int[] dan List<Integer> olish: `Arrays.stream(arr).boxed().toList()` yoki sikl bilan qo'shish."
], `int[] a = {1, 2, 3};
System.out.println(Arrays.asList(a).size());          // 1
Integer[] b = {1, 2, 3};
System.out.println(Arrays.asList(b).size());          // 3
List<Integer> l = Arrays.stream(a).boxed().toList();  // [1, 2, 3]`, "`List.of(a)` ham xuddi shunday `List<int[]>` qaytaradi."],

// ---------- 9. Formatting ----------
[9, 0, "Format specifier `%[argument_index$][flags][width][.precision]conversion` ni qismlarga ajratib tushuntiring.", [
  "conversion (majburiy): d, f, s, c, b, x, e, n, %.",
  "precision `.2`: f uchun verguldan keyingi xonalar; s uchun matnning maksimal uzunligi (kesadi).",
  "width `8`: minimal joy; qiymat qisqa bo'lsa, bo'sh joy bilan to'ldiriladi (standart: o'ngga hizalangan).",
  "flags: `-` chapga, `0` nol bilan to'ldirish, `,` minglik ajratgich, `+` ishorani doim ko'rsatish, `(` manfiyni qavsga olish.",
  "argument_index `2$`: qaysi argumentni olish (1 dan sanaladi), bitta argumentni qayta ishlatish uchun."
], `System.out.printf("%-8s|%08.2f|%,d|%.3s%n", "Non", 3.14159, 1234567, "salom");
// Non     |00003.14|1,234,567|sal

System.out.printf("%1$s %1$s %2$s%n", "a", "b");   // a a b`, "Format satri ish vaqtida tahlil qilinadi, shuning uchun noto'g'ri specifier kompilyatsiyada emas, ishga tushganda xato beradi."],
[9, 0, "Sonni 2 xonagacha yaxlitlashning usullari qaysi va ular qanday farq qiladi?", [
  "`Math.round(x * 100) / 100.0`: tez, lekin double xatolari tufayli 1.005 → 1.0 bo'ladi (1.005 aslida 1.00499999...).",
  "`String.format(\"%.2f\", x)`: faqat ko'rsatish uchun, natija String. HALF_UP qo'llaydi.",
  "`BigDecimal.valueOf(x).setScale(2, RoundingMode.HALF_UP)`: aniq, pul uchun to'g'ri yo'l.",
  "`valueOf(x)` double'ning qisqa String ko'rinishidan foydalanadi (1.005 → \"1.005\"), shuning uchun 1.01 chiqadi."
], `double x = 1.005;
System.out.println(Math.round(x * 100) / 100.0);   // 1.0
System.out.println(BigDecimal.valueOf(x)
        .setScale(2, RoundingMode.HALF_UP));        // 1.01`, "Ko'rsatish uchun format, hisoblash uchun BigDecimal ishlating."],
[9, 0, "Locale formatlashga qanday ta'sir qiladi? Server boshqa mamlakatda bo'lsa nima buzilishi mumkin?", [
  "`String.format` standart bo'yicha tizim Locale'ini oladi (`Locale.getDefault()`).",
  "Ba'zi Locale'larda kasr ajratgichi vergul: `String.format(\"%.2f\", 3.5)` → \"3,50\".",
  "Agar shu natija keyin `Double.parseDouble` ga berilsa, NumberFormatException chiqadi.",
  "Fayl, JSON yoki API uchun Locale aniq beriladi: `String.format(Locale.US, ...)` yoki `Locale.ROOT`.",
  "Foydalanuvchiga ko'rsatishda esa uning Locale'i ishlatiladi: `NumberFormat.getInstance(locale)`."
], `System.out.println(String.format(Locale.GERMANY, "%,.2f", 1234.5)); // 1.234,50
System.out.println(String.format(Locale.US, "%,.2f", 1234.5));      // 1,234.50`, "Mashinalar o'qiydigan formatda doim Locale.ROOT yoki Locale.US."],
[9, 1, "RoundingMode'lar: HALF_UP, HALF_EVEN, HALF_DOWN, UP, DOWN, CEILING, FLOOR qanday farq qiladi?", [
  "HALF_UP: .5 noldan uzoqlashadi: 2.5 → 3, -2.5 → -3 (maktabdagi qoida).",
  "HALF_DOWN: .5 nolga yaqinlashadi: 2.5 → 2.",
  "HALF_EVEN (bankir yaxlitlashi): .5 juft qo'shniga boradi: 2.5 → 2, 3.5 → 4. Ko'p hisob-kitobda yig'indi xatosini kamaytiradi.",
  "UP / DOWN: noldan uzoqqa / nolga qarab, .5 ni kutmasdan (2.1 → 3 / 2.9 → 2).",
  "CEILING / FLOOR: musbat cheksizlikka / manfiy cheksizlikka qarab."
], `BigDecimal v = new BigDecimal("2.5");
v.setScale(0, RoundingMode.HALF_UP);    // 3
v.setScale(0, RoundingMode.HALF_EVEN);  // 2
new BigDecimal("3.5").setScale(0, RoundingMode.HALF_EVEN);  // 4`, "Math.round HALF_UP emas: u floor(x + 0.5), shuning uchun -2.5 → -2."],
[9, 1, "Text block (`\"\"\"`) va `formatted()` qanday ishlaydi? (Java 15+)", [
  "Text block ko'p qatorli matn: `\"\"\"` dan keyin yangi qatordan boshlanadi.",
  "Umumiy chap bo'sh joy (indent) avtomatik olib tashlanadi; yopuvchi `\"\"\"` ning joyi qancha olib tashlanishini belgilaydi.",
  "Qator oxiridagi `\\` keyingi qatorga ulaydi (yangi qator qo'shilmaydi).",
  "`\"...%s...\".formatted(x)` = `String.format(\"...%s...\", x)`."
], `String json = """
    {
      "name": "%s",
      "age": %d
    }
    """.formatted("Ali", 20);`, "SQL, JSON, HTML shablonlarini kodda yozish uchun juda qulay."],

// ---------- 10. OOP ----------
[10, 0, "`new Person(\"Ali\")` bajarilganda qadam-baqadam nima sodir bo'ladi?", [
  "Person class hali yuklanmagan bo'lsa, yuklanadi va uning static initializatsiyasi bajariladi (bir marta).",
  "Heap'da ob'ekt uchun joy ajratiladi; barcha field'lar default qiymat oladi (0, null, false).",
  "Constructor chaqiriladi. Uning birinchi ishi `super(...)`: ota class'larning constructor'lari Object'gacha bajariladi.",
  "Shu class'ning field initializer'lari va instance `{ }` bloklari yozilish tartibida bajariladi.",
  "Constructor tanasining qolgan qismi bajariladi.",
  "Ob'ektga reference qaytariladi va o'zgaruvchiga yoziladi."
], `class Person {
  String name = "noma'lum";          // 4-qadam
  { System.out.println("blok"); }    // 4-qadam
  Person(String n) {
    super();                         // 3-qadam (yashirin)
    System.out.println(name);        // 5: "noma'lum"
    name = n;
  }
}`, "Field initializer'lar constructor tanasidan OLDIN ishlaydi. Shuning uchun constructor ichida field allaqachon initializer qiymatiga ega."],
[10, 0, "`equals()` ni to'g'ri yozish qoidalari (shartnoma) qanday? Uni qadam-baqadam yozing.", [
  "Shartnoma: refleksiv (`a.equals(a)`), simmetrik (`a.equals(b)` ⇔ `b.equals(a)`), tranzitiv, barqaror va `a.equals(null)` == false.",
  "`this == o` bo'lsa, true (tez yo'l).",
  "`o == null` yoki class'lar farq qilsa, false. `getClass() != o.getClass()` merosda simmetriyani saqlaydi.",
  "Cast qilib, muhim field'lar taqqoslanadi: primitivlar `==` bilan, ob'ektlar `Objects.equals` bilan (null-safe).",
  "hashCode ham xuddi shu field'lar asosida override qilinadi."
], `@Override
public boolean equals(Object o) {
  if (this == o) return true;
  if (o == null || getClass() != o.getClass()) return false;
  Person p = (Person) o;
  return age == p.age && Objects.equals(name, p.name);
}
@Override
public int hashCode() { return Objects.hash(name, age); }`, "Parametr turini `Person` qilib yozish (`equals(Person p)`) — override emas, overload. HashMap uni hech qachon chaqirmaydi."],
[10, 0, "`hashCode()` ni `Objects.hash` siz qo'lda qanday yozasiz?", [
  "Boshlang'ich qiymat olinadi (masalan, birinchi field hash'i).",
  "Har bir keyingi field uchun: `result = 31 * result + fieldHash`.",
  "Field hash'lari: int → o'zi; long → `Long.hashCode(x)`; double → `Double.hashCode(x)`; boolean → `Boolean.hashCode(b)`; ob'ekt → `x == null ? 0 : x.hashCode()`.",
  "`Objects.hash(a, b)` ham shunday ishlaydi, lekin har chaqiruvda varargs massivi yaratadi va primitivlarni boxing qiladi. Juda ko'p chaqiriladigan joylarda qo'lda yozilgani tezroq."
], `@Override
public int hashCode() {
  int result = name == null ? 0 : name.hashCode();
  result = 31 * result + age;
  result = 31 * result + Double.hashCode(salary);
  return result;
}`, "equals'da ishlatilmagan field'ni hashCode'ga qo'shmang, aks holda teng ob'ektlar turli hash olishi mumkin."],
[10, 0, "Static field orqali nechta ob'ekt yaratilganini sanovchi class yozing. Static va instance field xotirada qayerda turadi?", [
  "Static field class'ga tegishli va bitta nusxada bo'ladi: u Class ob'ekti bilan birga heap'da (Java 8+) saqlanadi.",
  "Instance field har bir ob'ektning ichida, heap'da, ob'ekt sonicha nusxada.",
  "Constructor'da `count++` qilinsa, har new'da umumiy hisoblagich oshadi.",
  "Har bir ob'ektga tartib raqam kerak bo'lsa, instance field'ga static qiymat nusxalanadi: `id = ++count`."
], `class User {
  private static int count = 0;   // hamma uchun bitta
  private final int id;           // har ob'ektda alohida
  User() { id = ++count; }
  static int getCount() { return count; }
}
new User(); new User();
System.out.println(User.getCount());   // 2`, "Ko'p thread'li dasturda `count++` atomar emas, u yerda AtomicInteger kerak."],
[10, 1, "`toString()`, `equals()`, `hashCode()` ni qo'lda yozmaslik uchun qanday imkoniyatlar bor?", [
  "IntelliJ: Alt+Insert → Generate → equals() and hashCode() / toString().",
  "record (Java 16+): uchalasi ham avtomatik yaratiladi.",
  "Lombok: `@Data`, `@EqualsAndHashCode`, `@ToString` annotatsiyalari kompilyatsiyada kod yaratadi.",
  "Qaysi biri bo'lsa ham, ichkarida nima yozilishini bilish kerak: generatsiya qilingan kod aynan avvalgi savollardagi qoidalar bo'yicha yoziladi."
], `record Point(int x, int y) { }
System.out.println(new Point(1, 2));                          // Point[x=1, y=2]
System.out.println(new Point(1, 2).equals(new Point(1, 2)));  // true`, "JPA entity'larida Lombok `@Data` xavfli (lazy maydonlar, cheksiz rekursiya). Bu keyingi mavzularda kerak bo'ladi."],

// ---------- 11. Encapsulation va Package ----------
[11, 0, "Getter ichki ro'yxatni qaytarsa, encapsulation qanday buziladi va buni qanday tuzatasiz?", [
  "`return items;` chaqiruvchiga ichki ro'yxatning o'zini beradi.",
  "Chaqiruvchi `getItems().clear()` qilsa, ob'ekt ichidagi ma'lumot tekshiruvsiz o'zgaradi va setter'dagi validatsiya chetlab o'tiladi.",
  "1-yechim: o'qish uchun ko'rinish qaytarish: `Collections.unmodifiableList(items)`. U ichki ro'yxat o'zgarishlarini ko'rsatadi, lekin tashqaridan o'zgartirishga ruxsat bermaydi.",
  "2-yechim: nusxa qaytarish: `List.copyOf(items)`.",
  "O'zgartirish faqat class metodlari orqali bo'ladi: `addItem(x)` ichida tekshiruv bilan."
], `class Cart {
  private final List<Item> items = new ArrayList<>();
  public List<Item> getItems() { return Collections.unmodifiableList(items); }
  public void addItem(Item i) {
    if (i.price() <= 0) throw new IllegalArgumentException("narx");
    items.add(i);
  }
}`, "Massiv qaytarganda ham xuddi shu muammo: `return arr.clone();`."],
[11, 0, "protected'ning to'liq qoidasi: boshqa package'dagi subclass ota class'ning protected field'iga qanday kira oladi?", [
  "Bir package ichida protected xuddi default kabi: hamma kiradi.",
  "Boshqa package'dagi subclass protected a'zoga faqat meros orqali kira oladi: `this.x`, `super.x` yoki o'zi (yoki o'z avlodi) turidagi ob'ekt orqali.",
  "Ota turidagi boshqa ob'ekt orqali kirish mumkin emas: `new Parent().x` subclass ichida bo'lsa ham kompilyatsiya xatosi.",
  "Sababi: protected \"ota va uning merosxo'rlari uchun\" degani, \"istalgan Parent ob'ekti uchun\" emas."
], `// package a;
public class Parent { protected int x = 1; }

// package b;
public class Child extends a.Parent {
  void test(a.Parent p, Child c) {
    System.out.println(x);      // OK (this.x)
    System.out.println(c.x);    // OK (Child turi)
    // System.out.println(p.x); // XATO
  }
}`, "Intervyuda ko'p so'raladigan nozik nuqta."],
[11, 0, "Kompilyator `import uz.app.model.User;` ni qanday topadi? Ikki package'da bir xil nomli class bo'lsa nima qilasiz?", [
  "import faqat qisqa nom ishlatish imkonini beradi; u kod qo'shmaydi va hech narsani \"yuklamaydi\".",
  "Kompilyator to'liq nomni yo'lga aylantiradi (`uz/app/model/User`) va uni classpath (yoki sourcepath) ichidan qidiradi.",
  "Bir xil nomli ikki class (`java.util.Date` va `java.sql.Date`) bo'lsa, faqat bittasini import qilish mumkin, ikkinchisi to'liq nom bilan yoziladi.",
  "Aniq import (`import java.util.List;`) `*` dan ustun turadi."
], `import java.util.Date;

Date d1 = new Date();
java.sql.Date d2 = java.sql.Date.valueOf("2026-01-01");`, "`import *` ishlash tezligiga ta'sir qilmaydi, lekin qaysi class qayerdan kelganini yashiradi. IntelliJ odatda aniq importlar qo'yadi."],
[11, 1, "Static import nima va qachon foydali?", [
  "`import static java.lang.Math.*;` class nomisiz static a'zolarni ishlatishga imkon beradi: `sqrt(x)`, `PI`.",
  "Ko'p ishlatiladi: testlarda (`assertEquals`), konstantalar va Comparator yordamchilarida (`comparing`).",
  "Ko'p static import kod o'qilishini qiyinlashtiradi: metod qayerdan kelgani ko'rinmaydi."
], `import static java.lang.Math.sqrt;
import static java.util.Comparator.comparing;

double r = sqrt(16);
list.sort(comparing(Person::age));`, "Mo''tadil ishlating: faqat aniq va tez-tez ishlatiladigan a'zolar uchun."],
[11, 1, "Maven/Gradle loyihasidagi standart papka tuzilishi qanday va package'lar qanday tanlanadi?", [
  "`src/main/java` — asosiy kod; `src/main/resources` — konfiguratsiya va fayllar; `src/test/java` — testlar.",
  "Package'lar teskari domen bilan boshlanadi: `uz.company.app`.",
  "Ichkarida ikki yondashuv bor: qatlam bo'yicha (`controller`, `service`, `repository`, `model`) yoki funksiya bo'yicha (`user`, `order`, `payment`).",
  "Funksiya bo'yicha ajratishda bir funksiyaga oid class'lar bir joyda turadi va package-private yordamchilarni yashirish mumkin."
], `src/main/java/uz/company/app/
  user/   UserController.java  UserService.java  User.java
  order/  OrderController.java OrderService.java Order.java
src/main/resources/application.properties
src/test/java/uz/company/app/user/UserServiceTest.java`, "Kichik loyihada qatlam bo'yicha boshlash oson; loyiha kattalashgani sari funksiya bo'yicha tuzilma qulayroq bo'ladi."],

// ---------- 12. Inheritance ----------
[12, 0, "Meros va static bloklar bilan to'liq initializatsiya tartibi qanday? `new Child()` nimani chiqaradi?", [
  "Ota class'ning static'lari (field initializer'lar va static bloklar) — faqat birinchi marta.",
  "Bola class'ning static'lari — faqat birinchi marta.",
  "Ota class'ning instance field initializer'lari va `{ }` bloklari, keyin ota constructor tanasi.",
  "Bola class'ning instance field initializer'lari va `{ }` bloklari, keyin bola constructor tanasi.",
  "Ikkinchi `new Child()` da 1-2 qadamlar takrorlanmaydi."
], `class P {
  static { System.out.print("Ps "); }
  { System.out.print("Pi "); }
  P() { System.out.print("Pc "); }
}
class C extends P {
  static { System.out.print("Cs "); }
  { System.out.print("Ci "); }
  C() { System.out.print("Cc "); }
}
new C();   // Ps Cs Pi Pc Ci Cc
new C();   // Pi Pc Ci Cc`, "Bu savol intervyularda deyarli har doim beriladi. Tartibni misol bilan yodlab oling."],
[12, 0, "Override qilishning barcha qoidalari qaysilar?", [
  "Nom va parametrlar ro'yxati aynan bir xil (aks holda bu overload).",
  "Qaytarish turi: bir xil yoki uning subtype'i (covariant). Primitivlarda faqat aynan bir xil.",
  "Ochiqlik: bir xil yoki kengroq (protected → public mumkin, public → protected mumkin emas).",
  "Checked exception: ota metoddagidan kengroq yoki yangi checked exception e'lon qilib bo'lmaydi (kamroq yoki torroq bo'lishi mumkin). Unchecked'lar cheklanmaydi.",
  "`private`, `static`, `final` metodlar override qilinmaydi: private ko'rinmaydi, static yashiriladi (hiding), final taqiqlangan."
], `class A {
  protected Number get() throws IOException { return 1; }
}
class B extends A {
  @Override
  public Integer get() { return 2; }   // ochiqroq, covariant, exception'siz — OK
}`, "@Override annotatsiyasini doim qo'ying: kompilyator imzodagi xatoni darhol ko'rsatadi."],
[12, 0, "Merosda `equals` uchun `instanceof` yoki `getClass()` — qaysi biri, nega?", [
  "`Point(1,2)` va `ColorPoint(1,2,RED)` misoli: Point.equals `instanceof Point` ishlatsa, `point.equals(colorPoint)` true bo'ladi.",
  "ColorPoint.equals rangni ham tekshirsa, `colorPoint.equals(point)` false. Simmetriya buzildi.",
  "`getClass() != o.getClass()` turli class'larni har doim teng emas deb hisoblaydi, shuning uchun simmetriya saqlanadi.",
  "`instanceof` faqat class `final` bo'lsa yoki subclass'lar yangi field qo'shmasa xavfsiz.",
  "Yaxshiroq yechim: meros o'rniga kompozitsiya (ColorPoint ichida Point field)."
], `@Override
public boolean equals(Object o) {
  if (this == o) return true;
  if (o == null || getClass() != o.getClass()) return false;
  Point p = (Point) o;
  return x == p.x && y == p.y;
}`, "Hibernate proxy'lari kabi holatlarda getClass() muammo beradi. Shuning uchun entity'larda instanceof va final ishlatish keng tarqalgan."],
[12, 0, "Nega `class Stack extends ArrayList` yomon dizayn? Uni kompozitsiya bilan qanday yozasiz?", [
  "Meros ota class'ning barcha public metodlarini ham meros qilib oladi: `add(0, x)`, `remove(i)`, `get(i)`.",
  "Natijada foydalanuvchi stack'ning o'rtasiga element qo'sha oladi va LIFO qoidasi buziladi.",
  "Haqiqiy Java'dagi `java.util.Stack extends Vector` aynan shu xatoning misoli.",
  "Kompozitsiya: Stack ichida ro'yxat private field bo'ladi va faqat push, pop, peek ochiladi.",
  "Qoida: \"B — bu A\" degan gap har doim to'g'ri bo'lsagina meros. Aks holda \"B ichida A bor\"."
], `class MyStack<T> {
  private final ArrayList<T> data = new ArrayList<>();
  public void push(T x) { data.add(x); }
  public T pop()  { if (data.isEmpty()) throw new RuntimeException("bo'sh"); return data.remove(data.size() - 1); }
  public T peek() { return data.get(data.size() - 1); }
  public boolean isEmpty() { return data.isEmpty(); }
}`, "Effective Java: \"Favor composition over inheritance\"."],

// ---------- 13. Polymorphism ----------
[13, 0, "JVM qaysi metodni chaqirishni qanday hal qiladi? Overload va override birga bo'lganda nima bo'ladi?", [
  "1-bosqich, kompilyatsiyada: o'zgaruvchining e'lon qilingan (static) turi va argumentlarning static turlariga qarab metod imzosi tanlanadi. Bu overload.",
  "2-bosqich, ish vaqtida: shu imzo uchun ob'ektning haqiqiy turidagi implementatsiya tanlanadi. Bu override (dynamic dispatch).",
  "Muhim: argumentlarning haqiqiy turi imzo tanloviga ta'sir qilmaydi, faqat qabul qiluvchi ob'ektning turi ta'sir qiladi.",
  "Shuning uchun quyidagi misolda `Animal` imzosi tanlanadi (static tur Animal), lekin Dog'dagi implementatsiya ishlaydi."
], `class Vet {
  void treat(Animal a) { System.out.println("Vet: animal"); }
  void treat(Dog d)    { System.out.println("Vet: dog"); }
}
class Surgeon extends Vet {
  void treat(Animal a) { System.out.println("Surgeon: animal"); }
  void treat(Dog d)    { System.out.println("Surgeon: dog"); }
}
Vet v = new Surgeon();
Animal a = new Dog();
v.treat(a);   // Surgeon: animal`, "Imzo kompilyatsiyada (argument turi bo'yicha), implementatsiya ish vaqtida (ob'ekt turi bo'yicha) tanlanadi."],
[13, 0, "Uzun `if (x instanceof A) ... else if (x instanceof B) ...` zanjirini polymorphism bilan qanday almashtirasiz?", [
  "Muammo: har yangi tur qo'shilganda bu if zanjiri topilib o'zgartirilishi kerak; birini unutish oson.",
  "Yechim: umumiy xatti-harakat ota class yoki interface'da abstract metod sifatida e'lon qilinadi.",
  "Har bir tur o'z implementatsiyasini yozadi.",
  "Chaqiruvchi kod turini bilmaydi: `shape.area()`. Yangi tur qo'shilganda eski kod o'zgarmaydi (Open/Closed Principle).",
  "Sealed tur bilan esa pattern-matching switch ham yaxshi: kompilyator barcha holatlar yozilganini tekshiradi."
], `// Yomon:
double area(Object s) {
  if (s instanceof Circle c) return Math.PI * c.r * c.r;
  else if (s instanceof Square q) return q.a * q.a;
  throw new IllegalArgumentException();
}
// Yaxshi:
interface Shape { double area(); }
record Circle(double r) implements Shape { public double area() { return Math.PI * r * r; } }
record Square(double a) implements Shape { public double area() { return a * a; } }`, "instanceof zanjiri — \"kod hidi\" (code smell); ko'pincha polymorphism yetishmayotganini bildiradi."],
[13, 0, "Dynamic dispatch ichkarida qanday ishlaydi (vtable)?", [
  "Har bir class uchun JVM virtual metodlar jadvalini (vtable) tuzadi: har bir override qilinadigan metodga jadvalda indeks beriladi.",
  "Subclass ota class'ning jadvalini nusxalaydi; override qilingan metodlar uchun yozuvni o'z implementatsiyasiga almashtiradi, yangilarini oxiriga qo'shadi.",
  "`a.sound()` chaqirilganda JVM ob'ektning haqiqiy class'ini oladi, uning vtable'idan sound indeksidagi metodni topib chaqiradi.",
  "private, static, final metodlar va constructor'lar jadvalga kirmaydi: ular to'g'ridan-to'g'ri (statik) bog'lanadi.",
  "JIT faqat bitta implementatsiya ishlatilayotganini ko'rsa, chaqiruvni inline qilib, jadvalga qaramaydi."
], `Animal a = new Dog();
a.sound();
// 1) a -> Dog ob'ekti
// 2) Dog class'ining vtable'i
// 3) sound indeksidagi yozuv -> Dog.sound()`, "Interface metodlari uchun alohida mexanizm (itable) bor, lekin g'oya bir xil."],
[13, 1, "Visitor/double dispatch muammosi: `collide(Shape a, Shape b)` ikkala argumentning haqiqiy turiga qarab ishlashi kerak. Java buni nega o'zi qilmaydi?", [
  "Java faqat single dispatch qiladi: ish vaqtida faqat qabul qiluvchi ob'ekt (nuqtadan oldingi) turi hisobga olinadi.",
  "Argumentlar bo'yicha overload kompilyatsiyada, static tur bo'yicha tanlanadi.",
  "Klassik yechim — double dispatch: `a.collideWith(b)` ichida `b.collideWithCircle(this)` chaqiriladi; ikkinchi chaqiruvda b'ning haqiqiy turi ishlaydi.",
  "Zamonaviy yechim: sealed turlar ustida ikki o'lchamli pattern matching switch."
], `sealed interface Shape permits Circle, Square {}
record Circle() implements Shape {}
record Square() implements Shape {}

static String collide(Shape a, Shape b) {
  return switch (a) {
    case Circle c -> b instanceof Circle ? "doira-doira" : "doira-kvadrat";
    case Square s -> b instanceof Circle ? "kvadrat-doira" : "kvadrat-kvadrat";
  };
}`, "Bu chuqurroq mavzu. Asosiy fikr: Java'da argumentlar bo'yicha runtime tanlov yo'q."],

// ---------- 14. Abstraction va Interface ----------
[14, 0, "Template Method pattern'ni abstract class bilan yozing. U qanday ishlaydi?", [
  "Abstract class algoritmning skeletini `final` metodda belgilaydi: qadamlar tartibi o'zgarmaydi.",
  "O'zgaruvchan qadamlar `abstract` (yoki ixtiyoriy hook metodlar) bo'ladi va subclass'lar ularni to'ldiradi.",
  "Chaqiruvchi faqat template metodni chaqiradi; har bir subclass o'z qadamlarini beradi.",
  "Bu \"Hollywood principle\": \"Bizni chaqirmang, biz sizni chaqiramiz\" — ota class bola metodlarini chaqiradi."
], `abstract class Report {
  public final String build() {          // skelet
    return header() + "\\n" + body() + "\\n" + footer();
  }
  protected String header() { return "=== Hisobot ==="; }   // hook
  protected abstract String body();                        // majburiy
  protected String footer() { return "--- tugadi ---"; }
}
class SalesReport extends Report {
  protected String body() { return "Sotuv: 120 ta"; }
}`, "Spring'dagi JdbcTemplate, RestTemplate nomlari aynan shu pattern'dan kelgan."],
[14, 0, "Lambda ichkarida nimaga aylanadi? Uni anonymous class bilan qanday yozasiz?", [
  "Lambda faqat functional interface (bitta abstract metodli) turida bo'la oladi.",
  "`(a, b) -> a - b` aslida `Comparator<Integer>` ning `compare` metodining tanasi.",
  "Anonymous class ekvivalenti: `new Comparator<>() { public int compare(...) { return a - b; } }`.",
  "Farq: anonymous class alohida .class fayl va har safar yangi ob'ekt yaratadi; lambda invokedynamic orqali yaratiladi va tashqi o'zgaruvchi ushlamasa qayta ishlatiladi.",
  "Lambda ichida `this` tashqi class'ni bildiradi; anonymous class ichida esa anonymous ob'ektning o'zini."
], `Comparator<Integer> c1 = (a, b) -> a - b;

Comparator<Integer> c2 = new Comparator<>() {
  @Override
  public int compare(Integer a, Integer b) { return a - b; }
};

Comparator<Integer> c3 = Integer::compare;   // method reference`, "`a - b` bilan solishtirish katta sonlarda overflow beradi. To'g'risi `Integer.compare(a, b)`."],
[14, 0, "Default metodlar to'qnashganda Java qaysi birini tanlaydi (3 qoida)?", [
  "1-qoida: class g'olib. Class yoki uning ota class'idagi metod har doim interface'dagi default'dan ustun.",
  "2-qoida: aniqroq interface g'olib. B extends A bo'lsa va ikkalasida default bo'lsa, B'niki tanlanadi.",
  "3-qoida: aniqlab bo'lmasa (ikki mustaqil interface), class metodni o'zi override qilishi shart, aks holda kompilyatsiya xatosi.",
  "Override ichida aniq interface versiyasi `A.super.hello()` bilan chaqiriladi."
], `interface A { default String hi() { return "A"; } }
interface B { default String hi() { return "B"; } }
class C implements A, B {
  @Override
  public String hi() { return A.super.hi() + B.super.hi(); }   // "AB"
}`, "Diamond muammosi interface'larda mana shu qoidalar bilan hal qilingan."],
[14, 0, "Comparable va Comparator: farqi nima? Ikkalasini yozing.", [
  "Comparable — ob'ektning \"tabiiy\" tartibi, class'ning o'zida: `compareTo(T other)`. Bitta tartib.",
  "Comparator — tashqi, alohida tartib qoidasi: `compare(T a, T b)`. Istalgancha bo'lishi mumkin.",
  "Natija: manfiy — a oldin, 0 — teng, musbat — a keyin.",
  "TreeSet/TreeMap va `Collections.sort` Comparator berilmasa Comparable'ni ishlatadi; u yo'q bo'lsa ClassCastException.",
  "Zanjir: `Comparator.comparing(Person::age).thenComparing(Person::name).reversed()`."
], `record Person(String name, int age) implements Comparable<Person> {
  public int compareTo(Person o) { return Integer.compare(age, o.age); }
}
list.sort(null);                                          // Comparable: yosh bo'yicha
list.sort(Comparator.comparing(Person::name));            // ism bo'yicha
list.sort(Comparator.comparing(Person::age).reversed()
                    .thenComparing(Person::name));`, "compareTo equals bilan mos bo'lishi kerak (0 ⇔ equals true), aks holda TreeSet \"teng\" deb element yo'qotadi."],
[14, 1, "Interface'ning static metodi nega implementatsiya qiluvchi class orqali chaqirilmaydi? Private metodlar nega kerak?", [
  "Interface'dagi static metod meros bo'lmaydi: faqat `InterfaceNomi.metod()` bilan chaqiriladi. Class orqali chaqirish kompilyatsiya xatosi.",
  "Sababi: class bir nechta interface'ni implements qiladi va bir xil nomli static metodlar to'qnashishi mumkin edi.",
  "Misollar: `List.of()`, `Comparator.comparing()`, `Map.entry()`.",
  "Private metodlar (Java 9+) bir nechta default metod ichidagi umumiy kodni ajratish uchun; ular tashqariga ko'rinmaydi."
], `interface Validator {
  boolean check(String s);
  static Validator notEmpty() { return s -> s != null && !s.isEmpty(); }
  default Validator and(Validator o) { return s -> check(s) && o.check(s); }
}
Validator v = Validator.notEmpty().and(s -> s.length() < 10);`, "Bu uslub Comparator, Predicate, Function kabi interface'larda keng qo'llanadi."],

// ---------- 15. Wrapper, Big Numbers, Inner class ----------
[15, 0, "Integer Cache qanday ishlaydi? `Integer a = 127` yozilganda ichkarida qaysi metod chaqiriladi?", [
  "Autoboxing `Integer a = 127;` ni kompilyator `Integer a = Integer.valueOf(127);` ga aylantiradi.",
  "`valueOf(i)` ichida: agar -128 <= i <= 127 bo'lsa, oldindan yaratilgan massivdan `IntegerCache.cache[i + 128]` qaytariladi.",
  "Aks holda har safar `new Integer(i)` yaratiladi.",
  "Shuning uchun 127 uchun `==` true (bitta ob'ekt), 128 uchun false (ikki xil ob'ekt).",
  "Byte, Short, Long, Character (0..127) va Boolean'da ham kesh bor; Float va Double'da yo'q."
], `// Integer.valueOf soddalashtirilgan ko'rinishi:
public static Integer valueOf(int i) {
  if (i >= -128 && i <= 127) return IntegerCache.cache[i + 128];
  return new Integer(i);
}`, "Keshning yuqori chegarasini `-XX:AutoBoxCacheMax` bilan oshirish mumkin. Shuning uchun `==` natijasiga hech qachon tayanmang."],
[15, 0, "`BigDecimal(\"1\").divide(new BigDecimal(\"3\"))` nega exception tashlaydi? To'g'ri qanday bo'linadi?", [
  "1/3 cheksiz davriy kasr (0.333...). Aniqlik berilmasa, BigDecimal aniq natijani ifodalay olmaydi.",
  "Shuning uchun `ArithmeticException: Non-terminating decimal expansion` tashlaydi.",
  "Yechim: scale va yaxlitlash rejimini berish: `a.divide(b, 2, RoundingMode.HALF_UP)` → 0.33.",
  "Yoki MathContext bilan umumiy aniqlik: `a.divide(b, MathContext.DECIMAL64)`."
], `BigDecimal a = new BigDecimal("1"), b = new BigDecimal("3");
// a.divide(b);                                  // ArithmeticException
System.out.println(a.divide(b, 2, RoundingMode.HALF_UP));   // 0.33`, "BigDecimal immutable: `a.add(b)` a'ni o'zgartirmaydi. Natijani o'zgaruvchiga yozing: `a = a.add(b)`."],
[15, 0, "Quyidagi kod nega NullPointerException beradi? `Integer x = flag ? map.get(k) : 0;`", [
  "Ternary operatorning ikki tomoni Integer va int. Bunda Java natija turini int deb oladi (binary numeric promotion).",
  "Shuning uchun `map.get(k)` qiymati int'ga unboxing qilinadi: `map.get(k).intValue()`.",
  "Kalit yo'q bo'lsa, get() null qaytaradi, null'ni unboxing qilish esa NPE.",
  "Yechim: ikkala tomonni bir xil reference turga keltirish: `flag ? map.get(k) : Integer.valueOf(0)` yoki `map.getOrDefault(k, 0)`."
], `Map<String, Integer> map = new HashMap<>();
boolean flag = true;
// Integer x = flag ? map.get("a") : 0;               // NPE
Integer x = flag ? map.get("a") : Integer.valueOf(0); // null, xatosiz`, "Wrapper bilan primitiv aralashgan har qanday ifodada (`==`, `+`, ternary) yashirin unboxing bo'lishi mumkin."],
[15, 0, "Non-static inner class'ning ichida tashqi class'ga yashirin reference saqlanadi. Bu nima uchun xavfli bo'lishi mumkin?", [
  "Inner class ob'ekti yaratilganda kompilyator unga `Outer.this` reference'ini yashirin field sifatida beradi; shuning uchun u tashqi field'larga kira oladi.",
  "Inner ob'ekt uzoq yashasa (masalan, listener yoki kesh ichida saqlansa), u butun tashqi ob'ektni ham ushlab turadi.",
  "Natija: tashqi ob'ekt kerak bo'lmasa ham GC uni tozalay olmaydi (memory leak).",
  "Yechim: tashqi ob'ekt kerak bo'lmasa, ichki class'ni `static` qiling. Bu Effective Java tavsiyasi."
], `class Outer {
  private final byte[] big = new byte[10_000_000];
  class Inner { }               // Outer.this'ni ushlaydi
  static class Nested { }       // ushlamaydi
}`, "Anonymous class'lar va instance metod ichidagi lambda (`this` ishlatsa) ham tashqi ob'ektni ushlaydi."],
[15, 1, "Wrapper'lar immutable bo'lsa, `Integer i = 5; i++;` qanday ishlaydi?", [
  "Integer ob'ekti ichidagi qiymat final va o'zgarmaydi.",
  "`i++` kompilyatorda `i = Integer.valueOf(i.intValue() + 1);` ga aylanadi.",
  "Ya'ni unboxing, qo'shish va yangi ob'ektga boxing bo'ladi; i endi boshqa ob'ektga ishora qiladi.",
  "Shuning uchun metodga Integer berib, ichida oshirsangiz, tashqaridagi o'zgaruvchi o'zgarmaydi.",
  "Siklda `Integer sum` bilan hisoblash har iteratsiyada yangi ob'ekt yaratishi mumkin; hisoblash uchun primitiv ishlating."
], `Long sum = 0L;
for (long i = 0; i < 1_000_000; i++) sum += i;   // ~1 mln keraksiz ob'ekt
long fast = 0;
for (long i = 0; i < 1_000_000; i++) fast += i;  // ob'ektsiz`, "Kolleksiyalarda wrapper majburiy, lekin hisoblashda primitiv afzal."],

// ---------- 16. Memory ----------
[16, 0, "Quyidagi kodda har bir qatordan keyin stack va heap'da nima bor va ob'ekt qachon GC uchun yaroqli bo'ladi?", [
  "`Person p = new Person(\"Ali\");` → stack'da p (reference); heap'da Person ob'ekti, uning ichidagi name esa pool'dagi \"Ali\" ga ishora qiladi.",
  "`Person q = p;` → stack'da q ham xuddi shu ob'ektga ishora qiladi. Ob'ekt bitta, reference ikkita.",
  "`p = null;` → ob'ektga hali q orqali yetib borish mumkin, shuning uchun GC'ga yaroqli emas.",
  "`q = null;` → yetib boradigan reference qolmadi: ob'ekt yaroqli bo'ldi, lekin GC uni qachon tozalashi noma'lum.",
  "Metod tugaganda uning stack frame'i butunlay o'chadi, shuning uchun undagi lokal reference'lar ham yo'qoladi."
], `void demo() {
  Person p = new Person("Ali");   // heap: Person#1
  Person q = p;                   // #1 ga 2 reference
  p = null;                       // #1 hali yashaydi (q)
  q = null;                       // #1 GC uchun yaroqli
}`, "GC reference'larni sanamaydi: GC root'lardan yetib bo'lmaydiganlarni topadi. Shuning uchun bir-biriga ishora qiluvchi, lekin tashqaridan yetib bo'lmaydigan ob'ektlar ham tozalanadi."],
[16, 0, "GC root'lar qaysilar va \"Mark\" bosqichi qanday ishlaydi?", [
  "GC root'lar: barcha thread'larning stack'idagi lokal o'zgaruvchilar va parametrlar, static field'lar, faol thread'lar, JNI reference'lar.",
  "Mark: root'lardan boshlab reference grafi bo'ylab yuriladi (BFS/DFS) va yetib borilgan har bir ob'ekt \"tirik\" deb belgilanadi.",
  "Sweep: belgilanmagan ob'ektlarning xotirasi bo'shatiladi.",
  "Compact (ba'zi GC'larda): tirik ob'ektlar bir joyga suriladi, shunda xotira parchalanmaydi.",
  "Shuning uchun A ↔ B halqasi tashqaridan yetib bo'lmasa, ikkalasi ham tozalanadi."
], `class Node { Node next; }
Node a = new Node(), b = new Node();
a.next = b; b.next = a;    // halqa
a = null; b = null;        // ikkalasi ham yaroqli`, "Static field'dagi kolleksiya root hisoblanadi; unga qo'shilgan hamma narsa dastur tugaguncha yashaydi."],
[16, 0, "Generational GC'da ob'ekt hayot yo'li qanday: Eden → Survivor → Old?", [
  "Yangi ob'ekt Eden'da yaratiladi (juda tez, ko'rsatkichni surish kifoya).",
  "Eden to'lganda Minor GC ishga tushadi: Eden'dagi va band Survivor'dagi tirik ob'ektlar bo'sh Survivor'ga (S0 ↔ S1) ko'chiriladi, ularning yoshi (age) +1.",
  "Eden va eski Survivor butunlay tozalanadi; ko'pchilik ob'ektlar allaqachon o'lik, shuning uchun bu juda tez.",
  "Yoshi chegaraga yetgan (masalan, 15) yoki Survivor'ga sig'magan ob'ektlar Old generation'ga o'tadi (promotion).",
  "Old to'lganda Major/Full GC bo'ladi: u sekinroq va to'xtashi uzoqroq."
], `// Kuzatish:
java -Xlog:gc -Xmx256m Main
// [gc] Pause Young (Normal) (G1 Evacuation Pause) 24M->3M(256M) 2.1ms`, "Java 9+ standart GC — G1. U heap'ni regionlarga bo'ladi, lekin yosh/qari g'oyasi saqlanadi."],
[16, 0, "Java'da memory leak'ga tipik misol keltiring va uni qanday topib, tuzatasiz?", [
  "Misol: static Map kesh sifatida ishlatiladi, unga yozuvlar qo'shiladi, lekin hech qachon o'chirilmaydi.",
  "Boshqa misollar: listener ro'yxatdan o'tkaziladi, lekin chiqarilmaydi; ThreadLocal tozalanmaydi; yopilmagan stream va connection'lar.",
  "Belgisi: Old generation har Full GC'dan keyin ham o'sib boradi va oxiri OutOfMemoryError.",
  "Topish: `-XX:+HeapDumpOnOutOfMemoryError` yoki `jmap` bilan heap dump olinadi va Eclipse MAT yoki VisualVM'da qaysi ob'ektlar ko'p joy olayotgani ko'riladi.",
  "Tuzatish: o'lchami cheklangan kesh (LRU, 26-mavzu), remove/close, try-with-resources."
], `class Cache {
  private static final Map<Long, User> users = new HashMap<>();
  static void put(User u) { users.put(u.id(), u); }   // hech qachon o'chmaydi
}`, "Java'da leak \"unutilgan xotira\" emas, \"keraksiz, lekin hali yetib boriladigan\" ob'ektlar."],
[16, 1, "StackOverflowError va OutOfMemoryError farqi nima? Har birini qanday keltirib chiqarasiz va qanday tuzatasiz?", [
  "StackOverflowError: bitta thread'ning stack'i to'lgan. Sababi: chuqur yoki cheksiz rekursiya (masalan, ikki ob'ektning bir-birini chaqiradigan toString'i).",
  "Tuzatish: base case qo'shish, rekursiyani siklga aylantirish yoki (oxirgi chora) `-Xss` bilan stack'ni kattalashtirish.",
  "OutOfMemoryError: Java heap space — heap'da yangi ob'ektga joy yo'q, GC ham bo'shata olmadi. Sababi: leak yoki haqiqatan katta ma'lumot.",
  "Tuzatish: leak'ni topish, ma'lumotni bo'laklab (stream) qayta ishlash yoki `-Xmx` ni oshirish.",
  "Boshqa turlari: Metaspace (juda ko'p class yuklangan), \"unable to create native thread\" (juda ko'p thread)."
], `static void f() { f(); }          // StackOverflowError

List<byte[]> list = new ArrayList<>();
while (true) list.add(new byte[1_000_000]);   // OutOfMemoryError`, "Ikkalasi ham Error, Exception emas: odatda ushlanmaydi, sababi tuzatiladi."],

// ---------- 17. Record, Sealed, Initializer ----------
[17, 0, "`record Point(int x, int y) {}` uchun kompilyator yozadigan oddiy class'ni qo'lda yozing.", [
  "Class `final` va `java.lang.Record` dan meros oladi.",
  "Har bir komponent uchun `private final` field.",
  "Canonical constructor: barcha komponentlarni qabul qilib, field'larga yozadi.",
  "Accessor'lar: `x()`, `y()` (get prefiksisiz).",
  "equals (barcha komponentlar bo'yicha), hashCode, toString (`Point[x=1, y=2]`)."
], `public final class Point {
  private final int x, y;
  public Point(int x, int y) { this.x = x; this.y = y; }
  public int x() { return x; }
  public int y() { return y; }
  @Override public boolean equals(Object o) {
    return o instanceof Point p && x == p.x && y == p.y;
  }
  @Override public int hashCode() { return Objects.hash(x, y); }
  @Override public String toString() { return "Point[x=" + x + ", y=" + y + "]"; }
}`, "Bitta qatorli record shuncha kodni almashtiradi. DTO va qiymat ob'ektlari uchun ideal."],
[17, 0, "Compact constructor qanday ishlaydi? Undagi qiymatni normallashtirish (masalan, trim) qanday qilinadi?", [
  "Compact constructor'da parametrlar ro'yxati yozilmaydi; komponent nomlari parametr sifatida mavjud bo'ladi.",
  "Tananing kodi avval bajariladi: tekshirish va parametrni qayta yozish mumkin (`name = name.trim();`).",
  "Tana tugagach, kompilyator o'zi `this.name = name;` qo'shadi, ya'ni o'zgartirilgan qiymat field'ga tushadi.",
  "Compact constructor ichida `this.name = ...` yozib bo'lmaydi: kompilyatsiya xatosi."
], `record Email(String value) {
  Email {
    Objects.requireNonNull(value);
    value = value.trim().toLowerCase();        // normallashtirish
    if (!value.contains("@")) throw new IllegalArgumentException("email");
  }   // shu yerda: this.value = value;
}
new Email("  Ali@Mail.UZ ").value();   // "ali@mail.uz"`, "Record ichidagi List komponent baribir o'zgaruvchan: compact constructor'da `list = List.copyOf(list);` qiling."],
[17, 0, "Sealed interface va switch: nega default yozish shart emas? Yangi subclass qo'shilsa nima bo'ladi?", [
  "`sealed interface Shape permits Circle, Square` kompilyatorga barcha mumkin bo'lgan turlarni aytadi.",
  "Pattern-matching switch'da barcha permits turlari yozilsa, kompilyator switch to'liq (exhaustive) ekanini biladi, shuning uchun default kerak emas.",
  "Keyin `Triangle` qo'shilsa, default'siz yozilgan har bir switch kompilyatsiya xatosi beradi. Hech qaysi joy unutilmaydi.",
  "default yozilgan bo'lsa, yangi tur jim default'ga tushib qoladi. Shuning uchun sealed bilan default yozmaslik afzal."
], `sealed interface Shape permits Circle, Square {}
record Circle(double r) implements Shape {}
record Square(double a) implements Shape {}

static double area(Shape s) {
  return switch (s) {
    case Circle c -> Math.PI * c.r() * c.r();
    case Square q -> q.a() * q.a();
  };   // default yo'q
}`, "Bu \"algebraic data types\" deb ataladigan g'oyaning Java'dagi ko'rinishi."],
[17, 1, "Static blokda exception chiqsa nima bo'ladi?", [
  "Static initializatsiyada ushlanmagan exception `ExceptionInInitializerError` ga o'raladi.",
  "Class \"initialization failed\" holatiga o'tadi.",
  "Keyingi har bir urinishda (ob'ekt yaratish yoki static metod chaqirish) `NoClassDefFoundError: Could not initialize class X` chiqadi.",
  "Real loglarda NoClassDefFoundError ko'rsangiz, birinchi ExceptionInInitializerError'ni qidiring: haqiqiy sabab o'sha yerda.",
  "Static blokda checked exception tashlab bo'lmaydi; uni ushlab, RuntimeException'ga o'rash kerak."
], `class Config {
  static final int PORT = Integer.parseInt(System.getenv("PORT"));   // env yo'q -> NFE
}
// 1-chaqiruv:  ExceptionInInitializerError (Caused by: NumberFormatException)
// 2-chaqiruv:  NoClassDefFoundError: Could not initialize class Config`, "Static blokni kichik va xavfsiz tuting: og'ir ishni (fayl, tarmoq) lazy qiling."],

// ---------- 18. Enum ----------
[18, 0, "`enum Color { RED, GREEN }` qanday class'ga kompilyatsiya qilinadi?", [
  "`public final class Color extends java.lang.Enum<Color>` hosil bo'ladi.",
  "Har bir konstanta: `public static final Color RED = new Color(\"RED\", 0);` (nomi va ordinal).",
  "Barcha konstantalarni saqlaydigan yashirin static massiv: `$VALUES`.",
  "`values()` shu massivning nusxasini (clone) qaytaradi, shuning uchun uni tez-tez chaqirish kichik xarajatga ega.",
  "`valueOf(String)` nom bo'yicha qidiradi. Constructor private, shuning uchun boshqa ob'ekt yaratib bo'lmaydi."
], `// Soddalashtirilgan ekvivalent:
public final class Color extends Enum<Color> {
  public static final Color RED = new Color("RED", 0);
  public static final Color GREEN = new Color("GREEN", 1);
  private static final Color[] $VALUES = { RED, GREEN };
  private Color(String name, int ordinal) { super(name, ordinal); }
  public static Color[] values() { return $VALUES.clone(); }
}`, "Konstantalar class yuklanganda (static initializatsiyada) bir marta yaratiladi, shuning uchun enum thread-safe."],
[18, 0, "Thread-safe Singleton'ning 4 usulini yozing va solishtiring.", [
  "Eager: `private static final S INSTANCE = new S();` — oddiy va thread-safe, lekin class yuklanganda darhol yaratiladi.",
  "Holder idiom: ichki static class ichida INSTANCE. Ichki class faqat `getInstance()` birinchi chaqirilganda yuklanadi: lazy va thread-safe (JVM class yuklanishini sinxronlaydi).",
  "Double-checked locking: `volatile` field + ikki marta null tekshirish + synchronized blok. volatile'siz yarim qurilgan ob'ekt ko'rinib qolishi mumkin.",
  "Enum: `enum S { INSTANCE; }` — eng qisqa, serialization va reflection'ga chidamli."
], `class Holder {
  private Holder() {}
  private static class Lazy { static final Holder INSTANCE = new Holder(); }
  public static Holder get() { return Lazy.INSTANCE; }
}

class Dcl {
  private static volatile Dcl inst;
  public static Dcl get() {
    if (inst == null) {
      synchronized (Dcl.class) {
        if (inst == null) inst = new Dcl();
      }
    }
    return inst;
  }
}`, "Spring'da bean'lar standart bo'yicha singleton va buni konteyner boshqaradi, shuning uchun bunday kodni o'zingiz kam yozasiz."],
[18, 0, "Enum bo'lmaganda (Java 5 gacha) xavfsiz konstantalar qanday yozilgan (typesafe enum pattern)?", [
  "`public static final int RED = 0;` kabi int konstantalar tur xavfsizligini bermaydi: rang kutilgan joyga istalgan son berib yuborish mumkin.",
  "Typesafe enum: class final, constructor private, har bir qiymat `public static final` ob'ekt.",
  "Ob'ektlar faqat class ichida yaratiladi, shuning uchun ularni `==` bilan taqqoslash mumkin.",
  "Bu yondashuvda switch, values(), serialization xavfsizligi yo'q edi; Java enum'i bularning hammasini beradi."
], `public final class Color {
  public static final Color RED = new Color("RED");
  public static final Color GREEN = new Color("GREEN");
  private final String name;
  private Color(String name) { this.name = name; }
  @Override public String toString() { return name; }
}`, "Endi bunday yozilmaydi, lekin enum'ning ichki tuzilishini aynan shu yaxshi tushuntiradi."],
[18, 0, "Enum'da State Machine'ni qanday yozasiz? Masalan buyurtma: NEW → PAID → SHIPPED → DELIVERED, bekor qilish faqat NEW yoki PAID'dan.", [
  "Har bir holat qaysi holatlarga o'tish mumkinligini biladi: `canMoveTo(next)` metodi.",
  "Har bir konstanta metodni o'zicha override qiladi yoki ruxsat etilgan o'tishlar EnumSet'da saqlanadi.",
  "O'tish metodi tekshiradi va ruxsat bo'lmasa IllegalStateException tashlaydi.",
  "Afzalligi: barcha qoidalar bir joyda va if/else'lar kodning turli joylariga sochilmaydi."
], `enum Status {
  NEW, PAID, SHIPPED, DELIVERED, CANCELLED;

  boolean canMoveTo(Status next) {
    return switch (this) {
      case NEW       -> next == PAID || next == CANCELLED;
      case PAID      -> next == SHIPPED || next == CANCELLED;
      case SHIPPED   -> next == DELIVERED;
      case DELIVERED, CANCELLED -> false;
    };
  }
}`, "Bazada enum'ni ordinal bilan emas, nomi bilan saqlang (`@Enumerated(EnumType.STRING)`)."],

// ---------- 19. Objects va Javadoc ----------
[19, 0, "`Objects.equals(a, b)` va `Objects.hash(...)` ichkarida qanday yozilgan?", [
  "`Objects.equals`: `return (a == b) || (a != null && a.equals(b));` Avval bir xil reference yoki ikkalasi null tekshiriladi, keyin null emasligi.",
  "`Objects.hash(Object... values)` → `Arrays.hashCode(values)`.",
  "`Arrays.hashCode`: `result = 1; for (e : a) result = 31 * result + (e == null ? 0 : e.hashCode());`.",
  "Shuning uchun `Objects.hash(x)` bitta argument bilan `x.hashCode()` ga teng emas (31 + h). Bitta qiymat uchun `Objects.hashCode(x)` ishlating."
], `public static boolean equals(Object a, Object b) {
  return (a == b) || (a != null && a.equals(b));
}
public static int hash(Object... values) {
  return Arrays.hashCode(values);
}`, "Har chaqiruvda varargs massivi yaratiladi. Odatda bu muammo emas, lekin juda ko'p chaqiriladigan joylarda qo'lda yozish tezroq."],
[19, 0, "Nega constructor boshida `Objects.requireNonNull` qilish yaxshi (fail-fast)?", [
  "Tekshiruvsiz null field'ga jim yozilib qoladi va xato ancha keyin, boshqa joyda NPE bo'lib chiqadi. Uning manbasini topish qiyin.",
  "requireNonNull xatoni darhol, aniq joyda va tushunarli xabar bilan beradi.",
  "Bu \"fail-fast\" tamoyili: noto'g'ri holat yuzaga kelgan zahoti to'xtash.",
  "Qo'shimcha: `requireNonNullElse(x, def)` null o'rniga default beradi; `Objects.checkIndex(i, n)` indeks chegarasini tekshiradi."
], `public Order(String id, Customer c) {
  this.id = Objects.requireNonNull(id, "id null bo'lmasligi kerak");
  this.customer = Objects.requireNonNull(c, "customer");
}`, "Spring va Guava'da ham shunga o'xshash `Assert.notNull`, `Preconditions.checkNotNull` bor."],
[19, 0, "Exception tashlaydigan metod uchun to'liq Javadoc yozing.", [
  "Birinchi gap — qisqa xulosa: u class ro'yxatida (summary) ko'rinadi.",
  "Keyin tafsilotlar: shartlar, yon ta'sirlar, misol (`<pre>{@code ...}</pre>`).",
  "Har bir parametr uchun `@param`, natija uchun `@return`, har bir exception uchun `@throws` (qachon chiqishi bilan).",
  "Bog'liq metodlarga `{@link}` yoki `@see`, versiya uchun `@since`."
], `/**
 * Hisobdan pul yechadi.
 * <p>Balans yetarli bo'lmasa, operatsiya bajarilmaydi.
 *
 * @param amount yechiladigan summa, musbat bo'lishi kerak
 * @return operatsiyadan keyingi balans
 * @throws IllegalArgumentException amount musbat bo'lmasa
 * @throws InsufficientFundsException balans yetarli bo'lmasa
 * @see #deposit(BigDecimal)
 * @since 1.2
 */
public BigDecimal withdraw(BigDecimal amount) throws InsufficientFundsException { ... }`, "Javadoc \"nima\" va \"qanday shartda\" degan savolga javob beradi, \"qanday ichkarida\" degan savolga emas."],

// ---------- 20. Exceptions ----------
[20, 0, "try-catch-finally'ning barcha holatlarda bajarilish tartibi qanday?", [
  "Exception yo'q: try to'liq → finally → blokdan keyingi kod.",
  "Exception chiqdi va catch'ga mos keldi: try exception chiqqan joyda to'xtaydi → mos catch → finally → keyingi kod.",
  "Exception mos catch topmadi: try to'xtaydi → finally → exception metoddan tashqariga chiqadi (keyingi kod bajarilmaydi).",
  "try yoki catch'da return: qaytariladigan qiymat hisoblanib saqlanadi → finally → keyin qaytiladi.",
  "finally ishlamaydigan holatlar: `System.exit()`, JVM qulashi, thread o'ldirilishi yoki cheksiz sikl."
], `static int test() {
  try {
    System.out.println("try");
    throw new RuntimeException("x");
  } catch (RuntimeException e) {
    System.out.println("catch");
    return 1;
  } finally {
    System.out.println("finally");
  }
}
// try -> catch -> finally, natija 1`, "finally'da return yoki throw qilmang: u asl exception'ni yutib yuboradi."],
[20, 0, "try-with-resources'ni kompilyator nimaga aylantiradi? Suppressed exception nima?", [
  "Resurs try'dan oldin yaratiladi; blok tugagach (oddiy yoki exception bilan) `close()` chaqiriladi.",
  "Bir nechta resurs bo'lsa, ular e'lon qilinishiga teskari tartibda yopiladi.",
  "Agar blok exception tashlasa va close() ham exception tashlasa, asosiy exception blokniki bo'lib qoladi, close'niki esa unga `addSuppressed()` bilan qo'shiladi.",
  "Ularni `e.getSuppressed()` bilan olish mumkin. Eski try-finally'da esa close exception'i asl xatoni yo'qotib yuborar edi."
], `try (var in = new FileInputStream("a.txt")) {
  use(in);
}

// Soddalashtirilgan ekvivalent:
var in = new FileInputStream("a.txt");
Throwable primary = null;
try {
  use(in);
} catch (Throwable t) {
  primary = t; throw t;
} finally {
  if (primary != null) {
    try { in.close(); } catch (Throwable s) { primary.addSuppressed(s); }
  } else {
    in.close();
  }
}`, "Java 9+ da oldindan yaratilgan effectively final resursni ham yozish mumkin: `try (in) { ... }`."],
[20, 0, "Exception call stack bo'ylab qanday tarqaladi (stack unwinding)?", [
  "Exception tashlanganda joriy metod bajarilishi to'xtaydi va JVM shu metodda mos catch'ni qidiradi.",
  "Topilmasa, metodning finally'si bajariladi, stack frame yopiladi va exception chaqiruvchi metodga o'tadi.",
  "Bu main'gacha takrorlanadi. Har bir darajada mos catch qidiriladi.",
  "Hech kim ushlamasa, thread tugaydi va `uncaughtExceptionHandler` stack trace'ni System.err'ga chiqaradi.",
  "main thread'da bu dasturni tugatadi (boshqa non-daemon thread'lar bo'lmasa)."
], `static void a() { b(); }
static void b() { c(); }
static void c() { throw new IllegalStateException("c'da xato"); }
// a() -> b() -> c(): exception c -> b -> a -> main bo'ylab ko'tariladi`, "Exception qayerda ushlansa, o'sha yer uni hal qilishi kerak. Faqat log qilib qayta tashlash yoki yutib yuborish ko'pincha xato."],
[20, 0, "O'z exception'ingizni qanday loyihalaysiz: checked yoki unchecked, qaysi constructor'lar kerak?", [
  "Chaqiruvchi bu holatni real hal qila olsa (masalan, fayl topilmasa, boshqasini so'rash), checked (`extends Exception`).",
  "Dasturchi xatosi yoki hal qilib bo'lmaydigan holat bo'lsa, unchecked (`extends RuntimeException`). Zamonaviy kod va Spring asosan unchecked ishlatadi.",
  "Kamida ikki constructor: `(String message)` va `(String message, Throwable cause)`; ikkinchisi asl sababni saqlash uchun.",
  "Kerak bo'lsa qo'shimcha ma'lumot field'lari (masalan, orderId); xabar aniq bo'lishi kerak: nima, qaysi qiymat bilan."
], `public class InsufficientFundsException extends RuntimeException {
  private final BigDecimal needed;
  public InsufficientFundsException(BigDecimal needed) {
    super("Balans yetarli emas, kerak: " + needed);
    this.needed = needed;
  }
  public InsufficientFundsException(String msg, Throwable cause) {
    super(msg, cause);
    this.needed = null;
  }
  public BigDecimal getNeeded() { return needed; }
}`, "Exception'ni nazorat oqimi (if/else o'rniga) sifatida ishlatmang: u qimmat, chunki stack trace yig'iladi."],
[20, 0, "Stack trace'ni qanday o'qiysiz? \"Caused by\" qatorlari nimani bildiradi?", [
  "Birinchi qator: exception turi va xabari.",
  "`at ...` qatorlari chaqiruvlar zanjiri: eng yuqoridagi — exception aynan tashlangan joy, pastga tomon esa uni kim chaqirgani.",
  "Kerakli joyni topish uchun o'z package'ingizga tegishli birinchi qatorni qidiring (kutubxona qatorlarini o'tkazib yuboring).",
  "`Caused by:` — o'ralgan asl sabab (exception chaining). Odatda eng pastdagi Caused by haqiqiy muammoni ko'rsatadi.",
  "`... 12 more` — yuqoridagi trace bilan bir xil qatorlar qisqartirilgan."
], `Exception in thread "main" uz.app.ServiceException: Buyurtma saqlanmadi
    at uz.app.OrderService.save(OrderService.java:42)
    at uz.app.Main.main(Main.java:10)
Caused by: java.sql.SQLException: Connection refused
    at org.postgresql.Driver.connect(Driver.java:285)
    at uz.app.OrderRepo.insert(OrderRepo.java:18)
    ... 2 more`, "Exception'ni o'rab qayta tashlaganda sababni (`cause`) albatta bering, aks holda asl xato izsiz yo'qoladi."],

// ---------- 21. Generics ----------
[21, 0, "Type erasure: kompilyator generic kodni qanday o'zgartiradi?", [
  "Type parametr chegarasi (bound) bilan almashtiriladi: `T` → `Object`, `T extends Number` → `Number`.",
  "Generic qiymat olinadigan joylarga cast qo'shiladi: `String s = list.get(0);` → `String s = (String) list.get(0);`.",
  "Kerak bo'lsa bridge metodlar yaratiladi: `compareTo(Object)` ichida `compareTo(Person)` chaqiriladi.",
  "Natijada bytecode'da `List<String>` va `List<Integer>` bir xil `List`.",
  "Oqibatlari: `new T()`, `new T[]`, `instanceof List<String>`, primitiv type argument, faqat type argument bilan farq qiladigan overload mumkin emas."
], `// Siz yozgan kod:
class Box<T> { T v; T get() { return v; } }
String s = new Box<String>().get();

// Erasure'dan keyin:
class Box { Object v; Object get() { return v; } }
String s = (String) new Box().get();`, "Generics Java 5 da eski kod bilan moslikni saqlash uchun aynan erasure orqali qo'shilgan."],
[21, 0, "List'ning eng katta elementini qaytaradigan generic metodni yozing. Nega `<T extends Comparable<? super T>>`?", [
  "Elementlarni taqqoslash kerak, shuning uchun T Comparable bo'lishi shart: `T extends Comparable<T>`.",
  "Lekin `Dog extends Animal`, `Animal implements Comparable<Animal>` bo'lsa, Dog Comparable<Dog> emas, Comparable<Animal>.",
  "`Comparable<? super T>` T'ni o'zi yoki ota turi orqali taqqoslay oladigan turlarni ham qabul qiladi.",
  "Metod: birinchi elementni max deb olib, qolganlarini compareTo bilan solishtiriladi."
], `static <T extends Comparable<? super T>> T max(List<? extends T> list) {
  if (list.isEmpty()) throw new NoSuchElementException();
  T best = list.get(0);
  for (T x : list)
    if (x.compareTo(best) > 0) best = x;
  return best;
}`, "`Collections.max` aynan shunday imzoga ega. Uni o'qiy olish generics'ni tushunganingizning yaxshi belgisi."],
[21, 0, "Nega `List<Object> o = new ArrayList<String>();` taqiqlangan, `Object[] o = new String[1];` esa ruxsat etilgan?", [
  "Massivlar covariant: `String[]` — `Object[]` ning subtype'i. Lekin `o[0] = 1;` kompilyatsiyadan o'tib, ish vaqtida ArrayStoreException beradi.",
  "Massiv o'z turini ish vaqtida biladi va har bir yozuvni tekshiradi, shuning uchun xato ish vaqtida chiqadi.",
  "Generics erasure tufayli ish vaqtida turini bilmaydi. List<Object> ga ruxsat berilsa, Integer jim kirib qoladi va keyin String sifatida o'qishda ClassCastException chiqadi (heap pollution).",
  "Shuning uchun generics invariant qilingan: xato kompilyatsiyadayoq to'xtatiladi.",
  "Moslashuvchanlik kerak bo'lsa: `List<? extends Object>` (faqat o'qish)."
], `Object[] arr = new String[1];
arr[0] = 1;                     // ArrayStoreException (runtime)

// List<Object> list = new ArrayList<String>();   // compile error
List<? extends Object> ok = new ArrayList<String>();
// ok.add(1);                   // compile error — faqat o'qish`, "\"Kompilyatsiya xatosi ish vaqtidagi xatodan yaxshiroq\" — generics dizaynining asosiy g'oyasi."],
[21, 0, "PECS'ni `Collections.copy(List<? super T> dest, List<? extends T> src)` misolida tushuntiring.", [
  "src'dan faqat o'qiymiz, u producer. `? extends T`: T yoki uning avlodlari ro'yxati bo'lishi mumkin va o'qilgan har bir element albatta T.",
  "dest'ga faqat yozamiz, u consumer. `? super T`: T yoki uning ota turlari ro'yxati bo'lishi mumkin va unga T yozish xavfsiz.",
  "Masalan, `List<Integer>` dan `List<Number>` yoki `List<Object>` ga nusxalash mumkin.",
  "`? extends` ro'yxatiga qo'shib bo'lmaydi (null'dan tashqari); `? super` dan o'qilgan element faqat Object turida bo'ladi."
], `static <T> void copy(List<? super T> dest, List<? extends T> src) {
  for (int i = 0; i < src.size(); i++) dest.set(i, src.get(i));
}
List<Integer> ints = List.of(1, 2);
List<Number> nums = new ArrayList<>(List.of(0, 0));
copy(nums, ints);   // T = Integer`, "Eslab qolish: Producer Extends, Consumer Super."],
[21, 1, "Raw type (`List list = new ArrayList();`) nima va nega xavfli?", [
  "Raw type — generic class'ni type argumentsiz ishlatish. Java 5 gacha yozilgan kod bilan moslik uchun qoldirilgan.",
  "Kompilyator tur tekshiruvini o'chiradi va faqat \"unchecked\" ogohlantirish beradi.",
  "Raw ro'yxatga istalgan narsa qo'shiladi; xato faqat keyin, boshqa joyda cast paytida ClassCastException bo'lib chiqadi.",
  "Turi noma'lum bo'lsa raw emas, `List<?>` ishlating: u xavfsiz, chunki unga yozishga ruxsat bermaydi."
], `List raw = new ArrayList();
raw.add("a");
raw.add(1);                          // ogohlantirish, xato emas
List<String> s = raw;                // unchecked
String x = s.get(1);                 // ClassCastException`, "Yangi kodda raw type yozmang. IntelliJ ularni sariq bilan belgilaydi."],

// ---------- 22. List va ArrayList ----------
[22, 0, "`ArrayList.add(e)` ichkarida qadam-baqadam qanday ishlaydi?", [
  "ArrayList ichida `Object[] elementData` massivi va `size` hisoblagichi bor.",
  "`modCount++`: tuzilma o'zgarishini qayd qiladi (iteratorlar uchun).",
  "`size == elementData.length` (joy tugagan) bo'lsa, grow chaqiriladi: yangi sig'im `old + (old >> 1)`, ya'ni ~1.5 baravar; `Arrays.copyOf` bilan yangi massivga ko'chiriladi.",
  "Bo'sh `new ArrayList<>()` birinchi add'da 10 sig'imli massiv oladi.",
  "`elementData[size] = e; size++`.",
  "O'rtacha O(1) (amortized); grow bo'lgan qadam O(n), lekin u kam uchraydi."
], `// Soddalashtirilgan:
public boolean add(E e) {
  modCount++;
  if (size == elementData.length) elementData = grow(size + 1);
  elementData[size++] = e;
  return true;
}
private Object[] grow(int min) {
  int old = elementData.length;
  int newCap = Math.max(min, old + (old >> 1));
  return Arrays.copyOf(elementData, newCap);
}`, "Element soni oldindan ma'lum bo'lsa, `new ArrayList<>(n)` yoki `ensureCapacity(n)` keraksiz grow'larni oldini oladi."],
[22, 0, "`ArrayList.remove(index)` ichkarida qanday ishlaydi va nega O(n)?", [
  "Indeks tekshiriladi (`Objects.checkIndex`).",
  "O'chiriladigan element eslab qolinadi (qaytarish uchun).",
  "O'ngdagi barcha elementlar bitta chapga suriladi: `System.arraycopy(data, i + 1, data, i, size - i - 1)`.",
  "Oxirgi katak `null` qilinadi (GC uchun) va `size--`, `modCount++`.",
  "Oxirgi elementni o'chirish O(1) (surish yo'q), boshidan o'chirish esa eng qimmati O(n). Massiv sig'imi kichraymaydi (`trimToSize()` bilan qisqartiriladi)."
], `public E remove(int index) {
  Objects.checkIndex(index, size);
  E old = (E) elementData[index];
  int moved = size - index - 1;
  if (moved > 0) System.arraycopy(elementData, index + 1, elementData, index, moved);
  elementData[--size] = null;
  modCount++;
  return old;
}`, "Boshidan ko'p o'chirish kerak bo'lsa, ArrayDeque ishlating."],
[22, 0, "Iterator \"fail-fast\" mexanizmi qanday ishlaydi (modCount)?", [
  "Ro'yxatda `modCount` bor: har bir tuzilmaviy o'zgarishda (add, remove, clear) u oshadi. `set()` tuzilmani o'zgartirmaydi, shuning uchun oshirmaydi.",
  "Iterator yaratilganda `expectedModCount = modCount` nusxalanadi.",
  "Har bir `next()` da `modCount != expectedModCount` bo'lsa, ConcurrentModificationException tashlanadi.",
  "`it.remove()` elementni o'chirib, `expectedModCount` ni ham yangilaydi, shuning uchun xavfsiz.",
  "Bu kafolat emas, \"best effort\": xatoni tez ko'rsatish uchun. Ko'p thread'li xavfsizlik bermaydi."
], `Iterator<Integer> it = list.iterator();
while (it.hasNext()) {
  if (it.next() % 2 == 0) it.remove();   // xavfsiz
}
// yoki
list.removeIf(x -> x % 2 == 0);`, "Tuzoq: oxiridan bitta oldingi elementni for-each ichida o'chirsangiz, exception chiqmaydi: hasNext() false bo'lib qoladi va bitta element tekshirilmay qoladi."],
[22, 0, "Ro'yxatdan shart bo'yicha elementlarni o'chirishning 4 usuli va qaysi biri qachon to'g'ri?", [
  "`removeIf(predicate)` — eng toza va tez (ArrayList'da O(n), bitta o'tish).",
  "Iterator + `it.remove()` — murakkab shart yoki qo'shimcha ish kerak bo'lsa.",
  "Indeks bilan teskari sikl `for (int i = size - 1; i >= 0; i--)` — o'chirish keyingi indekslarni surmaydi. Oldinga sikl esa element o'tkazib yuboradi.",
  "Yangi ro'yxat yaratish (filter) — asl ro'yxat o'zgarmasligi kerak bo'lsa: `list.stream().filter(...).toList()`.",
  "Ishlamaydigan: for-each ichida `list.remove()` va oldinga indeksli siklda `remove(i)` (ketma-ket kelgan ikkinchi elementni o'tkazib yuboradi)."
], `List<Integer> l = new ArrayList<>(List.of(2, 4, 5, 6));

// XATO: oldinga sikl
for (int i = 0; i < l.size(); i++) if (l.get(i) % 2 == 0) l.remove(i);
// natija [4, 5] — 4 o'tkazib yuborildi

// TO'G'RI:
for (int i = l.size() - 1; i >= 0; i--) if (l.get(i) % 2 == 0) l.remove(i);`, "ArrayList'da siklda ko'p `remove(i)` qilish O(n²); removeIf esa O(n)."],
[22, 1, "Ro'yxatdan dublikatlarni tartibni saqlab qanday o'chirasiz? Set'siz-chi?", [
  "Eng oson yo'l: `new ArrayList<>(new LinkedHashSet<>(list))`. LinkedHashSet qo'shilish tartibini saqlaydi, O(n).",
  "Stream: `list.stream().distinct().toList()` — ichida ham LinkedHashSet ishlaydi.",
  "Set'siz: yangi ro'yxatga element faqat unda hali yo'q bo'lsa qo'shiladi (`if (!res.contains(x))`). Bu O(n²), chunki contains chiziqli qidiradi.",
  "Custom ob'ektlarda dublikat equals/hashCode bo'yicha aniqlanadi."
], `List<String> list = List.of("b", "a", "b", "c", "a");
List<String> u1 = new ArrayList<>(new LinkedHashSet<>(list));   // [b, a, c]
List<String> u2 = list.stream().distinct().toList();          // [b, a, c]`, "HashSet ishlatilsa tartib yo'qoladi; TreeSet bo'lsa saralanadi."],

// ---------- 23. LinkedList ----------
[23, 0, "`LinkedList.addLast(e)` va `removeFirst()` ichkarida qanday ishlaydi?", [
  "LinkedList'da `first`, `last` va `size` field'lari bor; har bir Node'da `item`, `prev`, `next`.",
  "addLast: `newNode = new Node(last, e, null)`. Ro'yxat bo'sh bo'lsa (last == null), `first = newNode`; aks holda `last.next = newNode`. Oxirida `last = newNode`, `size++`.",
  "removeFirst: `f = first`; `first = f.next`; yangi first null bo'lmasa `first.prev = null`, null bo'lsa `last = null`. f'ning field'lari null qilinadi (GC uchun), `size--`.",
  "Ikkalasi ham O(1): hech qanday surish yo'q, faqat bir nechta ko'rsatkich o'zgaradi."
], `private static class Node<E> {
  E item; Node<E> next, prev;
  Node(Node<E> prev, E item, Node<E> next) { this.prev = prev; this.item = item; this.next = next; }
}
void linkLast(E e) {
  Node<E> l = last;
  Node<E> n = new Node<>(l, e, null);
  last = n;
  if (l == null) first = n; else l.next = n;
  size++;
}`, "Har bir Node alohida ob'ekt (~24-40 bayt qo'shimcha). Shuning uchun LinkedList ArrayList'dan ancha ko'p xotira oladi."],
[23, 0, "`LinkedList.get(i)` qanday optimallashtirilgan? Siklda `get(i)` ishlatish nega katta xato?", [
  "`get(i)` indeks yarmidan kichik bo'lsa (`i < size >> 1`), boshidan next bilan yuradi; aks holda oxiridan prev bilan.",
  "Bu eng yomon holatni n/2 qadamga qisqartiradi, lekin baribir O(n).",
  "`for (int i = 0; i < list.size(); i++) list.get(i)` LinkedList'da har iteratsiyada qaytadan yuradi: jami O(n²).",
  "10 000 elementda bu ~25 million qadam; for-each (iterator) esa atigi 10 000.",
  "LinkedList'ni doim iterator yoki for-each bilan aylaning."
], `Node<E> node(int index) {
  if (index < (size >> 1)) {
    Node<E> x = first;
    for (int i = 0; i < index; i++) x = x.next;
    return x;
  } else {
    Node<E> x = last;
    for (int i = size - 1; i > index; i--) x = x.prev;
    return x;
  }
}`, "Kod `List` turida yozilgan bo'lsa, ichida qaysi implementatsiya turgani bilinmaydi; shuning uchun indeksli sikl o'rniga for-each xavfsizroq."],
[23, 0, "O'zingiz yozgan bir tomonlama bog'langan ro'yxatni teskari qiling (iterativ). Qadam-baqadam tushuntiring.", [
  "Uchta ko'rsatkich kerak: `prev = null`, `cur = head`, `next`.",
  "Har qadamda: 1) `next = cur.next` (keyingisini saqlab qo'yamiz); 2) `cur.next = prev` (o'qni teskari buramiz); 3) `prev = cur`; 4) `cur = next`.",
  "`cur == null` bo'lganda to'xtaymiz; yangi bosh — prev.",
  "1 → 2 → 3 misolida: [null ← 1] [2 → 3], keyin [null ← 1 ← 2] [3], so'ng null ← 1 ← 2 ← 3.",
  "O(n) vaqt, O(1) xotira."
], `static Node reverse(Node head) {
  Node prev = null, cur = head;
  while (cur != null) {
    Node next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  return prev;
}`, "Eng ko'p beriladigan intervyu masalalaridan biri. Qog'ozda chizib, qo'lda bir marta bajarib ko'ring."],
[23, 1, "Bog'langan ro'yxatning o'rtasini va unda halqa (cycle) borligini qanday topasiz (slow/fast pointers)?", [
  "Ikki ko'rsatkich: slow har safar 1 qadam, fast 2 qadam yuradi.",
  "O'rtani topish: fast oxiriga yetganda slow aynan o'rtada bo'ladi. Bitta o'tish, O(1) xotira.",
  "Halqa (Floyd algoritmi): halqa bo'lsa fast slow'ni albatta quvib yetadi (`slow == fast`); halqa bo'lmasa fast null'ga yetadi.",
  "Halqaning boshini topish: uchrashgandan keyin bitta ko'rsatkichni head'ga qaytarib, ikkalasini 1 qadamdan yurgiziladi; ular halqa boshida uchrashadi."
], `static Node middle(Node head) {
  Node slow = head, fast = head;
  while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
  return slow;
}
static boolean hasCycle(Node head) {
  Node slow = head, fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next; fast = fast.next.next;
    if (slow == fast) return true;
  }
  return false;
}`, "Bu usul massivda takrorlanuvchi sonni topish kabi boshqa masalalarda ham ishlatiladi."],

// ---------- 24. Set ----------
[24, 0, "`HashSet.add(e)` qadam-baqadam qanday ishlaydi? Dublikat qanday aniqlanadi?", [
  "HashSet ichida HashMap bor: `add(e)` aslida `map.put(e, PRESENT) == null`.",
  "`e.hashCode()` hisoblanadi va aralashtiriladi: `h ^ (h >>> 16)`.",
  "Bucket indeksi: `(capacity - 1) & hash`.",
  "Bucket bo'sh bo'lsa, yangi node qo'yiladi va `add` true qaytaradi.",
  "Bo'sh bo'lmasa, bucket'dagi har bir element bilan avval hash, keyin `==` yoki `equals()` taqqoslanadi. Teng topilsa, yangi element qo'shilmaydi va false qaytadi.",
  "Shuning uchun dublikat aniqlash equals va hashCode'ga to'liq bog'liq."
], `public boolean add(E e) {
  return map.put(e, PRESENT) == null;   // PRESENT — umumiy bo'sh Object
}`, "hashCode yomon yozilsa (masalan, doim 1 qaytarsa), barcha elementlar bitta bucket'ga tushadi va HashSet ro'yxatga aylanadi: O(n)."],
[24, 0, "TreeSet'ga Comparator berilganda dublikat nima bo'yicha aniqlanadi? Qanday tuzoq bor?", [
  "TreeSet equals/hashCode'ni umuman ishlatmaydi: faqat `compare(a, b) == 0` bo'lsa elementlar teng hisoblanadi.",
  "Faqat yosh bo'yicha Comparator berilsa, yoshi bir xil turli odamlar \"dublikat\" bo'lib qoladi va ikkinchisi qo'shilmaydi.",
  "Yechim: Comparator barcha muhim field'larni hisobga olishi kerak: `comparing(age).thenComparing(name)`.",
  "Qoida: compare natijasi equals bilan mos bo'lishi kerak (consistent with equals)."
], `Set<Person> s = new TreeSet<>(Comparator.comparing(Person::age));
s.add(new Person("Ali", 20));
s.add(new Person("Vali", 20));
System.out.println(s.size());   // 1 (!)

Set<Person> ok = new TreeSet<>(
    Comparator.comparing(Person::age).thenComparing(Person::name));`, "TreeMap kalitlarida ham xuddi shu muammo bor."],
[24, 0, "HashSet'ga qo'shilgan ob'ektning field'ini o'zgartirsangiz nima bo'ladi?", [
  "Ob'ekt qo'shilganda u eski hashCode bo'yicha tanlangan bucket'ga joylashgan.",
  "equals/hashCode'da ishtirok etuvchi field o'zgarsa, ob'ektning yangi hashCode'i boshqa bucket'ni ko'rsatadi.",
  "`contains(obj)` va `remove(obj)` yangi bucket'dan qidiradi va topmaydi: ob'ekt to'plamda turibdi, lekin unga yetib bo'lmaydi.",
  "Uni yana qo'shish mumkin; natijada to'plamda bir ob'ekt ikki marta bo'ladi.",
  "Qoida: Set elementlari va Map kalitlari immutable bo'lishi kerak (record, String)."
], `Person p = new Person("Ali");      // equals/hashCode name bo'yicha
Set<Person> s = new HashSet<>();
s.add(p);
p.setName("Vali");
System.out.println(s.contains(p));  // false
System.out.println(s.size());       // 1`, "Bu xatoni topish juda qiyin, chunki hech qanday exception chiqmaydi."],
[24, 0, "Ikki ro'yxatning kesishmasini `retainAll` siz qanday topasiz? Murakkabliklarni solishtiring.", [
  "Oddiy ikki ichma-ich sikl (`for a : A`, `for b : B`) O(n·m).",
  "Yaxshiroq: B'ni HashSet'ga qo'yib (O(m)), keyin A bo'ylab `set.contains(a)` tekshiriladi (har biri O(1)). Jami O(n + m).",
  "Natijada dublikat chiqmasligi uchun natijani ham Set'da yig'ish mumkin.",
  "Ikkala ro'yxat saralangan bo'lsa: two pointers, O(n + m) va qo'shimcha xotirasiz."
], `static List<Integer> intersect(List<Integer> a, List<Integer> b) {
  Set<Integer> setB = new HashSet<>(b);
  Set<Integer> res = new LinkedHashSet<>();
  for (Integer x : a) if (setB.contains(x)) res.add(x);
  return new ArrayList<>(res);
}`, "`list.contains` O(n), `set.contains` O(1). Ko'p qidiruv kerak bo'lsa, avval Set'ga o'tkazing."],
[24, 1, "LinkedHashSet qo'shilish tartibini qanday saqlaydi va TreeSet ichida nima bor?", [
  "LinkedHashSet ichida LinkedHashMap bor: odatiy hash jadvalga qo'shimcha ravishda barcha yozuvlar ikki tomonlama bog'langan ro'yxat bilan ulangan.",
  "Aylanishda (iteratsiyada) bucket'lar emas, shu ro'yxat bo'ylab yuriladi; shuning uchun tartib saqlanadi.",
  "TreeSet ichida TreeMap bor, u qizil-qora daraxt (o'zini muvozanatlaydigan binary search tree).",
  "Daraxt balandligi ~log n, shuning uchun add, remove, contains O(log n), aylanish esa saralangan tartibda.",
  "Tanlov: tezlik → HashSet; qo'shilish tartibi → LinkedHashSet; saralash yoki oraliq so'rovlari (floor, ceiling) → TreeSet."
], `Set<String> h = new HashSet<>(List.of("b", "c", "a"));        // tartib kafolatlanmagan
Set<String> l = new LinkedHashSet<>(List.of("b", "c", "a"));  // [b, c, a]
Set<String> t = new TreeSet<>(List.of("b", "c", "a"));        // [a, b, c]`, "Qizil-qora daraxtni o'zingiz yozishingiz shart emas, lekin nega O(log n) ekanini bilish kerak."],

// ---------- 25. Queue ----------
[25, 0, "ArrayDeque ichkarida qanday ishlaydi (aylanma massiv)?", [
  "Ichida massiv va ikkita indeks bor: `head` (birinchi element) va `tail` (keyingi bo'sh joy).",
  "addLast: `elements[tail] = e; tail = (tail + 1) % length` — oxiriga yetganda boshiga aylanib o'tadi.",
  "addFirst: `head = (head - 1 + length) % length; elements[head] = e`.",
  "pollFirst: `e = elements[head]; elements[head] = null; head = (head + 1) % length`.",
  "head va tail uchrashsa (massiv to'lsa), massiv kattalashtiriladi va elementlar tartib bilan yangi massivga ko'chiriladi.",
  "Shuning uchun ikkala uchida ham amallar O(1) va elementlarni surish yo'q."
], `// 4 joyli aylanma massiv, head=2, tail=1:
// indeks:  [0]  [1]  [2]  [3]
// qiymat:   C    -    A    B
// tartib: A (head) -> B -> C   (3 dan keyin 0 ga aylanib o'tadi)`, "ArrayDeque null saqlamaydi, chunki null \"bo'sh\" degan signal sifatida ishlatiladi (poll null qaytaradi)."],
[25, 0, "PriorityQueue ichkarida qanday ishlaydi (binary heap): offer va poll qadamlari.", [
  "Heap massivda saqlanadi: i-elementning bolalari `2i+1` va `2i+2`, ota-onasi `(i-1)/2`. Har bir ota-ona o'z bolalaridan kichik yoki teng (min-heap).",
  "offer (sift up): element oxiriga qo'yiladi; ota-onasidan kichik bo'lsa, ular almashtiriladi. Bu ildizgacha yoki tartib to'g'ri bo'lguncha takrorlanadi: O(log n).",
  "poll (sift down): ildiz (eng kichik) olinadi; oxirgi element ildizga qo'yiladi va kichikroq bolasi bilan almashtirilib pastga tushiriladi: O(log n).",
  "peek O(1) — shunchaki ildiz.",
  "Massiv faqat heap tartibida, to'liq saralanmagan. Shuning uchun for-each saralangan tartib bermaydi."
], `// offer: 5, 1, 4, 2
// [5]
// [1, 5]          1 oxiriga -> 5 dan kichik -> almashtirildi
// [1, 5, 4]
// [1, 2, 4, 5]    2 oxiriga -> otasi 5 -> almashtirildi -> otasi 1 -> to'xtadi
// poll -> 1;  5 ildizga -> [5, 2, 4] -> 2 bilan almashtirildi -> [2, 5, 4]`, "`remove(Object)` va `contains` PriorityQueue'da O(n), chunki qidiruv chiziqli."],
[25, 0, "Qavslar to'g'ri yopilganini (`({[]})`) Deque bilan qanday tekshirasiz?", [
  "Ochiluvchi qavslar stack'ga qo'shiladi (push).",
  "Yopiluvchi qavs kelganda stack bo'sh bo'lsa, xato. Aks holda pop qilingan qavs unga mos bo'lishi kerak; mos bo'lmasa, xato.",
  "Satr tugagandan keyin stack bo'sh bo'lishi kerak; bo'sh bo'lmasa, yopilmagan qavs qolgan.",
  "Stack sifatida `ArrayDeque` ishlatiladi; eskirgan `Stack` class'i emas."
], `static boolean balanced(String s) {
  Deque<Character> st = new ArrayDeque<>();
  for (char c : s.toCharArray()) {
    if (c == '(' || c == '[' || c == '{') st.push(c);
    else if (c == ')' || c == ']' || c == '}') {
      if (st.isEmpty()) return false;
      char o = st.pop();
      if ((c == ')' && o != '(') || (c == ']' && o != '[') || (c == '}' && o != '{')) return false;
    }
  }
  return st.isEmpty();
}`, "Xuddi shu g'oya: IDE'dagi qavslarni moslash, HTML teglarini tekshirish, ifodalarni hisoblash."],
[25, 0, "Katta ro'yxatdan eng katta K ta elementni samarali qanday topasiz?", [
  "To'liq saralash O(n log n) — K kichik bo'lsa ortiqcha ish.",
  "K o'lchamli min-heap: har bir element qo'shiladi; heap K'dan oshsa, eng kichigi `poll` bilan chiqariladi.",
  "Natijada heap'da eng katta K ta element qoladi; heap'ning ildizi esa K-eng katta element.",
  "Murakkablik O(n log K), xotira O(K). Ma'lumot oqim bo'lib kelganda (hammasi xotiraga sig'masa) ham ishlaydi."
], `static List<Integer> topK(List<Integer> nums, int k) {
  PriorityQueue<Integer> pq = new PriorityQueue<>();   // min-heap
  for (int x : nums) {
    pq.offer(x);
    if (pq.size() > k) pq.poll();                        // eng kichigini chiqar
  }
  List<Integer> res = new ArrayList<>(pq);
  res.sort(Comparator.reverseOrder());
  return res;
}`, "Teskari mantiq: eng kichik K ta element uchun max-heap (`Comparator.reverseOrder()`) ishlatiladi."],
[25, 1, "Ikkita stack yordamida Queue'ni qanday yozasiz? Amallar murakkabligi qanday?", [
  "`in` stack'iga faqat qo'shiladi (offer = in.push).",
  "poll yoki peek kerak bo'lganda `out` bo'sh bo'lsa, `in` dagi barcha elementlar `out` ga ko'chiriladi; bunda tartib teskari bo'ladi va eng eski element tepaga chiqadi.",
  "Keyin `out.pop()` qilinadi.",
  "Har bir element ko'pi bilan bir marta ko'chiriladi, shuning uchun amortized O(1)."
], `class MyQueue<T> {
  private final Deque<T> in = new ArrayDeque<>(), out = new ArrayDeque<>();
  void offer(T x) { in.push(x); }
  T poll() { move(); return out.poll(); }
  T peek() { move(); return out.peek(); }
  private void move() { if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop()); }
}`, "Klassik intervyu savoli. Amortized tahlil tushunchasini ham shu misolda tushuntirish qulay."],
[25, 1, "BFS (kenglik bo'yicha qidiruv) uchun Queue qanday ishlatiladi? Masalan, grafda eng qisqa yo'l (qadamlar soni).", [
  "Boshlang'ich tugun queue'ga qo'shiladi va ko'rilgan (visited) deb belgilanadi.",
  "Queue bo'sh bo'lmaguncha: tugun olinadi (poll); uning ko'rilmagan qo'shnilari belgilanib, queue'ga qo'shiladi (offer).",
  "Queue FIFO bo'lgani uchun avval 1 qadam uzoqdagilar, keyin 2 qadamdagilar ko'riladi.",
  "Masofani saqlash uchun Map yoki massiv: `dist[next] = dist[cur] + 1`.",
  "Stack ishlatilsa, bu DFS bo'ladi va eng qisqa yo'l kafolatlanmaydi."
], `static Map<Integer, Integer> bfs(Map<Integer, List<Integer>> g, int start) {
  Map<Integer, Integer> dist = new HashMap<>();
  Deque<Integer> q = new ArrayDeque<>();
  dist.put(start, 0);
  q.offer(start);
  while (!q.isEmpty()) {
    int cur = q.poll();
    for (int nx : g.getOrDefault(cur, List.of()))
      if (!dist.containsKey(nx)) { dist.put(nx, dist.get(cur) + 1); q.offer(nx); }
  }
  return dist;
}`, "Ijtimoiy tarmoqda \"do'stning do'sti\", labirint, xaritada eng kam bekat — hammasi BFS."],

// ---------- 26. Map ----------
[26, 0, "`map.merge(key, value, fn)` qadam-baqadam qanday ishlaydi? Uni merge'siz qanday yozasiz?", [
  "`old = map.get(key)`.",
  "old null bo'lsa (kalit yo'q): `map.put(key, value)` va value qaytariladi. fn umuman chaqirilmaydi.",
  "old bor bo'lsa: `newV = fn.apply(old, value)`.",
  "newV null bo'lsa, kalit o'chiriladi (`remove(key)`); aks holda `put(key, newV)`.",
  "newV qaytariladi.",
  "Ya'ni `merge(w, 1, Integer::sum)`: yangi so'z → 1; bor so'z → eski + 1."
], `// merge(key, 1, Integer::sum) ning ekvivalentlari:

// 1) if/else bilan
Integer old = map.get(key);
if (old == null) map.put(key, 1);
else map.put(key, old + 1);

// 2) getOrDefault bilan (qisqa)
map.put(key, map.getOrDefault(key, 0) + 1);

// 3) merge'ning to'liq mantig'i
V oldV = map.get(key);
V newV = (oldV == null) ? value : fn.apply(oldV, value);
if (newV == null) map.remove(key); else map.put(key, newV);`, "merge'ga value sifatida null berib bo'lmaydi (NPE). fn null qaytarsa, kalit o'chadi: bu \"hisoblagich 0 bo'lsa o'chir\" kabi holatlarda qulay."],
[26, 0, "computeIfAbsent, computeIfPresent va compute qanday farq qiladi? Ularni usiz qanday yozasiz?", [
  "`computeIfAbsent(k, f)`: kalit yo'q (yoki qiymat null) bo'lsa, `v = f.apply(k)` hisoblanib qo'yiladi (v null bo'lmasa). Har doim joriy qiymat qaytadi.",
  "`computeIfPresent(k, f)`: kalit bor bo'lsa `newV = f.apply(k, old)`; newV null bo'lsa kalit o'chiriladi.",
  "`compute(k, f)`: har doim `newV = f.apply(k, old)` (old null bo'lishi mumkin); null qaytarsa, o'chiradi.",
  "computeIfAbsent'ning ekvivalenti: `v = get(k); if (v == null) { v = f.apply(k); if (v != null) put(k, v); } return v;`.",
  "Tipik ishlatilishi: guruhlash `map.computeIfAbsent(dept, d -> new ArrayList<>()).add(emp)`."
], `// computeIfAbsent bilan:
groups.computeIfAbsent(e.dept(), d -> new ArrayList<>()).add(e);

// usiz:
List<Employee> list = groups.get(e.dept());
if (list == null) {
  list = new ArrayList<>();
  groups.put(e.dept(), list);
}
list.add(e);`, "`putIfAbsent(k, new ArrayList<>())` har safar yangi ro'yxat yaratadi (kerak bo'lmasa ham). computeIfAbsent esa faqat kerak bo'lganda yaratadi."],
[26, 0, "`HashMap.put(k, v)` ichkarida qadam-baqadam qanday ishlaydi?", [
  "`hash = h ^ (h >>> 16)`, bunda h = `k.hashCode()` (null kalit uchun 0). Yuqori bitlar pastga aralashtiriladi, chunki indeksda faqat pastki bitlar ishlatiladi.",
  "Jadval hali yaratilmagan bo'lsa, 16 sig'im bilan yaratiladi (lazy).",
  "Indeks: `i = (n - 1) & hash` (n — 2 ning darajasi, shuning uchun bu `hash % n` bilan bir xil, lekin tezroq).",
  "`table[i]` bo'sh bo'lsa, yangi Node qo'yiladi.",
  "Bo'sh bo'lmasa, zanjir bo'ylab yuriladi: hash teng va (`==` yoki `equals`) bo'lgan kalit topilsa, qiymati almashtiriladi va eski qiymat qaytariladi; topilmasa, zanjir oxiriga qo'shiladi.",
  "Zanjir uzunligi 8 dan oshsa (va jadval >= 64 bo'lsa), u qizil-qora daraxtga aylanadi (treeify).",
  "`++size > threshold` (sig'im × 0.75) bo'lsa, resize: jadval 2 baravar kattalashadi."
], `static final int hash(Object key) {
  int h;
  return (key == null) ? 0 : (h = key.hashCode()) ^ (h >>> 16);
}
// indeks:  (n - 1) & hash
// n = 16 -> 0b1111 & hash -> pastki 4 bit`, "Resize'da har bir element yo eski indeksida qoladi, yo `eski + eskiSig'im` indeksiga o'tadi (hash'ning bitta yangi biti bo'yicha). Qayta hash hisoblanmaydi."],
[26, 0, "HashMap'ni aylanib chiqayotganda elementlarni qanday xavfsiz o'chirasiz va qiymat bo'yicha qanday saralaysiz?", [
  "for-each ichida `map.remove(k)` → ConcurrentModificationException.",
  "To'g'ri: `map.entrySet().removeIf(e -> e.getValue() < 10)` yoki `map.values().removeIf(v -> v < 10)`.",
  "Yoki iterator: `it = map.entrySet().iterator(); ... it.remove();`.",
  "HashMap'ni saralab bo'lmaydi: saralangan natija uchun entry'lar ro'yxati olinadi va saralanadi.",
  "Natija tartibini saqlash kerak bo'lsa, LinkedHashMap'ga yig'iladi."
], `map.entrySet().removeIf(e -> e.getValue() == 0);

List<Map.Entry<String, Integer>> list = new ArrayList<>(map.entrySet());
list.sort(Map.Entry.<String, Integer>comparingByValue().reversed());

Map<String, Integer> sorted = new LinkedHashMap<>();
for (var e : list) sorted.put(e.getKey(), e.getValue());`, "keySet(), values(), entrySet() — Map'ning ko'rinishlari (views): ulardan o'chirish asl Map'dan ham o'chiradi."],
[26, 0, "LinkedHashMap bilan LRU kesh qanday yoziladi?", [
  "`new LinkedHashMap<>(capacity, 0.75f, true)` — uchinchi parametr `accessOrder = true`: get yoki put qilingan yozuv ro'yxat oxiriga suriladi.",
  "Shunda ro'yxat boshida eng uzoq ishlatilmagan (Least Recently Used) yozuv turadi.",
  "`removeEldestEntry(eldest)` metodi har put'dan keyin chaqiriladi; u true qaytarsa, eng eski yozuv o'chiriladi.",
  "Override qilib, `size() > max` bo'lganda true qaytariladi: kesh hech qachon max'dan oshmaydi."
], `class LruCache<K, V> extends LinkedHashMap<K, V> {
  private final int max;
  LruCache(int max) { super(16, 0.75f, true); this.max = max; }
  @Override
  protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
    return size() > max;
  }
}
var c = new LruCache<String, Integer>(2);
c.put("a", 1); c.put("b", 2);
c.get("a");          // a yangilandi
c.put("c", 3);       // b o'chiriladi (eng eski)`, "Bu thread-safe emas. Real loyihalarda Caffeine kabi kutubxonalar ishlatiladi, lekin g'oya aynan shu."],
[26, 1, "Stream'siz ro'yxatni guruhlash va har guruhni sanash: `Collectors.groupingBy` ning qo'lda yozilgan ekvivalenti.", [
  "groupingBy(f): har bir element uchun kalit `f(x)` hisoblanadi va `computeIfAbsent(key, k -> new ArrayList<>()).add(x)` qilinadi.",
  "groupingBy(f, counting()): ro'yxat o'rniga hisoblagich, ya'ni `merge(key, 1L, Long::sum)`.",
  "Tartib kerak bo'lsa: saralangan kalitlar uchun TreeMap, uchrash tartibi uchun LinkedHashMap.",
  "Stream versiyasi: `list.stream().collect(Collectors.groupingBy(Person::city, Collectors.counting()))`."
], `Map<String, List<Person>> byCity = new HashMap<>();
for (Person p : people)
  byCity.computeIfAbsent(p.city(), c -> new ArrayList<>()).add(p);

Map<String, Long> countByCity = new TreeMap<>();
for (Person p : people)
  countByCity.merge(p.city(), 1L, Long::sum);

// Stream bilan:
Map<String, Long> s = people.stream()
    .collect(Collectors.groupingBy(Person::city, TreeMap::new, Collectors.counting()));`, "Stream API keyingi mavzularda keladi; uning ichida aynan shu Map metodlari ishlaydi."],
[26, 1, "HashMap'ning sig'imi nega doim 2 ning darajasi? `new HashMap<>(100)` aslida qanday sig'im beradi?", [
  "Indeks `(n - 1) & hash` bilan hisoblanadi; bu faqat n 2 ning darajasi bo'lganda `hash % n` ga teng (n - 1 = 0b111...1 maskasi).",
  "Bit amali bo'lishdan ancha tez va resize'da elementni ko'chirishni oddiy qiladi (bitta bitga qarab).",
  "`new HashMap<>(100)` 100 dan katta yoki teng eng yaqin 2 ning darajasini oladi: 128.",
  "Threshold = 128 × 0.75 = 96. 97-element qo'shilganda resize bo'ladi.",
  "100 ta elementni resize'siz sig'dirish uchun sig'im ~ 100 / 0.75 + 1 bo'lishi kerak. Java 19+ da buning uchun `HashMap.newHashMap(100)` bor."
], `Map<String, Integer> m1 = new HashMap<>(100);            // sig'im 128, threshold 96
Map<String, Integer> m2 = HashMap.newHashMap(100);       // 100 ta element uchun yetarli (Java 19+)`, "Kichik map'larda bu ahamiyatsiz, lekin millionlab elementli map'larda resize sezilarli vaqt oladi."]
];

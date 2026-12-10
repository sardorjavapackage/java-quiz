// Java takrorlash — savollar bazasi.
// Yangi savol qo'shish: QUESTIONS ro'yxatining oxiriga qo'shing (tartib o'zgarsa, saqlangan xatolar adashadi).
// Format: [mavzuId, "savol", `kod (bo'lmasa "")`, ["variant A", "variant B", ...], to'g'riJavobIndeksi(0 dan), "izoh"]
// Kartochka: [mavzuId, "atama / metod", "tushuntirish", `misol kodi (ixtiyoriy)`]

window.TOPICS = [
  [1, "O'rnatish va muhit"],
  [2, "Tokenlar, turlar, o'zgaruvchilar"],
  [3, "Operatorlar"],
  [4, "Control flow"],
  [5, "Metodlar"],
  [6, "String"],
  [7, "Immutable String"],
  [8, "Array"],
  [9, "Formatting"],
  [10, "OOP asoslari"],
  [11, "Encapsulation va Package"],
  [12, "Inheritance"],
  [13, "Polymorphism"],
  [14, "Abstraction va Interface"],
  [15, "Wrapper, Big Numbers, Inner class"],
  [16, "Memory management"],
  [17, "Record, Sealed, Initializer block"],
  [18, "Enum va Design Patterns"],
  [19, "Objects class va Javadoc"],
  [20, "Exceptions"],
  [21, "Generics"],
  [22, "List va ArrayList"],
  [23, "LinkedList"],
  [24, "Set"],
  [25, "Queue va Deque"],
  [26, "Map (Dictionary)"]
];

window.QUESTIONS = [
// ---------- 1. O'rnatish va muhit ----------
[1, "JDK tarkibiga nima kiradi?", "", ["Faqat JVM", "JRE + javac, jar, javadoc kabi dasturchi vositalari", "Faqat IntelliJ IDEA", "Faqat standart kutubxonalar"], 1, "JDK = JRE (JVM + kutubxonalar) + dasturchi vositalari (javac, jar, javadoc, jshell). Dastur yozish uchun JDK, faqat ishga tushirish uchun JRE yetarli."],
[1, "javac buyrug'i nima qiladi?", "", [".class faylni ishga tushiradi", ".java faylni bytecode (.class) ga kompilyatsiya qiladi", "Kodni mashina kodiga to'g'ridan-to'g'ri aylantiradi", "Loyihani .jar ga yig'adi"], 1, "javac Main.java → Main.class (bytecode). Keyin java Main bilan JVM uni bajaradi."],
[1, "\"Write once, run anywhere\" nimaga asoslanadi?", "", ["Java faqat Windows'da ishlaydi", "Bytecode har bir platformadagi o'z JVM'ida bajariladi", "Java kod har doim C++ ga aylantiriladi", "Brauzer Java kodini bajaradi"], 1, "Kompilyator platformaga bog'liq bo'lmagan bytecode chiqaradi; har bir OS uchun alohida JVM uni bajaradi."],
[1, "Qaysi main metodi imzosi to'g'ri?", "", ["public void main(String[] args)", "public static void main(String[] args)", "static int main(String args)", "public static main(String[] args)"], 1, "JVM aynan public static void main(String[] args) ni qidiradi. static — ob'ekt yaratmasdan chaqirish uchun."],
[1, "Main.java faylida public class qanday nomlanishi shart?", "", ["Istalgan nom", "Main", "main", "MainClass"], 1, "public class nomi fayl nomi bilan (katta-kichik harfigacha) bir xil bo'lishi shart."],
[1, "jshell nima?", "", ["Linux terminali", "Java 9+ dagi REPL — kodni darhol sinab ko'rish vositasi", "Java uchun IDE", "Build vositasi"], 1, "jshell'da class va main yozmasdan bitta qatorni yozib natijasini ko'rasiz."],
[1, "JIT kompilyator nima qiladi?", "", ["Java kodini bytecode ga aylantiradi", "Ko'p bajariladigan bytecode qismlarini ish vaqtida mashina kodiga aylantirib tezlashtiradi", "Xatolarni tuzatadi", "Xotirani tozalaydi"], 1, "JIT (Just-In-Time) JVM ichida ishlaydi: \"issiq\" kodni native kodga kompilyatsiya qiladi."],

// ---------- 2. Tokenlar, turlar, o'zgaruvchilar ----------
[2, "int turi necha bit?", "", ["8", "16", "32", "64"], 2, "byte 8, short 16, int 32, long 64 bit. int oralig'i: -2 147 483 648 … 2 147 483 647."],
[2, "Bu kod kompilyatsiya bo'ladimi?", `float f = 3.14;`, ["Ha", "Yo'q — 3.14 double, 3.14f yozish kerak", "Ha, lekin f = 3 bo'ladi", "Ha, ogohlantirish bilan"], 1, "Kasr literal standart bo'yicha double. float uchun f suffiksi kerak: 3.14f."],
[2, "Nima chiqadi?", `char c = 'A';
System.out.println(c + 1);`, ["B", "66", "A1", "Xato"], 1, "char + int → int. 'A' kodi 65, natija 66. B ni olish uchun (char)(c + 1) kerak."],
[2, "Nima chiqadi?", `byte b = (byte) 130;
System.out.println(b);`, ["130", "-126", "127", "Xato"], 1, "byte oralig'i -128..127. 130 sig'maydi, ortiqcha bitlar kesiladi: 130 - 256 = -126."],
[2, "Qaysi identifikator noto'g'ri?", "", ["_name", "$price", "2value", "userAge"], 2, "Identifikator raqam bilan boshlanmaydi. Harf, _ yoki $ bilan boshlanishi mumkin."],
[2, "Initsializatsiya qilinmagan lokal o'zgaruvchini ishlatsak nima bo'ladi?", `int x;
System.out.println(x);`, ["0 chiqadi", "null chiqadi", "Kompilyatsiya xatosi", "Tasodifiy son"], 2, "Lokal o'zgaruvchilar default qiymat olmaydi. Class field'lari esa default oladi (int → 0)."],
[2, "Katta sonni long ga yozishning to'g'ri usuli?", "", ["long n = 10000000000;", "long n = 10000000000L;", "long n = (long) \"10000000000\";", "long n = 10000000000d;"], 1, "Butun literal standart bo'yicha int. int oralig'idan katta son uchun L suffiksi shart."],
[2, "var haqida qaysi gap to'g'ri? (Java 10+)", "", ["var x; — keyin qiymat berish mumkin", "var faqat lokal o'zgaruvchida, qiymat bilan birga ishlaydi", "var class field bo'la oladi", "var turi ish vaqtida o'zgaradi"], 1, "var — kompilyator turini qiymatdan aniqlaydi. Tur o'zgarmaydi, faqat lokal o'zgaruvchilarda."],
[2, "'\\u0041' qaysi belgi?", "", ["a", "A", "1", "@"], 1, "\\u0041 — Unicode kodi 65, ya'ni 'A'. Java char'i UTF-16 da 16 bit."],

// ---------- 3. Operatorlar ----------
[3, "Nima chiqadi?", `System.out.println(7 / 2);
System.out.println(7.0 / 2);`, ["3.5 va 3.5", "3 va 3.5", "3 va 3", "4 va 3.5"], 1, "int / int → butun qism (kasr tashlanadi). Bittasi double bo'lsa — kasrli bo'lish."],
[3, "Nima chiqadi?", `int x = 5;
int y = x++ + ++x;
System.out.println(x + " " + y);`, ["7 12", "7 11", "6 11", "7 13"], 0, "x++ 5 ni beradi (keyin x=6), ++x avval oshiradi (x=7) va 7 ni beradi. y = 5 + 7 = 12."],
[3, "Nima chiqadi?", `System.out.println(-7 % 3);`, ["2", "-1", "1", "-2"], 1, "Java'da % natijasining ishorasi chap operand ishorasiga teng: -7 % 3 = -1."],
[3, "Nima chiqadi?", `System.out.println("" + 1 + 2);
System.out.println(1 + 2 + "");`, ["12 va 12", "3 va 3", "12 va 3", "3 va 12"], 2, "Chapdan o'ngga hisoblanadi. String bilan boshlansa — ulanadi; avval sonlar qo'shilsa — 3, keyin String."],
[3, "&& va & farqi nimada (boolean uchun)?", "", ["Farqi yo'q", "&& short-circuit: chap tomon false bo'lsa o'ng tomon tekshirilmaydi", "& tezroq ishlaydi", "&& faqat sonlar uchun"], 1, "a != null && a.length() > 0 — xavfsiz. & bilan ikkala tomon ham hisoblanadi va NPE bo'lishi mumkin."],
[3, "Nima chiqadi?", `int i = 10;
i += 5.5;
System.out.println(i);`, ["15.5", "15", "Kompilyatsiya xatosi", "16"], 1, "+= kabi compound operatorlar yashirin cast qiladi: i = (int)(i + 5.5) = 15. i = i + 5.5 esa xato berardi."],
[3, "Nima chiqadi?", `System.out.println(Integer.MAX_VALUE + 1);`, ["2147483648", "-2147483648", "OverflowException", "0"], 1, "int to'lib ketsa (overflow) xato bermaydi — eng kichik qiymatga aylanadi."],
[3, "5 & 3, 5 | 3, 5 ^ 3 natijalari?", "", ["1, 7, 6", "8, 7, 2", "1, 8, 6", "0, 7, 6"], 0, "101 & 011 = 001 (1); 101 | 011 = 111 (7); 101 ^ 011 = 110 (6)."],
[3, "Nima bo'ladi?", `System.out.println(10 / 0);
System.out.println(10.0 / 0);`, ["Ikkalasi ham ArithmeticException", "Birinchisi ArithmeticException; ikkinchisi Infinity", "0 va 0.0", "Ikkalasi ham Infinity"], 1, "Butun songa 0 ga bo'lish → ArithmeticException. Kasrli sonda → Infinity (yoki NaN)."],

// ---------- 4. Control flow ----------
[4, "Nima chiqadi?", `int x = 2;
switch (x) {
  case 1: System.out.print("A");
  case 2: System.out.print("B");
  case 3: System.out.print("C");
  default: System.out.print("D");
}`, ["B", "BC", "BCD", "D"], 2, "break bo'lmasa fall-through: mos case'dan boshlab pastdagilarning hammasi bajariladi."],
[4, "Arrow (->) switch'ning klassik switch'dan asosiy farqi?", "", ["Tezroq ishlaydi", "Fall-through yo'q, break kerak emas, qiymat qaytara oladi", "Faqat String bilan ishlaydi", "default kerak emas"], 1, "Java 14+: case 1 -> \"Bir\"; — faqat shu tarmoq bajariladi. Blokdan qiymat yield bilan qaytariladi."],
[4, "switch expression ichidagi blokdan qiymat qaytaradigan kalit so'z?", "", ["return", "break", "yield", "give"], 2, "case 3 -> { int k = x * 2; yield k; } — yield blokdan qiymat beradi."],
[4, "do-while sikli haqida to'g'ri gap?", "", ["Shart false bo'lsa umuman bajarilmaydi", "Kamida bir marta bajariladi", "Faqat massivlar uchun", "break ishlatib bo'lmaydi"], 1, "Shart siklning oxirida tekshiriladi, shuning uchun tana kamida bir marta ishlaydi."],
[4, "Nima chiqadi?", `for (int i = 0; i < 5; i++) {
  if (i == 2) continue;
  if (i == 4) break;
  System.out.print(i);
}`, ["0123", "013", "01", "0134"], 1, "i=2 da continue (o'tkazib yuboriladi), i=4 da break (sikl tugaydi). Chiqadi: 0,1,3."],
[4, "Bu kod kompilyatsiya bo'ladimi?", `int x = 5;
if (x = 5) { System.out.println("ok"); }`, ["Ha, ok chiqadi", "Yo'q — if ichida boolean kerak, x = 5 esa int", "Ha, hech narsa chiqmaydi", "Ish vaqtida xato"], 1, "C++ dan farqli, Java'da int boolean'ga aylanmaydi. Taqqoslash uchun == kerak."],
[4, "Scanner'da nextInt() dan keyin nextLine() bo'sh qator qaytaradi. Nega?", "", ["Scanner buzilgan", "nextInt() qatordagi Enter (\\n) belgisini o'qimay qoldiradi", "nextLine() faqat raqam o'qiydi", "Buffer to'lgan"], 1, "nextInt() dan keyin qo'shimcha scanner.nextLine() chaqirib qolgan \\n ni yutib yuboring."],
[4, "Klassik switch qaysi turni QABUL QILMAYDI?", "", ["String", "enum", "char", "long"], 3, "switch: byte, short, char, int, ularning wrapper'lari, String, enum. long, float, double, boolean — yo'q."],
[4, "Nima chiqadi?", `int a = 7;
String s = a % 2 == 0 ? "juft" : "toq";
System.out.println(s);`, ["juft", "toq", "true", "Xato"], 1, "Ternary: shart ? rost_bo'lsa : yolg'on_bo'lsa. 7 % 2 = 1, demak \"toq\"."],

// ---------- 5. Metodlar ----------
[5, "Nima chiqadi?", `static void change(int[] a) {
  a[0] = 99;
  a = new int[]{1};
}
// main ichida:
int[] arr = {5};
change(arr);
System.out.println(arr[0]);`, ["5", "99", "1", "Xato"], 1, "Java har doim pass-by-value: reference nusxasi beriladi. a[0]=99 asl massivni o'zgartiradi, a = new ... esa faqat lokal nusxani."],
[5, "Method overloading uchun nima farq qilishi SHART?", "", ["Faqat qaytarish turi", "Parametrlar ro'yxati (soni, turi yoki tartibi)", "Access modifier", "Metod nomi"], 1, "Faqat return turi bilan farq qiluvchi ikkita metod — kompilyatsiya xatosi."],
[5, "Varargs haqida qaysi gap to'g'ri?", "", ["Bir nechta varargs parametr bo'lishi mumkin", "Varargs faqat oxirgi parametr bo'ladi va bitta bo'ladi", "Varargs faqat int uchun", "Varargs'ga massiv berib bo'lmaydi"], 1, "static int sum(String label, int... nums) — nums ichkarida int[] sifatida ishlaydi."],
[5, "Static metod ichidan instance field'ga to'g'ridan-to'g'ri murojaat qilsa nima bo'ladi?", "", ["Ishlaydi", "Kompilyatsiya xatosi", "null qaytaradi", "Ish vaqtida xato"], 1, "Static metod ob'ektga bog'liq emas, demak qaysi ob'ektning field'i ekanini bilmaydi. Avval ob'ekt yarating."],
[5, "Base case'siz rekursiya nima bilan tugaydi?", "", ["OutOfMemoryError", "StackOverflowError", "NullPointerException", "Cheksiz ishlaydi"], 1, "Har chaqiruv stack'ga yangi frame qo'shadi; stack to'lganda StackOverflowError."],
[5, "Qaysi metod chaqiriladi?", `static void f(long x)    { System.out.print("long"); }
static void f(Integer x) { System.out.print("Integer"); }
// main:
f(5);`, ["long", "Integer", "Xato: noaniq", "int"], 0, "Overload tanlash tartibi: aniq mos → widening (kengaytirish) → boxing → varargs. Widening boxing'dan ustun."],
[5, "void metodda return ishlatish mumkinmi?", "", ["Yo'q", "Ha, qiymatsiz: return;", "Faqat return null;", "Faqat oxirgi qatorda"], 1, "return; metodni muddatidan oldin tugatadi, qiymat qaytarmaydi."],
[5, "Method chaining (sb.append(\"a\").append(\"b\")) qanday ishlaydi?", "", ["Metod void qaytaradi", "Har bir metod this (o'zini) qaytaradi", "Static metodlar orqali", "Lambda orqali"], 1, "Metod ob'ektning o'zini qaytarsa, natijaga yana metod chaqirish mumkin. StringBuilder, Builder pattern shunday."],

// ---------- 6. String ----------
[6, "String uzunligi va massiv uzunligi qanday olinadi?", "", ["s.length va arr.length()", "s.length() va arr.length", "s.size() va arr.size()", "Ikkalasi ham length()"], 1, "String'da length() — metod. Massivda length — field (qavssiz)."],
[6, "Nima chiqadi?", `System.out.println("Hello".substring(1, 3));`, ["Hel", "el", "ell", "ello"], 1, "substring(begin, end): begin kiradi, end kirmaydi. Indeks 1 va 2: \"el\"."],
[6, "Nima chiqadi?", `String[] p = "a,b,,c".split(",");
System.out.println(p.length);`, ["3", "4", "5", "2"], 1, "Natija: [\"a\", \"b\", \"\", \"c\"]. O'rtadagi bo'sh element qoladi (faqat oxiridagi bo'shlar tashlanadi)."],
[6, "\"Java\".indexOf(\"x\") nima qaytaradi?", "", ["0", "null", "-1", "Exception"], 2, "Topilmasa -1. contains() esa boolean qaytaradi."],
[6, "Nima chiqadi?", `String s = "   ";
System.out.println(s.isEmpty() + " " + s.isBlank());`, ["true true", "false true", "false false", "true false"], 1, "isEmpty() — uzunlik 0 mi. isBlank() (Java 11) — faqat bo'sh joylardan iboratmi."],
[6, "Integer.parseInt(\"12a\") nima qiladi?", "", ["12 qaytaradi", "0 qaytaradi", "NumberFormatException tashlaydi", "null qaytaradi"], 2, "String to'liq son bo'lmasa NumberFormatException. Foydalanuvchi kiritganini try-catch bilan o'qing."],
[6, "\"abc\".compareTo(\"abd\") natijasi?", "", ["0", "Manfiy son", "Musbat son", "false"], 1, "compareTo: teng bo'lsa 0, chapdagisi lug'atda oldin kelsa manfiy, keyin kelsa musbat. 'c'-'d' = -1."],
[6, "replace va replaceAll farqi?", "", ["Farqi yo'q", "replaceAll birinchi argumentni regex sifatida qabul qiladi", "replace faqat birinchisini almashtiradi", "replaceAll faqat char uchun"], 1, "\"a.b.c\".replaceAll(\".\", \"-\") → \"-----\" (nuqta regex'da istalgan belgi). replace(\".\", \"-\") → \"a-b-c\"."],
[6, "Nima chiqadi?", `System.out.println(String.join("-", "a", "b", "c"));`, ["abc", "a-b-c", "-a-b-c-", "[a, b, c]"], 1, "String.join(ajratuvchi, elementlar...) — elementlarni orasiga ajratuvchi qo'yib ulaydi."],

// ---------- 7. Immutable String ----------
[7, "Nima chiqadi?", `String s = "Java";
s.concat(" 17");
s.toUpperCase();
System.out.println(s);`, ["Java 17", "JAVA 17", "Java", "JAVA"], 2, "String immutable: metodlar YANGI String qaytaradi. Natijani s = s.concat(...) qilib saqlash kerak."],
[7, "Nima chiqadi?", `String a = "hi";
String b = "hi";
String c = new String("hi");
System.out.println((a == b) + " " + (a == c));`, ["true true", "true false", "false false", "false true"], 1, "Literal'lar String Pool'dan bitta ob'ektni oladi. new String doim heap'da yangi ob'ekt yaratadi."],
[7, "Nima chiqadi?", `String a = "hi";
String c = new String("hi").intern();
System.out.println(a == c);`, ["true", "false", "Xato", "null"], 0, "intern() pool'dagi nusxani qaytaradi, shuning uchun a bilan bir xil reference."],
[7, "Nima chiqadi?", `final String x = "a";
String y = x + "b";
System.out.println(y == "ab");`, ["true", "false", "Xato", "ab"], 0, "x final va literal — compile-time constant. Kompilyator \"ab\" ni oldindan hisoblaydi, natija pool'dan olinadi. final bo'lmasa false bo'lardi."],
[7, "String nima uchun immutable qilingan? Qaysi biri sabab EMAS?", "", ["String Pool ishlashi uchun", "Thread-safety", "hashCode'ni keshlash", "Xotirani har doim kamroq ishlatish uchun"], 3, "Asosiy sabablar: pool, xavfsizlik (parol, URL, class nomlari), thread-safety, hashCode keshi. Ko'p o'zgartirishda esa aksincha ko'p ob'ekt yaratiladi."],
[7, "String strukturasi qanday tuzilgan? (Java 9+ Compact Strings)", "", ["char[] va har belgi 2 bayt", "byte[] va coder (LATIN1 yoki UTF16)", "int[]", "StringBuilder ichida"], 1, "Faqat Latin-1 belgilari bo'lsa har belgi 1 bayt — xotira deyarli 2 baravar tejaladi."],
[7, "Immutable class yozishda qaysi qoida KERAK EMAS?", "", ["Class'ni final qilish", "Field'larni private final qilish", "Setter'lar yozish", "Mutable field'larning nusxasini (defensive copy) qaytarish"], 2, "Immutable class'da setter bo'lmaydi. O'zgarish kerak bo'lsa yangi ob'ekt qaytariladi (withX(...))."],
[7, "Ikki String mazmunini taqqoslashning to'g'ri usuli?", "", ["a == b", "a.equals(b)", "a = b", "a.compare(b)"], 1, "== reference'ni (manzilni) taqqoslaydi, equals() mazmunni. null bo'lishi mumkin bo'lsa Objects.equals(a, b)."],

// ---------- 8. Array ----------
[8, "new String[3] massivining elementlari dastlab nima?", "", ["\"\"", "null", "\"null\"", "Xato"], 1, "Default qiymatlar: sonlar → 0, boolean → false, char → '\\u0000', reference turlar → null."],
[8, "Nima chiqadi?", `int[] a = {1, 2, 3};
int[] b = a;
b[0] = 9;
System.out.println(a[0]);`, ["1", "9", "Xato", "0"], 1, "b = a nusxa olmaydi — ikkalasi bitta massivga ishora qiladi. Nusxa uchun Arrays.copyOf yoki a.clone()."],
[8, "int[] arr = {1,2,3}; System.out.println(arr); nima chiqaradi?", "", ["[1, 2, 3]", "1 2 3", "[I@1b6d3586 kabi narsa", "Xato"], 2, "Massiv toString'ni override qilmagan. Chiroyli chiqarish uchun Arrays.toString(arr)."],
[8, "arr[arr.length] ga murojaat qilsa nima bo'ladi?", "", ["Oxirgi element", "0", "ArrayIndexOutOfBoundsException", "null"], 2, "Indekslar 0 dan length-1 gacha. Oxirgi element: arr[arr.length - 1]."],
[8, "Arrays.binarySearch ishlashi uchun nima shart?", "", ["Massiv bo'sh bo'lmasligi", "Massiv saralangan bo'lishi", "Massiv String bo'lishi", "Hech narsa"], 1, "Binary search faqat saralangan massivda to'g'ri ishlaydi. Avval Arrays.sort(arr)."],
[8, "Nima chiqadi?", `int[] a = {1, 2};
int[] b = {1, 2};
System.out.println((a == b) + " " + Arrays.equals(a, b));`, ["true true", "false true", "false false", "true false"], 1, "== reference'ni taqqoslaydi (ikki xil massiv). Arrays.equals elementlarni taqqoslaydi."],
[8, "Jagged (tishli) massiv qanday yaratiladi?", "", ["int[][] m = new int[][3];", "int[][] m = new int[3][]; m[0] = new int[2];", "int m[3][];", "int[][] m = new int[];"], 1, "Faqat birinchi o'lcham majburiy. Har bir qator alohida, har xil uzunlikda yaratiladi."],
[8, "Massiv o'lchamini yaratilgandan keyin o'zgartirish mumkinmi?", "", ["Ha, arr.length = 10", "Ha, arr.resize(10)", "Yo'q — o'lcham qat'iy; kerak bo'lsa yangi massiv yoki ArrayList", "Faqat kichraytirish mumkin"], 2, "Arrays.copyOf(arr, 10) — kattaroq yangi massiv yaratadi. Dinamik o'lcham kerak bo'lsa ArrayList."],

// ---------- 9. Formatting ----------
[9, "Nima chiqadi?", `System.out.printf("%.2f%n", 3.14159);`, ["3.14159", "3.14", "3.1", "3.15"], 1, "%.2f — verguldan keyin 2 xona, yaxlitlanadi. %n — platformaga mos yangi qator."],
[9, "Nima chiqadi? (| belgilari chegarani ko'rsatadi)", `System.out.printf("|%5d|%-5d|%n", 42, 42);`, ["|42   |   42|", "|   42|42   |", "|00042|42   |", "|42|42|"], 1, "%5d — 5 joy, o'ngga hizalangan. %-5d — chapga hizalangan."],
[9, "Nima chiqadi?", `System.out.printf("%05d", 42);`, ["42000", "00042", "   42", "42"], 1, "0 flagi bo'sh joylarni nol bilan to'ldiradi."],
[9, "printf(\"%d\", 3.5) nima qiladi?", "", ["3 chiqaradi", "4 chiqaradi", "IllegalFormatConversionException", "3.5 chiqaradi"], 2, "%d faqat butun sonlar uchun. double uchun %f."],
[9, "printf va String.format farqi?", "", ["Farqi yo'q", "printf ekranga chiqaradi, String.format String qaytaradi", "String.format tezroq", "printf faqat sonlar uchun"], 1, "String msg = String.format(\"%s: %d\", nom, yosh); — keyin istalgan joyda ishlatasiz. Java 15+: \"%s\".formatted(x)."],
[9, "Math.round(2.5) va Math.round(-2.5) natijalari?", "", ["3 va -3", "3 va -2", "2 va -2", "2 va -3"], 1, "Math.round = floor(x + 0.5). 2.5 → 3, -2.5 → floor(-2.0) = -2."],
[9, "Math.ceil(2.1) va Math.floor(-2.1)?", "", ["3.0 va -3.0", "2.0 va -2.0", "3 va -2", "3.0 va -2.0"], 0, "ceil — yuqoriga (3.0), floor — pastga (-3.0). Ikkalasi double qaytaradi."],
[9, "DecimalFormat shablonida '0' va '#' farqi?", "", ["Farqi yo'q", "'0' raqam bo'lmasa ham 0 ko'rsatadi, '#' ko'rsatmaydi", "'#' faqat butun son uchun", "'0' faqat kasr uchun"], 1, "new DecimalFormat(\"0.00\").format(5) → 5.00; new DecimalFormat(\"#.##\").format(5) → 5."],
[9, "%,d formatining vazifasi?", "", ["Vergul bilan ajratilgan ro'yxat", "Minglik ajratgichlar qo'yadi: 1,234,567", "Kasr qismini ko'rsatadi", "Sonni o'n oltilikka o'tkazadi"], 1, "Ajratgich belgisi Locale'ga bog'liq (US: vergul, ba'zi tillarda bo'sh joy)."],

// ---------- 10. OOP asoslari ----------
[10, "Class va ob'ekt farqi?", "", ["Farqi yo'q", "Class — shablon (chizma), ob'ekt — shu shablondan yaratilgan nusxa", "Ob'ekt — shablon, class — nusxa", "Class faqat static metodlardan iborat"], 1, "Car class — chizma; new Car() — xotirada (heap'da) yaratilgan aniq mashina."],
[10, "Default (parametrsiz) constructor qachon avtomatik qo'shiladi?", "", ["Har doim", "Class'da birorta ham constructor yozilmagan bo'lsa", "Hech qachon", "Faqat abstract class'da"], 1, "Agar Person(String name) yozsangiz, new Person() endi ishlamaydi — uni o'zingiz yozishingiz kerak."],
[10, "this(...) chaqiruvi haqida to'g'ri gap?", "", ["Istalgan qatorda bo'lishi mumkin", "Constructor'ning birinchi qatorida bo'lishi shart", "Metodlarda ishlatiladi", "Static metoddan chaqiriladi"], 1, "this(...) — bir constructor'dan boshqasini chaqirish (constructor chaining). Faqat birinchi qator."],
[10, "Static field haqida to'g'ri gap?", "", ["Har ob'ektda alohida nusxa", "Class'ga tegishli, barcha ob'ektlar uchun bitta", "Faqat static metodda o'zgaradi", "final bo'lishi shart"], 1, "Masalan, static int count — nechta ob'ekt yaratilganini sanash uchun."],
[10, "toString() override qilinmasa ob'ekt qanday chiqadi?", "", ["Field'lari bilan", "Person@1b6d3586 kabi", "null", "Bo'sh qator"], 1, "Object.toString() → ClassNomi@hashCode(hex). Override qilib o'qiladigan matn qaytaring."],
[10, "equals() ni override qilsangiz yana nimani albatta override qilish kerak?", "", ["toString()", "hashCode()", "clone()", "finalize()"], 1, "Qoida: equals bo'yicha teng ob'ektlar bir xil hashCode berishi shart. Aks holda HashMap/HashSet noto'g'ri ishlaydi."],
[10, "Person[] people = new Person[3]; nechta Person ob'ekti yaratadi?", "", ["3", "0", "1", "4"], 1, "Faqat 3 ta reference uchun joy yaratiladi, hammasi null. Ob'ektlarni alohida new Person() bilan yaratish kerak."],
[10, "public void Person() { } — bu nima?", "", ["Constructor", "Oddiy metod (constructor'da qaytarish turi bo'lmaydi)", "Kompilyatsiya xatosi", "Static blok"], 1, "Constructor'da hech qanday qaytarish turi (hatto void ham) yozilmaydi. void yozilsa — bu oddiy metod."],
[10, "Barcha class'larning ota class'i qaysi?", "", ["Class", "Object", "Main", "System"], 1, "extends yozilmasa ham har bir class java.lang.Object'dan meros oladi: equals, hashCode, toString, getClass..."],

// ---------- 11. Encapsulation va Package ----------
[11, "Access modifier'larni ochiqlik bo'yicha tartiblang (yopiqdan ochiqqa):", "", ["public, protected, default, private", "private, default, protected, public", "private, protected, default, public", "default, private, protected, public"], 1, "private — faqat class ichida; default — package ichida; protected — package + subclass'lar; public — hamma joyda."],
[11, "Encapsulation'ning asosiy g'oyasi?", "", ["Hamma field'larni public qilish", "Ma'lumotni private qilib, unga faqat nazorat qilinadigan metodlar orqali kirish", "Faqat static metodlar yozish", "Meros olish"], 1, "setAge(int age) ichida if (age < 0) throw ... — noto'g'ri qiymat kirmaydi."],
[11, "package e'loni fayldagi qaysi joyda bo'lishi kerak?", "", ["Oxirida", "Birinchi statement (izohlardan keyin)", "import'dan keyin", "class ichida"], 1, "Tartib: package → import'lar → class."],
[11, "Qaysi package import qilinmasa ham avtomatik mavjud?", "", ["java.util", "java.io", "java.lang", "java.time"], 2, "String, Math, System, Integer, Object — java.lang'da, shuning uchun import kerak emas."],
[11, "import java.util.*; java.util.function.Function'ni ham import qiladimi?", "", ["Ha", "Yo'q — * ichki (sub) package'larni qamramaydi", "Faqat Java 17+ da", "Faqat static import bilan"], 1, "java.util.function alohida package. Uni alohida import qilish kerak."],
[11, "Top-level (eng tashqi) class qanday access modifier'ga ega bo'la oladi?", "", ["Faqat public yoki default", "private ham bo'la oladi", "Faqat protected", "Istalgan"], 0, "private/protected faqat ichki (nested) class'lar uchun mumkin."],
[11, "Default (modifier'siz) field'ga boshqa package'dagi class murojaat qila oladimi?", "", ["Ha", "Yo'q", "Faqat subclass bo'lsa", "Faqat static bo'lsa"], 1, "Default = package-private. Boshqa package'dan, hatto subclass ham ko'ra olmaydi (buning uchun protected kerak)."],
[11, "Package nomlash odati?", "", ["MyPackage", "teskari domen, kichik harf: uz.company.project", "COM.COMPANY", "my-package"], 1, "Teskari domen nom to'qnashuvining oldini oladi. Faqat kichik harflar."],

// ---------- 12. Inheritance ----------
[12, "Nima chiqadi?", `class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }
class C extends B { C() { System.out.print("C"); } }
// main:
new C();`, ["C", "CBA", "ABC", "AC"], 2, "Har constructor avval super() ni chaqiradi — ota class'lar birinchi qurib olinadi."],
[12, "Java'da class nechta class'dan extends qila oladi?", "", ["Cheksiz", "Faqat bitta", "Ikkita", "Hech qanday"], 1, "Single inheritance (diamond muammosidan qochish uchun). Interface'lar esa ko'p bo'lishi mumkin."],
[12, "Ota class'da faqat Animal(String name) constructor bor. Bola class constructor'ida super(...) yozilmasa?", "", ["Ishlaydi", "Kompilyatsiya xatosi — yashirin super() uchun parametrsiz constructor yo'q", "name null bo'ladi", "Ish vaqtida xato"], 1, "Yechim: bola constructor'ining birinchi qatorida super(name) ni aniq chaqirish."],
[12, "Override qilishda nimaga ruxsat YO'Q?", "", ["@Override yozish", "Ochiqlikni kamaytirish (public → private)", "super.metod() chaqirish", "Qaytarish turini subtype qilish"], 1, "Override qilingan metod ochiqligi bir xil yoki kengroq bo'lishi kerak."],
[12, "final class va final metod nimani anglatadi?", "", ["O'zgartirib bo'lmaydigan field", "final class'dan meros olib bo'lmaydi; final metodni override qilib bo'lmaydi", "Ikkalasi ham static", "Faqat bir marta chaqiriladi"], 1, "String — final class. Shuning uchun uning xatti-harakatini hech kim buza olmaydi."],
[12, "Nima bo'ladi?", `Animal a = new Cat();
Dog d = (Dog) a;`, ["Ishlaydi", "Kompilyatsiya xatosi", "ClassCastException (ish vaqtida)", "d null bo'ladi"], 2, "Kompilyator Animal → Dog ga ruxsat beradi, lekin ob'ekt aslida Cat. Avval instanceof bilan tekshiring."],
[12, "null instanceof String natijasi?", "", ["true", "false", "NullPointerException", "Kompilyatsiya xatosi"], 1, "instanceof null uchun har doim false — shuning uchun NPE'dan xavfsiz."],
[12, "Composition va Inheritance farqi?", "", ["Farqi yo'q", "Inheritance — \"is-a\" (Dog is an Animal); Composition — \"has-a\" (Car has an Engine)", "Composition — faqat interface", "Inheritance tezroq"], 1, "Qoida: \"Composition over inheritance\" — mantiqan is-a bo'lmasa, ob'ektni field qilib saqlang."],
[12, "Constructor'lar meros bo'lib o'tadimi?", "", ["Ha", "Yo'q — lekin super(...) bilan chaqirish mumkin", "Faqat public bo'lsa", "Faqat parametrsizlari"], 1, "Har bir class o'z constructor'larini yozadi."],

// ---------- 13. Polymorphism ----------
[13, "Nima chiqadi?", `class Animal { String name = "Animal";
  void sound() { System.out.print("..."); } }
class Dog extends Animal { String name = "Dog";
  void sound() { System.out.print("Hav"); } }
// main:
Animal a = new Dog();
a.sound();
System.out.print(a.name);`, ["HavDog", "HavAnimal", "...Animal", "...Dog"], 1, "Metodlar ob'ektning haqiqiy turi bo'yicha (runtime), field'lar esa reference turi bo'yicha (compile-time) tanlanadi."],
[13, "Animal a = new Dog(); a.fetch(); — fetch() faqat Dog'da bor. Natija?", "", ["Ishlaydi", "Kompilyatsiya xatosi", "ClassCastException", "null"], 1, "Kompilyator faqat reference turiga (Animal) qaraydi. ((Dog) a).fetch() yoki pattern matching kerak."],
[13, "Compile-time polymorphism qaysi?", "", ["Method overriding", "Method overloading", "Dynamic dispatch", "Downcasting"], 1, "Overloading — qaysi metod chaqirilishini kompilyator hal qiladi. Overriding — runtime."],
[13, "Static metodlarda polymorphism ishlaydimi?", `class P { static void hi() { System.out.print("P"); } }
class C extends P { static void hi() { System.out.print("C"); } }
// main:
P x = new C();
x.hi();`, ["C chiqadi", "P chiqadi — static metod override emas, hiding", "Xato", "PC"], 1, "Static metod reference turi bo'yicha tanlanadi. Bu method hiding deyiladi."],
[13, "Nima chiqadi?", `class P { P() { show(); }
  void show() { System.out.print("P"); } }
class C extends P { int x = 5;
  void show() { System.out.print(x); } }
// main:
new C();`, ["P", "5", "0", "Xato"], 2, "Ota constructor'ida override qilingan show() chaqiriladi, lekin C'ning x=5 hali o'rnatilmagan (default 0). Constructor'da override qilinadigan metod chaqirmang!"],
[13, "Java 16+ pattern matching instanceof'ning to'g'ri yozilishi?", "", ["if (obj instanceof String) { String s = obj; }", "if (obj instanceof String s) { s.length(); }", "if (obj is String s)", "if (String s = obj)"], 1, "Tekshirish va cast bitta qadamda: s faqat shart true bo'lgan joyda ishlatiladi."],
[13, "Dynamic dispatch nima?", "", ["Metodni kompilyatsiya vaqtida tanlash", "Override qilingan metodni ob'ektning haqiqiy turiga qarab ish vaqtida tanlash", "Metodlarni parallel chaqirish", "Static import"], 1, "JVM ob'ektning class'iga qarab (vtable orqali) to'g'ri metodni topadi."],
[13, "Covariant return type nima?", "", ["Override qilgan metod ota metod turining subtype'ini qaytara oladi", "Metod ikki xil tur qaytaradi", "void o'rniga Object", "Generic return"], 0, "Ota: Animal create(); bola: Dog create(); — ruxsat etiladi."],

// ---------- 14. Abstraction va Interface ----------
[14, "Abstract class haqida qaysi gap NOTO'G'RI?", "", ["new bilan ob'ekt yaratib bo'lmaydi", "Constructor'i bo'lishi mumkin", "Oddiy (tanali) metodlari bo'lishi mumkin", "Unda kamida bitta abstract metod bo'lishi shart"], 3, "Abstract metodsiz abstract class ham bo'la oladi. Lekin abstract metodi bor class albatta abstract bo'lishi kerak."],
[14, "Interface'dagi field'lar avtomatik qanday bo'ladi?", "", ["private", "public static final", "protected", "Oddiy instance field"], 1, "Interface'da faqat konstantalar: int MAX = 10; aslida public static final int MAX = 10."],
[14, "Interface'da tanali metod yozish mumkinmi? (Java 8+)", "", ["Yo'q", "Ha: default va static metodlar; Java 9+ da private ham", "Faqat abstract", "Faqat final"], 1, "default metod — implementatsiya qiluvchi class'larni buzmasdan interface'ga yangi metod qo'shish uchun."],
[14, "Class nechta interface'ni implements qila oladi?", "", ["Bitta", "Ikkita", "Istalgancha", "Hech qanday"], 2, "class Duck implements Flyable, Swimmable — ko'p meros interface'lar orqali."],
[14, "Ikki interface bir xil default metodga ega. Ikkalasini implements qilgan class'da nima qilish kerak?", "", ["Hech narsa", "Metodni override qilish va kerak bo'lsa A.super.hello() bilan tanlash", "Bitta interface'ni olib tashlash", "Kompilyator tasodifiy tanlaydi"], 1, "Aks holda kompilyatsiya xatosi. InterfaceNomi.super.metod() bilan aniq birini chaqirish mumkin."],
[14, "Functional interface nima?", "", ["Faqat static metodli interface", "Aynan bitta abstract metodli interface — lambda bilan ishlatiladi", "Metodsiz interface", "Abstract class turi"], 1, "Runnable, Comparator, Function, Predicate. @FunctionalInterface annotatsiyasi kompilyatorga tekshirtiradi."],
[14, "Marker interface misoli?", "", ["Comparable", "Runnable", "Serializable", "List"], 2, "Marker interface'da metod yo'q — faqat \"belgi\" vazifasini bajaradi (Serializable, Cloneable)."],
[14, "Qachon abstract class, qachon interface?", "", ["Har doim interface", "Umumiy holat (field) va kod bo'lsa — abstract class; qobiliyat/shartnoma bo'lsa — interface", "Har doim abstract class", "Farqi yo'q"], 1, "Abstract class — \"nima\" (is-a, umumiy asos). Interface — \"nima qila oladi\" (can-do)."],

// ---------- 15. Wrapper, Big Numbers, Inner class ----------
[15, "Nima chiqadi?", `Integer a = 127, b = 127;
Integer c = 128, d = 128;
System.out.println((a == b) + " " + (c == d));`, ["true true", "true false", "false false", "false true"], 1, "Integer Cache: -128..127 oralig'idagi qiymatlar keshdan olinadi. Undan tashqarisida yangi ob'ektlar. Wrapper'larni doim equals() bilan taqqoslang!"],
[15, "Nima bo'ladi?", `Integer x = null;
int y = x;`, ["y = 0", "NullPointerException", "Kompilyatsiya xatosi", "y = null"], 1, "Unboxing x.intValue() ni chaqiradi — null'da NPE."],
[15, "Integer.parseInt va Integer.valueOf farqi?", "", ["Farqi yo'q", "parseInt int (primitiv), valueOf Integer (ob'ekt) qaytaradi", "valueOf faqat char uchun", "parseInt tezroq ishlamaydi"], 1, "valueOf keshdan foydalanadi (-128..127)."],
[15, "Nima chiqadi?", `System.out.println(0.1 + 0.2);`, ["0.3", "0.30000000000000004", "0.3000", "Xato"], 1, "double ikkilik sanoqda 0.1 ni aniq saqlay olmaydi. Pul hisobi uchun BigDecimal ishlating."],
[15, "BigDecimal'ni to'g'ri yaratish usuli?", "", ["new BigDecimal(0.1)", "new BigDecimal(\"0.1\") yoki BigDecimal.valueOf(0.1)", "BigDecimal.parse(0.1)", "(BigDecimal) 0.1"], 1, "new BigDecimal(0.1) double'ning noaniq qiymatini oladi: 0.1000000000000000055511..."],
[15, "Nima chiqadi?", `BigDecimal a = new BigDecimal("2.0");
BigDecimal b = new BigDecimal("2.00");
System.out.println(a.equals(b) + " " + (a.compareTo(b) == 0));`, ["true true", "false true", "false false", "true false"], 1, "equals scale'ni (kasr xonalari sonini) ham taqqoslaydi. Qiymat bo'yicha taqqoslash uchun compareTo."],
[15, "Non-static inner class ob'ekti qanday yaratiladi?", "", ["new Outer.Inner()", "outer.new Inner()", "Inner.create()", "new Inner(Outer)"], 1, "Inner class tashqi class ob'ektiga bog'liq. Static nested class esa: new Outer.Nested()."],
[15, "Lambda yoki anonymous/local class ichida ishlatiladigan lokal o'zgaruvchi qanday bo'lishi kerak?", "", ["static", "final yoki effectively final", "volatile", "public"], 1, "Effectively final — e'lon qilingandan keyin qiymati o'zgartirilmagan o'zgaruvchi."],
[15, "Builder pattern odatda qaysi turdagi ichki class bilan yoziladi?", "", ["Anonymous class", "Static nested class", "Local class", "Inner class"], 1, "new User.Builder().name(\"Ali\").age(20).build() — Builder'ga tashqi ob'ekt kerak emas."],

// ---------- 16. Memory management ----------
[16, "Stack va Heap'da nimalar saqlanadi?", "", ["Stack — ob'ektlar; Heap — lokal o'zgaruvchilar", "Stack — metod frame'lari va lokal o'zgaruvchilar; Heap — ob'ektlar", "Ikkalasida ham bir xil", "Heap — faqat String'lar"], 1, "Person p = new Person(); — p (reference) stack'da, Person ob'ekti heap'da."],
[16, "Garbage Collector qaysi ob'ektlarni o'chiradi?", "", ["Eng eski ob'ektlarni", "Hech qanday reference orqali yetib bo'lmaydigan (unreachable) ob'ektlarni", "null field'li ob'ektlarni", "Static ob'ektlarni"], 1, "GC \"root\"lardan (stack, static field'lar) boshlab yetib boriladigan ob'ektlarni belgilaydi, qolganini tozalaydi."],
[16, "System.gc() chaqirilsa nima bo'ladi?", "", ["GC darhol ishga tushadi", "Bu faqat JVM'ga tavsiya; ishga tushishi kafolatlanmagan", "Dastur to'xtaydi", "Barcha ob'ektlar o'chadi"], 1, "Ishlab chiqarishda System.gc() chaqirmang — JVM o'zi yaxshiroq biladi."],
[16, "Java'da memory leak qanday paydo bo'lishi mumkin?", "", ["Java'da memory leak bo'lmaydi", "Kerak bo'lmagan ob'ektlarni static kolleksiyada saqlab qolish", "Ko'p lokal o'zgaruvchi", "Rekursiya"], 1, "static List<Order> cache'ga qo'shib, hech qachon o'chirmaslik — GC ularni tozalay olmaydi."],
[16, "-Xmx parametri nimani belgilaydi?", "", ["Stack o'lchami", "Maksimal heap o'lchami", "Thread soni", "GC turi"], 1, "-Xms — boshlang'ich heap, -Xmx — maksimal heap, -Xss — har bir thread stack'i."],
[16, "Generational GC g'oyasi nimaga asoslanadi?", "", ["Hamma ob'ekt uzoq yashaydi", "Ko'p ob'ektlar yosh o'ladi (qisqa umr ko'radi)", "Katta ob'ektlar tezroq o'ladi", "String'lar abadiy"], 1, "Young Generation (Eden + Survivor) tez-tez tozalanadi; uzoq yashaganlar Old Generation'ga o'tadi."],
[16, "Java 8+ da class metadata qayerda saqlanadi?", "", ["PermGen", "Metaspace (native xotira)", "Stack", "Eden"], 1, "Java 8 da PermGen olib tashlanib, Metaspace bilan almashtirildi."],
[16, "Heap to'lib, GC joy bo'shata olmasa?", "", ["StackOverflowError", "OutOfMemoryError: Java heap space", "NullPointerException", "Dastur sekinlashadi xolos"], 1, "Chuqur rekursiya → StackOverflowError; heap to'lishi → OutOfMemoryError."],

// ---------- 17. Record, Sealed, Initializer block ----------
[17, "record Point(int x, int y) {} uchun x qiymati qanday olinadi?", "", ["p.getX()", "p.x()", "p.x", "Point.x"], 1, "Record accessor'lari get prefiksisiz: x(), y(). equals, hashCode, toString ham avtomatik."],
[17, "Record haqida qaysi gap NOTO'G'RI?", "", ["Field'lari private final", "Interface implements qila oladi", "Boshqa class'dan extends qila oladi", "Static metod yozish mumkin"], 2, "Record yashirin java.lang.Record'dan meros oladi va final. Shuning uchun extends mumkin emas."],
[17, "Record'da qiymatlarni tekshirish (validation) uchun nima ishlatiladi?", "", ["Setter", "Compact constructor: record Age(int v) { Age { if (v < 0) throw ...; } }", "Static blok", "Hech qanday"], 1, "Compact constructor'da parametrlar ro'yxati yozilmaydi, field'lar oxirida avtomatik o'rnatiladi."],
[17, "Sealed class'ning permits ro'yxatidagi subclass qanday bo'lishi kerak?", "", ["Faqat abstract", "final, sealed yoki non-sealed", "Faqat public", "Faqat record"], 1, "sealed interface Shape permits Circle, Square — faqat shular Shape bo'la oladi. Switch'da barcha holatlarni tekshirish oson."],
[17, "Nima chiqadi?", `class A {
  static { System.out.print("S"); }
  { System.out.print("I"); }
  A() { System.out.print("C"); }
}
// main:
new A(); new A();`, ["SICSIC", "SICIC", "ICSIC", "SSICIC"], 1, "Static blok class yuklanganda bir marta. Instance blok har ob'ektda constructor tanasidan oldin."],
[17, "Instance initializer block qachon bajariladi?", "", ["Class yuklanganda", "Har ob'ekt yaratilganda, super() dan keyin, constructor tanasidan oldin", "main'dan oldin", "GC'dan oldin"], 1, "To'liq tartib: static blok(lar) → super() → field initializer'lar va instance bloklar (yozilish tartibida) → constructor tanasi."],
[17, "Record'ga qo'shimcha instance field qo'shish mumkinmi?", "", ["Ha", "Yo'q — faqat static field'lar qo'shiladi", "Faqat private", "Faqat final"], 1, "Record holati faqat sarlavhadagi komponentlardan iborat."],

// ---------- 18. Enum va Design Patterns ----------
[18, "Color.valueOf(\"PINK\") — PINK enum'da bo'lmasa?", "", ["null", "IllegalArgumentException", "Birinchi qiymat", "Kompilyatsiya xatosi"], 1, "valueOf nom bo'yicha qidiradi (katta-kichik harf muhim). Topilmasa IllegalArgumentException."],
[18, "ordinal() nima qaytaradi?", "", ["Konstanta nomi", "E'lon qilingan tartib raqami (0 dan)", "Hash kodi", "Qiymatlar soni"], 1, "enum Size { S, M, L } — L.ordinal() = 2. Bazada ordinal saqlamang: tartib o'zgarsa buziladi."],
[18, "Enum constructor'i qanday bo'ladi?", "", ["public", "Yashirin private", "protected", "static"], 1, "Enum ob'ektlarini faqat enum o'zi (konstantalar e'lonida) yaratadi; tashqaridan new qilib bo'lmaydi."],
[18, "Enum'lar boshqa class'dan extends qila oladimi?", "", ["Ha", "Yo'q — yashirin java.lang.Enum'dan meros oladi; lekin interface implements qila oladi", "Faqat abstract class'dan", "Faqat Object'dan"], 1, "Har bir enum konstantasi o'z metod implementatsiyasiga ega bo'lishi mumkin (abstract metod orqali)."],
[18, "Singleton'ni yozishning eng xavfsiz usuli (Effective Java)?", "", ["static getInstance() + synchronized", "Bitta elementli enum: enum Config { INSTANCE; }", "public constructor", "Interface"], 1, "Enum singleton serialization va reflection hujumlariga chidamli, thread-safe."],
[18, "Enum qiymatlarini taqqoslash uchun nima ishlatish mumkin?", "", ["Faqat equals()", "== xavfsiz (har konstanta yagona ob'ekt)", "compareTo() == 0 shart", "hashCode()"], 1, "== null bilan ham NPE bermaydi va tezroq."],
[18, "Kaliti enum bo'lgan Map uchun eng samarali implementatsiya?", "", ["HashMap", "TreeMap", "EnumMap", "Hashtable"], 2, "EnumMap ichida massiv ishlatadi (ordinal bo'yicha) — juda tez va tartibli. Set uchun EnumSet."],
[18, "values() metodi nima qaytaradi?", "", ["List", "Barcha konstantalar massivi (e'lon tartibida)", "Set", "Konstantalar soni"], 1, "for (Day d : Day.values()) — barcha qiymatlarni aylanib chiqish."],

// ---------- 19. Objects class va Javadoc ----------
[19, "Objects.equals(null, null) natijasi?", "", ["false", "true", "NullPointerException", "Kompilyatsiya xatosi"], 1, "Objects.equals null-safe: ikkalasi null → true; bittasi null → false; aks holda a.equals(b)."],
[19, "Objects.requireNonNull(x, \"x bo'sh\") x null bo'lsa nima qiladi?", "", ["false qaytaradi", "NullPointerException tashlaydi (berilgan xabar bilan)", "Default qiymat qaytaradi", "Hech narsa"], 1, "Constructor boshida parametrlarni tekshirish uchun: this.name = Objects.requireNonNull(name, \"name\")."],
[19, "hashCode() ni bir nechta field asosida yozish uchun qulay metod?", "", ["Objects.hashCode(a, b)", "Objects.hash(name, age)", "Object.hash()", "Arrays.hash()"], 1, "Objects.hash(varargs) — field'lardan hash hisoblaydi. Objects.hashCode(o) esa bitta ob'ekt uchun (null → 0)."],
[19, "Objects.toString(obj, \"yo'q\") obj null bo'lsa?", "", ["\"null\"", "\"yo'q\"", "NPE", "\"\""], 1, "Ikkinchi argument — null uchun default matn. Objects.requireNonNullElse(obj, def) ham shunga o'xshash (Java 9)."],
[19, "Javadoc izohi qanday boshlanadi?", "", ["//", "/*", "/**", "#"], 2, "/** ... */ — javadoc vositasi faqat shu izohlarni hujjatga aylantiradi."],
[19, "Metod parametrini hujjatlashtiruvchi teg?", "", ["@arg", "@param", "@input", "@value"], 1, "@param nom tavsif; @return natija; @throws Exception sabab."],
[19, "Javadoc'da boshqa class yoki metodga havola uchun?", "", ["{@link String#length()}", "<a href=String>", "@url", "[[String]]"], 0, "{@link ...} matn ichida havola; @see — alohida \"Shuningdek qarang\" bo'limi. {@code x} — kod ko'rinishi."],
[19, "HTML hujjat generatsiya qilish buyrug'i?", "", ["javac -doc", "javadoc -d docs src/*.java", "java -javadoc", "jar -doc"], 1, "-d — chiqish papkasi. IntelliJ'da Tools → Generate JavaDoc."],

// ---------- 20. Exceptions ----------
[20, "Nima chiqadi?", `static int f() {
  try { return 1; }
  finally { System.out.print("F"); }
}
// main:
System.out.print(f());`, ["1", "F1", "1F", "F"], 1, "return qiymati tayyorlanadi, keyin finally bajariladi, so'ng metod chiqadi."],
[20, "Nima qaytaradi?", `static int f() {
  try { return 1; }
  finally { return 2; }
}`, ["1", "2", "Kompilyatsiya xatosi", "Exception"], 1, "finally'dagi return try'dagini bosib ketadi (va exception'larni ham yutib yuboradi). Hech qachon finally'da return yozmang."],
[20, "Qaysi biri checked exception?", "", ["NullPointerException", "ArithmeticException", "IOException", "IllegalArgumentException"], 2, "Checked — kompilyator ushlash yoki throws yozishni talab qiladi (IOException, SQLException). RuntimeException avlodlari — unchecked."],
[20, "catch bloklari tartibi qanday bo'lishi kerak?", "", ["Umumiydan aniqqa", "Aniqdan (bola class) umumiyga (ota class)", "Ahamiyati yo'q", "Alifbo tartibida"], 1, "catch (Exception e) birinchi tursa, keyingi catch (IOException e) yetib bo'lmaydigan bo'ladi — kompilyatsiya xatosi."],
[20, "throw va throws farqi?", "", ["Farqi yo'q", "throw — exception'ni tashlaydi (metod ichida); throws — metod imzosida mumkin bo'lgan exception'larni e'lon qiladi", "throws tashlaydi, throw e'lon qiladi", "throw faqat Error uchun"], 1, "void read() throws IOException { ... throw new IOException(\"...\"); }"],
[20, "O'z unchecked exception'ingizni yaratish uchun qaysi class'dan extends qilasiz?", "", ["Exception", "RuntimeException", "Error", "Throwable"], 1, "extends Exception → checked; extends RuntimeException → unchecked. Error — JVM muammolari uchun, ushlanmaydi."],
[20, "try-with-resources ishlashi uchun resurs class'i nimani implements qilishi kerak?", "", ["Serializable", "AutoCloseable (yoki Closeable)", "Runnable", "Iterable"], 1, "try (var in = new FileInputStream(f)) { } — close() avtomatik, hatto exception bo'lsa ham; bir nechta resurs teskari tartibda yopiladi."],
[20, "Exception chaining nima uchun?", "", ["Exception'larni o'chirish", "Past darajadagi sababni saqlab, yuqori darajadagi exception tashlash: new ServiceException(\"...\", e)", "Bir nechta catch yozish", "Stack trace'ni qisqartirish"], 1, "Asl sabab getCause() orqali olinadi va stack trace'da \"Caused by:\" bo'lib chiqadi."],
[20, "Multi-catch to'g'ri yozilishi?", "", ["catch (IOException, SQLException e)", "catch (IOException | SQLException e)", "catch (IOException e, SQLException e)", "catch (IOException || SQLException e)"], 1, "Bir xil ishlov beriladigan exception'lar uchun. Ular bir-birining avlodi bo'lmasligi kerak."],

// ---------- 21. Generics ----------
[21, "Generics'ning asosiy foydasi?", "", ["Dastur tezroq ishlaydi", "Kompilyatsiya vaqtida tur xavfsizligi va cast'lardan qutulish", "Xotira tejaladi", "Ko'p meros"], 1, "List<String> ga Integer qo'shib bo'lmaydi — xato ish vaqtida emas, kompilyatsiyada topiladi."],
[21, "Nima chiqadi?", `List<String> a = new ArrayList<>();
List<Integer> b = new ArrayList<>();
System.out.println(a.getClass() == b.getClass());`, ["true", "false", "Kompilyatsiya xatosi", "ClassCastException"], 0, "Type erasure: ish vaqtida generic turlar o'chiriladi, ikkalasi ham oddiy ArrayList."],
[21, "List<int> yozish mumkinmi?", "", ["Ha", "Yo'q — generic faqat reference turlar bilan: List<Integer>", "Faqat Java 21+", "Faqat ArrayList'da"], 1, "Primitivlar uchun wrapper'lar ishlatiladi; autoboxing qolganini bajaradi."],
[21, "List<Object> list = new ArrayList<String>(); kompilyatsiya bo'ladimi?", "", ["Ha", "Yo'q — List<String> List<Object> ning subtype'i emas", "Ha, ogohlantirish bilan", "Faqat cast bilan"], 1, "Generics invariant. Moslashuvchanlik uchun wildcard: List<? extends Object>."],
[21, "PECS qoidasi nima?", "", ["Public Extends, Class Super", "Producer Extends, Consumer Super", "Private Encapsulation, Class Static", "Parameter Erasure, Class Safety"], 1, "Faqat o'qisangiz (producer) — ? extends T; faqat yozsangiz (consumer) — ? super T."],
[21, "<T extends Number> nimani anglatadi?", "", ["T faqat Number bo'ladi", "T Number yoki uning avlodi bo'lishi kerak (Integer, Double...)", "T Number'ning ota class'i", "T interface"], 1, "Bounded type: endi T ustida doubleValue() kabi Number metodlarini chaqirish mumkin."],
[21, "Generic method to'g'ri e'loni?", "", ["public static void <T> print(T x)", "public static <T> void print(T x)", "public static void print<T>(T x)", "public <T> static void print(T x)"], 1, "Type parametr qaytarish turidan oldin yoziladi."],
[21, "Generic class ichida nima qilib BO'LMAYDI?", "", ["T turidagi field e'lon qilish", "T qaytaradigan metod", "new T() yoki new T[10]", "T parametrli metod"], 2, "Erasure tufayli ish vaqtida T nima ekani noma'lum. Yechim: Supplier<T> yoki Class<T> berish."],
[21, "Optional.of(null) nima qiladi?", "", ["Bo'sh Optional", "NullPointerException", "null qaytaradi", "Optional[null]"], 1, "null bo'lishi mumkin bo'lsa Optional.ofNullable(x). Qiymat olish: orElse, orElseGet, orElseThrow."],

// ---------- 22. List va ArrayList ----------
[22, "Nima chiqadi?", `List<Integer> list = new ArrayList<>(List.of(10, 20, 30));
list.remove(1);
System.out.println(list);`, ["[20, 30]", "[10, 30]", "[10, 20, 30]", "Xato"], 1, "remove(int) — indeks bo'yicha o'chiradi. Qiymat bo'yicha: list.remove(Integer.valueOf(10))."],
[22, "List.of(1, 2, 3).add(4) nima bo'ladi?", "", ["[1, 2, 3, 4]", "UnsupportedOperationException", "Kompilyatsiya xatosi", "false qaytaradi"], 1, "List.of o'zgarmas (immutable) ro'yxat yaratadi. O'zgartirish kerak bo'lsa: new ArrayList<>(List.of(...))."],
[22, "Arrays.asList(1, 2, 3) ro'yxati haqida to'g'ri gap?", "", ["To'liq o'zgaruvchan", "O'lchami qat'iy: add/remove xato beradi, lekin set() ishlaydi", "To'liq o'zgarmas", "null qo'shib bo'lmaydi"], 1, "Arrays.asList massivga \"o'ralgan\" ko'rinish — set() asl massivni ham o'zgartiradi."],
[22, "for-each ichida list.remove(x) qilsak nima bo'ladi?", "", ["Normal ishlaydi", "ConcurrentModificationException", "Element o'chmaydi", "NullPointerException"], 1, "To'g'ri usul: list.removeIf(x -> shart) yoki Iterator va it.remove()."],
[22, "ArrayList'da get(i) murakkabligi?", "", ["O(1)", "O(n)", "O(log n)", "O(n²)"], 0, "Ichida massiv — indeks bo'yicha darhol. O'rtaga qo'shish/o'chirish esa O(n) (elementlar suriladi)."],
[22, "ArrayList to'lganda nima bo'ladi?", "", ["Exception", "Taxminan 1.5 baravar kattaroq yangi massiv yaratilib, elementlar ko'chiriladi", "Element qo'shilmaydi", "LinkedList'ga aylanadi"], 1, "Boshlang'ich sig'im (birinchi add'dan keyin) 10. Ko'p element bo'lishi aniq bo'lsa new ArrayList<>(1000)."],
[22, "list.subList(1, 3) haqida to'g'ri gap?", "", ["Mustaqil nusxa", "Asl ro'yxatga ko'rinish (view) — o'zgarishlar asl ro'yxatga ham ta'sir qiladi", "Har doim immutable", "1 va 3 indekslar kiradi"], 1, "list.subList(1, 3).clear() — asl ro'yxatdan 1 va 2 indeksli elementlarni o'chiradi."],
[22, "Ro'yxatni saralash uchun qaysi biri to'g'ri?", "", ["Collections.sort(list) yoki list.sort(null)", "list.sorted()", "Arrays.sort(list)", "list.order()"], 0, "Teskari: list.sort(Comparator.reverseOrder()). Ob'ektlar uchun: list.sort(Comparator.comparing(Person::getAge))."],

// ---------- 23. LinkedList ----------
[23, "Java LinkedList qanday tuzilgan?", "", ["Massiv", "Ikki tomonlama bog'langan ro'yxat (har node'da prev va next)", "Bir tomonlama bog'langan ro'yxat", "Daraxt"], 1, "Node: item, next, prev. LinkedList first va last node'larni saqlaydi."],
[23, "LinkedList'da get(i) murakkabligi?", "", ["O(1)", "O(n)", "O(log n)", "O(1) amortized"], 1, "Indeksga yetish uchun boshidan (yoki oxiridan) birma-bir yurish kerak. Indeks bilan ko'p ishlansa — ArrayList."],
[23, "Nima chiqadi?", `LinkedList<Integer> s = new LinkedList<>();
s.push(1); s.push(2); s.push(3);
System.out.println(s.pop());`, ["1", "3", "2", "[3, 2, 1]"], 1, "push/pop boshiga qo'shadi/oladi — stack (LIFO) kabi."],
[23, "Bo'sh LinkedList'da poll() va remove() nima qiladi?", "", ["Ikkalasi ham null", "poll() → null; remove() → NoSuchElementException", "Ikkalasi ham exception", "poll() → exception; remove() → null"], 1, "Queue metodlari juftligi: offer/poll/peek maxsus qiymat qaytaradi; add/remove/element exception tashlaydi."],
[23, "LinkedList qaysi interface'larni implements qiladi?", "", ["Faqat List", "List va Deque", "Faqat Queue", "Set va List"], 1, "Shuning uchun uni ro'yxat, navbat, stack va deque sifatida ishlatish mumkin."],
[23, "LinkedList qaysi holatda ArrayList'dan yaxshiroq?", "", ["Indeks bo'yicha tez-tez o'qish", "Boshidan tez-tez qo'shish/o'chirish", "Saralash", "Xotirani tejash"], 1, "addFirst/removeFirst — O(1). ArrayList'da boshiga qo'shish O(n). Lekin amalda ko'p hollarda ArrayList/ArrayDeque tezroq."],
[23, "Iterator bilan aylanayotganda elementni xavfsiz o'chirish?", "", ["list.remove(x)", "it.remove()", "list.delete()", "it.next() = null"], 1, "it.next() dan keyin it.remove() — oxirgi qaytarilgan elementni o'chiradi, ConcurrentModificationException bo'lmaydi."],

// ---------- 24. Set ----------
[24, "Nima chiqadi?", `Set<String> s = new HashSet<>();
System.out.print(s.add("a"));
System.out.print(s.add("a"));
System.out.print(s.size());`, ["truetrue2", "truefalse1", "truetrue1", "falsefalse0"], 1, "Set dublikat saqlamaydi. add() element yangi bo'lsa true, bor bo'lsa false qaytaradi."],
[24, "Set implementatsiyalari va tartib:", "", ["HashSet — saralangan", "HashSet — tartib kafolatlanmagan; LinkedHashSet — qo'shilish tartibi; TreeSet — saralangan", "Hammasi saralangan", "TreeSet — qo'shilish tartibi"], 1, "Tezlik: HashSet O(1), TreeSet O(log n)."],
[24, "HashSet ichida nima ishlatiladi?", "", ["ArrayList", "HashMap (elementlar kalit sifatida)", "TreeMap", "LinkedList"], 1, "HashSet.add(e) aslida map.put(e, PRESENT)."],
[24, "equals/hashCode override qilinmagan Person'ning bir xil ma'lumotli ikki ob'ekti HashSet'ga qo'shilsa?", "", ["Bittasi qoladi", "Ikkalasi ham qoladi (dublikat)", "Exception", "Birinchisi o'chadi"], 1, "Default equals — reference taqqoslash. HashSet'da to'g'ri ishlash uchun ikkalasini ham override qiling (yoki record ishlating)."],
[24, "TreeSet'ga null qo'shilsa?", "", ["Qo'shiladi", "NullPointerException", "false qaytaradi", "Birinchi o'ringa tushadi"], 1, "TreeSet compareTo bilan taqqoslaydi — null'ni taqqoslab bo'lmaydi. HashSet bitta null'ga ruxsat beradi."],
[24, "Ikki to'plamning kesishmasi (intersection) uchun?", "", ["a.addAll(b)", "a.retainAll(b)", "a.removeAll(b)", "a.containsAll(b)"], 1, "addAll — birlashma; retainAll — kesishma; removeAll — ayirma. Ular a'ni o'zgartiradi — kerak bo'lsa avval nusxa oling."],
[24, "TreeSet {10, 20, 30} da ceiling(15) va floor(15)?", "", ["20 va 10", "10 va 20", "15 va 15", "null va null"], 0, "ceiling(x) — x dan katta yoki teng eng kichik; floor(x) — x dan kichik yoki teng eng katta."],
[24, "Set.of(\"a\", \"a\") nima bo'ladi?", "", ["[a]", "IllegalArgumentException", "[a, a]", "Kompilyatsiya xatosi"], 1, "Set.of dublikatga ham, null'ga ham ruxsat bermaydi."],

// ---------- 25. Queue va Deque ----------
[25, "Queue qaysi tamoyil asosida ishlaydi?", "", ["LIFO", "FIFO", "Tasodifiy", "Saralangan"], 1, "First-In-First-Out — navbat kabi: birinchi kelgan birinchi chiqadi. Stack — LIFO."],
[25, "offer/poll/peek va add/remove/element farqi?", "", ["Farqi yo'q", "Birinchilari muvaffaqiyatsizlikda false/null qaytaradi, ikkinchilari exception tashlaydi", "Birinchilari tezroq", "Ikkinchilari faqat Deque'da"], 1, "Odatda offer/poll/peek ishlatiladi."],
[25, "Stack va Queue uchun tavsiya etilgan implementatsiya?", "", ["Stack class", "Vector", "ArrayDeque", "Hashtable"], 2, "Stack — eskirgan (synchronized, Vector'dan meros). ArrayDeque tezroq. Faqat: null saqlamaydi."],
[25, "Nima chiqadi?", `PriorityQueue<Integer> pq = new PriorityQueue<>(List.of(5, 1, 4));
System.out.println(pq.poll());`, ["5", "1", "4", "[1, 4, 5]"], 1, "PriorityQueue standart bo'yicha min-heap: poll() eng kichigini oladi."],
[25, "Max-heap PriorityQueue qanday yaratiladi?", "", ["new PriorityQueue<>(true)", "new PriorityQueue<>(Comparator.reverseOrder())", "new MaxPriorityQueue<>()", "pq.reverse()"], 1, "Ob'ektlar uchun: new PriorityQueue<>(Comparator.comparing(Task::getPriority))."],
[25, "PriorityQueue'ni for-each bilan aylansak elementlar qanday tartibda chiqadi?", "", ["Saralangan", "Kafolatlanmagan (heap tartibida)", "Qo'shilish tartibida", "Teskari"], 1, "Faqat poll() ketma-ket chaqirilganda saralangan tartib olinadi."],
[25, "Deque'da stack sifatida ishlash metodlari?", "", ["push / pop / peek", "add / get", "offerLast / pollLast", "insert / delete"], 0, "push = addFirst, pop = removeFirst, peek = peekFirst."],
[25, "BlockingQueue'ning put() va take() metodlari nima qiladi?", "", ["Exception tashlaydi", "Navbat to'la/bo'sh bo'lsa joy/element paydo bo'lguncha kutadi (bloklaydi)", "null qaytaradi", "Navbatni tozalaydi"], 1, "Producer-Consumer pattern uchun: bir thread put qiladi, boshqasi take."],

// ---------- 26. Map (Dictionary) ----------
[26, "Nima chiqadi?", `Map<String, Integer> m = new HashMap<>();
m.put("a", 1);
System.out.print(m.put("a", 2));
System.out.print(m.get("a"));`, ["null2", "12", "11", "22"], 1, "Kalit takrorlansa qiymat almashtiriladi; put() eski qiymatni (bo'lmasa null) qaytaradi."],
[26, "Mavjud bo'lmagan kalit uchun get() va getOrDefault(k, 0)?", "", ["Exception va 0", "null va 0", "0 va 0", "null va null"], 1, "get() null qaytaradi — int'ga unboxing qilsangiz NPE. Xavfsiz: getOrDefault."],
[26, "So'zlarni sanashning qisqa usuli?", "", ["m.put(w, m.get(w) + 1)", "m.merge(w, 1, Integer::sum)", "m.add(w)", "m.count(w)"], 1, "merge: kalit yo'q bo'lsa 1 qo'yadi, bor bo'lsa eski + 1. Birinchi variant yangi kalitda NPE beradi."],
[26, "Guruhlash: computeIfAbsent qanday ishlatiladi?", "", ["m.computeIfAbsent(k, x -> new ArrayList<>()).add(v)", "m.putIfAbsent(k).add(v)", "m.get(k).add(v)", "m.compute(k).add(v)"], 0, "Kalit bo'lmasa yangi ro'yxat yaratib qo'yadi va shu ro'yxatni qaytaradi."],
[26, "Map'ni kalit va qiymati bilan aylanishning eng samarali usuli?", "", ["for (K k : m.keySet()) m.get(k)", "for (Map.Entry<K, V> e : m.entrySet())", "for (int i...) m.get(i)", "m.forEachIndex()"], 1, "entrySet bitta o'tishda ikkalasini beradi. Yoki m.forEach((k, v) -> ...)."],
[26, "null kalit haqida to'g'ri gap?", "", ["Hech qaysi Map ruxsat bermaydi", "HashMap bitta null kalitga ruxsat beradi; TreeMap va Hashtable bermaydi", "Hammasi ruxsat beradi", "Faqat TreeMap ruxsat beradi"], 1, "ConcurrentHashMap ham null kalit/qiymatga ruxsat bermaydi."],
[26, "Map implementatsiyalari va tartib:", "", ["HashMap — saralangan", "HashMap — tartibsiz; LinkedHashMap — qo'shilish tartibi; TreeMap — kalit bo'yicha saralangan", "Hammasi qo'shilish tartibida", "TreeMap — tasodifiy"], 1, "TreeMap'da firstKey(), lastKey(), headMap(), tailMap() kabi qulay metodlar bor."],
[26, "Java 8+ HashMap'da bitta bucket'da to'qnashuvlar ko'payib ketsa?", "", ["Exception", "Linked list qizil-qora daraxtga (tree) aylanadi", "Elementlar o'chadi", "Hech narsa"], 1, "Bucket'da 8 tadan ko'p element bo'lsa (va jadval yetarli katta bo'lsa) treeify — qidiruv O(n) dan O(log n) ga tushadi."],
[26, "HashMap'ning load factor'i (0.75) nimani bildiradi?", "", ["Maksimal element soni", "Jadval 75% to'lganda sig'im 2 baravar oshiriladi (resize)", "Kalitlarning 75% i saqlanadi", "Hash funksiya turi"], 1, "Boshlang'ich sig'im 16: 12 ta elementdan keyin 32 ga kengayadi."],
[26, "Ko'p thread'li dasturda qaysi Map tavsiya etiladi?", "", ["HashMap", "Hashtable", "ConcurrentHashMap", "TreeMap"], 2, "Hashtable butun jadvalni qulflaydi (sekin, eskirgan). ConcurrentHashMap nozikroq qulflaydi."]
];

window.CARDS = [
[1, "JVM / JRE / JDK", "JVM — bytecode'ni bajaradi. JRE = JVM + kutubxonalar (ishga tushirish uchun). JDK = JRE + javac, jar, jshell (dastur yozish uchun).", ""],
[1, "javac va java", "javac — .java ni .class (bytecode) ga kompilyatsiya qiladi. java — .class ni JVM'da ishga tushiradi.", `javac Main.java
java Main`],
[1, "jshell", "Java 9+ REPL: class va main yozmasdan kodni darhol sinash.", `jshell> "salom".toUpperCase()
$1 ==> "SALOM"`],
[2, "Primitiv turlar (8 ta)", "byte(8), short(16), int(32), long(64), float(32), double(64), char(16), boolean. Qolganlari — reference turlar.", ""],
[2, "Type casting", "Widening (kichikdan kattaga) avtomatik. Narrowing (kattadan kichikka) qo'lda va ma'lumot yo'qolishi mumkin.", `int i = 10; long l = i;     // avtomatik
double d = 9.7; int n = (int) d; // 9`],
[2, "var", "Java 10+: lokal o'zgaruvchi turini kompilyator qiymatdan aniqlaydi. Tur keyin o'zgarmaydi.", `var list = new ArrayList<String>();`],
[3, "Prefiks va postfiks", "++x — avval oshiradi, keyin qiymatni beradi. x++ — avval eski qiymatni beradi, keyin oshiradi.", `int x = 5;
int a = x++; // a=5, x=6
int b = ++x; // b=7, x=7`],
[3, "Short-circuit", "&& — chap false bo'lsa o'ng tekshirilmaydi. || — chap true bo'lsa o'ng tekshirilmaydi.", `if (s != null && s.isEmpty()) ...`],
[3, "Compound assignment", "+=, -=, *= yashirin cast qiladi.", `byte b = 10;
b += 5;     // OK
b = b + 5;  // XATO: int`],
[4, "switch expression", "Java 14+: arrow sintaksis, fall-through yo'q, qiymat qaytaradi. Blokdan — yield.", `String d = switch (n) {
  case 1, 7 -> "Dam";
  default -> "Ish";
};`],
[4, "break / continue / label", "break — siklni tugatadi. continue — keyingi iteratsiyaga o'tadi. outer: break outer; — tashqi siklni tugatadi.", ""],
[4, "Scanner", "Konsoldan o'qish: nextInt(), nextDouble(), next() (bitta so'z), nextLine() (butun qator).", `Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
sc.nextLine(); // qolgan \\n ni yutadi`],
[5, "Pass by value", "Java doim qiymat nusxasini beradi. Ob'ekt uchun — reference nusxasi: ichini o'zgartirish ko'rinadi, reference'ni almashtirish ko'rinmaydi.", ""],
[5, "Overloading", "Bir nomli, lekin parametrlar ro'yxati farqli metodlar. Return turi yetarli emas.", `int sum(int a, int b)
double sum(double a, double b)`],
[5, "Varargs", "O'zgaruvchan sondagi argument. Faqat oxirgi parametr, ichkarida massiv.", `static int sum(int... n) { ... }
sum(1, 2, 3);`],
[6, "charAt / indexOf / substring", "charAt(i) — belgi. indexOf(s) — birinchi o'rni yoki -1. substring(a, b) — a kiradi, b kirmaydi.", `"Hello".substring(1, 3) // "el"`],
[6, "split / join", "split(regex) — String[] ga bo'ladi. String.join(sep, ...) — ulaydi.", `"a b c".split(" ")      // [a, b, c]
String.join(",", list)  // "a,b,c"`],
[6, "trim / strip / isBlank", "trim() — ASCII bo'sh joylar. strip() (Java 11) — Unicode bo'sh joylar ham. isBlank() — faqat bo'sh joylardanmi.", ""],
[6, "StringBuilder", "O'zgaruvchan String. Siklda ulash uchun. append, insert, reverse, deleteCharAt, toString.", `var sb = new StringBuilder();
for (...) sb.append(x).append(",");
String s = sb.toString();`],
[7, "String Pool", "Literal'lar heap ichidagi maxsus hovuzda bir marta saqlanadi va qayta ishlatiladi. new String() hovuzni chetlab o'tadi.", ""],
[7, "intern()", "String'ning pool'dagi nusxasini qaytaradi (yo'q bo'lsa qo'shadi).", ""],
[7, "Immutability", "String ob'ekti yaratilgandan keyin o'zgarmaydi. Har bir \"o'zgartiruvchi\" metod yangi String qaytaradi.", `s.toUpperCase();      // s o'zgarmaydi
s = s.toUpperCase();  // to'g'ri`],
[8, "Arrays utility", "toString, sort, binarySearch (saralangan!), fill, copyOf, copyOfRange, equals, asList, stream.", `Arrays.sort(a);
System.out.println(Arrays.toString(a));`],
[8, "Massiv nusxasi", "b = a — nusxa emas, bitta massiv. Haqiqiy nusxa: a.clone(), Arrays.copyOf(a, a.length).", ""],
[8, "Ko'p o'lchamli massiv", "int[][] — massivlar massivi. Qatorlar turli uzunlikda bo'lishi mumkin (jagged).", `int[][] m = new int[3][4];
m.length    // 3 (qatorlar)
m[0].length // 4 (ustunlar)`],
[9, "Format specifier'lar", "%d butun, %f kasr, %s matn, %c belgi, %b boolean, %x hex, %e ilmiy, %n yangi qator, %% foiz belgisi.", ""],
[9, "Width va flaglar", "%8.2f — 8 joy, 2 xona. %-10s — chapga. %05d — nol bilan. %,d — minglik ajratgich. %+d — ishora.", `printf("%-10s|%8.2f%n", "Non", 4.5);`],
[9, "round / ceil / floor", "round — eng yaqin butun (0.5 yuqoriga), long qaytaradi. ceil — yuqoriga, floor — pastga (double).", ""],
[10, "Constructor", "new chaqirilganda ishlaydi, nomi class nomi bilan bir xil, qaytarish turi yo'q. this(...) — boshqa constructor'ni chaqirish.", ""],
[10, "this", "Joriy ob'ektga havola. Field va parametr nomlari bir xil bo'lganda farqlash uchun.", `this.name = name;`],
[10, "equals va hashCode shartnomasi", "a.equals(b) true bo'lsa, a.hashCode() == b.hashCode() bo'lishi shart. Teskarisi shart emas.", ""],
[11, "Access modifier'lar", "private — class. (default) — package. protected — package + subclass. public — hamma.", ""],
[11, "Getter / Setter", "Private field'ga nazoratli kirish. Setter ichida validatsiya.", `public void setAge(int age) {
  if (age < 0) throw new IllegalArgumentException();
  this.age = age;
}`],
[12, "super", "super(...) — ota constructor (birinchi qator). super.metod() — otaning versiyasini chaqirish.", ""],
[12, "@Override", "Kompilyatorga \"bu override\" deydi — imzo xato bo'lsa xato beradi. Doim yozing.", ""],
[12, "Upcasting / Downcasting", "Upcast (Dog → Animal) avtomatik va xavfsiz. Downcast (Animal → Dog) qo'lda, ClassCastException xavfi — avval instanceof.", ""],
[13, "Runtime polymorphism", "Ota turidagi reference, bola ob'ekt: chaqirilgan metod ob'ektning haqiqiy turiga qarab tanlanadi.", `Shape s = new Circle();
s.area(); // Circle.area()`],
[13, "Field va static'da polymorphism yo'q", "Field'lar va static metodlar reference turi bo'yicha tanlanadi (hiding).", ""],
[14, "abstract class", "Ob'ekti yaratilmaydi. Abstract va oddiy metodlar, field'lar, constructor bo'lishi mumkin. extends bilan.", ""],
[14, "interface", "Shartnoma. Metodlar default public abstract, field'lar public static final. default/static/private metodlar ham mumkin. implements bilan, ko'p bo'lishi mumkin.", ""],
[14, "Asosiy functional interface'lar", "Function<T,R> (apply), Predicate<T> (test → boolean), Consumer<T> (accept), Supplier<T> (get), Runnable (run).", `Predicate<String> bosh = String::isEmpty;`],
[15, "Autoboxing / Unboxing", "int ↔ Integer avtomatik o'giriladi. null'ni unboxing qilish — NPE.", ""],
[15, "Integer Cache", "Integer.valueOf -128..127 oralig'ida bir xil ob'ektni qaytaradi. Wrapper'larni == bilan emas, equals bilan taqqoslang.", ""],
[15, "BigDecimal", "Aniq kasr hisob (pul). String'dan yarating. add, subtract, multiply, divide(x, scale, RoundingMode). Taqqoslash — compareTo.", `new BigDecimal("10.25")
  .setScale(1, RoundingMode.HALF_UP); // 10.3`],
[15, "Ichki class turlari", "Static nested (tashqi ob'ektsiz), inner (tashqi ob'ekt kerak), local (metod ichida), anonymous (nomsiz, bir martalik).", ""],
[16, "Stack vs Heap", "Stack: metod frame, lokal o'zgaruvchilar, reference'lar — tez, thread'ga xos. Heap: barcha ob'ektlar — umumiy, GC boshqaradi.", ""],
[16, "Garbage Collection", "Yetib bo'lmaydigan ob'ektlarni avtomatik tozalaydi. Young (Eden, Survivor) va Old generation.", ""],
[16, "JVM xotira parametrlari", "-Xms boshlang'ich heap, -Xmx maksimal heap, -Xss thread stack o'lchami.", `java -Xms256m -Xmx1g Main`],
[17, "record", "Ma'lumot tashuvchi immutable class: constructor, accessor'lar (x()), equals, hashCode, toString avtomatik.", `record User(String name, int age) {}`],
[17, "sealed / permits", "Qaysi class'lar meros olishi mumkinligini cheklaydi. Subclass'lar: final, sealed yoki non-sealed.", `sealed interface Shape permits Circle, Square {}`],
[17, "Initializer bloklar", "static { } — class yuklanganda bir marta. { } — har ob'ektda constructor tanasidan oldin.", ""],
[18, "enum metodlari", "values() — barcha konstantalar, valueOf(\"X\") — nom bo'yicha, name(), ordinal() — tartib raqami.", ""],
[18, "Field'li enum", "Enum'ga field, constructor (private) va metod qo'shish mumkin.", `enum Planet {
  EARTH(5.97e24);
  final double mass;
  Planet(double m) { mass = m; }
}`],
[18, "EnumMap / EnumSet", "Kaliti/elementi enum bo'lgan juda tez kolleksiyalar.", `EnumSet.of(Day.SAT, Day.SUN)`],
[19, "Objects metodlari", "equals (null-safe), hash, hashCode, toString(o, def), isNull, nonNull, requireNonNull, requireNonNullElse.", ""],
[19, "Javadoc teglari", "@param, @return, @throws, @see, @since, @deprecated, @author, {@link ...}, {@code ...}.", `/**
 * Ikki sonni qo'shadi.
 * @param a birinchi son
 * @return yig'indi
 */`],
[20, "Exception ierarxiyasi", "Throwable → Error (JVM, ushlanmaydi) va Exception. Exception → RuntimeException (unchecked) va boshqalar (checked).", ""],
[20, "Checked vs Unchecked", "Checked (IOException) — ushlash yoki throws majburiy. Unchecked (NPE, IllegalArgumentException) — majburiy emas, odatda dasturchi xatosi.", ""],
[20, "try-with-resources", "AutoCloseable resursni avtomatik yopadi.", `try (var br = new BufferedReader(new FileReader(f))) {
  return br.readLine();
}`],
[21, "Type parametr nomlari", "T — type, E — element, K — key, V — value, N — number, R — result.", ""],
[21, "Wildcard'lar", "? — istalgan tur. ? extends T — T yoki avlodi (o'qish). ? super T — T yoki ajdodi (yozish). PECS.", ""],
[21, "Type erasure", "Generic turlar faqat kompilyatsiyada mavjud. Ish vaqtida List<String> = List. Shuning uchun new T() mumkin emas.", ""],
[21, "Optional", "Bo'lishi ham, bo'lmasligi ham mumkin bo'lgan qiymat. of, ofNullable, empty, isPresent, ifPresent, orElse, orElseThrow, map.", `Optional.ofNullable(name).orElse("Mehmon")`],
[22, "List asosiy metodlari", "add, add(i, e), get, set, remove(i) / remove(obj), size, contains, indexOf, isEmpty, clear, sort.", ""],
[22, "List.of vs Arrays.asList vs ArrayList", "List.of — immutable. Arrays.asList — qat'iy o'lcham (set ishlaydi). new ArrayList<>(...) — to'liq o'zgaruvchan.", ""],
[22, "Collections utility", "sort, reverse, shuffle, max, min, frequency, unmodifiableList, emptyList, nCopies.", `Collections.frequency(list, "a")`],
[22, "removeIf", "Shart bo'yicha xavfsiz o'chirish (ConcurrentModificationException'siz).", `list.removeIf(x -> x < 0);`],
[23, "LinkedList metodlari", "addFirst/addLast, getFirst/getLast, removeFirst/removeLast, peekFirst/pollFirst, push/pop.", ""],
[23, "ArrayList vs LinkedList", "get(i): O(1) vs O(n). Boshiga qo'shish: O(n) vs O(1). Ko'p hollarda ArrayList yaxshiroq (keshga do'st).", ""],
[24, "Set turlari", "HashSet — tez, tartibsiz. LinkedHashSet — qo'shilish tartibi. TreeSet — saralangan, O(log n).", ""],
[24, "Set amallari", "addAll — birlashma, retainAll — kesishma, removeAll — ayirma, containsAll — qism to'plam.", ""],
[24, "TreeSet navigatsiya", "first, last, floor(≤), ceiling(≥), lower(<), higher(>), headSet, tailSet, descendingSet.", ""],
[25, "Queue metodlari", "offer — qo'shish, poll — olish, peek — qarash (bo'sh bo'lsa null). add/remove/element — exception tashlaydi.", ""],
[25, "ArrayDeque", "Ikki tomonlama navbat: stack (push/pop) va queue (offer/poll) uchun eng yaxshi tanlov. null saqlamaydi.", ""],
[25, "PriorityQueue", "Heap asosidagi navbat: poll() eng kichikni (yoki Comparator bo'yicha birinchini) beradi. offer/poll O(log n).", `new PriorityQueue<>(Comparator.reverseOrder())`],
[26, "Map asosiy metodlari", "put, get, getOrDefault, containsKey, containsValue, remove, size, keySet, values, entrySet, putIfAbsent.", ""],
[26, "merge / compute", "merge(k, v, fn) — sanash. computeIfAbsent(k, fn) — guruhlash. compute(k, fn) — qiymatni yangilash.", `count.merge(word, 1, Integer::sum);
groups.computeIfAbsent(key, k -> new ArrayList<>()).add(x);`],
[26, "Map turlari", "HashMap — tez, tartibsiz. LinkedHashMap — qo'shilish tartibi (LRU kesh ham). TreeMap — kalit bo'yicha saralangan. ConcurrentHashMap — thread-safe.", ""],
[26, "HashMap ichki tuzilishi", "Bucket'lar massivi (boshida 16). hash(key) → indeks. To'qnashuvlar ro'yxatda, 8 tadan oshsa daraxtga. 75% to'lganda 2 baravar kengayadi.", ""]
];

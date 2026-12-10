// Java takrorlash — mavzular ro'yxati va kartochkalar.
// Test savollari: tests.js, chuqur savollar: deep.js.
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

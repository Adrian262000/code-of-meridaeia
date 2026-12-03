// Java Questions - Intermediate Level
export const javaQuestions = [
    {
        id: 'java_1',
        chapter: 1,
        category: 'java',
        difficulty: 'medium',
        type: 'output',
        question: 'What is the output of the following Java code?',
        code: `public class Test {
    public static void main(String[] args) {
        String s1 = "Hello";
        String s2 = new String("Hello");
        System.out.println(s1 == s2);
        System.out.println(s1.equals(s2));
    }
}`,
        options: [
            'true, true',
            'false, true',
            'true, false',
            'false, false'
        ],
        wrongReasons: [
            "== checks whether both names point to the same object. new String makes a second object, so the first line is false.",
            "",
            "Both lines are flipped: == is false (two different objects) and .equals() is true (same text).",
            ".equals() compares the text, and both hold \"Hello\", so the second line is true."
        ],
        correctAnswer: 1,
        explanation: '== compares references (memory addresses), while .equals() compares content. s1 points to the String pool, s2 creates a new object on the heap.'
    },
    {
        id: 'java_2',
        chapter: 1,
        category: 'java',
        difficulty: 'medium',
        type: 'concept',
        question: 'Which collection should you use when you need fast lookups by key and maintain insertion order?',
        code: null,
        options: [
            'HashMap',
            'TreeMap',
            'LinkedHashMap',
            'Hashtable'
        ],
        wrongReasons: [
            "HashMap gives fast lookups, but it does not keep insertion order.",
            "TreeMap keeps keys sorted, not in insertion order, and its lookups are O(log n).",
            "",
            "Hashtable is an old synchronized map. It does not keep insertion order."
        ],
        correctAnswer: 2,
        explanation: 'LinkedHashMap maintains insertion order while providing O(1) lookups. HashMap doesn\'t maintain order, TreeMap sorts by key, Hashtable is synchronized but unordered.'
    },
    {
        id: 'java_3',
        chapter: 1,
        category: 'java',
        difficulty: 'hard',
        type: 'output',
        question: 'What happens when this code runs?',
        code: `public class ThreadTest {
    private static int count = 0;
    
    public static void main(String[] args) throws InterruptedException {
        Thread t1 = new Thread(() -> {
            for(int i = 0; i < 1000; i++) count++;
        });
        Thread t2 = new Thread(() -> {
            for(int i = 0; i < 1000; i++) count++;
        });
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(count);
    }
}`,
        options: [
            'Always prints 2000',
            'May print a value less than 2000 due to race condition',
            'Compilation error',
            'Throws ConcurrentModificationException'
        ],
        wrongReasons: [
            "count++ is read, add, write, and it is not atomic. Two threads can overwrite each other's update.",
            "",
            "The code compiles: a lambda is allowed to change a static field.",
            "That exception is for changing a collection while looping over it. There is no collection here."
        ],
        correctAnswer: 1,
        explanation: 'Without synchronization, count++ is not atomic. Multiple threads can read the same value before incrementing, causing lost updates (race condition).'
    },
    {
        id: 'java_4',
        chapter: 1,
        category: 'java',
        difficulty: 'medium',
        type: 'output',
        question: 'What does this stream operation return?',
        code: `List<Integer> nums = Arrays.asList(1, 2, 3, 4, 5);
int result = nums.stream()
    .filter(n -> n % 2 == 0)
    .mapToInt(n -> n * 2)
    .sum();
System.out.println(result);`,
        options: [
            '6',
            '12',
            '15',
            '30'
        ],
        wrongReasons: [
            "6 is 2 + 4, the even numbers before they are doubled.",
            "",
            "15 is the sum of all five numbers, but the filter drops the odd ones.",
            "30 is every number doubled. The filter keeps only 2 and 4."
        ],
        correctAnswer: 1,
        explanation: 'Filter keeps even numbers [2, 4], mapToInt doubles them [4, 8], sum() adds them: 4 + 8 = 12.'
    },
    {
        id: 'java_5',
        chapter: 2,
        category: 'java',
        difficulty: 'hard',
        type: 'bugfix',
        question: 'What is wrong with this singleton implementation?',
        code: `public class Singleton {
    private static Singleton instance;
    
    public static Singleton getInstance() {
        if (instance == null) {
            instance = new Singleton();
        }
        return instance;
    }
}`,
        options: [
            'Missing private constructor',
            'Not thread-safe - multiple instances possible',
            'It has no private constructor and it is not thread-safe',
            'The code is perfectly fine'
        ],
        wrongReasons: [
            "True, but it is not the only problem: the method is also not thread-safe.",
            "True, but there is a second problem: without a private constructor anyone can call new Singleton().",
            "",
            "There are two problems: no private constructor, and two threads can each create an instance."
        ],
        correctAnswer: 2,
        explanation: 'Two issues: 1) No private constructor allows external instantiation. 2) Without synchronization, two threads could both see instance as null and create separate instances.'
    },
    {
        id: 'java_6',
        chapter: 2,
        category: 'java',
        difficulty: 'medium',
        type: 'concept',
        question: 'What is the purpose of the volatile keyword in Java?',
        code: null,
        options: [
            'Makes a variable constant',
            'Ensures visibility of changes across threads',
            'Prevents garbage collection',
            'Increases variable access speed'
        ],
        wrongReasons: [
            "That is what final does, not volatile.",
            "",
            "volatile has no effect on garbage collection.",
            "If anything it can be slower, because every read and write must be visible to all threads."
        ],
        correctAnswer: 1,
        explanation: 'volatile ensures that reads and writes to a variable are visible to all threads. It prevents thread-local caching of the variable.'
    },
    {
        id: 'java_7',
        chapter: 2,
        category: 'java',
        difficulty: 'easy',
        type: 'output',
        question: 'What is the output?',
        code: `ArrayList<Integer> list = new ArrayList<>();
list.add(1);
list.add(2);
list.add(3);
list.remove(1);
System.out.println(list);`,
        options: [
            '[2, 3]',
            '[1, 3]',
            '[1, 2]',
            'IndexOutOfBoundsException'
        ],
        wrongReasons: [
            "That would remove the value 1. On a List<Integer>, remove(1) removes by index.",
            "",
            "Index 1 is the second item (the 2), not the last one.",
            "Index 1 exists, because the list has 3 items."
        ],
        correctAnswer: 1,
        explanation: 'remove(1) removes the element at index 1 (which is 2), not the element with value 1. Use remove(Integer.valueOf(1)) to remove by value.'
    },
    {
        id: 'java_8',
        chapter: 2,
        category: 'java',
        difficulty: 'hard',
        type: 'concept',
        question: 'Which statement about Java Generics is FALSE?',
        code: null,
        options: [
            'Generic type information is erased at runtime',
            'You cannot create arrays of parameterized types',
            'Generics support primitive types directly',
            'Wildcards allow flexible type parameters'
        ],
        wrongReasons: [
            "This one is true (it is called type erasure), so it is not the false statement.",
            "This one is true: new List<String>[10] does not compile.",
            "",
            "This one is true: ? extends and ? super make type parameters flexible."
        ],
        correctAnswer: 2,
        explanation: 'Java Generics do NOT support primitive types (int, double, etc.) directly. You must use wrapper classes (Integer, Double). This is due to type erasure.'
    },
    {
        id: 'java_9',
        chapter: 3,
        category: 'java',
        difficulty: 'medium',
        type: 'output',
        question: 'What exception is thrown?',
        code: `public class Test {
    public static void main(String[] args) {
        try {
            throw new RuntimeException("Error 1");
        } finally {
            throw new RuntimeException("Error 2");
        }
    }
}`,
        options: [
            'RuntimeException: Error 1',
            'RuntimeException: Error 2',
            'Both exceptions are thrown',
            'No exception is thrown'
        ],
        wrongReasons: [
            "The finally block runs after the try and throws its own exception, which replaces Error 1.",
            "",
            "Java throws only one exception at a time. The one from finally replaces the first.",
            "Both blocks throw, and the one from finally escapes main."
        ],
        correctAnswer: 1,
        explanation: 'The finally block\'s exception "Error 2" suppresses the try block\'s exception "Error 1". Only "Error 2" propagates.'
    },
    {
        id: 'java_10',
        chapter: 3,
        category: 'java',
        difficulty: 'medium',
        type: 'concept',
        question: 'What is the difference between Comparable and Comparator interfaces?',
        code: null,
        options: [
            'Comparable is in java.util, Comparator is in java.lang',
            'Comparable defines natural ordering within the class, Comparator defines external custom ordering',
            'Comparable can sort multiple fields, Comparator cannot',
            'There is no difference, they are interchangeable'
        ],
        wrongReasons: [
            "It is the other way round: Comparable is in java.lang and Comparator is in java.util.",
            "",
            "Both can compare several fields. Comparator is actually the easier way to chain them.",
            "They differ: Comparable lives inside the class (one natural order), Comparator is separate (many orders)."
        ],
        correctAnswer: 1,
        explanation: 'Comparable is implemented by the class itself for natural ordering (compareTo). Comparator is a separate class for custom ordering (compare), allowing multiple sort strategies.'
    },
    {
        id: 'java_11',
        chapter: 3,
        category: 'java',
        difficulty: 'hard',
        type: 'output',
        question: 'What is the output of this code?',
        code: `class Parent {
    Parent() { System.out.print("P "); }
}
class Child extends Parent {
    Child() { System.out.print("C "); }
}
class GrandChild extends Child {
    GrandChild() { System.out.print("G "); }
}
public class Main {
    public static void main(String[] args) {
        new GrandChild();
    }
}`,
        options: [
            'G C P',
            'P C G',
            'G',
            'Compilation error'
        ],
        wrongReasons: [
            "Each constructor first calls its parent's constructor, so the parent prints first.",
            "",
            "A child constructor always calls super() first, even when it is not written.",
            "The code compiles: each class has a no-argument constructor that super() can call."
        ],
        correctAnswer: 1,
        explanation: 'Constructors are called from the top of the hierarchy down. Parent constructor runs first, then Child, then GrandChild.'
    },
    {
        id: 'java_12',
        chapter: 3,
        category: 'java',
        difficulty: 'medium',
        type: 'concept',
        question: 'What does the transient keyword do?',
        code: null,
        options: [
            'Makes a field constant',
            'Excludes a field from serialization',
            'Makes a field thread-safe',
            'Allows field to be null'
        ],
        wrongReasons: [
            "That is what final does.",
            "",
            "That is closer to volatile or synchronized.",
            "Any object field can already be null. transient is about serialization."
        ],
        correctAnswer: 1,
        explanation: 'transient marks a field to be skipped during serialization. This is useful for sensitive data (passwords) or derived/computed fields.'
    },
    {
        id: 'java_13',
        chapter: 3,
        category: 'java',
        difficulty: 'hard',
        type: 'output',
        question: "What does this code print?",
        code: `int n = 529; // binary 1000010001
int best = 0, run = -1;
while (n > 0) {
    if ((n & 1) == 1) {
        if (run > best) best = run;
        run = 0;
    } else if (run >= 0) {
        run++;
    }
    n >>= 1;
}
System.out.println(best);`,
        options: [
            "4",
            "3",
            "7",
            "0"
        ],
        wrongReasons: [
            "",
            "3 is the first gap the loop finds (reading from the right). A longer gap of 4 comes after it.",
            "7 is the total number of zeros. The code keeps only the longest run between two ones.",
            "run starts at -1 only until the first 1 is seen. After that, zeros are counted."
        ],
        correctAnswer: 0,
        explanation: "The loop reads bits from right to left and measures each run of zeros between two ones. 1000010001 has gaps of 3 and 4, so it prints 4."
    },
    {
        id: 'java_14',
        chapter: 2,
        category: 'java',
        difficulty: 'medium',
        type: 'output',
        question: "What does this code print?",
        code: `int[] a = {3, 8, 9, 7, 6};
int k = 3;
int[] out = new int[a.length];
for (int i = 0; i < a.length; i++) {
    out[(i + k) % a.length] = a[i];
}
System.out.println(Arrays.toString(out));`,
        options: [
            "[9, 7, 6, 3, 8]",
            "[7, 6, 3, 8, 9]",
            "[6, 3, 8, 9, 7]",
            "ArrayIndexOutOfBoundsException"
        ],
        wrongReasons: [
            "",
            "That is a rotation to the left. (i + k) moves each item k places to the right.",
            "That is a shift of only one place, but k is 3.",
            "% a.length wraps every index back into range, so no index is too big."
        ],
        correctAnswer: 0,
        explanation: "Each item moves 3 places to the right and wraps around the end: 3 lands at index 3, 8 at index 4, 9 at index 0, and so on."
    },
    {
        id: 'java_15',
        chapter: 1,
        category: 'java',
        difficulty: 'easy',
        type: 'output',
        question: "A frog starts at 10 and jumps 30 each time. How many jumps does it need to reach at least 85?",
        code: `int x = 10, y = 85, d = 30;
int jumps = (y - x + d - 1) / d;
System.out.println(jumps);`,
        options: [
            "3",
            "2",
            "4",
            "75"
        ],
        wrongReasons: [
            "",
            "Plain 75 / 30 rounds down to 2, but 2 jumps only reach 70. Adding d - 1 makes the division round up.",
            "3 jumps already reach 100, which is past 85.",
            "75 is the distance left to cover, not the number of jumps."
        ],
        correctAnswer: 0,
        explanation: "The distance is 75. (75 + 29) / 30 = 104 / 30 = 3 with integer division, which rounds 75 / 30 up."
    },
    {
        id: 'java_16',
        chapter: 3,
        category: 'java',
        difficulty: 'medium',
        type: 'output',
        question: "The array holds the numbers 1 to 5 with one missing. What does this code print?",
        code: `int[] a = {2, 3, 1, 5};
long n = a.length + 1;
long sum = n * (n + 1) / 2;
for (int v : a) sum -= v;
System.out.println(sum);`,
        options: [
            "4",
            "5",
            "15",
            "0"
        ],
        wrongReasons: [
            "",
            "5 is in the array. n = 5 is the size of the full range, not the missing number.",
            "15 is the sum of 1 to 5 before the loop. The loop then subtracts the array items.",
            "The array adds up to 11, not 15, so 4 is left over."
        ],
        correctAnswer: 0,
        explanation: "1 + 2 + 3 + 4 + 5 = 15. The array adds up to 11, and 15 - 11 = 4, the missing number."
    },
    {
        id: 'java_17',
        chapter: 2,
        category: 'java',
        difficulty: 'easy',
        type: 'output',
        question: "How many numbers from 6 to 11 are divisible by 2?",
        code: `int a = 6, b = 11, k = 2;
int count = b / k - (a - 1) / k;
System.out.println(count);`,
        options: [
            "3",
            "2",
            "6",
            "5"
        ],
        wrongReasons: [
            "",
            "That is b / k - a / k, which leaves out 6 itself. Using a - 1 keeps it in.",
            "6 is how many numbers are in the range, not how many are even.",
            "5 is the even numbers from 1 to 11. The - (a - 1) / k part removes 2 and 4."
        ],
        correctAnswer: 0,
        explanation: "11 / 2 = 5 even numbers up to 11, and 5 / 2 = 2 even numbers below 6. 5 - 2 = 3: the numbers 6, 8 and 10."
    }
];

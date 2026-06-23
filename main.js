// ===================== CODE TEMPLATES =====================
const code = {
javascript: [
`function debounce(fn, delay) {
  let timerId;
  return function(...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delay);
  };
}`,
`const fibonacci = (n) => {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
};
console.log(fibonacci(10));`,
`class EventEmitter {
  constructor() { this.events = {}; }
  on(event, listener) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(listener);
  }
  emit(event, ...args) {
    (this.events[event] || []).forEach(fn => fn(...args));
  }
}`,
`async function fetchUserData(userId) {
  try {
    const response = await fetch(\`/api/users/\${userId}\`);
    if (!response.ok) throw new Error('Not found');
    return await response.json();
  } catch (error) {
    console.error('Error:', error.message);
  }
}`,
`const arr = [1, 2, 3, 4, 5];
const doubled = arr.map(x => x * 2);
const filtered = arr.filter(x => x > 2);
const sum = arr.reduce((acc, x) => acc + x, 0);
console.log(doubled, filtered, sum);`,
`function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj);
  if (Array.isArray(obj)) return obj.map(deepClone);
  const cloned = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) cloned[key] = deepClone(obj[key]);
  }
  return cloned;
}`,
`const throttle = (fn, limit) => {
  let inThrottle = false;
  return function(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};`,
`function flattenArray(arr) {
  return arr.reduce((flat, item) => {
    return flat.concat(Array.isArray(item) ? flattenArray(item) : item);
  }, []);
}
console.log(flattenArray([1, [2, [3, [4]]]]));`,
`const memoize = (fn) => {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};`,
`class LinkedList {
  constructor() { this.head = null; }
  append(value) {
    const node = { value, next: null };
    if (!this.head) { this.head = node; return; }
    let current = this.head;
    while (current.next) current = current.next;
    current.next = node;
  }
}`
],
typescript: [
`interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'moderator';
}
type UserResponse = User & { createdAt: Date };`,
`function pipe<T>(...fns: Array<(arg: T) => T>): (arg: T) => T {
  return (arg: T) => fns.reduce((acc, fn) => fn(acc), arg);
}
const transform = pipe(
  (x: number) => x * 2,
  (x: number) => x + 1,
  (x: number) => x ** 2
);`,
`type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function divide(a: number, b: number): Result<number> {
  if (b === 0) return { ok: false, error: new Error('Zero') };
  return { ok: true, value: a / b };
}`,
`abstract class Repository<T extends { id: number }> {
  protected items: T[] = [];
  findById(id: number): T | undefined {
    return this.items.find(item => item.id === id);
  }
  delete(id: number): boolean {
    const idx = this.items.findIndex(i => i.id === id);
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  }
}`,
`type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};
type ReadOnly<T> = { readonly [P in keyof T]: T[P] };`,
`function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}`,
`enum LogLevel { DEBUG = 0, INFO = 1, WARN = 2, ERROR = 3 }
interface Logger {
  level: LogLevel;
  log(level: LogLevel, message: string): void;
}`,
`const asyncRetry = async <T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000
): Promise<T> => {
  try { return await fn(); }
  catch (err) {
    if (retries <= 0) throw err;
    await new Promise(res => setTimeout(res, delay));
    return asyncRetry(fn, retries - 1, delay * 2);
  }
};`,
`type TupleToUnion<T extends readonly any[]> = T[number];
type Last<T extends any[]> = T extends [...infer _, infer L] ? L : never;
type Push<T extends any[], V> = [...T, V];`,
`class Observable<T> {
  private subs: ((value: T) => void)[] = [];
  subscribe(fn: (value: T) => void): () => void {
    this.subs.push(fn);
    return () => { this.subs = this.subs.filter(s => s !== fn); };
  }
  next(value: T): void { this.subs.forEach(fn => fn(value)); }
}`
],
python: [
`def fibonacci(n: int) -> int:
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

for i in range(10):
    print(fibonacci(i))`,
`class Stack:
    def __init__(self):
        self.items = []
    def push(self, item):
        self.items.append(item)
    def pop(self):
        return self.items.pop()
    def is_empty(self):
        return len(self.items) == 0`,
`def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)`,
`import asyncio

async def fetch_data(url):
    print(f"Fetching {url}")
    await asyncio.sleep(1)
    return f"Data from {url}"

async def main():
    tasks = [fetch_data(f"https://api.example.com/{i}") for i in range(5)]
    results = await asyncio.gather(*tasks)
    for r in results: print(r)

asyncio.run(main())`,
`def decorator_with_args(arg1, arg2):
    def decorator(func):
        def wrapper(*args, **kwargs):
            print(f"Before: {arg1}, {arg2}")
            result = func(*args, **kwargs)
            print(f"After: {arg1}, {arg2}")
            return result
        return wrapper
    return decorator`,
`from dataclasses import dataclass
from typing import List, Optional

@dataclass
class TreeNode:
    value: int
    left: Optional['TreeNode'] = None
    right: Optional['TreeNode'] = None

def inorder(root: TreeNode) -> List[int]:
    result = []
    if root:
        result += inorder(root.left)
        result.append(root.value)
        result += inorder(root.right)
    return result`,
`class ContextManager:
    def __enter__(self):
        print("Entering context")
        return self
    def __exit__(self, exc_type, exc_val, exc_tb):
        print("Exiting context")
        return False

with ContextManager() as cm:
    print("Inside context")`,
`def matrix_multiply(A, B):
    rows_a, cols_a = len(A), len(A[0])
    rows_b, cols_b = len(B), len(B[0])
    result = [[0] * cols_b for _ in range(rows_a)]
    for i in range(rows_a):
        for j in range(cols_b):
            for k in range(cols_a):
                result[i][j] += A[i][k] * B[k][j]
    return result`,
`import threading
lock = threading.Lock()
counter = 0

def increment():
    global counter
    for _ in range(100000):
        with lock:
            counter += 1

threads = [threading.Thread(target=increment) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()
print(counter)`,
`class Iterator:
    def __init__(self, data):
        self.data = data
        self.index = 0
    def __iter__(self):
        return self
    def __next__(self):
        if self.index >= len(self.data):
            raise StopIteration
        value = self.data[self.index]
        self.index += 1
        return value`
],
cpp: [
`#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> nums = {5, 2, 8, 1, 9};
    std::sort(nums.begin(), nums.end());
    for (const auto& n : nums) {
        std::cout << n << " ";
    }
    return 0;
}`,
`template<typename T>
class Stack {
    std::vector<T> elements;
public:
    void push(T value) { elements.push_back(value); }
    T pop() {
        T top = elements.back();
        elements.pop_back();
        return top;
    }
    bool empty() const { return elements.empty(); }
};`,
`class Observer {
public:
    virtual ~Observer() = default;
    virtual void update(int event) = 0;
};
class Subject {
    std::vector<std::shared_ptr<Observer>> observers;
public:
    void attach(std::shared_ptr<Observer> obs) {
        observers.push_back(obs);
    }
    void notify(int event) {
        for (auto& obs : observers) obs->update(event);
    }
};`,
`void mergeSort(std::vector<int>& arr, int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    std::inplace_merge(arr.begin() + left,
        arr.begin() + mid + 1, arr.begin() + right + 1);
}`,
`#include <thread>
#include <mutex>
#include <atomic>

std::atomic<int> counter(0);
std::mutex mtx;

void worker(int id) {
    std::lock_guard<std::mutex> lock(mtx);
    for (int i = 0; i < 1000; ++i) {
        counter.fetch_add(1, std::memory_order_relaxed);
    }
}`,
`class SmartPtr {
    int* ptr;
    int* ref_count;
public:
    explicit SmartPtr(int* p = nullptr)
        : ptr(p), ref_count(new int(1)) {}
    ~SmartPtr() {
        if (--(*ref_count) == 0) {
            delete ptr; delete ref_count;
        }
    }
    SmartPtr(const SmartPtr& other)
        : ptr(other.ptr), ref_count(other.ref_count) {
        ++(*ref_count);
    }
};`,
`class LRUCache {
    int capacity;
    std::unordered_map<int, std::string> cache;
public:
    LRUCache(int cap) : capacity(cap) {}
    std::string get(int key) {
        auto it = cache.find(key);
        return it == cache.end() ? "NONE" : it->second;
    }
    void put(int key, const std::string& val) {
        cache[key] = val;
        if (cache.size() > capacity) cache.erase(cache.begin());
    }
};`,
`class PriorityQueue {
    std::priority_queue<int, std::vector<int>,
        std::greater<int>> pq;
public:
    void push(int val) { pq.push(val); }
    int top() const { return pq.top(); }
    void pop() { pq.pop(); }
    bool empty() const { return pq.empty(); }
};`,
`#include <fstream>
#include <sstream>

int main() {
    std::ifstream file("data.txt");
    std::string line;
    while (std::getline(file, line)) {
        std::istringstream iss(line);
        int a, b;
        if (iss >> a >> b)
            std::cout << a + b << std::endl;
    }
    return 0;
}`,
`class Matrix {
    int rows, cols;
    double** data;
public:
    Matrix(int r, int c) : rows(r), cols(c) {
        data = new double*[rows];
        for (int i = 0; i < rows; ++i)
            data[i] = new double[cols]();
    }
    ~Matrix() {
        for (int i = 0; i < rows; ++i)
            delete[] data[i];
        delete[] data;
    }
};`
],
java: [
`public class BinarySearch {
    public static int search(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
}`,
`public class LRUCache<K, V> {
    private final int capacity;
    private final Map<K, V> cache = new LinkedHashMap<>(
        capacity, 0.75f, true) {
        @Override protected boolean removeEldestEntry(
            Map.Entry<K, V> eldest) {
            return size() > capacity;
        }
    };
    public LRUCache(int c) { this.capacity = c; }
    public V get(K key) { return cache.get(key); }
    public void put(K key, V value) { cache.put(key, value); }
}`,
`public interface Observer {
    void update(String event);
}
public class Subject {
    private List<Observer> observers = new ArrayList<>();
    public void add(Observer o) { observers.add(o); }
    public void notify(String event) {
        observers.forEach(o -> o.update(event));
    }
}`,
`public class QuickSort {
    public static void sort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            sort(arr, low, pi - 1);
            sort(arr, pi + 1, high);
        }
    }
    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high], i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] < pivot) {
                i++;
                int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
            }
        }
        int t = arr[i+1]; arr[i+1] = arr[high]; arr[high] = t;
        return i + 1;
    }
}`,
`public class Singleton {
    private static volatile Singleton instance;
    private Singleton() {}
    public static Singleton getInstance() {
        if (instance == null) {
            synchronized (Singleton.class) {
                if (instance == null)
                    instance = new Singleton();
            }
        }
        return instance;
    }
}`,
`public class StreamExample {
    public static void main(String[] args) {
        List<String> names = Arrays.asList(
            "Alice", "Bob", "Charlie", "Diana");
        List<String> result = names.stream()
            .filter(n -> n.length() > 3)
            .map(String::toUpperCase)
            .sorted()
            .collect(Collectors.toList());
        result.forEach(System.out::println);
    }
}`,
`public class LinkedList<T> {
    private class Node {
        T data; Node next;
        Node(T d) { data = d; }
    }
    private Node head;
    public void add(T data) {
        Node n = new Node(data);
        if (head == null) { head = n; return; }
        Node cur = head;
        while (cur.next != null) cur = cur.next;
        cur.next = n;
    }
}`,
`public class Fibonacci {
    private static final Map<Integer, Long> cache =
        new HashMap<>();
    public static long fib(int n) {
        if (n <= 1) return n;
        return cache.computeIfAbsent(n,
            k -> fib(k - 1) + fib(k - 2));
    }
    public static void main(String[] args) {
        for (int i = 0; i < 20; i++)
            System.out.println(fib(i));
    }
}`,
`public class ThreadPoolExample {
    public static void main(String[] args)
        throws Exception {
        ExecutorService exec =
            Executors.newFixedThreadPool(4);
        Future<Integer> f = exec.submit(() -> {
            Thread.sleep(1000);
            return 42;
        });
        System.out.println("Result: " + f.get());
        exec.shutdown();
    }
}`,
`public class ProducerConsumer {
    private final BlockingQueue<Integer> queue =
        new ArrayBlockingQueue<>(10);
    public void produce() throws InterruptedException {
        for (int i = 0; i < 100; i++) queue.put(i);
    }
    public void consume() throws InterruptedException {
        for (int i = 0; i < 100; i++)
            System.out.println(queue.take());
    }
}`
],
php: [
`<?php
class Database {
    private PDO $conn;
    public function __construct(
        string $dsn, string $user, string $pass) {
        $this->conn = new PDO($dsn, $user, $pass);
        $this->conn->setAttribute(
            PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    }
    public function query(
        string $sql, array $params = []): array {
        $stmt = $this->conn->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}`,
`<?php
function binarySearch(
    array $arr, int $target): int {
    $left = 0;
    $right = count($arr) - 1;
    while ($left <= $right) {
        $mid = intdiv($left + $right, 2);
        if ($arr[$mid] === $target) return $mid;
        if ($arr[$mid] < $target) $left = $mid + 1;
        else $right = $mid - 1;
    }
    return -1;
}`,
`<?php
interface CacheInterface {
    public function get(string $key): mixed;
    public function set(
        string $key, mixed $value,
        int $ttl = 3600): void;
    public function delete(string $key): bool;
}
class RedisCache implements CacheInterface {
    private Redis $redis;
    public function __construct() {
        $this->redis = new Redis();
    }
    public function get(string $key): mixed {
        return $this->redis->get($key);
    }
    public function set(
        string $key, mixed $val, int $ttl = 3600): void {
        $this->redis->setex($key, $ttl, $val);
    }
    public function delete(string $key): bool {
        return (bool) $this->redis->del($key);
    }
}`,
`<?php
class Router {
    private array $routes = [];
    public function addRoute(
        string $method, string $path,
        callable $handler): void {
        $this->routes[$method][$path] = $handler;
    }
    public function dispatch(
        string $method, string $path): mixed {
        if (!isset($this->routes[$method][$path])) {
            throw new Exception("Not found", 404);
        }
        return call_user_func(
            $this->routes[$method][$path]);
    }
}`,
`<?php
abstract class Model {
    protected static string $table = '';
    protected array $attrs = [];
    public static function find(int $id): ?static {
        $db = Database::getInstance();
        $r = $db->query(
            "SELECT * FROM " . static::$table .
            " WHERE id = ?", [$id]);
        if (empty($r)) return null;
        $m = new static();
        $m->attrs = $r[0];
        return $m;
    }
    public function __get(string $name): mixed {
        return $this->attrs[$name] ?? null;
    }
}`,
`<?php
class Pagination {
    public function __construct(
        private int $page,
        private int $perPage,
        private int $total) {}
    public function totalPages(): int {
        return (int) ceil($this->total / $this->perPage);
    }
    public function offset(): int {
        return ($this->page - 1) * $this->perPage;
    }
    public function hasPrev(): bool {
        return $this->page > 1;
    }
    public function hasNext(): bool {
        return $this->page < $this->totalPages();
    }
}`,
`<?php
function mergeSort(array $arr): array {
    $len = count($arr);
    if ($len <= 1) return $arr;
    $mid = intdiv($len, 2);
    $left = mergeSort(array_slice($arr, 0, $mid));
    $right = mergeSort(array_slice($arr, $mid));
    $result = [];
    while (count($left) && count($right)) {
        $result[] = $left[0] <= $right[0]
            ? array_shift($left) : array_shift($right);
    }
    return array_merge($result, $left, $right);
}`,
`<?php
class Validator {
    private array $errors = [];
    public function validate(
        array $data, array $rules): bool {
        foreach ($rules as $field => $ruleList) {
            foreach ($ruleList as $rule) {
                if (!$this->check(
                    $data[$field] ?? null, $rule)) {
                    $this->errors[$field][] = $rule;
                }
            }
        }
        return empty($this->errors);
    }
    public function getErrors(): array {
        return $this->errors;
    }
}`,
`<?php
class Middleware {
    private array $middlewares = [];
    public function add(callable $m): self {
        $this->middlewares[] = $m;
        return $this;
    }
    public function handle(
        Request $req, callable $final): Response {
        $pipeline = array_reduce(
            array_reverse($this->middlewares),
            function ($next, $m) {
                return function ($r) use ($m, $next) {
                    return $m($r, $next);
                };
            }, $final);
        return $pipeline($req);
    }
}`,
`<?php
trait Serializable {
    public function toJson(): string {
        return json_encode($this->toArray());
    }
    public function toArray(): array {
        return get_object_vars($this);
    }
}
class User {
    use Serializable;
    public function __construct(
        public string $name,
        public string $email,
        public int $age) {}
}`
],
csharp: [
`public class Repository<T> where T : class {
    private readonly DbContext _ctx;
    private readonly DbSet<T> _set;
    public Repository(DbContext ctx) {
        _ctx = ctx;
        _set = ctx.Set<T>();
    }
    public async Task<T> GetByIdAsync(int id) =>
        await _set.FindAsync(id);
    public async Task<IEnumerable<T>> GetAllAsync() =>
        await _set.ToListAsync();
    public async Task AddAsync(T entity) {
        await _set.AddAsync(entity);
    }
}`,
`public static class LinqExtensions {
    public static IEnumerable<TSource> Randomize<TSource>(
        this IEnumerable<TSource> source) {
        var rnd = new Random();
        return source.OrderBy(x => rnd.Next());
    }
    public static async Task ForEachAsync<TSource>(
        this IEnumerable<TSource> source,
        Func<TSource, Task> action) {
        foreach (var item in source) await action(item);
    }
}`,
`public abstract class EventHandler<TEvent>
    where TEvent : class {
    protected abstract Task HandleAsync(TEvent evt);
}
public class EventDispatcher {
    private readonly Dictionary<Type, List<object>>
        _handlers = new();
    public void Register<TEvent>(
        EventHandler<TEvent> handler) {
        var t = typeof(TEvent);
        if (!_handlers.ContainsKey(t))
            _handlers[t] = new List<object>();
        _handlers[t].Add(handler);
    }
    public async Task DispatchAsync<TEvent>(TEvent evt) {
        if (_handlers.TryGetValue(
            typeof(TEvent), out var handlers)) {
            foreach (var h in
                handlers.Cast<EventHandler<TEvent>>())
                await h.HandleAsync(evt);
        }
    }
}`,
`public class CacheService {
    private readonly MemoryCache _cache =
        new(new MemoryCacheOptions());
    private readonly SemaphoreSlim _lock = new(1, 1);
    public async Task<T> GetOrSetAsync<T>(
        string key, Func<Task<T>> factory, TimeSpan ttl) {
        if (_cache.TryGetValue(key, out T value))
            return value;
        await _lock.WaitAsync();
        try {
            if (_cache.TryGetValue(key, out value))
                return value;
            value = await factory();
            _cache.Set(key, value, ttl);
            return value;
        } finally { _lock.Release(); }
    }
}`,
`public record Point(int X, int Y) {
    public double DistanceTo(Point other) {
        int dx = X - other.X;
        int dy = Y - other.Y;
        return Math.Sqrt(dx * dx + dy * dy);
    }
    public Point Move(int dx, int dy) =>
        this with { X = X + dx, Y = Y + dy };
}
var p1 = new Point(0, 0);
var p2 = new Point(3, 4);
Console.WriteLine(p1.DistanceTo(p2));`,
`public class Worker : BackgroundService {
    private readonly ILogger<Worker> _logger;
    public Worker(ILogger<Worker> logger) =>
        _logger = logger;
    protected override async Task ExecuteAsync(
        CancellationToken stoppingToken) {
        while (!stoppingToken.IsCancellationRequested) {
            _logger.LogInformation(
                "Worker at: {time}", DateTimeOffset.Now);
            await Task.Delay(1000, stoppingToken);
        }
    }
}`,
`public class RetryPolicy {
    public static async Task<T> ExecuteAsync<T>(
        Func<Task<T>> action, int maxRetries = 3) {
        for (int i = 0; i < maxRetries; i++) {
            try { return await action(); }
            catch when (i < maxRetries - 1) {
                await Task.Delay(
                    TimeSpan.FromSeconds(Math.Pow(2, i)));
            }
        }
        throw new Exception("All retries failed");
    }
}`,
`public class Mediator : IMediator {
    private readonly IServiceProvider _provider;
    public Mediator(IServiceProvider provider) =>
        _provider = provider;
    public async Task<TResponse> Send<TResponse>(
        IRequest<TResponse> request) {
        var handler = _provider.GetRequiredService<
            IRequestHandler<IRequest<TResponse>, TResponse>>();
        return await handler.Handle(request);
    }
}`,
`public interface ISpecification<T> {
    Expression<Func<T, bool>> ToExpression();
    bool IsSatisfiedBy(T entity);
}
public class AndSpec<T> : ISpecification<T> {
    private readonly ISpecification<T> _a, _b;
    public AndSpec(ISpecification<T> a, ISpecification<T> b) {
        _a = a; _b = b;
    }
    public bool IsSatisfiedBy(T entity) =>
        _a.IsSatisfiedBy(entity) && _b.IsSatisfiedBy(entity);
}`,
`public class Pipeline<TRequest, TResponse> {
    private readonly List<Func<TRequest,
        Func<TRequest, TResponse>, TResponse>> _steps = new();
    public Pipeline<TRequest, TResponse> AddStep(
        Func<TRequest, Func<TRequest, TResponse>,
        TResponse> step) {
        _steps.Add(step); return this;
    }
    public TResponse Execute(
        TRequest request, TResponse initial) {
        Func<TRequest, TResponse> handler = r => initial;
        foreach (var step in _steps.AsEnumerable().Reverse()) {
            var current = handler;
            handler = r => step(r, current);
        }
        return handler(request);
    }
}`
],
go: [
`package main
import (
    "context"
    "fmt"
    "time"
)
func worker(ctx context.Context, id int,
    jobs <-chan int, results chan<- int) {
    for {
        select {
        case job := <-jobs:
            fmt.Printf("Worker %d job %d\\n", id, job)
            time.Sleep(time.Millisecond * 100)
            results <- job * 2
        case <-ctx.Done():
            fmt.Printf("Worker %d stopped\\n", id)
            return
        }
    }
}`,
`type Repository struct {
    mu    sync.RWMutex
    items map[string]interface{}
}
func NewRepository() *Repository {
    return &Repository{
        items: make(map[string]interface{})}
}
func (r *Repository) Get(key string) (interface{}, bool) {
    r.mu.RLock()
    defer r.mu.RUnlock()
    val, ok := r.items[key]
    return val, ok
}
func (r *Repository) Set(
    key string, value interface{}) {
    r.mu.Lock()
    defer r.mu.Unlock()
    r.items[key] = value
}`,
`func mergeSort(arr []int) []int {
    if len(arr) <= 1 { return arr }
    mid := len(arr) / 2
    left := mergeSort(arr[:mid])
    right := mergeSort(arr[mid:])
    return merge(left, right)
}
func merge(left, right []int) []int {
    result := make([]int, 0, len(left)+len(right))
    for len(left) > 0 && len(right) > 0 {
        if left[0] < right[0] {
            result = append(result, left[0])
            left = left[1:]
        } else {
            result = append(result, right[0])
            right = right[1:]
        }
    }
    return append(result, append(left, right...)...)
}`,
`type Server struct {
    router *http.ServeMux
    addr   string
}
func NewServer(addr string) *Server {
    s := &Server{
        router: http.NewServeMux(), addr: addr}
    s.router.HandleFunc("/health",
        func(w http.ResponseWriter, r *http.Request) {
            w.WriteHeader(http.StatusOK)
            w.Write([]byte("OK"))
        })
    return s
}
func (s *Server) Start() error {
    return http.ListenAndServe(s.addr, s.router)
}`,
`func fanOut(ctx context.Context,
    inputs []int) <-chan int {
    out := make(chan int)
    go func() {
        defer close(out)
        for _, v := range inputs {
            select {
            case out <- v:
            case <-ctx.Done():
                return
            }
        }
    }()
    return out
}`,
`type Middleware func(http.Handler) http.Handler
func Chain(h http.Handler,
    mw ...Middleware) http.Handler {
    for i := len(mw) - 1; i >= 0; i-- {
        h = mw[i](h)
    }
    return h
}
func Logging(next http.Handler) http.Handler {
    return http.HandlerFunc(
        func(w http.ResponseWriter, r *http.Request) {
            start := time.Now()
            next.ServeHTTP(w, r)
            log.Printf("%s %s %v",
                r.Method, r.URL.Path, time.Since(start))
        })
}`,
`func RunWithTimeout(ctx context.Context,
    timeout time.Duration,
    fn func() error) error {
    ctx, cancel := context.WithTimeout(ctx, timeout)
    defer cancel()
    errCh := make(chan error, 1)
    go func() { errCh <- fn() }()
    select {
    case err := <-errCh:
        return err
    case <-ctx.Done():
        return ctx.Err()
    }
}`,
`type Pool struct {
    resources chan interface{}
    factory   func() (interface{}, error)
}
func NewPool(size int,
    factory func() (interface{}, error)) *Pool {
    p := &Pool{
        resources: make(chan interface{}, size),
        factory: factory}
    for i := 0; i < size; i++ {
        if r, err := factory(); err == nil {
            p.resources <- r
        }
    }
    return p
}
func (p *Pool) Get() (interface{}, error) {
    select {
    case r := <-p.resources:
        return r, nil
    default:
        return p.factory()
    }
}`,
`func Retry(fn func() error,
    maxRetries int, backoff time.Duration) error {
    var err error
    for i := 0; i < maxRetries; i++ {
        err = fn()
        if err == nil { return nil }
        time.Sleep(backoff)
        backoff *= 2
    }
    return fmt.Errorf("failed: %w", err)
}`,
`type CircularBuffer struct {
    data  []interface{}
    size  int
    start int
    count int
}
func NewCircularBuffer(cap int) *CircularBuffer {
    return &CircularBuffer{
        data: make([]interface{}, cap)}
}
func (cb *CircularBuffer) Push(v interface{}) {
    cb.data[(cb.start+cb.count)%cb.size] = v
    if cb.count == cb.size {
        cb.start = (cb.start + 1) % cb.size
    }
    if cb.count < cb.size { cb.count++ }
}`
],
swift: [
`protocol Repository {
    associatedtype Entity: Identifiable
    func findById(_ id: Entity.ID) async throws
        -> Entity?
    func findAll() async throws -> [Entity]
    func save(_ entity: Entity) async throws
    func delete(_ id: Entity.ID) async throws
}
class InMemoryRepo<E: Identifiable>: Repository {
    typealias Entity = E
    private var items: [E] = []
    func findById(_ id: E.ID) async throws -> E? {
        items.first { $0.id == id }
    }
    func findAll() async throws -> [E] { items }
    func save(_ entity: E) async throws {
        if let idx = items.firstIndex(
            where: { $0.id == entity.id }) {
            items[idx] = entity
        } else { items.append(entity) }
    }
    func delete(_ id: E.ID) async throws {
        items.removeAll { $0.id == id }
    }
}`,
`func debounce(
    delay: TimeInterval,
    queue: DispatchQueue = .main,
    action: @escaping () -> Void) -> () -> Void {
    var workItem: DispatchWorkItem?
    return {
        workItem?.cancel()
        workItem = DispatchWorkItem(block: action)
        queue.asyncAfter(
            deadline: .now() + delay,
            execute: workItem!)
    }
}`,
`enum Result<T> {
    case success(T)
    case failure(Error)
}
extension Result {
    func get() throws -> T {
        switch self {
        case .success(let value): return value
        case .failure(let error): throw error
        }
    }
    func map<U>(_ t: (T) -> U) -> Result<U> {
        switch self {
        case .success(let v):
            return .success(t(v))
        case .failure(let e):
            return .failure(e)
        }
    }
}`,
`class ObservableObject {
    private var observers:
        [String: () -> Void] = [:]
    private let queue = DispatchQueue(
        label: "obs", attributes: .concurrent)
    func addObserver(
        id: String,
        handler: @escaping () -> Void) {
        queue.async(flags: .barrier) {
            self.observers[id] = handler
        }
    }
    func removeObserver(id: String) {
        queue.async(flags: .barrier) {
            self.observers.removeValue(forKey: id)
        }
    }
    func notify() {
        queue.sync {
            self.observers.values.forEach { $0() }
        }
    }
}`,
`struct LinkedList<T> {
    private class Node {
        var value: T
        var next: Node?
        init(_ value: T) { self.value = value }
    }
    private var head: Node?
    var isEmpty: Bool { head == nil }
    mutating func append(_ value: T) {
        let newNode = Node(value)
        guard var current = head else {
            head = newNode; return
        }
        while let next = current.next {
            current = next
        }
        current.next = newNode
    }
}`,
`func memoize<Input: Hashable, Output>(
    _ fn: @escaping (Input) -> Output
) -> (Input) -> Output {
    var cache: [Input: Output] = [:]
    let lock = NSLock()
    return { input in
        lock.lock(); defer { lock.unlock() }
        if let cached = cache[input] {
            return cached
        }
        let result = fn(input)
        cache[input] = result
        return result
    }
}`,
`class PriorityQueue<T: Comparable> {
    private var elements: [T] = []
    var isEmpty: Bool { elements.isEmpty }
    var peek: T? { elements.first }
    func push(_ element: T) {
        elements.append(element)
        siftUp(from: elements.count - 1)
    }
    func pop() -> T? {
        guard !elements.isEmpty else { return nil }
        elements.swapAt(0, elements.count - 1)
        let removed = elements.removeLast()
        if !elements.isEmpty { siftDown(from: 0) }
        return removed
    }
    private func siftUp(from index: Int) {
        var child = index
        while child > 0 {
            let parent = (child - 1) / 2
            if elements[child] > elements[parent] {
                break
            }
            elements.swapAt(child, parent)
            child = parent
        }
    }
}`,
`@propertyWrapper
class Atomic<Value> {
    private var value: Value
    private let lock = NSLock()
    init(wrappedValue: Value) {
        self.value = wrappedValue
    }
    var wrappedValue: Value {
        get {
            lock.lock()
            defer { lock.unlock() }
            return value
        }
        set {
            lock.lock()
            defer { lock.unlock() }
            value = newValue
        }
    }
}
struct Counter {
    @Atomic var count: Int = 0
    mutating func increment() { count += 1 }
}`,
`extension Sequence where Element: Hashable {
    func mostCommon() -> Element? {
        var freq: [Element: Int] = [:]
        for item in self {
            freq[item, default: 0] += 1
        }
        return freq.max { a, b in
            a.value < b.value
        }?.key
    }
    func unique() -> [Element] {
        var seen: Set<Element> = []
        return filter { seen.insert($0).inserted }
    }
}`,
`func retry<T>(maxAttempts: Int,
    delay: TimeInterval,
    operation: @escaping () async throws -> T
) async throws -> T {
    var lastError: Error?
    for attempt in 1...maxAttempts {
        do { return try await operation() }
        catch { lastError = error }
        if attempt < maxAttempts {
            try await Task.sleep(
                nanoseconds: UInt64(delay * 1e9))
        }
    }
    throw lastError!
}`
],
rust: [
`use std::collections::HashMap;
use std::sync::Mutex;

struct Cache<K, V> {
    store: Mutex<HashMap<K, V>>,
    max_size: usize,
}
impl<K: std::hash::Hash + Eq + Clone,
      V: Clone> Cache<K, V> {
    fn new(max_size: usize) -> Self {
        Cache {
            store: Mutex::new(HashMap::new()),
            max_size,
        }
    }
    fn get(&self, key: &K) -> Option<V> {
        self.store.lock().unwrap()
            .get(key).cloned()
    }
    fn set(&self, key: K, value: V) {
        let mut store = self.store.lock().unwrap();
        if store.len() >= self.max_size {
            store.clear();
        }
        store.insert(key, value);
    }
}`,
`fn merge_sort(mut arr: Vec<i32>) -> Vec<i32> {
    if arr.len() <= 1 { return arr; }
    let mid = arr.len() / 2;
    let right = arr.split_off(mid);
    let left = merge_sort(arr);
    let right = merge_sort(right);
    merge(left, right)
}
fn merge(mut left: Vec<i32>,
         mut right: Vec<i32>) -> Vec<i32> {
    let mut result = Vec::with_capacity(
        left.len() + right.len());
    while !left.is_empty() && !right.is_empty() {
        if left[0] <= right[0] {
            result.push(left.remove(0));
        } else {
            result.push(right.remove(0));
        }
    }
    result.extend(left);
    result.extend(right);
    result
}`,
`trait Repository<T> {
    fn find(&self, id: u32) -> Option<&T>;
    fn find_all(&self) -> Vec<&T>;
    fn save(&mut self, item: T);
    fn delete(&mut self, id: u32) -> bool;
}
struct InMemoryRepo<T> {
    items: std::collections::HashMap<u32, T>,
}
impl<T> Repository<T> for InMemoryRepo<T> {
    fn find(&self, id: u32) -> Option<&T> {
        self.items.get(&id)
    }
    fn find_all(&self) -> Vec<&T> {
        self.items.values().collect()
    }
    fn save(&mut self, item: T) {
        self.items.insert(
            self.items.len() as u32, item);
    }
    fn delete(&mut self, id: u32) -> bool {
        self.items.remove(&id).is_some()
    }
}`,
`async fn fetch_with_retry<T, F, Fut>(
    mut f: F, max_retries: u32
) -> Result<T, Box<dyn std::error::Error>>
where
    F: FnMut() -> Fut,
    Fut: std::future::Future<
        Output = Result<T,
        Box<dyn std::error::Error>>>,
{
    let mut last_err = None;
    for attempt in 0..max_retries {
        match f().await {
            Ok(value) => return Ok(value),
            Err(e) => {
                last_err = Some(e);
                tokio::time::sleep(
                    std::time::Duration::from_millis(
                        100 * 2u64.pow(attempt))).await;
            }
        }
    }
    Err(last_err.unwrap())
}`,
`struct LinkedList<T> {
    head: Option<Box<Node<T>>>,
}
struct Node<T> {
    value: T,
    next: Option<Box<Node<T>>>,
}
impl<T> LinkedList<T> {
    fn new() -> Self {
        LinkedList { head: None }
    }
    fn push_front(&mut self, value: T) {
        let new_node = Box::new(Node {
            value,
            next: self.head.take()
        });
        self.head = Some(new_node);
    }
    fn pop_front(&mut self) -> Option<T> {
        self.head.take().map(|node| {
            self.head = node.next;
            node.value
        })
    }
}`,
`use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];
    for _ in 0..10 {
        let counter = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            let mut num = counter.lock().unwrap();
            *num += 1;
        });
        handles.push(handle);
    }
    for h in handles { h.join().unwrap(); }
    println!("Counter: {}",
        *counter.lock().unwrap());
}`,
`enum MyResult<T, E> {
    Ok(T),
    Err(E),
}
impl<T, E> MyResult<T, E> {
    fn map<U, F: FnOnce(T) -> U>(
        self, op: F) -> MyResult<U, E> {
        match self {
            MyResult::Ok(v) => MyResult::Ok(op(v)),
            MyResult::Err(e) => MyResult::Err(e),
        }
    }
    fn and_then<U, F: FnOnce(T) ->
        MyResult<U, E>>(self, op: F)
        -> MyResult<U, E> {
        match self {
            MyResult::Ok(v) => op(v),
            MyResult::Err(e) => MyResult::Err(e),
        }
    }
}`,
`struct ThreadPool {
    workers: Vec<
        std::thread::JoinHandle<()>>,
    sender: Option<std::sync::mpsc::Sender<
        Box<dyn FnOnce() + Send>>>,
}
impl ThreadPool {
    fn new(size: usize) -> ThreadPool {
        let (tx, rx) = std::sync::mpsc::channel();
        let rx = Arc::new(Mutex::new(rx));
        let workers = (0..size).map(|_| {
            let rx = Arc::clone(&rx);
            std::thread::spawn(move || loop {
                let job = rx.lock().unwrap().recv();
                match job {
                    Ok(f) => f(),
                    Err(_) => break,
                }
            })
        }).collect();
        ThreadPool {
            workers, sender: Some(tx)
        }
    }
    fn execute<F>(&self, f: F)
    where F: FnOnce() + Send + 'static {
        self.sender.as_ref().unwrap()
            .send(Box::new(f)).unwrap();
    }
}`,
`fn quick_sort(arr: &mut [i32]) {
    if arr.len() <= 1 { return; }
    let pivot = arr.len() - 1;
    let mut i = 0;
    for j in 0..pivot {
        if arr[j] <= arr[pivot] {
            arr.swap(i, j);
            i += 1;
        }
    }
    arr.swap(i, pivot);
    quick_sort(&mut arr[..i]);
    quick_sort(&mut arr[i + 1..]);
}`,
`use std::cell::RefCell;
use std::rc::Rc;

enum Tree<T> {
    Empty,
    Node {
        value: T,
        left: Rc<RefCell<Tree<T>>>,
        right: Rc<RefCell<Tree<T>>>,
    },
}
impl<T: PartialOrd> Tree<T> {
    fn new(value: T) -> Self {
        Tree::Node {
            value,
            left: Rc::new(RefCell::new(Tree::Empty)),
            right: Rc::new(RefCell::new(Tree::Empty)),
        }
    }
    fn insert(&mut self, value: T) {
        match self {
            Tree::Empty => {}
            Tree::Node {
                value: v, left, right
            } => {
                if value < *v {
                    left.borrow_mut().insert(value);
                } else {
                    right.borrow_mut().insert(value);
                }
            }
        }
    }
}`
],
html: [
`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Document</title>
</head>
<body>
    <main>
        <h1>Hello World</h1>
        <p>Welcome to my website</p>
    </main>
</body>
</html>`,
`<nav class="navbar">
  <div class="logo">MyApp</div>
  <ul class="nav-links">
    <li><a href="/home">Home</a></li>
    <li><a href="/about">About</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
  <div class="search-bar">
    <input type="text" placeholder="Search...">
    <button type="submit">Go</button>
  </div>
</nav>`,
`<form id="loginForm" action="/login" method="POST">
  <div class="form-group">
    <label for="email">Email</label>
    <input type="email" id="email"
      name="email" required>
  </div>
  <div class="form-group">
    <label for="password">Password</label>
    <input type="password" id="password"
      name="password" required minlength="8">
  </div>
  <button type="submit">Login</button>
</form>`,
`<article class="card">
  <img src="image.jpg" alt="Card image">
  <div class="card-content">
    <h2>Card Title</h2>
    <p>Card description goes here</p>
    <a href="#" class="btn">Read More</a>
  </div>
</article>`,
`<table class="data-table">
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Role</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>John Doe</td>
      <td>john@example.com</td>
      <td>Admin</td>
      <td>Active</td>
    </tr>
  </tbody>
</table>`,
`<header>
  <div class="container">
    <h1>Page Title</h1>
    <nav>
      <a href="#section1">Section 1</a>
      <a href="#section2">Section 2</a>
      <a href="#section3">Section 3</a>
    </nav>
  </div>
</header>
<main>
  <section id="section1">
    <h2>Section 1</h2>
  </section>
  <section id="section2">
    <h2>Section 2</h2>
  </section>
</main>
<footer>
  <p>&copy; 2024 My Website</p>
</footer>`,
`<div class="modal-overlay" id="modal">
  <div class="modal-content">
    <button class="close-btn"
      onclick="closeModal()">&times;</button>
    <h2>Modal Title</h2>
    <p>Modal content goes here</p>
    <div class="modal-actions">
      <button class="btn btn-primary">
        Confirm</button>
      <button class="btn btn-secondary">
        Cancel</button>
    </div>
  </div>
</div>`,
`<div class="accordion">
  <details open>
    <summary>Section 1</summary>
    <p>Content for section 1</p>
  </details>
  <details>
    <summary>Section 2</summary>
    <p>Content for section 2</p>
  </details>
  <details>
    <summary>Section 3</summary>
    <p>Content for section 3</p>
  </details>
</div>`,
`<div class="grid-layout">
  <aside class="sidebar">
    <nav>
      <ul>
        <li>Item 1</li>
        <li>Item 2</li>
      </ul>
    </nav>
  </aside>
  <div class="main-content">
    <header><h1>Main</h1></header>
    <p>Article content here</p>
  </div>
</div>`,
`<template id="user-card">
  <div class="user-card">
    <img src="" alt="Avatar" class="avatar">
    <div class="info">
      <h3 class="name"></h3>
      <p class="email"></p>
      <span class="badge"></span>
    </div>
    <div class="actions">
      <button class="edit">Edit</button>
      <button class="delete">Delete</button>
    </div>
  </div>
</template>`
],
css: [
`.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
@media (max-width: 768px) {
  .container { padding: 0 15px; }
}`,
`.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}`,
`.card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  overflow: hidden;
  transition: transform 0.3s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}`,
`.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: #1a1a2e;
  color: white;
  position: sticky;
  top: 0;
  z-index: 100;
}
.nav-links {
  display: flex;
  gap: 20px;
  list-style: none;
}`,
`.grid {
  display: grid;
  grid-template-columns: repeat(
    auto-fit, minmax(300px, 1fr));
  gap: 24px;
  padding: 24px;
}
@keyframes fadeIn {
  from { opacity: 0;
    transform: translateY(20px); }
  to { opacity: 1;
    transform: translateY(0); }
}
.fade-in { animation: fadeIn 0.5s ease-out; }`,
`.modal-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}`,
`.sidebar {
  width: 250px;
  min-height: 100vh;
  background: #f8f9fa;
  border-right: 1px solid #e9ecef;
  padding: 20px;
}
.sidebar-item {
  padding: 12px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}
.sidebar-item:hover { background: #e9ecef; }
.sidebar-item.active {
  background: #e2e8f0; font-weight: 600;
}`,
`.tooltip {
  position: relative;
  display: inline-block;
}
.tooltip::after {
  content: attr(data-tooltip);
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  padding: 6px 12px;
  background: #333;
  color: white;
  border-radius: 6px;
  font-size: 12px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s;
}
.tooltip:hover::after { opacity: 1; }`,
`.progress-bar {
  width: 100%;
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
}
.progress-bar .fill {
  height: 100%;
  background: linear-gradient(
    90deg, #6366f1, #8b5cf6);
  border-radius: 4px;
  transition: width 0.5s ease;
}`,
`:root {
  --primary: #6366f1;
  --primary-dark: #4f46e5;
  --bg: #0f172a;
  --text: #e2e8f0;
  --text-muted: #94a3b8;
  --border: #334155;
}
body {
  background: var(--bg);
  color: var(--text);
  font-family: system-ui, sans-serif;
}`
],
c: [
`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node* next;
} Node;

void push(Node** head, int data) {
    Node* n = (Node*)malloc(sizeof(Node));
    n->data = data;
    n->next = *head;
    *head = n;
}

void printList(Node* head) {
    while (head) {
        printf("%d -> ", head->data);
        head = head->next;
    }
    printf("NULL\\n");
}`,
`void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}`,
`#include <stdio.h>

int fibonacci(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1, temp;
    for (int i = 2; i <= n; i++) {
        temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

int main() {
    for (int i = 0; i < 10; i++)
        printf("%d ", fibonacci(i));
    return 0;
}`,
`#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int* data;
    int size;
    int capacity;
} DynamicArray;

void da_init(DynamicArray* a, int cap) {
    a->data = malloc(cap * sizeof(int));
    a->size = 0;
    a->capacity = cap;
}
void da_push(DynamicArray* a, int val) {
    if (a->size == a->capacity) {
        a->capacity *= 2;
        a->data = realloc(a->data,
            a->capacity * sizeof(int));
    }
    a->data[a->size++] = val;
}`,
`#include <string.h>

void reverseString(char* str) {
    int len = strlen(str);
    for (int i = 0; i < len / 2; i++) {
        char temp = str[i];
        str[i] = str[len - 1 - i];
        str[len - 1 - i] = temp;
    }
}

int isPalindrome(const char* str) {
    int len = strlen(str);
    for (int i = 0; i < len / 2; i++) {
        if (str[i] != str[len - 1 - i])
            return 0;
    }
    return 1;
}`,
`#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int* data;
    int top;
    int capacity;
} Stack;

void stackInit(Stack* s, int cap) {
    s->data = malloc(cap * sizeof(int));
    s->top = -1;
    s->capacity = cap;
}
void stackPush(Stack* s, int val) {
    s->data[++s->top] = val;
}
int stackPop(Stack* s) {
    return s->data[s->top--];
}
int stackIsEmpty(Stack* s) {
    return s->top == -1;
}`,
`#include <stdio.h>

int binarySearch(int arr[], int size, int target) {
    int left = 0, right = size - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
`#include <stdio.h>
#include <stdlib.h>

int compare(const void* a, const void* b) {
    return (*(int*)a - *(int*)b);
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(arr) / sizeof(arr[0]);
    qsort(arr, n, sizeof(int), compare);
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    return 0;
}`,
`#include <string.h>

typedef struct {
    char key[50];
    char value[100];
} KeyValuePair;

typedef struct {
    KeyValuePair pairs[100];
    int count;
} Dictionary;

void dictSet(Dictionary* d,
    const char* key, const char* val) {
    for (int i = 0; i < d->count; i++) {
        if (strcmp(d->pairs[i].key, key) == 0) {
            strcpy(d->pairs[i].value, val);
            return;
        }
    }
    strcpy(d->pairs[d->count].key, key);
    strcpy(d->pairs[d->count].value, val);
    d->count++;
}`,
`void matrixMultiply(
    int A[][3], int B[][3],
    int C[][3], int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            C[i][j] = 0;
            for (int k = 0; k < n; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }
}`
],
pascal: [
`program HelloWorld;
begin
  WriteLn('Hello, World!');
  WriteLn('Welcome to Pascal');
end.`,
`function Fibonacci(n: Integer): Integer;
begin
  if n <= 1 then
    Fibonacci := n
  else
    Fibonacci := Fibonacci(n - 1) +
                 Fibonacci(n - 2);
end;

var
  i: Integer;
begin
  for i := 0 to 10 do
    WriteLn('Fib(', i, ') = ',
            Fibonacci(i));
end.`,
`procedure BubbleSort(
    var arr: array of Integer; n: Integer);
var
  i, j, temp: Integer;
begin
  for i := 0 to n - 2 do
    for j := 0 to n - i - 2 do
      if arr[j] > arr[j + 1] then
      begin
        temp := arr[j];
        arr[j] := arr[j + 1];
        arr[j + 1] := temp;
      end;
end;`,
`type
  TStack = class
  private
    FItems: array of Integer;
    FTop: Integer;
  public
    constructor Create(cap: Integer);
    procedure Push(value: Integer);
    function Pop: Integer;
    function IsEmpty: Boolean;
  end;

constructor TStack.Create(cap: Integer);
begin
  SetLength(FItems, cap);
  FTop := -1;
end;`,
`function BinarySearch(
    arr: array of Integer;
    target: Integer): Integer;
var
  left, right, mid: Integer;
begin
  left := 0;
  right := Length(arr) - 1;
  while left <= right do
  begin
    mid := left + (right - left) div 2;
    if arr[mid] = target then Exit(mid)
    else if arr[mid] < target then
      left := mid + 1
    else
      right := mid - 1;
  end;
  Result := -1;
end;`,
`program FileOps;
var
  f: TextFile;
  line: string;
begin
  AssignFile(f, 'data.txt');
  Rewrite(f);
  WriteLn(f, 'Line 1');
  WriteLn(f, 'Line 2');
  CloseFile(f);
  Reset(f);
  while not Eof(f) do
  begin
    ReadLn(f, line);
    WriteLn(line);
  end;
  CloseFile(f);
end.`,
`type
  TLinkedList = class
  private
    FValue: Integer;
    FNext: TLinkedList;
  public
    constructor Create(value: Integer);
    procedure Append(value: Integer);
    function Count: Integer;
  end;

constructor TLinkedList.Create(v: Integer);
begin
  FValue := v;
  FNext := nil;
end;`,
`program MatrixOps;
type
  TMatrix = array[1..10, 1..10] of Integer;

procedure Multiply(A, B: TMatrix;
    var C: TMatrix; n: Integer);
var
  i, j, k: Integer;
begin
  for i := 1 to n do
    for j := 1 to n do
    begin
      C[i, j] := 0;
      for k := 1 to n do
        C[i, j] := C[i, j] +
                   A[i, k] * B[k, j];
    end;
end;`,
`procedure QuickSort(
    var arr: array of Integer;
    low, high: Integer);
var
  pivot, i, j, temp: Integer;
begin
  if low < high then
  begin
    pivot := arr[high];
    i := low - 1;
    for j := low to high - 1 do
      if arr[j] < pivot then
      begin
        Inc(i);
        temp := arr[i];
        arr[i] := arr[j];
        arr[j] := temp;
      end;
    temp := arr[i + 1];
    arr[i + 1] := arr[high];
    arr[high] := temp;
    QuickSort(arr, low, i);
    QuickSort(arr, i + 2, high);
  end;
end;`,
`type
  TPerson = record
    Name: string;
    Age: Integer;
    Email: string;
  end;

procedure PrintPerson(p: TPerson);
begin
  WriteLn('Name: ', p.Name);
  WriteLn('Age: ', p.Age);
  WriteLn('Email: ', p.Email);
end;`
],
kotlin: [
`data class User(
    val id: Int,
    val name: String,
    val email: String,
    val role: Role = Role.USER
) {
    enum class Role {
        ADMIN, MODERATOR, USER
    }
    fun isAdmin(): Boolean =
        role == Role.ADMIN
}
val users = listOf(
    User(1, "Alice", "a@mail.com"),
    User(2, "Bob", "b@mail.com"))
val admins = users.filter { it.isAdmin() }`,
`suspend fun fetchUser(id: Int): Result<User> =
    withContext(Dispatchers.IO) {
    try {
        val resp = client.get(
            "/api/users/$id")
        Result.success(resp.body())
    } catch (e: Exception) {
        Result.failure(e)
    }
}
lifecycleScope.launch {
    val result = fetchUser(42)
    result.onSuccess { println(it.name) }
        .onFailure { println(it.message) }
}`,
`sealed class Result<out T> {
    data class Success<T>(val data: T)
        : Result<T>()
    data class Error(
        val exception: Throwable)
        : Result<Nothing>()
}
inline fun <T> Result<T>.onSuccess(
    action: (T) -> Unit): Result<T> {
    if (this is Result.Success)
        action(data)
    return this
}
inline fun <T> Result<T>.onFailure(
    action: (Throwable) -> Unit): Result<T> {
    if (this is Result.Error)
        action(exception)
    return this
}`,
`class MutableLiveData<T>(init: T) {
    private var _value: T = init
    private val observers =
        mutableListOf<(T) -> Unit>()
    var value: T
        get() = _value
        set(v) { _value = v; notify() }
    fun observe(obs: (T) -> Unit) {
        observers.add(obs)
        obs(_value)
    }
    private fun notify() =
        observers.forEach { it(_value) }
}`,
`inline fun <T> withRetry(
    maxRetries: Int = 3,
    block: () -> T): T {
    var lastError: Exception? = null
    repeat(maxRetries) { attempt ->
        try { return block() }
        catch (e: Exception) {
            lastError = e
            delay(100L * (attempt + 1))
        }
    }
    throw lastError!!
}`,
`class Stack<T> {
    private val items = mutableListOf<T>()
    val size: Int get() = items.size
    fun push(item: T) = items.add(item)
    fun pop(): T? = if (items.isEmpty()) null
        else items.removeAt(items.size - 1)
    fun peek(): T? = items.lastOrNull()
    fun isEmpty(): Boolean = items.isEmpty()
    override fun toString() =
        items.joinToString(", ", "[", "]")
}`,
`inline fun <T : Comparable<T>>
    Iterable<T>.quickSort(): List<T> {
    val list = toList()
    if (list.size <= 1) return list
    val pivot = list[list.size / 2]
    val less = list.filter { it < pivot }
    val equal = list.filter { it == pivot }
    val greater = list.filter { it > pivot }
    return less.quickSort() + equal +
           greater.quickSort()
}`,
`class Debounce(
    private val delay: Long,
    private val scope: CoroutineScope
) {
    private var job: Job? = null
    operator fun invoke(
        block: suspend () -> Unit) {
        job?.cancel()
        job = scope.launch {
            delay(delay)
            block()
        }
    }
}`,
`interface Repository<T> {
    suspend fun findById(id: Int): T?
    suspend fun findAll(): List<T>
    suspend fun save(entity: T): T
    suspend fun delete(id: Int): Boolean
}
class InMemoryRepo<T : Any> : Repository<T> {
    private val items =
        mutableMapOf<Int, T>()
    private var nextId = 1
    override suspend fun findById(id: Int) =
        items[id]
    override suspend fun findAll() =
        items.values.toList()
    override suspend fun save(e: T): T {
        items[nextId] = e; return e
    }
    override suspend fun delete(id: Int) =
        items.remove(id) != null
}`,
`object EventBus {
    private val subs = mutableMapOf<
        KClass<*>, MutableList<(Any) -> Unit>>()
    fun <T : Any> subscribe(
        type: KClass<T>,
        handler: (T) -> Unit) {
        subs.getOrPut(type) { mutableListOf() }
            .add(handler as (Any) -> Unit)
    }
    fun <T : Any> publish(event: T) {
        subs[event::class]?.forEach { it(event) }
    }
}`
],
ruby: [
`class Stack
  def initialize
    @items = []
  end
  def push(item)
    @items << item
  end
  def pop
    @items.pop
  end
  def peek
    @items.last
  end
  def empty?
    @items.empty?
  end
  def size
    @items.size
  end
end`,
`def fibonacci(n)
  return n if n <= 1
  a, b = 0, 1
  (2..n).each { a, b = b, a + b }
  b
end
puts (0..10).map { |i|
  fibonacci(i) }.join(', ')`,
`class LinkedList
  Node = Struct.new(:value, :next)
  attr_reader :head
  def initialize
    @head = nil
  end
  def append(value)
    new_node = Node.new(value, nil)
    return @head = new_node if @head.nil?
    current = @head
    current = current.next until
      current.next.nil?
    current.next = new_node
  end
  def to_a
    result = []
    current = @head
    while current
      result << current.value
      current = current.next
    end
    result
  end
end`,
`module Sortable
  def self.bubble_sort(arr)
    n = arr.length
    (0...n).each do |i|
      (0...n - i - 1).each do |j|
        if arr[j] > arr[j + 1]
          arr[j], arr[j + 1] =
            arr[j + 1], arr[j]
        end
      end
    end
    arr
  end
  def self.quick_sort(arr)
    return arr if arr.length <= 1
    pivot = arr[arr.length / 2]
    left = arr.select { |x| x < pivot }
    middle = arr.select { |x| x == pivot }
    right = arr.select { |x| x > pivot }
    quick_sort(left) + middle +
      quick_sort(right)
  end
end`,
`class EventEmitter
  def initialize
    @handlers = Hash.new { |h, k| h[k] = [] }
  end
  def on(event, &block)
    @handlers[event] << block
  end
  def emit(event, *args)
    @handlers[event].each { |h| h.call(*args) }
  end
  def off(event, &block)
    @handlers[event].delete(block)
  end
end`,
`class Cache
  def initialize(max_size = 100)
    @store = {}
    @max_size = max_size
    @order = []
  end
  def get(key)
    @store[key]
  end
  def set(key, value)
    @order.delete(key)
    @order << key
    if @store.size >= @max_size
      oldest = @order.shift
      @store.delete(oldest)
    end
    @store[key] = value
  end
end`,
`def debounce(delay = 1.0)
  timer = nil
  proc { |*args, &block|
    timer&.kill
    timer = Thread.new do
      sleep(delay)
      block.call(*args) if block
    end
  }
end
log = debounce(0.5) { puts "Logged!" }
3.times { log.call }`,
`class BinarySearchTree
  Node = Struct.new(:value, :left, :right)
  attr_reader :root
  def insert(value)
    @root = insert_node(@root, value)
  end
  def include?(value)
    search_node(@root, value)
  end
  private
  def insert_node(node, value)
    return Node.new(value) if node.nil?
    if value < node.value
      node.left = insert_node(
        node.left, value)
    else
      node.right = insert_node(
        node.right, value)
    end
    node
  end
  def search_node(node, value)
    return false if node.nil?
    return true if node.value == value
    value < node.value ?
      search_node(node.left, value) :
      search_node(node.right, value)
  end
end`,
`module Enumerable
  def group_by_custom
    result = {}
    each do |item|
      key = yield(item)
      result[key] ||= []
      result[key] << item
    end
    result
  end
end
words = %w[apple banana cherry]
puts words.group_by_custom { |w| w[0] }`,
`class Observer
  def initialize
    @observers = []
  end
  def subscribe(&block)
    @observers << block
  end
  def notify(data)
    @observers.each { |obs| obs.call(data) }
  end
end
observer = Observer.new
observer.subscribe { |data|
  puts "Received: #{data}" }
observer.notify("Hello")`
],
scala: [
`sealed trait Shape
case class Circle(r: Double) extends Shape
case class Rect(w: Double, h: Double)
  extends Shape
case class Triangle(b: Double, h: Double)
  extends Shape

def area(s: Shape): Double = s match {
  case Circle(r) => math.Pi * r * r
  case Rect(w, h) => w * h
  case Triangle(b, h) => 0.5 * b * h
}`,
`class Stack[T] {
  private var elements: List[T] = Nil
  def push(x: T): Unit =
    elements = x :: elements
  def pop(): Option[T] = elements match {
    case head :: tail =>
      elements = tail; Some(head)
    case Nil => None
  }
  def peek: Option[T] = elements.headOption
  def isEmpty: Boolean = elements.isEmpty
}`,
`object Monads {
  def unit[A](x: A): Option[A] = Some(x)
  def bind[A, B](opt: Option[A])(
    f: A => Option[B]): Option[B] =
    opt.flatMap(f)
  val result = for {
    a <- Some(10)
    b <- Some(20)
    c <- Some(a + b)
  } yield c * 2
}`,
`trait Repository[T] {
  def findById(id: Int): Option[T]
  def findAll: List[T]
  def save(entity: T): T
  def delete(id: Int): Boolean
}
class InMemoryRepo[T]
    extends Repository[T] {
  private var items = List.empty[T]
  def findById(id: Int) =
    items.find(_ => true)
  def findAll = items
  def save(entity: T): T = {
    items = items :+ entity; entity
  }
  def delete(id: Int): Boolean = {
    val s = items.size
    items = items.drop(1)
    s != items.size
  }
}`,
`object FutureExample {
  import scala.concurrent.Future
  import ExecutionContext.Implicits.global
  def fetchUser(id: Int): Future[String] =
    Future {
      Thread.sleep(1000)
      s"User $id"
    }
  val result = for {
    u1 <- fetchUser(1)
    u2 <- fetchUser(2)
  } yield s"$u1 and $u2"
}`,
`case class Config(
    db: String, host: String, port: Int)
object Config {
  def fromEnv: Config = Config(
    sys.env.getOrElse("DB", "default"),
    sys.env.getOrElse("HOST", "localhost"),
    sys.env.getOrElse("PORT", "5432").toInt)
}
case class App(env: String, config: Config) {
  def start(): Unit = println(
    s"Starting $env app with $config")
}`,
`class Observable[T] {
  private var subs: List[T => Unit] = Nil
  def subscribe(f: T => Unit): Unit =
    subs = f :: subs
  def notify(value: T): Unit =
    subs.foreach(_(value))
}
val obs = new Observable[Int]
obs.subscribe(x => println(s"Got: $x"))
obs.notify(42)`,
`def quickSort[T](list: List[T])(
    implicit ord: Ordering[T]): List[T] =
  list match {
    case Nil => Nil
    case pivot :: tail =>
      val (less, greater) =
        tail.partition(ord.lteq(_, pivot))
      quickSort(less) ::: List(pivot) :::
        quickSort(greater)
  }
println(quickSort(
  List(3, 1, 4, 1, 5, 9, 2, 6)))`,
`trait Functor[F[_]] {
  def map[A, B](fa: F[A])(f: A => B): F[B]
}
trait Monad[M[_]] extends Functor[M] {
  def pure[A](a: A): M[A]
  def flatMap[A, B](ma: M[A])(
    f: A => M[B]): M[B]
  override def map[A, B](ma: M[A])(
    f: A => B): M[B] =
    flatMap(ma)(a => pure(f(a)))
}`,
`object Memoization {
  def memoize[A, B](f: A => B): A => B = {
    val cache = scala.collection.mutable
      .Map.empty[A, B]
    (a: A) =>
      cache.getOrElseUpdate(a, f(a))
  }
  lazy val fib: Int => BigInt = memoize {
    case 0 => 0
    case 1 => 1
    case n => fib(n - 1) + fib(n - 2)
  }
}`
],
dart: [
`class Repository<T> {
  final Map<int, T> _items = {};
  int _nextId = 1;
  Future<T> create(T item) async {
    _items[_nextId] = item;
    return item;
  }
  Future<T?> findById(int id) async =>
      _items[id];
  Future<List<T>> findAll() async =>
      _items.values.toList();
  Future<bool> delete(int id) async =>
      _items.remove(id) != null;
}`,
`Stream<int> fibonacci() async* {
  int a = 0, b = 1;
  while (true) {
    yield a;
    int temp = a + b;
    a = b;
    b = temp;
  }
}
void main() async {
  await for (final n in
      fibonacci().take(10)) {
    print(n);
  }
}`,
`class Debouncer {
  Timer? _timer;
  final Duration delay;
  Debouncer(this.delay);
  void run(VoidCallback action) {
    _timer?.cancel();
    _timer = Timer(delay, action);
  }
  void dispose() => _timer?.cancel();
}`,
`abstract class NetworkService {
  Future<Response> get(String url);
  Future<Response> post(String url,
      {Map<String, dynamic>? body});
}
class HttpService implements NetworkService {
  final http.Client _client = http.Client();
  @override
  Future<Response> get(String url) async {
    final resp = await _client.get(
        Uri.parse(url));
    return Response.fromJson(resp.body);
  }
  @override
  Future<Response> post(String url,
      {Map<String, dynamic>? body}) async {
    final resp = await _client.post(
        Uri.parse(url), body: body);
    return Response.fromJson(resp.body);
  }
}`,
`extension ListExt<T> on List<T> {
  List<T> unique() => toSet().toList();
  T? firstWhereOrNull(
      bool Function(T) test) {
    for (var item in this) {
      if (test(item)) return item;
    }
    return null;
  }
  Map<K, List<T>> groupBy<K>(
      K Function(T) key) {
    final map = <K, List<T>>{};
    for (var item in this) {
      map.putIfAbsent(
          key(item), () => []).add(item);
    }
    return map;
  }
}`,
`class EventBus {
  final Map<Type, List<Function>>
      _listeners = {};
  void subscribe<T>(
      void Function(T) listener) {
    _listeners.putIfAbsent(
        T, () => []).add(listener);
  }
  void publish<T>(T event) {
    _listeners[T]?.forEach(
        (listener) => listener(event));
  }
}
final bus = EventBus();
bus.subscribe<String>(
    (msg) => print('Received: $msg'));
bus.publish('Hello');`,
`Future<T> retry<T>(
    Future<T> Function() operation,
    {int maxAttempts = 3}) async {
  for (int i = 0; i < maxAttempts; i++) {
    try { return await operation(); }
    catch (e) {
      if (i == maxAttempts - 1) rethrow;
      await Future.delayed(
          Duration(milliseconds: 100 * (i + 1)));
    }
  }
  throw Exception('Failed');
}`,
`mixin LoggerMixin {
  void log(String message) {
    print('[\${DateTime.now()
        .toIso8601String()}] $message');
  }
}
class Service with LoggerMixin {
  void doWork() {
    log('Starting work');
    log('Work completed');
  }
}`,
`class LinkedList<T> {
  Node<T>? head;
  void add(T value) {
    final newNode = Node(value);
    if (head == null) {
      head = newNode; return;
    }
    var current = head;
    while (current!.next != null)
      current = current.next;
    current.next = newNode;
  }
  List<T> toList() {
    final result = <T>[];
    var current = head;
    while (current != null) {
      result.add(current.value);
      current = current.next;
    }
    return result;
  }
}
class Node<T> {
  T value; Node<T>? next;
  Node(this.value);
}`,
`class Signal<T> {
  T _value;
  final List<void Function(T)>
      _listeners = [];
  Signal(this._value);
  T get value => _value;
  set value(T newValue) {
    _value = newValue;
    _listeners.forEach(
        (fn) => fn(newValue));
  }
  void listen(void Function(T) fn) =>
      _listeners.add(fn);
}`
]
};
// ========== TEXT TEMPLATES ===========
const textTemplates = [
  "The quick brown fox jumps over the lazy dog near the riverbank while the sun sets behind the mountains.",
  "Programming is the art of telling another human what one wants the computer to do. It is both science and creativity.",
  "In the middle of difficulty lies opportunity. Every great developer was once a beginner who never gave up on learning.",
  "Success is not final, failure is not fatal. It is the courage to continue that counts in the end.",
  "The only way to do great work is to love what you do. If you haven't found it yet, keep looking and never settle.",
  "Technology is best when it brings people together. We must use it wisely and with responsibility to society.",
  "Code is like humor. When you have to explain it, it is bad. Write clean code that speaks for itself.",
  "The best error message is the one that never shows up. Prevent errors before they happen with good design.",
  "Knowledge is power. Information is liberating. Education is the premise of progress in every society.",
  "Simplicity is the ultimate sophistication. The most elegant solution is often the simplest one you can find.",
  "Life is what happens when you are busy making other plans. Stay focused on what truly matters to you.",
  "The future belongs to those who believe in the beauty of their dreams. Keep pushing forward every single day.",
  "Innovation distinguishes between a leader and a follower. Think differently and challenge the status quo.",
  "Quality is not an act, it is a habit. Practice makes perfect, and consistency builds expertise over time.",
  "The greatest glory in living lies not in never falling, but in rising every time we fall after failure."
];

// ===================== STATE =====================
let mode = 'text';
let lang = 'javascript';
let text = '';
let pos = 0;
let started = false;
let finished = false;
let startTime = 0;
let timer = null;
let errors = 0;
let totalTyped = 0;
let correctTyped = 0;
let charResults = [];
let history = loadHistory();
let codeHistory = loadCodeHistory();
let codeTypedChars = [];

const langNames = {
  javascript:'JavaScript', typescript:'TypeScript', python:'Python',
  cpp:'C++', java:'Java', php:'PHP', csharp:'C#', go:'Go',
  swift:'Swift', rust:'Rust', html:'HTML', css:'CSS',
  c:'C', pascal:'Pascal', kotlin:'Kotlin', ruby:'Ruby',
  scala:'Scala', dart:'Dart'
};
const langIcons = {
  javascript:'📜', typescript:'🔷', python:'🐍', cpp:'⚡',
  java:'☕', php:'🐘', csharp:'🟣', go:'🔵', swift:'🦅',
  rust:'🦀', html:'🌐', css:'🎨', c:'🔧', pascal:'📐',
  kotlin:'🟠', ruby:'💎', scala:'🔴', dart:'🎯'
};

function loadHistory() {
  try {
    const raw = localStorage.getItem('tmHistory');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadCodeHistory() {
  try {
    const raw = localStorage.getItem('tmCodeHistory');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// ===================== INIT =====================
window.addEventListener('DOMContentLoaded', () => {
  const hiddenInput = document.getElementById('hiddenInput');
  buildLangButtons();
  renderHistory();
  applyTheme();
  newExercise();
  // Focus handling
  document.addEventListener('keydown', (e) => {
    if (!finished) {
      // Only handle typing keys when the display area or input has focus
      const active = document.activeElement;
      const isFocusable = active === hiddenInput ||
                          active === document.getElementById('textDisplay') ||
                          active === document.body;
      if (isFocusable && !e.ctrlKey && !e.metaKey && !e.altKey) {
        handleKey(e);
      }
    }
  });
  document.getElementById('textDisplay').addEventListener('click', () => {
    hiddenInput.focus();
  });
  // Also focus on any key press in the document
  document.addEventListener('keypress', () => {
    if (!finished) {
      hiddenInput.focus();
    }
  });
  // Mobile and IME fallback: process typed text from input events.
  hiddenInput.addEventListener('beforeinput', (e) => {
    if (finished) return;
    const inputType = e.inputType || '';
    if (inputType === 'insertText' && typeof e.data === 'string') {
      e.preventDefault();
      for (const ch of e.data) {
        startIfNeeded();
        checkAndType(ch);
      }
      hiddenInput.value = '';
      return;
    }
    if (inputType === 'insertLineBreak') {
      e.preventDefault();
      startIfNeeded();
      checkAndType('\n');
      hiddenInput.value = '';
      return;
    }
    if (inputType === 'deleteContentBackward') {
      e.preventDefault();
      processBackspace();
      hiddenInput.value = '';
    }
  });
});

// ===================== THEME =====================
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('tmTheme', next);
  applyTheme();
}

function applyTheme() {
  const theme = localStorage.getItem('tmTheme') || 'dark';
  const root = document.documentElement;
  const body = document.body;
  root.setAttribute('data-theme', theme);
  root.classList.toggle('dark', theme === 'dark');
  if (body) body.setAttribute('data-theme', theme);
  document.getElementById('themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
}

// ===================== MODE & LANGUAGE =====================
function setMode(m) {
  mode = m;
  document.getElementById('langSelector').classList.toggle('hidden', m === 'text');
  updateTabs();
  newExercise();
}
function updateTabs() {
  const t1 = document.getElementById('tabText');
  const t2 = document.getElementById('tabCode');
  const activeCls = mode === 'text'
    ? 'bg-indigo-600 text-white'
    : 'dark:bg-slate-700 bg-slate-200 dark:text-slate-200 text-slate-700';
  const inactiveCls = mode === 'text'
    ? 'dark:bg-slate-700 bg-slate-200 dark:text-slate-300 text-slate-600'
    : 'bg-indigo-600 text-white';
  t1.className = `px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeCls}`;
  t2.className = `px-4 py-2 rounded-md text-sm font-medium transition-colors ${inactiveCls}`;
}
function selectLanguage(l) {
  lang = l;
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.className = `lang-btn px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
      b.dataset.lang === l
        ? 'bg-indigo-600 text-white'
        : 'dark:bg-slate-800 bg-slate-100 dark:text-slate-400 text-slate-500 hover:dark:bg-slate-700 hover:bg-slate-200'
    }`;
  });
  newExercise();
}

function buildLangButtons() {
  const c = document.getElementById('langButtons');
  c.innerHTML = Object.entries(langNames).map(([k, v]) =>
    `<button data-lang="${k}" onclick="selectLanguage('${k}')"
      class="lang-btn px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
        k === lang ? 'bg-indigo-600 text-white' : 'dark:bg-slate-800 bg-slate-100 dark:text-slate-400 text-slate-500 hover:dark:bg-slate-700 hover:bg-slate-200'
      }">${langIcons[k] || ''} ${v}</button>`
  ).join('');
}

// ===================== EXERCISE =====================
function getRandomText() {
  if (mode === 'text') {
    return textTemplates[Math.floor(Math.random() * textTemplates.length)];
  }
  
  const t = code[lang];
  return t[Math.floor(Math.random() * t.length)];
}

function newExercise() {
  text = getRandomText();
  pos = 0;
  started = false;
  finished = false;
  errors = 0;
  totalTyped = 0;
  correctTyped = 0;
  charResults = [];
  codeTypedChars = [];
  if (timer) clearInterval(timer);
  document.getElementById('statWpm').textContent = '0';
  document.getElementById('statAcc').textContent = '100%';
  document.getElementById('statTime').textContent = '0:00';
  document.getElementById('statErrors').textContent = '0';
  document.getElementById('progressBar').style.width = '0%';
  document.getElementById('results').classList.add('hidden');
  document.getElementById('hiddenInput').value = '';
  renderText();
  updateTabs();
  document.getElementById('hiddenInput').focus();
}

function restart() {
  document.getElementById('results').classList.add('hidden');
  newExercise();
}

// ===================== RENDER =====================
function renderText() {
  const el = document.getElementById('textDisplay');
  let html = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    
    const display = ch === ' ' ? '␣' : escapeHtml(ch);
    const displaySpace = ch === ' ' ? '&nbsp;' : display;

    if (i < pos) {
      // already typed — we track correctness in a separate array
      html += `<span class="${getCharClass(i)}">${displaySpace}</span>`;
    } else if (i === pos) {
      html += `<span class="char-current">${displaySpace}</span>`;
    } else {
      html += `<span class="char-waiting">${displaySpace}</span>`;
    }
  }
  el.innerHTML = html;
  // Auto-scroll to current position
  const currentSpan = el.querySelector('.char-current');
  if (currentSpan) {
    currentSpan.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
}

function getCharClass(i) {
  if (i >= charResults.length) return 'char-correct';
  return charResults[i] ? 'char-correct' : 'char-wrong';
}

function focusInput() {
  const input = document.getElementById('hiddenInput');
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
}

function escapeHtml(ch) {
  if (ch === '<') return '&lt;';
  if (ch === '>') return '&gt;';
  if (ch === '&') return '&amp;';
  if (ch === '"') return '&quot;';
  return ch;
}

// ===================== INPUT HANDLING =====================
function handleKey(e) {
  if (finished) return;
  // Ignore modifier keys, function keys, etc.
  if (e.key.length > 1 && e.key !== 'Backspace' && e.key !== 'Tab' && e.key !== 'Enter') return;

  e.preventDefault();
  startIfNeeded();

  if (e.key === 'Backspace') {
    processBackspace();
    return;
  }

  if (e.key === 'Tab') {
    if (mode === 'code') {
      handleCodeTab();
    }
    return;
  }

  if (e.key === 'Enter') {
    checkAndType('\n');
    return;
  }

  // Normal character
  if (e.key.length === 1) {
    checkAndType(e.key);
  }
}

function startIfNeeded() {
  if (!started) {
    started = true;
    startTime = Date.now();
    timer = setInterval(updateTimer, 200);
  }
}
// function for backspace
function processBackspace() {
  if (pos > 0) {
    pos--;
    const removed = charResults.pop();
    if (removed === true) {
      correctTyped = Math.max(0, correctTyped - 1);
    } else if (removed === false) {
      errors = Math.max(0, errors - 1);
    }
    totalTyped = Math.max(0, totalTyped - 1);
    if (mode === 'code' && codeTypedChars.length > 0) {
      codeTypedChars.pop();
    }
  }
  renderText();
  updateStats();
}
// function for TAB
function handleCodeTab() {
  const expected = text[pos];
  if (expected === '\t') {
    checkAndType('\t');
    return;
  }
  if (expected === ' ') {
    // Tab in code mode: quickly type indentation spaces when expected.
    let spaces = 0;
    while (spaces < 4 && text[pos + spaces] === ' ') {
      spaces++;
    }
    for (let i = 0; i < spaces; i++) {
      checkAndType(' ');
      if (finished) break;
    }
  }
}

function checkAndType(ch) {
  const currentPos = pos;
  const expected = text[pos];
  const isCorrect = ch === expected;

  if (isCorrect) {
    correctTyped++;
    charResults.push(true);
    pos++;
  } else {
    errors++;
    if (mode === 'code') {
      charResults.push(false);
      pos++;
    }
    if (mode === 'code' && pos > currentPos) {
      codeTypedChars.push(ch);
    }
    renderText();
    totalTyped++;
    updateStats();
    if (mode === 'code' && pos >= text.length) {
      finishExercise();
    }
    return;
  }

  if (mode === 'code') {
    codeTypedChars.push(ch);
  }

  totalTyped++;

  if (pos >= text.length) {
    finishExercise();
  } else {
    renderText();
    updateStats();
  }
}

// ===================== STATS =====================
function updateStats() {
  if (!started) return;
  const elapsed = (Date.now() - startTime) / 1000 / 60; // minutes
  const wpm = elapsed > 0 ? Math.round((correctTyped / 5) / elapsed) : 0;
  const acc = totalTyped > 0 ? Math.round((correctTyped / totalTyped) * 100) : 100;
  const progress = Math.round((pos / text.length) * 100);

  document.getElementById('statWpm').textContent = wpm;
  document.getElementById('statAcc').textContent = acc + '%';
  document.getElementById('statErrors').textContent = errors;
  document.getElementById('progressBar').style.width = progress + '%';
}

function updateTimer() {
  if (!started || finished) return;
  const elapsed = Math.floor((Date.now() - startTime) / 1000);
  const m = Math.floor(elapsed / 60);
  const s = elapsed % 60;
  document.getElementById('statTime').textContent = `${m}:${s.toString().padStart(2, '0')}`;
}

// ===================== FINISH =====================
function finishExercise() {
  finished = true;
  if (timer) clearInterval(timer);

  const elapsed = (Date.now() - startTime) / 1000;
  const minutes = elapsed / 60;
  const wpm = minutes > 0 ? Math.round((correctTyped / 5) / minutes) : 0;
  const acc = totalTyped > 0 ? Math.round((correctTyped / totalTyped) * 100) : 100;
  const m = Math.floor(elapsed / 60);
  const s = Math.floor(elapsed % 60);

  document.getElementById('resWpm').textContent = wpm;
  document.getElementById('resAcc').textContent = acc + '%';
  document.getElementById('resTime').textContent = `${m}:${s.toString().padStart(2, '0')}`;
  document.getElementById('resErr').textContent = errors;
  // Rating 
  let rating, ratingText;
  if (wpm >= 100) { rating = 'S+'; ratingText = 'Невероятно! Вы мастер печати!'; }
  else if (wpm >= 80) { rating = 'S'; ratingText = 'Превосходная скорость!'; }
  else if (wpm >= 60) { rating = 'A'; ratingText = 'Отличная скорость!'; }
  else if (wpm >= 40) { rating = 'B'; ratingText = 'Хороший результат!'; }
  else if (wpm >= 25) { rating = 'C'; ratingText = 'Средний результат'; }
  else { rating = 'D'; ratingText = 'Нужно больше практики'; }
  // Update rating
  document.getElementById('resRating').textContent = rating;
  document.getElementById('resRatingText').textContent = ratingText;

  document.getElementById('results').classList.remove('hidden');

  // Save history
  const record = {
    date: new Date().toISOString(),
    mode,
    language: mode === 'code' ? lang : 'text',
    wpm, acc, errors,
    time: elapsed,
    chars: text.length
  };
  history.unshift(record);
  if (history.length > 50) history.pop();
  localStorage.setItem('tmHistory', JSON.stringify(history));
  if (mode === 'code') {
    const codeRecord = {
      ...record,
      typedCode: codeTypedChars.join(''),
      sourceCode: text
    };
    codeHistory.unshift(codeRecord);
    if (codeHistory.length > 50) codeHistory.pop();
    localStorage.setItem('tmCodeHistory', JSON.stringify(codeHistory));
  }
  renderHistory();

  if (wpm >= 40) spawnConfetti();
}

// ===================== HISTORY =====================
function renderHistory() {
  const el = document.getElementById('historyList');
  if (history.length === 0) {
    el.innerHTML = '<p class="dark:text-slate-500 text-slate-400 text-center py-4 text-xs">Пока нет результатов</p>';
    return;
  }
  el.innerHTML = history.slice(0, 20).map((h, i) => {
    const d = new Date(h.date);
    const ts = d.toLocaleDateString('ru-RU') + ' ' +
      d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const label = h.mode === 'code' ? `Код: ${langNames[h.language] || h.language}` : 'Текст';
    return `<div class="flex items-center justify-between py-2 border-b dark:border-slate-800 border-slate-100 last:border-0">
      <div>
        <div class="dark:text-slate-300 text-slate-600 text-xs">${label}</div>
        <div class="dark:text-slate-500 text-slate-400 text-xs">${ts}</div>
      </div>
      <div class="flex gap-3 text-xs">
        <span class="dark:text-indigo-400 text-indigo-600 font-mono font-bold">${h.wpm} WPM</span>
        <span class="dark:text-emerald-400 text-emerald-600 font-mono">${h.acc}%</span>
        <span class="dark:text-slate-500 text-slate-400 font-mono">${Math.round(h.time)}s</span>
      </div>
    </div>`;
  }).join('');
}


// ===================== CONFETTI =====================
function spawnConfetti() {
  const colors = ['#6366f1','#8b5cf6','#22c55e','#f59e0b','#ef4444'];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.style.cssText = `position:fixed;width:6px;height:6px;border-radius:2px;
      background:${colors[i%colors.length]};
      left:${Math.random()*100}vw;top:${50+Math.random()*50}vh;
      animation:confettiFall ${1+Math.random()*2}s ease-out forwards;
      animation-delay:${Math.random()*0.5}s;pointer-events:none;z-index:9999;`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 3500);
  }
  // Add animation if not exists
  if (!document.getElementById('confettiStyle')) {
    const style = document.createElement('style');
    style.id = 'confettiStyle';
    style.textContent = `@keyframes confettiFall{
      0%{transform:translateY(0) rotate(0deg);opacity:1}
      100%{transform:translateY(-200px) rotate(720deg);opacity:0}
    }`;
    document.head.appendChild(style);
  }
}

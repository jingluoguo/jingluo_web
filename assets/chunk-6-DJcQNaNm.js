const n={120162587:`#### 文章目录

*       *           *   [1 let命令](https://blog.csdn.net/qq_38779672/article/details/120162587#1_let_1)
        *   [2 块级作用域](https://blog.csdn.net/qq_38779672/article/details/120162587#2__39)
        *               *   [2.1 为什么需要块级作用域](https://blog.csdn.net/qq_38779672/article/details/120162587#21__41)
            *   [2.2 ES6的块级作用域](https://blog.csdn.net/qq_38779672/article/details/120162587#22_ES6_46)
            *   [2.3 块级作用域与函数声明](https://blog.csdn.net/qq_38779672/article/details/120162587#23__52)
            *   [2.4 do表达式（目前为提案）](https://blog.csdn.net/qq_38779672/article/details/120162587#24_do_80)

        *   [3 const命令](https://blog.csdn.net/qq_38779672/article/details/120162587#3_const_91)
        *               *   [3.1 基本用法](https://blog.csdn.net/qq_38779672/article/details/120162587#31__93)
            *   [3.2 本质](https://blog.csdn.net/qq_38779672/article/details/120162587#32__101)
            *   [3.3 ES6声明变量的6种方式](https://blog.csdn.net/qq_38779672/article/details/120162587#33_ES66_127)

        *   [4 顶层对象的属性](https://blog.csdn.net/qq_38779672/article/details/120162587#4__136)
        *   [5 global对象](https://blog.csdn.net/qq_38779672/article/details/120162587#5_global_161)

    *   [](https://blog.csdn.net/qq_38779672/article/details/120162587#_217)

#### 1 let命令

1.   只在所在代码块内有效

2.   在for循环内更适合使用

3.   阻止变量提升（初始化参数后才可正常使用，否则抛出错误）

4.   暂时性死区（TDZ:当块级作用域内存在let，则其声明的变量就绑定在这个区域，不再受外部的影响）

\`\`\`
if(true){
  // TDZ开始
  tmp = 'abc'; // ReferenceError
  console.log(tmp); // ReferenceError
  
  let tmp; // TDZ结束
  console.log(tmp); // undefined
  
  tmp = 123;
  console.log(tmp); // 123
}
\`\`\`
js 

    *   1
    *   2
    *   3
    *   4
    *   5
    *   6
    *   7
    *   8
    *   9
    *   10
    *   11

5.   不允许在相同作用域内重复声明变量

\`\`\`
function func(arg){
  let arg; // 报错
}

function func(arg){
  {
    let arg; // 不报错
  }
}
\`\`\`
js 
    *   1
    *   2
    *   3
    *   4
    *   5
    *   6
    *   7
    *   8
    *   9

#### 2 块级作用域

##### 2.1 为什么需要块级作用域

1.   内层变量可能会覆盖外层变量
2.   用来计数的循环变量泄露为全局变量

##### 2.2 ES6的块级作用域

1.   外层代码块不受内层代码块的影响
2.   内层作用域可以定义外层作用域的同名变量
3.   可取代立即执行匿名函数（IIFE）

##### 2.3 块级作用域与函数声明

1.   允许在块级作用域内声明函数

2.   函数声明类似于var，即会提升到全局作用域或函数作用域的头部

3.   同时，函数声明还会提升到所在的块级作用域的头部

4.   尽可能避免在块级作用域内声明函数，如果需要则尽可能写成函数表达式

\`\`\`
// 函数声明语句
{
  let a = 'secret';
  function f() {
    return a;
  }
}

// 函数表达式
{
  let a = 'secret';
  let f = function () {
    return a;
  };
}
\`\`\`
js 

    *   1
    *   2
    *   3
    *   4
    *   5
    *   6
    *   7
    *   8
    *   9
    *   10
    *   11
    *   12
    *   13
    *   14
    *   15

##### 2.4 do表达式（目前为提案）

获取块级作用域最后一个语句的结果值。

\`\`\`
let x = do {
  let t = f();
  t*t = 1;
}
\`\`\`

js

*   1
*   2
*   3
*   4

#### 3 const命令

##### 3.1 基本用法

1.   声明只读常量
2.   声明后立即初始化，不可以后赋值
3.   类似于let命令，只在声明所在的块级作用域内有效
4.   变量不会提升，同样存在暂时性死区
5.   不可重复声明

##### 3.2 本质

并不是变量的值不得改动，而是变量指向的内存地址不得改动。

对于简单类型的数据（数值、字符串、布尔值）而言，值就保存在变量指向的内存地址中，因此等同于变量。

但是对于复合类型的数据（主要是对象和数组）而言，变量指向的内存地址保存的只是一个指针，const只能保证这个指针式固定的，至于它指向的数据结构是不是可变的，这完全不能控制。

\`\`\`
const foo = {};

foo.prop = 123; // 正确

foo = {}; // TypeError: "foo" is read-only
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

如果想把对象冻结，应该使用Object.freeze({})；

\`\`\`
const foo = Object.freeze({});

// 常规模式时，下面一行不起作用；
// 严格模式时，该行会报错
foo.prop = 123;
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

##### 3.3 ES6声明变量的6种方式

*   var
*   function
*   let
*   const
*   import
*   class

#### 4 顶层对象的属性

顶层对象在浏览器环境中指的是window对象，在Node环境中指的是global对象，在ES5中，顶层对象的属性与全局变量是等价的。

**顶层对象的属性与变量相关，被认为JavaScript语言中的最大的设计败笔之一**

*   无法在编译时就提示变量未声明的错误，只有运行是才知道
*   很容易不知不觉地创建全局变量
*   顶层对象的属性是到处都可以读写的，非常不利于模块化编程
*   window对象有实体含义，指的是浏览器的窗口对象

**解决方案**

ES6开始，全局变量逐步与顶层对象的属性隔离，var命令和function命令声明的全局变量依旧是顶层对象的属性；let命令、const命令、class命令声明的全局变量不属于顶层对象的属性。

\`\`\`
var a = 1;
// 如果在Node的REPL环境，可以写成global.a
// 或者采用通用方法，写成this.a
window.a // 1

let b = 1;
window.b // undefined
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

#### 5 global对象

ES5的顶层对象本身也是一个问题，因为它在各种实现中都是不统一的。

*   在浏览器中，顶层对象是window，但Node和Web Worker没有window
*   在浏览器和Web Worker中，self也指向顶层对象，但是Node没有self
*   在Node中，顶层对象是global，但其他环境都不支持

同一段代码为了能够在各种环境中都取到顶层对象，目前一般使用this变量，但是也有局限性。

*   在全局环境中，this会返回顶层对象。但是，在Node模块和ES6模块中，this返回的是当前模块。
*   对于函数中的this，如果函数不是作为对象的方法运行，而是单纯作为函数运行，this会指向顶层对象。但是，严格模式下，this会返回undefined
*   不管是严格模式，还是普通模式，\`new Function('return this')()\`总会返回全局对象。但是，严格模式下，如果浏览器用了CSP(Content Security Policy，内部安全政策)，那么eval、new Function这些方法都可能无法使用。

综上所述，很难找到一种方法可以在所有情况下都取到顶层对象。以下是两种勉强可以使用的方法

\`\`\`
// 方法一
(typeof window !== 'undefined'
	? window
 	: (typeof process === 'object' &&
    typeof require === 'function' &&
    typeof global === 'obejct')
 	? global
 	: this);

// 方法二
var getGlobal = function () {
  if (typeof self !== 'undefined') {return self; }
  if (typeof window !== 'undefined') {return window; }
  if (typeof global !== 'undefined') {return global; }
  throw new Error('unable to locate global object');
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16

**提案**

在语言标准的层面引入global作为顶层对象。也就是说，在所有环境下，global都是存在的，都可以拿到顶层对象。

\`\`\`
// 下面的代码可以保证，在各种环境中global对象都是存在的
// CommonJS的写法
require('system.global/shim')();

// ES6模块的写法
import shim from 'system.global/shim'; shim();

// 下面的代码将顶层对象放入变量global中
// CommonJS的写法
var global = require('system.global')();

// ES6模块的写法
import getGlobal from 'system.global';
const global = getGlobal();
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14

###`,120162640:`#### 文章目录

*       *           *   [1 数组的解构赋值（只要具备Iterator接口即可）](https://blog.csdn.net/qq_38779672/article/details/120162640#1_Iterator_3)
        *               *   [1.1 基本用法](https://blog.csdn.net/qq_38779672/article/details/120162640#11__7)
            *   [1.2 默认值](https://blog.csdn.net/qq_38779672/article/details/120162640#12__66)

        *   [2 对象的解构赋值](https://blog.csdn.net/qq_38779672/article/details/120162640#2__89)
        *   [3 字符串的解构赋值](https://blog.csdn.net/qq_38779672/article/details/120162640#3__146)
        *   [4 数值和布尔值的解构赋值](https://blog.csdn.net/qq_38779672/article/details/120162640#4__165)
        *   [5 函数参数的解构赋值](https://blog.csdn.net/qq_38779672/article/details/120162640#5__177)
        *   [6 圆括号问题](https://blog.csdn.net/qq_38779672/article/details/120162640#6__209)
        *               *   [6.1 不能使用圆括号的情况](https://blog.csdn.net/qq_38779672/article/details/120162640#61__213)
            *   [6.2 可以使用圆括号的情况](https://blog.csdn.net/qq_38779672/article/details/120162640#62__247)

        *   [7 用途](https://blog.csdn.net/qq_38779672/article/details/120162640#7__259)
        *               *   [7.1 交换变量的值](https://blog.csdn.net/qq_38779672/article/details/120162640#71__261)
            *   [7.2 从函数返回多个值](https://blog.csdn.net/qq_38779672/article/details/120162640#72__270)
            *   [7.3 函数参数的定义](https://blog.csdn.net/qq_38779672/article/details/120162640#73__289)
            *   [7.4 提取JSON数据](https://blog.csdn.net/qq_38779672/article/details/120162640#74_JSON_301)
            *   [7.5 函数参数的默认值](https://blog.csdn.net/qq_38779672/article/details/120162640#75__315)
            *   [7.6 遍历Map结构](https://blog.csdn.net/qq_38779672/article/details/120162640#76_Map_331)
            *   [7.8 输入模块的指定方法](https://blog.csdn.net/qq_38779672/article/details/120162640#78__347)

    *   [](https://blog.csdn.net/qq_38779672/article/details/120162640#_353)

> 规则：等号右边的值不是对象或数组，就先将其转为对象。由于underfined和null无法转为对象，所以对它们进行解构赋值时都会报错。

#### 1 数组的解构赋值（只要具备Iterator接口即可）

ES6允许按照一定模式从数组和对象中提取值，然后对变量进行赋值，这被称为解构(Destructuring)

##### 1.1 基本用法

之前，为变量赋值只能直接指定值

\`\`\`
let a = 1;
let b = 2;
let c = 3;
\`\`\`

js

*   1
*   2
*   3

ES6允许写成下面这样，即模式匹配

\`\`\`
// 完全解构
let [a, b, c] = [1, 2, 3];
let [foo, [[bar], baz]] = [1, [[2], 3]];
foo // 1
bar // 2
baz // 3

let [ , , third] = ['foo', 'bar', 'baz'];
third // baz

let [x, , y] = [1, 2, 3];
x // 1
y // 3

let [head, ...tail] = [1, 2, 3, 4];
head // 1
tail // [2, 3, 4]

let [x, y, ...z] = ['a'];
x // "a"
y // undefined
z // []

// 解构不成功，值为undefined

// 不完全解构
let [x, y] = [1, 2, 3];
x // 1
y // 2

let [a, [b], d] = [1, [2, 3], 4];
a // 1
b // 2
c // 4

// 等号右边不为数组则报错
// 等号右边的值不具备Iterator接口
let [foo] = 1;
let [foo] = false;
let [foo] = NaN;
let [foo] = undefined;
let [foo] = null;
// 等号右边的值本身不具备Iterator接口
let [foo] = {};
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17
*   18
*   19
*   20
*   21
*   22
*   23
*   24
*   25
*   26
*   27
*   28
*   29
*   30
*   31
*   32
*   33
*   34
*   35
*   36
*   37
*   38
*   39
*   40
*   41
*   42
*   43
*   44

##### 1.2 默认值

> ES6内部使用严格相等运算符(===)判断一个位置是否有值。所以，如果一个数组成员不严格等于undefined，默认值是不会生效的。

\`\`\`
let [foo = true] = [];
foo // true

let [x, y = 'b'] = ['a']; // x='a', y='b'
let [x, y = 'b'] = ['a', undefined]; // x='a', y='b'

let [x = 1] = [null]; // x='null'
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

默认值可以引用解构赋值的其他变量，但该变量必须已经声明。

\`\`\`
let [x = 1, y = x] = []; // x=1,y=1
let [x = 1, y = x] = [2]; // x=1,y=2
let [x = 1, y = x] = [1, 2]; // x=1,y=2
let [x = y, y = 1] = []; // ReferenceError
\`\`\`

js

*   1
*   2
*   3
*   4

#### 2 对象的解构赋值

同数组的解构赋值相似。数组的解构赋值是按照顺序，而对象的解构赋值则是根据属性同名才能取到正确的值。

\`\`\`
let {foo, bar} = {foo: "aaa", bar: "bbb"}; // foo="aaa",bar="bbb"

let {baz} = {foo: "aaa", bar: "bbb"}; // undefined
\`\`\`

js

*   1
*   2
*   3

如果变量名与属性名不一致，必须写成下面这样。**内部机制：**先找到同名属性，然后再赋值给对应的变量，真正被赋值的是后者，而非前者

\`\`\`
let {first: f, last: l} = {first: 'hello', last: 'world'}; // f='hello',l='world',first=undefined

let {p: [x, {y}]} = {
  p: [
    'hello',
    {y: 'world'}
  ]
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

对象的解构赋值也可以用默认值，判断标准和数组的解构赋值类似

\`\`\`
var {x = 3} = {}; // x=3

var {x, y = 5} = {x:1} // x=1,y=5

var {x : y = 3} = {}; // y=3

var {x : y = 3} = {x : 5}; // y=5

let {foo: {bar}} = {baz: 'baz'}; // 报错，因为foo为undefined，再取子属性会报错
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9

**避免将大括号写在行首，避免JavaScript将其解释为代码块**

\`\`\`
let x;
({x} = {x: 1});
\`\`\`

js

*   1
*   2

对象的解构赋值可以很方便的将现有对象的方法赋值到某个变量

\`\`\`
let {log, sin, cos} = Math;
\`\`\`

js

*   1

由于数组本质是特殊的对象，因此可以对数组进行对象属性的解构。

\`\`\`
let arr = [1, 2, 3];
let {0 : first, [arr.length - 1] : last} = arr; // first=1,last=3
\`\`\`

js

*   1
*   2

#### 3 字符串的解构赋值

类似于将字符串转换成一个类似于数组的对象。

\`\`\`
const [a, b, c, d, e] = 'hello';
// a='h'
// b='e'
// c='l'
// d='l'
// e='o'
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

类似数组的对象都有一个length属性，因此还可以对这个属性进行解构赋值。

\`\`\`
let {length : len} = 'hello'; // len=5
\`\`\`

js

*   1

#### 4 数值和布尔值的解构赋值

**本质：**解构赋值时，如果等号右边是数值和布尔值，则会先转为对象。

\`\`\`
let {toString: s} = 123;
s === Number.prototype.toString // true

let {toString: s} = true;
s === Boolean.prototype.toString // true
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

#### 5 函数参数的解构赋值

\`\`\`
function add([x, y]){
  return x + y;
}

add([1, 2]); // 3

[[1, 2], [3, 4]].map(([a, b]) => a + b);

// 为变量指定默认值
function move({x = 0, y = 0} = {}){
  return [x, y];
}

move({x: 3, y: 8}); // [3, 8]
move({x: 3}); // [3, 0]
move({}); // [0, 0]
move(); // [0, 0]

// 为参数指定默认值
function move({x, y} = {x: 0, y: 0}){
  return [x, y];
}

move({x: 3, y: 8}); // [3, 8]
move({x: 3}); // [3, undefined]
move({}); // [undefined, undefined]
move(); // [0, 0]
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17
*   18
*   19
*   20
*   21
*   22
*   23
*   24
*   25
*   26
*   27

#### 6 圆括号问题

只要又可能导致解构的歧义，就不得使用圆括号

##### 6.1 不能使用圆括号的情况

1.   变量声明语句

\`\`\`
// 以下都为错误
let [(a)] = [1];

let {x: (c)} = {};
let {(x: c)} = {};
let {(x): c} = {};
let ({x: c}) = {};
let {o: ({p: x})} = {o: {p: 2}};
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

1.   函数参数(也属于变量声明)

\`\`\`
// 以下都为错误
function f([(z)]) { return z;}
function f([z, (x)]) {return x;}
\`\`\`

js

*   1
*   2
*   3

1.   赋值语句的模式

\`\`\`
({p: a}) = {p: 42};
([a]) = [5];
// 上面的代码将整个模式放在圆括号中

[({p: a}), {x: c}] = [{}, {}]
// 上面的代码将一部分模式放在圆括号之中，导致报错
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

##### 6.2 可以使用圆括号的情况

> 赋值语句的非模式部分可以使用圆括号

\`\`\`
[(b)] = [3];

({p: (d)} = {});

[(parseInt.prop)] = [3];
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

#### 7 用途

##### 7.1 交换变量的值

\`\`\`
let x = 1;
let y = 2;

[x, y] = [y, x];
\`\`\`

js

*   1
*   2
*   3
*   4

##### 7.2 从函数返回多个值

\`\`\`
/// 返回一个数组
function example(){
  return [1, 2, 3];
}
let [a, b, c] = example();

// 返回一个对象
function example(){
  return {
    foo: 1,
    bar: 2
  };
}
let {foo, bar} = example();
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14

##### 7.3 函数参数的定义

\`\`\`
// 参数时一组有次序的值
function f([x, y, z]) {...}
f([1, 2, 3]);

// 参数时一组无次序的值
function f({x, y, z}) {...}
f({z: 3, y: 2, x: 1});
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

##### 7.4 提取JSON数据

\`\`\`
let jsonData = {
  id: 42,
  status: "OK",
  data: [867, 5309]
};

let {id, status, data: number} = jsonData;

console.log(id, status, number); // 42, "OK", [867, 5309]
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9

##### 7.5 函数参数的默认值

\`\`\`
jQuery.ajax = function (url, {
  async = true,
  beforeSend = function () {},
  cache = true,
  complete = function () {},
  crossDomain = false,
  global = true,
  // ... more config
}){
  // ... do stuff
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11

##### 7.6 遍历Map结构

任何部署了Iterator接口的对象都可以用for…of循环便利。Map结构原生支持Iterator接口，配合变量的解构赋值获取键名和键值更方便。

\`\`\`
var map = new Map();
map.set('first', 'hello');
map.set('second', 'world');

for (let [key, value] of map){
  console.log(key + " is " + value);
}
// first is hello
// second is world
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9

##### 7.8 输入模块的指定方法

\`\`\`
const {SOurceMapConsumper, SourceNode} = require("source-map");
\`\`\`

js

*   1

###`,120206308:`#### 文章目录

*       *           *   [1 字符的Unicode表示法](https://blog.csdn.net/qq_38779672/article/details/120206308#1_Unicode_3)
        *   [2 codePointAt()](https://blog.csdn.net/qq_38779672/article/details/120206308#2_codePointAt_44)
        *               *   [3 String.fromCodePoint()](https://blog.csdn.net/qq_38779672/article/details/120206308#3_StringfromCodePoint_85)
            *   [4 字符串的遍历器接口](https://blog.csdn.net/qq_38779672/article/details/120206308#4__104)
            *   [5 at()](https://blog.csdn.net/qq_38779672/article/details/120206308#5_at_134)
            *   [6 normalize()](https://blog.csdn.net/qq_38779672/article/details/120206308#6_normalize_154)
            *   [7 includes()、statsWith()、endsWith()](https://blog.csdn.net/qq_38779672/article/details/120206308#7_includesstatsWithendsWith_184)
            *   [8 repeat()](https://blog.csdn.net/qq_38779672/article/details/120206308#8_repeat_194)
            *   [9 padStart()、padEnd()](https://blog.csdn.net/qq_38779672/article/details/120206308#9_padStartpadEnd_208)
            *   [10 模板字符串](https://blog.csdn.net/qq_38779672/article/details/120206308#10__233)
            *   [11 String.raw()](https://blog.csdn.net/qq_38779672/article/details/120206308#11_Stringraw_284)

> ES6加强了对Unicode的支持，并且扩展了字符串对象。

#### 1 字符的Unicode表示法

JavaScript允许采用\\uxxxx形式表示一个字符，其中xxxx表示字符的Unicode码点。

\`\`\`
"\\u0061" // "a"
\`\`\`

js

*   1

当超过\`\\u0000~\\uFFFF\`之间的字符后，必须用2个双字节的形式表达

\`\`\`
"\\uD842\\uDFB7" //"吉"

"\\u20BB7" //  "7"
\`\`\`

js

*   1
*   2
*   3

上述代码第二个超过了区间，则会理解为\`\\u20BB+7\`。由于\`\\u20BB\`是一个不可打印字符，所以只会显示一个空格，后面跟一个7。

**ES6对这一点做出了改进，只要将码点放入大括号，就能正确解读该字符。**

\`\`\`
"\\u{20BB7}" // "吉"

"\\u{41}\\u{42}\\u{43}" // "ABC"

let hello = 123;
hell\\u{6f} // 123

'\\u{1F680}' === '\\uD83D\\uDE80'; // true
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

最后一个例子表明，大括号表示法与四字节的UTF-16编码是等价的。有了这种表示法之后，JavaScript共有6种方法可以表示一个字符。

\`\`\`
'\\z' === 'z';
'\\172' === 'z';
'\\x7A' === 'z';
'\\u007A' === 'z';
'\\u{7A}' === 'z';
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

#### 2 codePointAt()

> 测试一个字符是由2个字节还是4个字节组成的最简单的方法

JavaScript内部，字符以UTF-16的格式储存，每个字符固定为2个字节。对于那些需要4个字节储存的字符(Unicode码点大于0xFFFF的字符)，JavaScript会认为它们是2个字符。

\`\`\`
var s = "吉";

s.length // 2
s.charAt(0) // ''
s.charAt(1) // ''
s.charCodeAt(0) // 55362 0xD842
s.charCodeAt(1) // 57271 0xDFB7
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

这个字的码点为0x20BB7，UTF-16编码即上，需要4个字节储存。对于这种4个字节的字符，JavaScript不能正确处理，字符串长度会被误判为2，而且charAt方法无法读取整个字符，charCodeAt方法只能分别返回前2个字节和后2个字节的值。

ES6提供了codePointAt方法，能够正确处理4个字节储存的字符，返回一个字符的码点。

\`\`\`
var s = '吉a';

s.codePointAt(0) // 134071
s.codePointAt(1) // 57271 "吉"的后两个字节
s.codePointAt(2) // 97
s.codePointAt(0).toString(16) // "20bb7"
s.codePointAt(2).toString(16) // "61"
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

codePointAt方法会正确返回32位的UTF-16字符的码点，对于2个字节储存的常规字符，它的返回结果与charCodeAt方法相同。为了去掉"吉"与"a"之间的字符，可以使用\`for...of\`方式来循环，因为它会正确识别32位的UTF-16字符。

\`\`\`
var s = '吉a';
for (let ch of s){
  console.log(ch.codePointAt(0).toString(16));
}
// 20bb7
// 61
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

##### 3 String.fromCodePoint()

**ES5**提供了String.fromCharCode方法，用于从码点返回对应字符，但是这个方法不能识别32位的UTF-16字符（Unicode编号大于0xFFFF）。

\`\`\`
String.fromCharCode(0x20BB7) // ஷ
\`\`\`

js

*   1

由于\`String.fromCharCode\`不能识别大雨0xFFFF的码点，所以\`0x20BB7\`就发生了溢出，最高位\`2\`被舍弃，最后返回码点\`U+0BB7\`对应的字符。

**ES6**提供了\`String.fromCodePoint\`方法，可以识别大雨\`0xFFFF\`的字符，弥补了\`String.fromCharCode\`方法的不足。在作用熵，正好与\`codePointAt\`方法相反。

\`\`\`
String.fromCodePoint(0x20BB7) // "吉"
String.fromCodePoint(0x78, 0x1f680, 0x79) === 'x\\uD83D\\uDE80y' // true
\`\`\`

js

*   1
*   2

如果有多个参数，则它们会被合并成一个字符串返回

##### 4 字符串的遍历器接口

**ES6**为字符串添加了遍历器接口，使得字符串可以由for…of循环遍历。

\`\`\`
for(let codePoint of 'foo'){
  console.log(codePoint)
}
// "f"
// "o"
// "o"
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

同时，可以识别大于\`0xFFFF\`的码点。

\`\`\`
var text = String.fromCodePoint(0x20BB7);

for(let i = 0; i < text.length; i++){ // 会认为它包含2个字符
  console.log(text[i]);
}
// " "
// " "

for (let i of text){
  console.log(i);
}
// "吉"
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12

##### 5 at()

**ES5**对字符串对象提供了charAt方法，返回字符串给定位置的字符。该方法不能识别码点大于\`0xFFFF\`的字符。

\`\`\`
'abc'.charAt(0) // "a"
'吉'.charAt(0) // "\\uD842"
\`\`\`

js

*   1
*   2

**提案**

> 通过垫片库(github.com/es-shims/Strngprototype.at)

提出字符串实例的at方法，可以识别Unicode编号大于\`0xFFFF\`的字符，返回正确的字符。

\`\`\`
'abc'.at(0) // 'a'
'吉'.at(0) // "吉"
\`\`\`

js

*   1
*   2

##### 6 normalize()

> 目前不能识别3个及以上字符。

为了表示欧洲语言中的语调符号和重音符号，Unicode提供了两种方法，一种是直接提供带重音符号的字符，比如\`Ǒ(\\u01D1)\`。另一种是提供合成符号，即原字符与重音符号合成为一个字符，比如\`O(\\u004F)\`和\`̌(\\u030C)\`合成的字符。

这两者在视觉和语义上是等价的，但是JavaScript无法识别。

\`\`\`
'\\u01D1' === '\\u004F\\u020C' // false

'\\u01D1'.length // 1
'\\u004F\\u020C'.length // 2
\`\`\`

js

*   1
*   2
*   3
*   4

因为JavaScript将合成字符视为两个字符，导致两种表示方式不等价。

\`ES6\`为字符串实例提供了\`normalize\`方法，用来将字符的不同表示方法同一位同样的形式，称为\`Unicode\`正规化。

\`\`\`
'\\u01D1'.normalize() === '\\u004F\\u020C'.normalize() // true
\`\`\`

js

*   1

**参数可选值：**

*   NFC，默认参数，表示“标准等价合成”，返回多个简单字符的合成字符。即视觉和语义上的等价。
*   NFD，表示“标准等价分解”，即在标准等价的前提下，返回合成字符分解出的多个简单字符。
*   NFKC，表示“兼容等价合成”，返回合成字符。所谓“兼容等价”指的是语义上等价，但视觉上不等价，比如“囍”和“喜喜”。（normalize方法并不能识别中文）
*   NFKD，表示“兼容等价分解”，即在兼容等价的前提下，返回合成字符分解出的多个简单字符。

##### 7 includes()、statsWith()、endsWith()

传统上，\`JavaScript\`中只有\`indexOf\`方法可用来确定一个字符串是否包含另一个字符串中。\`ES6\`又提供了3种新方法。

*   includes()：返回布尔值，表示是否找到参数字符串。
*   startsWith()：返回布尔值，表示参数字符串是否在源字符串的头部。
*   endsWith()：返回布尔值，表示参数字符串是否在源字符串的尾部。

这三个方法都支持两个参数，表示开始搜索的位置。

##### 8 repeat()

> 返回一个新字符串，表示将原字符串重复n次

\`\`\`
repeat(arg)
\`\`\`

js

*   1

**参数：**

*   小数时取整
*   负数或\`Infinity\`会报错
*   字符串时，先转换成字符串再重复

##### 9 padStart()、padEnd()

> \`ES2017\`引入字符串补全长度的功能。如果某个字符串不够指定长度，会在头部或尾部补全。

\`\`\`
"x".padStart(5, "ab"); // 'ababx'

"x".padEnd(5, "ab"); // 'xabab'
\`\`\`

js

*   1
*   2
*   3

**参数：**

*   如果用来补全的字符串与原字符串的长度之和超过了指定的最小长度，则会截去超出位数的补全字符串。

\`\`\`
'abc'.padStart(10, '0123456789') // '0123456abc'
\`\`\`
js 
    *   1

*   省略第二个参数，则会用空格来补全。

**用途：**

*   补全定位数
*   提示字符串格式

##### 10 模板字符串

传统的\`JavaScript\`输出模板通常时这样写的。

\`\`\`
$('#result').append(
	'There are <b>' + basket.count + '</b>' + 
  'items in your basket, ' +
  '<em>' + basket.onSale +
  '</em> are on sale!'
);
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

**ES6**引入了模板字符串来简化模板

*   可放任意的\`JavaScript\`表达式
*   可运算
*   可引用对象属性
*   可调用函数
*   如果是对象，则默认调用\`toString()\`方法
*   可嵌套

\`\`\`
$('#result').append(\`
	There are <b>\${basket.count + 1}</b> items
	in your basket, <em>\${basket.onSale}</em>
	are on sale!
\`);
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

模板字符串是增强版的字符串，用反引号(\`)标识。它可以当做普通字符串使用，也可以用来定义多行字符串，或者字符串中嵌入变量。**如果表示多行字符串，所有的空格和锁紧都会被保留在输出中，可以用trim去掉。**

\`\`\`
// 普通字符串
\`In JavaScript '\\n' is a line-feed.\`

// 多行字符串
\`In JavaScript this is
not legal.\`
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

**如果在字符串中使用反引号，则在其前面使用反斜杠转义。**

如果引用模板字符串本身，可以这样写

\`\`\`
let str = 'return ' + '\`Hello \${name}!\`';
let func = new Function('name', str);
func('Jack') // "hello Jack!"
\`\`\`

js

*   1
*   2
*   3

##### 11 String.raw()

> 用来充当模板字符串的处理函数，返回一个反斜线都被转义的字符串，对应于替换变量后的模板字符串。如果已经转义，则不做任何处理。类似于python的字符串前缀r

\`\`\`
String.raw\`Hi\\u000A!\`; // 'Hi\\\\u000A!'

String.raw({raw: 'test'}, 0, 1, 2);

// 等同于
String.raw({raw: ['t', 'e', 's', 't']}, 0, 1, 2);
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6`,120238401:`#### 文章目录

*       *           *   [1 RegExp构造函数](https://blog.csdn.net/qq_38779672/article/details/120238401#1_RegExp_1)
        *               *   [2 字符串的正则方法](https://blog.csdn.net/qq_38779672/article/details/120238401#2__35)
            *   [3 u修饰符](https://blog.csdn.net/qq_38779672/article/details/120238401#3_u_42)
            *                   *   [3.1 点字符](https://blog.csdn.net/qq_38779672/article/details/120238401#31__53)
                *   [3.2 Unicode字符表示法](https://blog.csdn.net/qq_38779672/article/details/120238401#32_Unicode_64)
                *   [3.3 量词](https://blog.csdn.net/qq_38779672/article/details/120238401#33__74)
                *   [3.4 预定义模式](https://blog.csdn.net/qq_38779672/article/details/120238401#34__85)
                *   [3.5 修饰符](https://blog.csdn.net/qq_38779672/article/details/120238401#35__108)

            *   [4 y修饰符](https://blog.csdn.net/qq_38779672/article/details/120238401#4_y_112)
            *   [5 sticky属性](https://blog.csdn.net/qq_38779672/article/details/120238401#5_sticky_176)
            *   [6 flags属性](https://blog.csdn.net/qq_38779672/article/details/120238401#6_flags_180)
            *   [7 s修饰符：dotAll模式](https://blog.csdn.net/qq_38779672/article/details/120238401#7_sdotAll_196)
            *   [8 后行断言（提案）](https://blog.csdn.net/qq_38779672/article/details/120238401#8__239)
            *   [9 Unicode属性类（提案）](https://blog.csdn.net/qq_38779672/article/details/120238401#9_Unicode_256)
            *   [10 具名组匹配](https://blog.csdn.net/qq_38779672/article/details/120238401#10__276)
            *                   *   [10.1 简介](https://blog.csdn.net/qq_38779672/article/details/120238401#101__278)
                *   [10.2 解构赋值和替换](https://blog.csdn.net/qq_38779672/article/details/120238401#102__312)
                *   [10.3 引用](https://blog.csdn.net/qq_38779672/article/details/120238401#103__343)

#### 1 RegExp构造函数

**修饰符：**

*   i：ignore-不区分大小写
*   g：global-全局匹配
*   m：multi line-多行匹配
*   s：使特殊字符圆点\`.\`中包含换行符\`\\n\`

在**ES5**中，RegExp构造函数的参数有两种情况。

*   参数为字符串，第二个参数表示正则表达式的修饰符(flag)

\`\`\`
var regex = new RegExp('xyz', 'i')
// 等价于
var regex = /xyz/i;
\`\`\`
js 
    *   1
    *   2
    *   3

*   参数是一个正则表达式，这时会返回一个原有正则表达式的拷贝，**此时不允许有修饰符**

\`\`\`
var regex = new RegExp(/xyz/i);
// 等价于
var regex = /xyz/i;
\`\`\`
js 
    *   1
    *   2
    *   3

**ES6**则允许重新指定修饰符。\`flags\`为获取正则表达式的修饰符。

\`\`\`
new RegExp(/abc/ig, 'i').flags
// "i"
\`\`\`

js

*   1
*   2

##### 2 字符串的正则方法

*   match()：String.prototype.match 调用 RegExp.prototype[Symbol.match]
*   replace()：String.prototype.replace 调用 RegExp.prototype[Symbol.replace]
*   search()：String.prototype.search 调用 RegExp.prototype[Symbol.search]
*   split()：String.prototype.split 调用 RegExp.prototype[Symbol.split]

##### 3 u修饰符

> ES6对正则表达式添加了u修饰符，含义为“Unicode模式”，用来正确处理大于\`\\uFFFF\`的Unicode字符，也就是说，可以正确处理4个字节的UTF-16编码。

\`\`\`
/^\\uD83D/u.test('\\uD83D\\uDC2A'); // false
/^\\uD83D/.test('\\uD83D\\uDC2A'); // true
\`\`\`

js

*   1
*   2

**ES5**不支持4字节的UTF-16编码，会将其识别为2个字符，导致第二行代码结果为true。加了u修饰符以后，\`ES6\`就会识别为其为一个字符，所以第一行代码结果为false。

###### 3.1 点字符

> 点(.)字符在正则表达式中的含义是除换行符以外的任意单个字符。对于码点大于\`oxFFFF\`的\`Unicode\`字符，点字符不能识别，必须加上u修饰符。

\`\`\`
var s = "吉";

/^.$/.test(s); // false
/^.$/u.test(s); // true
\`\`\`

js

*   1
*   2
*   3
*   4

###### 3.2 Unicode字符表示法

\`ES6\`新增了使用大括号表示\`Unicode\`字符的表示法，这种表示法在正则表达式中必须加上u修饰符才能识别当中的大括号，否则会被解读为量词。

\`\`\`
/\\u{61}/.test('a'); // false 正则表达式会认为其匹配61个u
/\\u{61}/u.test('a'); // true
/\\u{20BB7}/u.test('吉'); // true
\`\`\`

js

*   1
*   2
*   3

###### 3.3 量词

使用u修饰符后，所有的量词都会正确识别码点大于\`0xFFFF\`的\`Unicode\`字符

\`\`\`
/a{2}/.test('aa'); // true
/a{2}/u.test('aa'); // true
/吉{2}/.test('吉吉'); // false
/吉{2}/u.test('吉吉'); // true
\`\`\`

js

*   1
*   2
*   3
*   4

###### 3.4 预定义模式

> \\S是预定义模式，匹配所有不是空格的字符。只有加上u修饰符，它才能正确匹配码点大于0xFFFF的Unicode字符。

\`\`\`
/^\\S$/.test('吉'); // false
/^\\S$/u.test('吉'); // true
\`\`\`

js

*   1
*   2

获取正常返回字符串长度的函数

\`\`\`
function codePointLength(text) {
  var result = text.match(/[\\s\\S]/gu);
  return result ? result.length : 0;
}

var s = "吉吉";

s.length // 4
codePointLength(s) // 2
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9

###### 3.5 修饰符

\`\\u004B\`与\`\\u212A\`都是大写的K，不加u修饰符则无法识别非规范的K字符

##### 4 y修饰符

> 粘连(sticky)修饰符，类似于g修饰符。**g修饰符只要在剩余的位置中存在匹配即可，而y修饰符必须保证匹配的是剩余的第一个位置开始。**实质上y修饰符类似于自带头部匹配标识符。

\`\`\`
var s = "aaa_aa_a";
var r1 = /a+/g;
var r2 = /a+/y;

r1.exec(s); // ["aaa"]
r2.exec(s); // ["aaa"]

r1.exec(s); // ['aa']
r2.exec(s); // null
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9

可以使用\`lastIndex\`属性来更好的说明y修饰符，该属性可以指定每次开始搜索的位置。同上操作，指定开始位置后，g只需要后面存在匹配即可；y必须在指定位置匹配。

在split方法中使用y修饰符，原字符串必须以分隔符开头。这也意味着，只要匹配成功，数组的第一个成员肯定是空字符串。

\`\`\`
// 没有找到匹配
'x##'.split(/#/y);
// ['x##']

// 找到两个匹配
'##x'.split(/#/y);
// ['', '', 'x']

'#x#'.split(/#/y);
// ['', 'x#']

'##'.split(/#/y);
// ['', '', '']
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13

单独一个y修饰符对match方法之返回第一个匹配，必须与g修饰符联用才能返回所有匹配

\`\`\`
const REGEX = /a/gy;
'aaxa'.replace(REGEX, "-"); // '--xa'
\`\`\`

js

*   1
*   2

y修饰符的一个应用是从字符串中提取token（词元），y修饰符确保了匹配之间不会有漏掉的字符。

\`\`\`
const TOKEN_Y = /\\s*(\\+ | [0-9]+)\\s*/y;
const TOKEN_G = /\\s*(\\+ | [0-9]+)\\s*/g;

tokenize(TOKEN_Y, '3 + 4'); // ['3', '+', '4']
tokenize(TOKEN_G, '3 + 4'); // ['3', '+', '4']

function tokenize(TOKEN_REGEX, str){
  let result = [];
  let match;
  while(match = TOKEN_REGEX.exec(str)){ // 一直匹配到最后的位置终止
    result.push(match[1]);
  }
  return result;
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14

但是一旦出现了非法字符，g修饰符会忽略非法字符，而y修饰符不会。

##### 5 sticky属性

与y修饰符相匹配，表示是否设置了y修饰符。

##### 6 flags属性

获取正则表达式的修饰符

\`\`\`
// ES5的source属性
// 返回正则表达式的正文
/abc/ig.source;
// "abc"

// ES6的flags属性
// 返回正则表达式的修饰符
/abc/ig.flags;
// 'gi'
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9

##### 7 s修饰符：dotAll模式

正则表达式中，点(.)是一个特殊字符，代表任意的单个字符，但是行终止符除外。

*   U+000A 换行符(\\n)
*   U+000A 回车符(\\r)
*   U+2028 行分隔符(line separator)
*   U+2029 段分隔符(paragraph separator)

\`\`\`
/foo.bar/.test('foo\\nbar'); // false
\`\`\`

js

*   1

上面的代码中，因为\`.\`不匹配\`\\n\`，所以正则表达式返回\`false\`；

但是，很多时候我们希望能匹配人意单个字符，这时有一种变通的写法。

\`\`\`
/foo[^]bar/.test('foo\\nbar'); // true
\`\`\`

js

*   1

**提案：dotAll模式**

引入s修饰符，使得\`.\`可以匹配任意单个字符。

\`\`\`
/foo.bar/s.test('foo\\nbar'); // true
\`\`\`

js

*   1

可以用\`dotAll\`获取是否处于该模式。

\`\`\`
const re = /foo.bar/s;
// 另一种写法
// const re = new RegExp("foo.bar", "s");

rs.test('foo\\nbar') // true
re.dotAll // true
re.flags // 's'
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

**/s修饰符和多行修饰符/m不冲突，一起使用时，"."匹配所有的字符，而\`^\`和\`$\`匹配每一行的行首和行尾。**

##### 8 后行断言（提案）

\`JavaScript\`语言的正则表达式只支持先行断言（lookahead）和先行否定断言（negativelookahead），不支持后行断言（lookbehind）和后行否定断言（negative lookbehind）。目前，有一个提案（https://github.com/goyakin/es-regexp-lookbehind）被提出。引入后行断言，其中V8引擎4.9版本已经支持。

先行断言：x只有在y前面才匹配，必须写成\`/x(?=y)/\`的形式。比如，只匹配百分号之前的数字，要写成\`/\\d+(?=%)\`。

先行否定断言：x只有不在y前面才匹配，必须写成\`/x(?!y)\`的形式。比如，只匹配不在百分号之前的数字，要写成\`/\\d+(?!%)\`.

\`\`\`
/\\d+(?=%)/.exec('100% of US presidents hava been male'); // ["100"]
/\\d+(?!%)/.exec('that‘s all 44 of them'); // ["44"]
\`\`\`

js

*   1
*   2

后行断言：同先行断言相反，形式为\`/(?<=y)x/\`。

后行否定断言：同先行否定断言相反，形式为\`/(?<!y)x/\`。

##### 9 Unicode属性类（提案）

目前有个提案（github.com/mathiasbynens/es-regexp-unicode-property-escapes）中引用一种新的类的写法：\`\\p{...}\`和\`\\P(...)\`，允许正则表达式匹配符合Unicode某种属性的所有字符。

> \`\\P\`是\`\\p\`的反向匹配，即匹配不满足条件的字符。**必须加u修饰符**

\`\`\`
const regexGreekSymbol = /\\p{Script=Greek}/u;
regexGreekSymbol.test('π'); // true
\`\`\`

js

*   1
*   2

Unicode属性类要指定属性名和属性值。\`\\p{UnicodePropertyName=UnicodePropertyValue}\`

对于某些属性，可以只写属性名。\`\\p{UnicodePropertyNmae}\`。

*   Decimal_Number：匹配所有十进制字符
*   Number：罗马数字
*   Block=Arrows：匹配所有箭头
*   。。。

##### 10 具名组匹配

###### 10.1 简介

正则表达式中使用圆括号进行组匹配

\`\`\`
const RE_DATE = /(\\d{4}) - (\\d{2}) - (\\d{2})/;
\`\`\`

js

*   1

上面的代码中，正则表达式中有3组圆括号。使用exec方法可以将这3组匹配结果提取出来。

\`\`\`
const matchObj = RE_DATE.exec('1999-12-31');
const year = matchObj[1]; // 1999
const year = matchObj[2]; // 12
const year = matchObj[3]; // 31
\`\`\`

js

*   1
*   2
*   3
*   4

组匹配的一个问题就是每一组的匹配含义不容易看出来，而且只能用数字序号饮用，要是组的顺序变了，引用的时候就必须修改序号。

**提案：**允许为每一个组匹配指定一个名字，即便于阅读代码，又便于引用。（github.com/tc39/proposal-regexp-named-groups）。

> 在模式头部添加“问号 + 尖括号 + 组名”。同时，数字序号（matchObj[1]）仍然有效

\`\`\`
const RE_DATE = /(?<year>\\d{4}) - (?<month>\\d{2}) - (?<day>\\d{2})/;

const matchObj = RE_DATE.exec('1999-12-31');
const year = matchObj.groups.year; // 1999
const year = matchObj.groups.month; // 12
const year = matchObj.groups.day; // 31
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

当具名组没有匹配，那么对应的groups对象属性会是undefined。

###### 10.2 解构赋值和替换

\`\`\`
let {groups:{one, two}} = /^(?<one>.*):(?<two>.*)$/u.exec('foo:bar');
one // foo
two // bar
\`\`\`

js

*   1
*   2
*   3

字符串替换时，使用\`$<组名>\`引用具名组。

\`\`\`
let re = /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/u;

'2015-01-02'.replace(re, '$<day>/$<month>/$<year>')
// 02/01/2015

// 同上
let result = '2015-01-02'.replace(re, (
	matched,  // 整个匹配结果2015-01-02
  capture1,  // 第一组匹配2015
  capture2,  // 第二组匹配01
  capture3,  // 第三组匹配02
  position,  // 匹配开始的位置0
  S, // 原字符串2015-01-05
  groups // 具名组构成的一个对象[year, month, day]
) => {
  let {day, month, year} = groups;
  return \`\${day}/\${month}/\${year}\`;
})
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17
*   18

###### 10.3 引用

如果在正则表达式内部引用某个“具名组匹配”，可以使用\`\\k<组名>\`的写法。

\`\`\`
const RE_TWICE = /^(?<word>[a-z]+)!\\k<word>$/;
RE_TWICE.test('abc!abc'); // true
RE_TWICE.test('abc!ab'); // false
\`\`\`

js

*   1
*   2
*   3

数字引用（\\1）依然有效。

\`\`\`
const RE_TWICE = /^(?<word>[a-z]+)!\\1$/;
RE_TWICE.test('abc!abc'); // true
RE_TWICE.test('abc!ab'); // false
\`\`\`

js

*   1
*   2
*   3

两种引用语法可以同时使用。

\`\`\`
const RE_TWICE = /^(?<word>[a-z]+)!\\k<word>!\\1$/;
RE_TWICE.test('abc!abc!abc'); // true
RE_TWICE.test('abc!abc!ab'); // false
\`\`\`

js

*   1
*   2
*   3`,120239334:`> 前言：想提出通用的ajax的请求，但是也需要拿到ajax回调。
> 
> 
> 默认情况下，Ajax请求是异步的，但是可以通过一些方式将ajax变成同步请求。

### 一、使用ES7的Async和Await

#### 1 通用Ajax POST框架

\`\`\`
async function commonAjaxPost(url, argument) {
  let datas = JSON.stringify(argument);
  const result = $.ajax({
    url: url,
    method: "post",
    data: datas,
    success: function(rs){
    	if(rs.code != 0){
    		alert(rs.msg);
    	}
    },
    error:function(d){
      console.log(d)
    }
  });
  return result;
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17

#### 2 调用

\`\`\`
async function init() {
  let result =  await commonAjaxPost("your api address", {});
  console.log(result);
  // do something with need result
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

### 二、XmlHttpRequest

#### 1 通用请求框架

\`\`\`
async function commonPostRequest(url, argument) {
  const xhr = new XMLHttpRequest();
  xhr.open('post', url, false); // 第三个参数为是否开启异步请求
  xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
  xhr.send(argument);
  const result = JSON.parse(xhr.responseText);
  return result;
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

#### 2 调用

\`\`\`
function init() {
  let result =  commonPostRequest("your api address", {});
  console.log(result);
  // do something with need result
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5`,120292751:`#### 文章目录

*       *           *   [1 二进制和八进制的表示法](https://blog.csdn.net/qq_38779672/article/details/120292751#1__1)
        *   [2 Number.isFinite()、Number.isNaN()](https://blog.csdn.net/qq_38779672/article/details/120292751#2_NumberisFiniteNumberisNaN_34)
        *               *   [2.1 Number.isFinite()](https://blog.csdn.net/qq_38779672/article/details/120292751#21_NumberisFinite_38)
            *   [2.2 Number.isNaN()](https://blog.csdn.net/qq_38779672/article/details/120292751#22_NumberisNaN_53)
            *   [2.3 与传统相比](https://blog.csdn.net/qq_38779672/article/details/120292751#23__67)

        *   [3 Number.parseInt()、Number.parseFloat()](https://blog.csdn.net/qq_38779672/article/details/120292751#3_NumberparseIntNumberparseFloat_84)
        *   [4 Number.isInteger()](https://blog.csdn.net/qq_38779672/article/details/120292751#4_NumberisInteger_103)
        *               *   [5 Number.EPSILON](https://blog.csdn.net/qq_38779672/article/details/120292751#5_NumberEPSILON_115)

        *   [6 安全整数和Number.isSafeInteger()](https://blog.csdn.net/qq_38779672/article/details/120292751#6_NumberisSafeInteger_136)
        *               *   [6.1 安全整数](https://blog.csdn.net/qq_38779672/article/details/120292751#61__138)
            *   [6.2 Number.isSafeInteger()](https://blog.csdn.net/qq_38779672/article/details/120292751#62_NumberisSafeInteger_161)

        *   [7 Math对象的扩展](https://blog.csdn.net/qq_38779672/article/details/120292751#7_Math_184)
        *               *   [7.1 Math.trunc()](https://blog.csdn.net/qq_38779672/article/details/120292751#71_Mathtrunc_188)
            *   [7.2 Math.sign()](https://blog.csdn.net/qq_38779672/article/details/120292751#72_Mathsign_200)
            *   [7.3 Match.cbrt()](https://blog.csdn.net/qq_38779672/article/details/120292751#73_Matchcbrt_212)
            *   [7.4 Match.clz32()](https://blog.csdn.net/qq_38779672/article/details/120292751#74_Matchclz32_216)
            *   [7.5 Math.imul()](https://blog.csdn.net/qq_38779672/article/details/120292751#75_Mathimul_246)
            *   [7.6 Math.fround()](https://blog.csdn.net/qq_38779672/article/details/120292751#76_Mathfround_263)
            *   [7.7 Math.hypot()](https://blog.csdn.net/qq_38779672/article/details/120292751#77_Mathhypot_275)
            *   [7.8 对数方法](https://blog.csdn.net/qq_38779672/article/details/120292751#78__279)
            *                   *   [7.8.1 Math.expm1()](https://blog.csdn.net/qq_38779672/article/details/120292751#781_Mathexpm1_283)
                *   [7.8.2 Math.log1p()](https://blog.csdn.net/qq_38779672/article/details/120292751#782_Mathlog1p_293)
                *   [7.8.3 Math.log10()](https://blog.csdn.net/qq_38779672/article/details/120292751#783_Mathlog10_304)
                *   [7.8.4 Math.log2()](https://blog.csdn.net/qq_38779672/article/details/120292751#784_Mathlog2_316)

            *   [7.9 双曲函数方法](https://blog.csdn.net/qq_38779672/article/details/120292751#79__329)

        *   [8 Math.signbit()](https://blog.csdn.net/qq_38779672/article/details/120292751#8_Mathsignbit_338)
        *   [9 指数运算符](https://blog.csdn.net/qq_38779672/article/details/120292751#9__362)
        *   [10 Integer数据类型](https://blog.csdn.net/qq_38779672/article/details/120292751#10_Integer_390)
        *               *   [10.1 简介](https://blog.csdn.net/qq_38779672/article/details/120292751#101__392)
            *   [10.2 运算](https://blog.csdn.net/qq_38779672/article/details/120292751#102__427)

#### 1 二进制和八进制的表示法

\`ES6\`提供了新的写法，分别是前缀0b（或0B）和0o（或0O）表示。

\`\`\`
0b11110111 === 503 // true
0o767 === 503 // true
\`\`\`

js

*   1
*   2

从\`ES5\`开始，在严格模式下，八进制数值就不再允许使用前缀0表示，\`ES6\`进一步明确，要是用\`0o\`来表示。

\`\`\`
// 非严格模式
(function(){
  console.log(0o11 === 011);
})() // true

// 严格模式
(function(){
  'use strict';
  console.log(0o11 === 011);
})()
// Uncaught SyntaxError
// Octal literals are not allowes in strict mode.
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12

如果要转换为十进制数值，要是用\`Number\`方法。

\`\`\`
Number('0b111'); // 7
Number('0o10'); // 8
\`\`\`

js

*   1
*   2

#### 2 Number.isFinite()、Number.isNaN()

**ES6**在\`Number\`对象上新提供的两个方法。

##### 2.1 Number.isFinite()

> 用来检查一个数值是否是有限的(finite)。

\`\`\`
Number.isFinite(15);  // true
Number.isFinite(0.8);  // true
Number.isFinite(NaN);  // false
Number.isFinite(Infinity);  // false
Number.isFinite(-Infinity);  // false
Number.isFinite('foo');  // false
Number.isFinite('15');  // false
Number.isFinite(true);  // false
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

##### 2.2 Number.isNaN()

> 检查一个值是否为NaN

\`\`\`
Number.isNaN(NaN);  // true
Number.isFinite(15);  // false
Number.isFinite("15");  // false
Number.isFinite(true);  // false
Number.isFinite(9/NaN);  // true
Number.isFinite('true'/0);  // true
Number.isFinite('true'/'true');  // true
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

##### 2.3 与传统相比

传统方法先调用Number()将非数值转为数值，再进行判断，而新方法只对数值有效，对非数值一律返回false。\`Number.isNaN()\`只有对NaN才返回true，非NaN一律返回false。

\`\`\`
isFinite(25); // true
isFinite("25"); // true
Number.isFinite(25); // true
Number.isFinite("25"); // false

isNaN(NaN); // true
isNaN("NaN"); // true
Number.isNaN(NaN); // true
Number.isNaN("NaN"); // false
Number.isNaN(1); // false
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10

#### 3 Number.parseInt()、Number.parseFloat()

完全将全局方法\`parseInt()\`和\`parseFloat()\`移植到\`Number()\`对象上面，行为完全保持不变。

\`\`\`
Number.parseInt === parseInt;
Number.parseFloat === parseFloat;
\`\`\`

js

*   1
*   2

\`\`\`
// ES5的写法
parseInt('12.34'); // 12
parseFloat('123.45#'); // 123.45

// ES6的写法
Number.parseInt('12.34'); // 12
Number.parseFloat('123.45#'); // 123.45
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

#### 4 Number.isInteger()

> 判断一个值是否为整数。需要注意的是，在JavaScript内部，整数和浮点数是同样的储存方法，所以3和3.0被视为同一个值。

\`\`\`
Number.isInteger(25); // true
Number.isInteger(25.0); // true
Number.isInteger(25.1); // false
Number.isInteger("25"); // false
Number.isInteger(true); // false
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

##### 5 Number.EPSILON

> 这是一个极小的常量，目的是为浮点数计算设置一个误差范围，即可接收的误差范围。**浮点数计算是不精确的**

\`\`\`
Number.EPSILON // 2.220446049250313e-16

0.1 + 0.2 // 0.30000000000000004
\`\`\`

js

*   1
*   2
*   3

误差检查函数

\`\`\`
function withinErrorMargin (left, right) {
  return Math.abs(left - right) < Number.EPSILON;
};

withinErrorMargin(0.1 + 0.2, 0.3); // true
withinErrorMargin(0.2 + 0.2, 0.3); // false
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

#### 6 安全整数和Number.isSafeInteger()

##### 6.1 安全整数

\`JavaScript\`能够准确表示的整数范围在\`-2^53\`到\`2^53\`之间（不含两个端点），超过这个范围久无法精确表示。

\`\`\`
Math.pow(2, 53); // 9007199254740992

9007199254740992 // 9007199254740992
9007199254740993 // 9007199254740992

Math.pow(2, 53) === Math.pow(2, 53) + 1 // true
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

**ES6**引入了\`Number.MAX_SAFE_INTEGER\`和\`Number.MIN_SAFE_INTEGER\`两个常量，表示这个范围的上下限。

\`\`\`
Number.MAX_SAFE_INTEGER === Math.pow(2, 53) - 1 // true
Number.MAX_SAFE_INTEGER === 9007199254740991 // true

Number.MIX_SAFE_INTEGER === -Number.MAX_SAFE_INTEGER // true
Number.MIX_SAFE_INTEGER === -9007199254740991 // true
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

##### 6.2 Number.isSafeInteger()

> 用来判断一个整数是否落在范围内。

\`\`\`
Number.isSafeInteger('a'); // false
Number.isSafeInteger(null); // false
Number.isSafeInteger(NaN); // false
Number.isSafeInteger(Infinity); // false

Number.isSafeInteger(3); // true
Number.isSafeInteger(1.2); // false
Number.isSafeInteger(9007199254740990); // true
Number.isSafeInteger(9007199254740992); // false

Number.isSafeInteger(Number.MIX_SAFE_INTEGER); // true
Number.isSafeInteger(Number.MIX_SAFE_INTEGER - 1); // false
Number.isSafeInteger(Number.MAX_SAFE_INTEGER); // true
Number.isSafeInteger(Number.MAX_SAFE_INTEGER + 1); // false
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14

**在做运算时，不要只对结果验证，还要对参与运算的每个值做验证，防止参与运算的值超出范围，但是结果却在范围内的情况。**

#### 7 Math对象的扩展

**ES6**在**Math**对象上新增了17个与数学相关的方法，所有这些方法都是静态方法，只能在**Math**对象上调用。

##### 7.1 Math.trunc()

> 去除一个数的小数部分，返回整数部分。对于非数值时，会使用Number方法将其转为数值，如果是空值或者无法截取整数的值，返回**NaN**。

\`\`\`
Math.trunc(4.1); // 4
Math.trunc(4.9); // 4
Math.trunc(-4.1); // -4
Math.trunc(-4.9); // -4
Math.trunc(-0.1234); // -0
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

##### 7.2 Math.sign()

> 用来判断一个数是正数、负数，还是零。对于非数值，会先将其转换为数值，如果是空值或者无法截取整数的值，返回**NaN**。

其返回值有5种情况

*   参数为正数，返回+1
*   参数为负数，返回-1
*   参数为0，返回0
*   参数为-0，返回-0
*   其他值，返回NaN

##### 7.3 Match.cbrt()

> 计算一个数的立方根。对于非数值，会先将其转换为数值，如果是空值或者无法截取整数的值，返回**NaN**。

##### 7.4 Match.clz32()

> 返回一个数的32位无符号整数形式有多少个前导0。对于小数，只考虑整数部分。

\`\`\`
Math.clz32(0); // 32
Math.clz32(1); // 31
Math.clz32(1000); // 22
Math.clz32(0b01000000000000000000000000000000); // 1
Math.clz32(0b00100000000000000000000000000000); // 2

// 左运算符
Match.clz32(1 << 1); // 30
Match.clz32(1 << 2); // 29
Match.clz32(1 << 29); // 2
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10

对于空值或其它类型的值，Math.clz32方法会将它们先转为数值，然后再计算。

\`\`\`
Math.clz32(); // 32
Math.clz32(NaN); // 32
Math.clz32(Infinity); // 32
Math.clz32(null); // 32
Math.clz32('foo'); // 32
Math.clz32([]); // 32
Math.clz32({}); // 32
Math.clz32(true); // 32
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

##### 7.5 Math.imul()

> 返回两个数以32位带符号整数形式相乘的结果，返回的也是一个32位的带符号的整数。

\`\`\`
Math.imul(2, 4); // 8
Math.imul(-1, 8); // -8
Math.imul(-2, -2); // 4
\`\`\`

js

*   1
*   2
*   3

如果只考虑最后32位，大多数情况下，\`Math.imul(a, b)\`与a*b的结果是一样的，但是如果溢出，则乘法时，低位数值往往是不精确的，这是就需要使用该方法返回正确的低位数值。

\`\`\`
(0x7fffffff * 0x7fffffff) | 0 // 0
Math.imul(0x7fffffff, 0x7fffffff) // 1
\`\`\`

js

*   1
*   2

##### 7.6 Math.fround()

> 返回一个数的单精度浮点数形式。

\`\`\`
Math.fround(0) // 0
Math.fround(1) // 1
Math.fround(1.337) // 1.3370000123977661
Math.fround(1.5) // 1.5
Math.fround(NaN) // NaN
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

##### 7.7 Math.hypot()

> 返回所有参数的平方和的平方根。如果参数不是数值，Math.hypot方法会将其转为数值。只要有一个参数无法转为数值，就会返回NaN。

##### 7.8 对数方法

**ES6**新增了4个对数相关的方法

###### 7.8.1 Math.expm1()

> 返回e^x - 1，即Math.exp(x) - 1。

\`\`\`
Math.expm1(-1) // -0.6321205588285577
Math.expml(O) // 0
Math.expml(1) // 1.718281828459045
\`\`\`

js

*   1
*   2
*   3

###### 7.8.2 Math.log1p()

> 返回ln(1+x)，即Math.log(1 + x)。如果x小于-1，则返回NaN。

\`\`\`
Math.log1p(1); // 0.6931471805599453
Math.log1p(0); // 0
Math.log1p(-1); // -Infinity
Math.log1p(-2); // NaN
\`\`\`

js

*   1
*   2
*   3
*   4

###### 7.8.3 Math.log10()

> 返回以10为底的x的对数。如果x小于0，则返回NaN。

\`\`\`
Math.log10(2); // 0.3010299956639812
Math.log10(1); // 0
Math.log10(0); // -Infinity
Math.log10(-2); // NaN
Math.log10(100000); // 5
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

###### 7.8.4 Math.log2()

> 返回以2为底的x的对数。如果x小于0，则返回NaN。

\`\`\`
Math.log10(2); // 1
Math.log10(1); // 0
Math.log10(0); // -Infinity
Math.log10(-2); // NaN
Math.log10(1024); // 10
Math.log10(2 << 29); // 29
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

##### 7.9 双曲函数方法

*   Math.sinh(x) 返回x的双曲正弦
*   Math.cosh(x) 返回x的双曲余弦
*   Math.tanh(x) 返回x的双曲正切
*   Math.asinh(x) 返回x的反双曲正弦
*   Math.acosh(x) 返回x的反双曲余弦
*   Math.atanh(x) 返回x的反双曲正切

#### 8 Math.signbit()

> Math.sign()用来判断一个值的正负，如果参数是-0，它便会返回-0

\`\`\`
Math.sign(-0) // -0
\`\`\`

js

*   1

这种情况下，判断符号位的正负时，Math.sign()不是很有用，JavaScript内部使用64位浮点数（国际标准IEEE754）表示数值，IEEE754规定第一位时符号位，0表示正数，1表示负数。所以会有两种零。同时判断-0和+0十分麻烦，因为它们是相等的。

**提案：**引入Math.signbit()方法判断一个数的符号位是否已经设置。

\`\`\`
Math.signbit(2); // false
Math.signbit(-2); // true
Math.signbit(0); // false
Math.signbit(-0); // true
\`\`\`

js

*   1
*   2
*   3
*   4

*   参数是NaN，返回false
*   参数是-0，返回true
*   参数是负数，返回true
*   其他情况返回false

#### 9 指数运算符

**ES6**新增了一个指数运算符（**）

\`\`\`
2 ** 2 // 4
2 ** 3 // 8
\`\`\`

js

*   1
*   2

指数运算符可以与等号结合，形成了一个新的赋值运算符（**=）。

\`\`\`
let a = 1.5;
a **= 2; // 等同于a = a * a;

a **= 3; // 等同于a = a * a * a;
\`\`\`

js

*   1
*   2
*   3
*   4

> 在V8引擎中，指数运算符与Math.pow的实现不相同，对于特别大的运算结果，两者会有细微的差异。

\`\`\`
Math.pow(99, 99); // 3.697296376497263e+197

99 ** 99 // 3.697296376497268e+l97
\`\`\`

js

*   1
*   2
*   3

最后一位有效数字是有差异的。

#### 10 Integer数据类型

##### 10.1 简介

JavaScript所有的数字都保存位64位浮点数，这决定了整数的精确程度只能到53个二进制。

**提案：**引入新的数据类型Integer（整数）来表示整数，没有位数限制。

为了与Number类型区别，Integer类型的数据必须使用后缀n来表示。

\`\`\`
1n + 2n // 3n
0b1101n // 二进制
0o777n // 八进制
0xFFn // 十六进制
typeof 123n // 'integer'
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

JavaScript原声提供Integer对象，用来生成Integer类型的数值。转换规则基本与Number()一致。

\`\`\`
Integer(123); // 123n
Integer('123'); // 123n
Integer(false); // 0n
Integer(true); // 1n
\`\`\`

js

*   1
*   2
*   3
*   4

以下用法会报错

\`\`\`
new Integer(); // TypeError
Integer(undefined); // TypeError
Integer(null); // TypeError
Integer('123n') // SyntaxError
Integer('abc') // SyntaxError
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

##### 10.2 运算

在数学运算方面，Integer类型的+、-、*和**这四个二元运算符与Number类型的行为一致。除法运算/会舍去小数部分，返回一个整数。

\`\`\`
9n / 15n // 1n
\`\`\`

js

*   1

几乎所有的Number运算都可以用在Integer中，但是有两个除外：

*   不带符号的右移位运算符\`>>>\`。因为Integer无最高位，所以无意义
*   一元的求证运算符。在\`asm.js\`里面总是返回Number类型或报错。

**Number类型不可和Integer类型混用**

**相等运算符会改变数据类型，不允许混用**

**精确相等运算符不会改变数据类型，因此可以混用**`,120699276:`#### 文章目录

*       *           *   [1 函数参数的默认值](https://blog.csdn.net/qq_38779672/article/details/120699276#1__1)
        *               *   [1.1 基本用法](https://blog.csdn.net/qq_38779672/article/details/120699276#11__3)
            *   [1.2 与解构赋值默认值结合使用(不可省略)](https://blog.csdn.net/qq_38779672/article/details/120699276#12__49)
            *   [1.3 参数默认值的位置](https://blog.csdn.net/qq_38779672/article/details/120699276#13__93)
            *   [1.4 函数的length属性](https://blog.csdn.net/qq_38779672/article/details/120699276#14_length_121)
            *   [1.5 作用域](https://blog.csdn.net/qq_38779672/article/details/120699276#15__135)
            *   [1.6 应用](https://blog.csdn.net/qq_38779672/article/details/120699276#16__150)

        *   [2 rest参数](https://blog.csdn.net/qq_38779672/article/details/120699276#2_rest_168)
        *   [3 严格模式](https://blog.csdn.net/qq_38779672/article/details/120699276#3__215)
        *   [4 name属性](https://blog.csdn.net/qq_38779672/article/details/120699276#4_name_241)
        *   [5 箭头函数](https://blog.csdn.net/qq_38779672/article/details/120699276#5__266)
        *               *   [5.1 基本用法](https://blog.csdn.net/qq_38779672/article/details/120699276#51__268)
            *   [5.2 注意事项](https://blog.csdn.net/qq_38779672/article/details/120699276#52__314)
            *   [5.3 嵌套的箭头函数](https://blog.csdn.net/qq_38779672/article/details/120699276#53__371)

        *   [6 绑定this](https://blog.csdn.net/qq_38779672/article/details/120699276#6_this_416)
        *   [7 尾调用优化](https://blog.csdn.net/qq_38779672/article/details/120699276#7__462)
        *               *   [7.1 什么是尾调用](https://blog.csdn.net/qq_38779672/article/details/120699276#71__464)
            *   [7.2 尾调用优化](https://blog.csdn.net/qq_38779672/article/details/120699276#72__495)
            *   [7.3 尾递归](https://blog.csdn.net/qq_38779672/article/details/120699276#73__533)
            *   [7.4 递归函数的改写](https://blog.csdn.net/qq_38779672/article/details/120699276#74__586)
            *                   *   [7.4.1 第一种方法](https://blog.csdn.net/qq_38779672/article/details/120699276#741__590)
                *   [7.4.2 第二种方法](https://blog.csdn.net/qq_38779672/article/details/120699276#742__624)

            *   [7.5 严格模式](https://blog.csdn.net/qq_38779672/article/details/120699276#75__637)
            *   [7.6 尾递归优化的实现](https://blog.csdn.net/qq_38779672/article/details/120699276#76__656)

        *   [8 函数参数的尾逗号(提案)](https://blog.csdn.net/qq_38779672/article/details/120699276#8__750)

#### 1 函数参数的默认值

##### 1.1 基本用法

在\`ES6\`之前，不能直接为函数的参数指定默认值，只能采用变通的方法。

\`\`\`
function log(x, y){
  y = y || 'World';
  console.log(x, y);
}

// 缺点：如果参数y赋值了，但是对应的布尔值为false，则该赋值无效。
log('Hello', '') // Hello World
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

为了避免这个问题，通常需要提前判断参数y是否被赋值，如果没有，再令其等于默认值。

\`\`\`
if(typeof y === 'undefined'){
  y = 'World';
}
\`\`\`

js

*   1
*   2
*   3

**ES6**之后允许为函数的参数设置默认值，即直接卸载参数定义的后面。

\`\`\`
function log(x, y = 'World'){
  console.log(x, y);
}
\`\`\`

js

*   1
*   2
*   3

*   参数是默认声明的
*   函数不能有同名参数
*   参数的默认值是惰性求值的

\`\`\`
let x = 99;
function foo(p = x + 1){
  console.log(p);
}

foo() // 100

x = 100;
foo() // 101
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9

##### 1.2 与解构赋值默认值结合使用(不可省略)

\`\`\`
function foo({x, y = 5}){
  console.log(x, y);
}

foo({}); // undefined, 5
foo({x: 1}); // 1, 5
foo({x: 1, y: 2}); // 1, 2
foo(); // TypeError: Cannot read property 'x' of undefined
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

写法一中函数参数的默认值是空对象，但是设置了对象解构赋值的默认值。

写法二中函数参数的默认值是一个有具体属性的函数，但是没有设置对象解构赋值的默认值。

\`\`\`
// 写法一
function m1({x = 0, y = 0} = {}){
  return [x, y];
}

// 写法二
function m2({x, y} = {x: 0, y: 0}){
  return [x, y];
}

m1() // [0, 0]
m2() // [0, 0]

m1({x:3, y:8}) // [3, 8]
m2({x:3, y:8}) // [3, 8]

m1({x:3}) // [3, 0]
m2({x:3}) // [3, undefined]

m1({}) // [0, 0]
m2({}) // [undefined, undefined]

m1({z:3}) // [0, 0]
m2({z:3}) // [undefined, undefined]
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17
*   18
*   19
*   20
*   21
*   22
*   23
*   24

##### 1.3 参数默认值的位置

通常情况下，定义了默认值的参数应该是函数的尾函数。因为这样比较容易看出到底省略了哪些参数。如果非尾部的参数设置默认值，实际上这个参数是无法省略的。

\`\`\`
function f(x = 1, y){
  return [x, y];
}

f() // [1, undefined]
f(2) // [2, undefined]
f(, 1) // 报错
f(undefined, 1) // [1, 1]
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

\`\`\`
function f(x, y = 5, z){
  return [x, y, z];
}

f() // [undefined, 5, undefined]
f(1) // [1, 5, undefined]
f(1, 2) // 报错
f(1, undefined, 2) // [1, 5, 2]
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

**只有\`undefined\`才能触发默认值**

##### 1.4 函数的length属性

> 指定默认值后，函数的length属性将返回没有指定默认值的参数个数。也就是说，指定默认值后，length属性会失真。

\`\`\`
(function (a){}).length // 1
(function (a = 5){}).length // 0
(function (a, b, c = 5){}).length // 2
\`\`\`

js

*   1
*   2
*   3

> length属性的含义是该函数预期传入的参数个数。

**如果设置了默认值的参数不是尾参数，那么length属性不在计入后面的参数**

##### 1.5 作用域

一旦设置了参数的默认值，函数进行声明初始化时，参数会形成一个单独的作用域。等到初始化结束，这个作用域就会消失。这种语法行为在不设置参数默认值时是不会出现的。

\`\`\`
var x = 1;

function f(x, y = x){
  let x = 3;
  console.log(y);
}

f(2) // 2
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

##### 1.6 应用

利用参数默认值可以指定某一个参数不得省略，如果省略就抛出错误。

\`\`\`
function throwIfMissing(){
  throw new Error('Missing parameter');
}

function foo(mustBeProvided = throwIfMissing(){
	return mustBeProviede;
})

foo() // Error: Missing parameter
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9

**将参数默认值设为undefined后，可以表明这个参数可以省略**

#### 2 rest参数

**ES6**引入了rest参数（形式为"…变量名"），用于获取函数的多余参数，这样就不需要使用arguments对象了。

\`\`\`
function add(...values){
  let sum = 0;

  for(var val of values){
    sum += val;
  }
  return sum;
}

add(2, 5, 3);
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10

下面是rest参数代替arguments变量的例子。

\`\`\`
// arguments 变量的写法
function sortNumbers(){
  return Array.prototype.slice.call(arguments).sort();
}

// rest 参数的写法
const sortNumber = (...numbers) => number.sort();
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

利用rest参数改写数组push方法的例子

\`\`\`
function push(array, ...items){
  items.forEach(function(item){
    array.push(item);
    console.log(item);
  });
}

var a = [];
push(a, 1, 2, 3);
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9

> **rest参数之后不能再有其他参数，否则会报错**

同函数的默认值，函数的length属性不包括rest参数。

#### 3 严格模式

**ES5**时已经支持严格模式，但是**ES6**规定了只要函数的参数使用了**默认值、解构赋值、扩展运算符**，就不能显式指定严格模式。因为这些函数在执行时，会执行参数，再执行函数体，这样会有不合理的地方：只有在函数体内才知道参数是否以严格模式执行，但是参数却应该先于函数体执行。

**两种方法可以避免这种限制**

*   全局性的严格模式
*   把函数包裹在一个无参的立即执行函数里面

\`\`\`
'use strict';

function doSomething(a, b = a){
  // code
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

\`\`\`
const doSomething = (function () {
  'use strict';
  return function(value = 42){
    return value;
  };
}());
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

#### 4 name属性

> 返回函数的函数名。这个属性早就被浏览器广泛支持，但是知道ES6才写入了标准。

\`\`\`
function foo() {}
foo.name // "foo"
\`\`\`

js

*   1
*   2

**ES6**对这个属性的行为做出了一些修改。

\`\`\`
var f = function(){};

// ES5
f.name // ""

// ES6
f.name // "f"
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

*   如果将一个匿名函数赋值给一个变量，**ES5**的name属性会返回空字符串，而**ES6**的name属性会返回实际的函数名。
*   Function构造函数返回的函数实例，name属性的值为anonymous
*   bind返回的函数，name属性会加上bound前缀

#### 5 箭头函数

##### 5.1 基本用法

\`\`\`
var f = v => v;
// 等价于
var f = function(v){
  return v;
};
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

如果箭头函数不需要参数或需要多个参数，就使用圆括号代表参数部分。

\`\`\`
var f = () => 5;
//等价于
var f = function() {return 5};

var sum = (num1, num2) => num1 + num2;
// 等价于
var sum = function(num1, num2){
  return num1 + num2;
};
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9

如果箭头函数的代码块部分多于一条语句，就要使用大括号将其括起来，并使用return语句返回。

\`\`\`
var sum = (num1, num2) => {return num1 + num2}
\`\`\`

js

*   1

由于大括号被解释为代码块，所以如果箭头函数直接返回一个对象，必须在对象外面加上括号。

\`\`\`
vaar getTempItem = id => ({id: id, name: "Temp"});
\`\`\`

js

*   1

箭头函数可以与变量解构结合使用。

\`\`\`
const full = ({first, last}) => first + ' ' + last;
// 等同于
function full(person){
  return person.first + ' ' + person.last;
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

##### 5.2 注意事项

*   函数体内的this对象就是定义时所在的对象，而不是使用时所在的对象。在箭头函数内它是固定的。
*   不可以当作构造函数。也就是说，不可以使用new命令，否则会抛出一个错误。
*   不可以使用arguments对象，该对象在函数体内不存在。如果要用，可以用rest参数代替。
*   不可以使用yield命令，因此箭头函数不能用作Generator函数。

**箭头函数内this绑定定义时所在的作用域，而不是指向运行时所在的作用域。**

\`\`\`
function Timer() {
  this.s1 = 0;
  this.s2 = 0;
  // 箭头函数
  setInterval(()=> this.s1++, 1000);
  // 普通函数
  setInterval(function () {
    this.s2++;
  }, 1000);
}

var timer = new Timer();

setTimeout(() => console.log('s1: ', timer.s1), 3100); // s1: 3
setTimeout(() => console.log('s2: ', timer.s2), 3100); // s2: 0
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15

**箭头函数里面的this总是指向外层代码块的this，实际原因是箭头函数根本没有自己的this，所以它也不能用作构造函数。**

\`\`\`
var handle = {
  id: '123456',
  init: function(){
    document.addEventListener('click',
      event => this.soSomething(event.type), false),
  },
    
  doSomething: function(type){
    console.log('Handle ' + type + ' for ' + this.id);
  }
};
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11

除了this，以下3个变量在箭头函数中也是不存在的，分别之乡外层函数的对应变量：arguments、super和new.target。

\`\`\`
function foo(){
  setTimeout(()=>{
    console.log('args:', arguments);
  }, 100);
}

foo(2, 4, 6, 8) // args: [2, 4, 6, 8]
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

因为没有自己的this，当然也就不能有call()、apply()、bind()这些方法去改变this的指向。

##### 5.3 嵌套的箭头函数

\`\`\`
function insert(value){
  return (into: function (array){
    return {after: function (afterValue){
      array.splice(array.indexOf(afterValue) + 1, 0, value);
      return array;
    }};
  });
}

insert(2).into([1, 3]).after(1); // [1, 2, 3]

// 等价于
let insert = (value) => ({into: (array)=>({after: (afterValue) => {array.aplice(array.indexOf(afterValue) + 1, 0, value)}})});
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13

部署管道机制（pipeline）的例子，即前一个函数的输出是后一个函数的输入。

\`\`\`
const pipeline = (...funcs) => val => funcs.reduce((a, b) => b(a), val);

const plus1 = a => a + 1;
const muilt2 = a => a * 2;
const addThenMult = pipeLine(plus1, mult2);

addThenMult(5) // 12

// 等价于
const plus1 = a => a + 1;
const mult2 = a => a * 2;
mult2(plus1(5))
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12

箭头函数还有一个功能，就是可以很方便地改写λ演算。

\`\`\`
// λ演算的写法
fix = λf.(λx.f(λv.x(x)(v))(λv.x(x)(v)));

// ES6的写法
var fix = f => (x => f(v => x(x)(v)))(x => f(v => x(x)(v)));
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

#### 6 绑定this

箭头函数可以绑定this对象，大大减少了显式绑定this对象的写法（call、apply、bind）。但是，箭头函数并非适用于所有场合，所以ES7提出了“函数绑定”（function bind）运算符，用来取代call、apply、bind调用。虽然该语法还是ES7的一个提案，但是Babel转码器已经支持了。

函数绑定运算符是并排的双冒号（::），双冒号左边是一个对象，右边是一个函数。该运算符会自动将左边的对象作为上下文环境（即this对象）绑定到右边的函数上。

\`\`\`
foo::bar;
// 等价于
bar.bind(foo);

foo::bar(...arguments);
// 等同于
bar.bind(foo, arguments);
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

如果双冒号左边为空，右边是一个对象的方法，则等于将该方法绑定在该对象上。

\`\`\`
var menthod = obj::obj.foo;
// 等同于
var menthod = ::obj.foo;

let log = ::console.log;
// 等同于
var log = console.log.bind(console);
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

由于双冒号运算符返回的还是原对象，因此可以采用链式写法。

\`\`\`
// 例一
import {map, takeWhile, forEach} from "iterlib";

getPlayers()
::map(x => x.character())
::takeWhile(x => x.strengrh > 100)
::forEach(x => console.log(x));

// 例二
let {find, html} = jake;
document.querySelectorAll("div.myClass")
::find("p")
::html("hahaha");
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13

#### 7 尾调用优化

##### 7.1 什么是尾调用

> （Tail Call）函数式编程的一个重要概念，就是指某个函数的最后一步是调用另一个函数。尾调用不一定出现在函数尾部 ，只要是最后一步操作即可。

\`\`\`
function f(x){
  return g(x);
}
\`\`\`

js

*   1
*   2
*   3

以下不属于尾调用

\`\`\`
// 情况一
function f(x){
  let y = g(x);
  return y; // 调用函数后还有赋值操作。
}

// 情况二
function f(x){
  return g(x) + 1 // 调用另一函数后还有一步运算
}

// 情况三
function f(x){
  g(x);
  // return undefined;
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16

##### 7.2 尾调用优化

函数调用时会在内存形成一个”调用记录“，又称”调用帧“（call frame），保存调用位置和内存变量等信息。如果在函数A的内部调用函数B，那么在A的调用帧上方还会形成一个B的调用帧。等到B运行结束，将结果返回到A，B的调用帧才会消失。如果函数B内部还调用了函数C，那就还有一个C的调用帧，以此类推。所有的调用帧就会形成一个”调用栈“（call stack）。

尾调用由于事函数的最后一步操作，所以不需要保留外层函数的调用帧，因为调用位置、内部变量等信息都不会再用到了，直接用内层函数的调用帧取代外层函数的即可。

\`\`\`
function f(){
  let m = 1;
  let n = 2;
  return g(m + n);
}
f();

// 等同于
function f(){
  return g(3);
}
f();

// 等同于
g(3);
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15

> 这就是尾部调用优化，即只保留函数的调用帧。如果所有函数都是尾调用，那么完全可以做到每次执行时调用帧只有一项，这将大大节省内存。

\`\`\`
function addOne(a){
  var one = 1;
  function inner(b){
    return b + one;
  }
  return inner(a);
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

上面的函数不会进行尾调用优化，因为内层函数inner用到了外层函数addOne的内部变量one。

##### 7.3 尾递归

> 函数调用自身成为递归。如果尾调用自身就成为尾递归

递归非常费内存，因为需要同时保存成百上千个调用帧，很容易发生”栈溢出“错误（stack overflow）。但对于尾递归来说，由于只存在一个调用帧，所以永远不会发生“栈溢出”错误。

\`\`\`
function factorial(n){
  if(n === 1) return 1;
  return n * factorial(n - 1);
}

factorial(5); // 120
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

上面的代码时一个阶乘函数，计算n的阶乘，最多需要保存n个调用记录，复杂度为O(n)。

如果改成尾递归，只保留一个调用记录，则复杂度为O(1)；

\`\`\`
function factorial(n, total){
  if(n === 1) return total;
  return factorial(n - 1, n * total);
}
\`\`\`

js

*   1
*   2
*   3
*   4

还有个比较著名的例子——计算Fibonacci数列，也能充分说明尾递归优化的重要性。非尾递归的Fibonacci数列实现如下。

\`\`\`
function Fibonacci(n){
  if(n <= 1){return 1};
  
  return Fibonacci(n - 1) + Fibonacci(n - 2);
}

Fibonacci(10); // 89
Fibonacci(100); // 堆栈溢出
Fibonacci(500); // 堆栈溢出
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9

尾递归优化的Fibonacci数列实现如下。

\`\`\`
function Fibonacci2(n, ac1 = 1, ac2 = 1){
  if(n <= 1){return ac2};
	return Fibonacci2(n -1, ac2, ac1 + ac2);
}

Fibonacci2(100); // 573147844013817200000
Fibonacci2(1000); // 7.0330367711422765e+208
Fibonacci2(10000); // Infinity
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

##### 7.4 递归函数的改写

尾递归的实现往往需要改写递归函数，确保最后一步只调用自身。要做到这一点，需要把所有用到的内部变量改写成函数的参数。比如上面的例子，阶乘函数factorial需要用到一个中间变量total，那么就把这个中间变量改写成函数的参数。

###### 7.4.1 第一种方法

\`\`\`
function tailFactorial(n, total){
  if(n === 1) return total;
  return tailFactorial(n - 1, n * total);
}

function factorial(n){
  return tailFactorial(n, 1);
}

factorial(5) // 120
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10

**函数式编程有一个概念，叫做柯里化（currying），**意思是将多参数的函数转换成单参数的形式。这里也可以使用柯里化。

\`\`\`
function curring(fn, n){
  return function (m){
    return fn.call(this, m, n);
  }
}

function tailFactorial(n, total){
  if(n === 1) return total;
  return tailFactorial(n - 1, n * total);
}

const factorial = currying(tailFactorial, 1);

factorial(5);
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14

###### 7.4.2 第二种方法

采用ES6的函数默认值

\`\`\`
function factorial(n, total = 1){
  if(n == 1) return total;
  return factorail(n - 1, n * total);
}

factorial(5) // 120
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

##### 7.5 严格模式

ES6的尾调用优化只有在严格模式下开启，正常模式下是无效的。

正常模式下函数内部有两个变量，可以跟踪函数的调用栈。

*   func.arguments：返回调用时函数的参数
*   func.caller：返回调用当前函数的那个函数

尾调用优化发生时，函数的调用栈会改写，因此上面两个变量就会失真。严格模式禁用这两个变量，所以尾调用模式尽在严格模式下生效。

\`\`\`
function restricted(){
  'use strict';
  restricted.caller; // 报错
  restricted.arguments; // 报错
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5

##### 7.6 尾递归优化的实现

尾递归优化只在严格模式下生效，那么如何在正常模式下使用——自己实现尾递归优化

尾递归之所以需要优化，是因为调用栈太多造成溢出，那么只要减少调用栈就不会溢出。可以通过“循环”替换“递归”来减少调用栈。

下面是一个正常的递归函数

\`\`\`
function sum(x, y){
  if(y > 0){
    return sum(x + 1, y)
  } else {
    return x;
  }
}

sum(1, 100000);

// Uncaught RangeError：Maximum call stack size exceeded(..)
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11

上面代码就是超出调用栈的最大次数。

蹦床函数（trampoline）可以将递归执行转为循环执行。

\`\`\`
function trampoline(f){
  while (f && f is instanceof Function){
    f = f();
  }
  return f;
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

以上代码就是蹦床函数的一个实现，它接受函数f作为参数。只要f执行后返回一个函数，就继续执行。

这里是返回一个函数，然后执行该函数，而不是在函数里面调用函数，这样就避免了递归执行，从而消除了调用栈过大的问题。

然后要做的是将原来的递归函数改写为每一步返回另一个函数。

\`\`\`
function sum(x, y){
  if(y > 0){
    return sum.bind(null, x + 1, y - 1);
  } else {
    return x;
  }
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7

上面的代码中，sum函数的每次执行都会返回自身的另一个版本。

现在，使用蹦床函数执行sum就不会出现调用栈溢出

\`\`\`
trampoline(sum(1, 100000))
// 100001
\`\`\`

js

*   1
*   2

蹦床函数并不是真正的尾递归优化，下面的实现才是。

\`\`\`
function tco(f){
  var value;
  var active = false;
  var accumulated = [];
  
  return function accumulator(){
    if(!active){
      active = true;
      while(accumulated.length){
        value = f.apply(this, accumulated.shift());
      }
      active = false;
      return value;
    }
  }
}

var sum = tco(function(x, y){
  if(y > 0){
    return sum(x + 1, y - 1)
  } else {
    return x;
  }
});

sum(1, 100000)
// 100001
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17
*   18
*   19
*   20
*   21
*   22
*   23
*   24
*   25
*   26
*   27

上面的代码中，tco函数是尾递归优化的实现，它的奥妙在于状态变量active。默认情况下，这个变量是不被激活的。一旦进入尾递归优化的过程，这个变量就被激活了。然后每一轮递归sum返回都是undefined，所以就避免了递归执行；而accumulate数组存放每一轮sum执行的参数，总是有值的，这就保证了accumulator函数内部的while循环总会执行，很巧妙地将“递归”改成了“循环”，而后一轮的参数会取代前一轮的参数，保证了调用栈只有一层。

#### 8 函数参数的尾逗号(提案)

ES2017中有一个提案，允许函数的最后一个参数有尾逗号。

对于版本管理系统来说，每次修改参数个数时，避免了尾部添加一个逗号而引起的冗余。`,120724991:`### 一、效果图

![Image 1: 在这里插入图片描述](csdn-img/44e192f8c8.gif)

### 二、构想

1.   使用CSS的animation来做动画移动效果
2.   使用CSS的transform来做翻转效果

#### 1. 知识点

##### 1.1 transform属性

**实例**

\`\`\`
div
{
    transform:rotate(7deg);
    -ms-transform:rotate(7deg); /* IE 9 */
    -webkit-transform:rotate(7deg); /* Safari and Chrome */
}
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6

**参数**

| 参数 | 解释 |
| --- | --- |
| none | 定义不进行转换。 |
| matrix(_n_,_n_,_n_,_n_,_n_,_n_) | 定义 2D 转换，使用六个值的矩阵。 |
| matrix3d(_n_,_n_,_n_,_n_,_n_,_n_,_n_,_n_,_n_,_n_,_n_,_n_,_n_,_n_,_n_,_n_) | 定义 3D 转换，使用 16 个值的 4x4 矩阵。 |
| translate(_x_,_y_) | 定义 2D 转换。 |
| translate3d(_x_,_y_,_z_) | 定义 3D 转换。 |
| translateX(_x_) | 定义转换，只是用 X 轴的值。 |
| translateY(_y_) | 定义转换，只是用 Y 轴的值。 |
| translateZ(_z_) | 定义 3D 转换，只是用 Z 轴的值。 |
| scale(_x_[,_y_]?) | 定义 2D 缩放转换。 |
| scale3d(_x_,_y_,_z_) | 定义 3D 缩放转换。 |
| scaleX(_x_) | 通过设置 X 轴的值来定义缩放转换。 |
| scaleY(_y_) | 通过设置 Y 轴的值来定义缩放转换。 |
| scaleZ(_z_) | 通过设置 Z 轴的值来定义 3D 缩放转换。 |
| rotate(_angle_) | 定义 2D 旋转，在参数中规定角度。 |
| rotate3d(_x_,_y_,_z_,_angle_) | 定义 3D 旋转。 |
| rotateX(_angle_) | 定义沿着 X 轴的 3D 旋转。 |
| rotateY(_angle_) | 定义沿着 Y 轴的 3D 旋转。 |
| rotateZ(_angle_) | 定义沿着 Z 轴的 3D 旋转。 |
| skew(_x-angle_,_y-angle_) | 定义沿着 X 和 Y 轴的 2D 倾斜转换。 |
| skewX(_angle_) | 定义沿着 X 轴的 2D 倾斜转换。 |
| skewY(_angle_) | 定义沿着 Y 轴的 2D 倾斜转换。 |
| perspective(_n_) | 为 3D 转换元素定义透视视图。 |

##### 1.2 animation属性

**实例**

\`\`\`css
/* 动画代码1 */
@keyframes example {
  from {background-color: red;} /* 起始颜色 */
  to {background-color: yellow;} /* 终止颜色 */
}

/* 动画代码2 */
@keyframes example1 {
  0%   {background-color: red;}
  25%  {background-color: yellow;}
  50%  {background-color: blue;}
  100% {background-color: green;}
}

/* 向此元素应用动画效果 */
div {
  width: 100px;
  height: 100px;
  background-color: red;
  animation-name: example; /* 绑定动画事件 */
  animation-duration: 4s; /* 持续时间 */
}
\`\`\`

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17
*   18
*   19
*   20
*   21
*   22

**参数**

| 参数 | 解释 |
| --- | --- |
| animation-duration | 定义需要多长时间才能完成动画，默认0s |
| animation-delay | 规定动画开始的延迟时间 |
| animation-iteration-count | 指定动画应运行的次数，infinite则为永远执行 |
| animation-direction | 指定是向前播放、向后播放还是交替播放动画（normal、reverse、alternate、alternate-reverse） |
| animation-name | 规定 @keyframes 动画的名称。 |
| animation-play-state | 规定动画是运行还是暂停。paused和running |

**animation-direction**

*   normal - 动画正常播放（向前）。默认值
*   reverse - 动画以反方向播放（向后）
*   alternate - 动画先向前播放，然后向后
*   alternate-reverse - 动画先向后播放，然后向前

**animation-timing-function**

*   ease - 指定从慢速开始，然后加快，然后缓慢结束的动画（默认）
*   linear - 规定从开始到结束的速度相同的动画
*   ease-in - 规定慢速开始的动画
*   ease-out - 规定慢速结束的动画
*   ease-in-out - 指定开始和结束较慢的动画
*   cubic-bezier(n,n,n,n) - 运行您在三次贝塞尔函数中定义自己的值

**animation-fill-mode**

*   none - 默认值。动画在执行之前或之后不会对元素应用任何样式。
*   forwards - 元素将保留由最后一个关键帧设置的样式值（依赖 animation-direction 和 animation-iteration-count）。
*   backwards - 元素将获取由第一个关键帧设置的样式值（取决于 animation-direction），并在动画延迟期间保留该值。
*   both - 动画会同时遵循向前和向后的规则，从而在两个方向上扩展动画属性。

### 三、实现

\`\`\`
<!DOCTYPE html>
<html>
<head>
<style>

.coin1{
	width:10rem;
	height:10rem;
	position:absolute;top:50%;
	right:50%;
	margin-top: -100px;
	margin-left: -100px;
	animation-name: example;
	animation-duration: 0.8s;
	animation-iteration-count: 1;
	animation-fill-mode: forwards;
	animation-timing-function: ease;
}
.coin2{
	width:10rem;
	height:10rem;
	position:absolute;
	top:48%;
	right:52%;
	margin-top: -100px;
	margin-left: -100px;
	animation-delay: 0.2s;
	animation-name: example;
	animation-duration: 0.8s;
	animation-iteration-count: 1;
	animation-fill-mode: forwards;
	animation-timing-function: ease;
}
.coin3{width:10rem;
	height:10rem;
	position:absolute;
	top:52%;
	right:48%;
	margin-top: -100px;
	margin-left: -100px;
	animation-delay: 0.4s;
	animation-name: example;
	animation-duration: 0.8s;
	animation-iteration-count: 1;
	animation-fill-mode: forwards;
	animation-timing-function: ease;
}
.coin4{
	width:10rem;
	height:10rem;
	position:absolute;
	top:51%;
	right:51%;
	margin-top: -100px;
	margin-left: -100px;
	animation-delay: 0.6s;
	animation-name: example;
	animation-duration: 0.8s;
	animation-iteration-count: 1;
	animation-fill-mode: forwards;
	animation-timing-function: ease;
}

@keyframes example {
	0% {
		transform:rotateY(0deg);
		-ms-transform:rotateY(0deg); 	/* IE 9 */
		-moz-transform:rotateY(0deg); 	/* Firefox */
		-webkit-transform:rotateY(0deg); /* Safari 和 Chrome */
		-o-transform:rotateY(0deg); 	/* Opera */
	}
	10% {
		transform:rotateY(50deg);
		-ms-transform:rotateY(50deg); 	/* IE 9 */
		-moz-transform:rotateY(50deg); 	/* Firefox */
		-webkit-transform:rotateY(50deg); /* Safari 和 Chrome */
		-o-transform:rotateY(50deg); 	/* Opera */
	}
	20% {
		transform:rotateY(-50deg);
		-ms-transform:rotateY(-50deg); 	/* IE 9 */
		-moz-transform:rotateY(-50deg); 	/* Firefox */
		-webkit-transform:rotateY(-50deg); /* Safari 和 Chrome */
		-o-transform:rotateY(-50deg); 	/* Opera */
	}
	30% {
		transform:rotateY(0deg);
		-ms-transform:rotateY(0deg); 	/* IE 9 */
		-moz-transform:rotateY(0deg); 	/* Firefox */
		-webkit-transform:rotateY(0deg); /* Safari 和 Chrome */
		-o-transform:rotateY(0deg); 	/* Opera */
	}
	50% {
		top: 20%;
		left: 40%;
	}
	100% {
		top: 0%;
		left: 0%;
		visibility: hidden;
	}
}

</style>
</head>
<body>
<div>
	<img class="coin1" src="img/coin.jpg">
	<img class="coin2" src="img/coin.jpg">
	<img class="coin3" src="img/coin.jpg">
	<img class="coin4" src="img/coin.jpg">
</div>

</body>
</html>
\`\`\`

js

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17
*   18
*   19
*   20
*   21
*   22
*   23
*   24
*   25
*   26
*   27
*   28
*   29
*   30
*   31
*   32
*   33
*   34
*   35
*   36
*   37
*   38
*   39
*   40
*   41
*   42
*   43
*   44
*   45
*   46
*   47
*   48
*   49
*   50
*   51
*   52
*   53
*   54
*   55
*   56
*   57
*   58
*   59
*   60
*   61
*   62
*   63
*   64
*   65
*   66
*   67
*   68
*   69
*   70
*   71
*   72
*   73
*   74
*   75
*   76
*   77
*   78
*   79
*   80
*   81
*   82
*   83
*   84
*   85
*   86
*   87
*   88
*   89
*   90
*   91
*   92
*   93
*   94
*   95
*   96
*   97
*   98
*   99
*   100
*   101
*   102
*   103
*   104
*   105
*   106
*   107
*   108
*   109
*   110
*   111
*   112
*   113
*   114
*   115
*   116`,120768617:`#### 文章目录

*       *           *   [1 Numpy](https://blog.csdn.net/qq_38779672/article/details/120768617#1_Numpy_1)
        *   [2 Pandas](https://blog.csdn.net/qq_38779672/article/details/120768617#2_Pandas_13)
        *   [3 matplotlib](https://blog.csdn.net/qq_38779672/article/details/120768617#3_matplotlib_19)
        *   [4 IPython](https://blog.csdn.net/qq_38779672/article/details/120768617#4_IPython_23)
        *   [5 SciPy](https://blog.csdn.net/qq_38779672/article/details/120768617#5_SciPy_27)
        *   [6 安装及配置](https://blog.csdn.net/qq_38779672/article/details/120768617#6__42)
        *               *   [6.1 安装ipython](https://blog.csdn.net/qq_38779672/article/details/120768617#61_ipython_48)
            *   [6.2 安装其他依赖包](https://blog.csdn.net/qq_38779672/article/details/120768617#62__52)

        *   [6.3 查看python中的模块，并简单验证环境](https://blog.csdn.net/qq_38779672/article/details/120768617#63_python_73)

#### 1 Numpy

Python科学计算的基础包。它提供了以下功能（不限于此）：

*   快速高效的多维数组对象ndarray。
*   用于对数组执行元素级计算以及直接对数组执行数学运算的函数。
*   用于读取硬盘上基于数组的数据集的工具。
*   线性代数运算、傅立叶变换，以及随机数生成。
*   用于将C、C++、Fortran代码集成到Python的工具。

除了为python提供快速的数组处理能力，Numpy在数据分析方面还有另外一个主要作用，即作为算法之间传递数据的容器。对于数值型数据，Numpy数组在存储喝处理数据时要比内置的Python数据结构高效得多。此外，由低级语言（比如C和Fortran）便携的库可以直接操作Numpy数组中的数据，无需进行任何数据复制工作。

#### 2 Pandas

提供了使我们能够快速便捷地处理结构化数据的大量数据结构和函数。你很快就会发现，它是使Python成为强大而高效的数据分析环境的重要因素之一。

pandas兼具Numpy高性能的数组计算功能以及电子表格和关系型数据库（如SQL）灵活的数据处理功能。它提供了复杂精细的索引功能，以便更为便捷地完成重塑、切片和切块、聚合以及选取数据子集等操作。

#### 3 matplotlib

最流行的用于绘制数据图表的Python库。

#### 4 IPython

它是一个增强的Python shell，目的是提高编写、测试、调试Python代码的速度。它主要用于交互式数据处理和利用matplotlib对数据进行可视化处理。

#### 5 SciPy

SciPy是一组专门解决科学计算中各种标准问题域的包的集合，主要包括下面这些包：

*   scipy.integrate：数值积分例程和微分方程求解器。
*   scipy.linalg：扩展了由numpy.linalg提供的线性代数例程和矩阵分解功能。
*   scipy.optimize：函数优化器（最小化器）以及根查找算法。
*   scipy.signal：信号处理工具
*   scipy.sparse：稀疏矩阵和稀疏线性系统求解器。
*   scipy.special：SPECFUN（这是一个实现了许多常用数学函数（如伽玛函数）的Fortran库）的包装器。
*   scipy.stats：标准连续和离散概率分布（如密度函数、采样器、连续分布函数等）、各种统计检验方法，一哦更好的描述统计法。
*   scipy.weave：利用内联C++代码加速数组计算的工具。

Numpy和Scipy的有机结合完全可以替代MATLAB的计算功能（包括其插件工具箱）。

#### 6 安装及配置

该书所用的插件包目前已经没有了，所以手动搭建环境。

前提已经配置好Python和pip。

##### 6.1 安装ipython

我直接在conda内安装的，命令\`pip install ipython\`

##### 6.2 安装其他依赖包

\`numpy\`、\`pandas\`、\`scipy\`、\`matplotlib\`

可以直接使用如下命令：

\`\`\`shell
pip install numpy
pip install pandas
pip install scipy
pip install matplotlib
\`\`\`

*   1
*   2
*   3
*   4

如果网速比较慢，可以选择：

\`\`\`shell
pip intall -i https://pypi.mirrors.ustc.edu.cn/simple pandas
pip intall -i https://pypi.mirrors.ustc.edu.cn/simple scipy
pip intall -i https://pypi.mirrors.ustc.edu.cn/simple matplotlib
\`\`\`

*   1
*   2
*   3

#### 6.3 查看python中的模块，并简单验证环境

\`\`\`shell
pydoc modules
ipython --pylab
\`\`\`

*   1
*   2

进入\`ipython\`后输入

\`\`\`python
import pandas
plot(arange(10))
\`\`\`

运行

*   1
*   2

出现如下图形则为成功

![Image 1: 在这里插入图片描述](csdn-img/1a132bb6ec.png)`,120796625:`#### 文章目录

*       *           *   [1 来自bit.y的1.usa.gov数据](https://blog.csdn.net/qq_38779672/article/details/120796625#1_bity1usagov_24)
        *               *   [1.1 读取该文件第一行](https://blog.csdn.net/qq_38779672/article/details/120796625#11__28)
            *   [1.2 JSON字符串转Python字典对象](https://blog.csdn.net/qq_38779672/article/details/120796625#12_JSONPython_39)

        *   [2 对时区进行计数](https://blog.csdn.net/qq_38779672/article/details/120796625#2__71)
        *               *   [2.1 标准Python库](https://blog.csdn.net/qq_38779672/article/details/120796625#21__Python_99)
            *                   *   [2.1.1. 在遍历时区的过程中将计数值保存在字典中。](https://blog.csdn.net/qq_38779672/article/details/120796625#211__101)
                *   [2.1.2. 优化](https://blog.csdn.net/qq_38779672/article/details/120796625#212__114)
                *   [2.1.3. 获取前10位的时区及其计数值](https://blog.csdn.net/qq_38779672/article/details/120796625#213_10_126)
                *   [2.1.4. 调用](https://blog.csdn.net/qq_38779672/article/details/120796625#214__135)
                *   [2.1.5. 优化](https://blog.csdn.net/qq_38779672/article/details/120796625#215__159)

            *   [2.2 用pandas对时区进行计数](https://blog.csdn.net/qq_38779672/article/details/120796625#22_pandas_183)

基本分为以下几个大类的任务

*   与外界进行交互 
    *   读写各种各样的文件格式和数据库

*   准备 
    *   对数据进行清理、修整、整合、规范化、重塑、切片切块、变形等处理以便进行分析

*   转换 
    *   对数据集做一些数学和统计运算以产生新的数据集。比如说，根据分组变量对一个大表进行聚合

*   建模和计算 
    *   将数据跟统计模型、机器学习算法或其他计算工具联系起来

*   展示 
    *   创建交互式的或静态的图片或文字摘要

**默认引入**

\`\`\`python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
\`\`\`

运行

*   1
*   2
*   3

> **如下代码尽可能写在同一个文件内**

#### 1 来自bit.y的1.usa.gov数据

> 数据来自[usagov_bitly_data2012-03-16-1331923249.txt](https://download.csdn.net/download/qq_38779672/33141870)

##### 1.1 读取该文件第一行

\`\`\`python
path = 'usagov_bitly_data2012-03-16-1331923249.txt'
open(path).readline()

"""
'{ "a": "Mozilla\\\\/5.0 (Windows NT 6.1; WOW64) AppleWebKit\\\\/535.11 (KHTML, like Gecko) Chrome\\\\/17.0.963.78 Safari\\\\/535.11", "c": "US", "nk": 1, "tz": "America\\\\/New_York", "gr": "MA", "g": "A6qOVH", "h": "wfLQtf", "l": "orofrog", "al": "en-US,en;q=0.8", "hh": "1.usa.gov", "r": "http:\\\\/\\\\/www.facebook.com\\\\/l\\\\/7AQEFzjSi\\\\/1.usa.gov\\\\/wfLQtf", "u": "http:\\\\/\\\\/www.ncbi.nlm.nih.gov\\\\/pubmed\\\\/22415991", "t": 1331923247, "hc": 1331822918, "cy": "Danvers", "ll": [ 42.576698, -70.954903 ] }\\n'
"""
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6

##### 1.2 JSON字符串转Python字典对象

\`\`\`python
import json

records = [json.loads(line) for line in open(path)]
records[0]

"""
{'a': 'Mozilla/5.0 (Windows NT 6.1; WOW64) AppleWebKit/535.11 (KHTML, like Gecko) Chrome/17.0.963.78 Safari/535.11',
 'c': 'US',
 'nk': 1,
 'tz': 'America/New_York',
 'gr': 'MA',
 'g': 'A6qOVH',
 'h': 'wfLQtf',
 'l': 'orofrog',
 'al': 'en-US,en;q=0.8',
 'hh': '1.usa.gov',
 'r': 'http://www.facebook.com/l/7AQEFzjSi/1.usa.gov/wfLQtf',
 'u': 'http://www.ncbi.nlm.nih.gov/pubmed/22415991',
 't': 1331923247,
 'hc': 1331822918,
 'cy': 'Danvers',
 'll': [42.576698, -70.954903]}
"""

records[0]['tz'] # America/New_York
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17
*   18
*   19
*   20
*   21
*   22
*   23
*   24
*   25

#### 2 对时区进行计数

假设我们想要知道该数据集中最常出现的是哪个时区（即tz字段），得到答案的办法有很多。

首先，我们用列表推导式取出一组时区：

\`\`\`python
time_zones = [rec['tz'] for rec in records if 'tz' in rec]
time_zones[:10]

"""
['America/New_York',
 'America/Denver',
 'America/New_York',
 'America/Sao_Paulo',
 'America/New_York',
 'America/New_York',
 'Europe/Warsaw',
 '',
 '',
 '']
"""
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15

**因为并不是所有的记录都有时区字段，所以在列表推导式末尾加上\`if\`来进行判断**

通过上表能发现前十个时区，有些是未知的数据。虽然可以过滤掉，但是暂时先留着。接下来，为了对时区进行计数，这里介绍两个办法：

##### 2.1 标准Python库

###### 2.1.1. 在遍历时区的过程中将计数值保存在字典中。

\`\`\`python
def get_counts(sequence):
  counts = {}
  for x in sequence:
    if x in counts:
      counts[x] += 1
    else:
      counts[x] = 1
  return counts
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

###### 2.1.2. 优化

\`\`\`python
from collections import defaultdict

def get_counts2(sequence):
  counts = defaultdict(int) # 所有的值均会被初始化为0
  for x in sequence:
    counts[x] += 1
  return counts
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7

###### 2.1.3. 获取前10位的时区及其计数值

\`\`\`python
def top_counts(count_dict, n=10):
  value_key_pairs = [(count, tz) for tz, count in count_dict.items()]
  value_key_pairs.sort()
  return value_key_pairs[-n:]
\`\`\`

运行

*   1
*   2
*   3
*   4

###### 2.1.4. 调用

\`\`\`python
counts = get_counts(time_zones)

counts['America/New_York'] # 1251

len(time_zones) # 3440

top_counts(count)
"""
[(33, 'America/Sao_Paulo'),
 (35, 'Europe/Madrid'),
 (36, 'Pacific/Honolulu'),
 (37, 'Asia/Tokyo'),
 (74, 'Europe/London'),
 (191, 'America/Denver'),
 (382, 'America/Los_Angeles'),
 (400, 'America/Chicago'),
 (521, ''),
 (1251, 'America/New_York')]
"""
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17
*   18
*   19

###### 2.1.5. 优化

使用Python标准库内的collections.Counter类：

\`\`\`python
from collections import Counter

counts = Counter(time_zones) # 类似于2.1.1、 2.1.2

counts.most_common(10) # 类似于 2.1.3
"""
[('America/New_York', 1251),
 ('', 521),
 ('America/Chicago', 400),
 ('America/Los_Angeles', 382),
 ('America/Denver', 191),
 ('Europe/London', 74),
 ('Asia/Tokyo', 37),
 ('Pacific/Honolulu', 36),
 ('Europe/Madrid', 35),
 ('America/Sao_Paulo', 33)]
"""
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17

##### 2.2 用pandas对时区进行计数

DataFrame是pandas中最重要的数据结构，它用于将数据表示为一个表格。从一组原始记录中创建DataFrame是很简单的：

\`\`\`python
from pandas import DataFrame, Series

import json

records = [json.loads(line) for line in open(path)]

frame = DataFrame(records) # 此时frame的输出形式为摘要视图，主要用于较大的DataFrame对象。

tz_counts = frame['tz'].value_counts() # frame['tz']返回的Series对象有一个value_counts作用为获取该列数据并进行计数排序
ta_counts[:10] 
"""
America/New_York       1251
                        521
America/Chicago         400
America/Los_Angeles     382
America/Denver          191
Europe/London            74
Asia/Tokyo               37
Pacific/Honolulu         36
Europe/Madrid            35
America/Sao_Paulo        33
Name: tz, dtype: int64
"""
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17
*   18
*   19
*   20
*   21
*   22
*   23

接下来使用绘图库（即matplotlib）为这段数据生成一张图片。为此，我们先给记录中未知或缺失的时区填上一个替代值。fillna函数可以替换缺失值（NA），而未知值（空字符串）则可以通过布尔型数组索引加以替换：

\`\`\`python
clean_tz = frame['tz'].fillna('Missing')
clean_tz[clean_tz == ''] = 'Unknown'
tz_counts = clean_tz.value_counts() # 查看tz列中有多少个不同的值，并计算每个不同值在该列中有多少重复值
tz_counts[:10]
"""
America/New_York       1251
Unknown                 521
America/Chicago         400
America/Los_Angeles     382
America/Denver          191
Missing                 120
Europe/London            74
Asia/Tokyo               37
Pacific/Honolulu         36
Europe/Madrid            35
Name: tz, dtype: int64
"""
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17

利用counts对象的plot方法即可得到一张水平条形图：

\`\`\`python
tz_counts[:10].plot(kind='barh', rot=0)
plt.show()
\`\`\`

运行

*   1
*   2

![Image 7: 在这里插入图片描述](csdn-img/a54f8d2318.png)

我们还可以对这种数据进行很多处理，比如说，a字段含有执行URL短缩操作的浏览器、设备、应用程序的相关信息。

\`\`\`python
frame['a'][1] # 'GoogleMaps/RochesterNY'
\`\`\`

运行

*   1

现在假设将Windows和非Windows用户对时区统计信息进行分解。我们假定只要agent字符串中含有“Windows”就认为该用户为Windows用户。由于有的agent缺失，所以首先将它们从数据中移除。

\`\`\`python
cframe = frame[frame.a.notnull()]
\`\`\`

运行

*   1

其次根据a值计算出各行是否是Windows：

\`\`\`python
operating_system = np.where(cframe['a'].str.contains('Windows'), 'Windows', 'Not Windows')
operating_system[:5]
"""
array(['Windows', 'Not Windows', 'Windows', 'Not Windows', 'Windows'],
      dtype='<U11')
"""
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6

接下来就是根据时区和新得到的操作系统列表对数据进行分组了：

\`\`\`python
by_tz_os = cframe.groupby(['tz', operating_system])
\`\`\`

运行

*   1

然后通过size对分组结果进行计数（类似于上面的value_counts函数），并利用unstack对计数结果进行重塑：

\`\`\`python
agg_counts = by_tz_os.size().unstack().fillna(0)
agg_counts[:10]
"""
                                Not Windows  Windows
tz                                                  
                                      245.0    276.0
Africa/Cairo                            0.0      3.0
Africa/Casablanca                       0.0      1.0
Africa/Ceuta                            0.0      2.0
Africa/Johannesburg                     0.0      1.0
Africa/Lusaka                           0.0      1.0
America/Anchorage                       4.0      1.0
America/Argentina/Buenos_Aires          1.0      0.0
America/Argentina/Cordoba               0.0      1.0
America/Argentina/Mendoza               0.0      1.0
"""
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16

最后，我们来选去最常出现的时区。为了达到这个目的，我根据agg_counts中的行数构造了一个间接索引数组：

\`\`\`python
# 用于按升序排列
indexer = agg_counts.sum(1).argsort()
indexer[:10]

"""
tz
                                  24
Africa/Cairo                      20
Africa/Casablanca                 21
Africa/Ceuta                      92
Africa/Johannesburg               87
Africa/Lusaka                     53
America/Anchorage                 54
America/Argentina/Buenos_Aires    57
America/Argentina/Cordoba         26
America/Argentina/Mendoza         55
dtype: int64
"""
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16
*   17
*   18

然后通过take按照这个顺序截取了最后10行：

\`\`\`python
count_subset = agg_counts.take(indexer)[-10:]
count_subset
"""
                     No Windows  Windows
tz                                      
America/Sao_Paulo          13.0     20.0
Europe/Madrid              16.0     19.0
Pacific/Honolulu            0.0     36.0
Asia/Tokyo                  2.0     35.0
Europe/London              43.0     31.0
America/Denver            132.0     59.0
America/Los_Angeles       130.0    252.0
America/Chicago           115.0    285.0
                          245.0    276.0
America/New_York          339.0    912.0
"""
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16

生成堆积条形图

\`\`\`python
count_subset.plot(kind='barh', stacked=True)
plt.show()
\`\`\`

运行

*   1
*   2

![Image 11: 在这里插入图片描述](csdn-img/d1ce5829bd.png)

在这张图中不容易看清楚较小分组中Windows用户的相对比例，因此我们可以将各行规范化为“总计为1”并重新绘制：

\`\`\`
normed_subset = count_subset.div(count_subset.sum(1), axis=0)
normed_subset.plot(kind='barh', stacked=True)
\`\`\`

*   1
*   2

![Image 12: 在这里插入图片描述](csdn-img/6d07b3f543.png)`};export{n as default};

const n={122004637:`### 一、加解密

#### 1. HmacSHA256加密

\`\`\`
package main

import (
  "fmt"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
)
func GenHmacSha256(message string, secret string) string {
	h := hmac.New(sha256.New, []byte(secret))
	h.Write([]byte(message))
	sha := hex.EncodeToString(h.Sum(nil))
	return sha
}

func main() {
    fmt.Printf("%s\\n", GenHmacSha256("aaaa", "secret"))
}
\`\`\`

go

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

### 二、时间类

#### 1. 格式化当前时间

> 格式化当前时间为\`yyyy-MM-dd HH:mm:ss\`

\`\`\`
package main

import (
    "fmt"
	"time"
    )

func main() {
    fmt.Printf("%s\\n", time.Now().Format("2006-01-02 15:04:05"))
}
\`\`\`

go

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

### 三、网络请求

#### 1. POST请求

\`\`\`
package main

import (
  "fmt"
	"io/ioutil"
	"github.com/beego/beego/v2/client/httplib"
)

func main() {
	type Response struct {
		Code    int    \`json:"code"\`
		Uuid    string \`json:"uuid"\`
		Message string \`json:"message"\`
	}
	
  req := httplib.Post("http://test/test_httplib")
  _body := map[string]interface{}{
    "user":          "jingluo",
		"time":           time.Now().Format("2006-01-02 15:04:05")}
	/// 多参数时可选择
	req.JSONBody(_body)
	/// 单参数时
	/// req.Param("user","jingluo")
	
	/// 设置请求头
	req.Header("Content-Type", "application/json;charset=utf-8")
	req.Header("Accept", "application/json")
	
	/// 返回response对象
	res, _ := req.Response()
	/// 获取请求后数据
	data, _ := ioutil.ReadAll(res.Body)
	/// 直接解析到结构体内
	json.Unmarshal(data, &response)
	fmt.Print(string(data))
}
\`\`\`

go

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

### 四、controller设计

#### 1. POST请求接收JSON数据

##### (1) 配置

在\`app.conf\`配置文件中设置 \`copyrequestbody = true\`

##### (2) 解析json数据封装道struct结构体

\`\`\`
package controllers

import (
    "fmt"
	"encoding/json"
	"github.com/beego/beego/v2/server/web"
    )

type BaseController struct {
	web.Controller
}

type Response struct {
	Code    int    \`json:"code"\`
	Uuid    string \`json:"uuid"\`
	Message string \`json:"message"\`
}

// @Title SendPhoneCode
// @Description 发送短信接口
// @Param	code,uuid,message		body 	map	true		"状态码"
// @Success 200 {string}
// @Failure 403 body is empty
// @router /Text [post]
func (that *BaseController) Text() {
    var response Response
    data := that.Ctx.Input.RequestBody
	json.Unmarshal(data, &response)
	fmt.Print(string(data))
}
\`\`\`

go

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
*   26
*   27
*   28
*   29
*   30

#### 2. 获取URL及参数的方式

##### (1) path参数

类似\`http://localhost:8080/user/{uid}\`

\`\`\`
uid := that.GetString("uid")
\`\`\`

go

运行

*   1

##### (2) query参数

类似\`/?longitude=1&latitude=2\`

\`\`\`
longitude := that.Ctx.Input.Query("longitude")
latitude := that.Ctx.Input.Query("latitude")
\`\`\`

go

运行

*   1
*   2

##### (3) body参数

\`\`\`
data := that.Ctx.Input.RequestBody
\`\`\`

go

运行

*   1

### 五、Swagger

[Beego中Swagger实现API](https://www.cnblogs.com/liuhui5599/p/14081524.html)

#### 1. 注释编写

##### (1) @Title

这个 API 所表达的含义，是一个文本，空格之后的内容全部解析为 title

##### (2) @Description

这个 API 详细的描述，是一个文本，空格之后的内容全部解析为 Description

##### (3) @Param

​ 参数，表示需要传递到服务器端的参数，有五列参数，使用空格或者 tab 分割，五个分别表示的含义如下

*   参数名
*   参数类型，可以有的值是 formData、query、path、body、header，formData 表示是 post 请求的数据，query 表示带在 url 之后的参数，path 表示请求路径上得参数，header 表示带在 header 信息中得参数，body表示是一个raw数据请求，比如结构体的方式传递。
*   参数类型
*   是否必须
*   注释

##### (4) @Success

成功返回给客户端的信息，三个参数，第一个是 status code。第二个参数是返回的类型，必须使用 {} 包含，第三个是返回的对象或者字符串信息，如果是 {object} 类型，那么 bee 工具在生成 docs 的时候会扫描对应的对象，这里填写的是想对你项目的目录名和对象

##### (5) @Failure

失败返回的信息，包含两个参数，使用空格分隔，第一个表示 status code，第二个表示错误信息

##### (6) @router

路由信息，包含两个参数，使用空格分隔，第一个是请求的路由地址，支持正则和自定义路由，和之前的路由规则一样，第二个参数是支持的请求方法,放在 \`[]\` 之中，如果有多个方法，那么使用 \`,\` 分隔。`,122079419:`### 一、Redis

#### 1. 应用场景

##### (1) 缓存-热点数据

热点数据：经常会被查询，但是不经常被修改或删除的数据

##### (2) 计数器

文章点赞数与阅读数等，因为是单线程操作，所以可以保证不会出错

##### (3) 短信验证码

##### (4) 分布式锁

秒杀系统，防止数据库“爆破”

##### (5) 购物车

##### (6) 限流

限制访问者ip

#### 2. 优点

1.   速度快，因为数据存在内存中，类似于HashMap，HashMap的优势就是查找和操作的时间复杂度都是O(1)
2.   支持丰富数据类型，支持string，list，set，sorted set，hash
3.   支持事务，操作都是原子性，所谓的原子性就是对数据的更改要么全部执行，要么全部不执行
4.   丰富的特性：可用于缓存，消息，按key设置过期时间，过期后将会自动删除

#### 3. 缺点

1.   缓存和数据库双写一致性问题
2.   缓存雪崩问题
3.   缓存击穿问题
4.   缓存的并发竞争问题

#### 4. 数据类型

*   STRING
*   LIST
*   SET
*   HASH
*   ZSET

### 二、使用

#### 1. 配置

在\`app.conf\`内写入

\`\`\`
redis.conn=127.0.0.1:6379
redis.dbNum=0
redis.password=""
\`\`\`

go

运行

*   1
*   2
*   3

#### 2. 导包

[官方文档](https://pkg.go.dev/gopkg.in/redis.v5#section-readme)

\`\`\`
"gopkg.in/redis.v5"
\`\`\`

go

运行

*   1

#### 3. 连接redis

\`\`\`
func createClient(redisHost string, password string, dataBase int) *redis.Client {
	client := redis.NewClient(&redis.Options{
		Addr:     redisHost,
		Password: password,
		DB:       dataBase,
	})

	// 通过 cient.Ping() 来检查是否成功连接到了 redis 服务器
	_, err := client.Ping().Result()
	if err != nil{
		logs.Error("连接失败,",err)
	}

	return client
}
\`\`\`

go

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

#### 4. 封装基本使用

\`\`\`
package utils

import (
	"time"

	"github.com/beego/beego/v2/core/logs"
	"github.com/beego/beego/v2/server/web"
	"gopkg.in/redis.v5"
)

var redisCache *redis.Client

// 创建 redis 客户端
func createClient(redisHost string, password string, dataBase int) *redis.Client {
	client := redis.NewClient(&redis.Options{
		Addr:     redisHost,
		Password: password,
		DB:       dataBase,
	})

	// 通过 cient.Ping() 来检查是否成功连接到了 redis 服务器
	_, err := client.Ping().Result()
	if err != nil{
		logs.Error("连接失败,",err)
	}

	return client
}

func init() {
	redisHost, _ := web.AppConfig.String("redis.conn")
	dataBase, _ := web.AppConfig.Int("redis.dbNum")
	password, _ := web.AppConfig.String("redis.password")
	redisCache = createClient(redisHost, password, dataBase)
}

func SetStr(key, value string, time time.Duration) (err error) {
	err = redisCache.Set(key, value, time).Err()
	if err != nil {
		logs.Error("set key:", key, ",value:", value, err)
	}
	return
}

func GetStr(key string) (value string) {
	v, _ := redisCache.Get(key).Result()
	return v
}

func DelKey(key string) (err error) {
	err = redisCache.Del(key).Err()
	return
}
\`\`\`

go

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

#### 5. 其他使用

请看大佬整理的API：[gopkg-redis](https://blog.csdn.net/aa1215018028/article/details/83309633)`,122144081:`### 一、前言

加载网络图片时，有时候因为一些原因导致加载缓慢。所以可以选择如下方式添加占位图。

### 二、使用

#### 1. 图片占位符

##### (1) FadeInImage

\`\`\`dart
FadeInImage(
  width: 100,
  fit: BoxFit.cover,
  placeholder: NetworkImage("占位图网址"),
  image: NetworkImage("实际渲染图片网址")
)
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6

##### (2) 带圆角的FadeInImage

\`\`\`dart
ClipRRect(
  borderRadius: BorderRadius.circular(200.dp),
  child: FadeInImage(
    placeholder: NetworkImage("占位图网址"),
    image: NetworkImage("实际渲染图片网址")
)
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6

#### 2. Widget占位符

##### (1) Image.frameBuilder属性

四个参数如下：

*   context：构建上下文
*   child：widget子元素
*   frame：如果图片还在加载中的话为null
*   wasSynchronousLoaded：布尔值，图片加载完成后为true

\`\`\`dart
Image.network(
  "实际渲染图片网址",
  errorBuilder: (context, error, stackTrace) {
    return CircularProgressIndicator();
  },
  frameBuilder: (context, child, frame, wasSynchronousLoaded){
    if(wasSynchronousLoaded){
      return child;
    }
    return AnimatedOpacity( /// 淡出效果
      child: child,
      opacity: frame == null ? 0 : 1,
      duration: const Duration(seconds: 2),
      curve: Curves.easeOut,
    );
  }
)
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

##### (2) Image.loadingBuilder属性

四个参数如下：

*   context：构建上下文
*   child：widget子元素
*   loadingProgress：加载进度，里面包含加载信息 
    *   loadingProgress.cumulativeBytesLoaded：已经传输的字节
    *   loadingProgress.expectedTotalBytes：总字节

\`\`\`dart
Image.network(
  "实际渲染图片网址",
  errorBuilder: (context, error, stackTrace) {
    return CircularProgressIndicator();
  },
  loadingBuilder: (context, child, loadingProgress){
    if(loadingProgress == null){
      return child;
    }
    return Container(
      alignment: Alignment.center,
      child: CircularProgressIndicator(
        value: loadingProgress.expectedTotalBytes != null
        ? loadingProgress.cumulativeBytesLoaded /
        loadingProgress.expectedTotalBytes!
        : null,
      ),
    );
  }
)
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

**进度条**

CircularProgressIndicator如下参数：

*   value：进度值， 进度值在0到1.0之间。 如果为空显示动画，非空显示进度
*   backgroundColor：背景颜色
*   valueColor：进度值颜色
*   strokeWidth：进度值宽度，默认4.0`,122167761:`### 一、前言

在正常的开发中，我们经常会用到跨页面事件通知，也就是广播机制。比如需要登录的app，页面会关注用户登陆或注销事件，来进行一些状态更新。这时候就需要一个事件总线，它通常实现订阅者模式，订阅者模式包含发布者和订阅者两种角色，可以通过事件总线来触发事件和监听事件。

### 二、引用

#### event_bus

功能：实现广播功能。

地址：https://pub.dev/packages/event_bus

### 三、使用

> 一般有两种方式：
> 
> 
> 1.   全局变量内实例化eventBus
> 
> 2.   在使用时调用(本次主要讲这种)

#### 1. 创建event_bus.dart文件

\`\`\`dart
import 'package:event_bus/event_bus.dart';

EventBus eventBus = EventBus();
class TestEventBusEvent {
  String test;

  TestEventBusEvent(this.test);
}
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

#### 2. 发布者部分

\`\`\`dart
import 'event_bus.dart.dart';

eventBus.fire(TestEventBusEvent("成功调用")
\`\`\`

运行

*   1
*   2
*   3

#### 3. 订阅者部分

\`\`\`dart
import 'event_bus.dart.dart';

/// 监听单个方法
eventBus.on<TestEventBusEvent>().listen((event) {
  print(event.test);
});

/// 监听所有方法
eventBus.on().listen((event) {
  print(event);
});

/// 取消监听
StreamSubscription testSubscription = eventBus.on<TestEventBusEvent>().listen((event) {
  print(event.test);
});
testSubscription.cancel();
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
*   17`,122252954:`### 一、前言

应用内下载文件时可使用，基于dio的下载文件

### 二、引用

#### dio

功能：网络请求。

地址：https://pub.dev/packages/dio

#### path_provider

功能：提供访问文件系统的插件。

地址：https://pub.dev/packages/path_provider

### 三、使用

> 1.   生成存储文件地址
> 2.   get下载文件及获取下载进度
> 3.   写入文件

\`\`\`dart
import 'dart:io';

import 'package:dio/dio.dart';

import 'package:path_provider/path_provider.dart';

/// 获取app文件地址
Directory storageDir = await getApplicationDocumentsDirectory();
String storagePath = storageDir.path;
File file = new File('$storagePath/世界上有趣的事太多.epub');

if (!file.existsSync()) {
  file.createSync();
}

/// dio使用get下载文件
try{
  var response = await Dio().get(
    "http://ds.addsxz.com/912sjsyqds.epu",
    onReceiveProgress: (num received, num total){ /// 获取下载进度
      double _process = double.parse('\${(received / total).toStringAsFixed(2)}');
      print(_process);
    },
    options: Options(
      responseType: ResponseType.bytes,
      followRedirects: false,
    )
  );
  file.writeAsBytesSync(response.data); /// 写入文件
  return file;
} on DioError catch(e) {
  print("response.statusCode: \${e.type}");
}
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
*   26
*   27
*   28
*   29
*   30
*   31
*   32
*   33`,122299615:`### 一、预览

**预览**

![Image 1: 在这里插入图片描述](csdn-img/0e2aa699ba.gif)

### 二、使用

#### 1. 获取试题

##### (1) 实体

\`\`\`dart
class ExamQuestions {
  int? id;
  int? level;
  String? subject;
  String? title;
  int? right;
  String? a;
  String? b;
  String? c;
  String? d;
  int? addtime;
  int? deltime;
}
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

##### (2) 使用

\`\`\`dart
var myExamQuestions = [ExamQuestions()];

/// 获取笔试题目列表
getUserExamQuestions() async {
  var allQuestions = /// 获取试题接口
  setState(() {
    myExamQuestions = allQuestions;
  });
}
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

#### 2. 倒计时

\`\`\`dart
late Timer _timer;
var showTime = "20分";

/// 格式化时间
renderTime(int value) {
  if (value == 0) {
    return "0秒";
  }
  var min = value ~/ 60;
  var second = value % 60;
  if(min == 0){
    return "$second秒";
  }
  return "$min分$second秒";
}

/// 倒计时
void startCountdownTimer() {
  var countdownTime = 1200;
  const oneSec = const Duration(seconds: 1);
  var callback = (timer) async {
    if (countdownTime == 0) {
      _timer.cancel();
      toastShow("已超时，自动提交笔试考试");
    } else {
      setState(() {
        countdownTime = countdownTime - 1;
        showTime = renderTime(countdownTime);
      });
    }
  };
  _timer = Timer.periodic(oneSec, callback);
}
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
*   26
*   27
*   28
*   29
*   30
*   31
*   32
*   33

#### 3. 检测题目及放弃考试

> 检测完成的题目

\`\`\`dart
/// 检测完成的题目
testCompleteQuestion(){
  var temp = 0;
  selectOptions.forEach((element) {
    if(element != 0){
      temp++;
    }
  });
  setState(() {
    completeQuestion = temp;
  });
}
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

> 放弃考试

\`\`\`dart
/// 放弃考试
_giveUpTheTest(context){
  return
    showDialog<Null>(
    context: context,
    builder: (BuildContext context) {
      return SimpleDialog(
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20.dp),
        ),
        children: <Widget>[
          Get.getWidthBox(MediaQuery.of(context).size.width),
          Column(
            crossAxisAlignment: CrossAxisAlignment.center,
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Get.getHeightBox(20.dp),
              singleTextWeight("请在放弃考试前确认", c_00, 18.dp, fontWeight: FontWeight.bold),
              Get.getHeightBox(40.dp),
              Container(
                width: MediaQuery.of(context).size.width,
                child: Column(
                  children: [
                    Container(
                      height: 0.5.dp,
                      color: c_FF,
                      width: MediaQuery.of(context).size.width,
                    ),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                      children: [
                        GestureDetector(
                          onTap: ()=> Navigator.of(context).pop(),
                          child: singleTextWeight("继续考试", c_00, 18.dp, fontWeight: FontWeight.normal)
                        ),
                        Container(
                          height: 99.5.dp,
                          color: c_FF,
                          width: 0.5.dp,
                        ),
                        GestureDetector(
                          onTap: ()=>Get.close(2),
                          child: singleTextWeight("确认", c_00, 18.dp, fontWeight: FontWeight.normal)
                        ),
                      ],
                    )
                  ],
                ),
              )
            ],
          )
        ],
      );
    },
  );
}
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

#### 4. 总览

\`\`\`dart
import 'dart:async';

/// 第三方
import 'package:get/get.dart';
import 'package:flutter/services.dart';
import 'package:flutter/material.dart';
import 'package:fluttertoast/fluttertoast.dart';

/// 本地资源
import '../../../data/api/subject.dart';
import '../../../data/model/subject.dart';
import '../../../theme/utils/export.dart';
import '../../../utils/widget/common.dart';

class TestPage extends StatefulWidget {
  @override
  _TestPageState createState() => _TestPageState();
}

class _TestPageState extends State<TestPage> {

  var myExamQuestions = [ExamQuestions()];
  PageController _pageController = PageController(initialPage: 0);
  var selectOptions = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0].obs;
  var nowPageSelect = 0;

  late Timer _timer;
  var showTime = "20分";
  /// 已完成的题目
  var completeQuestion = 0;
  /// 按钮名称
  var tableInfo = "下一题";
  /// 当前页
  var page = 0;

  /// 获取笔试题目列表
  getUserExamQuestions() async {
    var allQuestions = await SubjectAPI.getExamQuestionList(8, 10, "少儿歌唱");
    setState(() {
      myExamQuestions = allQuestions;
    });
  }

  /// 格式化时间
  renderTime(int value) {
    if (value == 0) {
      return "0秒";
    }
    var min = value ~/ 60;
    var second = value % 60;
    if(min == 0){
      return "$second秒";
    }
    return "$min分$second秒";
  }

  /// 倒计时
  void startCountdownTimer() {
    var countdownTime = 1200;
    const oneSec = const Duration(seconds: 1);
    var callback = (timer) async {
      if (countdownTime == 0) {
        _timer.cancel();
        /// toast信息
        Fluttertoast.showToast(
            msg: "已超时，自动提交笔试考试",
            toastLength: Toast.LENGTH_SHORT,
            gravity: ToastGravity.CENTER,
            timeInSecForIosWeb: 1,
            fontSize: 16.0
        );
      } else {
        setState(() {
          countdownTime = countdownTime - 1;
          showTime = renderTime(countdownTime);
        });
      }
    };
    _timer = Timer.periodic(oneSec, callback);
  }

  /// 检测完成的题目
  testCompleteQuestion(){
    var temp = 0;
    selectOptions.forEach((element) {
      if(element != 0){
        temp++;
      }
    });
    setState(() {
      completeQuestion = temp;
    });
  }

  @override
  void initState(){
    getUserExamQuestions();
    startCountdownTimer();
    super.initState();
  }

  @override
  void dispose(){
    _timer.cancel();
    super.dispose();
  }

  /// 放弃考试
  _giveUpTheTest(context){
    return
      showDialog<Null>(
        context: context,
        builder: (BuildContext context) {
          return SimpleDialog(
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(20.dp),
            ),
            children: <Widget>[
              Get.getWidthBox(MediaQuery.of(context).size.width),
              Column(
                crossAxisAlignment: CrossAxisAlignment.center,
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Get.getHeightBox(20.dp),
                  singleTextWeight("请在放弃考试前确认", c_00, 18.dp, fontWeight: FontWeight.bold),
                  Get.getHeightBox(40.dp),
                  Container(
                    width: MediaQuery.of(context).size.width,
                    child: Column(
                      children: [
                        Container(
                          height: 0.5.dp,
                          color: c_FF,
                          width: MediaQuery.of(context).size.width,
                        ),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                          children: [
                            GestureDetector(
                                onTap: ()=> Navigator.of(context).pop(),
                                child: singleTextWeight("继续考试", c_00, 18.dp, fontWeight: FontWeight.normal)
                            ),
                            Container(
                              height: 99.5.dp,
                              color: c_FF,
                              width: 0.5.dp,
                            ),
                            GestureDetector(
                              onTap: ()=>Get.close(2),
                              child: singleTextWeight("确认", c_00, 18.dp, fontWeight: FontWeight.normal)
                            ),
                          ],
                        )
                      ],
                    ),
                  )
                ],
              )
            ],
          );
        },
      );
  }

  Widget body1(position){
    return Padding(
      padding: EdgeInsets.only(left: 26.dp, top: 20.dp, right: 26.dp, bottom: 20.dp),
      child: Container(
        decoration: BoxDecoration(
          color: c_FF,
          borderRadius: BorderRadius.all(
            Radius.circular(20.dp),
          ),
        ),
        child: Padding(
          padding: EdgeInsets.only(top: 16.dp),
          child: Column(
            children: [
              singleTextWeight("\${position + 1}. \${myExamQuestions[position].title}", c_00, 18.dp, fontWeight: FontWeight.bold, overflow: TextOverflow.clip),
              Get.getHeightBox(10.dp),
              customerContainer(60.dp, MediaQuery.of(context).size.width, c_FF, 20.dp,
                  body: Row(
                    children: [
                      Image.asset(
                        selectOptions[position] == 1 ? R.imagesCommonRadiusSelectIcon : R.imagesCommonRadiusNoSelectIcon,
                        width: 18.dp,
                        height: 18.dp,
                      ),
                      Get.getWidthBox(10.dp),
                      Expanded(child: singleTextWeight("A  \${myExamQuestions[position].a}", c_00, 16.dp, overflow: TextOverflow.clip))
                    ],
                  ),
                  onTap: ()=>{
                    selectOptions[position] = 1,
                    testCompleteQuestion()
                  },
                  margin: EdgeInsets.only(top: 10.dp, bottom: 10.dp)
              ),
              customerContainer(60.dp, MediaQuery.of(context).size.width, c_FF, 20.dp,
                  body: Row(
                    children: [
                      Image.asset(
                        selectOptions[position] == 2 ? R.imagesCommonRadiusSelectIcon : R.imagesCommonRadiusNoSelectIcon,
                        width: 18.dp,
                        height: 18.dp,
                      ),
                      Get.getWidthBox(10.dp),
                      Expanded(child: singleTextWeight("B  \${myExamQuestions[position].b}", c_00, 16.dp, overflow: TextOverflow.clip))
                    ],
                  ),
                  onTap: ()=>{
                    selectOptions[position] = 2,
                    testCompleteQuestion()
                  },
                  margin: EdgeInsets.only(top: 10.dp, bottom: 10.dp)
              ),
              customerContainer(60.dp, MediaQuery.of(context).size.width, c_FF, 20.dp,
                  body: Row(
                    children: [
                      Image.asset(
                        selectOptions[position] == 3 ? R.imagesCommonRadiusSelectIcon : R.imagesCommonRadiusNoSelectIcon,
                        width: 18.dp,
                        height: 18.dp,
                      ),
                      Get.getWidthBox(10.dp),
                      Expanded(child: singleTextWeight("C  \${myExamQuestions[position].c}", c_00, 16.dp, overflow: TextOverflow.clip))
                    ],
                  ),
                  onTap: ()=>{
                    selectOptions[position] = 3,
                    testCompleteQuestion()
                  },
                  margin: EdgeInsets.only(top: 10.dp, bottom: 10.dp)
              ),
              customerContainer(60.dp, MediaQuery.of(context).size.width, c_FF, 20.dp,
                  body: Row(
                    children: [
                      Image.asset(
                        selectOptions[position] == 4 ? R.imagesCommonRadiusSelectIcon : R.imagesCommonRadiusNoSelectIcon,
                        width: 18.dp,
                        height: 18.dp,
                      ),
                      Get.getWidthBox(10.dp),
                      Expanded(child: singleTextWeight("D  \${myExamQuestions[position].d}", c_00, 16.dp, overflow: TextOverflow.clip))
                    ],
                  ),
                  onTap: ()=>{
                    selectOptions[position] = 4,
                    testCompleteQuestion()
                  },
                  margin: EdgeInsets.only(top: 10.dp, bottom: 10.dp)
              ),
            ],
          ),
        ),
      ),
    );
  }

  /// 主内容
  Widget mainBody(BuildContext context){
    return Column(
      children: [
        safePadding(context, c_FF),
        customerHeader(context, c_FF, "笔试考试", leftContent: GestureDetector(
          onTap: ()=>_giveUpTheTest(context),
          child: Image.asset(
            R.imagesCommonBackIcon,
            width: 24.dp,
            height: 24.dp,
          ),
        )),
        Expanded(
          child: (myExamQuestions.length > 0 && myExamQuestions[0].title != null) ? PageView.builder(
            controller: _pageController,
            physics: NeverScrollableScrollPhysics(),
            itemBuilder: (context, position) => body1(position),
            itemCount: myExamQuestions.length,
            onPageChanged: (index){
            },
          ) : Text(""),
        ),
        Padding(
          padding: EdgeInsets.only(left: 26.dp, top: 10.dp, right: 26.dp, bottom: 10.dp),
          child: Container(
            decoration: BoxDecoration(
              color: c_FF,
              borderRadius: BorderRadius.all(
                Radius.circular(20.dp),
              ),
            ),
            child: Padding(
              padding: EdgeInsets.only(top: 16.dp),
              child: Row(
                children: [
                  singleTextWeight("倒计时:$showTime", c_FDAE2D, 16.dp),
                  Expanded(child: Text("")),
                  singleTextWeight("完成度:$completeQuestion/\${myExamQuestions.length}道题", c_FDAE2D, 16.dp)
                ],
              ),
            ),
          ),
        ),
        customerContainer(46.dp, MediaQuery.of(context).size.width, c_FDAE2D, 10.dp, body: Center(
          child: singleTextWeight("$tableInfo", c_FF, 16.dp),
        ), margin: EdgeInsets.only(bottom: 16.dp, left: 16.dp, right: 16.dp, top: 16.dp),
          onTap: (){
            setState(() {
              page ++;
            });
            if(page == myExamQuestions.length - 1){
              setState((){
                tableInfo = "提交成绩";
              });
            }
            _pageController.jumpToPage(page);
          }
        )
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return customerTheme(false, SystemUiOverlayStyle.dark, mainBody(context), boxDecoration: BoxDecoration(
        color: c_FC
    ), willPop: true);
  }
}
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
*   116
*   117
*   118
*   119
*   120
*   121
*   122
*   123
*   124
*   125
*   126
*   127
*   128
*   129
*   130
*   131
*   132
*   133
*   134
*   135
*   136
*   137
*   138
*   139
*   140
*   141
*   142
*   143
*   144
*   145
*   146
*   147
*   148
*   149
*   150
*   151
*   152
*   153
*   154
*   155
*   156
*   157
*   158
*   159
*   160
*   161
*   162
*   163
*   164
*   165
*   166
*   167
*   168
*   169
*   170
*   171
*   172
*   173
*   174
*   175
*   176
*   177
*   178
*   179
*   180
*   181
*   182
*   183
*   184
*   185
*   186
*   187
*   188
*   189
*   190
*   191
*   192
*   193
*   194
*   195
*   196
*   197
*   198
*   199
*   200
*   201
*   202
*   203
*   204
*   205
*   206
*   207
*   208
*   209
*   210
*   211
*   212
*   213
*   214
*   215
*   216
*   217
*   218
*   219
*   220
*   221
*   222
*   223
*   224
*   225
*   226
*   227
*   228
*   229
*   230
*   231
*   232
*   233
*   234
*   235
*   236
*   237
*   238
*   239
*   240
*   241
*   242
*   243
*   244
*   245
*   246
*   247
*   248
*   249
*   250
*   251
*   252
*   253
*   254
*   255
*   256
*   257
*   258
*   259
*   260
*   261
*   262
*   263
*   264
*   265
*   266
*   267
*   268
*   269
*   270
*   271
*   272
*   273
*   274
*   275
*   276
*   277
*   278
*   279
*   280
*   281
*   282
*   283
*   284
*   285
*   286
*   287
*   288
*   289
*   290
*   291
*   292
*   293
*   294
*   295
*   296
*   297
*   298
*   299
*   300
*   301
*   302
*   303
*   304
*   305
*   306
*   307
*   308
*   309
*   310
*   311
*   312
*   313
*   314
*   315
*   316
*   317
*   318
*   319
*   320
*   321
*   322
*   323
*   324
*   325
*   326
*   327
*   328
*   329`,122302738:`### 一、预览

![Image 1: 在这里插入图片描述](csdn-img/e5a02ba4a6.gif)

### 二、代码

#### 1. 封装方法

> 参考：
> 
> 
> 1.   [Flutter走马灯](https://www.jianshu.com/p/71b7da4adabd)
> 2.   [Flutter生命周期](https://www.cnblogs.com/shsuper/archive/2019/09/26/11593542.html)

\`\`\`dart
import 'dart:async';
import 'package:flutter/material.dart';

class NotablePage extends StatefulWidget {
  Widget child;  // 轮播的内容
  Duration duration;  // 轮播时间
  double stepOffset;  // 偏移量
  double paddingLeft;  // 内容之间的间距

  NotablePage(this.child, this.paddingLeft, this.duration, this.stepOffset);

  @override
  _NotablePageState createState() => _NotablePageState();
}

class _NotablePageState extends State<NotablePage> {

  late ScrollController _controller;  // 执行动画的controller
  late Timer _timer;  // 定时器timer
  double _offset = 0.0;  // 执行动画的偏移量

  @override
  void initState() {
    super.initState();
    _controller = ScrollController(initialScrollOffset: _offset);

    WidgetsBinding widgetsBinding = WidgetsBinding.instance!;
    widgetsBinding.addPostFrameCallback((timeStamp) {
      _controller.animateTo(widget.stepOffset, duration:  widget.duration, curve: Curves.linear);
    });

    _timer = Timer.periodic(widget.duration, (timer) {
      double newOffset = _controller.offset + widget.stepOffset;
      if (newOffset != _offset) {
        _offset = newOffset;
        _controller.animateTo(
          _offset,
          duration: widget.duration, curve: Curves.linear
        );  // 线性曲线动画
      }
    });
  }

  @override
  void dispose() {
    _timer.cancel();
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      physics: NeverScrollableScrollPhysics(),
      scrollDirection: Axis.horizontal,
      controller: _controller,
      itemBuilder: (context, index){
        List<Widget> items = [];
        for (var i = 0; i<=2; i++) {
          Container item = new Container(
            margin: new EdgeInsets.only(right: i != 0 ? 0.0 : widget.paddingLeft),
            child: i != 0 ? null : widget.child,
          );
          items.add(item);
        }
        return Row(children: items,);
      }
    );
  }
}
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

#### 2. 使用

\`\`\`dart
NotablePage(
  new Text("大家好"),
  200.0,
  new Duration(seconds: 2),
  230.0
)
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6`,122308393:`### 一、前言

下载大文件时，不想等待，既可以选择取消下载。预览如下：

![Image 1: 在这里插入图片描述](csdn-img/3545307ae9.gif)

### 二、引用

#### dio

功能：网络请求。

地址：https://pub.dev/packages/dio

### 三、使用

> 如下功能：
> 
> 
> 1.   下载进度条
> 2.   取消下载
> 3.   拦截器

#### 1. 拦截器

\`\`\`dart
dio.interceptors.add(InterceptorsWrapper(
  onRequest: (RequestOptions requestOptions, RequestInterceptorHandler handler){
    print("请求之前");
    handler.next(requestOptions);
  }, onResponse: (Response<dynamic> response, ResponseInterceptorHandler handler){
    print("响应之前");
    handler.next(response);
  }, onError: (DioError error, ErrorInterceptorHandler handler){
    print("错误之前");
    setState(() {
      _process = 0.0;
    });
    handler.next(error);
  }
));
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

#### 2. 使用

\`\`\`dart
import 'package:dio/dio.dart';
/// 第三方
import 'package:get/get.dart' hide Response;
import 'package:flutter/services.dart';
import 'package:flutter/material.dart';

/// 本地资源
import '../../theme/utils/export.dart';
import '../../utils/widget/common.dart';

class Test extends StatefulWidget {
  @override
  _TestState createState() => _TestState();
}

class _TestState extends State<Test> {

  var _process = 0.0;

  late CancelToken token;

  /// 主内容
  Widget mainBody(BuildContext context){
    return Column(
      children: [
        safePadding(context, c_FF),
        customerHeader(context, c_FF, "Dio取消请求", leftContent: GestureDetector(
          onTap: ()=>Get.back(),
          child: Image.asset(
            R.imagesCommonBackIcon,
            width: 24.dp,
            height: 24.dp,
          ),
        )),
        Get.getHeightBox(20.dp),
        GestureDetector(
          onTap: () async {
            /// dio使用get下载文件
            try{
              token = CancelToken();
              Dio dio = new Dio();
              /// dio拦截器部分--开始
              dio.interceptors.add(InterceptorsWrapper(
                onRequest: (RequestOptions requestOptions, RequestInterceptorHandler handler){
                  print("请求之前");
                  handler.next(requestOptions);
                }, onResponse: (Response<dynamic> response, ResponseInterceptorHandler handler){
                  print("响应之前");
                  handler.next(response);
                }, onError: (DioError error, ErrorInterceptorHandler handler){
                print("错误之前");
                setState(() {
                  _process = 0.0;
                });
                handler.next(error);
              }
              ));
              /// dio拦截器部分--结束
              var response = await dio.get(
                  "https://pic.netbian.com/uploads/allimg/180826/113958-153525479855be.",
                  cancelToken: token,
                  onReceiveProgress: (num received, num total){ /// 获取下载进度
                    setState(() {
                      _process = double.parse('\${(received / total).toStringAsFixed(2)}');
                    });
                  },
                  options: Options(
                    responseType: ResponseType.bytes,
                    followRedirects: false,
                  )
              );
              print(response);
            } on DioError catch(e) {
              print("response.statusCode: \${e.type}");
            }
          },
          child: Text("请求数据"),
        ),
        Get.getHeightBox(20.dp),
        CircularProgressIndicator(
          value: _process,
        ),
        Get.getHeightBox(20.dp),
        Text("下载进度：\${_process*100}%"),
        Get.getHeightBox(20.dp),
        GestureDetector(
          onTap: ()=>{
            token.cancel()
          },
          child: Text("取消请求"),
        ),
        Get.getHeightBox(20.dp),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return customerTheme(false, SystemUiOverlayStyle.dark, mainBody(context), boxDecoration: BoxDecoration(
        color: c_FC
    ), willPop: true);
  }
}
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
*   104`,122342977:`#### 一、效果图

![Image 1: 在这里插入图片描述](csdn-img/64de974b5c.png)

#### 二、命令

\`\`\`shell
pip install xlrd
pip install requests
\`\`\`

*   1
*   2

#### 三、思路

1.   从网址获取数据
2.   搜索相关字段
3.   写入Excel文档

#### 四、具体代码实现

\`\`\`python
import json
import re
import requests
import datetime
import xlwt

today = datetime.date.today().strftime('%Y%m%d')

def crawl_dxy_data():
    """
    爬取丁香园实时统计数据
    """
    response = requests.get('https://ncov.dxy.cn/ncovh5/view/pneumonia')  # 发送get请求

    url_text = response.content.decode()  # 获取响应的html页面
    url_content = re.search(r'window.getAreaStat = (.*?)}]}catch',   # re.search()用于扫描字符串以查找正则表达式模式产生匹配项的第一个位置，然后返回相应的match对象
                            url_text, re.S)                         # 在字符串a中，包含换行符\\n，这种情况下：如果不适用re.S参数，则只在每一行内进行匹配，如果一行没有，就换下一行重新开始匹配
    texts = url_content.group()  # 获取匹配正则表达式的整体结果
    content = texts.replace('window.getAreaStat = ', '').replace('}catch', '')  # 去除多余字符
    work_book = xlwt.Workbook(encoding="utf-8")
    work_sheet = work_book.add_sheet('疫情', cell_overwrite_ok=True)
    col = ('省份', '简称', '现存确诊', '累计确诊', '死亡', '治愈')
    for i in range(0, 6):
        work_sheet.write(0, i, col[i])
    json_data = json.loads(content)
    for index, value in enumerate(json_data):
        work_sheet.write(index+1, 0, value['provinceName'])
        work_sheet.write(index+1, 1, value['provinceShortName'])
        work_sheet.write(index+1, 2, value['currentConfirmedCount'])
        work_sheet.write(index+1, 3, value['confirmedCount'])
        work_sheet.write(index+1, 4, value['suspectedCount'])
        work_sheet.write(index+1, 5, value['curedCount'])
    with open(r'data/' + today + '.json', 'w', encoding='UTF-8') as f:
        json.dump(json_data, f, ensure_ascii=False)
    work_book.save(r'data/' + today + '.xls')

crawl_dxy_data()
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
*   37`,122369436:`### 一、效果图

#### 1 原图

![Image 1: 在这里插入图片描述](csdn-img/4568dba194.png)

#### 2 修改后

![Image 2: 在这里插入图片描述](csdn-img/1d4359f35f.png)

### 二、解决

> 出现如上原因是由于蓝色边框导致的覆盖不全，所以只需要把蓝色容器边框去掉即可

#### 1 例子

\`\`\`dart
Container(
  width: 100.0,
  height: 100.0,
  color: Colors.red,
),
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5

#### 2 修改

\`\`\`dart
Container(
  width: 100.0,
  height: 100.0,
  decoration: BoxDecoration(
    color: c_FF,
    border: Border.all(
      color: Colors.red,
      width: 0.0,
    ),
  ),
)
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
*   11`};export{n as default};

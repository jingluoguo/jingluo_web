const n={119614329:`### 一、开发前准备

#### 1. 使flutter支持web

\`flutter config --enable-web\`

\`flutter create .\`

> 如果不执行第二个指令，会提示"Missing index.html."

#### 2. 检查配置

\`flutter doctor\`

![Image 1: 在这里插入图片描述](csdn-img/05bb346e94.png)

#### 3. 新建项目

和正常flutter项目一样

#### 4. 在浏览器中调式

\`flutter run -d chrome\`

#### 5. 编译web端

\`flutter build web\`

#### 6. 运行

编译完成后, 进入web目录: ** 项目根目录/build/web** , 运行服务\`python -m http.server 8000\``,119614712:`#### 1. url_launcher（Null safety）

##### （1）描述：调用外部URL，支持网址、邮件、短信、电话

##### （2）适合平台：ANDRIOD、IOS、LINUX、MACOS、WEB、WINDOWS

##### （3）地址：https://pub.dev/packages/url_launcher

##### （4）补充：

*   IOS：在\`info.plist\`内添加如下内容

\`\`\`json
<key>LSApplicationQueriesSchemes</key>
<array>
  <string>https</string>
  <string>http</string>
</array>
\`\`\`

*   1
*   2
*   3
*   4
*   5

*   Android：在\`AndroidManifest.xml\`内添加如下内容

\`\`\`xml
<queries>
  <!-- If your app opens https URLs -->
  <intent>
    <action android:name="android.intent.action.VIEW" />
    <data android:scheme="https" />
  </intent>
  <!-- If your app makes calls -->
  <intent>
    <action android:name="android.intent.action.DIAL" />
    <data android:scheme="tel" />
  </intent>
  <!-- If your app emails -->
  <intent>
    <action android:name="android.intent.action.SEND" />
    <data android:mimeType="*/*" />
  </intent>
</queries>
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

##### （5）使用

a. 跳转URL

\`\`\`json
http:<URL> , https:<URL>, e.g. http://flutter.dev
\`\`\`

*   1

\`\`\`dart
var url = "http://www.baidu.com";
if (await canLaunch(url)) {
  await launch(url);
} else {
  throw 'Could not launch $url';
}
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6

b. 跳转到邮件(若无邮箱则无效)

\`\`\`json
mailto:<email address>?subject=<subject>&body=<body>\`, e.g. \`mailto:smith@example.org?subject=News&body=New%20plugin
\`\`\`

*   1

\`\`\`dart
String? encodeQueryParameters(Map<String, String> params) {
  return params.entries
      .map((e) => '\${Uri.encodeComponent(e.key)}=\${Uri.encodeComponent(e.value)}')
      .join('&');
}

final Uri emailLaunchUri = Uri(
  scheme: 'mailto',
  path: 'smith@example.com',
  query: encodeQueryParameters(<String, String>{
    'subject': 'Example Subject & Symbols are allowed!'
  }),
);

launch(emailLaunchUri.toString())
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

c. 拨打电话(若无拨号功能则无效)

\`\`\`json
tel:<phone number>, e.g. tel:+1 555 010 999
\`\`\`

*   1

d. 发送短信(若无短信功能则无效)

\`\`\`json
sms:<phone number>, e.g. sms:5550101234
\`\`\`

*   1`,119645282:`### 一、依赖与预览

*   get: 4.1.4

**预览**  
![Image 1: 在这里插入图片描述](csdn-img/da46ada4de.gif)

### 二、使用

#### 1. 在\`main.dart\`内配置

\`\`\`dart
Widget build(BuildContext context) {
    return GetMaterialApp(
      title: "GUGU国际社交",
      debugShowCheckedModeBanner: false,
      enableLog: true,
      logWriterCallback: Logger.write,
      initialRoute: AppPages.INITIAL,
      getPages: AppPages.pages,
      locale: TranslationService.locale, /// 设备当前语言
      fallbackLocale: TranslationService.fallbackLocale, /// 默认语言
      translations: TranslationService(), /// 翻译服务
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

#### 2. 配置\`TranslationService\`方法

> translation_service.dart

\`\`\`dart
/// 第三方
import 'package:get/get.dart';
import 'package:flutter/material.dart';

/// 本地资源
import 'zh_Hans.dart';
import 'zh_HK.dart';
import 'en_US.dart';

class TranslationService extends Translations {
  static Locale? get locale => Get.deviceLocale; /// 对应：ui.window.locale
  static final fallbackLocale = Locale('zh', ''); /// 第一个参数为大分类，第二个为小分类，可不填
  @override
  Map<String, Map<String, String>> get keys => {
    'en': en_US,
    'zh': zh_Hans,
    'zh_HK': zh_HK,
    'zh_Hans_US': zh_HK,
    'zh_TW': zh_HK,
    'zh_MO': zh_HK,
  };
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

> zh_Hans.dart(中文简体)

\`\`\`json
const Map<String, String> zh_Hans = {
  'InternationalSocial': '国际社交',
};
\`\`\`

*   1
*   2
*   3

> zh_HK.dart(中文繁体)

\`\`\`json
const Map<String, String> zh_HK = {
  'InternationalSocial': '國際交友',
};
\`\`\`

*   1
*   2
*   3

> en_US.dart

\`\`\`json
const Map<String, String> en_US = {
  'InternationalSocial': 'International Social',
};
\`\`\`

*   1
*   2
*   3

#### 3. 使用

\`\`\`dart
GestureDetector(
  onTap: (){
    var locale = Locale("zh", "HK");
    Get.updateLocale(locale); /// 看了下源码，是需要先修改ui.window.locale，再刷新APP页面
  },
  child: Text(
    "InternationalSocial".tr,
  ),
);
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

附录：  
[1. 各个国家语言代码](http://www.lingoes.cn/zh/translator/langcode.htm)`,119649429:`#### 2. [sensors_plus（Null safety）](https://pub.dev/packages/sensors_plus)

![Image 1: 在这里插入图片描述](csdn-img/fba2bf32cb.gif)

##### （1）描述：获取设备的速度、重力感应来判断设备状态

##### （2）适合平台：ANDRIOD、IOS、WEB

##### （3）补充：主要说明\`AccelerometerEvent\`

*   \`AccelerometerEvent\`：描述设备的速度，包括重力的影响。可用来判断设备是否正在向特定方向移动
*   \`UserAccelerometerEvent\`：描述设备的速度，但不包括重力。通常被认为是用户对设备的影响
*   \`GyroscopeEvent\`：描述设备的旋转

##### （4）使用

\`\`\`dart
import 'package:sensors_plus/sensors_plus.dart';

accelerometerEvents.listen((AccelerometerEvent event) {
  print(event);
});
// [AccelerometerEvent (x: 0.0, y: 9.8, z: 0.0)]

userAccelerometerEvents.listen((UserAccelerometerEvent event) {
  print(event);
});
// [UserAccelerometerEvent (x: 0.0, y: 0.0, z: 0.0)]

gyroscopeEvents.listen((GyroscopeEvent event) {
  print(event);
});
// [GyroscopeEvent (x: 0.0, y: 0.0, z: 0.0)]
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

##### （5）实现逻辑

**分析**：首先使用全局key获取紫色边框（容器）的坐标，之后根据重力感应来不断修改加号图标的位置。

\`\`\`dart
AccelerometerEvent? acceleration;
late Timer _timer;
/// 容器的key
GlobalKey containerKey = GlobalKey();
/// 容器的xy界限
late RenderBox containerRenderBox;
var containerOffset;
var containerLeftX = 0.0, containerRightX = 0.0, containerTopY = 0.0, containerBottomY = 0.0;

/// 加号的key
GlobalKey anchorKey = GlobalKey();
/// 加号的xy界限
late RenderBox anchorRenderBox;
var anchorOffset;
var anchorLeftX = 0.0, anchorRightX = 0.0, anchorTopY = 0.0, anchorBottomY = 0.0;
/// 加号偏移量
var dx = 0.0.obs , dy = 0.0.obs; /// GETx特性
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

> 加号组件部分代码

\`\`\`dart
Obx(()=>Transform.translate(
  key: anchorKey,
  offset: Offset(dx.value, 0), /// 线上环境不需要dy操作，所以去掉了，可以加上即可使用
  child: Image.asset(
    R.imagesPlanIconAdd,
    width: 52.dp,
  )
))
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

> 容器组件部分代码

\`\`\`dart
/// 容器是由白色Container覆盖到紫色Container，形成的环状，所以要把key放在白色Container上
Container(
  key: controller.containerKey,
  decoration: BoxDecoration(
    color: c_FF,
    borderRadius: BorderRadius.all(
      Radius.circular(30.0),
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

假设**容器**和**加号图标**都已经绑定相应的key。

\`\`\`dart
accelerometerEvents.listen((AccelerometerEvent event) {
  acceleration = event;
});

_timer = Timer.periodic(const Duration(milliseconds: 10), (_) {
  /// 该段方法主要是获取容器的边界坐标
  if(containerOffset == null && containerKey.currentContext != null){ /// 当首次进页面的时候会出现空值的现象，所以不做操作
    containerRenderBox = containerKey.currentContext!.findRenderObject() as RenderBox;
    containerOffset =  containerRenderBox.localToGlobal(Offset.zero);

    containerLeftX = containerOffset?.dx;
    containerRightX = containerOffset?.dx + containerRenderBox.size.width;
    containerTopY = containerOffset?.dy;
    containerBottomY = containerOffset?.dy + containerRenderBox.size.height;
  }

  /// 该段方法主要是获取加号的边界坐标
  if(anchorOffset == null && anchorKey.currentContext != null){
    anchorRenderBox = anchorKey.currentContext!.findRenderObject() as RenderBox;
    anchorOffset =  anchorRenderBox.localToGlobal(Offset.zero);

    anchorLeftX = anchorOffset?.dx;
    anchorRightX = anchorOffset?.dx + anchorRenderBox.size.width;
    anchorTopY = anchorOffset?.dy;
    anchorBottomY = anchorOffset?.dy + anchorRenderBox.size.height;
  }

  /// 刷新加号位置
  if(acceleration != null && containerOffset != null && anchorOffset != null){
    var dxNow = acceleration!.x.abs() < 1.0
      ? dx.value : ((anchorLeftX + (dx.value - acceleration!.x)) > containerLeftX) && (anchorRightX + (dx.value - acceleration!.x)) < containerRightX ? dx.value - acceleration!.x : dx.value;
    var dyNow = acceleration!.y.abs() < 1.0
      ? dy.value : ((anchorTopY + (dy.value + acceleration!.y)) > containerTopY) && (anchorBottomY + (dy.value + acceleration!.y)) < containerBottomY ? dy.value + acceleration!.y : dy.value;
    dx.value = dxNow;
    dy.value = dyNow;
  }
});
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

⚠️：因为我使用的GETx状态管理框架，所以当在容器外包裹成\`Obx(()=>Container())\`即可自动刷新。如果不使用，则需要\`setState(() {})\`刷新组件。`,119871894:`### 一、依赖与预览

*   get: 4.1.4
*   video_player: ^2.1.1 /// 播放视频
*   emoji_picker_flutter: ^1.0.5 /// 表情库
*   flutter_keyboard_visibility: ^5.0.3 /// 监听键盘弹起

> 有关IM相关的请看[《Flutter融云接入部分》](https://editor.csdn.net/md/?articleId=119543907)

**预览**

![Image 1: 在这里插入图片描述](csdn-img/95aba8ebba.gif)

### 二、使用

*   _messageText：TextEditingController()类型

#### 1. 表情部分展示

\`\`\`dart
import 'package:emoji_picker_flutter/emoji_picker_flutter.dart';

///选中表情
_onEmojiSelected(Emoji emoji) {
  _messageText
    ..text += emoji.emoji
    ..selection = TextSelection.fromPosition(
    TextPosition(offset: _messageText.text.length));
}

///表情删除按钮
_onBackspacePressed() {
  _messageText
    ..text = _messageText.text.characters.skipLast(1).toString()
    ..selection = TextSelection.fromPosition(
    TextPosition(offset: _messageText.text.length));
}

EmojiPicker(
  onEmojiSelected: (Category category, Emoji emoji) {
    /// 当表情被选择后自定义方法操作
    _onEmojiSelected(emoji);
  },
  onBackspacePressed: _onBackspacePressed,
  config: const Config(
    columns: 7,
    emojiSizeMax: 25.0,
    verticalSpacing: 0,
    horizontalSpacing: 0,
    initCategory: Category.RECENT,
    bgColor: Color(0xFFF2F2F2),
    indicatorColor: Color(0xff65DAC5),
    iconColor: Colors.orange,
    iconColorSelected: Color(0xff65DAC5),
    progressIndicatorColor: Color(0xff65DAC5),
    backspaceColor: Color(0xff65DAC5),
    showRecentsTab: true,
    recentsLimit: 28,
    noRecentsText: 'No Recents',
    noRecentsStyle:
    TextStyle(fontSize: 20, color: Colors.black26),
    categoryIcons: CategoryIcons(),
    buttonMode: ButtonMode.MATERIAL)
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

#### 2. 初始化背景视频

\`\`\`dart
import 'package:video_player/video_player.dart';

late VideoPlayerController _controller; //背景视频播放控制器

@override
void initState() {
  ///初始化视频播放
  _controller = VideoPlayerController.network(
    'https://gugu-1300042725.cos.ap-shanghai.myqcloud.com/0_szDjEDn.mp4');
  _controller.addListener(() {
    setState(() {});
  });
  _controller.setVolume(0);
  _controller.setLooping(true);
  _controller.initialize().then((_) => setState(() {}));
  _controller.play();

  super.initState();
}

@override
void dispose() {
  _controller.dispose(); //移除监听
  super.dispose();
}

@override
Widget build(BuildContext context) {
  return AnnotatedRegion<SystemUiOverlayStyle>(
    value: SystemUiOverlayStyle.light,
    child: child: Stack(
      fit: StackFit.expand,
      children: [
        _controller.value.isInitialized /// 判断是否已经初始化，如果初始化，则加载，否则显示备用图片
        ? Transform.scale(
          scale: _controller.value.aspectRatio /
          MediaQuery.of(context).size.aspectRatio,
          child: Center(
            child: AspectRatio(
              aspectRatio: _controller.value.aspectRatio,
              child: VideoPlayer(_controller),
            ),
          ),
        )
        : Image.asset(R.imagesHealingIconBackground),
      ],
    ),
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

#### 3. 直接贴源码

> bubble.dart

\`\`\`dart
import 'package:flutter/material.dart';

const _ArrowWidth = 7.0;    //箭头宽度
const _ArrowHeight = 10.0;  //箭头高度
const _MinHeight = 32.0;    //内容最小高度
const _MinWidth = 50.0;     //内容最小宽度

class Bubble extends StatelessWidget {
  final BubbleDirection direction;
  final Radius? borderRadius;
  final Widget? child;
  final BoxDecoration? decoration;
  final Color? color;
  final _left;
  final _right;
  final EdgeInsetsGeometry? padding;
  final EdgeInsetsGeometry? margin;
  final BoxConstraints? constraints;
  final double? width;
  final double? height;
  final Alignment? alignment;
  const Bubble(
      {Key? key,
        this.direction = BubbleDirection.left,
        this.borderRadius,
        this.child, this.decoration, this.color, this.padding, this.margin, this.constraints, this.width, this.height, this.alignment})
      : _left = direction == BubbleDirection.left ? _ArrowWidth : 0.0,
        _right = direction == BubbleDirection.right ? _ArrowWidth : 0.0,
        super(key: key);

  @override
  Widget build(BuildContext context) {
    return ClipPath(
      clipper:
      _BubbleClipper(direction, this.borderRadius ?? Radius.circular(5.0)),
      child: Container(
        alignment: this.alignment,
        width: this.width,
        height: this.height,
        constraints: (this.constraints??BoxConstraints()).copyWith(minHeight: _MinHeight,minWidth: _MinWidth),
        margin: this.margin,
        decoration: this.decoration,
        color: this.color,
        padding: EdgeInsets.fromLTRB(this._left, 0.0, this._right, 0.0).add(this.padding??EdgeInsets.fromLTRB(7.0, 5.0, 7.0, 5.0)),
        child: this.child,
      ),
    );
  }
}

///方向
enum BubbleDirection { left, right }

class _BubbleClipper extends CustomClipper<Path> {
  final BubbleDirection direction;
  final Radius radius;
  _BubbleClipper(this.direction, this.radius);

  @override
  Path getClip(Size size) {
    final path = Path();
    final path2 = Path();
    final centerPoint = (size.height / 2).clamp(_MinHeight/2, _MinHeight/2);
    print(centerPoint);
    if (this.direction == BubbleDirection.left) {
      //绘制左边三角形
      path.moveTo(0, centerPoint);
      path.lineTo(_ArrowWidth, centerPoint - _ArrowHeight/2);
      path.lineTo(_ArrowWidth, centerPoint + _ArrowHeight/2);
      path.close();
      //绘制矩形
      path2.addRRect(RRect.fromRectAndRadius(
          Rect.fromLTWH(_ArrowWidth, 0, (size.width - _ArrowWidth), size.height), this.radius));
      //合并
      path.addPath(path2, Offset(0, 0));
    } else {
      //绘制右边三角形
      path.moveTo(size.width, centerPoint);
      path.lineTo(size.width - _ArrowWidth, centerPoint - _ArrowHeight/2);
      path.lineTo(size.width - _ArrowWidth, centerPoint + _ArrowHeight/2);
      path.close();
      //绘制矩形
      path2.addRRect(RRect.fromRectAndRadius(
          Rect.fromLTWH(0, 0, (size.width - _ArrowWidth), size.height), this.radius));
      //合并
      path.addPath(path2, Offset(0, 0));
    }
    return path;
  }

  @override
  bool shouldReclip(CustomClipper<Path> oldClipper) {
    return false;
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

> test.dart

\`\`\`dart
/// 原生
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

/// 第三方
import 'package:get/get.dart';
import 'package:video_player/video_player.dart';
import 'package:flutter_easyrefresh/easy_refresh.dart';
import 'package:emoji_picker_flutter/emoji_picker_flutter.dart';
import 'package:flutter_keyboard_visibility/flutter_keyboard_visibility.dart';

///本地
import '../../../theme/utils/export.dart'; /// 主要是十六进制色制、自适应大小、静态图片
import '../../../utils/widget/bubble.dart'; /// 聊天气泡

//气球聊天详情页
// ignore: must_be_immutable
class TestChatPage extends StatefulWidget {
  TestChatPage();

  @override
  _TestChatPageState createState() => _TestChatPageState();
}

class _TestChatPageState extends State<TestChatPage> {

  /// 用户头像
  Widget userAvatar(img, size){
    return Padding(
      padding: EdgeInsets.all(10.dp),
      child: (img == null || img == "")
          ? Image.asset(
        R.imagesMineIconAvatar,
        height: size,
      )
          : CircleAvatar(
        radius: size/2,
        backgroundImage: NetworkImage(img),
      ),
    );
  }

  /// 通用简单text格式
  singleTextWeight(text, color, fontSize){
    return Text(
      text,
      style: TextStyle(
          color: color,
          fontSize: fontSize
      ),
      overflow: TextOverflow.ellipsis,
    );
  }

  /// 通用获取安全顶部距离
  Widget safePadding(BuildContext context, color){
    return Container(
      height: MediaQuery.of(context).padding.top,
      color: color,
    );
  }

  /// 隐藏键盘
  void hideKeyboard(BuildContext context){
    FocusScopeNode currentFocus = FocusScope.of(context);
    if (!currentFocus.hasPrimaryFocus && currentFocus.focusedChild != null) {
      FocusManager.instance.primaryFocus!.unfocus();
    }
  }

  ScrollController scrollController = ScrollController();

  /// 消息列表
  var _messageList = Rx<List<Map<dynamic, dynamic>>>([Map()]);
  /// 判断是否首次进入页面
  var firstCome = true.obs;

  /// 输入框焦点
  FocusNode focusNode = new FocusNode();

  late VideoPlayerController _controller; //背景视频播放控制器

  var _visZhifeiji = true.obs; //发送按钮隐藏和显示
  bool _isText = true; //true文本输入  false语言输入
  final TextEditingController _messageText = new TextEditingController(); //需要初始化的时候赋值用
  bool emojiShowing = false; /// 是否显示表情
  bool keyboardShowing = false; /// 是否显示键盘

  /// 获取用户历史消息
  getHistoryMessages() async {
    _messageList.value = [
      {"messageDirection": 1, "content": "还好"},
      {"messageDirection": 2, "content": "最近还好吗？"},
      {"messageDirection": 1, "content": "是啊"},
    ];
  }

  @override
  void initState() {
    ///初始化视频播放
    _controller = VideoPlayerController.network(
        'https://gugu-1300042725.cos.ap-shanghai.myqcloud.com/0_szDjEDn.mp4');
    _controller.addListener(() {
      setState(() {});
    });
    _controller.setVolume(0);
    _controller.setLooping(true);
    _controller.initialize().then((_) => setState(() {}));
    _controller.play();

    getHistoryMessages();
    focusNode.addListener(() {
      if(focusNode.hasFocus){
        keyboardShowing = true;
        if(emojiShowing){
          setState(() {
            emojiShowing = !emojiShowing;
          });
        }
      } else {
        keyboardShowing = false;
      }
    });

    super.initState();
  }

  ///选中表情
  _onEmojiSelected(Emoji emoji) {
    _visZhifeiji.value = false;
    _messageText
      ..text += emoji.emoji
      ..selection = TextSelection.fromPosition(
          TextPosition(offset: _messageText.text.length));
  }

  ///表情删除按钮
  _onBackspacePressed() {
    _messageText
      ..text = _messageText.text.characters.skipLast(1).toString()
      ..selection = TextSelection.fromPosition(
          TextPosition(offset: _messageText.text.length));
    if(_messageText.text.length == 0){
      _visZhifeiji.value = true;
    }
  }

  @override
  void dispose() {
    _controller.dispose(); //移除监听
    scrollController.dispose();
    super.dispose();
  }

  /// 头部 Banner
  Widget _buildHeader(context) {
    return Container(
      color: Colors.transparent,
      width: double.infinity,
      height: 30.dp,
      child: Padding(
        padding: EdgeInsets.only(left: 10.dp, right: 10.dp),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Container(
              width: MediaQuery.of(context).size.width/4,
              child: Row(
                children: [
                  GestureDetector(
                    child: Image.asset(
                      R.imagesMineIconBack,
                      width: 18.dp,
                      height: 18.dp,
                      color: c_FF,
                    ),
                    onTap: ()=>Get.back(),
                  ),
                  Expanded(child: Text("")),
                ],
              ),
            ),
            Container(
              width: MediaQuery.of(context).size.width/4,
              child: Center(
                child: singleTextWeight("Jaycee", c_FF, 16.dp),
              ),
            ),
            Container(
              width: MediaQuery.of(context).size.width/4,
              child: Text(""),
            ),
          ],
        ),
      ),
    );
  }

  /// 渲染聊天内容
  next(_messageRealList, index){
    return Row(
      children: [
        _messageRealList[index]['messageDirection'] == 1 ? Expanded(child: Text("")) : userAvatar("https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fc-ssl.duitang.com%2Fuploads%2Fitem%2F202005%2F06%2F20200506110929_iajqi.jpg&refer=http%3A%2F%2Fc-ssl.duitang.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=jpeg?sec=1631409536&t=03cad8232b224d6a7ff11f58ff2be920", 58.dp),
        GestureDetector(
          onTap: ()=>{
          },
          child: Container(
            constraints: BoxConstraints(
                maxWidth: MediaQuery.of(context).size.width - 128.dp
            ),
            child: Bubble(
                direction: _messageRealList[index]['messageDirection'] == 1 ? BubbleDirection.right : BubbleDirection.left,
                color: c_FF95B5,
                child: Text(
                  "\${_messageRealList[index]['content']}",
                  style: TextStyle(
                      color: c_00,
                      fontSize: 18.dp
                  ),
                )
            ),
          ),
        ),
        _messageRealList[index]['messageDirection'] != 1 ? Expanded(child: Text("")) : userAvatar("https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fup.enterdesk.com%2Fedpic%2Fc8%2Fdd%2Fb9%2Fc8ddb934a69d90216f1b406cf3975475.jpg&refer=http%3A%2F%2Fup.enterdesk.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=jpeg?sec=1631409536&t=17150dcec9e325456525160928d384f7", 58.dp),
      ],
    );
  }

  /// 渲染聊天部分
  Widget _chatList(BuildContext context){
    List<Map<dynamic, dynamic>> _messageRealList = _messageList.value.reversed.toList();
    if(scrollController.hasClients && firstCome.value && scrollController.position.maxScrollExtent != 0.0){
      scrollController.jumpTo(scrollController.position.maxScrollExtent);
      firstCome.value = false;
    }
    return Column(
      children: [
        safePadding(context, Colors.transparent),
        _buildHeader(context),
        Container(
          height: 80.dp,
          width: MediaQuery.of(context).size.width - 40.dp,
          decoration: BoxDecoration(
              color: c_FF.withOpacity(0.6),
              borderRadius: BorderRadius.circular(20.dp)
          ),
          child: Center(
            child: singleTextWeight("好久不见", c_FF, 16.dp),
          ),
        ),
        Expanded(child: _messageList.value.length > 0 ? EasyRefresh.custom(
            scrollController: scrollController,
            header: ClassicalHeader(),
            onRefresh: () async {
              /// 加载更多消息方法
            },
            slivers: [
              SliverGrid(
                delegate: SliverChildBuilderDelegate(
                      (context, index) => next(_messageRealList, index),
                  childCount: _messageList.value.length,
                ),
                gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: 1,
                  mainAxisSpacing: 10.dp,
                  crossAxisSpacing: 10.dp,
                  childAspectRatio: 312.dp / 60.dp,
                ),
              )
            ]
        ) : Text(""),),
        ///输入键盘
        Container(
          color: Color(0x0dffffff),
          margin: EdgeInsets.fromLTRB(0, 5, 0, 10),
          height: 60.dp,
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              InkWell(
                child: Container(
                  margin: EdgeInsets.fromLTRB(8, 0, 13, 0),
                  width: 34.dp,
                  height: 34.dp,
                  child: _isText
                      ? Image.asset(R.imagesChatButtonVoice)
                      : Image.asset(R.imagesChatButtonKeyboard),
                ),
                // onTap: () {
                //   if (this._isText) {
                //     this._isText = false;
                //     this.emojiShowing = false;
                //     this._visZhifeiji = true;
                //   } else {
                //     this._isText = true;
                //   }
                // },
              ),
              Expanded(
                flex: 1,
                child: _isText
                    ? TextFormField(
                  focusNode: focusNode,
                  controller: _messageText,
                  style: const TextStyle(
                      fontSize: 18, color: Colors.white),
                  decoration: InputDecoration(
                      hintText: '请输入',
                      hintStyle: TextStyle(
                          fontSize: 18, color: Color(0x80ffffff))),
                  onChanged: (value) {
                    if (value.isEmpty) {
                      _visZhifeiji.value = true;
                    } else {
                      _visZhifeiji.value = false;
                    }
                  },
                ) : Text("data"),
              ),
              InkWell(
                child: Container(
                  margin: EdgeInsets.fromLTRB(8, 0, 6, 0),
                  width: 30.dp,
                  height: 30.dp,
                  child: Image.asset(R.imagesChatButtonEmoji),
                ),
                onTap: () {
                  hideKeyboard(context);
                  Future.delayed(Duration(milliseconds: 10), (){
                    setState(() {
                      emojiShowing = !emojiShowing;
                    });
                    if(emojiShowing){
                      scrollController.jumpTo(scrollController.position.maxScrollExtent+250.dp);
                    }
                  });
                },
              ),
              InkWell(
                child: Container(
                  margin: EdgeInsets.fromLTRB(6, 0, 15, 0),
                  width: 34.dp,
                  height: 34.dp,
                  child: Image.asset(R.imagesChatButtonAdd),
                ),
                // onTap:(){
                // _onImageButtonPressed(ImageSource.camera, context: context);//打开相机
                // }
              ),
              Obx(()=>Offstage(
                offstage: _visZhifeiji.value,
                child: Container(
                  margin: EdgeInsets.fromLTRB(0, 0, 15, 0),
                  width: 32.dp,
                  height: 32.dp,
                  child: InkWell(
                    child: Image.asset(R.imagesChatButtonPaperPlane),
                    onTap: () {
                      _visZhifeiji.value = true;
                      this.getHistoryMessages();
                      _messageText.text = "";
                    },
                  ),
                ),
              )),
            ],
          ),
        ),
        ///表情
        Offstage(
          offstage: !emojiShowing,
          child: SizedBox(
            height: 250.dp,
            width: 1000.dp,
            child: EmojiPicker(
                onEmojiSelected: (Category category, Emoji emoji) {
                  _onEmojiSelected(emoji);
                },
                onBackspacePressed: _onBackspacePressed,
                config: const Config(
                    columns: 7,
                    emojiSizeMax: 25.0,
                    verticalSpacing: 0,
                    horizontalSpacing: 0,
                    initCategory: Category.RECENT,
                    bgColor: Color(0xFFF2F2F2),
                    indicatorColor: Color(0xff65DAC5),
                    iconColor: Colors.orange,
                    iconColorSelected: Color(0xff65DAC5),
                    progressIndicatorColor: Color(0xff65DAC5),
                    backspaceColor: Color(0xff65DAC5),
                    showRecentsTab: true,
                    recentsLimit: 28,
                    noRecentsText: 'No Recents',
                    noRecentsStyle:
                    TextStyle(fontSize: 20, color: Colors.black26),
                    categoryIcons: CategoryIcons(),
                    buttonMode: ButtonMode.MATERIAL)),
          ),
        )
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return AnnotatedRegion<SystemUiOverlayStyle>(
        value: SystemUiOverlayStyle.light,
        child: KeyboardVisibilityBuilder( /// 检测键盘是否弹出
          builder: (context, isKeyboardVisible){
            if(isKeyboardVisible){ /// 当键盘弹出时自动跳转到最底部
              scrollController.jumpTo(scrollController.position.maxScrollExtent);
            }
            return GestureDetector(
              onTap: () => {
                hideKeyboard(context), /// 隐藏键盘
                emojiShowing = false
              },
              child: Container(
                decoration: BoxDecoration(
                    image: DecorationImage(
                        image: AssetImage(
                          R.imagesHealingIconBackground,
                        ),
                        fit: BoxFit.fill
                    )
                ),
                child: Stack(
                  fit: StackFit.expand,
                  children: [
                    _controller.value.isInitialized
                        ? Transform.scale(
                      scale: _controller.value.aspectRatio /
                          MediaQuery.of(context).size.aspectRatio,
                      child: Center(
                        child: AspectRatio(
                          aspectRatio: _controller.value.aspectRatio,
                          child: VideoPlayer(_controller),
                        ),
                      ),
                    )
                    : Image.asset(R.imagesHealingIconBackground),
                    Scaffold(
                        backgroundColor: Colors.transparent,
                        body: Container(
                          height: double.infinity,
                          width: double.infinity,
                          child: _chatList(context),
                        )
                    )
                  ],
                ),
              ),
            );
          },
        )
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
*   329
*   330
*   331
*   332
*   333
*   334
*   335
*   336
*   337
*   338
*   339
*   340
*   341
*   342
*   343
*   344
*   345
*   346
*   347
*   348
*   349
*   350
*   351
*   352
*   353
*   354
*   355
*   356
*   357
*   358
*   359
*   360
*   361
*   362
*   363
*   364
*   365
*   366
*   367
*   368
*   369
*   370
*   371
*   372
*   373
*   374
*   375
*   376
*   377
*   378
*   379
*   380
*   381
*   382
*   383
*   384
*   385
*   386
*   387
*   388
*   389
*   390
*   391
*   392
*   393
*   394
*   395
*   396
*   397
*   398
*   399
*   400
*   401
*   402
*   403
*   404
*   405
*   406
*   407
*   408
*   409
*   410
*   411
*   412
*   413
*   414
*   415
*   416
*   417
*   418
*   419
*   420
*   421
*   422
*   423
*   424
*   425
*   426
*   427
*   428
*   429
*   430
*   431
*   432
*   433
*   434
*   435
*   436
*   437
*   438
*   439
*   440
*   441
*   442
*   443
*   444
*   445
*   446
*   447
*   448
*   449
*   450
*   451
*   452
*   453
*   454
*   455
*   456
*   457
*   458
*   459`,119873768:`### 一、效果图

![Image 1: 在这里插入图片描述](csdn-img/86697a4e18.gif)

### 二、详解

> 本质上为自定义Marker，使用css来做动画特效
> 
> 
> 有关通用模式相关操作，请看[《百度地图3D地球接入》](https://blog.csdn.net/qq_38779672/article/details/119544458)

#### 1. 自定义CSS样式

> ComplexCustomOverlay.css

\`\`\`css
.position_now{
    width: 30px;
    height: 30px;
    background-color: rgba(0, 250, 126, 0.9);
    border-radius: 25px;
}

.css_animation{
    height:30px;  
    width:30px;  
    border-radius: 25px;  
    background: rgba(0, 250, 126, 0.9);  
    transform: scale(0);  
    animation: myfirst 2s; /* 全程秒数 */
    animation-iteration-count: infinite;  
}

@keyframes myfirst{  
    to{  
        transform: scale(3); /* 扩散范围 */
        background: rgba(0, 0, 0, 0);  
    }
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
*   23

#### 2. 自定义Marker

> ComplexCustomOverlay.js

\`\`\`
function ComplexCustomOverlay(point , marker){
	this._point = point;
	this._marker = marker;
}

ComplexCustomOverlay.prototype = new BMapGL.Overlay();
ComplexCustomOverlay.prototype.initialize = function(map){
	this._map = map;
	var div = this._div = document.createElement("div");
	div.style.position = "absolute";
  
  /// 自定义扩散div，试过将css为position_now一起放，但是不生效，所以拆开成两个
	var arrow = this._arrow = document.createElement("div");
	arrow.style.position = "absolute"; 
	arrow.style.overflow = "hidden";
	arrow.classList.add("css_animation");
	div.appendChild(arrow);
	
	var arrow_now = this._arrow = document.createElement("div");
	arrow_now.style.position = "absolute"; 
	arrow_now.style.overflow = "hidden";
	arrow_now.classList.add("position_now");
	div.appendChild(arrow_now);

	 if(this._marker ){
		map.addOverlay(this._marker );
	} 

	map.getPanes().labelPane.appendChild(div);

	return div;
}
ComplexCustomOverlay.prototype.draw = function(){
	var map = this._map;
	var pixel = map.pointToOverlayPixel(this._point);
	this._div.style.left = pixel.x - 25 + "px";
	this._div.style.top  = pixel.y - 25 + "px";
}

ComplexCustomOverlay.prototype.setPosition = function(point) {
	this._point = point ;
	this.draw();
	if(this._marker)
		this._marker.setPosition(this._point);
}

ComplexCustomOverlay.prototype.getPosition = function() {
	return this._point ;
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

#### 3. 使用

\`\`\`
<!DOCTYPE html>
<html>
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<meta name="viewport" content="initial-scale=1.0, user-scalable=no" />
	<style type="text/css">
		body, html,#allmap {width: 100%;height: 100%;overflow: hidden;margin:0;font-family:"微软雅黑";}
    .anchorBL{display:none;}
	</style>
	<script type="text/javascript" src="http://api.map.baidu.com/api?type=webgl&v=1.0&ak=你的Key"><\/script>
	<script>
      window.BMAP_AUTHENTIC_KEY = '7Cc5Kmn672miPzG4qQhvlOrERcXMMinq';
  <\/script>
  <script type="text/javascript" src="ComplexCustomOverlay.js"><\/script>
  <link rel="stylesheet" type="text/css" href="ComplexCustomOverlay.css">
	<title>地球模式</title>
	<style type="text/css">
	</style>
</head>
<body>
	<div id="allmap"></div>
</body>
</html>
<script type="text/javascript">
	var map = new BMapGL.Map("allmap");
	map.setMaxZoom(7.0);
	map.setMinZoom(2.0);
	map.centerAndZoom(new BMapGL.Point(104.195397, 35.86166), 2);
	map.enableScrollWheelZoom(true);
	map.setMapType(BMAP_EARTH_MAP);
	var pt = new BMapGL.Point(118.326443, 35.065282);
	var marker = new ComplexCustomOverlay(pt); /// 主要在这里
	map.addOverlay(marker);

	/// 当不在视野内，则需要隐藏的话，需要加如下
    map.addEventListener('moving', function (e) {
        var bound=map.getBounds();
        if (bound.containsPoint(marker._point)==false){
            map.removeOverlay(marker);
        } else {
            map.addOverlay(marker);
        }
    });
<\/script>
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
*   44`,119895879:`#### 文章目录

*       *   [一、初始化](https://blog.csdn.net/qq_38779672/article/details/119895879#_6)
    *   [二、使用请求后接口数据](https://blog.csdn.net/qq_38779672/article/details/119895879#_159)
    *   [三、行操作](https://blog.csdn.net/qq_38779672/article/details/119895879#_191)
    *           *   [1. 请求完接口，前端过滤删除的row](https://blog.csdn.net/qq_38779672/article/details/119895879#1_row_193)
        *   [2. 请求完接口，前端手动修改row](https://blog.csdn.net/qq_38779672/article/details/119895879#2_row_220)

    *   [四、总结](https://blog.csdn.net/qq_38779672/article/details/119895879#_254)
    *           *   [1. 解决BUG: 开启sort后不显示箭头符号](https://blog.csdn.net/qq_38779672/article/details/119895879#1_BUG_sort_256)
        *   [2. 监听每个cell点击事件](https://blog.csdn.net/qq_38779672/article/details/119895879#2_cell_295)
        *   [3. 更新某cell数据](https://blog.csdn.net/qq_38779672/article/details/119895879#3_cell_310)
        *   [4. 更新某行数据](https://blog.csdn.net/qq_38779672/article/details/119895879#4__320)
        *   [5. 自定义列样式](https://blog.csdn.net/qq_38779672/article/details/119895879#5__329)
        *   [6. 重新加载数据](https://blog.csdn.net/qq_38779672/article/details/119895879#6__348)
        *   [7. 显示或隐藏加载状态](https://blog.csdn.net/qq_38779672/article/details/119895879#7__355)

> [bootstrap-table官方教程](https://bootstrap-table.com/)  
>  为了有更好的代入感，所以先看截图

![Image 1: 在这里插入图片描述](csdn-img/a03bb1f66a.png)

### 一、初始化

> table.html

\`\`\`
<table id="table" data-mobile-responsive="false">
\`\`\`

> table.js

\`\`\`
(function() {
  init(); /// 初始化数据
  $('#table').bootstrapTable({
    search: true, /// 搜索
    cache:false, /// 是否缓存
    clickToSelect:true, /// 可点击
    pageSize: 15, /// 每页数量
    pageNumber: 1, /// 初始页
    pagination: true, /// 分页
    showToggle: true, /// 是否显示详细视图和列表视图的切换按钮
    showColumns: true, /// 是否显示所有列
    iconSize: 'outline', /// 自适应图标大小
    toolbar: '#sliderToolbar', /// 绑定自定义bar
    icons: {
      refresh: 'glyphicon-repeat', /// 刷新按钮
      toggle: 'glyphicon-list-alt', /// 切换视图按钮
      columns: 'glyphicon-list' /// 选择列按钮
    },
    columns: [{ /// 所有列
        field: 'id', /// 根据数据对应的字段
        title: '编号', /// 显示的名称
        align: 'center', /// 居中
        sortable: true, /// 展示排序
      }, {
        field: 'name',
        title: '名称',
        align: 'center'
      }, {
        field: 'cover',
        title: '图片',
        align: 'center',
        formatter:function(value,row,index){
          /// 首先判断是否含有http，如果含有，则相应的渲染成图片
          if(value.indexOf("http") != -1){
            return '<img src="' + value + '" height="100px" width="100px"/>';
          } else {
            return '<span>' + value + '</span>';
          }
        }
      }, {
        field: 'price',
        title: '价格',
        align: 'center',
        sortable: true,
      }, {
        field: 'is_rec',
        title: '推荐',
        align: 'center',
        sortable: true,
        formatter:function(value,row,index){
          if(value == 1){
            return '<a class="btn" style="color: green">是</a>';
          }
          if(value == 2){
            return '<a class="btn" style="color: red">否</a>';
          }
        }
      }, {
        field: 'is_new',
        title: '新品',
        align: 'center',
        sortable: true,
        formatter:function(value,row,index){
          if(value == 1){
            return '<a class="btn" style="color: green">是</a>';
          }
          if(value == 2){
            return '<a class="btn" style="color: red">否</a>';
          }
        }
      }, {
        field: 'is_post',
        title: '包邮',
        align: 'center',
        sortable: true,
        formatter:function(value,row,index){
          if(value == 1){
            return '<a class="btn" style="color: green">是</a>';
          }
          if(value == 2){
            return '<a class="btn" style="color: red">否</a>';
          }
        }
      }, {
        field: 'sort',
        title: '权重',
        align: 'center',
        sortable: true,
      }, {
        field: 'sales',
        title: '销量',
        align: 'center',
        sortable: true,
      }, {
        field: 'status',
        title: '状态',
        align: 'center',
        sortable: true,
        formatter:function(value,row,index){
          if(value == 1){
            return '<a class="btn" style="color: green">在售</a>';
          }
          if(value == 2){
            return '<a class="btn" style="color: red">下架</a>';
          }
        }
      }, {
        field: 'operate',
        title: '操作',
        align: 'center',
        formatter:function(value,row,index){
          return '\\
          <a href="check_good.html" class="btn btn-xs btn-primary J_menuItem"><i class="fa fa-delete"></i>修改图片</a>\\
          <a id="deleteRow" class="btn btn-xs btn-danger"><i class="fa fa-delete"></i> 删除</a>\\
          ';
        },
        /// cell内监听事件
        events: {
          'click #deleteRow': function (e, value, row, index) {
            deleteRow(row.id)
          },
      }
    }],
    /// 点击每个cell的响应事件,这里只处理field为name、price、sort的列
    /// field：列名，如id
    /// value：cell值
    /// row：当前行
    /// $element：cell的dom结点
    onClickCell: function(field, value, row, $element) {
      if (field == "name" || field == "price" || field == "sort") {
        $element.attr('contenteditable', true); /// 使其可编辑
        $element.blur(function() {
          let index = $element.parent().data('index'); /// 获取row下标
          let tdValue = $element.html(); /// 获取cell内显示值
          saveData(index, field, tdValue, row); /// 调用方法来更新表格
        })
      }
    }
  });
})();
\`\`\`

### 二、使用请求后接口数据

> 全局变量

\`\`\`
var goodList;
\`\`\`

> init()

\`\`\`
function init(){
  "use strict";
  $('#table').bootstrapTable("showLoading"); /// 显示正在加载
  var datas = JSON.stringify({"cur_page" : 1, "page_size" : page_size}); /// 请求参数
  $.ajax({
    url: baseUrl+"/admin/shop/list",
    method: "post",
    data: datas,
    success: function(rs){
      goodList = rs.data.datas
      $('#table').bootstrapTable('load', goodList); /// 将获取到的数据加载到table
      $('#table').bootstrapTable('refresh'); /// 刷新table
      $('#table').bootstrapTable("hideLoading"); /// 隐藏加载状态
    },
    error:function(d){
      console.log(d)
    }
  })
};
\`\`\`

### 三、行操作

#### 1. 请求完接口，前端过滤删除的row

> deleteRow()

\`\`\`
function deleteGood(id){
  var datas = JSON.stringify({"id" : id});
  $.ajax({
    url: baseUrl+"/admin/shop/del",
    method: "post",
    data: datas,
    success: function(rs){
      if(rs.code == 0){
        /// 前端过滤删除的row，避免再次请求接口
        var newGoodList = goodList.filter((item, i) => item['id'] != id)
        $('#table').bootstrapTable('load', newGoodList);
        $('#table').bootstrapTable('refresh');
        $('#table').bootstrapTable("hideLoading");
      }
    },
    error:function(d){
      console.log(d)
    }
  })
}
\`\`\`

#### 2. 请求完接口，前端手动修改row

> saveData()

\`\`\`
function saveData(index, field, value, row) {
  "use strict";
  $('#table').bootstrapTable('updateCell', { /// 更新单元格
      index: index, //行索引
      field: field, //列名
      value: value //cell值
  })
  var map = {"id" : row.id};
  if(field == "price" || field == "sort"){
    value = Number(value);
  }
  map[field] = value; /// 不可使用{field: value}，这种定义下键不可为变量
  var datas = JSON.stringify(map); /// 对象转json字符串
  $.ajax({
    url: baseUrl+"/admin/shop/edit",
    method: "post",
    data: datas,
    success: function(rs){
      if(rs.code != 0){
        alert("修改失败!"+rs.data)
      }
    },
    error:function(d){
      console.log(d)
    }
  })
}
\`\`\`

### 四、总结

#### 1. 解决BUG: 开启sort后不显示箭头符号

> 直接引用即可

\`\`\`
.fixed-table-container thead th .sortable {
	background-image: url('img/sort_sort.png');
	background-size: 10px 16px;
	cursor: pointer;
	background-position: right;
	background-repeat: no-repeat;
	padding-right: 20px;
	margin-right: 10px;
}

.fixed-table-container thead th .asc {
	background-image: url('img/sort_asc.png');
	background-size: 10px 16px;
	cursor: pointer;
	background-position: right;
	background-repeat: no-repeat;
	padding-right: 20px;
	margin-right: 10px;
}

.fixed-table-container thead th .desc {
	background-image: url('img/sort_desc.png');
	background-size: 10px 16px;
	cursor: pointer;
	background-position: right;
	background-repeat: no-repeat;
	padding-right: 20px;
	margin-right: 10px;
}
\`\`\`

![Image 2: 在这里插入图片描述](csdn-img/43d59a36ef.png)  
![Image 3: 在这里插入图片描述](csdn-img/448c333968.png)  
![Image 4: 在这里插入图片描述](csdn-img/f8b42b9cf4.png)

#### 2. 监听每个cell点击事件

\`\`\`
onClickCell: function(field, value, row, $element) {
  if (field == "name" || field == "price" || field == "sort") { /// 可编辑的行
    $element.attr('contenteditable', true); /// 使其可编辑
    $element.blur(function() {
      let index = $element.parent().data('index'); /// 获取row下标
      let tdValue = $element.html(); /// 获取cell内显示值
      saveData(index, field, tdValue, row); /// 调用方法来更新表格
    })
  }
}
\`\`\`

#### 3. 更新某cell数据

\`\`\`
$('#table').bootstrapTable('updateCell', { /// 更新单元格
  index: index, //行索引
  field: field, //列名
  value: value //cell值
})
\`\`\`

#### 4. 更新某行数据

\`\`\`
$('#table').bootstrapTable('updateRow', { /// 更新单元格
  index: index, //行索引
  row: row
})
\`\`\`

#### 5. 自定义列样式

\`\`\`
{
  field: 'is_post',
  title: '包邮',
  align: 'center',
  sortable: true,
  formatter:function(value, row, index){
  	if(value == 1){
      return '<a class="btn" style="color: green">是</a>';
    }
    if(value == 2){
      return '<a class="btn" style="color: red">否</a>';
    }
  }
}
\`\`\`

#### 6. 重新加载数据

\`\`\`
$('#table').bootstrapTable('load', []);
$('#table').bootstrapTable('refresh');
\`\`\`

#### 7. 显示或隐藏加载状态

\`\`\`
$('#table').bootstrapTable("showLoading");
/// 这里可以去请求数据
$('#table').bootstrapTable("hideLoading");
\`\`\``,119955510:`### 一、预览

> 上传前

![Image 1: 在这里插入图片描述](csdn-img/987efe3ae9.png)

> 上传后

![Image 2: 在这里插入图片描述](csdn-img/9dbc2291fd.png)

### 二、代码实现

#### 1. H5代码

> 因为在modal内实现，所以直接贴modal

\`\`\`html
<div class="modal inmodal" id="myModal" tabindex="-1" role="dialog" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content animated bounceInRight">
            <div class="modal-header">
                <button type="button" class="close" data-dismiss="modal"><span aria-hidden="true">&times;</span><span class="sr-only">关闭</span>
                </button>
                <h4 class="modal-title">添加轮播图</h4>
            </div>
            <div class="modal-body">
                <div class="row">
                    <label for="inputUpload" id="fileBtn_add" class="col-sm-2">
                        <input type="file" accept="image/*" name="inputUpload" id="inputUpload" onchange="upload(this)" class="hide" multiple="multiple">
                        <img src="img/image_add.png" class="addImg"/>
                    </label>
                </div>
                <div class="form-group form-row" id="preViewMore">
                    <div class="row">
                        <div id="inputImagePreview"></div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-white" data-dismiss="modal">关闭</button>
                <button type="button" class="btn btn-primary" data-dismiss="modal">保存</button>
            </div>
        </div>
    </div>
</div>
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
*   23
*   24
*   25
*   26
*   27
*   28

#### 2. JS部分

\`\`\`javascript
//添加图片
function upload(c) {
  "use strict";
  var $show = $("#inputImagePreview");
  var $input = c,
  file = $input.files[0],
  reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = function(e) {
    $("#fileBtn_add").hide(); /// 隐藏上传部分
    $show.append('<div class="col-sm-4 addImage"><img src="' + e.target.result + '"/><a id="delClose" class="delClose">X</a></div>'); /// 手动添加图片删除按钮
    var bytes = window.atob(e.target.result.split(',')[1]); //去掉url的头，并转换为byte
    //处理异常,将ascii码小于0的转换为大于0
    var ab = new ArrayBuffer(bytes.length);
    var ia = new Uint8Array(ab);
    for (var i = 0; i < bytes.length; i++) {
        ia[i] = bytes.charCodeAt(i);
    }
    //获取图片的blob对象，因为上传至七牛云需要blob对象
    var blobData = new Blob([ab], {
        type: 'image/'+file.name.split(".")[1]
    });
    // 图片上传至七牛云
    qiniuUpload(
      blobData,
      file.name+Math.floor(Math.random()*(100000-1) + 1) /// 加随机数避免因为重复图片名称导致 上传失败
    );
  };
}

/// 上传到七牛云
function qiniuUpload(cardImageUrl, fileName){
  "use strict";
  $.ajax({
      url: baseUrl+"/file/token", //请求获取七牛云的token
      type: 'POST',
      success: function(data){
          var observable = qiniu.upload(
              cardImageUrl, //上传图片的blob对象
              fileName, //图片名
              data.data.token, //token
              {
                  fname: fileName,
                  params: {}, //用来放置自定义变量
                  mimeType: null
              }, {
                  useCdnDomain: true,
                  region: qiniu.region.z0
              }
          );
          observable.subscribe({
              complete(res) {
                var qiniuImageAddress = '七牛云存储地址'+res.key;
              }
          });
      },
      error: function(err){
        console.log(err)
      }
  })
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

#### 3. CSS部分

\`\`\`css
.addImage{
    height: 100px;
    width: 100px;
    background-color: #fff;
    vertical-align: middle;
    margin-left: 5px;
    margin-right: 5px;
    margin-bottom: 5px;
}

.addImage img{
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
}

.delClose{
  height: 20px;
  width: 20px;
  color: white;
  background-color:#585656;
  border-radius:50%;
  position: absolute;
  right: 0;
  text-align: center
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
*   33`,119958446:`#### 3. [webview_flutter（Null safety）](https://pub.dev/packages/url_launcher)

![Image 1: 在这里插入图片描述](csdn-img/fbd2fc4ac4.gif)

##### （1)描述：嵌入H5页面及与js交互

##### （2)适合平台：ANDRIOD、IOS

##### （3)使用

###### a. 判断页面是否加载完

\`\`\`dart
import 'dart:io';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_base_framework/flutter_base_framework.dart';

import 'package:webview_flutter/webview_flutter.dart';

class TestWebPage extends StatefulWidget {
  @override
  TestWebPageState createState() => TestWebPageState();
}

class TestWebPageState extends State<TestWebPage> {

  WebViewController _controller;
  bool isLoading = true;  // 设置加载状态

  @override
  void initState() {
    super.initState();
    // Enable hybrid composition.
    if (Platform.isAndroid) WebView.platform = SurfaceAndroidWebView();
  }

  @override
  Widget build(BuildContext context) {
    return AnnotatedRegion<SystemUiOverlayStyle>(
        value: SystemUiOverlayStyle.dark,
        child: Scaffold(
            body: Container(
                width: double.infinity,
                height: double.infinity,
                child: Stack(
                  children: [
                    Padding(
                      padding: EdgeInsets.only(top: MediaQuery.of(context).padding.top),
                      child: WebView(
                        initialUrl: '需要加载的H5页面',
                        javascriptMode: JavascriptMode.unrestricted,
                        onWebViewCreated: (WebViewController webViewController) {
                          _controller = webViewController;
                        },
                        navigationDelegate: (NavigationRequest request) {
                          setState(() {
                            isLoading = true; // 开始访问页面，更新状态
                          });

                          return NavigationDecision.navigate;
                        },
                        onPageFinished: (String url) {
                          setState(() {
                            isLoading = false; // 页面加载完成，更新状态
                          });
                        }
                      ),
                    ),
                    isLoading /// 根据加载状态来展示页面
                      ? Container(
                        child: Center(
                          child: CircularProgressIndicator(),
                        ),
                      )
                      : Container(),
                  ],
                )
            )
        )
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
*   72

###### b. Flutter调用JS方法

> js部分

\`\`\`
function fromFlutterMessage (message){
  document.getElementById ("fromFlutter").innerHTML = message;
  return true;
}
\`\`\`

js

*   1
*   2
*   3
*   4

> Flutter部分

\`\`\`dart
/// 这里的_controller和上边是连起来的

_controller.evaluateJavascript("fromFlutterMessage('这里是来自Flutter的信息')").then((value) => print("发送成功"));
\`\`\`

运行

*   1
*   2
*   3

###### c. JS调用Flutter方法

> Flutter部分

\`\`\`dart
///这个是WebView的属性，所以要和WebView结合

javascriptChannels: <JavascriptChannel>[
  JavascriptChannel(
    name: "fromJavaScriptMessage",
    onMessageReceived: (JavascriptMessage message) {
      print(message.message);
    }
  ),
].toSet(),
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

> js部分

\`\`\`
function sendMessage (message) {
  fromJavaScriptMessage.postMessage(message); /// 这里是关键，方法名要相同
  document.getElementById ("toFlutter").innerHTML = message;
}
\`\`\`

js

*   1
*   2
*   3
*   4

##### (4) 完整代码

> HTML部分

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>html demo</title>
  </head>
  <body>
    <div id="fromFlutter"><span>Flutter发送过来的消息是： </span></div>
    <div id="toFlutter"><span>我发送给Flutter的消息是：</span></div>
    <button onclick="sendMessage('这里是来自JavaScript的方法')">sendMessageToFlutter</button>
  </body>
  <script>
    <!-- 这个方法是用来给Flutter调用的（即：Flutter调用js方法）-->
      function fromFlutterMessage (message){
      document.getElementById ("fromFlutter").innerHTML = message;
      return true;
    }

    <!-- 这个方法是用来发送一个消息给Flutter的（即：js调用Flutter方法）-->
      function sendMessage (message ) {
      MessageDeal.postMessage(message);
      document.getElementById ("toFlutter").innerHTML = message;
    }
  <\/script>
</html>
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
*   23
*   24
*   25
*   26

> Flutter部分

\`\`\`dart
/// 在a部分的基础上加了接收js方法的参数，可直接覆盖上边WebView组件

WebView(
  initialUrl: '需要加载的H5页面',
  javascriptMode: JavascriptMode.unrestricted,
  onWebViewCreated: (WebViewController webViewController) {
    _controller = webViewController;
  },
  navigationDelegate: (NavigationRequest request) {
    setState(() {
      isLoading = true; // 开始访问页面，更新状态
    });

    return NavigationDecision.navigate;
  },
  onPageFinished: (String url) {
    setState(() {
      isLoading = false; // 页面加载完成，更新状态
    });
    Future.delayed(Duration(seconds: 1), (){
      _controller.evaluateJavascript("showMessage('你好呀')").then((value) => print("发送成功"));
    });
  },
  javascriptChannels: <JavascriptChannel>[
    JavascriptChannel(
      name: "MessageDeal",
      onMessageReceived: (JavascriptMessage message) {
        print(message.message);
      }
    ),
  ].toSet(),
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
*   32`,120051426:`#### 文章目录

*       *           *   [一、 Error installing libwebp](https://blog.csdn.net/qq_38779672/article/details/120051426#_Error_installing_libwebp_1)
        *               *   [1. 问题原因](https://blog.csdn.net/qq_38779672/article/details/120051426#1__4)
            *   [2. 解决方案](https://blog.csdn.net/qq_38779672/article/details/120051426#2__8)
            *                   *   [a. 终端输入pod repo查看cocoapods在本机的地址](https://blog.csdn.net/qq_38779672/article/details/120051426#a_pod_repococoapods_10)
                *   [b. 进入该文件地址/Speces/1/9/2/libwebp](https://blog.csdn.net/qq_38779672/article/details/120051426#b_Speces192libwebp_14)
                *   [c. 进入具体的报错版本](https://blog.csdn.net/qq_38779672/article/details/120051426#c__16)
                *   [d. 执行pod install](https://blog.csdn.net/qq_38779672/article/details/120051426#d_pod_install_20)

        *   [二、 SingleChildScrollView嵌套ListView等可滑动组件时产生滑动冲突](https://blog.csdn.net/qq_38779672/article/details/120051426#_SingleChildScrollViewListView_22)
        *               *   [1. 两个可滑动组件产生滑动冲突](https://blog.csdn.net/qq_38779672/article/details/120051426#1__23)
            *   [2. 解决方案](https://blog.csdn.net/qq_38779672/article/details/120051426#2__24)

        *   [三、 ld: in /Users/max/Documents/GitHub/music_grading_app/ios/Pods/WechatOpenSDK_Fuck/OpenSDK1.9.2/libWeChatSDK.a(WechatAuthSDK.o), building for iOS Simulator, but linking in object file built for iOS, file '/Users/max/Documents/GitHub/music_grading_app/ios/Pods/WechatOpenSDK_Fuck/OpenSDK1.9.2/libWeChatSDK.a' for architecture arm64](https://blog.csdn.net/qq_38779672/article/details/120051426#_ld_in_UsersmaxDocumentsGitHubmusic_grading_appiosPodsWechatOpenSDK_FuckOpenSDK192libWeChatSDKaWechatAuthSDKo_building_for_iOS_Simulator_but_linking_in_object_file_built_for_iOS_file_UsersmaxDocumentsGitHubmusic_grading_appiosPodsWechatOpenSDK_FuckOpenSDK192libWeChatSDKa_for_architecture_arm64_28)
        *               *   [1. xcode12弃用了arm64，但是有些第三方还在使用](https://blog.csdn.net/qq_38779672/article/details/120051426#1_xcode12arm64_30)
            *   [2. 解决方案](https://blog.csdn.net/qq_38779672/article/details/120051426#2__32)
            *   [(1) 使用真机](https://blog.csdn.net/qq_38779672/article/details/120051426#1__34)
            *   [(2)排除arm64体系](https://blog.csdn.net/qq_38779672/article/details/120051426#2arm64_36)

        *   [四、Execution failed for task ':app:compileFlutterBuildDebug'.](https://blog.csdn.net/qq_38779672/article/details/120051426#Execution_failed_for_task_appcompileFlutterBuildDebug_40)
        *   [五、Execution failed for task ':app:compileDebugKotlin'.](https://blog.csdn.net/qq_38779672/article/details/120051426#Execution_failed_for_task_appcompileDebugKotlin_44)
        *               *   [1. 问题原因](https://blog.csdn.net/qq_38779672/article/details/120051426#1__46)
            *   [2. 解决方案](https://blog.csdn.net/qq_38779672/article/details/120051426#2__50)
            *                   *   [(1) Android Studio—Preferences—Languages & Frameworks—Kotlin—更新到最新版](https://blog.csdn.net/qq_38779672/article/details/120051426#1_Android_StudioPreferencesLanguages__FrameworksKotlin_52)
                *   [(2) 记住上一步的版本号，去android/build.gradle内修改buildscript](https://blog.csdn.net/qq_38779672/article/details/120051426#2_androidbuildgradlebuildscript_54)

        *   [六、 GetX: BottomSheet跳转到同一页面时首次可以，第二次点击无效](https://blog.csdn.net/qq_38779672/article/details/120051426#_GetX_BottomSheet_70)
        *               *   [1. 问题原因](https://blog.csdn.net/qq_38779672/article/details/120051426#1__72)
            *   [2. 解决方案](https://blog.csdn.net/qq_38779672/article/details/120051426#2__76)

        *   [七、 安卓模式下fluwx，调起微信支付失败](https://blog.csdn.net/qq_38779672/article/details/120051426#_fluwx_84)
        *               *   [1. 问题原因](https://blog.csdn.net/qq_38779672/article/details/120051426#1__87)
            *   [2. 解决方案](https://blog.csdn.net/qq_38779672/article/details/120051426#2__90)

        *   [八、Execution failed for task ':wakelock:compileDebugKotlin'.](https://blog.csdn.net/qq_38779672/article/details/120051426#Execution_failed_for_task_wakelockcompileDebugKotlin_111)
        *   [九、存储到本地的文件(图片、视频等文件)，调用时找不到](https://blog.csdn.net/qq_38779672/article/details/120051426#_115)
        *               *   [1. IOS端](https://blog.csdn.net/qq_38779672/article/details/120051426#1_IOS_117)
            *   [2. Android端](https://blog.csdn.net/qq_38779672/article/details/120051426#2_Android_123)

        *   [十、循环Map时，map.values.map和map.values.forEach的区别](https://blog.csdn.net/qq_38779672/article/details/120051426#MapmapvaluesmapmapvaluesforEach_127)
        *               *   [1. Map.values.map](https://blog.csdn.net/qq_38779672/article/details/120051426#1_Mapvaluesmap_129)
            *   [2. Map.values.forEach](https://blog.csdn.net/qq_38779672/article/details/120051426#2_MapvaluesforEach_135)

        *   [十一、Container未设置color时，添加GestureDetector时无响应](https://blog.csdn.net/qq_38779672/article/details/120051426#ContainercolorGestureDetector_139)
        *               *   [1. 给Contianer添加color](https://blog.csdn.net/qq_38779672/article/details/120051426#1_Contianercolor_141)
            *   [2. GestureDetector修改behavior属性](https://blog.csdn.net/qq_38779672/article/details/120051426#2_GestureDetectorbehavior_143)

#### 一、 Error installing libwebp

![Image 1: 在这里插入图片描述](csdn-img/bf12ffeb5d.png)

##### 1. 问题原因

无法正常连接libwebp库

##### 2. 解决方案

###### a. 终端输入pod repo查看cocoapods在本机的地址

![Image 2: 在这里插入图片描述](csdn-img/ac74d33324.png)

###### b. 进入该文件地址/Speces/1/9/2/libwebp

###### c. 进入具体的报错版本

例如我这里的1.2.0，则修改里面的json文件，将Source改为\`https://github.com/webmproject/libwebp.git\`

###### d. 执行pod install

#### 二、 SingleChildScrollView嵌套ListView等可滑动组件时产生滑动冲突

##### 1. 两个可滑动组件产生滑动冲突

##### 2. 解决方案

禁用内部可滑动组件，保留外部可滑动组件。修改ListView的physics属性为\`physics: new NeverScrollableScrollPhysics()\`

#### 三、 ld: in /Users/max/Documents/GitHub/music_grading_app/ios/Pods/WechatOpenSDK_Fuck/OpenSDK1.9.2/libWeChatSDK.a(WechatAuthSDK.o), building for iOS Simulator, but linking in object file built for iOS, file ‘/Users/max/Documents/GitHub/music_grading_app/ios/Pods/WechatOpenSDK_Fuck/OpenSDK1.9.2/libWeChatSDK.a’ for architecture arm64

##### 1. xcode12弃用了arm64，但是有些第三方还在使用

##### 2. 解决方案

##### (1) 使用真机

##### (2)排除arm64体系

修改如下：在\`Excluded Architectures\`内添加\`arm64\`。**注意⚠️：打包或真机运行时需要去掉，否则会报错。**  
![Image 3: 在这里插入图片描述](csdn-img/99476cab12.png)

#### 四、Execution failed for task ‘:app:compileFlutterBuildDebug’.

更新flutter版本

#### 五、Execution failed for task ‘:app:compileDebugKotlin’.

##### 1. 问题原因

kotlin版本不对应或不是最新版本。

##### 2. 解决方案

###### (1) Android Studio—Preferences—Languages & Frameworks—Kotlin—更新到最新版

###### (2) 记住上一步的版本号，去android/build.gradle内修改buildscript

\`\`\`dart
buildscript {
    ext.kotlin_version = '1.4.32' /// 此处修改成上一步的版本号
    repositories {
        google()
        jcenter()
    }

    dependencies {
        classpath 'com.android.tools.build:gradle:4.1.0'
        classpath "org.jetbrains.kotlin:kotlin-gradle-plugin:$kotlin_version"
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

#### 六、 GetX: BottomSheet跳转到同一页面时首次可以，第二次点击无效

##### 1. 问题原因

因为使用\`GetX\`框架，在BottomSheet上使用\`Get.to\`方法跳转页面时，会默认为同一页面，默认会阻止多次此种操作。

##### 2. 解决方案

只需在将\`preventDuplicates\`设置为\`false\`即可

\`\`\`dart
Get.to(()=>Page(), preventDuplicates: false);
\`\`\`

运行

*   1

#### 七、 安卓模式下fluwx，调起微信支付失败

![Image 5: 在这里插入图片描述](csdn-img/ef354bba8f.png)

##### 1. 问题原因

debug模式下使用的签名是默认的，未在微信后台配置。改成和release相同的即可

##### 2. 解决方案

只需在将\`android/app/build.gradle\`内修改如下

\`\`\`dart
signingConfigs {
        release {
            keyAlias keystoreProperties['keyAlias']
            keyPassword keystoreProperties['keyPassword']
            storeFile file(keystoreProperties['storeFile'])
            storePassword keystoreProperties['storePassword']
        }
        /// 添加以下部分即可
        debug {
            keyAlias keystoreProperties['keyAlias']
            keyPassword keystoreProperties['keyPassword']
            storeFile file(keystoreProperties['storeFile'])
            storePassword keystoreProperties['storePassword']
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

#### 八、Execution failed for task ‘:wakelock:compileDebugKotlin’.

执行flutter clean后操作

#### 九、存储到本地的文件(图片、视频等文件)，调用时找不到

##### 1. IOS端

例如存储时地址为\`/var/mobile/Containers/Data/Application/加密乱码/Documents/camera/videos/REC_9D448AD8-D726-4F9A-AF7C-E672043B88DC.mp4\`

但是直接调用这个地址会报错，因为文中 **\`加密乱码\`**会随机变换，所以要\`path_provider\`重新调用项目地址进行拼接。

##### 2. Android端

暂时无这种问题。

#### 十、循环Map时，map.values.map和map.values.forEach的区别

##### 1. Map.values.map

*   具有惰性，只有它本身被迭代时，才会应用

*   转换后的元素不会缓存

##### 2. Map.values.forEach

*   类似于for循环

#### 十一、Container未设置color时，添加GestureDetector时无响应

##### 1. 给Contianer添加color

##### 2. GestureDetector修改behavior属性

*   deferToChild: 只有当前容器中的child被点击时才会响应点击事件**(默认)**。
*   opaque：点击整个区域都会响应点击事件，但是点击事件不可穿透向下传递，注释翻译：阻止视觉上位于其后方的目标接收事件。
*   translucent：同样是点击整个区域都会响应点击事件，和opaque的区别是点击事件是否可以向下传递，注释翻译：半透明目标既可以在其范围内接受事件，也可以允许视觉上位于其后方的目标接收事件。`};export{n as default};

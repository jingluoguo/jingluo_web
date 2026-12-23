const n={122383327:`### 一、前言

主要为播放mp3音频，

![Image 1: 在这里插入图片描述](csdn-img/536cba2f3a.png)

### 二、引用

#### audioplayers

功能：控制mp3文件播放。

地址：https://pub.dev/packages/audioplayers

方法：

*   \`\`\`dart
await audioPlayer.setUrl('clicking.mp3'); /// 预加载但不播放，返回1为成功
\`\`\`

运行 
    *   1

*   \`\`\`dart
await audioPlayer.resume(); /// 快速播放，返回1为成功
\`\`\`

运行 
    *   1

*   \`\`\`dart
await audioPlayer.pause(); /// 暂停播放
\`\`\`

运行 
    *   1

*   \`\`\`dart
await audioPlayer.seek(new Duration(seconds: 1)); /// 跳转进度播放
\`\`\`

运行 
    *   1

*   \`\`\`dart
audioPlayer.onAudioPositionChanged.listen((event) async {
  // event参数可以获取当前进度，也是可以调整的，比如p.inMilliseconds
})
\`\`\`

运行 
    *   1
    *   2
    *   3

*   \`\`\`dart
await audioPlayer.release(); /// 释放资源
\`\`\`

运行 
    *   1

### 三、使用

#### 1. 进度条部分

\`\`\`dart
/// 当前播放进度
var playProcess = 0.0;
/// 是否正在拖动播放部分
var nowSeekPlay = false;

Slider(value: playProcess.value, onChanged: (double v) {
  playProcess.value = v;
},onChangeStart: (double v){
  nowSeekPlay = true;
}, onChangeEnd: (double v){
  seekPlay(Duration(microseconds: (v*实际总微秒).toInt()));
  nowSeekPlay = false;
})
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

#### 2. 音频播放

\`\`\`dart
AudioPlayer audioPlayer = AudioPlayer();

/// 播放
play() async {
  int result = await audioPlayer.setUrl("http://m701.music.126.net/20220108171336/cf03e7f017702d1c503a8af97277abb9/jdymusic/obj/wo3DlMOGwrbDjj7DisKw/12493523436/3543/fc68/56a2/4436b5c2d97ad152ce6f1a2ca10635a9.mp3");
  await audioPlayer.resume();
  if (result == 1) {
    audioPlayer.onAudioPositionChanged.listen((event) {
      if(!nowSeekPlay && (event.inMicroseconds.toDouble()/实际总微秒) <= 1.0){
        playProcess.value = (event.inMicroseconds.toDouble()/实际总微秒);
      } else if(nowSeekPlay){
      } else {
        playProcess.value = 1.0;
      }
    });
  } else {
    print('play failed');
  }
}

/// 继续播放
continuePlay() async {
  await audioPlayer.resume();
  audioPlayer.onAudioPositionChanged.listen((event) {
    if((event.inMicroseconds.toDouble()/实际总微秒) <= 1.0){
      playProcess.value = (event.inMicroseconds.toDouble()/实际总微秒);
    } else {
      playProcess.value = 1.0;
    }
  });
}

/// 暂停
pause() async {
  int result = await audioPlayer.pause();
  if (result == 1) {
    // success
    print('pause success');
  } else {
    print('pause failed');
  }
}

/// 拖动播放
seekPlay(Duration duration) async {
  int result = await audioPlayer.seek(duration);
  if (result == 1) {
    // success
    print('seek success');
  } else {
    print('seek failed');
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
*   53`,122416225:`### 一、前言

一般情况下，audioPlayer最好设置成单例模式，这样在跨页面操作时会更好的使用。确保所有对象都访问一个实例。

### 二、引用

#### audioplayers

功能：控制mp3文件播放。

地址：https://pub.dev/packages/audioplayers

使用文章：https://blog.csdn.net/qq_38779672/article/details/122383327

#### event_bus

功能：实现广播功能。

地址：https://pub.dev/packages/event_bus

使用文章：https://blog.csdn.net/qq_38779672/article/details/122167761

### 三、运用

#### 1 声明

\`\`\`dart
import 'package:audioplayers/audioplayers.dart';

class AudioPlayUtil{

  late AudioPlayer audioPlayer;

  // static _instance，_instance会在编译期被初始化，保证了只被创建一次
  static final AudioPlayUtil _instance = AudioPlayUtil._internal();

  //提供了一个工厂方法来获取该类的实例
  factory AudioPlayUtil(){
    return _instance;
  }

  // 通过私有方法_internal()隐藏了构造方法，防止被误创建
  AudioPlayUtil._internal(){
    audioPlayer = AudioPlayer();
  }

  /// 播放
  Future play(String videoPath) async {
    int result = await audioPlayer.setUrl(videoPath);
    await audioPlayer.resume();
    callback();
    return result;
  }

  /// 继续播放
  Future continuePlay() async {
    int result = await audioPlayer.resume();
    return result;
  }

  /// 暂停
  Future pause() async {
    int result = await audioPlayer.pause();
    return result;
  }

  /// 拖动播放
  Future seekPlay(Duration duration) async {
    int result = await audioPlayer.seek(duration);
    return result;
  }

  /// 回调
  Future callback() async {
    audioPlayer.onAudioPositionChanged.listen((event) {
      /// 广播部分，event为Duration类
    });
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

#### 2 使用

\`\`\`dart
await AudioPlayUtil().play(videoPath);

await AudioPlayUtil().pause();

await AudioPlayUtil().seekPlay(duration);

...
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7`,122687239:`### 一、前言

之前用\`image_picker\`来进行调起摄像头进行拍摄，具体可看[Flutter调用摄像头录像及获取视频信息](https://blog.csdn.net/qq_38779672/article/details/121775507)。但是页面及相关功能都是封装好的，无法自定义，所以不合适。比如可以重复录制等等，而当前项目不允许重复录制，所以只能再找插件，也就是现在的\`camera\`。预览图如下：

![Image 1: 在这里插入图片描述](csdn-img/f6578d91c3.jpeg)

### 二、引用

#### 1 camera: 0.9.4

功能：调起摄像头，允许重制页面布局。**安卓看一下配置要求**。

地址：https://pub.dev/packages/camera

备注：我使用的版本是0.9.4，安卓下\`minSdkVersion 21\`，再往上需要修改\`compileSdkVersion\`,**记得页面销毁时，也要把controller销毁掉哦。**

### 三、使用

#### 1 初始化摄像头

> 最好再initState()时就初始化摄像头

\`\`\`dart
import 'package:camera/camera.dart';

late CameraController _controller;

late List<CameraDescription> _cameras;

/// 初始化摄像头
Future<void> _initCamera() async {
  _cameras = await availableCameras(); /// 获取设备摄像头，默认0:后置 1:前置
  _controller = CameraController(_cameras[selectCamera], ResolutionPreset.max);
  _controller.initialize().then((_) {
    /// 这里可以设置个变量用来监控是否初始化完成
    if (!mounted) {
      return;
    }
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
*   13
*   14
*   15
*   16
*   17

#### 2 翻转摄像头

> 实则是销毁之前的，重新生成一个摄像头。

\`\`\`dart
/// 翻转摄像头
Future<void> _onCameraSwitch() async {
  final CameraDescription cameraDescription =
    (_controller.description == _cameras[0]) ? _cameras[1] : _cameras[0];
  if (_controller != null) {
    await _controller.dispose();
  }
  _controller = CameraController(cameraDescription, ResolutionPreset.medium);

  try {
    await _controller.initialize();
  } on CameraException catch (e) {
    toastShow(e);
  }

  if (mounted) {
    setState(() {});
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

#### 3 录制视频

\`\`\`dart
/// 录制视频
Future<void> startVideoRecording() async {
  print('startVideoRecording');
  if (!_controller.value.isInitialized) {
  }
  _isRecording.value = true;
  startCountdownTimer(); /// 这里为我统计的录制时长

  if (_controller.value.isRecordingVideo) {
    return; /// 如果正在录制则无效
  }

  try {
    await _controller.startVideoRecording(); /// 开始录制，会卡一下
  } on CameraException catch (e) {
    print(e);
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

#### 4 结束录制

\`\`\`dart
/// 停止录制
Future<void> stopVideoRecording() async {
  if (!_controller.value.isRecordingVideo) {
    return; /// 如果不在录制，则无效
  }

  try {
    XFile file = await _controller.stopVideoRecording();
    print(file.path); /// 这里为文件地址，测试中我去找的时候未找到，但是可以拿到文件，应该是隐藏地址。
  } on CameraException catch (e) {
    print(e);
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

#### 5 拍照

> 比录像简单，不需要结束录制，点击后就可以直接拿到值。

\`\`\`dart
_controller.takePicture()
\`\`\`

运行

*   1

#### 6 渲染摄像机组件

\`\`\`dart
/// 初始化摄像机
Widget _buildCameraPreview() {
  return CameraPreview(
    _controller,
    child: RotatedBox( /// 旋转屏幕
      quarterTurns: 1,
      child: Stack(
        children: [
          _buildBottomNavigationBar(), /// 这里可以渲染页面的覆盖物
          ... /// 这里可以放渲染时加载进度
        ]
      ),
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
*   15`,122881850:`### 一、 前言

sqflite是一款轻量级的数据库，用法类似于SQLite。

同时支持\`Android\`和\`iOS\`

### 二、引用

#### sqflite

版本：^2.0.0+4

功能：数据库的操作。

地址：https://pub.dev/packages/sqflite

### 三、使用

> 使用单例模式来进行操作。
> 
> 
> 增删改都含有事务处理。

#### 1. 模型

\`\`\`dart
final _version = 1;//数据库版本号
final _databaseName = "User.db";//数据库名称
final _tableName = "user_user";//表名称
final _tableId = "id";//主键
final _tableTitle = "name";//名称
final _tableNum = "num";//大小
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6

#### 2. 数据库句柄

\`\`\`dart
late Database _database;
Future<Database> get database async {
  String path = await getDatabasesPath() + "/$_databaseName";
  _database = await openDatabase(path, version: _version,
                                 onConfigure: (Database db){
                                   print("数据库创建前、降级前、升级前调用");
                                 },
                                 onDowngrade: (Database db, int version, int x){
                                   print("降级时调用");
                                 },
                                 onUpgrade: (Database db, int version, int x){
                                   print("升级时调用");
                                 },
                                 onCreate: (Database db, int version) async {
                                   print("创建时调用");
                                 },
                                 onOpen: (Database db) async {
                                   print("重新打开时调用");
                                   await _createTable(db, '''create table if not exists $_tableName ($_tableId integer primary key,$_tableTitle text,$_tableNum INTEGER)''');
                                 },
                                );
  return _database;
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

#### 3. 创建表

\`\`\`dart
Future<void> _createTable(Database db, String sql) async{
  var batch = db.batch();
  batch.execute(sql);
  await batch.commit();
}
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5

#### 4. 打开或关闭

\`\`\`dart
//打开
Future<Database> open() async{
  return await database;
}

///关闭
Future<void> close() async {
  var db = await database;
  return db.close();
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

#### 5. 添加数据

\`\`\`dart
static Future insertData(String title, int num) async{
  Database db = await SqfLiteQueueData.internal().open();
  //1、普通添加
  //await db.rawDelete("insert or replace into $_tableName ($_tableId,$_tableTitle,$_tableNum) values (null,?,?)",[title, num]);
  //2、事务添加
  db.transaction((txn) async{
    await txn.rawInsert("insert or replace into $_tableName ($_tableId,$_tableTitle,$_tableNum) values (null,?,?)",[title, num]);
  });
  await db.batch().commit();

  await SqfLiteQueueData.internal().close();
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

#### 6. 根据id删除该条记录

\`\`\`dart
static Future deleteData(int id) async{
  Database db = await SqfLiteQueueData.internal().open();
  //1、普通删除
  //await db.rawDelete("delete from _tableName where _tableId = ?",[id]);
  //2、事务删除
  db.transaction((txn) async{
    txn.rawDelete("delete from $_tableName where $_tableId = ?",[id]);
  });
  await db.batch().commit();

  await SqfLiteQueueData.internal().close();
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

#### 7. 根据id更新该条记录

\`\`\`dart
static Future updateData(int id,String title, int num) async{
  Database db = await SqfLiteQueueData.internal().open();
  //1、普通更新
  // await db.rawUpdate("update $_tableName set $_tableTitle =  ?,$_tableNum =  ? where $_tableId = ?",[title,num,id]);
  //2、事务更新
  db.transaction((txn) async{
    txn.rawUpdate("update $_tableName set $_tableTitle =  ?,$_tableNum =  ? where $_tableId = ?",[title,num,id]);
  });
  await db.batch().commit();

  await SqfLiteQueueData.internal().close();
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

#### 8. 查询所有数据

\`\`\`dart
static Future<List<Map<String, dynamic>>> searchDates() async {
  Database db = await SqfLiteQueueData.internal().open();
  List<Map<String, dynamic>> maps = await db.rawQuery("select * from $_tableName");
  print(maps);

  await SqfLiteQueueData.internal().close();
  return maps;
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

#### 9. 删除数据库表

\`\`\`dart
static Future<void> deleteDataTable() async {
  Database db = await SqfLiteQueueData.internal().open();
  //1、普通删除
  //await db.rawDelete("drop table $_tableName");
  //2、事务删除
  db.transaction((txn) async{
    txn.rawDelete("drop table $_tableName");
  });
  await db.batch().commit();

  await SqfLiteQueueData.internal().close();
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

#### 10. 删除数据库文件

\`\`\`dart
static Future<void> deleteDataBaseFile() async {
  await SqfLiteQueueData.internal().close();
  String path = await getDatabasesPath() + "/$_databaseName";
  File file = new File(path);
  if(await file.exists()){
    file.delete();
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

### 四、完整代码

\`\`\`dart
// ignore_for_file: camel_case_types

import 'dart:io';

import 'package:sqflite/sqflite.dart';

final _version = 1;//数据库版本号
final _databaseName = "User.db";//数据库名称
final _tableName = "user_user";//表名称
final _tableId = "id";//主键
final _tableTitle = "name";//名称
final _tableNum = "num";//大小

class SqfLiteQueueData{

  SqfLiteQueueData.internal();

  //数据库句柄
  late Database _database;
  Future<Database> get database async {
    String path = await getDatabasesPath() + "/$_databaseName";
    _database = await openDatabase(path, version: _version,
      onConfigure: (Database db){
        print("数据库创建前、降级前、升级前调用");
      },
      onDowngrade: (Database db, int version, int x){
        print("降级时调用");
      },
      onUpgrade: (Database db, int version, int x){
        print("升级时调用");
      },
      onCreate: (Database db, int version) async {
        print("创建时调用");
      },
      onOpen: (Database db) async {
        print("重新打开时调用");
        await _createTable(db, '''create table if not exists $_tableName ($_tableId integer primary key,$_tableTitle text,$_tableNum INTEGER)''');
      },
    );
    return _database;
  }

  /// 创建表
  Future<void> _createTable(Database db, String sql) async{
    var batch = db.batch();
    batch.execute(sql);
    await batch.commit();
  }

  /// 添加数据
  static Future insertData(String title, int num) async{
    Database db = await SqfLiteQueueData.internal().open();
    //1、普通添加
    //await db.rawDelete("insert or replace into $_tableName ($_tableId,$_tableTitle,$_tableNum) values (null,?,?)",[title, num]);
    //2、事务添加
    db.transaction((txn) async{
      await txn.rawInsert("insert or replace into $_tableName ($_tableId,$_tableTitle,$_tableNum) values (null,?,?)",[title, num]);
    });
    await db.batch().commit();

    await SqfLiteQueueData.internal().close();
  }

  /// 根据id删除该条记录
  static Future deleteData(int id) async{
    Database db = await SqfLiteQueueData.internal().open();
    //1、普通删除
    //await db.rawDelete("delete from _tableName where _tableId = ?",[id]);
    //2、事务删除
    db.transaction((txn) async{
      txn.rawDelete("delete from $_tableName where $_tableId = ?",[id]);
    });
    await db.batch().commit();

    await SqfLiteQueueData.internal().close();
  }

  /// 根据id更新该条记录
  static Future updateData(int id,String title, int num) async{
    Database db = await SqfLiteQueueData.internal().open();
    //1、普通更新
    // await db.rawUpdate("update $_tableName set $_tableTitle =  ?,$_tableNum =  ? where $_tableId = ?",[title,num,id]);
    //2、事务更新
    db.transaction((txn) async{
      txn.rawUpdate("update $_tableName set $_tableTitle =  ?,$_tableNum =  ? where $_tableId = ?",[title,num,id]);
    });
    await db.batch().commit();

    await SqfLiteQueueData.internal().close();
  }

  /// 查询所有数据
  static Future<List<Map<String, dynamic>>> searchDates() async {
    Database db = await SqfLiteQueueData.internal().open();
    List<Map<String, dynamic>> maps = await db.rawQuery("select * from $_tableName");
    print(maps);

    await SqfLiteQueueData.internal().close();
    return maps;
  }

  //打开
  Future<Database> open() async{
    return await database;
  }

  ///关闭
  Future<void> close() async {
    var db = await database;
    return db.close();
  }

  ///删除数据库表
  static Future<void> deleteDataTable() async {
    Database db = await SqfLiteQueueData.internal().open();
    //1、普通删除
    //await db.rawDelete("drop table $_tableName");
    //2、事务删除
    db.transaction((txn) async{
      txn.rawDelete("drop table $_tableName");
    });
    await db.batch().commit();

    await SqfLiteQueueData.internal().close();
  }

  ///删除数据库文件
  static Future<void> deleteDataBaseFile() async {
    await SqfLiteQueueData.internal().close();
    String path = await getDatabasesPath() + "/$_databaseName";
    File file = new File(path);
    if(await file.exists()){
      file.delete();
    }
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
*   136`,123008988:`### 一、前言

使用\`GetView\`加\`BottomNavigationBar\`布局，切换页面时，会重新build页面。这就会导致我在A页面滑动了，切换后，A页面的滑动会被初始化。

### 二、解决

#### 1 IndexedStack

> 将\`GetView\`改成\`IndexedStack\`

这种方式会提前将所有子页面加载完成，不会重新build页面。实则是层叠布局，将所有子页面都渲染出来后，根据index展示相应的页面。

\`\`\`dart
int currentIndex = 0;

List<Widget> _children = [
  HomePage(),
  MinePage()
];
List<String> titles = ['首页', '我的'];

@override
Widget build(BuildContext context) {
  return Scaffold(
    body: IndexedStack( /// 在这里修改
      index: currentIndex,
      children: _children,
    ),
    bottomNavigationBar: Obx(() => BottomNavigationBar(
      type: BottomNavigationBarType.fixed,
      selectedFontSize: 14.dp,
      unselectedFontSize: 14.dp,
      selectedItemColor: c_EB4B8B,
      unselectedItemColor: c_AA,
      selectedLabelStyle: TextStyle(color: c_EB4B8B),
      unselectedLabelStyle: TextStyle(color: c_AA),
      currentIndex: currentIndex,
      onTap: (index) async {
        /// 更新页面改为如下
        setState((){
          currentIndex = index;
        })
      },
      items: titles
      .asMap()
      .keys
      .map((e) => BottomNavigationBarItem(
        label: titles[e]))
      .toList(),
    )),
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

#### 2 AutomaticKeepAlive

> 只有需要的再缓存，否则会容易消耗内存

只需要混入mixin，同时添加相应操作。

注意要用\`StatefulWidget\`下的\`_PageState\`混入。

\`\`\`dart
class _PageState extends State<Page> with AutomaticKeepAliveClientMixin {

  @override
  Widget build(BuildContext context) {
    super.build(context); // 必须调用
    return Center(child: Text("Test"));
  }

  @override
  bool get wantKeepAlive => true; // 是否需要缓存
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
*   11`,123020454:`### 一、预览

参考：[Flutter 133: 图解自定义 ACEWaterButton 水波纹按钮](https://www.jianshu.com/p/5cc91af7ba6a)

![Image 1: 在这里插入图片描述](csdn-img/a3a9ef85bd.jpeg)

### 二、分析

*   内置圆为固定宽高矩形
*   使用**AnimationController**获取时间进度
*   外置圆为**Paint**绘制的动态宽高矩形，根据时间进度逐步更新透明度
*   Stack叠加内置矩形和外置矩形

#### 1 内置矩形

\`\`\`dart
Container(
  height: widget.innerHigh,
  width: widget.innerWidth,
  decoration: BoxDecoration(
    color: Colors.red,
    borderRadius: BorderRadius.circular(20.0)
  )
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

#### 2 水波纹

##### (1) 动画

当创建一个\`AnimationController\`时，需要传递一个vsync参数，它接收一个\`TickerProvider\`类型的对象，它的职责是创建\`Ticker\`。通常我们会讲\`SingleTickerProvideStateMixin\`添加到\`State\`的定义中，然后将\`State\`对象作为\`vsync\`的值。

**片段如下：**

\`\`\`dart
class _ACEWaterButtonState extends State<ACEWaterButton>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;

  @override
  void initState() {
    _controller = AnimationController(
        vsync: this, duration: widget.duration ?? Duration(milliseconds: 2000))
      ..repeat();
    super.initState();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }
  ...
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

##### (2) 画水波纹矩形

\`\`\`dart
class ACEWaterPainter extends CustomPainter {
  final double progress;
  final Color color;
  final double innerWidth;
  final double innerHigh;
  final double outerWidth;
  final double outerHigh;

  Paint _paint = Paint()..style = PaintingStyle.fill;

  ACEWaterPainter(this.progress, this.color, this.innerWidth, this.innerHigh, this.outerWidth, this.outerHigh);

  @override
  void paint(Canvas canvas, Size size) {
    _paint..color = color.withOpacity(1.0 - progress);

    double _changeW = innerWidth + (outerWidth - innerWidth) * progress;
    double _changeH = innerHigh + (outerHigh - innerHigh) * progress;

    canvas.translate(size.width/2, size.height/2);
    canvas.drawRRect(RRect.fromRectAndRadius(Rect.fromCenter(center: Offset(0, 0), width: _changeW, height: _changeH), Radius.circular(20.0)), _paint);
  }

  @override
  bool shouldRepaint(CustomPainter oldDelegate) => true;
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

### 三、完整代码

> 目前支持自定义如下参数
> 
> 
> 外置矩形宽高（可选，默认内置矩形2倍）
> 
> 
> 内置矩形宽高
> 
> 
> 颜色
> 
> 
> 单次时长（可选，默认2s）

\`\`\`dart
import 'package:flutter/material.dart';

class ACEWaterButton extends StatefulWidget {
  final double innerWidth;
  final double innerHigh;
  final double? outerWidth;
  final double? outerHigh;
  final Color color;
  final Duration? duration;

  const ACEWaterButton(this.color,
      {this.innerWidth = 68.0, this.innerHigh = 48.0, this.duration, this.outerWidth, this.outerHigh});

  @override
  _ACEWaterButtonState createState() => _ACEWaterButtonState();
}

class _ACEWaterButtonState extends State<ACEWaterButton>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;

  @override
  void initState() {
    _controller = AnimationController(
        vsync: this, duration: widget.duration ?? Duration(milliseconds: 2000))
      ..repeat();
    super.initState();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, child) {
        return Stack(
          alignment: Alignment.center,
          children: [
            CustomPaint(
                size: Size(widget.outerWidth ?? widget.innerWidth * 2, widget.outerHigh ?? widget.innerHigh * 2),
                painter: ACEWaterPainter(_controller.value, widget.color,
                    widget.innerWidth, widget.innerHigh, widget.outerWidth ?? widget.innerWidth * 2, widget.outerHigh ?? widget.innerHigh * 2)
            ),
            Container(
              height: widget.innerHigh,
              width: widget.innerWidth,
              decoration: BoxDecoration(
                color: widget.color,
                borderRadius: BorderRadius.circular(20.0)
              ),
            ),
          ],
        );
      }
    );
  }
}

class ACEWaterPainter extends CustomPainter {
  final double progress;
  final Color color;
  final double innerWidth;
  final double innerHigh;
  final double outerWidth;
  final double outerHigh;

  Paint _paint = Paint()..style = PaintingStyle.fill;

  ACEWaterPainter(this.progress, this.color, this.innerWidth, this.innerHigh, this.outerWidth, this.outerHigh);

  @override
  void paint(Canvas canvas, Size size) {
    _paint..color = color.withOpacity(1.0 - progress);

    double _changeW = innerWidth + (outerWidth - innerWidth) * progress;
    double _changeH = innerHigh + (outerHigh - innerHigh) * progress;

    canvas.translate(size.width/2, size.height/2);
    canvas.drawRRect(RRect.fromRectAndRadius(Rect.fromCenter(center: Offset(0, 0), width: _changeW, height: _changeH), Radius.circular(20.0)), _paint);
  }

  @override
  bool shouldRepaint(CustomPainter oldDelegate) => true;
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
*   90`,124113559:`#### 一、效果图

> GItHub地址：[liepin_crawler](https://github.com/jingluoguo/python_crawler/blob/main/liepin_crawler/liepin_crawler.py)

![Image 1: 在这里插入图片描述](csdn-img/5520416240.png)

#### 二、命令

\`\`\`
# enter the direction
cd liepin_crawler

# install packages
pip install requirements.txt

# python liepin_crawler [position] [page]
# eg.
python liepin_crawler python 1
\`\`\`

#### 三、使用

1.   在命令行中执行脚本，同时带入工作名称和页数。例如： \`python liepn_crawler java 1\`
2.   通过 [猎聘网](http://www.liepin.com/)获取所需要的class标签
3.   使用BeautifulSoup4解析class标签
4.   获取所需要的数据

#### 四、源码

\`\`\`
# coding=utf-8
import urllib.request
from bs4 import BeautifulSoup
from urllib.parse import quote
import sys
import time

class Main:
	def index(self,keyboard,i):
		# splice send request link.
		link="https://www.liepin.com/zhaopin/?key=" + quote(keyboard) + "&currentPage="+str(i)
		# request headers information.
		headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.10; rv:47.0) Gecko/20100101 Firefox/47.0"}
		# send request.
		req=urllib.request.Request(link,headers=headers)
		# get response information.
		response = urllib.request.urlopen(req)
		# set utf-8 format to prevent garbled code.
		html = response.read().decode("utf-8")
		# process relevant web page data with beautifulsoup.
		soup=BeautifulSoup(html,'html.parser')
		# get the class where the data we need, including job title, working years and other information.
		sojob_result=soup.find("div",class_='left-list-box')
		
		list=sojob_result.find_all("li")
		# job info
		for x in range(0,len(list)):
			if list[x].find("div", class_='job-title-box') is not None:
		   	  	# job name
				job_name=list[x].find("div", class_='job-title-box').find("div", class_='ellipsis-1').get_text().strip()

				# require
				requirement = ""
				labels_tags=list[x].find_all("span", class_='labels-tag')
				for y in range(0, len(labels_tags)):
					requirement += labels_tags[y].get_text().strip()
					if y < len(labels_tags):
						requirement += ","

				# work place
				work_city=list[x].find("div", class_='job-title-box').find("span", class_='ellipsis-1').get_text().strip()

				# whether to hire urhently
				hot = 1
				if list[x].find("div", class_='job-tag') is not None:
					hot =1
				else:
					hot = 0

				# salary
				salary_down = "negotiable"
				salary_up = "negotiable"
				# year-end awards
				final_wage="None"
				job_salary=list[x].find("span", class_='job-salary').get_text().strip()
				if "·" in job_salary:
					final_wage=job_salary.split("·")[1]
					job_salary=job_salary.split("·")[0]
				if "-" in job_salary:
					salary_down=float(job_salary.split("-")[0])*1000
					salary_up=float(job_salary.split("-")[1].strip("k"))*1000

				# company name
				company_name=list[x].find("span", class_='company-name').get_text().strip()

				# company tags
				company_tags=list[x].find("div", class_='company-tags-box ellipsis-1').find_all("span")
				# industry
				industry = company_tags[0].get_text().strip()
				# company status
				company_status = "undisclosed"
				if len(company_tags) == 3:
					company_status = company_tags[1].get_text().strip()
				# company size
				company_size = company_tags[len(company_tags) - 1].get_text().strip()
				# outprint
				print("job_name: {0}, requirement: {1} work_city: {2}, hot: {3}, salary: {4} - {5}, year-end_awards: {6}, company_name: {7}, industry: {8}, company_status: {9}, company_size: {10}".format(job_name, requirement, work_city, hot, salary_down, salary_up, final_wage, company_name, industry, company_status, company_size))

if __name__=="__main__":
	keyboard = sys.argv[1]
	pages = sys.argv[2]
	for page in range(0,int(1)):
		Main().index(keyboard,pages);
\`\`\``,136025741:`> 从 Android 12 开始，SplashScreen API 可让应用通过动画启动，包括启动时的进入应用动作、显示应用图标的启动画面，以及向应用本身的过渡。SplashScreen 是 Window，因此涵盖 Activity[官方文档](https://developer.android.google.cn/develop/ui/views/launch/splash-screen)

**相关属性**

1.   \`windowSplashScreenBackground\`属性单色填充背景

\`\`\`xml
<item name="android:windowSplashScreenBackground">@android:color/holo_orange_light</item>
\`\`\`

*   1

1.   \`windowSplashScreenAnimatedIcon\` 替换默认的窗口中心的启动画面图标。如果该对象可通过 \`AnimationDrawable\`和 \`AnimatedVectorDrawable\`呈现动画效果和进行绘制，还需要设置 \`windowSplashScreenAnimationDuration\`以在显示起始窗口的同时播放动画。

\`\`\`xml
<item name="android:windowSplashScreenAnimatedIcon">@drawable/logo</item>
\`\`\`

*   1

1.   \`windowSplashScreenAnimationDuration\`指定启动画面图标动画的时长。设置后对实际启动画面的显示时间不会有影响，可以在自定义启动画面退出动画时使用 \`SplashScreenView#getIconAnimationDuration\`检索图标动画的时长，单位为ms。[让启动画面显示更长时间](https://developer.android.google.cn/develop/ui/views/launch/splash-screen?hl=zh_cn)。

\`\`\`xml
<item name="android:windowSplashScreenAnimationDuration">500</item>
\`\`\`

*   1

1.   \`windowSplashScreenIconBackgroundColor\`设置启动画面图标后面的背景。当窗口背景与图标之间的颜色对比度不够高时，起到颜色过渡的作用。

\`\`\`xml
<item name="android:windowSplashScreenIconBackgroundColor">@android:color/holo_purple</item>
\`\`\`

*   1

1.   \`windowSplashScreenBrandingImage\`设置要显示在启动画面底部的品牌logo图片。**但是Google不建议使用**

\`\`\`xml
<item name="android:windowSplashScreenBrandingImage">@drawable/logo_icon</item>
\`\`\`

*   1

* * *

**以下有两种方式调整SplashScreen**

### 一、禁止使用SplashScreen

位置：\`android/app/src/main/res/values-v31/styles.xml\`

通过\`AndroidManifest.xml\` 内的\`android:theme="@style/LaunchTheme"\` 找到使用的主题名称为\`LaunchTheme\` ，找到\`v31/style.xml\` 修改为如下

\`\`\`xml
<style name="LaunchTheme" parent="Theme.AppCompat.Light.NoActionBar">
    <!-- 不显示SplashScreen -->
    <item name="android:windowNoTitle">true</item>
    <item name="android:windowBackground">@android:color/transparent</item>
    <item name="android:windowIsTranslucent">true</item>
    <item name="android:screenOrientation">portrait</item>
    <item name="android:statusBarColor">@android:color/transparent</item>
</style>
\`\`\`

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

### 二、修改

**颜色资源文件位置**

位置：\`android/app/src/main/res/values/colors.xml\`

\`\`\`xml
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="red">#ff0000</color>
    <color name="splash_screen_background">#7B5AB6</color>
</resources>
\`\`\`

*   1
*   2
*   3
*   4
*   5

修改位置同上

\`\`\`xml
<style name="LaunchTheme" parent="Theme.AppCompat.Light.NoActionBar">
    <!-- Show a splash screen on the activity. Automatically removed when
         Flutter draws its first frame -->
    <item name="android:windowSplashScreenBackground">@color/splash_screen_background</item>
    <item name="android:windowSplashScreenIconBackgroundColor">@color/red</item>
    <item name="android:windowSplashScreenAnimatedIcon">@drawable/news_avd_v02</item>
    <item name="android:windowSplashScreenAnimationDuration">500</item>
    <item name="android:windowSplashScreenBrandingImage">@drawable/news_avd_v02</item>
</style>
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

1.   如果\`windowSplashScreenAnimatedIcon\` 非透明背景，且不是圆形，则会被裁剪成圆，此时\`windowSplashScreenIconBackgroundColor\` 不显示
2.   如果\`windowSplashScreenAnimatedIcon\` 为动效，但是未设置\`windowSplashScreenAnimationDuration\` ，则展示静止`,136026471:`#### 一、新建图片资源

![Image 1: 在这里插入图片描述](csdn-img/bc274d9285.png)

只需要添加2x、3x的图片资源即可

#### 二、修改LaunchScreen.storyboard

1.   选择image组件
2.   此处填写图片资源文件的名字，会自动匹配的`,136042998:`*   在AndroidManifest.xml配置

\`\`\`xml
<application
     //....
            >
         //...
        <!-- [START firebase_service] -->
        <service
            android:name=".messaging.MyFirebaseMessagingService">
            <intent-filter>
                <action android:name="com.google.firebase.MESSAGING_EVENT"/>
            </intent-filter>
        </service>
        <!-- [END firebase_service] -->
				//...
</application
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

*   点击通知栏后,会回调onNewIntent(),配置如下

\`\`\`xml
<activity android:name=".activity.CloudMessagingActivity"
          android:launchMode="singleTask"> <!-- 设置启动模式 -->
          <intent-filter>
             <action android:name="android.intent.action.MAIN"/>
             <category android:name="android.intent.category.LAUNCHER"/>
          </intent-filter>
</activity>
\`\`\`

*   1
*   2
*   3
*   4
*   5
*   6
*   7

*   获取到值的方法

\`\`\`kotlin
override fun onNewIntent(intent: Intent) {
    super.onNewIntent(intent)
    setIntent(intent)
    processIntent()
		// 打印intent.extras 获取到的值可能会是Bundle[mParcelledData.dataSize=1316], 直接当成Map循环解开就可以
    var bundles = intent.extras

    // 此处解析实际值
    if(bundles != null) {
        for (key in bundles.keySet()) {
            val value: Any? = bundles.get(key)
            Log.d(tag, "\${key} \${value.toString()}"
            )
        }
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
*   16`};export{n as default};

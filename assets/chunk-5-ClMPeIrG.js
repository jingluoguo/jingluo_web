const n={121010302:`### 一、配置环境

#### 1 启动APache

Mac系统本身自带Apache，所以可以直接打开。以下为两种方式：

*   打开“系统设置偏好(System Preferences)” -> “共享(Sharing)” -> “Web共享(Web Sharing)”
*   打开“终端(terminal)“，然后输入\`sudo apachectl start\`，使Apache运行。 
    *   开启Apache就是开启Web共享，这时输入“http://localhost”，就可以看到“It works！”的页面
    *   Apache默认根目录位于“/Library/WebServer/Documents/”

#### 2 运行PHP

1.   在终端运行\`sudo vi /etc/apache2/httpd.conf\`找到\`“#LoadModule php5_module libexec/apache2/libphp(数字).so”\`，去掉前面的#号。
2.   运行\`sudo cp /etc/php.ini.default /etc/php.ini\`，这样就可以通过\`php.ini\`来配置各种PHP功能了。
3.   运行\`sudo apachectl restart\`，重启Apache，之后就可以使用。

### 二、修改PHP默认根目录

1.   打开文件\`/private/etc/apache2/httpd.conf\`找到**DocumentRoot**修改为自定义路径

![Image 1: 在这里插入图片描述](csdn-img/e146d68b78.png)

1.   重启apache服务：\`sudo apachectl restart\`

### 三、问题

#### 1 PHP连接MYSQL 报错"No such file or directory“

**原因**：因为Mac下默认\`php.ini\`配置的\`default_socket\`在\`/var/mysql/mysql.socket\`，而后安装的\`mysql\`的\`socket\`文件大多在\`/tmp/mysql.socket\`。

**解决**：

1.   进入\`mysql\`后 输入\`status\`查看\`UNIX socket:\`值。
2.   终端进入\`/private/etc/php.ini\`，修改\`mysqli.default_socket\`、\`pdo_mysql.default_socket\`的值为第一步拿到的值。

#### 2 the server requested authentication method unknown to the client

**原因**：MySQL 8.x中，caching_sha2_password是默认的身份验证插件，而不是以往的mysql_native_password。

**解决**：

进入mysql命令框后执行如下：

\`\`\`
use mysql  
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY '你的密码';  
FLUSH PRIVILEGES;
\`\`\`

mysql

*   1
*   2
*   3

#### 3 Mysql更改密码时\`Your password does not satisfy the current policy requirements\`

**原因**：新设置密码不符合密码策略

**解决**：

1.   查看 mysql 初始的密码策略

输入语句\`SHOW VARIABLES LIKE 'validate_password%';\` 进行查看。

1.   修改\`validate_password_policy\`

输入设值语句\`set global validate_password_policy=LOW;\``,121031149:`### 一、前言

bootstrap-table分页分为客户端(client)分页和服务端(server)分页。即前端分页和后端分页。

### 二、源码

\`\`\`
(function() {
  $('#table').bootstrapTable({
        url: "接口地址",
        method: 'GET',  // 请求方式
        search: true,
        cache:false,
        clickToSelect:true,
        pageSize: 10,
        pageNumber: 1,
        pagination: true,
        showToggle: true,
        showColumns: true,
        undefinedText: "空",//当数据为 undefined 时显示的字符
        sidePagination: "server", //服务端处理分页
        queryParams : function(params) {//上传服务器的参数
          var temp = {
            page : params.offset/10 + 1,// SQL语句起始索引
          };
          return temp;
        },
        responseHandler: function (res) { // 将response转为bootstrap-table能接受的数据格式
          let data = {
            total: res.total,
            rows: res.data
          };
    　　  return data;
        },
        iconSize: 'outline',
        toolbar: '#sliderToolbar',
        icons: {
          refresh: 'glyphicon-repeat',
          toggle: 'glyphicon-list-alt',
          columns: 'glyphicon-list'
        },
    columns: [{
        field: 'id',
        title: '编号',
        align: 'center',
        sortable: true,
      }, {
        field: 'name',
        title: '名称',
        align: 'center'
      }, {
        field: 'price',
        title: '价格',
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
      }
    ]
  });
})();
\`\`\``,121543061:`#### 一、效果图

![Image 1: 在这里插入图片描述](csdn-img/f450eed0ac.png)

#### 二、命令

\`\`\`shell
pip install beautifulsoup4
pip install pypinyin
pip install requests
pip install urllib3
\`\`\`

*   1
*   2
*   3
*   4

#### 三、思路

1.   解析指定网站内，选择具体城市和年份选择后的网址的变化
2.   手动拼接网址，将拼接完的网址放到数组内
3.   使用requests包进行请求网址，获取源码
4.   使用beautifulsoup进行解析
5.   写到文本内

#### 四、具体代码实现

\`\`\`python
#encoding:utf-8
import requests
from bs4 import BeautifulSoup
import pypinyin
import random
import urllib
import urllib.request
import re

import sys

headers = {
'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/86.0.4240.198 Safari/537.36'
}
urllist=[]
def get_data():
	file = open('all_city_weather.txt','a+',newline='')
	file.writelines("城市,日期,星期,最高温度,最低温度,天气,风向"+"\\n")
	for url in urllist:
		real_url = url.split(",")[1]
		print(real_url);
		response = requests.get(real_url,headers=headers)
		soup = BeautifulSoup(response.text, 'html.parser')
		weather_list = soup.select('div[class="tian_three"]')
		for weather in weather_list:
			ul_list = weather.select('ul')
			for ul in ul_list:
				li_list= ul.select('li')
				for li in li_list:
					div_list = li.select('div')
					string_div = f'''{url.split(",")[0]},'''
					for div in div_list:
						row_data = div.string
						if "℃" in row_data:
							string_div += f'''{row_data},'''
						elif " 星期" in row_data:
							data = row_data.split(" ")[0]
							week = row_data.split(" ")[1]
							string_div += f'''{data},'''
							string_div += f'''{week},'''
						else:
							string_div += f'''{row_data}'''
					print(string_div)
					file.writelines(string_div+"\\n")
	file.close()
def main(areas,years):
	for area in areas:
		area_pinyin = pypinyin.slug(area, separator='')
		for year in years:
			for month in range(1,13):
				urllist.append("%s,http://lishi.tianqi.com/%s/%d%02d.html"%(area,area_pinyin,year,month))
	get_data()

if __name__ == '__main__':
	areas = ["南昌"]
	years = [2020]
	main(areas,years)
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

#### 五、使用

##### 1. 可在areas内指定具体城市，目前仅有“南昌”

##### 2. 可在years内指定具体年份，目前仅有“2020”

##### 3. 目前运行结果存储到同脚本文件相同路径内的“all_city_weather.txt”`,121623069:`### 一、前言

首先先看一下flutter自带的目录

| 文件或目录 | 说明 |
| --- | --- |
| .dart_tool | 记录了一些dart工具库所在的位置和信息 |
| .idea | android studio 是基于idea开发的，.idea 记录了项目的一些文件的变更记录 |
| **android** | Android项目文件夹 |
| **ios** | iOS项目文件夹 |
| **lib** | lib文件夹内存放我们的dart语言代码 |
| test | 用于存放我们的测试代码 |
| .gitignore | git忽略配置文件 |
| .metadata | IDE 用来记录某个 Flutter 项目属性的的隐藏文件 |
| .packages | pub 工具需要使用的，包含 package 依赖的 yaml 格式的文件 |
| flutter_app.iml | 工程文件的本地路径配置 |
| pubspec.lock | 当前项目依赖所生成的文件 |
| **pubspec.yaml** | 当前项目的一些配置文件，包括依赖的第三方库、图片资源文件等 |
| README.md | READEME文件 |

这就是flutter自带的目录，大概接触过的都懂。但是，在开发中如何编写目录更为重要，也就是\`lib\`内如何将代码分配及编写。一个良好的目录结构能让人快速上手，也能让开发人员快速对过往代码进行优化。接下来就是我习惯性的代码结构。

### 二、开发目录结构

#### 1 data

> 这里面包含实体类、网络请求及相关方法或结构

| 文件或目录 | 说明 |
| --- | --- |
| model | 实体类数据结构，toJson或fromJson |
| api | 网络请求，eg. dio请求封装 |
| services | 网络请求结构封装，eg. dio请求封装 |

##### (1) model

以下以一个用户的实体类来举例（**空安全**）

\`\`\`dart
class UserInfo {
  int? id;
  String? img;
  String? thumbimg;
  String? userName;
  String? intro;

  UserInfo({this.id, this.img, this.thumbimg, this.userName, this.intro});

  UserInfo.fromJson(Map<String, dynamic> json) {
    memberId = json['id'];
    img = json['img'];
    thumbimg = json['thumbimg'];
    userName = json['userName'];
    intro = json['intro'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = new Map<String, dynamic>();
    data['id'] = this.id;
    data['img'] = this.img;
    data['thumbimg'] = this.thumbimg;
    data['userName'] = this.userName;
    data['intro'] = this.intro;
    return data;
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

之前同事找到了一个快速生成实体类的网站，是个很不错的网站：[JsonToDart](https://javiercbk.github.io/json_to_dart/)

##### (2) api

主要为网络请求封装，以下为实例

\`\`\`dart
static Future<Map<dynamic, dynamic>> testApi(args, er) async {
  var response = await HttpUtil().post(
    '/testApi',
    {
      "args": args,
      "er": er
    }
  );
  return response;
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

##### (3) services

封装网络请求及相关组件

\`\`\`dart
class HttpUtil {

  Dio? dio;
  static HttpUtil _instance = HttpUtil._internal();
  factory HttpUtil() => _instance;

  HttpUtil._internal() {
    // BaseOptions、Options、RequestOptions 都可以配置参数，优先级别依次递增，且可以根据优先级别覆盖参数
    BaseOptions options = new BaseOptions(
      // 请求基地址,可以包含子路径
      baseUrl: baseUrl,

      // baseUrl: storage.read(key: STORAGE_KEY_APIURL) ?? SERVICE_API_BASEURL,
      //连接服务器超时时间，单位是毫秒.
      connectTimeout: 10000,

      // 响应流上前后两次接受到数据的间隔，单位为毫秒。
      receiveTimeout: 5000,

      // Http请求头.
      headers: {
        HttpHeaders.acceptHeader:"accept: multipart/form-data"
      },

      /// 请求的Content-Type，默认值是"application/json; charset=utf-8".
      /// 如果您想以"application/x-www-form-urlencoded"格式编码请求数据,
      /// 可以设置此选项为 \`Headers.formUrlEncodedContentType\`,  这样[Dio]
      /// 就会自动编码请求体.
      contentType: 'application/json; charset=utf-8',

      /// [responseType] 表示期望以那种格式(方式)接受响应数据。
      /// 目前 [ResponseType] 接受三种类型 \`JSON\`, \`STREAM\`, \`PLAIN\`.
      ///
      /// 默认值是 \`JSON\`, 当响应头中content-type为"application/json"时，dio 会自动将响应内容转化为json对象。
      /// 如果想以二进制方式接受响应数据，如下载一个二进制文件，那么可以使用 \`STREAM\`.
      ///
      /// 如果想以文本(字符串)格式接收响应数据，请使用 \`PLAIN\`.
      responseType: ResponseType.json,
    );

    dio = new Dio(options);

    // Cookie管理
    // CookieJar cookieJar = CookieJar();
    // dio.interceptors.add(CookieManager(cookieJar));
  }

  /// restful get 操作
  Future get(
      String path,
      {
        Options? options,
      }) async {
    var response = await dio!.post(
      path,
      options: options,
    );
    return response.data;
  }

  /// restful post 操作
  Future post(
      String path,
      dynamic data,
      {
        Options? options,
      }) async {
    var response = await dio!.post(
      path,
      queryParameters: data,
      options: options,
    );
    return response.data;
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

#### 2 utils

> 主要为封装的方法或组件

| 文件或目录 | 说明 |
| --- | --- |
| method | 例如加密策略、计算缓存大小、获取手机和应用信息等方法 |
| widget | 例如封装Text组件、toast信息、获取头部安全距离等组件 |

#### 3 theme

> 软件相关的方法或组件

| 文件或目录 | 说明 |
| --- | --- |
| utils | 例如通用依赖包引用、自适应适配宽高单元、多语言等 |
| values | 例如通用色值、静态资源、全局变量(eg.evenbus)等 |

#### 4 routes

> 软件相关的方法或组件

| 文件或目录 | 说明 |
| --- | --- |
| app_routes | 路由名称或别名 |
| app_pages | 路由绑定、初始化首个页面等 |

#### 5 modules

> 主要页面，比如登录页面、我的页面等

以下为登录页面module

##### (1) login_bindings

主要为将controller初始化

##### (2)login_controller

类似于MVC内C层

##### (3)login_page

登陆页面

### 三、总结构

*   app 
    *   data 
        *   api
        *   model
        *   services

    *   modules 
        *   login_module 
            *   login_bindings
            *   login_controller
            *   login_page

    *   routes 
        *   app_routes.dart
        *   app_pages.dart

    *   theme 
        *   utils
        *   values

    *   utils 
        *   method
        *   widget

*   main.dart`,121667198:`### 一、前言

目前好多照片都已经抹掉了设备信息、拍摄时间和GPS信息这种比较隐私的信息，除去这这种信息，其他的信息一般照片都能拿到。文末会给出可以查到完整信息的图片做参考。

### 二、准备

主要是用\`python\`的[ExifRead](https://pypi.org/project/ExifRead/)库获取照片信息

### 三、代码实现

#### 1 安装依赖包

\`pip install exifread\`

#### 2 具体代码

\`\`\`python
# -*- coding: utf-8 -*-
import exifread

def read():
	with open("001.jpg", 'rb') as f:
		tags = exifread.process_file(f)
		for tag in tags.keys():
			if tag not in ('JPEGThumbnail', 'TIFFThumbnail', 'Filename', 'EXIF MakerNote'):
				print("%s:, %s" % (tag, tags[tag]))

if __name__ == '__main__':
	read()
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

### 四、参数详解

#### 1 程序运行后结果

\`\`\`python
Image Make:, HUAWEI
Image Model:, Che1-CL20
Image Orientation:, Horizontal (normal)
Image XResolution:, 72
Image YResolution:, 72
Image ResolutionUnit:, Pixels/Inch
Image YCbCrPositioning:, Centered
Image ExifOffset:, 156
GPS GPSLatitudeRef:, N
GPS GPSLatitude:, [36, 15, 241699/10000]
GPS GPSLongitudeRef:, E
GPS GPSLongitude:, [117, 6, 35211/2500]
GPS GPSAltitudeRef:, 0
GPS GPSAltitude:, 1501
GPS GPSTimeStamp:, [21, 27, 57]
GPS GPSProcessingMethod:, ASCII
GPS GPSDate:, 2016:05:16
Image GPSInfo:, 546
Thumbnail Compression:, JPEG (old-style)
Thumbnail XResolution:, 72
Thumbnail YResolution:, 72
Thumbnail ResolutionUnit:, Pixels/Inch
Thumbnail JPEGInterchangeFormat:, 858
Thumbnail JPEGInterchangeFormatLength:, 6885
EXIF ExposureTime:, 1/3099
EXIF FNumber:, 2
EXIF ISOSpeedRatings:, 100
EXIF ExifVersion:, 0220
EXIF DateTimeOriginal:, 2016:05:17 05:27:58
EXIF DateTimeDigitized:, 2002:12:08 12:00:00
EXIF ComponentsConfiguration:, YCbCr
EXIF ShutterSpeedValue:, 11597/1000
EXIF ApertureValue:, 2
EXIF Flash:, Flash did not fire, auto mode
EXIF FocalLength:, 379/100
EXIF FlashPixVersion:, 0100
EXIF ColorSpace:, sRGB
EXIF ExifImageWidth:, 4208
EXIF ExifImageLength:, 2368
Interoperability InteroperabilityIndex:, R98
Interoperability InteroperabilityVersion:, [48, 49, 48, 48]
EXIF InteroperabilityOffset:, 516
EXIF ExposureIndex:, 94
EXIF WhiteBalance:, Auto
EXIF FocalLengthIn35mmFilm:, 27
EXIF GainControl:, Low gain up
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

#### 2 参数对比

如1所得到的结果非专业人员不太好理解，所以，我找到了一个解析的网站，大家可以对比判断结果。[图虫EXIF查看器](https://exif.tuchong.com/)

### 五、测试样例

[样例图片](https://gitee.com/jingluoonline/resource-pool/tree/master/getPhotoEXIF)`,121775507:`### 一、前言

最近在做的一个app，有个需要是需要调起摄像头进行录像，同时提交时，后台需要知道视频的时长及大小。基于这个需求，所以总结一下开发记录

### 二、引用

#### 1 image_picker

功能：调起摄像头，照片或视频拍摄和选取都可。

地址：https://pub.dev/packages/image_picker

#### 2 video_player

功能：视频播放，这里主要用于解析视频。

地址：https://pub.dev/packages/video_player

### 三、使用

#### 1 代码实现

\`\`\`dart
import 'package:image_picker/image_picker.dart';
import 'package:video_player/video_player.dart';

late VideoPlayerController _controller;

/// 录屏
Future _testRecordTheScreen() async {
  /// 打开摄像头录制视频，并限制时长5min
  PickedFile? image = await ImagePicker().getVideo(
    source: ImageSource.camera,
    maxDuration: Duration(minutes: 5)
  );
  
  if(image != null){
    /// 视频绝对路径地址
    String path = image.path;
    File f = File(path);
    /// 文件大小，单位：B
    int fileSize = 0;
    /// 视频时长，单位：秒
    int seconds = 0;
    _controller = VideoPlayerController.file(f);
    _controller.initialize().then((value) {
      _controller.setLooping(true);
      seconds = _controller.value.duration.inSeconds;
      fileSize=f.lengthSync();
    });
    /// 视频名称
    var name = path.substring(path.lastIndexOf("/") + 1, path.length);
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

#### 2 文件大小格式转换

\`\`\`dart
renderSize(double value) {
  if (value == 0.0) {
    return "0.00B";
  }
  List<String> unitArr = []
    ..add('B')
    ..add('K')
    ..add('M')
    ..add('G');
  int index = 0;
  while (value > 1024) {
    index++;
    value = value / 1024;
  }
  String size = value.toStringAsFixed(2);
  return size + unitArr[index];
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

#### 3 格式化时间

\`\`\`dart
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
*   11`,121838007:`### 一、前言

使用第三方包来快速接入支付宝支付和微信支付

### 二、配置及使用

#### 1 通用配置

##### (1) 配置\`Associated Domains\`

如图所示，有关\`universal links\`可以去\`Mob\`内配置，里面免费提供。

![Image 1: 在这里插入图片描述](csdn-img/785f22ef6e.png)

##### (2) iOS/Runner/Info.plist内配置

放在最高级的\`dict\`内

\`\`\`dart
<key>LSApplicationQueriesSchemes</key>
	<array>
		<string>https</string>
		<string>http</string>
		<string>weixin</string>
		<string>weixinULAPI</string>
        <string>alipays</string>
	</array>
	<key>CFBundleURLTypes</key>
	<array>
        <dict>
            <key>CFBundleTypeRole</key>
            <string>Editor</string>
            <key>CFBundleURLName</key>
            <string>alipay</string>
            <key>CFBundleURLSchemes</key>
            <array>
                <string>tobiasexample</string>
            </array>
        </dict>
    </array>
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

#### 2 微信支付

##### (1) 第三方

[fluwx](https://pub.dev/packages/fluwx)

##### (2) 使用

里面所有信息都是后台所提供的，直接对接即可。

\`\`\`dart
import 'package:fluwx/fluwx.dart';

/// 微信支付
paymentWechat(orderInfo) async {
  /// 判断手机上是否安装微信
  var result = await isWeChatInstalled;
  if(result){
    await payWithWeChat(
      appId: orderInfo['appid'],
      partnerId: orderInfo['partnerid'],
      prepayId: orderInfo['prepayid'],
      packageValue: orderInfo['package'],
      nonceStr: orderInfo['noncestr'],
      timeStamp: int.parse(orderInfo['timestamp']),
      sign: orderInfo['paySign'],
    );
    weChatResponseEventHandler.distinct().listen((event) {
      if(event.errCode == 0){
        toastShow("支付成功");
        Get.back(result: true);
      } else {
        toastShow("支付失败");
      }
    });
  } else {
    toastShow('该手机上未安装微信,请选择其他支付方式');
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

#### 3 支付宝支付

#### (1) 第三方

[tobias](https://pub.dev/packages/tobias)

##### (2) 使用

后台提供\`orderInfo\`，直接使用即可

\`\`\`dart
/// 支付宝支付
void toAliPay(orderInfo) async {
  //检测是否安装支付宝
  var result = await tobias.isAliPayInstalled();
  if(result){
    var payResult = await tobias.aliPay(orderInfo);

    if (payResult['result'] != null) {
      if (payResult['resultStatus'] == '9000') {
        toastShow("支付宝支付成功");
        Get.back(result: true);
      } else if (payResult['resultStatus'] == '6001') {
        toastShow("支付宝支付失败");
      } else {
        toastShow("未知错误");
      }
    }
  } else {
    toastShow("未安装支付宝");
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
*   21`,121931055:`### 一、依赖

只需要原生\`io\`和\`services\`即可。

功能主要为可以自定义\`AppBar\`及整体页面布局。

#### 1. 状态栏管理

主要使用如下

\`\`\`dart
import 'dart:io';
import 'package:flutter/services.dart';

SystemUiOverlayStyle value;
if(Platform.isAndroid){
  value = SystemUiOverlayStyle(
    statusBarColor: Colors.transparent, /// 安卓系统状态栏存在底色，所以需要加这个
    statusBarIconBrightness: Brightness.dark, /// 状态栏字体颜色
  );
} /// 仅IOS可直接使用：SystemUiOverlayStyle.dark, 状态栏主题色，表现为dart：黑色，light：白色
AnnotatedRegion<SystemUiOverlayStyle>(
  value: value
  child: Scaffold(
    body: Widget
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
*   9
*   10
*   11
*   12
*   13
*   14
*   15
*   16

### 二、使用

\`\`\`dart
import 'dart:io';
import 'package:flutter/services.dart';

customerTheme(bool inset, SystemUiOverlayStyle value, Widget body, {BoxDecoration? boxDecoration, Function()? onTap, bool willPop = false}){
  if(Platform.isAndroid){
    value = SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.dark,
    );
  }
  return AnnotatedRegion<SystemUiOverlayStyle>(
      value: value,
      child: Scaffold(
          resizeToAvoidBottomInset: inset, /// true时body和scaffold的浮动窗口小部件应自行调整大小，避免键盘弹出时溢出
          body: willPop ? WillPopScope( /// 阻止左滑动或安卓返回键退出
            onWillPop: () async {
              return true;
            },
            child: GestureDetector(
              onTap: onTap,
              child: Container(
                height: double.infinity,
                width: double.infinity,
                decoration: boxDecoration,
                child: body,
                margin: EdgeInsets.only(top: 10.dp),
              ),
            ),
          ) : GestureDetector(
            onTap: onTap,
            child: Container(
              height: double.infinity,
              width: double.infinity,
              decoration: boxDecoration,
              child: Column(
                children: [
                  Get.getHeightBox(10.dp),
                  Expanded(child: body)
                ],
              ),
            ),
          )
      )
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
*   45`,121949225:`### 一、前言

有时候总会遇到一些奇怪的需求，比如奇形怪状的Widget，今天主要搞一下如何实现这是Widget。

![Image 1: 在这里插入图片描述](csdn-img/15fdf756c6.png)

### 二、实现

#### 1. ClipOval

> 默认：子组件为正方形时裁剪成内贴圆形；为矩形时剪裁成内贴椭圆。
> 
> 
> 也可自定义Rect参数进行裁剪局域

##### (1) 方法

\`\`\`dart
ClipOval({Key? key, this.clipper, this.clipBehavior = Clip.antiAlias, Widget? child})
      : assert(clipBehavior != null),
        super(key: key, child: child);
\`\`\`

运行

*   1
*   2
*   3

##### (2) 使用

\`\`\`dart
ClipOval(
  clipper: MyClipOval(),
  child: Container(
    width: 100,
    height: 100,
    color: Colors.red,
    child: Center(
      child: Text("ClipOval"),
    ),
  ),
)

class MyClipOval extends CustomClipper<Rect> {

  @override
  bool shouldReclip(CustomClipper<Rect> oldClipper) => false;

  @override
  Rect getClip(Size size) {
    return Rect.fromLTRB(10.0, 10.0, size.width,  size.height);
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

#### 2. ClipRRect

> 将子组件剪裁为圆角矩形

##### (1) 方法

\`\`\`dart
const ClipRRect({
    Key? key,
    this.borderRadius = BorderRadius.zero,
    this.clipper,
    this.clipBehavior = Clip.antiAlias,
    Widget? child,
  }) : assert(borderRadius != null || clipper != null),
       assert(clipBehavior != null),
       super(key: key, child: child);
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

##### (2) 使用

\`\`\`dart
ClipRRect(
  borderRadius: BorderRadius.circular(20.dp),
  child: Container(
    width: 100,
    height: 100,
    color: Colors.red,
    child: Center(
      child: Text("ClipRRect"),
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
*   11

#### 3. ClipRect

> 将子组件剪裁为给定的矩形大小

##### (1) 方法

\`\`\`dart
const ClipRect({ Key? key, this.clipper, this.clipBehavior = Clip.hardEdge, Widget? child })
  : assert(clipBehavior != null),
super(key: key, child: child);
\`\`\`

运行

*   1
*   2
*   3

##### (2) 使用

\`\`\`dart
ClipRect(
  clipBehavior: Clip.antiAlias,
  child: Container(
    width: 150,
    height: 100,
    color: Colors.red,
    child: Image.network(
      'https://img0.baidu.com/it/u=3436810468,4123553368&fm=26&fmt=auto',
      fit: BoxFit.cover,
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
*   11
*   12

\`clipBehavior\`参数：

*   \`none\`：不裁剪
*   \`hardEdge\`：裁剪但不应用抗锯齿，裁剪速度比\`none\`模式慢一点，但比其他方式快。
*   \`antiAlias\`：裁剪而且抗锯齿，以实现更平滑的外观。裁剪速度比\`antiAliasWithSaveLayer\`快，比\`hardEdge\`慢。
*   \`antiAliasWithSaveLayer\`：带有抗锯齿的剪辑，并在剪辑之后立即保存\`saveLayer\`。

#### 4. ClipPath(消耗较大)

> 自定义裁剪方式

##### (1) 方法

\`\`\`dart
const ClipPath({
  Key? key,
  this.clipper,
  this.clipBehavior = Clip.antiAlias,
  Widget? child,
}) : assert(clipBehavior != null),
super(key: key, child: child);
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7

##### (2) 使用

\`\`\`dart
ClipPath(
  clipper: MyClipper(),
  child: Container(
    width: 100,
    height: 100,
    color: Colors.red,
    child: Center(
      child: Text("ClipPath"),
    ),
  ),
)

class MyClipper extends CustomClipper<Path> {

  @override
  Path getClip(Size size) {
    Path path = Path();
    /// 起点
    path.moveTo(10, 0);
    /// 二阶贝塞尔曲线画弧，前两个为控制点坐标，后两点为终点坐标
    path.quadraticBezierTo(10, 10, 0, 10);
    /// 链接回到指定点
    path.lineTo(0, 90);
    path.quadraticBezierTo(10, 90, 10, 100);
    path.lineTo(90, 100);
    path.quadraticBezierTo(90, 90, 100, 90);
    path.lineTo(100, 10);
    path.quadraticBezierTo(90, 10, 90, 0);
    return path;
  }

  @override
  bool shouldReclip(CustomClipper<Path> oldClipper) => false;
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
*   35`,121968891:`#### 文章目录

*       *           *   [1. Git忽略规则(.gitignore配置）不生效原因和解决](https://blog.csdn.net/qq_38779672/article/details/121968891#1_Gitgitignore_1)
        *               *   [(1) 原因](https://blog.csdn.net/qq_38779672/article/details/121968891#1__3)
            *   [(2) 解决](https://blog.csdn.net/qq_38779672/article/details/121968891#2__7)

        *   [2. fatal: unable to access ‘https://github.com/.../‘: LibreSSL SSL_connect: SSL_ERROR_SY](https://blog.csdn.net/qq_38779672/article/details/121968891#2_fatal_unable_to_access_httpsgithubcom_LibreSSL_SSL_connect_SSL_ERROR_SY_14)
        *               *   [(1) 原因](https://blog.csdn.net/qq_38779672/article/details/121968891#1__16)
            *   [(2) 解决](https://blog.csdn.net/qq_38779672/article/details/121968891#2__20)

#### 1. Git忽略规则(.gitignore配置）不生效原因和解决

##### (1) 原因

本地存在缓存或已经纳入版本管理中

##### (2) 解决

\`\`\`shell
git rm -r --cached .
git add .
\`\`\`

*   1
*   2

#### 2. fatal: unable to access ‘https://github.com/…/‘: LibreSSL SSL_connect: SSL_ERROR_SY

##### (1) 原因

配置代理问题

##### (2) 解决

\`\`\`dart
git config --global --unset http.proxy
git config --global --unset https.proxy
\`\`\`

运行

*   1
*   2`};export{n as default};

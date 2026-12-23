const n={141684801:`### 一、背景

之前做一个音视频合成的工具类，需要将ffmpeg打包进Asset中，但是没有很好的办法运行Asset中的ffmpeg。

### 二、实现

> 思路：获取系统临时目录，将ffmpeg从Asset中读取，然后写入到系统临时目录中再使用。

\`\`\`dart
import 'dart:io';

import 'package:flutter/services.dart';

class FFmpegUtil {
  static final ffmpegExeFileName = Platform.isWindows ? 'ffmpeg.exe' : 'ffmpeg';
  static String? _ffmpegPath;

  static Future<void> init() async {
    final documentsDir = Directory.systemTemp;
    final ffmpegFile = File('\${documentsDir.path}/$ffmpegExeFileName');
    final ffmpegBytes =
        await rootBundle.load('assets/ffmpeg/$ffmpegExeFileName');

    if (ffmpegFile.existsSync() &&
        ffmpegFile.lengthSync() == ffmpegBytes.buffer.lengthInBytes) {
      print('Will use existed ffmpeg file: $ffmpegFile');
      _ffmpegPath = ffmpegFile.path;
      return;
    }

    print('Will copy to ffmpeg file: $ffmpegFile');

    // 将 FFmpeg 可执行文件写入应用程序的文档目录
    await ffmpegFile.writeAsBytes(ffmpegBytes.buffer.asUint8List());

    // 设置文件权限为可执行
    if (Platform.isMacOS) {
      await Process.run('chmod', ['+x', ffmpegFile.path]);
    }
    _ffmpegPath = ffmpegFile.path;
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
*   33`,142661147:`#### 一、导入库

在主程序中添加\`libz.dylib\`

#### 二、将ZipArchive导入到主程序

链接：https://code.google.com/archive/p/ziparchive/downloads

#### 三、代码实现

\`\`\`objectivec
#import "ZipArchive.h"

// fileAbsolutePath：zip文件绝对路径
// targetDirAbsolutePath：要解压到的文件夹绝对路径
- (void)unpackZip:(NSString *)fileAbsolutePath targetDirAbsolutePath: (NSString *)targetDirAbsolutePath {
    
    dispatch_async(dispatch_get_global_queue(DISPATCH_QUEUE_PRIORITY_DEFAULT, 0), ^{
        ZipArchive *zip = [[ZipArchive alloc] init];
        if ([zip UnzipOpenFile:fileAbsolutePath]) {
            BOOL res = [zip UnzipFileTo:targetDirAbsolutePath overWrite:YES];
            if (res) {
		            // 解压成功
                return;
            }
        }
        // 解压失败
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
*   18`,145618685:`> 背景：\`flutter\`嵌入原生\`view\`时，原生\`view\`使用的\`surfaveview\`，导致下面两种方法无法正常使用。
> 
> 
> 1.   导致\`flutter\`无法通过\`id\`找到\`RenderRepaintBoundary\`的\`toImage\`来抓取\`widget\`，
> 2.   原生层无法通过\`view\`去获取\`Bitmap\`

**方案**：使用PixelCopy方法抓取屏幕像素数据，并且复制到Bitmap

\`\`\`java
import android.os.Looper;
import android.graphics.Bitmap;
import android.view.PixelCopy;
import android.view.SurfaceView;
import java.io.ByteArrayOutputStream;

// surfaceView 为所需要截图的组件

private void getSurfaceViewBitmap() {
	if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
	    int width = surfaceView.getWidth();
	    int height = surfaceView.getHeight();
	    final Bitmap bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888);
	    PixelCopy.request(surfaceView, bitmap, copyResult -> {
	        if (copyResult == PixelCopy.SUCCESS) {
	            ByteArrayOutputStream stream = new ByteArrayOutputStream();
	            // 此处为了flutter层使用，实际纯原生可以不做这个转换
	            bitmap.compress(Bitmap.CompressFormat.PNG, 100, stream);
	            byte[] imageInByte = stream.toByteArray();
	            HashMap<String, Object> map = new HashMap<>();
	            map.put("bytes", imageInByte);
	            Log.d("jingluo", "success")
	        } else {
	            Log.d("jingluo", "failed")
	        }
	    }, new Handler(Looper.getMainLooper()));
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
*   28`,145618729:`#### 1. info.plist中添加权限申请

\`\`\`
<key>NSFaceIDUsageDescription</key>
<string>APP would like to use Face ID</string>
<key>NSBiometricUsageDescription</key>
<string>APP would like to use Touch ID</string>
\`\`\`

#### 2. 添加库

\`Build Phases\`→\`Link Binary With Libraries\`→\`LocalAuthentication.framework\`

#### 3. 实现代码

\`\`\`
#import <LocalAuthentication/LocalAuthentication.h>

// 检查是否支持认证
-(BOOL) isSupportBiometricCheck {
    LAContext *context = [[LAContext alloc] init];
    NSError *error = nil;
    
    // 检查设备是否支持生物识别认证
    if ([context canEvaluatePolicy:LAPolicyDeviceOwnerAuthentication error:&error]) {
        return true;
    } else {
        return false;
    }
}

// 认证
// title：标题 eg.生物识别登录
// subTitle：副标题 eg.使用生物识别凭证登录
// negativeText：取消文本 eg.取消
- (void)biometricCheck:(CallSN)cbSn title:(NSString *)title
              subTitle:(NSString *)subTitle
        negativeButton:(NSString *)negativeText {
    LAContext *context = [[LAContext alloc] init];
    
    NSString *localizedReason = [NSString stringWithFormat:@"%@\\\\n%@", title, subTitle];
    
    [context evaluatePolicy:LAPolicyDeviceOwnerAuthentication
            localizedReason:localizedReason
                      reply:^(BOOL success, NSError * _Nullable error) {
        dispatch_async(dispatch_get_main_queue(), ^{
            if (success) {
                NSLog(@"认证成功");
            } else {
                NSLog(@"认证失败，原因:%@", error.description);
            }
        });
    }];
}
\`\`\`

> 目前来看\`LAPolicyDeviceOwnerAuthentication\`优于\`LAPolicyDeviceOwnerAuthenticationWithBiometrics\`，因为\`LAPolicyDeviceOwnerAuthenticationWithBiometrics\`在验证失败时，需要重新输入一次锁屏密码或者调用\`LAPolicyDeviceOwnerAuthentication\`输入密码才可以再次被正常调用。否则直接返回**生物特征已锁定**，而引起认证失败。`,146369568:`### 一、创建远程私有索引库

> 用来存放私有框架的详细描述信息\`.podspec\`文件

#### 1. 创建私有库

假设码云上创建的私有库为\`repo-spec\`

#### 2. 查看本地已存在的索引库

\`pod repo list\`

![Image 1: 在这里插入图片描述](csdn-img/e0f8dfb646.png)

#### 3. 将远程私有索引库添加到本地

\`pod repo add [https://gitee.com/jingluoguo/repo-spec.git](https://gitee.com/lsapp_dev/repo-spec.git)\` 地址改成实际的\`repo-spec\`地址

#### 4. 再次查看本地已存在的索引库

此时就可以看到\`repo-spec\`

### 二、创建基础组件库

#### 1. 创建私有库

假设码云上创建的私有库为\`AKTalkKit\`

#### 2. 本地创建模版工程

> 进入所需要的目录，假设为\`oc_private_pods\`

\`pod lib create AKTalkKit\`

![Image 2: 在这里插入图片描述](csdn-img/99cd1efff0.png)

根据所需选择即可。

#### 3. 按需修改组件代码

修改\`ReplaceMe\`文件名及内容即可，记得\`cd Example\`后 执行\`pod install\`

![Image 3: 在这里插入图片描述](csdn-img/2254098f14.png)

#### 4. 将基础组件库上传到gitee

*   修改\`AKTalkKit.podspec\`

![Image 4: 在这里插入图片描述](csdn-img/4e0581d7c5.png)

*   检查\`podspec\` 是否正常

\`pod lib lint --allow-warnings --verbose\` ，当出现\`AKTalkKit passed validation\`，代表验证成功

*   git 提交

\`\`\`bash
git status

git add .

git commit -m ‘AkTalkKit 库上传’

# 将本地库与远程库进行关联
git remote add origin [https://gitee.com/jingluoguo/](https://gitee.com/lsapp_dev/repo-spec.git)AkTalkKit[.git](https://gitee.com/lsapp_dev/repo-spec.git) # 此处为实际git地址

git push origin master

git tag '0.1.0' # 要与实际版本一样

git push --tags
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

#### 5. 将podspec提交到私有索引库

\`pod repo push repo-spec AkTalkKit.podspec\`

### 三、注意

#### 1. 可以在\`podspec\`中使用\`s.subspec\`来进行分库

\`\`\`bash
s.subspec 'Package1' do |p|
	p.source_file = 'AkTalkKit/Classes/Package1/*'
	p.dependency 'AFNetworking'
end

s.subspec 'lottie' do |l|
	l.source_file = 'AkTalkKit/Classes/lottie/*'
	p.dependency 'lottie-ios'
end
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

#### 2. 修改Kit库后执行二.4和二.5即可

#### 3. OC主程序使用私有框架时，如果私有框架中存在代码生成全局变量，那么需要使用\`xxx-umbrella.h\` 文件调用

\`-umbrella.h\` 文件通常是 **CocoaPods 插件或构建系统自动生成的 Objective-C 模块头文件**（也称为 “umbrella header”）。

当私有库包含 Objective-C 代码，并通过 CocoaPods 或 Xcode 的模块系统（如 \`DEFINES_MODULE = YES\`）构建时，构建系统会自动生成 \`_oc-umbrella.h\`。

\`-umbrella.h\` 会包含所有标记为 **Public** 的 Objective-C 头文件，使得其他模块（如 Swift）可以通过单一头文件访问所有公开的 Objective-C 类和方法。

#### 4. 当私有库过大时，可以设置git缓存大小

\`\`\`bash
git config --global http.postBuffer 1073741824
git config --global core.compression 9
git config --global pack.windowMemory 512m
\`\`\`

*   1
*   2
*   3`,146376147:`#### s.name*

和podspec文件名相同。

\`\`\`ruby
s.name = 'AKTalkKit'
\`\`\`

运行

*   1

#### s.version*

库版本号。

\`\`\`ruby
s.name = '0.1.0'
\`\`\`

运行

*   1

#### **s.cocoapods_version**

规范支持的CocoaPods版本。

\`\`\`ruby
s.cocoapods_version **=** '> 0.36'
\`\`\`

运行

*   1

#### s.summary*

pod库简介，最多140个字符。

\`\`\`ruby
s.summary = 'AKTalkSDK 使用kit'
\`\`\`

运行

*   1
*   2

#### s.description

pod库的描述，比summary详细。

\`\`\`ruby
s.description      = <<-DESC
TODO: Add long description of the pod here.
                       DESC
\`\`\`

运行

*   1
*   2
*   3

#### s.homepage*

pod库主页地址。

\`\`\`ruby
s.homepage = 'http://gitee.com/jingluoguo/AKTalkKit'
\`\`\`

运行

*   1

#### s.license*

pod库的许可证。

除非源文件包含一个名为LICENSE.* or LICENCE.*的文件,否则许可证文件的路径或通常用于许可证类型的公告完整文本，必须指定。

许可证文件可以没有文件扩展名也可以是txt, md, 或是markdown

\`\`\`ruby
# 多许可证支持
s.license = ["MIT", "GPL-3.0"]

# 指定许可证文件路径
s.license = { :type => 'MIT', :file => 'LICENSE' }
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5

#### **s.authors***

库维护人员的名称和电子邮件地址，不是podspec维护者

\`\`\`ruby
# 多个作者，以及其邮箱
spec.authors = { 'jingluo' => 'jingluoonline@163.com',
                 'don'     => 'don@163.com' }
\`\`\`

运行

*   1
*   2
*   3

#### s.source*

pod库依赖的源代码或二进制资源地址。

\`\`\`ruby
# 1. 基础语法（推荐）。tag也可以指定为s.version.to_s
s.source = { :git => 'https://gitee.com/jingluoguo/AKTalkKit.git', :tag => '0.1.0' }

# 2. 指定分支
s.source = { :git => "https://gitee.com/jingluoguo/AKTalkKit.git", :branch => "develop" }

# 3. 简写形式（ tag/Branch 可选）
s.source = "https://gitee.com/jingluoguo/AKTalkKit.git@v1.0.0"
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

*   \`:git\`: 必须，Git 仓库地址（HTTPS 或 SSH）。
*   \`:tag\`: 可选，指定版本标签（如 \`v1.0.0\`）。
*   \`:branch\`: 可选，指定分支（如 \`main\`）。
*   \`:submodules\`: 可选，若仓库包含子模块需设为 \`true\`。

#### s.social_media_url

开发者或项目的社交媒体链接。

\`\`\`ruby
s.social_media_url = "https://twitter.com/username"
\`\`\`

运行

*   1

#### s.xxx.deployment_target

设置平台支持的最低部署版本，xxx为ios、osx等等。

\`\`\`ruby
s.ios.deployment_target = '10.0'
\`\`\`

运行

*   1

#### s.source_files

pod库的源文件。

\`\`\`ruby
# 适配Classes所有文件
s.source_files = 'AKTalkKit/Classes/**/*'
\`\`\`

运行

*   1
*   2

#### s.libraries

pod库指定需要链接的系统库或第三方静态库。

\`\`\`ruby
# 多个库,分割
s.libraries = 'c++', 'resolv.9', 'resolv'
\`\`\`

运行

*   1
*   2

#### s.frameworks

pod库需要链接的系统动态框架。

\`\`\`ruby
# 多个库,分割
s.frameworks = 'UIKit', 'MapKit'
\`\`\`

运行

*   1
*   2

#### s.dependency

pod库声明对其他Pod的依赖关系。

\`\`\`ruby
# 单个
s.dependency 'AFNetworking', '~> 2.3'

# 多个，或者,分割
s.dependency 'Flutter'
s.dependency 'AFNetworking', '~> 2.3'
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6

#### s.platform

pod库支持的平台，如果支持多个平台就需要搭配\`deployment_target\` 使用。

\`\`\`ruby
# 支持OS系统
spec.platform = :osx, '10.8'

# 支持ios系统
s.platform = :ios, '11.0'
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5

#### s.pod_target_xcconfig

pod库自定义 Pod 的 Xcode 构建配置。

\`\`\`ruby
# 定义成模块 DEFINES_MODULE YES
# 在iOS模拟器构建时排除i386架构 EXCLUDED_ARCHS[sdk=iphonesimulator*]
s.pod_target_xcconfig = { 'DEFINES_MODULE' => 'YES', 'EXCLUDED_ARCHS[sdk=iphonesimulator*]' => 'i386' }
\`\`\`

运行

*   1
*   2
*   3

#### s.swift_version

指定支持的swift版本

\`\`\`ruby
# 单个版本（推荐）
s.swift_version = "5.8"

# 多版本支持（数组形式）
s.swift_version = ["5.5", "5.8"]

# 使用语义化版本范围（需 CocoaPods ≥ 1.12）
s.swift_version = "~> 5.5"
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8`,146606275:`#### APNS推送

\`\`\`python
from apns2.client import APNsClient
from apns2.payload import Payload
from apns2.credentials import TokenCredentials

# 配置
AUTH_KEY_PATH = 'xxxxx.p8'  # .p8 文件路径
TEAM_ID = 'xxxxxx'                     # Apple 开发者团队 ID
KEY_ID = 'xxxxx'                       # .p8 文件的密钥 ID
DEVICE_TOKEN = 'xxxxxx'                # 目标设备的令牌
TOPIC = 'xxxxxxxxx'                    # App 的 Bundle ID

# 创建 Payload
payload = Payload(
    alert="Hello, APNs with .p8!",  # 通知内容
    sound="default",                # 提示音
    badge=1,                        # 角标
    custom={"key": "value"}         # 自定义数据
)

# 使用 Token 认证
credentials = TokenCredentials(
    auth_key_path=AUTH_KEY_PATH,  # .p8 文件路径
    auth_key_id=KEY_ID,           # 密钥 ID
    team_id=TEAM_ID               # 团队 ID
)

# 创建 APNs 客户端
client = APNsClient(
    credentials=credentials,
    use_sandbox=True,  # 测试环境使用 sandbox，生产环境设置为 False
    use_alternative_port=False
)

# 发送通知
try:
    response = client.send_notification(
        DEVICE_TOKEN,
        payload,
        topic=TOPIC
    )
    print("Notification sent successfully!")
    print("APNs response:", response)
except Exception as e:
    print("Failed to send notification:", e)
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

#### FCM推送

> json文件来自 **管理台**-**项目设置**-**服务账号**-**Firebase Admin SDK-生成新的私钥**

\`\`\`python
import firebase_admin
from firebase_admin import credentials
from firebase_admin import messaging

# 初始化SDK（服务账号方式）
cred = credentials.Certificate('xxxxxx.json')
firebase_admin.initialize_app(cred)

def send_fcm_notification(registration_token, title, body, data=None):
    """
    发送单设备推送
    
    参数:
    registration_token : str - 设备注册令牌
    title : str - 通知标题
    body : str - 通知内容
    data : dict - 自定义键值对数据
    """
    message = messaging.Message(
        notification=messaging.Notification(
            title=title,
            body=body
        ),
        data=data or {},
        # 添加此处可以在点击时拉起app的处理，需要在AndroidManifest.xml对应处理
        # 
        # 需要在主activity下添加如下
        # <intent-filter>
        #     <action android:name="NOTIFICATION_OPEN" />
        #     <category android:name="android.intent.category.DEFAULT" />
        # </intent-filter>
        # 
        # 在主activity中的onNewIntent中Intent可以获取到data内数据
        android=messaging.AndroidConfig(
            notification=messaging.AndroidNotification(
                click_action='NOTIFICATION_OPEN'  # Android端匹配的action
            )
        ),
        token=registration_token
    )

    try:
        response = messaging.send(message)
        print('成功发送:', response)
        return True
    except Exception as e:
        print('发送失败:', str(e))
        return False

# 使用示例
send_fcm_notification(
    registration_token='xxxxxxxxxx',
    title='温度警报',
    body='当前温度已超过阈值38℃',
    data={'sensor_id': 'temp-001', 'value': '38.5'}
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
*   56`,146606452:`### 一、使用okhttp3和gson

\`build.gradle\`

\`\`\`ruby
...
dependencied {
	...
	implementation 'com.squareup.okhttp3:okhttp:3.9.0'
	implementation 'com.google.code.gson:gson:2.10.1'
}
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6

### 二、响应模型

可根据实际情况进行调整，目前我所需的就是这三个变量

[\`HttpResponseData.java\`](http://httpresponsedata.java/)

\`\`\`java
import java.util.HashMap;

public class HttpResponseData extends MoBase {
   public String message;
   public int result;
   public HashMap<String, Object> data;

   @Override
   public HashMap<String, Object> toMap() {
      HashMap<String, Object> ret = new HashMap<>();
      ret.put("code", result);
      if (data != null) {
         ret.put("data", data);
      }
      return ret;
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

### 三、定义网络请求的callback

\`\`\`java
// todo：根据实际调整
import ....HttpResponseData;

import java.io.IOException;

import okhttp3.ResponseBody;

public interface OkHttpCallback {
    void onSuccess(int code, HttpResponseData response);
    void onFailure(IOException e);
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

### 四、自定义反序列化

因为我的请求接口，存在如下情况，所以需要自定义反序列化

*   data有时为data，有时为datas
*   **本身要将data传到flutter层，所以需要转为基本类型**

\`\`\`java
// todo：根据实际调整
import ....HttpResponseData;
import com.google.gson.*;

import java.lang.reflect.Type;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Set;
import java.util.Map;

class ResponseDataDeserializer implements JsonDeserializer<HttpResponseData> {
    @Override
    public HttpResponseData deserialize(JsonElement json, Type typeOfT, JsonDeserializationContext context) throws JsonParseException {
        JsonObject jsonObject = json.getAsJsonObject();
        HttpResponseData HttpResponse = new HttpResponseData();
        HttpResponse.message = jsonObject.get("message").getAsString();
        HttpResponse.result = jsonObject.get("result").getAsInt();

        JsonElement dataElement = jsonObject.get("datas");
        if (dataElement == null) {
            dataElement = jsonObject.get("data");
        }
        if (dataElement != null) {
            if (dataElement.isJsonObject()) {
                Set<String> keys = dataElement.getAsJsonObject().keySet();
                HashMap<String, Object> map = new HashMap<>();
                for (String key : keys) {
                    JsonElement value = dataElement.getAsJsonObject().get(key);
                    Object convertedValue = convertJsonElement(value);
                    map.put(key, convertedValue);
                }
                HttpResponse.data = map;
            } else if (dataElement.isJsonArray()) {
                JsonArray jsonArray = dataElement.getAsJsonArray();
                HashMap<String, Object> map = new HashMap<>();
                List<Object> array = new ArrayList<>();
                for (int i = 0; i < jsonArray.size(); i++) {
                    Object res = convertJsonElement(jsonArray.get(i));
                    array.add(res);
                }
                map.put("data", array);
                HttpResponse.data = map;
            }
        } else {
            if (HttpResponse.result == 0) {
                HashMap<String, Object> map = new HashMap<>();
                map.put("result", HttpResponse.result);
                HttpResponse.data = map;
            }
        }
        return HttpResponse;
    }

    private static Object convertJsonElement(JsonElement value) {
        if (value.isJsonPrimitive()) {
            JsonPrimitive primitive = value.getAsJsonPrimitive();
            if (primitive.isString()) {
                return primitive.getAsString();
            } else if (primitive.isNumber()) {
                if (primitive.getAsNumber() instanceof Double) {
                    return primitive.getAsNumber().doubleValue();
                }
                return primitive.getAsNumber().intValue();
            } else if (primitive.isBoolean()) {
                return primitive.getAsBoolean();
            }
        } else if (value.isJsonObject()) {
            JsonObject jsonObject = value.getAsJsonObject();
            HashMap<String, Object> nestedMap = new HashMap<>();
            for (Map.Entry<String, JsonElement> entry : jsonObject.entrySet()) {
                nestedMap.put(entry.getKey(), convertJsonElement(entry.getValue()));
            }
            return nestedMap;
        } else if (value.isJsonArray()) {
            JsonArray jsonArray = value.getAsJsonArray();
            List<Object> array = new ArrayList<>();
            for (int i = 0; i < jsonArray.size(); i++) {
                Object res = convertJsonElement(jsonArray.get(i));
                array.add(res);
            }
            return array;
        } else if (value.isJsonNull()) {
            return null;
        }
        return null;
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

### 五、okhttp3单例方法

\`\`\`java
import okhttp3.*;

// todo：根据实际使用
import ...HttpResponseData;
import com.google.gson.*;

import java.io.File;
import java.io.IOException;

import java.util.HashMap;
import java.util.Map;

public class OkHttpSingleton {
    private static volatile OkHttpSingleton instance;
    private final OkHttpClient client;
    private final Gson gson;

    private OkHttpSingleton() {
        GsonBuilder gsonBuilder = new GsonBuilder();
        gsonBuilder.registerTypeAdapter(HttpResponseData.class, new ResponseDataDeserializer());
        gson = gsonBuilder.create();
        client = new OkHttpClient();
    }

    public static OkHttpSingleton getInstance() {
        if (instance == null) {
            synchronized (OkHttpSingleton.class) {
                if (instance == null) {
                    instance = new OkHttpSingleton();
                }
            }
        }
        return instance;
    }

    public void executeGetRequest(String url, Map<String, String> headers, OkHttpCallback callback) {
        Request.Builder requestBuilder = new Request.Builder().url(url);
        if (headers != null) {
            for (Map.Entry<String, String> entry : headers.entrySet()) {
                requestBuilder.addHeader(entry.getKey(), entry.getValue());
            }
        }
        Request request = requestBuilder.build();

        client.newCall(request).enqueue(new Callback() {
            @Override
            public void onFailure(Call call, IOException e) {
                callback.onFailure(e);
            }

            @Override
            public void onResponse(Call call, Response response) throws IOException {
                if (response.isSuccessful() && response.body() != null) {
                    callback.onSuccess(response.code(), gson.fromJson(response.body().string(), HttpResponseData.class));
                } else {
                    callback.onFailure(new IOException("Request failed with code: " + response.code()));
                }
            }
        });
    }

    private void executePostRequest(String url, Map<String, String> headers, Map<String, Object> params, OkHttpCallback callback) {
        if (params == null) {
            params = new HashMap<>();
        }
        String jsonBody = new Gson().toJson(params);
        MediaType JSON = MediaType.parse("application/json; charset=utf-8");
        RequestBody body = RequestBody.create(JSON, jsonBody);

        Request.Builder requestBuilder = new Request.Builder().url(url).post(body);
        if (headers != null) {
            for (Map.Entry<String, String> entry : headers.entrySet()) {
                requestBuilder.addHeader(entry.getKey(), entry.getValue());
            }
        }
        Request request = requestBuilder.build();

        client.newCall(request).enqueue(new Callback() {
            @Override
            public void onFailure(Call call, IOException e) {
                callback.onFailure(e);
            }

            @Override
            public void onResponse(Call call, Response response) throws IOException {
                if (response.isSuccessful() && response.body() != null) {
                    callback.onSuccess(response.code(), gson.fromJson(response.body().string(), HttpResponseData.class));
                } else {
                    callback.onFailure(new IOException("Request failed with code: " + response.code()));
                }
            }
        });
    }

		// todo：需要按照实际格式调整参数key
    private void executeUploadRequest(String url, String path, OkHttpCallback callback) {
        MediaType JSON = MediaType.parse("image/*; charset=utf-8");
        File file = new File(path);
        RequestBody body = new MultipartBody.Builder()
                .setType(MultipartBody.FORM)
                .addFormDataPart(
                        "PhotoFile",
                        file.getName(),
                        RequestBody.create(JSON, file)
                ).build();

        Request.Builder requestBuilder = new Request.Builder().url(url).post(body);
        Request request = requestBuilder.build();

        client.newCall(request).enqueue(new Callback() {
            @Override
            public void onFailure(Call call, IOException e) {
                callback.onFailure(e);
            }

            @Override
            public void onResponse(Call call, Response response) throws IOException {
                if (response.isSuccessful() && response.body() != null) {
                    callback.onSuccess(response.code(), gson.fromJson(response.body().string(), HttpResponseData.class));
                } else {
                    callback.onFailure(new IOException("Request failed with code: " + response.code()));
                }
            }
        });
    }

    public void handleHttpGetRequest(MethodChannel.Result result, String url, Map<String, String> headers) {
        executeGetRequest(url, headers, new OkHttpCallback() {
            @Override
            public void onFailure(IOException e) {
	            // todo：处理错误
            }
            @Override
            public void onSuccess(int code, HttpResponseData response) {
	            // todo：处理响应体
            }
        });
    }

    public void handleHttpPostRequest(MethodChannel.Result result, String url, Map<String, String> headers, Map<String, Object> body) {
        executePostRequest(url, headers, body, new OkHttpCallback() {
            @Override
            public void onFailure(IOException e) {
                // todo：处理错误
            }
            @Override
            public void onSuccess(int code, HttpResponseData response) {
                // todo：处理响应体
            }
        });
    }

    public void handleHttpUploadRequest(MethodChannel.Result result, String url, String path) {
        executeUploadRequest(url, path, new OkHttpCallback() {
            @Override
            public void onFailure(IOException e) {
                // todo：处理错误
            }
            @Override
            public void onSuccess(int code, HttpResponseData response) {
                // todo：处理响应体
            }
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
*   166`,147516071:`#### 一、项目开启AIDL

在使用AIDL的模块下\`build.gradle\` 文件中添加以下代码

\`\`\`groovy
android {
	...
	buildFeatures {
	  aidl true
  }
}
\`\`\`

*   1
*   2
*   3
*   4
*   5
*   6

**操作完需要**\`rebuild\`

#### 二、创建aidl服务接口

假设当前所需要的包名为\`com.jingluo.test_aidl\` ，那么\`aidl\`就需要处于同样的路径下，即如下目录格式。假设服务接口文件为\`IModuleService\`、\`IModuleCallback\`。实现接口的文件为\`TestAIDLService\`

\`\`\`java
- main
	- aidl
		- com
			- jingluo
				- test_aidl
					- IModuleService.aidl
					- IModuleCallback.aidl
	- kotlin
		-com
			- jingluo
				- test_aidl
					- TestAIDLService.kt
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

aidl支持如下几种数据类型

*   基本数据类型：  
 boolean：布尔值（true 或 false）  
 byte：8 位有符号整数  
 char：16 位 Unicode 字符  
 double：64 位双精度浮点数  
 float：32 位单精度浮点数  
 int：32 位有符号整数  
 long：64 位有符号整数  
 short：16 位有符号整数
*   Java 对象：  
 String：字符串  
 CharSequence：字符序列
*   Bundle：  
 Bundle 类可以用于在进程间传递一组键值对的集合，类似于一个映射表。
*   List 和 Map：  
 List：支持基本数据类型和支持 Parcelable 接口的对象类型的列表。  
 Map<K, V>：支持基本数据类型和支持 Parcelable 接口的对象类型的映射表。
*   Parcelable：  
 自定义的类如果实现了 Parcelable 接口，也可以在 AIDL 中使用。这是一个用来序列化对象的接口，可以将对象数据从一个进程传递到另一个进程。
*   Surface
*   RemoteView

\`IModuleService.aidl\`

\`\`\`
package com.jingluo.test_aidl;

import android.view.Surface;
import com.jingluo.test_aidl.IModuleCallback;

interface IModuleService {
    void handleMethod(String method);
    void registerCallback(IModuleCallback callback);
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

\`IModuleCallback.aidl\`

\`\`\`java
package com.jingluo.test_aidl;

interface IModuleCallback {
    void onLoginCallback(int code, String msg);
}
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5

**操作完需要**\`rebuild\`

#### 三、aidl接口实现（服务端）

\`TestAIDLService.kt\`

\`\`\`kotlin
...
import android.os.IBinder
import android.app.Service
import com.jingluo.test_aidl.IModuleCallback
import com.jingluo.test_aidl.IModuleService
...

class TestAIDLService: Service() {
	private lateinit var context: Context
	
	// 按需实现，我这里主要是需要拿到Context
	override fun onCreate() {
    super.onCreate()
    context = this
  }
  
  private var remoteCallback: IModuleCallback? = null
  
  private val binder = object : IModuleService.Stub() {

    override fun handleMethod(method: String) {
	    if (method == "loginResult") {
	      // eg. remoteCallback?.onLoginCallback(0, "success")
	    } else if (method == "login") {
		    // 具体实现
	    }
    }

    override fun registerCallback(callback: IModuleCallback) {
      remoteCallback = callback;
      DeviceManager.registerRemoteCallback(callback)
    }
  }
  
  override fun onBind(p0: Intent?): IBinder {
    return binder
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

#### 四、客户端使用

\`\`\`kotlin
...
import com.jingluo.test_aidl.TestAIDLService
...

class TestAIDLActivity: AppCompatActivity() {

	private var moduleService: IModuleService? = null

  private val moduleCallback = object : IModuleCallback.Stub() {
    override fun onLoginCallback(code: Int, msg: String) {
      /// 相应处理
    }
  }

	private val mDeathRecipient: IBinder.DeathRecipient = object : IBinder.DeathRecipient {
    override fun binderDied() {
      // 解绑当前监听，重新启动服务
      moduleService?.asBinder()?.unlinkToDeath(this, 0)
      moduleService = null
      // 重新绑定服务
      bindService()
    }
  }

  private val connection: ServiceConnection = object : ServiceConnection {
    override fun onServiceConnected(name: ComponentName, service: IBinder) {
      moduleService = IModuleService.Stub.asInterface(service)
      moduleService?.registerCallback(moduleCallback)
      moduleService?.asBinder()?.linkToDeath(mDeathRecipient, 0)
    }

    override fun onServiceDisconnected(name: ComponentName) {
      moduleService = null
    }
  }

  private fun bindService() {
    val intent = Intent(context, TestAIDLService::class.java)
    context.bindService(intent, connection, Context.BIND_AUTO_CREATE)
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

同时需要在\`AndroidManifest.xml\`中进行声明该服务。**注意\`android:process\`必须设置，否则分进程不生效。**

\`\`\`xml
<application>
  <service android:name=".TestAIDLService"
      android:process=":remote"
      android:enabled="true"
      android:exported="false" />
</application>
\`\`\`

*   1
*   2
*   3
*   4
*   5
*   6`,148316184:"> 因为业务，所以需要用flutter去实现一种不规则图形的瀑布流，但是同时需要支持拖拽并重新排序。效果类似如下。\n\n![Image 1: 在这里插入图片描述](csdn-img/4c0947f152.gif)\n\n查询过现有的插件，要么是仅支持同样大小的组件进行排序，要么就是动画效果不是很满意，有点死板，总有这样那样的问题，所以自己写了一个，地址如下：[staggered_reorderable](https://pub.dev/packages/staggered_reorderable)\n\n`version 0.0.14`支持的功能：\n\n1.   `scrollDirection` ：指定布局方向，支持水平和垂直。\n2.   `duration` ：拖拽时触发重排序的动画持续时间。\n3.   `antiShakeDuration`：防抖时间，为了防止临界点时频繁触发重排序，默认`milliseconds：100`。\n4.   `collation` ：拖拽完成后的交换规则，`true：交换，false：插入`，默认false。\n5.   `children` ：布局的子项，需要是`List<*ReorderableItem*>` 类型。\n6.   `columnNum`：布局的个数，垂直布局时为每行，水平布局时为每列，默认3。\n7.   `spacing`：间隙 ，默认5.0。\n8.   `canDrag`：是否允许拖拽，不允许则为单纯的不规则图形瀑布流布局。\n9.   `forwardRedundancy` ：自动滚动冗余偏移量`[Axis.vertical]向上; [Axis.horizontal]向左`，默认40.0。\n10.   `backwardRedundancy` ：自动滚动冗余偏移量`[Axis.vertical]向下; [Axis.horizontal]向右`，默认40.0。\n11.   `scrollStep`：每次自动滚动长度，默认10.0。\n12.   `onReorder` ：每次交换完会调用此方法，获取排序后的`trackingNumber`列表。\n13.   `ReorderableItem`: 每个item \n    *   `feedback`: 拖拽时跟手的widget\n    *   `placeholder`: 拖拽时被拖拽的widget占位的widget"};export{n as default};

const n={136043158:`### NSURLSession使用

\`\`\`objectivec
- (void) getRequest {
    NSURL *url = [NSURL URLWithString:@"xxxx"];
    
    NSURLRequest *request = [NSURLRequest requestWithURL:url];
    
    NSURLSession *session = [NSURLSession sharedSession];
    
    NSURLSessionDataTask *dataTask = [session dataTaskWithRequest:request completionHandler:^(NSData * _Nullable data, NSURLResponse * _Nullable response, NSError * _Nullable error) {
        //response ： 响应：服务器的响应
        //data：二进制数据：服务器返回的数据。（就是我们想要的内容）
        //error：链接错误的信息
        NSLog(@"网络响应：response：%@",response);
    }];
}

- (void) postRequest {
    NSURL *url = [NSURL URLWithString:@"xxxx"];
    NSMutableURLRequest *request = [NSMutableURLRequest requestWithURL:url];
    NSData *data = [NSJSONSerialization dataWithJSONObject:@{} options:NSJSONWritingPrettyPrinted error:nil];
    
    request.HTTPMethod = @"POST";
    request.HTTPBody = data;
    [request setValue:[NSString stringWithFormat:@"%ld", data.length] forHTTPHeaderField:@"Content-Length"];
    [request setValue:@"application/json" forHTTPHeaderField:@"Content-Type"];
    
    NSURLSession *session = [NSURLSession sharedSession];
    NSURLSessionDataTask *dataTask = [session dataTaskWithRequest:request completionHandler:^(NSData * _Nullable data, NSURLResponse * _Nullable response, NSError * _Nullable error) {
        if (error == nil){
            id respObj = [NSJSONSerialization JSONObjectWithData:data options:NSJSONReadingMutableContainers error:nil];
            NSLog(@"%@", respObj);
        }
    }];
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

### AFNetworking 使用

#### 一、导库

\`\`\`objectivec
pod 'AFNetworking', '~> 4.0'
\`\`\`

运行

*   1

#### 二、使用

**GET请求**

\`\`\`objectivec
-(void)getRequest{
    NSString *urlString = @"";
    
    AFHTTPSessionManager *manger =[AFHTTPSessionManager manager];
    
    [manger GET:urlString parameters:nil progress:^(NSProgress * _Nonnull downloadProgress) {
        
    } success:^(NSURLSessionDataTask * _Nonnull task, id  _Nullable responseObject) {
        NSLog(@"成功");
    } failure:^(NSURLSessionDataTask * _Nullable task, NSError * _Nonnull error) {
        NSLog(@"%@",error);
    }];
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

**POST请求**

\`\`\`objectivec
-(void)postRequest{
    NSString *urlString = @"";
    
    AFHTTPSessionManager *manger =[AFHTTPSessionManager manager];
    
    NSMutableDictionary *parameter= @{@"":@"",@"":@""};
    
    [manger POST:urlString parameters:parameter progress:^(NSProgress * _NonnulluploadProgress){
        
    }success:^(NSURLSessionDataTask * _Nonnull task, id  _Nullable responseObject) {
        NSLog(@"成功");
    } failure:^(NSURLSessionDataTask * _Nullable task, NSError * _Nonnull error) {
        NSLog(@"%@",error);
    }];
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

**Download请求**

\`\`\`objectivec
-(void)downloadRequest{
    //1. 创建NSURLSessionConfiguration
    NSURLSessionConfiguration *configuration = [NSURLSessionConfiguration defaultSessionConfiguration];
    
    //2. 创建管理者对象
    AFURLSessionManager *manager = [[AFURLSessionManager alloc]initWithSessionConfiguration:configuration];
    
    //3. 设置url
    NSURL *url = [NSURL URLWithString:@""];
    
    //4. 创建请求对象
    NSURLRequest *request = [NSURLRequest requestWithURL:url];
    
    //5. 下载任务
    NSURLSessionDownloadTask *downloadTask = [manager downloadTaskWithRequest:request progress:^(NSProgress * _Nonnull downloadProgress) {
        //打印下载进度
        NSLog(@"%lf",1.0*downloadProgress.completedUnitCount/downloadProgress.totalUnitCount);
        
    } destination:^NSURL * _Nonnull(NSURL * _Nonnull targetPath, NSURLResponse * _Nonnull response) {
        //设置下载路径
        NSURL *documentsDirectoryURL = [[NSFileManager defaultManager]URLForDirectory:NSDocumentDirectory inDomain:NSUserDomainMask appropriateForURL:nil create:NO error:nil];
        
        return [documentsDirectoryURL URLByAppendingPathComponent:[response suggestedFilename]];
        
    } completionHandler:^(NSURLResponse * _Nonnull response, NSURL * _Nullable filePath, NSError * _Nullable error) {
        //下载完成
        NSLog(@"File downloaded to : %@",filePath);
    }];
    //启动任务
    [downloadTask resume];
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

**Upload请求**

\`\`\`objectivec
//UpLoad请求
-(void)uploadRequest{
    //创建NSURLSessionConfiguration
    NSURLSessionConfiguration *configuration = [NSURLSessionConfiguration defaultSessionConfiguration];
    
    //创建管理者对象
    AFURLSessionManager *manager = [[AFURLSessionManager alloc]initWithSessionConfiguration:configuration];
    
    //设置url
    NSURL *url = [NSURL URLWithString:@""];
    //创建请求对象
    NSURLRequest *request = [NSURLRequest requestWithURL:url];
    //文件路径
    NSURL *filePath = [NSURL fileURLWithPath:@"file://Users/xxxxx"];
    
    //上传任务
    NSURLSessionUploadTask *uploadTask = [manager uploadTaskWithRequest:request fromFile:filePath progress:nil completionHandler:^(NSURLResponse * _Nonnull response, id  _Nullable responseObject, NSError * _Nullable error) {
        if(error){
            //错误
            NSLog(@"Error:%@",error);
        }else{
            //成功
            NSLog(@"Success %@ %@",response,responseObject);
        }
    }];
    //启动任务
    [uploadTask resume];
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
*   28`,136174475:`> LIBRARY_SEARCH_PATHS、LD_RUNPATH_SEARCH_PATHS等等

在\`Podfile\`文件内修改

\`\`\`ruby
post_install do |installer|
  installer.pods_project.targets.each do |target|
    flutter_additional_macos_build_settings(target)
  end
  
  # 此处之后都为修改的内容
  targets = installer.pods_project.targets

  targets.each do |target|
    target.build_configurations.each do |config|
      xcconfig_path = config.base_configuration_reference.real_path
      xcconfig = File.read(xcconfig_path)

	  # 此处为修改 LD_RUNPATH_SEARCH_PATHS 和 DT_TOOLCHAIN_DIR
      xcconfig_mod = xcconfig.gsub(/(LD_RUNPATH_SEARCH_PATHS|DT_TOOLCHAIN_DIR)/, "TOOLCHAIN_DIR")

      File.open(xcconfig_path, "w") do |file|
        file << xcconfig_mod
      end
    end
  end
end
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

**如果是插件内出现，则需要在主项目内也需要添加该段**

> 参考链接

https://github.com/flutter/flutter/issues/131527`,136176428:`> 遇到了一个问题，多平台共用一套功能代码，但是\`source_files\` 不支持\`..\`

### 🏷️ 第一种解决方案：将功能代码复制到\`podspec\`同级下

假设功能代码在\`internal\`目录下，且\`internal\`与\`podspec\`同级

只需在\`podspec\`文件中修改如下

\`\`\`ruby
s.source_files     = 'Classes/**/*', 'internal/*'
\`\`\`

运行

*   1

再执行\`pod install\` 即可

### 🏷️ 第二种解决方案：为功能代码创建\`podspec\` ，在需要的地方，直接引入功能代码的\`podspec\`

假设创建的\`podspec\`为\`common_sharedcodes.podspec\` ，内容如下

\`\`\`ruby
#
# To learn more about a Podspec see http://guides.cocoapods.org/syntax/podspec.html.
# Run \`pod lib lint lscam_timeline_locator.podspec\` to validate before publishing.
#
Pod::Spec.new do |s|
  s.name             = 'common_sharedcodes'
  s.version          = '0.0.1'
  s.homepage         = 'http://www.example.com'
  s.source           = { :path => '.' }
  s.author           = { 'example' => 'email@example.com' }
  s.summary          = 'A posepc for common shared codes.'
  s.description      = <<-DESC
A posepc for lscam_timeline shared codes.
                       DESC
  s.license          = { :file => 'LICENSE' }
  
  # s.dependency 'FlutterMacOS'
  # s.platform = :osx, '10.11'
  # s.swift_version = '5.0'
  
  s.source_files     = 'internal/*.{cpp,hpp}'
  s.public_header_files = 'internal/*.h'
  s.pod_target_xcconfig = {
    'HEADER_SEARCH_PATHS' => '$(inherited) "internal/*.h"',
  }
end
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

在需要的地方，引用方式如下

*   \`podfile\`

\`\`\`ruby
target 'Runner' do
  use_frameworks!
  use_modular_headers!
  
	# 此处 path 为common_sharedcodes.podspec所在的目录
  pod 'common_sharedcodes', :path => '/workspace/project'

  flutter_install_all_macos_pods File.dirname(File.realpath(__FILE__))
  target 'RunnerTests' do
    inherit! :search_paths
  end
end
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

*   \`podspec\`

\`\`\`ruby
s.dependency 'common_sharedcodes', '~> 0.0.1'
\`\`\`

运行

*   1

再执行\`pod install\` 即可

> 参考链接

https://github.com/CocoaPods/CocoaPods/issues/1259`,137649167:`### 一、\`iOS\`端(\`Swift\`实现)

#### 1. 新建原生\`view\`(\`NativeView.swift\`)

\`\`\`swift
import Foundation
import Flutter

class NativeView: NSObject, FlutterPlatformView {
  
  private var _view: UIView
  
  init(
    frame: CGRect,
    viewIdentifier viewId: Int64,
    arguments args: Any?,
    binaryMessenger messenger: FlutterBinaryMessenger
  ) {
    _view = UIView()
    super.init()
  }
  
  func view() -> UIView {
    self._view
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

#### 2. 新建工厂方法(\`NativeFactory.swift\`)

1.   \`flutter\`层，每次将\`UiKitView\`重新加入\`widget\`树时，都会触发\`create\`方法
2.   \`UiKitView\`的\`creationParams\`属性会传递到\`create\`的\`args\`
3.   \`create\`方法内的\`frame\`为\`x=0, y=0, width=0, height=0\`，所以在\`flutter\`层获取的\`widget\`宽高传递到\`args\`

\`\`\`swift
import Foundation
import Flutter

class NativeFactory: NSObject, FlutterPlatformViewFactory {
  
  private var messenger: FlutterBinaryMessenger
  
  init(messenger:FlutterBinaryMessenger) {
    self.messenger = messenger
    super.init()
  }
  
  func create(withFrame frame: CGRect, viewIdentifier viewId: Int64, arguments args: Any?) -> FlutterPlatformView {
    return NativeView(frame: frame,viewIdentifier: viewId,arguments: args,binaryMessenger: messenger)
  }
  
  func createArgsCodec() -> FlutterMessageCodec & NSObjectProtocol {
    return FlutterStandardMessageCodec.sharedInstance()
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

### 3. 注册原生view(\`AppDelegate.swift\`)

此处举例为\`AppDelegate\`处添加，也可在插件内添加

\`\`\`swift
@objc class AppDelegate: FlutterAppDelegate {
	override func application(
		_ application: UIApplication,
		didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
	) -> Bool {
		// 其他代码
		GeneratedPluginRegistrant.register(with: self)
		let registrar:FlutterPluginRegistrar = self.registrar(forPlugin: "com.example.app.common_channel")!
		let factory = NativeFactory(messenger: registrar.messenger())
		registrar.register(instance.factory!, withId: "common_channel_native_view")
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

此处的\`common_channel_native_view\` 需要牢记，会在\`flutter\`层使用

### 4. 嵌入flutter

\`\`\`dart
UiKitView(
  viewType: "common_channel_native_view",
  creationParamsCodec: const StandardMessageCodec(),
  onPlatformViewCreated: (int viewId) {},
  creationParams: {},
)
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6

1.   \`creationParame\`和\`creationParamsCodec\`需要同时使用
2.   此处的\`viewId\` 是由\`flutter\`进行分配的，每次从\`widget\`树上移除再添加都会触发重分配，也会调用原生层工厂类的\`create\`方法

## 二、场景分析

#### 1. 接入某摄像头设备

假设插件为：\`camera_plugin\`

摄像头设备提供的\`sdk\`对于直播和历史视频播放提供了封装的\`view\` (假设直播\`realView\`、历史视频\`historyView\`)，即相关的画面播放、声音播放、实时对讲对需要通过\`sdk\`提供的\`view\`来完成。

**生成三种\`methodChannel\`**

1.   \`camera_plugin\` ：处理通用的方法，如sdk初始化、下载录像、生成另外两种\`methodChannel\`等不涉及\`view\`的功能
2.   \`camera_plugin_\\(camId)\`：处理\`realView\`相关的方法
3.   \`camera_plugin_history_\\(camId)\`：处理\`historyView\`相关的方法

**共用一个\`eventChannel\`**

*   \`CameraPlugin.swift\`

\`\`\`swift
public class CameraPlugin: NSObject, FlutterPlugin {
	public static let instance: LeCameraPlugin = LeCameraPlugin()
	private var factory: NativeFactory?
	private var eventSink: FlutterEventSink?;
	
  public static func register(with registrar: FlutterPluginRegistrar) {
    let channel = FlutterMethodChannel(name: "camera_plugin", binaryMessenger: registrar.messenger())
    let eventChannel = FlutterEventChannel(name: "camera_plugin_event", binaryMessenger: registrar.messenger())
    
    registrar.addMethodCallDelegate(instance, channel: channel)
    eventChannel.setStreamHandler(SwiftStreamHandler())
    
    instance.factory = NativeFactory(messenger: registrar.messenger())
    
    registrar.register(instance.factory!, withId: "camera_plugin_control")
  }
  
  class SwiftStreamHandler: NSObject, FlutterStreamHandler {
    func onListen(withArguments arguments: Any?, eventSink events: @escaping FlutterEventSink) -> FlutterError? {
      instance.eventSink = events
      // 将events传递给工厂类
      instance.factory?.updateEventSink(eventSink: events)
      return nil
    }
    
    func onCancel(withArguments arguments: Any?) -> FlutterError? {
      instance.eventSink = nil
      instance.factory?.updateEventSink(eventSink: nil)
      return nil
    }
  }
  
  public func handle(_ call: FlutterMethodCall, result: @escaping FlutterResult) {
    switch call.method {
    case "prepare":
      self.prepare(argument: call.arguments, result: result)
    ...
    default:
      result(FlutterMethodNotImplemented)
    }
  }
  
  // 根据设备ID，为不同的设备的realView和historyView生成methodChannel
  public func prepare(argument: Any?, result: @escaping FlutterResult) {
    if argument == nil {
      result(false)
      return
    }
    let arg = argument as! Dictionary<String, String>
    let camId = arg["camId"]
    if camId != nil {
	    // 主要为此处
      factory?.createChannel(whithCamId: camId!)
      result(true)
    } else {
      result(false)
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

*   \`NativeFactory.swift\`

\`\`\`swift
class NativeFactory: NSObject, FlutterPlatformViewFactory {
  
  private var messenger: FlutterBinaryMessenger
  private var eventSink:FlutterEventSink?
  private var camerasMethodChannel: [String: FlutterMethodChannel] = [:]
  private var camerasHistoryMethodChannel: [String: FlutterMethodChannel] = [:]
  
  init(messenger:FlutterBinaryMessenger) {
    self.messenger = messenger
    super.init()
  }
  
  func createChannel(whithCamId camId: String) {
    if camerasMethodChannel[camId] == nil {
      let methodChannel = FlutterMethodChannel(name: "camera_plugin_\\(camId)", binaryMessenger: messenger)
      camerasMethodChannel[camId] = methodChannel
    }
    if camerasHistoryMethodChannel[camId] == nil {
      let methodChannel = FlutterMethodChannel(name: "camera_plugin_history_\\(camId)", binaryMessenger: messenger)
      camerasHistoryMethodChannel[camId] = methodChannel
    }
  }
  
  func updateEventSink(eventSink: FlutterEventSink?) {
    self.eventSink = eventSink
  }
  
  func create(withFrame frame: CGRect, viewIdentifier viewId: Int64, arguments args: Any?) -> FlutterPlatformView {
    let data = args as! Dictionary<String, Any>
    let camId = data["camId"] as! String
    // 判断是否为history，缺省为否
    let type = data["history"] as? Bool
    
    let methodChannel: FlutterMethodChannel?
    if type == true {
      if camerasHistoryMethodChannel[camId] == nil {
        createChannel(whithCamId: camId)
      }
      methodChannel = camerasHistoryMethodChannel[camId]
      
      return NativeHistoryView(frame: frame,viewIdentifier: viewId,arguments: args,binaryMessenger: messenger, methodChannel: methodChannel!) { key, payload in
        // 结构体自定义
        self.eventSink?([
          "key": key,
          "payload": payload
        ])
      }
    } else {
      if camerasMethodChannel[camId] == nil {
        createChannel(whithCamId: camId)
      }
      methodChannel = camerasMethodChannel[camId]
      
      return NativeView(frame: frame,viewIdentifier: viewId,arguments: args,binaryMessenger: messenger, methodChannel: methodChannel!) { key, payload in
        // 结构体自定义
        self.eventSink?([
          "key": key,
          "payload": payload
        ])
      }
    }
  }
  
  func createArgsCodec() -> FlutterMessageCodec & NSObjectProtocol {
    return FlutterStandardMessageCodec.sharedInstance()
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

*   其他

1.   \`NativeHistoryView\`和\`NativeView\`就可以正常使用\`methodChannel\`和\`eventChannel\`
2.   \`flutter\` 直接使用\`UiKitView\`即可

\`\`\`dart
UiKitView(
  viewType: "camera_plugin_control",
  creationParamsCodec: const StandardMessageCodec(),
  onPlatformViewCreated: (int viewId) {},
  creationParams: {
    'camId': widget.mo.deviceId,
    'width': widget.width.ceil(),
    'height': widget.height.ceil(),
  },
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

1.   一级页面有\`UiKitView\`时，二级页面也存在\`UiKitView\`时且共用同一个\`methodChannel\`，此时从二级页面回到一级页面时需要将\`UiKitView\`从\`widget\`树上重新添加，以便将\`methodChannel\`重新绑定到\`UiKitView\``,138160050:`> OC使用时，需要通过swift透出方法供OC使用

\`\`\`objectivec
// 此处文件名可以从Build Settings下搜索Generated Header Name的值得出
#import <Test-Swift.h>
\`\`\`

### 一、导入包

\`\`\`ruby
target 'iOS' do
  use_frameworks!
  
  # 此处
  pod 'lottie-ios'
end
\`\`\`

### 二、功能实现

#### 1. 创建组件

\`\`\`swift
import Lottie

@objcMembers class LottieAnimView: UIView, UIScrollViewDelegate {
	static let sharedManager: LottieAnimView = LottieAnimView()
	private var lotView: AnimationView = AnimationView()
	
  func createLottieView(path: String) {
      let sp = path.components(separatedBy: ".")
      
      if let filePath = Bundle.main.path(forResource: sp.first!, ofType: "json") {
          let animation = Animation.filepath(filePath)
          lotView.animation = animation
      }
      
      // 修改fill方式
      lotView.contentMode = .scaleToFill
      
      // true：视图会使用旧版的 Autoresizing Mask 来进行布局。这意味着视图的位置和大小将根据其父视图的边界和自身的自动布局规则来自动调整
      // false：视图将使用 Auto Layout 进行布局。这意味着你可以通过约束（constraints）来精确地定义视图的大小和相对关系。
      // 如果不设置此处，则设置宽高无效。好像只有在动态修改frame时无效
      lotView.translatesAutoresizingMaskIntoConstraints = true
      
      lotView.loopMode = .loop
      
      lotView.frame = CGRect(x: 0, y: 0, width: 100, height: 100)
      
      // 添加点击事件
      let tapGesture = UITapGestureRecognizer(target: self, action: #selector(animationViewTapped))
      lotView.addGestureRecognizer(tapGesture)
      lotView.isUserInteractionEnabled = true
      
      // 此处根据需要添加到父级ViewController上
      UIApplication.shared.keyWindow?.rootViewController?.view.addSubview(lotView)
    }
    
    @objc func animationViewTapped(sender: UITapGestureRecognizer) {
        // 可以根据sender.view获取AnimationView
        print("点击了AnimationView")
    }
}
\`\`\`

#### 2. 常用方法

\`\`\`swift
// 1. 播放
lotView.play()

// 2. 暂停
lotView.pause()

// 3. 取消
lotView.stop()
\`\`\`

### 三、注意

1. 可以动态修改loopMode方式
2. 我们的使用场景是在lua层先调用createLottieView，之后立马play，此时发现会动画卡在第一帧，怀疑是线程堵塞，在play之前让出CPU的时间片1个游戏帧即可`,138166286:`### 一、创建ScrollView

\`\`\`swift
@objcMembers class LSLottieAnimView: UIView, UIScrollViewDelegate {
	private var scrollView: UIScrollView = UIScrollView()
	
	func addScrollView() {
		scrollView.showsHorizontalScrollIndicator = false
    scrollView.isPagingEnabled = true
    // 自定义frame
    scrollView.frame = CGRect(x: 0, y: 0, width: 100, height: 100)
    scrollView.delegate = self
    // 此处创建了三个子view的宽度
    scrollView.contentSize = CGSize(width: scrollView.frame.width * CGFloat(3), height: scrollView.frame.height)
    
    let u1 = UIView()
    u1.frame = scrollView.bounds
    u1.backgroundColor = .black
    let u2 = UIView()
    u2.frame = scrollView.bounds
    u2.backgroundColor = .green
    let u3 = UIView()
    u3.frame = scrollView.bounds
    u3.backgroundColor = .yellow
    scrollView.addSubview(u1)
    scrollView.addSubview(u2)
    scrollView.addSubview(u3)
    
    UIApplication.shared.keyWindow?.rootViewController?.view.addSubview(scrollView)
    
    // 添加拖拽手势识别器
    let panGesture = UIPanGestureRecognizer(target: self, action: #selector(handlePan(_:)))
    scrollView.addGestureRecognizer(panGesture)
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

### 二、处理手势

\`\`\`swift
@objc func handlePan(_ gesture: UIPanGestureRecognizer) {
    let scrollView = gesture.view as! UIScrollView
    let translation = gesture.translation(in: scrollView)
    
    // 
    let count = scrollView.subviews.count - 1 - 1;
    
    // 禁止回弹
    if (scrollView.contentOffset.x <= 0 && translation.x > 0) || (Int(scrollView.frame.width) * count <= Int(scrollView.contentOffset.x) && translation.x < 0) {
        return
    }
    
    // 当setContentOffset的动画未完成时，此时isDecelerating为true
    if scrollView.isDecelerating || !scrollView.isScrollEnabled {
        return
    }
    
    switch gesture.state {
        // case .began:
	        // 如果开启轮播，则停止自动轮播
	        // scrollView.layer.removeAllAnimations()
        
    case .changed:
        // 根据手势的偏移量进行滚动
        if scrollView.contentOffset.x - translation.x <= 0 {
            scrollView.contentOffset.x = 0
        } else if scrollView.contentOffset.x - translation.x >= scrollView.frame.width * CGFloat(count) {
            scrollView.contentOffset.x = scrollView.frame.width * CGFloat(count)
        } else {
            scrollView.contentOffset.x -= translation.x
        }
        
    case .ended, .cancelled, .failed:
        
        // 获取滚动视图当前的页索引
        let pageIndex = Int(scrollView.contentOffset.x / scrollView.frame.width)
        
        // 修改后的页面索引
        var willPageIndex = pageIndex
        
        // 根据手势的速度和偏移量来判断是否切换到上一页或下一页
        let velocity = gesture.velocity(in: scrollView)
        if velocity.x > 0 {
            // 向右滑动
        } else if velocity.x < 0 {
            // 向左滑动
            if pageIndex < count {
                willPageIndex = pageIndex + 1
            }
        } else {
            // 根据偏移量判断是否切换到上一页或下一页
            if translation.x < -scrollView.frame.width / 2 && pageIndex < count {
                willPageIndex = pageIndex + 1
            } else if translation.x > scrollView.frame.width / 2 && pageIndex > 0 {
                willPageIndex = pageIndex - 1
            }
        }
        
        // 只有修改后才需要调用setContentOffset，否则会出现scrollViewDidEndScrollingAnimation不调用的情况
        if (scrollView.contentOffset.x != CGFloat(willPageIndex) * scrollView.frame.width) {
            scrollView.setContentOffset(CGPoint(x: CGFloat(willPageIndex) * scrollView.frame.width, y: 0), animated: true)
            scrollView.isScrollEnabled = false
        }
        
    default:
        break
    }
    
    // 重置手势的偏移量
    gesture.setTranslation(.zero, in: scrollView)
}

// MARK: UIScrollViewDelegate
func scrollViewDidEndScrollingAnimation(_ scrollView: UIScrollView) {
    scrollView.isScrollEnabled = true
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

### 三、注意事项

\`\`\`swift
1. 如果需要回弹，只需要修改如下代码即可
// 注释如下代码
if (scrollView.contentOffset.x <= 0 && translation.x > 0) || (Int(scrollView.frame.width) * count <= Int(scrollView.contentOffset.x) && translation.x < 0) {
    return
}

// 修改成如下代码
	        case .changed:
//            // 根据手势的偏移量进行滚动
//            if scrollView.contentOffset.x - translation.x <= 0 {
//                scrollView.contentOffset.x = 0
//            } else if scrollView.contentOffset.x - translation.x >= scrollView.frame.width * CGFloat(count) {
//                scrollView.contentOffset.x = scrollView.frame.width * CGFloat(count)
//            } else {
                scrollView.contentOffset.x -= translation.x
//            }

2. 在调用setContentOffset且animated为true时，需要考虑将isScrollEnabled设置为false，等到动画完成后(scrollViewDidEndScrollingAnimation)将isScrollEnabled恢复到true，否则在动画期间仍然可以拖拽
3. 在调用setContentOffset时，如果值和之前相同，则不会触发scrollViewDidEndScrollingAnimation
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
*   19`,138285722:"#### 1. 删除`Launchimage`\n\n**位置**：\n\n`Build Setting` → `Asset Catalog Compiler - Options` → `Asset Catalog Launch Image Set Name`\n\n将上述位置的`Value`置为空\n\n#### 2. 创建`LaunchScreen`\n\n![Image 1: 在这里插入图片描述](csdn-img/5114b670b0.png)\n\n#### 3. 指向新的`LaunchScreen`\n\n在 `info.plist` 中，\n\n*   (`Property List`模式)添加字段：`key`为`Launch screen interface file base name` ，`value`为刚刚创建的`LaunchScreen`名称\n*   (`Source Code`模式)添加如下\n\n```xml\n<key>UILaunchStoryboardName</key>\n	<string>LaunchScreen</string> <!-- 刚刚创建的LaunchScreen名称 -->\n```\n\n*   1\n*   2",138725358:`#### 1. 添加\`PrivacyInfo.xcprivacy\`

\`File\` → \`New\` → \`File\` → \`App Privacy\`

#### 2. 格式

![Image 1: 在这里插入图片描述](csdn-img/b70d0e53c8.png)

#### 3. 已知对应关系

*   NSPrivacyAccessedAPICategoryFileTimestamp

3B52.1: Files provided to app by user, per documentation：File Timestamp

*   NSPrivacyAccessedAPICategoryDiskSpace

E174.1: Write or delete file on-device, per documentation：Disk Space

*   NSPrivacyAccessedAPICategorySystemBootTime

35F9.1: Measure time on-device, per documentation：System Boot Time

*   NSPrivacyAccessedAPICategoryUserDefaults

CA92.1: Access info from same app, per documentation：User Defaults`,139358711:`> **因为umeng违反了Google Play的政策规定，所以需要对于gp版本排掉umeng相关的东西**

#### 1. build.gradle配置

\`\`\`xml
signingConfigs {
        china {
            storeFile file('debug.keystore')
            storePassword ""
            keyAlias ''
            keyPassword ""
        }
        overseas {
            storeFile file('googlePlay.keystore')
            storePassword ""
            keyAlias ''
            keyPassword ""
        }
    }

    buildTypes {
        release {
            minifyEnabled false
            shrinkResources false
        }

        debug {
            minifyEnabled false
            shrinkResources false
        }
    }
    
    // 此处为风格，也就是拆分flavor，我只设置了region。可以设置多个，比如"version", "region"
    flavorDimensions "region"

		// 此处设置了china和overseas版本
    productFlavors {
        china {
            dimension "region"
            
            proguardFiles 'proguard-rules.pro'
            signingConfig signingConfigs.china
            buildConfigField "boolean", "isGooglePlayApp", "false"
        }
        overseas {
            dimension "region"
            
            proguardFiles 'proguard-rules.pro'
            signingConfig signingConfigs.overseas
            buildConfigField "boolean", "isGooglePlayApp", "true"
        }
    }
    
    // 这里的china和overseas实际上就是指定资源文件和源码位置
    sourceSets {
        main {
            jniLibs.srcDirs = ['libs']
            assets.srcDirs = ['src/main/assets', 'assets/']
            java {
                srcDir 'src/main/java'
            }
        }
        china {
            java.srcDirs = ['src/china/java']
            res.srcDirs = ['src/china/res']
        }

        overseas {
            java.srcDirs = ['src/overseas/java']
            res.srcDirs = ['src/overseas/res']
        }
    }
    
    // **此处修改过，之前的方式发现并不能在overseas时排掉umeng相关的库**
    dependencies {
        implementation "androidx.multidex:multidex:2.0.1"
        implementation fileTree(include: ['*.aar', '*.jar'], dir: 'libs')

        chinaImplementation 'com.umeng.umsdk:common:9.5.6'
        chinaImplementation 'com.umeng.umsdk:asms:1.6.3'
        chinaImplementation 'com.umeng.umsdk:push:6.5.8'
        chinaImplementation 'com.umeng.umsdk:xiaomi-umengaccs:1.3.2'
        chinaImplementation 'com.umeng.umsdk:xiaomi-push:5.1.2'
        chinaImplementation 'com.umeng.umsdk:huawei-umengaccs:1.4.1'
        chinaImplementation 'com.huawei.hms:push:6.7.0.300'

        overseasImplementation platform('com.google.firebase:firebase-bom:29.0.0')
        overseasImplementation 'com.google.firebase:firebase-messaging'
        overseasImplementation 'com.google.firebase:firebase-analytics'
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

#### 2. 目录配置

\`\`\`xml
src
├── main
│   ├── java
│   │   └── xxx
│   ├── res
│   │   ├── xxx
├── china
│   ├── java
│   │   └── xxx
│   ├── res
│   │   ├── xxx
└── overseas
    ├── java
    │   └── xxx
    ├── res
    │   ├── xxx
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
*   16`,139622748:`**魔法包**

\`\`\`dart
魔法包是用16进制表示的数据包，它是由固定的前缀数据(FFFFFFFFFFFF)以及固定重复次数(16次)的目标主机MAC地址组成。
假设目标主机的MAC地址是："50:eb:f6:27:ae:a8"
那么魔法包就是[FFFFFFFFFFFF50EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA850EBF627AEA8]
\`\`\`

*   1
*   2
*   3
*   4

**实现代码**

\`\`\`
import 'dart:io';

void sendWOLPacket(String host, String mac) async {
  // 将MAC地址转换为字节序列
  List<int> macBytes = mac.split(':').map((s) => int.parse(s, radix: 16)).toList();

  // 构造魔术包
  List<int> packet = List.filled(6, 0xFF) + List<int>.generate(16 * macBytes.length, (index) => macBytes[index % macBytes.length]);

  RawDatagramSocket? _socket;
  try {
    _socket = await RawDatagramSocket.bind(InternetAddress.anyIPv4, 0);
    // 创建UDP Socket并发送魔术包
    _socket.broadcastEnabled = true;
    for (var i = 0; i < 5; i++) {
      _socket.send(packet, InternetAddress(host), 0);
      await Future.delayed(const Duration(milliseconds: 150));
      _socket.send(packet, InternetAddress(host), 7);
      await Future.delayed(const Duration(milliseconds: 150));
      _socket.send(packet, InternetAddress(host), 9);
      await Future.delayed(const Duration(milliseconds: 150));
    }
    print("success", "发送完成");
  } catch (e) {
    print("error", "出错了;$e");
  }
  _socket?.close();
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
*   28`};export{n as default};

const n={150280620:`![Image 1: 在这里插入图片描述](csdn-img/92225d5ff4.png)

收到通知后实现目标：

1.   显示**接听**和**拒接**
2.   锁屏时，则亮起屏幕
3.   响铃
4.   震动

功能分析：

1.   收到通知后将Intent传递到拉起自定义通知的处理方法(\`startCustomNotify\`)
2.   定义通知管类(\`CallkitNotificationManager\`)，用来管理通知通道的创建和销毁。
3.   如果需要自定义全屏，则需要自定义activity
4.   创建广播监听类(\`CallkitIncomingBroadcastReceiver\`)，用来处理接听或挂断

#### 一、拉起通知的方法（startCustomNotify）

[\`Application.java\`](http://application.java/)

\`\`\`java
public void startCustomNotify(Intent intent) {
		CallkitNotificationManager manager = new CallkitNotificationManager(this);
		String title = (String) Objects.requireNonNull(Objects.requireNonNull(intent.getExtras()).get("gcm.notification.body"));
		manager.showIncomingNotification(title);
	}
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5

#### 二、自定义通知的管理类

\`CallkitNotificationManager.kt\`

\`\`\`kotlin
import android.annotation.SuppressLint
import android.app.Activity
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.app.Person
import com.ilifesmart.mslict.MslIctApplication

class CallkitNotificationManager(private val context: Context) {

    companion object {
        const val NOTIFICATION_CHANNEL_ID_INCOMING = "callkit_incoming_channel_id"
    }

    private var notificationBuilder: NotificationCompat.Builder? = null

    private fun getNotificationManager(): NotificationManagerCompat {
        return NotificationManagerCompat.from(context)
    }

		// 唤醒屏幕
    private fun wakeLockRequest() {

        val pm = context.getSystemService(Activity.POWER_SERVICE) as PowerManager
        val wakeLock = pm.newWakeLock(
            PowerManager.SCREEN_BRIGHT_WAKE_LOCK or PowerManager.FULL_WAKE_LOCK or PowerManager.ACQUIRE_CAUSES_WAKEUP,
            "Callkit:PowerManager"
        )
        wakeLock.acquire(3000L)
    }

    @SuppressLint("MissingPermission")
    fun showIncomingNotification(title: String) {
        wakeLockRequest()
        Handler(Looper.getMainLooper()).postDelayed({
            playVibrator()
            val callkitNotification = getIncomingNotification(title)
            callkitNotification?.let {
                getNotificationManager().notify(
                    it.id, callkitNotification.notification
                )
            }
        }, 500)
    }

    fun clearIncomingNotification(isAccepted: Boolean) {
        vibrator?.cancel()
        vibrator = null

        context.sendBroadcast(CallkitIncomingActivity.getIntentEnded(context, isAccepted))
        val notificationId ="callkit_incoming".hashCode()
        getNotificationManager().cancel(notificationId)
        if (isAccepted) {
            MslIctApplication.getApplication().startActivityInNotify()
        }
    }

		// 获取Notification
    @SuppressLint("MissingPermission")
    fun getIncomingNotification(title: String): CallkitNotification? {

        val notificationId ="callkit_incoming".hashCode()
        createNotificationChanel()

        notificationBuilder = NotificationCompat.Builder(context, NOTIFICATION_CHANNEL_ID_INCOMING)

        val caller = Person.Builder()
            .setName(title)
            .setImportant(true)
            .build()

				// 设置图标，这个必须要写，值可以自定义
        notificationBuilder?.setSmallIcon(context.applicationInfo.icon)
        // 优先级，最好写这个等级
        notificationBuilder?.priority = NotificationCompat.PRIORITY_MAX
        // 设置全屏的通知，当使用NotificationCompat.CallStyle时必须绑定前台服务/fullScreenIntent/user-initiated job
        notificationBuilder?.setFullScreenIntent(getActivityPendingIntent(notificationId), true)
        // 自动超时时间
        notificationBuilder?.setTimeoutAfter(20 * 1000L)
        // 点击通知后自动移除通知
        notificationBuilder?.setAutoCancel(false)
        // 持续进行的通知，除非卸载APP或手动清除通知
//        notificationBuilder?.setOngoing(true)
				// 仅限第一次显示时会有声音/震动
        notificationBuilder?.setOnlyAlertOnce(true)
        // 设置呼吸灯
        notificationBuilder?.setLights(Color.RED, 1000, 1000)
        // 设置通知的发布时间
        notificationBuilder?.setWhen(System.currentTimeMillis())

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            notificationBuilder?.setStyle(
                NotificationCompat.CallStyle.forIncomingCall(
                    caller,
                    createDeclineIntent(context),
                    createAnswerIntent(context),
                )
            )
        } else {
            notificationBuilder?.setContentTitle(title)
            val declineAction: NotificationCompat.Action = NotificationCompat.Action.Builder(
                R.drawable.ic_decline,
                context.getString(R.string.text_decline),
                createDeclineIntent(context)
            ).build()
            notificationBuilder?.addAction(declineAction)

            val acceptAction: NotificationCompat.Action = NotificationCompat.Action.Builder(
                R.drawable.ic_accept,
                context.getString(R.string.text_accept),
                createAnswerIntent(context)
            ).build()
            notificationBuilder?.addAction(acceptAction)
        }

        val notification  = notificationBuilder?.build()

        return notification?.let { CallkitNotification(notificationId, it) }
    }

		// 拒绝时的处理事件，实际绑定到CallkitIncomingBroadcastReceiver的广播监听
    private fun createDeclineIntent(context: Context): PendingIntent {
        val intent = Intent(context, CallkitIncomingBroadcastReceiver::class.java)
            .setAction(CallkitConstants.ACTION_CALL_DECLINE)
        return PendingIntent.getBroadcast(
            context, 0, intent, getFlagPendingIntent()
        )
    }

		// 接听时的处理事件，实际绑定到CallkitIncomingBroadcastReceiver的广播监听
    private fun createAnswerIntent(context: Context): PendingIntent {
        val intent = Intent(context, CallkitIncomingBroadcastReceiver::class.java)
            .setAction(CallkitConstants.ACTION_CALL_ACCEPT)
        return PendingIntent.getBroadcast(
            context, 1, intent, getFlagPendingIntent()
        )
    }

		// CallkitIncomingActivity全屏显示的页面
    private fun getActivityPendingIntent(id: Int): PendingIntent {
        val intent = CallkitIncomingActivity.getIntent(context)
        return PendingIntent.getActivity(context, id, intent, getFlagPendingIntent())
    }

    private fun getFlagPendingIntent(): Int {
        val flags = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        } else {
            PendingIntent.FLAG_UPDATE_CURRENT
        }
        return flags
    }

    private var vibrator: Vibrator? = null

		// 播放震动
    private fun playVibrator() {
        vibrator = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            val vibratorManager =
                context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as VibratorManager
            vibratorManager.defaultVibrator
        } else {
            context.getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            vibrator?.vibrate(
                VibrationEffect.createWaveform(
                    longArrayOf(0L, 200L, 100L, 300L),
                    0
                )
            )
        } else {
            vibrator?.vibrate(longArrayOf(0L, 200L, 100L, 300L), 0)
        }
    }

		// 创建通知通道
    @SuppressLint("DiscouragedApi")
    private fun createNotificationChanel() {
        val resId = context.resources.getIdentifier("ringtone_default", "raw", context.packageName)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            getNotificationManager().apply {
                var channelCall = getNotificationChannel(NOTIFICATION_CHANNEL_ID_INCOMING)
                if (channelCall == null) {
                    channelCall = NotificationChannel(
                        NOTIFICATION_CHANNEL_ID_INCOMING,
                        "Incoming Call",
                        NotificationManager.IMPORTANCE_HIGH
                    ).apply {
                        description = "Door Phone Call Notification"
                        lightColor = Color.RED
                        enableLights(true)
//                        enableVibration(true)
                    }
                }

                channelCall.lockscreenVisibility = Notification.VISIBILITY_PUBLIC

                channelCall.importance = NotificationManager.IMPORTANCE_HIGH
                channelCall.setSound(Uri.parse("android.resource://" + context.packageName + "/$resId"), Notification.AUDIO_ATTRIBUTES_DEFAULT)

                createNotificationChannel(channelCall)
            }
        }
    }

    fun destroy() {
        vibrator?.cancel()
        vibrator = null
    }
}

data class CallkitNotification(val id: Int, val notification: Notification)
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

#### 三、自定义通知的管理类(\`CallkitIncomingActivity\`)

我是参考的这里的  
[flutter_callkit_incoming/CallkitIncomingActivity.kt](https://github.com/hiennguyen92/flutter_callkit_incoming/blob/ab52a8d307d799f8d45f64e6719bcd11b4086592/android/src/main/kotlin/com/hiennv/flutter_callkit_incoming/CallkitIncomingActivity.kt#L30)

#### 四、广播监听类

\`CallkitIncomingBroadcastReceiver.kt\`

\`\`\`kotlin
import android.annotation.SuppressLint
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.util.Log
import com.ilifesmart.mslict.notibar.NotificationMgr

class CallkitIncomingBroadcastReceiver : BroadcastReceiver() {

    companion object {
        private const val TAG = "CallkitIncomingReceiver"

        fun getIntentDecline(context: Context, data: Bundle?) =
            Intent(context, CallkitIncomingBroadcastReceiver::class.java).apply {
                action = "\${context.packageName}.ACTION_CALL_DECLINE"
                putExtra("EXTRA_CALLKIT_INCOMING_DATA", data)
            }
    }

    @SuppressLint("MissingPermission")
    override fun onReceive(context: Context, intent: Intent) {
        val action = intent.action ?: return
        val callkitNotificationManager = CallkitNotificationManager(context)
        when (action) {
            CallkitConstants.ACTION_CALL_DECLINE -> {
                try {
                    callkitNotificationManager.clearIncomingNotification(false)
                    // 处理拒绝逻辑
                } catch (error: Exception) {
                    Log.e(TAG, null, error)
                }
            }
            CallkitConstants.ACTION_CALL_ACCEPT -> {
                try {
                    NotificationMgr.getInstance().acceptCallNotify()
                    // 处理接听逻辑
                } catch (error: Exception) {
                    Log.e(TAG, null, error)
                }
            }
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

#### 五、常量

\`CallkitConstants.kt\`

\`\`\`kotlin
object CallkitConstants {
    const val ACTION_CALL_ACCEPT =
        "com.example.app.ACTION_CALL_ACCEPT"
    const val ACTION_CALL_DECLINE =
        "com.example.app.ACTION_CALL_DECLINE"
}
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6

#### 六、注意

\`\`\`java
// 允许在锁屏时显示界面可以在onCreate中添加如下
getWindow().addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
        | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
        | WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
        | WindowManager.LayoutParams.FLAG_DISMISS_KEYGUARD);
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5`,152276414:`> 根据Function Call实现用大模型来调用方法。以下实现用操作空调。

### 一、选用大模型

[阿里云百炼](https://bailian.console.aliyun.com/?spm=a2ty02.30268951.0.0.21ae74a17iekVZ&tab=model#/model-market/all)：筛选具有Function Call能力的模型

[讯飞星火大模型](https://console.xfyun.cn/services/bm35)：**Spark 4.0Ultra、Max**现已支持**system**、**Function Call**功能

### 二、代码实现(**通义千问3-Max**)

\`\`\`
import 'dart:convert';

import 'package:dio/dio.dart';

class FunctionCallService {
  static const String _tag = "FunctionCallService";

  static final FunctionCallService instance = FunctionCallService._();

  FunctionCallService._();

  factory FunctionCallService.getInstance() {
    return instance;
  }

  final List<Map<String, dynamic>> tools = [
    {
      "type": "function",
      "function": {
        "name": "controlAirConditioner",
        "description": "打开空调并设置参数",
        "parameters": {
          "type": "object",
          "properties": {
            "action": {"type": "bool", "description": "打开或关闭"},
            "room": {"type": "string", "description": "空调所在房间"},
            "name": {"type": "string", "description": "空调名称"},
            "temperature": {"type": "number", "description": "目标温度 (16-45摄氏度)"},
            "mode": {
              "type": "string",
              "description": "运行模式",
              "enum": ["cool", "heat", "fan", "dry", "auto"]
            },
            "fan_speed": {
              "type": "string",
              "description": "风速",
              "enum": ["low", "medium", "high", "auto"]
            }
          },
          "required": ["name"]
        },
      }
    }
  ];

  final apiUrl =
      "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions";
  // apiKey获取地址：https://bailian.console.aliyun.com/?spm=a2ty02.30268951.0.0.21ae74a17iekVZ&tab=model#/api-key
  final apiKey = "sk-xxx";
  final model = "qwen3-max";

  Future<String> controlAirConditioner(
      {required bool action,
      String? room,
      String? name,
      double? temperature,
      String? mode,
      String? fanSpeed}) async {
    // 实际操作
    return '操作成功';
  }

  final Dio _dio = Dio();

  void handleFunctionCall() async {
    var messages = [];
    messages.add({
      'role': "system",
      "content": "不要假设或猜测传入函数的参数值。如果用户的描述不明确，请要求用户提供必要信息。"
    });
    messages.add({"role": "user", "content": "打开客厅空调到38度"});

    print('$_tag 开始调用模型');
    Response response = await _dio.post(apiUrl,
        data: {'model': model, 'messages': messages, 'tools': tools},
        options: Options(
          headers: {'Authorization': 'Bearer $apiKey'},
        ));
    print('$_tag 第一次调用模型的请求参数：$messages');
    print('$_tag 第一次调用模型的回答结果：\${response.data['choices'][0]['message']}');
    messages.add(response.data['choices'][0]['message']);
    parseFunctionCall(
        response.data['choices'][0]['message']['tool_calls'][0]['function'],
        messages);
  }

  void parseFunctionCall(Map toolCall, List messages) async {
    if (toolCall['name'] == 'controlAirConditioner') {
      var arguments = toolCall['arguments'];
      var args = jsonDecode(arguments);
      var content = await controlAirConditioner(
          action: args['action'],
          room: args['room'],
          name: args['name'],
          mode: args['mode'],
          fanSpeed: args['fan_speed'],
          temperature: args['temperature'] != null
              ? double.parse(args['temperature'].toString())
              : null);
      messages.add({'role': 'tool', 'content': content});
      Response response = await _dio.post(apiUrl,
          data: {'model': model, 'messages': messages, 'tools': tools},
          options: Options(
            headers: {'Authorization': 'Bearer $apiKey'},
          ));
      print('$_tag 第二次调用模型的请求参数：$messages');
      print('$_tag 第二次调用模型的回答结果：\${response.data['choices'][0]['message']}');
    }
  }
}
\`\`\`

📌 **运行结果**

\`\`\`
I/flutter (23387): FunctionCallService 开始调用模型
I/flutter (23387): FunctionCallService 第一次调用模型的请求参数：[{role: system, content: 不要假设或猜测传入函数的参数值。如果用户的描述不明确，请要求用户提供必要信息。}, {role: user, content: 打开客厅空调到38度}]
I/flutter (23387): FunctionCallService 第一次调用模型的回答结果：{content: , role: assistant, tool_calls: [{function: {arguments: {"name": "客厅空调", "temperature": 38, "action": true}, name: controlAirConditioner}, id: call_58b2365bdd4e4d9da6f65fb1, index: 0, type: function}]}
I/flutter (23387): FunctionCallService 第二次调用模型的请求参数：[{role: system, content: 不要假设或猜测传入函数的参数值。如果用户的描述不明确，请要求用户提供必要信息。}, {role: user, content: 打开客厅空调到38度}, {content: , role: assistant, tool_calls: [{function: {arguments: {"name": "客厅空调", "temperature": 38, "action": true}, name: controlAirConditioner}, id: call_58b2365bdd4e4d9da6f65fb1, index: 0, type: function}]}, {role: tool, content: 操作成功}]
I/flutter (23387): FunctionCallService 第二次调用模型的回答结果：{content: 客厅空调已成功打开，并设置温度为38度。, role: assistant}
\`\`\``,154008316:`### 一、下载mongodb

**需要下载6.x.x版本以下，否则会报错**

历史版本下载链接：https://www.mongodb.com/try/download/community-edition/releases/archive

假设下载后放到：\`/usr/local/\`  
![Image 1: 在这里插入图片描述](csdn-img/58c649bee0.png)

### 二、配置环境变量

在\`～/.bash_profile\`和\`～/.zshrc\`中添加如下

\`\`\`bash
# mongodb
export PATH="/usr/local/mongodb-macos-x86_64-5.0.31/bin:$PATH"
\`\`\`

*   1
*   2

操作完记得\`sorce\`下

\`\`\`bash
source ~/.bash_profile && source ~/.zshrc
\`\`\`

*   1

### 三、启动mongodb服务

#### 1. 创建目录

\`\`\`bash
/usr/local/var/mongodb/、/usr/local/var/log/mongodb/
\`\`\`

*   1

### 2. 开启服务

1.   命令行输入\`mongod --dbpath /usr/local/var/mongodb --logpath /usr/local/var/log/mongodb/mongo.log\`
2.   新开命令行输入：\`mongo\`

### 四、安装unpub

#### 1. 下载unpub

\`\`\`bash
flutter pub global activate unpub
\`\`\`

*   1

#### 2. 去掉unpub的google校验

需修改的文件路径：\`~/.pub-cache/hosted/pub.dev/unpub-2.1.0/lib/src/app.dart\`

需要将调用\`_getUploaderEmail\`的地方去掉，一共三处。

1.   L241修改成如下

\`\`\`dart
@Route.post('/api/packages/versions/newUpload')
  Future<shelf.Response> upload(shelf.Request req) async {
    try {
      // var uploader = await _getUploaderEmail(req);
      var uploader = "";
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5

1.   L366修改成如下

\`\`\`dart
@Route.post('/api/packages/<name>/uploaders')
  Future<shelf.Response> addUploader(shelf.Request req, String name) async {
    var body = await req.readAsString();
    var email = Uri.splitQueryString(body)['email']!; // TODO: null
    // var operatorEmail = await _getUploaderEmail(req);
    // var package = await metaStore.queryPackage(name);

    // if (package?.uploaders?.contains(operatorEmail) == false) {
    //   return _badRequest('no permission', status: HttpStatus.forbidden);
    // }
    // if (package?.uploaders?.contains(email) == true) {
    //   return _badRequest('email already exists');
    // }

    await metaStore.addUploader(name, email);
    return _successMessage('uploader added');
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

1.   L384修改成如下

\`\`\`dart
@Route.delete('/api/packages/<name>/uploaders/<email>')
  Future<shelf.Response> removeUploader(
      shelf.Request req, String name, String email) async {
    email = Uri.decodeComponent(email);
    // var operatorEmail = await _getUploaderEmail(req);
    // var package = await metaStore.queryPackage(name);

    // TODO: null
    // if (package?.uploaders?.contains(operatorEmail) == false) {
      return _badRequest('no permission', status: HttpStatus.forbidden);
    // }
    // if (package?.uploaders?.contains(email) == false) {
    //   return _badRequest('email not uploader');
    // }

    await metaStore.removeUploader(name, email);
    return _successMessage('uploader removed');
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

#### 3. 启动unpub

\`mongod --dbpath /usr/local/var/mongodb --logpath /usr/local/var/log/mongodb/mongo.log\`

只要有这个输出，则代表成功

\`\`\`bash
Serving at http://0.0.0.0:4000
\`\`\`

*   1

#### 4. 访问

**地址：\`http:localhost:4000\`**

最好用Chrome访问

### 五、推送本地插件到私有库

在\`pubspec.yaml\`中添加如下：

\`\`\`yaml
publish_to: http://localhost:4000
\`\`\`

*   1

### 六、使用私有库插件

\`\`\`yaml
test_pub_plugin:
    hosted:
      name: test_pub_plugin
      url: http://localhost:4000
    version: ^0.0.1
\`\`\`

*   1
*   2
*   3
*   4
*   5`,155317540:`> 可以将jar和so文件封装到aar里使用

### 一、主项目

新建项目，基本无要求

### 二、Module

#### 1. 创建Module

*   \`File\` → \`New\` → \`New Module…\`，创建\`Module\`名称为：\`exampleLib\`
*   左边选择\`Android Library\`
*   填写好信息点击\`finish\`

#### 2. 配置Module

*   将\`jar\`包放到\`Module\`下的\`libs\`文件夹中
*   \`Module\`下的\`build.gradle\`引入\`jar\`包，如下：

\`\`\`groovy
...
...
dependencies {
	...
	...
	implementation files('libs/OpenApiClientSDK.jar')
    implementation files('libs/OpenSDK.jar')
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

*   将so相应的文件放到\`src/main/jniLibs\`对应的架构目录（\`eg. arm64-v8a、armeabi\`）
*   Module下的\`build.gradle\`引入so所在的目录，如下：

\`\`\`groovy
...
...
android {
    sourceSets {
        main {
            java.srcDirs = ['src/main/jniLibs']
        }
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

#### 3. 编写功能

在\`exampleLib\`中编写代码

#### 4. 打包aar

回到主项目后运行\`./gradlew assembleRelease\` ，\`aar\`包位置\`exampleLib/build/outputs/aar\`

### 三、主项目依赖Module

#### 1. \`build.gradle\`中修改

\`\`\`dart
dependencies {
    implementation project(':exampleLib') // 此处修改
}
\`\`\`

运行

*   1
*   2
*   3

#### 2. \`setting.gradle\`中修改

\`\`\`dart
include ':exampleLib'
\`\`\`

运行

*   1`,156423881:`### 一、安装

github地址：\`https://github.com/JakeWharton/pidcat\`

命令：\`brew install pidcat\`

### 二、问题

#### 1. 颜色乱码

*   日志格式

\`\`\`
loads'
b'                        \\x1b[30;101m E \\x1b[0m Package has already posted or enqueued 60 notifications.  Not showing more.  package=com.android.providers.downloads'
b'\\x1b[34m                 chatty\\x1b[0m \\x1b[30;102m I \\x1b[0m uid=1000(system) Binder:426_1 identical 52 lines'
b'\\x1b[31m    NotificationService\\x1b[0m \\x1b[30;101m E \\x1b[0m Package has already posted or enqueued 60 notifications.  Not showing more.  package=com.android.providers.downloads'
b'                        \\x1b[30;101m E \\x1b[0m Package has already posted or enqueued 60 notifications.  Not showing more.  package=com.android.providers.downloads'
b'\\x1b[33m        LinphoneManager\\x1b[0m \\x1b[30;102m I \\x1b[0m lastSyncTime = -1 ,nowRealTime = 713287'
b'\\x1b[34m                      b\\x1b[0m \\x1b[30;102m I \\x1b[0m NtpClient: 0.0.0.0 3000'
b'                        \\x1b[30;102m I \\x1b[0m NtpClient: cn.pool.ntp.org 3000'
b'                        \\x1b[30;102m I \\x1b[0m class is class android.net.SntpClient'
b'\\x1b[32m             SntpClient\\x1b[0m \\x1b[30;103m W \\x1b[0m Shame on you for calling the hidden API requestTime()!'
b'\\x1b[34m                      b\\x1b[0m \\x1b[30;102m I \\x1b[0m return is false'
b'\\x1b[36mRequestSyncTimeProtocol\\x1b[0m \\x1b[30;102m I \\x1b[0m startSyncTimeFromWuye remoteIp = null ,wyCenterNum = 9999-0002'
b'                        \\x1b[30;102m I \\x1b[0m manageCenter = 9999-0001 ,remoteIp = null'
b'\\x1b[34m                      b\\x1b[0m \\x1b[30;102m I \\x1b[0m class is class android.net.SntpClient'
b'\\x1b[32m             SntpClient\\x1b[0m \\x1b[30;103m W \\x1b[0m Shame on you for calling the hidden API requestTime()!'
b'\\x1b[34m                      b\\x1b[0m \\x1b[30;102m I \\x1b[0m return is false'
b'\\x1b[34m                 chatty\\x1b[0m \\x1b[30;102m I \\x1b[0m uid=1000(system) Binder:426_16 identical 358 lines'
b'\\x1b[31m    NotificationService\\x1b[0m \\x1b[30;101m E \\x1b[0m Package has already posted or enqueued 60 notifications.  Not showing more.  package=com.android.providers.downloads'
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

*   解决方案

1.   打开\`/opt/homebrew/Cellar/pidcat/具体版本/bin/pidcat\`
2.   首行\`#!/usr/bin/env -S python3 -u\` → \`#!/usr/bin/python3 -u\`
3.   最后行\`print(linebuf.encode('utf-8')\` → \`print(linebuf)\``,157551810:`| 特性 | 进程 | 线程 | 协程 |
| --- | --- | --- | --- |
| **本质** | 资源分配的基本单位，应用沙盒的基础 | **操作系统调度**的基本单位 | 用户态的**轻量级任务** |
| **隔离性** | **强**，独立内存空间，崩溃互不影响 | **弱**，共享进程内存，一个线程崩溃可能导致整个进程崩溃 | **无**，运行在线程之上，共享线程上下文 |
| **资源开销** | 高（独立内存空间，创建/切换成本大） | 中等（拥有独立栈，共享堆） | **极低**（用户态调度，可轻松创建数万个） |
| **通信方式** | IPC（如 Binder、AIDL），复杂昂贵 | 共享内存（需同步机制）或 Handler/Looper | **挂起函数**、**Channel**、**Flow**，类似顺序函数调用 |
| **阻塞性** | 阻塞自身进程 | 阻塞底层线程（主线程阻塞导致ANR） | **非阻塞挂起**，释放底层线程做其他工作 |

### 协程的优缺点

协程是 Google 推荐的 Android 异步编程解决方案，它的核心优势在于用看似同步的方式写异步代码，极大简化了逻辑。

### 核心优势

*   **大幅简化异步代码**：通过挂起机制，彻底告别“回调地狱”，使异步代码的逻辑清晰得像同步代码一样。
*   **极低的性能开销**：作为用户态管理的任务，协程的创建和切换开销远小于线程，允许你大规模创建而无需担心资源耗尽。
*   **强大的结构化并发**：通过\`CoroutineScope\`（如\`viewModelScope\`）管理生命周期，当作用域被取消时，其内部所有协程都会被自动取消，有效防止内存泄漏。
*   **灵活的线程调度**：可以轻松使用\`withContext(Dispatchers.IO)\`、\`Dispatchers.Default\`等在不同线程间流转，并在结束时自动切回原线程。

### 需要注意的局限性

*   **不直接提升CPU密集型任务性能**：协程的本质是协作式任务管理，对于纯计算任务，如果不切换到合适的调度器（如\`Dispatchers.Default\`），尤其是在主线程上执行，同样会阻塞UI导致ANR。
*   **单线程特性限制**：一个线程内的多个协程仍是顺序执行，无法直接利用多核优势实现真正并行。需通过“多线程+协程”模式（即启动多个运行在不同线程上的协程）来发挥多核性能。
*   **错误处理需谨慎**：协程内部的未捕获异常会向上传播，可能导致父协程取消。必须使用\`try-catch\`或\`CoroutineExceptionHandler\`妥善处理。
*   **警惕底层阻塞操作**：若协程中调用了底层系统阻塞操作，可能导致整个线程被阻塞，影响该线程上运行的其他协程。

### 如何选择

*   **需要执行网络请求、数据库操作、文件读写等任务** →**首选协程**。
*   **需要响应 UI 事件或执行与生命周期相关的任务** →**首选协程**，并配合\`lifecycleScope\`或\`viewModelScope\`。
*   **需要与严格要求特定线程的底层原生库交互** → 可以考虑使用**线程**来满足其严格的线程模型要求。
*   **需要实现组件或应用的强隔离，或突破单进程内存限制** → 慎重考虑使用**多进程**，但务必明确其复杂的通信开销。

### 使用示例

\`\`\`kotlin
// 等待型调度器
private var sendCoroutineScope: CoroutineScope? = CoroutineScope(Dispatchers.IO)
sendCoroutineScope?.launch {
	// 网络请求、数据库操作、文件读写等任务
}

// 计算型调度器
private var calculateCoroutineScope: CoroutineScope? = CoroutineScope(Dispatchers.Default)
calculateCoroutineScope?.launch {
	// 网络请求、数据库操作、文件读写等任务
}

// 绑定对象为LifecycleOwner（如 Activity, Fragment），绑定的 Activity或 Fragment被销毁（onDestroy()）时将取消该协程
lifecycleScope.launch {
	// UI层操作：界面更新、动画、与UI生命周期紧密相关的任务
}

// 绑定对象为ViewModel，ViewModel的 onCleared()方法被调用时将取消该协程
viewModelScope.launch {
	// 数据层操作：网络请求、数据库读写、耗时计算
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
*   21`,157553307:`> **一开始写的时候没有从okhttp库中找到对应的方法，但是在梳理文章时发现了\`io.github.rburgst:okhttp-digest\`，大家如果不想手撸，可以直接用该库，以下是手撸代码。**

#### 简介

Digest认证采用**挑战-响应（Challenge-Response）**机制，具体流程如下：

1.   **服务器质询**：当客户端请求受保护的资源时，服务器会返回一个\`401 Unauthorized\`状态码，并在\`WWW-Authenticate\`响应头中附带质询信息。这些信息通常包括： 
    *   \`realm\`：认证域，提示用户使用哪个区域的凭证。
    *   \`nonce\`：一个服务器生成的、每次质询都不同的随机数，是防重放攻击的关键。
    *   \`qop\`（质量保护）：可选参数，指定保护质量，如\`auth\`（认证）或\`auth-int\`（认证带报文完整性）。
    *   \`algorithm\`：指定摘要算法，如MD5、SHA-256等。

2.   **客户端响应**：客户端收到质询后，会提示用户输入用户名和密码。然后，客户端利用这些信息以及服务器质询中的参数，按照特定算法计算一个**响应摘要（response digest）**。这个摘要通常会用到用户名、密码、realm、HTTP方法、请求的URI以及nonce等参数。计算完毕后，客户端会在后续请求的\`Authorization\`头中带上这个摘要和其他相关参数发给服务器。
3.   **服务器验证**：服务器收到客户端的响应后，会根据存储的对应用户密码，使用相同的算法和参数计算期望的摘要值。若计算出的摘要与客户端传来的\`response\`值匹配，则认证通过。

#### 实现逻辑

1.   首先请求一次该接口

\`\`\`kotlin
/**
     * Digest认证的请求方法
     * @param urlStr 请求URL
     * @param username 用户名
     * @param password 密码
     * @param requestBody 请求体内容
     * @return HttpURLConnection连接对象，调用者需负责关闭连接
     */
private fun urlWithDigestAuth(method: String, urlStr: String, username: String, password: String, requestBody: String? = null): HttpURLConnection? {
    val url = URL(urlStr)
    var connection: HttpURLConnection? = null

    try {
        // 第一次请求，获取401响应和认证信息
        connection = url.openConnection() as HttpURLConnection
        connection.requestMethod = method
        connection.setRequestProperty("Host", url.host ?: "")
        connection.setRequestProperty("Connection", "Keep-Alive")

        // 发送初始请求
        val responseCode = connection.responseCode
        Log.d(TAG, "Initial response code: $responseCode")

        if (responseCode == HttpURLConnection.HTTP_UNAUTHORIZED) {
            // 获取WWW-Authenticate头
            val authHeader = connection.getHeaderField("WWW-Authenticate")
            Log.d(TAG, "WWW-Authenticate header: $authHeader")

            if (authHeader != null) {
                // 解析认证信息
                val authInfo = parseDigestAuthHeader(authHeader)
                if (authInfo.isNotEmpty()) {
                    // 关闭当前连接
                    connection.disconnect()

                    // 第二次请求，使用Digest认证
                    connection = url.openConnection() as HttpURLConnection
                    connection.requestMethod = method
                    connection.setRequestProperty("Host", url.host)
                    connection.setRequestProperty("Connection", "keep-alive")

                    // 设置请求体
                    if (requestBody != null) {
                        connection.doOutput = true
                        connection.setRequestProperty("Content-Type", "application/json")
                        connection.setRequestProperty("Content-Length", requestBody.length.toString())
                    } else {
                        connection.doInput = true
                    }

                    // 生成Authorization头
                    val authorizationHeader = generateAuthorizationHeader(
                        method,
                        urlStr,
                        username,
                        password,
                        authInfo
                    )
                    connection.setRequestProperty("Authorization", authorizationHeader)
                    Log.d(TAG, "Authorization header: $authorizationHeader")

                    // 发送请求
                    if (requestBody != null) {
                        val outputStream: OutputStream = connection.outputStream
                        outputStream.write(requestBody.toByteArray())
                        outputStream.flush()
                        outputStream.close()
                        
                        // 只有在发送了请求体后才获取响应码
                        val finalResponseCode = connection.responseCode
                        Log.d(TAG, "Final response code: $finalResponseCode")
                    } else {
                        // 如果没有请求体，不获取响应码，保留连接用于后续写入
                        Log.d(TAG, "No request body, keeping connection for later use")
                    }

                    // 返回连接对象，调用者负责关闭
                    return connection
                }
            }
        }

        // 返回连接对象，调用者负责关闭
        return connection
    } catch (e: Exception) {
        Log.e(TAG, "Error in $method request: \${e.message}", e)
        // 发生异常时关闭连接
        connection?.disconnect()
        return null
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
*   91`,158851690:`> 举例为\`fill_userinfo_complete\`

#### 1. pages同级目录创建五个文件夹

*   constants 描述action type的常量
*   reducers 处理action如何改变state树
*   store 创建全局单一的store
*   actions 用于描述发生的行为
*   hooks 钩子函数

#### 2. constants

\`constants/user.ts\`

\`\`\`
export const FILL_USERINFO_COMPLETE = "FILL_USERINFO_COMPLETE";
\`\`\`

ts

*   1

#### 3. reducers

\`reducers/user.ts\`

\`\`\`
import {FILL_USERINFO_COMPLETE} from "../constants/user";

export interface UserState {
	fillUserInfoComplete: string;
}

const INITIAL_STATE: UserState = {
	fillUserInfoComplete: "none",
}

interface UserAction {
	type: string;
	payload?: any;
}

export default function user(
	state = INITIAL_STATE,
	action: UserAction
): UserState {
	switch (action.type) {
		case FILL_USERINFO_COMPLETE:
			return {
				...state,
				fillUserInfoComplete: action.payload
			}
		default:
			return state;
	}
}
\`\`\`

ts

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

\`reduces/index.ts\`

\`\`\`
import { combineReducers } from "redux";
import auth from "./auth";

export default combineReducers({
  user,
});
\`\`\`

ts

*   1
*   2
*   3
*   4
*   5
*   6

#### 4. store

\`store/index.ts\`

\`\`\`
import {
  legacy_createStore as createStore,
  applyMiddleware,
  compose,
} from "redux";
import thunkMiddleware from "redux-thunk";
import logger from "redux-logger";
import rootReducer from "../reducers";

const composeEnhancers =
  typeof window === "object" &&
  (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
    ? (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__({
        // Specify extension's options like name, actionsBlacklist, actionsCreators, serialize...
      })
    : compose;

const middlewares = [thunkMiddleware];

if (process.env.NODE_ENV === "development") {
  middlewares.push(logger);
}

const enhancer = composeEnhancers(
  applyMiddleware(...middlewares)
  // other store enhancers if any
);

export default function configStore() {
  const store = createStore(rootReducer, enhancer);
  return store;
}

// 创建store实例并导出
export const store = configStore();

// Export types for convenience
// export type { RootState };
// export type AppDispatch = ReturnType<typeof configStore>["dispatch"];
\`\`\`

ts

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

\`store/types.ts\`

\`\`\`
import { UserState } from "../reducers/user";

export interface RootState {
	user: UserState
}
\`\`\`

ts

*   1
*   2
*   3
*   4
*   5

#### 5. actions

\`actions/user.ts\`

\`\`\`
import {FILL_USERINFO_COMPLETE} from "../constants/user";

export const setFillUserInfoComplete = (status: string) => ({
	type: FILL_USERINFO_COMPLETE,
	payload: status,
});
\`\`\`

ts

*   1
*   2
*   3
*   4
*   5
*   6

#### 6. hooks

\`hooks/redux.ts\`

\`\`\`
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/types";

// 创建类型化的hooks
export const useAppDispatch = () => useDispatch();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
\`\`\`

ts

*   1
*   2
*   3
*   4
*   5
*   6

#### 7. 在\`app.tsx\`中引入定义好的\`store\`

\`\`\`
import { Component, PropsWithChildren } from "react";
import { Provider } from "react-redux";

import { store } from "./store";

import "./app.scss";

// 类型断言解决Provider兼容性问题
const ReduxProvider = Provider as any;

class App extends Component<PropsWithChildren> {
  // 在 App 类中的 render() 函数没有实际作用
  // 请勿修改此函数
  render() {
    return <ReduxProvider store={store}>{this.props.children}</ReduxProvider>;
  }
}

export default App;
\`\`\`

ts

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

#### 8. 使用

\`\`\`
// 触发修改
import { fillUserInfoComplete } from "../../../actions/user";
import { useAppDispatch } from "../../../hooks/redux";

...
const dispatch = useAppDispatch();
dispatch(setFillUserInfoComplete("完成啦....."));
...

// 监听修改
import { useAppSelector } from "../../hooks/redux";

...
const { fillUserInfoComplete } = useAppDispatch((state) => state.user);
...
// 此时直接使用\`fillUserInfoComplete\`即可
\`\`\`

ts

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
*   16`,159186859:`#### 一、下载flutter版本

历史版本下载链接：https://flutter.wendang.dev/release/archive/

通过链接下载所需的版本并保存到本地

#### 二、下载JDK

JDK17.0.12下载地址：https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html

通过链接下载所需的版本并安装，Mac默认安装路径为\`/Library/Java/JavaVirtualMachines/jdk-17.jdk\`

#### 三、下载\`cmdline-tools\`

下载地址：[https://developer.android.com](https://developer.android.com/)，最下面有**仅限命令行工具**，按照所需平台下载。

下载完成解压后为\`cmdline-tools\`，将该文件夹放到\`~/Library/Android/sdk\`。在\`cmdline-tools\`文件夹下创建\`latest\`并将\`bin\`和\`lib\`移动到\`latest\`

#### 四、配置全局变量

在\`~/.zshrc\`中添加如下

\`\`\`bash
# 配置flutter
export PATH="/Users/Shared/workspace/flutter/flutter3.35.7/bin:$PATH" # 修改为实际路径
PUB_HOSTED_URL=https://pub.flutter-io.cn
FLUTTER_STORAGE_BASE_URL=https://storage.flutter-io.cn

# java 17.0.12
export PATH="$PATH:/Library/Java/JavaVirtualMachines/jdk-17.jdk/Contents/Home/bin"

export ANDROID_SDK_ROOT=/Users/jingluo/Library/Android/sdk # 修改为实际路径
export ANDROID_HOME=/Users/jingluo/Library/Android/sdk # 修改为实际路径
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/build-tools/34.0.0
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

#### 五、安装必要的SDK包

\`\`\`bash
# 接受许可证（可能需要先运行一次）
sdkmanager --licenses

# 安装平台工具、构建工具和一个 Android 平台（例如 Android 34）
sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0" "emulator"
# 安装系统镜像
sdkmanager --install "system-images;android-34;google_apis;arm64-v8a"
sdkmanager --install "system-images;android-34;google_apis;x86_64"
\`\`\`

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8

#### 六、配置Flutter中SDK位置

\`\`\`bash
flutter config --android-sdk [您的SDK完整路径]
# 例如: flutter config --android-sdk /Users/jingluo/Library/Android/sdk
\`\`\`

*   1
*   2

#### 七、验证

\`\`\`bash
flutter doctor
\`\`\`

*   1`,159226565:`1.   查看当前的远程仓库

> 输入  
>  git remote -v

> 输出  
>  origin ssh://…flutter.git (fetch)  
>  origin ssh://…flutter.git (push)

1.   添加第二个远程仓库

> 输入  
>  git remote add github https://github.com/…flutter.git

1.   查看当前的远程仓库

> 输入  
>  git remote -v

> 输出  
>  origin ssh://…flutter.git (fetch)  
>  origin ssh://…flutter.git (push)  
>  github https://github.com/…flutter.git (fetch)  
>  github https://github.com/…flutter.git (push)

1.   指定推送

> git push origin main / git push github main

1.   同时推送到两个仓库

> 输入  
>  git remote set-url --add origin https://github.com/…flutter.git

1.   查看当前的远程仓库

> 输入  
>  git remote -v

> 输出  
>  origin ssh://…flutter.git (fetch)  
>  origin ssh://…flutter.git (push)  
>  origin https://github.com/…flutter.git (push)  
>  github https://github.com/…flutter.git (fetch)  
>  github https://github.com/…flutter.git (push)

1.   推送

> 输入  
>  git push origin main

此时会推送到两个远程仓库`};export{n as default};

const n={106368900:`##### 一、python加密方式

**目前python支持的加密有一下几种方式：**

*   \`md5\`
*   \`base64\`
*   \`AES\`
*   \`RSA\`

**注意：**python3里默认的str是**unicode**，所以需要\`encode\`字符串，才可以进行加密

\`\`\`python
# 第一种方式
str = bytes('hello world', 'utf-8')
# 第二种方式
str = 'hello world'.endcode(encoding='utf-8')
# 如果没有encode，则会报错TypeError: Unicode-objects must be encoded before hashing
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5

##### 二、\`md5\`加密

###### 1. 摘要算法

​ 是一种被广泛使用的密码散列函数，可以产生出一个128位（16字节）的散列值（hash value），用于确保信息传输完整一致。MD5是最常见的摘要算法，速度很快，生成结果是固定的128 bit字节，通常用一个32位的16进制字符串表示。

**python的hashlib提供了常见的摘要算法，如MD5，SHA**

###### 2. 特点

*   该加密不可逆
*   速度快
*   较为安全

###### 3. 用法

\`\`\`python
import hashlib

str = 'hello world'.encode(encoding='utf-8') # b'hello world'

md5 = hashlib.md5()
md5.update(str)
encode_str = md5.hexdigest() # 5eb63bbbe01eeed093cb22bb8f5acdc3
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7

##### 二、\`base64\`加密解密

###### 1. 概念

​ 是网络上最常见的用于传输8Bit字节码的编码方式之一，Base64就是一种基于64个可打印字符来表示二进制数据的方法

###### 2. 特点

*   只能算是编码转换，不算严格的加密
*   编码后字符串的长度一定会被4整除

###### 3. 用法

\`\`\`python
import base64

str = 'hello world'.encode(encoding='utf-8') # b'hello world'
state = base64.b64encode(str) # 加密 b'aGVsbG8gd29ybGQ='
decode = base64.b64decode(state) # 解密 b'hello world'
decode = decode.decode(encoding='utf-8') # hello world
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6

##### 三、\`AES\`加密解密

###### 1. 概念

​ AES加密方式有五种：ECB, CBC, CTR, CFB, OFB。出于安全性，推荐CBC加密。

###### 2. 特点

1.   ECB（ElectronicCodebook，电子密码本） 
    *   优点：简单、可并行计算、误差不传递
    *   缺点：不能隐藏明文模式（比如图像加密轮廓仍在）、主动攻击（改明文，后续内容不影响，只要误差不传递该缺点就存在）
    *   用途：需要并行加密的应用
    *   要求：一个十六位的key(密钥)

2.   CBC（Cipher Block Chaining，密码分组链接） 
    *   优点：不容易主动攻击（误差传递）、适合长报文，是SSL、IPSec标准
    *   缺点：无法并行、误差传递
    *   用途：长报文传输，SSL和IPSec
    *   要求：一个十六位的key(密钥)和一个十六位iv(偏移量)

###### 3. 用法

在 **Windows**下使用pycryptodome 模块\`pip install pycryptodome\`

在 **Linux**下使用pycrypto模块\`pip install pycrypto\`

\`\`\`python
import uuid
from Crypto.Cipher import AES
from binascii import b2a_hex, a2b_hex

# 如果text不足16位的倍数就用空格补足为16位
def add_to_16(text):
    if len(text.encode('utf-8')) % 16:
        add = 16 - (len(text.encode('utf-8')) % 16)
    else:
        add = 0
    text = text + ('\\0' * add)
    return text.encode('utf-8')

# 加密函数
def encrypt(text, key, iv):
    mode = AES.MODE_CBC
    text = add_to_16(text)
    cryptos = AES.new(key.encode('utf-8'), mode, iv.encode('utf-8'))
    cipher_text = cryptos.encrypt(text)
    # 因为AES加密后的字符串不一定是ascii字符集的，输出保存可能存在问题，所以这里转为16进制字符串
    return b2a_hex(cipher_text)

# 解密后，去掉补足的空格用strip() 去掉
def decrypt(text, key, iv):
    mode = AES.MODE_CBC
    cryptos = AES.new(key.encode('utf-8'), mode, iv.encode('utf-8'))
    plain_text = cryptos.decrypt(a2b_hex(text))
    return bytes.decode(plain_text).rstrip('\\0')

if __name__ == '__main__':
    res = str(uuid.uuid4())
	res = res.replace('-', '')
    key = res[:16]
    res = str(uuid.uuid4())
	res = res.replace('-', '')
    iv = res[:16]
    e = encrypt("hello world", key, iv)  # 加密
    d = decrypt(e, key, iv)  # 解密
    print("加密:", e)
    print("解密:", d)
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
*   44`,106378997:`源码：**[Gitee地址](https://gitee.com/jingluoonline/Django-Extended-App.git)**

**欢迎Star~**

##### 一、微信授权登录（OAuth2.0）

​ **OAuth**（开放授权）是一个开放标准，允许用户让第三方应用访问该用户在某一网站上存储的私密的资源（如照片，视频，联系人列表），而无需将用户名和密码提供给第三方应用。具体详情可以参考[阮一峰blog](http://www.ruanyifeng.com/blog/2019/04/oauth_design.html)

​ 参考文档：[微信公众平台开发者文档](https://developers.weixin.qq.com/doc/offiaccount/Getting_Started/Overview.html)

##### 二、申请公众号测试账号

[申请地址](https://mp.weixin.qq.com/debug/cgi-bin/sandbox?t=sandbox/login)

1.   **获取\`appID\`和\`appsecret\`**

2.   下拉，扫描**测试号二维码**，关注后右侧会出现用户列表

3.   记录出现的微信号，即为用户的\`openid\`

4.   自定义**消息模板接口**

5.   如果有自己的域名资源，可以去设置**域名配置**，去获取网页授权。**注意端口：443/80**

6.   网页服务—>网页账号—>[网页授权获取用户基本信息](https://developers.weixin.qq.com/doc/offiaccount/OA_Web_Apps/Wechat_webpage_authorization.html)—>修改

##### 三、流程

1.   进入页面
2.   生成二维码
3.   调用回调，获取扫码用户\`openid\`
4.   推送消息

##### 四、使用方式

1.   \`python manage.py makemigrations\`
2.   \`python manage.py migrate\`
3.   修改\`settings.py\`下\`app_id appsecret redirect_uri template_id\`
4.   \`python manage.py runserver 0.0.0.0:8001\`
5.   输入网址\`http://127.0.0.1:8001/index/\`

##### 五、功能实现

###### 1. 生成二维码

**目的：通过网页授权，获取code**

\`\`\`python
def bind_qcode(request):
    """
    生成二维码
    :param request: 
    :return: 
    """
    ret = {'code': 1000}
    user = str(models.UserInfo.objects.get(id=1).id)
    try:
        m=hashlib.md5()
        m.update(user.encode('utf-8'))
        access_url = "https://open.weixin.qq.com/connect/oauth2/authorize?appid={appid}&redirect_uri={redirect_uri}&response_type=code&scope=snsapi_userinfo&state={state}#wechat_redirect"
        access_url = access_url.format(
            # 商户的appid
            appid=settings.WECHAT_CONFIG["app_id"], # 'wx6edde7a6a97e4fcd',
            # 回调地址
            redirect_uri=settings.WECHAT_CONFIG["redirect_uri"],
            # 当前登录用户的唯一id
            state=m.hexdigest # 为当前用户生成MD5值
        )
        ret['data'] = access_url
    except Exception as e:
        ret['code'] = 1001
        ret['msg'] = '失败'
        ret['data'] = ''
    return JsonResponse(ret)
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

###### 2. 回调函数

**目的：获取扫码用户的唯一ID**

\`\`\`python
def callback(request):
    """
    用户在手机微信上扫码后，微信自动调用该方法。
    用于获取扫码用户的唯一ID，以后用于给他推送消息。
    """
    code = request.GET.get("code")
    # 用户md5值,用户唯一id
    state = request.GET.get("state")
    # 获取该用户openId(用户唯一，用于给用户发送消息)
    # request模块朝https://api.weixin.qq.com/sns/oauth2/access_token地址发get请求
    res = requests.get(
        url="https://api.weixin.qq.com/sns/oauth2/access_token",
        params={
            "appid": settings.WECHAT_CONFIG['app_id'],
            "secret": settings.WECHAT_CONFIG['appsecret'],
            "code": code,
            "grant_type": 'authorization_code',
        }
    ).json()
    # res.data   是json格式
    # res=json.loads(res.data)
    # res是一个字典
    # 获取的到openid表示用户授权成功
    openid = res.get("openid")
    if openid:
        models.UserInfo.objects.filter(uid=state).update(wx_id=openid)
        response = "<h1>授权成功 %s </h1>" % openid
    else:
        response = "<h1>用户扫码之后，手机上的提示</h1>"
    return HttpResponse(response)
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

###### 3. 发送信息

**目的：定向给用户发送信息**

\`\`\`python
def sendmsg(request):
    # 获取access_token，默认有效期2小时
    def get_access_token():
        result = requests.get(
            url="https://api.weixin.qq.com/cgi-bin/token",
            params={
                "grant_type": "client_credential",
                "appid": settings.WECHAT_CONFIG['app_id'],
                "secret": settings.WECHAT_CONFIG['appsecret'],
            }
        ).json()
        if result.get("access_token"):
            access_token = result.get('access_token')
        else:
            access_token = None
        return access_token
    access_token = get_access_token()
    openid = models.UserInfo.objects.get(id=1).wx_id

	# 发送模板消息
    def send_template_msg():
        res = requests.post(
            url="https://api.weixin.qq.com/cgi-bin/message/template/send",
            params={
                'access_token': access_token
            },
            json={
                "touser": openid,
                "template_id": settings.WECHAT_CONFIG['template_id'],
            }
        )
        result = res.json()
        return result
    ret = {'code': 1000}
    result = send_template_msg()
    if result.get('errcode') == 0:
        ret['msg'] = '发送成功'
        return JsonResponse(ret)
    return JsonResponse(ret)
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
*   39`,106515592:`**①ViewSet不经过Swagger传参给serializer**

**②ViewSet自定义filter用于筛选request中数据**

##### 1. filter.py

\`\`\`
class TeacherFilterBackend(BaseFilterBackend):
        def filter_queryset(self, request, queryset, view):
            if not request.user.is_authenticated:
                return queryset.none()
            school = request.user.school
            if school:
                queryset = queryset.filter(school=school)
                return queryset
            else:
                return queryset.none()
\`\`\`

##### 2. views.py

\`\`\`
class TeacherViewSet(ListAPIView, GenericViewSet):
        '''测试获取列表'''
        filter_backends = [TeacherFilterBackend]
        queryset = Teacher.objects.all()
        serializer_class = TeacherSerializer
        permission_classes = [DjangoModelPermissions]
    
        def get_serializer_context(self):
            return {'name': self.request.GET.get("name")}
\`\`\`

##### 3. serializer.py

\`\`\`
# 测试获取列表序列化
    class TeacherSerializer(serializers.ModelSerializer):
        status = serializers.SerializerMethodField()
    
        def get_status(self,obj):
            name = self.context['name']
            try:
                obj.students_set.get(name=name)
                return "1"
            except:
                return "0"
\`\`\``,106562013:`##### 一、 申请沙盒账号

1. 进入[沙盒环境](https://openhome.alipay.com/platform/appDaily.htm)
2. 配置[RSA2(SHA256)密钥](https://opendocs.alipay.com/open/291/105971#LDsXr)
   1. 生成后，需要把**应用公钥**复制进去，获取**支付宝公钥**
   2. 保存好**应用私钥**
   3. 主要好**支付宝公钥**和**应用私钥**格式，以下为举例

   **alipay_public_key.pem**

   \`\`\`pem
   -----BEGIN PUBLIC KEY-----
   MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAns4fKUa1T1dvJGJXPqESxsciOVdmC1MMvha3NIGrdYhWTXpS22klru9yPp2htIRE4TW5M2Hf/BZgsuVxj1xy/bdHGW1YyMAf0Xjcj4/UHomwC4yqrZrgAsJSrpP6RtSxPuYCfk0nNXhaJYznhm3HT7IYU7C3mdbOTdIQ/t8G4X2luQBHnZuY9kqaRf64TG+aH8121ZA5dsW+V77T3S9k0zfUFelVPHlvpsgCtPu0SGSjHSSpvLlKybZGWEnBviTa+jHtvkRYeztmjMapaYJY4F5INQaww4DzefVSkneHTYpb6KCZVNUChAmmpeUQKuObWPxGcPznF2zGwNwHptRTDwIDAQAB
   -----END PUBLIC KEY-----
   \`\`\`

   **app_private_key.pem**

   \`\`\`pem
   -----BEGIN RSA PRIVATE KEY-----
   MIIEpQIBAAKCAQEA6E+jr5AEmz5VHNpp4xkHhIOhA59bs5rc6glBTL34Uqj+rWxDL6EVle//LpKvuN3yU79avEBFYwSBP+BioWlq+vY1tDediGdRa060x4N3d/9/GvF8RNpZKZI+cwY9umRlm4NJbv+KZ4kHRRAbxOmL4xALvMQhgCmQwUgySL47oLXRuispzzGwqx5Eo77ei364/PxuQLwoIXxo4oWO0andXhSRNQCGTtwSPsfmdEsA11Xoa5y4uvshlIXpn9lE0BryXw9j6+k5hnPFoiXKmQJlIeYQEnYxSo2aycXJ7VyYSsGbdPFl4yNwigwIb0wnePw79Z4zV8/IQy3EylhF54ah7wIDAQABAoIBAQC1UtvvP1jpF0j1oWD+md2tR9RYcHzx/hEqNxkZ3jlBw5gtIpB6T5/6jP2/i0zO3aW0Smp2/y9pbu23PtudIxwWUDBwvuwduI7rU950z59jMTAzhoM5drgbY4OM4jUyFATe0iVyFtEfqOvcswsJskS2cSLILsn7L/ZFdqWQ87K051i+6ldp916m25+Xc+5TGKhfqFKmlgueRh4r4ZPn9v0pFCNTr2dH70LqZnrL9OMy3YLiw/K9U4vFh/P3HqNHPANvquh155/2zemGiGPZHJ5r1uaeXVxvIAEXpWL21BskpW546RObr0Do7Dmz3B0cZ6tDPsqn0mUn8kqWJSVr+htRAoGBAPoyfKqYwf2BjwBQjiqaZemFM7fbgHO1Kgf+2Bq2AbLfzM1SwUJpCA/Qlepe+rL1QvUJJJhCCrbXNS4tBgItww+cYC8z2+NdufXCtwlPOQ5D2EbiXPIUS8Jzea35lj10DoQppCkcMWp68fRAYdeyJ9Xz6iVs3SVTgELDvpk5Vl1nAoGBAO2y9Lb45+rIQkn60k6vBr8Z7zTOk5HFDK/xItt9f0r3vs6zGF6kAAFw9K/8ePNlcjHD+X46I9qKsLU1GwYwdlmzhhUhgith9sgEsoAUs05yh04eW4D1ucyRa09NpZ/7vua3xL6Y9XlPFHXnDNvFyOoiJJFyCBOF279o8mh8ubo5AoGABaKFdEIkfFUip1spGISJrwy08XscFX8LB0sSCuf2edTYg/dNKvW6nMCR38lr1AP6EhK2pEc4fo2yQOv6qqnlLsDS2b1NQn2l5ocQIEGMg2m7wTzv4vPaEPMQ1n48h/3JJejaLaLY6hECygF5MqZsh0ELEPS2tlR/GwHVlRXZgBkCgYEAziuGbp3+KnqAZMKVX4IYi/DmthrnjGwp0QGKhm6X1mKEsaxN2ujMyHM9CNgn4JWBMwEUihPLvWbGVqY1Rm0KektoZTOnQBG8h0jruoQ58jUMfwl9vKFmArWvKh3jJpyovF1w3RC2+f1JdepuEMHAvrPWnAEYWDamn6Nbfp2QSqECgYEA3Y8t+P1/zFUMZHr1FlHMXCk6UG96MUzE3KOFkFGqTfeFVXxwAVvHGhpJXGMO2um/oy+ASDVolxaHb5V6ptOn0CosXvgmipjM5n4pd2kKAhnWL0COx9ktcle4XsVvUgtxd8XbrFJuI+BpB9mKkmRlZCK5yr5y99npD2dJOig9Oh8=
   -----END RSA PRIVATE KEY-----
   \`\`\`
3. 在**沙盒环境**中配置**授权回调地址**
4. 下载**沙盒钱包**，账号和密码都可在**沙盒账号**找到

##### 二、 编写代码

**首先需要执行命令**：\`pip install python-alipay-sdk\`

1. 生成支付宝支付链接方法

   \`\`\`python
   import os
   import uuid
   from alipay import AliPay
   from django.http import JsonResponse
   from django.shortcuts import render
   from django.views.generic import View

   class OrderPayView(View):
       def post(self,request):
           #接收参数
           order_id = str(uuid.uuid1())
           merchant_private_key_path = open(os.path.join("D:/gitee/Alipy_WX/payments/keys/app_private_key.pem")).read()
           alipay_public_key_path = open(os.path.join("D:/gitee/Alipy_WX/payments/keys/alipay_public_key.pem")).read()
           #业务处理:使用Python sdk调用支付宝的支付接口
           alipay = AliPay(
               appid="2016102200736331",   #APPID
               app_notify_url=None,  # 默认回调url,可以传也可以不传
               app_private_key_string=merchant_private_key_path, #私钥的路径
               alipay_public_key_string=alipay_public_key_path,#支付宝公钥的路径
               sign_type="RSA2",  # RSA 或者 RSA2，签名的算法
               debug = True  # 默认False，沙箱环境改成True
           )
           #借助alipay对象，向支付宝发起支付请求
           total_pay = 5 #订单总金额
           order_string = alipay.api_alipay_trade_page_pay(
               out_trade_no=order_id,  #订单id
               total_amount=str(total_pay), #支付宝总金额
               subject="测试支付", #订单标题
               return_url="http://127.0.0.1:8000/success/",
               notify_url=None
           )
           #返回应答
           pay_url = "https://openapi.alipaydev.com/gateway.do?"+order_string
           return JsonResponse({"pay_url":pay_url})
   \`\`\`

   **注意事项**

   1. **问题**：私钥会出现不支持的情况，**解决方法**：使用open读取值再传送即可。
   2. **问题**：return_url方法为get请求回调时间，**回答**：当支付成功后，并且按照正常操作等待支付宝调用才会进行调用，即出现支付完成时不会快速点击**关闭**。
   3. **问题**：notify_url方法为post请求回调时间，**回答**：当支付成功后，会直接调用这个接口。

2. 回调函数方法（同步回调和异步回调）

   \`\`\`python
   # 处理支付宝回调
   class AlipayView(APIView):
       def get(self, request):
           """
           处理支付宝的return_url返回
           """
           processed_dict = {}
           # 1. 获取GET中参数
           for key, value in request.GET.items():
               processed_dict[key] = value
           # 2. 取出sign
           sign = processed_dict.pop("sign", None)
           merchant_private_key_path = open(os.path.join("D:/gitee/Alipy_WX/payments/keys/app_private_key.pem")).read()
           alipay_public_key_path = open(os.path.join("D:/gitee/Alipy_WX/payments/keys/alipay_public_key.pem")).read()
           # 3. 生成ALipay对象
           alipay = AliPay(
               appid="2016102200736331", #APPID
               app_notify_url=None, # 默认回调url,可以传也可以不传
               app_private_key_string=merchant_private_key_path, # 应用私钥
               alipay_public_key_string=alipay_public_key_path, # 支付宝公钥
               sign_type="RSA2",  # RSA 或者 RSA2，签名的算法
               debug = True  # 默认False，沙箱环境改成True
           )
           verify_re = alipay.verify(processed_dict, sign)
           if verify_re is True:
               order_sn = processed_dict.get('out_trade_no', None) # 商户订单号
               trade_no = processed_dict.get('trade_no', None) # 支付宝交易号
               return render(request,'pay_success.html')
           else:
               return render(request,'demo.html')

       def post(self, request):
           """
           处理支付宝的notify_url
           """
           processed_dict = {}
           for key, value in request.POST.items():
               processed_dict[key] = value
           sign = processed_dict.pop("sign", None)
           merchant_private_key_path = open(os.path.join("D:/gitee/Alipy_WX/payments/keys/app_private_key.pem")).read()
           alipay_public_key_path = open(os.path.join("D:/gitee/Alipy_WX/payments/keys/alipay_public_key.pem")).read()
           alipay = AliPay(
               appid="2016102200736331",   #APPID
               app_notify_url=None, # 默认回调url,可以传也可以不传
               app_private_key_string=merchant_private_key_path, # 私钥的路径
               alipay_public_key_string=alipay_public_key_path, #支付宝公钥的路径
               sign_type="RSA2",  # RSA 或者 RSA2，签名的算法
               debug = True  # 默认False，沙箱环境改成True
           )
           verify_re = alipay.verify(processed_dict, sign)
           if verify_re is True:
               order_sn = processed_dict.get('out_trade_no', None) # 商户订单号
               trade_no = processed_dict.get('trade_no', None) # 支付宝交易号
               trade_status = processed_dict.get('trade_status', None) # 交易状态
               # 将success返回给支付宝，支付宝就不会一直不停的继续发消息了。
               return Response("success")
   \`\`\`

3. 查询支付状态

   \`\`\`python
   # 查询支付状态
   class CheckPayView(View):
       def post(self,request):
           merchant_private_key_path = open(os.path.join("D:/gitee/Alipy_WX/payments/keys/app_private_key.pem")).read()
           alipay_public_key_path = open(os.path.join("D:/gitee/Alipy_WX/payments/keys/alipay_public_key.pem")).read()
           alipay = AliPay(
               appid="2016102200736331", # APPID
               app_notify_url=None, # 默认回调url,可以传也可以不传
               app_private_key_string=merchant_private_key_path, # 私钥的路径
               alipay_public_key_string=alipay_public_key_path, #支付宝公钥的路径
               sign_type="RSA2",  # RSA 或者 RSA2，签名的算法
               debug = True  # 默认False，沙箱环境改成True
           )
           order_id = str(uuid.uuid1()) # 前端传入，目前是随机生成
           while True:
               response = alipay.api_alipay_trade_query(out_trade_no=order_id)
               code = response.get("code")
               if code == "10000" and response.get("trade_status") == "TRADE_SUCCESS":
                   trade_no = response.get("trade_no")
                   return JsonResponse({"status":"ok","message":"支付成功"})
               elif code == "40004" or (response.get("trade_status") == "WAIT_BUYER_PAY"):
                   import time
                   time.sleep(5)
                   continue
               else:
                   return JsonResponse({"status":"error","message":"支付失败"})
   \`\`\`

##### 三、 声明

**本博客仅供参考，如商用出现不可控问题，概不负责**

源码： [Django-Extended-App](https://gitee.com/jingluoonline/Django-Extended-App)，该仓库里**Alipy_WX**文件夹`,106702046:`##### 一、前言

​ 在现阶段，不会点编程（programming），就会感觉和这个世界有代沟。那么，什么是编程呢？大家都知道，计算机只是一个没有任何意识的机器，我们常常把它当做我们生活工作的工作，有点像“工具人”。那么，我们如何让他顺理成章地成为“工具人”呢，那么就是需要程序员来对它“下达”一些指令，而且，还需要一步步告诉它应该怎么做，我们预期的效果是什么，它才能成为更好的“工具人”。而\`python\`就是一个很好的和计算机沟通的语言。

​ 其实对于绝大多数学习计算机的人来讲，都是希望能够从中获取成就感。看到别人玩着自己做的游戏，看着自己做的网站被人称赞，看到自己做的工具很受欢迎，等等。愿每个在前往计算机至高殿堂的逐梦者，都能搭建好自己的世界。

##### 二、Python简介和特点

###### 1. 简介

​ Python是一种面向对象，解释型的计算机程序设计语言，相比较其他语言来讲，开发效率高，代码更加优雅。但是因为是**动态语言**，因此，运行效率较低。

###### 2. 特点

1.   易于学习：结构简单，较为容易入门。
2.   广泛的标准库：丰富的库，几乎能实现所需的所有业务功能。
3.   可移植与可扩展：已经被移植到其他许多平台，可嵌入到其他语言中，当做一个脚本来进行执行。同时也可以扩展其他语言。
4.   功能强大：可实现游戏开发、Web应用、脚本开发、科学应用等方面。

##### 三、安装与配置

**开始学习一门语言时，首先要搭建好环境，之后要选择一个合适的编译器。**

推荐：

*   **版本：python3**
*   **文本编辑器：Sublime Text**

现如今的学习和开发Python，一般都是选择使用集成开发环境的编译器，如\`PyCharm\`。这些软件的确能提高开发效率，但是相应的，软件启动速度真的有时候难以忍受，所以，我在这里选择\`Sublime Text\`。

###### 1. Windows安装Python

​ a. 首先，根据你的Windows版本（64位还是32位）从Python的官方网站下载Python 3.8对应的[64位安装程序](https://www.python.org/ftp/python/3.8.0/python-3.8.0-amd64.exe)或[32位安装程序](https://www.python.org/ftp/python/3.8.0/python-3.8.0.exe)，然后，运行下载的exe安装包。

![Image 1: 图一](csdn-img/fb0530f66c.png)

​ **当安装时，注意点一下所指位置，可以将python自动添加到PATH里面，省去后面配置路径的麻烦。**

​ b. 安装完成后，使用\`WIN+R\`输入\`cmd\`后进入\`DOS\`命令行后，输入\`python --version\`，当出现以下信息后，表示安装成功。（PS. 因为我之前已经安装3.6.6，所以显示的是3.6版本）

![Image 2: tqLDkq.png](csdn-img/81c4635892.png)

###### 2. 安装文本编辑器

根据你的Windows版本，来进行选择合适的版本（[64位](https://download.sublimetext.com/Sublime%20Text%20Build%203211%20x64%20Setup.exe)或[32位](https://download.sublimetext.com/Sublime%20Text%20Build%203211%20Setup.exe)），接下来直接傻瓜式安装即可。`,117805238:`### 一、前言

最近产品需要上架多语言，相比手动一个个去翻译，我想试试看看可不可以用python去实现多语言快速翻译，看过百度翻译官方文档，虽然很友好的提供了接口，同时也有免费额度，但是有些语言并不支持，所以，还是准备找找Google翻译，毕竟是服务于全球的翻译。

### 二、轮子

出于能不自己写就不自己写的心态，打开了GitHub。最终找到了[google_trans_new](https://github.com/ssut/py-googletrans)，废话不多说，直接上代码

\`\`\`python
import xlrd
from xlutils import copy
from google_trans_new import google_translator

def translate_base(text, lang_tgt):
	t = google_translator(timeout=20)
	translate_text = t.translate(text, lang_tgt)
	print(translate_text)
	return translate_text

excel_file = "本地化语言.xls" # 设置excel文件名
file = xlrd.open_workbook(excel_file) # 读取excel文件
write_file = copy.copy(file)
write_sheet = write_file.get_sheet(0)
sheet = file.sheet_by_index(0) #获取所有的sheet页
sheet_rows = sheet.nrows # 获取当前sheet行数
sheet_cols = sheet.ncols # 获取当前sheet列数
for sheet_row in range(1, sheet_rows):
	sheet_value = str(sheet.cell(sheet_row,0).value)
	write_sheet.write(sheet_row, 1, translate_base(sheet_value, 'en'))
	write_sheet.write(sheet_row, 2, translate_base(sheet_value, 'pl'))
	write_sheet.write(sheet_row, 3, translate_base(sheet_value, 'de'))
	write_sheet.write(sheet_row, 4, translate_base(sheet_value, 'ru'))
	write_sheet.write(sheet_row, 5, translate_base(sheet_value, 'fr'))
	write_sheet.write(sheet_row, 6, translate_base(sheet_value, 'ko'))
	write_sheet.write(sheet_row, 7, translate_base(sheet_value, 'nl'))
	write_sheet.write(sheet_row, 8, translate_base(sheet_value, 'ms'))
	write_sheet.write(sheet_row, 9, translate_base(sheet_value, 'no'))
	write_sheet.write(sheet_row, 10, translate_base(sheet_value, 'pt'))
	write_sheet.write(sheet_row, 11, translate_base(sheet_value, 'ja'))
	write_sheet.write(sheet_row, 12, translate_base(sheet_value, 'sv'))
	write_sheet.write(sheet_row, 13, translate_base(sheet_value, 'th'))
	write_sheet.write(sheet_row, 14, translate_base(sheet_value, 'tr'))
	write_sheet.write(sheet_row, 15, translate_base(sheet_value, 'es'))
	write_sheet.write(sheet_row, 16, translate_base(sheet_value, 'el'))
	write_sheet.write(sheet_row, 17, translate_base(sheet_value, 'it'))
	write_sheet.write(sheet_row, 18, translate_base(sheet_value, 'id'))
	write_sheet.write(sheet_row, 19, translate_base(sheet_value, 'vi'))
	write_sheet.write(sheet_row, 20, translate_base(sheet_value, 'zh-hk'))
write_file.save(excel_file)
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

#### 开发思想

首先读取xls格式文件，将需要翻译单元格提出来后，翻译完成后写入相应位置。  
 有关语言格式 [任意门](http://www.lingoes.cn/zh/translator/langcode.htm)  
 有关测试文档及代码 [任意门](https://gitee.com/jingluoonline/Django-Extended-App)`,119324414:`> 平时在开发的时候，可能会遇到根据输入的银行卡号获取开户行、类别和logo，那么这篇文章将会帮助到你。

* * *

### 一、 根据银行卡获取发卡行

\`\`\`json
https://ccdcapi.alipay.com/validateAndCacheCardInfo.json?_input_charset=utf-8&cardNo=输入待校验的银行卡号&cardBinCheck=true
\`\`\`

*   1

#### 1. request

*   cardNo：银行卡号
*   cardBinCheck：是否校验支付宝已绑此卡
*   _input_charset：编码格式

#### 2. response

*   bank：所属行简写
*   validated：有效性
*   cardType：卡类型

> 备注

> 卡类型JSON文件

\`\`\`json
{
        "DC": "储蓄卡",
        "CC": "信用卡",
        "SCC": "准贷记卡",
        "PC": "预付费卡"
}
\`\`\`

*   1
*   2
*   3
*   4
*   5
*   6

> 银行简称JSON文件

\`\`\`json
{
    "SRCB":"深圳农村商业银行",
    "BGB":"广西北部湾银行",
    "SHRCB":"上海农村商业银行",
    "BJBANK":"北京银行",
    "WHCCB":"威海市商业银行",
    "BOZK":"周口银行",
    "KORLABANK":"库尔勒市商业银行",
    "SPABANK":"平安银行",
    "SDEB":"顺德农商银行",
    "HURCB":"湖北省农村信用社",
    "WRCB":"无锡农村商业银行",
    "BOCY":"朝阳银行",
    "CZBANK":"浙商银行",
    "HDBANK":"邯郸银行",
    "BOC":"中国银行",
    "BOD":"东莞银行",
    "CCB":"中国建设银行",
    "ZYCBANK":"遵义市商业银行",
    "SXCB":"绍兴银行",
    "GZRCU":"贵州省农村信用社",
    "ZJKCCB":"张家口市商业银行",
    "BOJZ":"锦州银行",
    "BOP":"平顶山银行",
    "HKB":"汉口银行",
    "SPDB":"上海浦东发展银行",
    "NXRCU":"宁夏黄河农村商业银行",
    "NYNB":"广东南粤银行",
    "GRCB":"广州农商银行",
    "BOSZ":"苏州银行",
    "HZCB":"杭州银行",
    "HSBK":"衡水银行",
    "HBC":"湖北银行",
    "JXBANK":"嘉兴银行",
    "HRXJB":"华融湘江银行",
    "BODD":"丹东银行",
    "AYCB":"安阳银行",
    "EGBANK":"恒丰银行",
    "CDB":"国家开发银行",
    "TCRCB":"江苏太仓农村商业银行",
    "NJCB":"南京银行",
    "ZZBANK":"郑州银行",
    "DYCB":"德阳商业银行",
    "YBCCB":"宜宾市商业银行",
    "SCRCU":"四川省农村信用",
    "KLB":"昆仑银行",
    "LSBANK":"莱商银行",
    "YDRCB":"尧都农商行",
    "CCQTGB":"重庆三峡银行",
    "FDB":"富滇银行",
    "JSRCU":"江苏省农村信用联合社",
    "JNBANK":"济宁银行",
    "CMB":"招商银行",
    "JINCHB":"晋城银行JCBANK",
    "FXCB":"阜新银行",
    "WHRCB":"武汉农村商业银行",
    "HBYCBANK":"湖北银行宜昌分行",
    "TZCB":"台州银行",
    "TACCB":"泰安市商业银行",
    "XCYH":"许昌银行",
    "CEB":"中国光大银行",
    "NXBANK":"宁夏银行",
    "HSBANK":"徽商银行",
    "JJBANK":"九江银行",
    "NHQS":"农信银清算中心",
    "MTBANK":"浙江民泰商业银行",
    "LANGFB":"廊坊银行",
    "ASCB":"鞍山银行",
    "KSRB":"昆山农村商业银行",
    "YXCCB":"玉溪市商业银行",
    "DLB":"大连银行",
    "DRCBCL":"东莞农村商业银行",
    "GCB":"广州银行",
    "NBBANK":"宁波银行",
    "BOYK":"营口银行",
    "SXRCCU":"陕西信合",
    "GLBANK":"桂林银行",
    "BOQH":"青海银行",
    "CDRCB":"成都农商银行",
    "QDCCB":"青岛银行",
    "HKBEA":"东亚银行",
    "HBHSBANK":"湖北银行黄石分行",
    "WZCB":"温州银行",
    "TRCB":"天津农商银行",
    "QLBANK":"齐鲁银行",
    "GDRCC":"广东省农村信用社联合社",
    "ZJTLCB":"浙江泰隆商业银行",
    "GZB":"赣州银行",
    "GYCB":"贵阳市商业银行",
    "CQBANK":"重庆银行",
    "DAQINGB":"龙江银行",
    "CGNB":"南充市商业银行",
    "SCCB":"三门峡银行",
    "CSRCB":"常熟农村商业银行",
    "SHBANK":"上海银行",
    "JLBANK":"吉林银行",
    "CZRCB":"常州农村信用联社",
    "BANKWF":"潍坊银行",
    "ZRCBANK":"张家港农村商业银行",
    "FJHXBC":"福建海峡银行",
    "ZJNX":"浙江省农村信用社联合社",
    "LZYH":"兰州银行",
    "JSB":"晋商银行",
    "BOHAIB":"渤海银行",
    "CZCB":"浙江稠州商业银行",
    "YQCCB":"阳泉银行",
    "SJBANK":"盛京银行",
    "XABANK":"西安银行",
    "BSB":"包商银行",
    "JSBANK":"江苏银行",
    "FSCB":"抚顺银行",
    "HNRCU":"河南省农村信用",
    "COMM":"交通银行",
    "XTB":"邢台银行",
    "CITIC":"中信银行",
    "HXBANK":"华夏银行",
    "HNRCC":"湖南省农村信用社",
    "DYCCB":"东营市商业银行",
    "ORBANK":"鄂尔多斯银行",
    "BJRCB":"北京农村商业银行",
    "XYBANK":"信阳银行",
    "ZGCCB":"自贡市商业银行",
    "CDCB":"成都银行",
    "HANABANK":"韩亚银行",
    "CMBC":"中国民生银行",
    "LYBANK":"洛阳银行",
    "GDB":"广东发展银行",
    "ZBCB":"齐商银行",
    "CBKF":"开封市商业银行",
    "H3CB":"内蒙古银行",
    "CIB":"兴业银行",
    "CRCBANK":"重庆农村商业银行",
    "SZSBK":"石嘴山银行",
    "DZBANK":"德州银行",
    "SRBANK":"上饶银行",
    "LSCCB":"乐山市商业银行",
    "JXRCU":"江西省农村信用",
    "ICBC":"中国工商银行",
    "JZBANK":"晋中市商业银行",
    "HZCCB":"湖州市商业银行",
    "NHB":"南海农村信用联社",
    "XXBANK":"新乡银行",
    "JRCB":"江苏江阴农村商业银行",
    "YNRCC":"云南省农村信用社",
    "ABC":"中国农业银行",
    "GXRCU":"广西省农村信用",
    "PSBC":"中国邮政储蓄银行",
    "BZMD":"驻马店银行",
    "ARCU":"安徽省农村信用社",
    "GSRCU":"甘肃省农村信用",
    "LYCB":"辽阳市商业银行",
    "JLRCU":"吉林农信",
    "URMQCCB":"乌鲁木齐市商业银行",
    "XLBANK":"中山小榄村镇银行",
    "CSCB":"长沙银行",
    "JHBANK":"金华银行",
    "BHB":"河北银行",
    "NBYZ":"鄞州银行",
    "LSBC":"临商银行",
    "BOCD":"承德银行",
    "SDRCU":"山东农信",
    "NCB":"南昌银行",
    "TCCB":"天津银行",
    "WJRCB":"吴江农商银行",
    "CBBQS":"城市商业银行资金清算中心",
    "HBRCU":"河北省农村信用社"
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

### 二、 根据银行卡获取发卡行图标

该API直接返回图标

\`\`\`json
https://apimg.alipay.com/combo.png?d=cashier&t=HBRCU
\`\`\`

*   1`,119327616:`> 本软件基于Flutter开发，运用GETX状态管理框架实现，支持多语言。

### 一、运行样例

### 二、功能

- 用户
  - 验证码登陆
  - 修改个人信息和头像
  - 预览更改信息
- 系统
  - 清理缓存
  - 退出登陆
- 计划
  - 创建计划
  - 删除计划
  - 预览计划
  - 修改计划

### 三、插件集合

- 状态管理框架：\`get: ^4.1.4\`
- 网络请求：\`dio: ^4.0.0\`、\`dio_cookie_manager: ^2.0.0\`、\`cookie_jar: ^3.0.1\`
- 下拉刷新：\`flutter_easyrefresh: ^2.2.1\`
- 动态获取权限：\`permission_handler: ^6.1.1\`
- 自定义弹窗：\`fluttertoast: ^8.0.6\`
- 支持空安全轮播图：\`flutter_swiper_null_safety: ^1.0.2\`
- 重力传感器：\`sensors_plus: ^1.0.2\`
- 列表左右滑动：\`flutter_slidable: ^0.6.0\`
- 图片选择器：\`image_picker: ^0.7.5+3\`
- 设备信息：\`device_info: ^2.0.2\`
- AES加密：\`encrypt: ^5.0.0\`
- 极光推送：\`jpush_flutter: 2.1.2\`
- 本地缓存：\`shared_preferences: ^2.0.5\`
- 获取应用信息：\`package_info: ^2.0.2\`
- 应用缓存操作：\`path_provider: ^2.0.2\`
- 加载网页：\`webview_flutter: ^2.0.8\`

### 四、通用代码

#### 1. 状态栏颜色

\`\`\`dart
Widget build(BuildContext context) {
  return AnnotatedRegion<SystemUiOverlayStyle>(
    value: SystemUiOverlayStyle.light,
    child: Scaffold()
  )
}
\`\`\`

- 支持白色和黑色

#### 2. 使用十六进制颜色

> colors_utils.dart

\`\`\`dart
import 'dart:ui' show Color;

class ColorsUtil {
  /// 十六进制颜色，
  /// hex, 十六进制值，例如：0xffffff,
  /// alpha, 透明度 [0.0,1.0]
  static Color hexToColor(String s) {
    // 如果传入的十六进制颜色值不符合要求，返回默认值
    if (s.length != 7 || int.tryParse(s.substring(1, 7), radix: 16) == null) {
      s = '#999999';
    }
    return new Color(int.parse(s.substring(1, 7), radix: 16) + 0xFF000000);
  }
}
\`\`\`

> color_extension.dart

\`\`\`dart
import 'dart:ui';

import 'colors_utils.dart';

extension ColorExtension on String {
  Color get c => ColorsUtil.hexToColor(this);
}
\`\`\`

> app_colors.dart

\`\`\`dart
import 'package:flutter/material.dart';
import 'color_extension.dart';

// ignore: non_constant_identifier_names
final Color c_EB4B8B = '#EB4B8B'.c;
\`\`\`

#### 3. 自适应高宽

> screen_util.dart

\`\`\`dart
import 'package:flutter/material.dart';
import 'dart:ui' as ui show window;

///默认设计稿尺寸（单位 dp or pt）
double _designW = 360.0;
double _designH = 640.0;
double _designD = 3.0;

/// 配置设计稿尺寸 屏幕 宽，高，密度。
void setDesignWHD(double? w, double? h, {double? density = 3.0}) {
  _designW = w ?? _designW;
  _designH = h ?? _designH;
  _designD = density ?? _designD;
}

/// Screen Util.
class ScreenUtil {
  double _screenWidth = 0.0;
  double _screenHeight = 0.0;
  double _screenDensity = 0.0;
  double _statusBarHeight = 0.0;
  double _bottomBarHeight = 0.0;
  double _appBarHeight = 0.0;
  MediaQueryData? _mediaQueryData;
  static final ScreenUtil _singleton = ScreenUtil();
  static ScreenUtil getInstance() {
    _singleton._init();
    return _singleton;
  }

  _init() {
    MediaQueryData mediaQuery = MediaQueryData.fromWindow(ui.window);
    if (_mediaQueryData != mediaQuery) {
      _screenWidth = mediaQuery.size.width;
      _screenHeight = mediaQuery.size.height;
      _screenDensity = mediaQuery.devicePixelRatio;
      _statusBarHeight = mediaQuery.padding.top;
      _bottomBarHeight = mediaQuery.padding.bottom;
      _appBarHeight = kToolbarHeight;
    }
  }

  double get screenWidth => _screenWidth;
  double get screenHeight => _screenHeight;
  double get appBarHeight => _appBarHeight;
  double get screenDensity => _screenDensity;
  double get statusBarHeight => _statusBarHeight;
  double get bottomBarHeight => _bottomBarHeight;
  MediaQueryData? get mediaQueryData => _mediaQueryData;

  static double getScreenW(BuildContext context) => MediaQueryData.of(context).size.width;
  static double getScreenH(BuildContext context) => MediaQueryData.of(context).size.height;

  /// 仅支持纵屏，返回根据屏幕宽适配后尺寸（单位 dp or pt）
  static double getScaleW(BuildContext context, double size) {
    if (getScreenW(context) == 0.0) return size;
    return size * getScreenW(context) / _designW;
  }

  static double getScaleH(BuildContext context, double size) {
    if (getScreenH(context) == 0.0) return size;
    return size * getScreenH(context) / _designH;
  }

  static double getScaleSp(BuildContext context, double fontSize) {
    if (getScreenW(context) == 0.0) return fontSize;
    return fontSize * getScreenW(context) / _designW;
  }

  double getWidth(double size) {
    return _screenWidth == 0.0 ? size : (size * _screenWidth / _designW);
  }

  double getHeight(double size) {
    return _screenHeight == 0.0 ? size : (size * _screenHeight / _designH);
  }

  double getSp(double fontSize) {
    if (_screenDensity == 0.0) return fontSize;
    return fontSize * _screenWidth / _designW;
  }

  /// 兼容横/纵屏，获取适配后的尺寸
  double getAdapterSize(double dp) {
    if (_screenWidth == 0 || _screenHeight == 0) return dp;
    return getRatio() * dp;
  }

  double getRatio() {
    return (_screenWidth > _screenHeight ? _screenHeight : _screenWidth) / _designW;
  }

  static double getAdapterSizeCtx(BuildContext context, double dp) {
    Size size = MediaQuery.of(context).size;
    if (size == Size.zero) return dp;
    return getRatioCtx(context) * dp;
  }

  static double getRatioCtx(BuildContext context) {
    Size size = MediaQuery.of(context).size;
    return (size.width > size.height ? size.height : size.width) / _designW;
  }

  SizedBox getHeightBox(double height) => SizedBox(height: height, width: 1);
  SizedBox getWidthBox(double width) => SizedBox(height: 1, width: width);
}
\`\`\`

> size_extension.dart

\`\`\`dart
import 'screen_util.dart';

extension SizeExtension on num {
  /// 适配宽高
  double get dp => ScreenUtil.getInstance().getAdapterSize(this.toDouble());

  /// 适配字体
  double get sp => ScreenUtil.getInstance().getAdapterSize(this.toDouble());

  /// 屏幕宽高的百分比
  double get wp => ScreenUtil.getInstance().screenWidth * this.toDouble();

  /// 屏幕宽高的百分比
  double get hp => ScreenUtil.getInstance().screenHeight * this.toDouble();
}
\`\`\`

> example.dart

\`\`\`dart
Text(
  "自适应字体宽高，字符串过长隐藏",
  style: TextStyle(
    color: Colors.white,
    fontSize: 16.dp
  ),
  overflow: TextOverflow.ellipsis,
)
\`\`\`

#### 4. Getx扩展方法

> get_extension.dart

\`\`\`dart
import 'package:flutter/material.dart';
import 'package:get/get_core/src/get_interface.dart';

extension GetExtension on GetInterface {
  SizedBox getHeightBox(double height) => SizedBox(height: height, width: 1);
  SizedBox getWidthBox(double width) => SizedBox(height: 1, width: width);
}
\`\`\`

> example.dart

\`\`\`dart
Get.getHeightBox(10.dp)
\`\`\`

### 五、第三方使用

#### 1. 极光推送(jpush_flutter)

\`\`\`dart
import 'package:jpush_flutter/jpush_flutter.dart';

Future<String> initJPush(uid) async{
  var registerId;
  JPush jpush = new JPush();
  jpush.addEventHandler(
    onReceiveNotification: (Map<String, dynamic> message) async {
      print("flutter 接受通知回调: $message");
    },
    onOpenNotification: (Map<String, dynamic> message) async {
      print("flutter 点击通知回调: $message");
    },
    onReceiveMessage: (Map<String, dynamic> message) async {
      print("flutter 接收自定义消息回调: $message");
    },
  );
  ///配置应用 Key
  jpush.setup(
    appKey: "jiguangAppKey",
    channel: "theChannel",
    production: false,
    debug: true,
  );
  if(GetPlatform.isIOS){
    jpush.applyPushAuthority(
        new NotificationSettingsIOS(
            sound: true,
            alert: true,
            badge: true
        )
    );
  }
  jpush.getRegistrationID().then((rid) {
    print("获取注册的id：$rid");
    registerId = rid;
  });
  jpush.setAlias("test_$uid").then((map) {
    print("别名设置成功");
  });
  return registerId ?? "1";
}
\`\`\`

- 注意⚠️
  - 当是IOS应用时，需要请求通知权限。
  - 通知方式有注册ID和别名两种方式，根据后台需要来设置。

#### 2. 缓存文件操作(path_provider)

> 获取缓存文件

\`\`\`dart
import 'dart:io';
import 'package:path_provider/path_provider.dart';

///加载缓存
Future<String> loadCache() async {
  Directory tempDir = await getTemporaryDirectory();
  double value = await _getTotalSizeOfFilesInDir(tempDir);
  return _renderSize(value);
}

/// 循环计算文件的大小（递归）
Future<double> _getTotalSizeOfFilesInDir(final FileSystemEntity file) async {
  if (file is File && await file.exists()) {
    int length = await file.length();
    return double.parse(length.toString());
  }
  if (file is Directory && await file.exists()) {
    final List<FileSystemEntity> children = file.listSync();
    double total = 0;
    for (final FileSystemEntity child in children)
      total += await _getTotalSizeOfFilesInDir(child);
    return total;
  }
  return 0;
}

/// 格式化缓存文件大小
_renderSize(double value) {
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
\`\`\``,119543907:`### 一、配置

#### 1. 导入第三方

\`\`\`
rongcloud_im_plugin: ^5.1.3
\`\`\`

#### 2. 初始化融云

> token为融云唯一识别标志，用shared_preferences存到本地

\`\`\`
initRongIM() async {
  RongIMClient.init(rongIMKey);
  SharedPreferences prefs = await SharedPreferences.getInstance();
  ///融云初登录-""传token
  RongIMClient.connect(prefs.getString("token")!, (int? code, String? userId) {
    if (code == 0) {
      print("融云登录ID" + userId!);
      // 连接成功后打开数据库
      // _initUserInfoCache();
    } else if(code == 31004) {
      toastShow("需要重新从 APP 服务获取新 token 并连接,请联系管理员");
    }
  });
}
\`\`\`

#### 3. 消息回调

> 这里使用eventBus（存放在全局变量中）进行广播，状态管理框架为GETx
> 
> 
> 根据当前是否是聊天页面来判断是否需要刷新聊天页面

\`\`\`
/// 初始化融云消息回调
initRongIMReceive() async {
  SharedPreferences prefs = await SharedPreferences.getInstance();
  if(prefs.getString("token") != null){
    initRongIM();
  }
  /// 融云接收到消息时操作
  RongIMClient.onMessageReceived = (Message? msg,int? left) {
    if(Get.currentRoute == "/() => BalloonChatPage"){ /// BalloonChatPage为聊天页面路由
      Get.find<GlobalConfigService>().eventBus.fire(UpdateNowChat(msg!.targetId!));
    } else {
      Get.find<GlobalConfigService>().eventBus.fire(UpdateChatList(1));
    }
  };
}

/// 融云接收消息通知后刷新聊天列表
class UpdateChatList{
  int status;
  UpdateChatList(this.status);
}

/// 融云接收消息通知后刷新聊天页面
class UpdateNowChat{
  String targetId;
  UpdateNowChat(this.targetId);
}
\`\`\`

> 有个坑：如果没有初始化融云就监听消息回调，会失败。我的处理方式是将消息回调写在main文件中，当程序运行时执行一次，当用户登录时，也执行一次。

### 二、使用

#### 1. 发送消息

> 支持文本消息+表情消息

\`\`\`
onRongSendMessage(content, memberId) async{
  RongIMClient.onConnectionStatusChange = (int? connectionStatus) {
    if(RCConnectionStatus.KickedByOtherClient == connectionStatus ||
        RCConnectionStatus.TokenIncorrect == connectionStatus ||
        RCConnectionStatus.UserBlocked == connectionStatus){
      print("失效了");
      initRongIM();
    }
  };
  TextMessage txtMessage = new TextMessage();
  txtMessage.content = content;
  await RongIMClient.sendMessage(RCConversationType.Private, memberId, txtMessage);
}
\`\`\`

*   RCConversationType.Private：单聊时固定
*   memberId：发送者ID
*   txtMessage：TextMessage格式文本

#### 2. 获取本地历史消息

> 暂时只处理TextMessage格式消息，有时候能正确解析，有时候不能正确解析，所以我处理的返回值，只返回我需要的参数

\`\`\`
Future<List<Map<dynamic, dynamic>>> onGetHistoryMessages(memberId, {count}) async {
  RongIMClient.onConnectionStatusChange = (int? connectionStatus) {
    if(RCConnectionStatus.KickedByOtherClient == connectionStatus ||
        RCConnectionStatus.TokenIncorrect == connectionStatus ||
        RCConnectionStatus.UserBlocked == connectionStatus){
      initRongIM();
    }
  };
  List msgs = (await RongIMClient.getHistoryMessage(RCConversationType.Private, memberId, -1, count ?? 10))!;
  List<Map<dynamic, dynamic>> messages = [];
  if(msgs.length > 0){
    msgs.asMap().forEach((index, m)
      {
        var content = (msgs[index].content != null && msgs[index].content is TextMessage) ? msgs[index].content.content : "❕此版本暂不支持该类型消息";
        if(msgs[index].originContentMap?['content'] != null){
          content = msgs[index].originContentMap?['content'];
        }
        messages.add({"messageDirection": (msgs[index] as Message).messageDirection,"sentTime": (msgs[index] as Message).sentTime, "content": content});
      }
    );
  }
  return messages;
}
\`\`\`

##### （1）Param

*   memberId：对方的ID
*   count：单次获取的数量

##### （2）Response

消息实体 Message 对象列表

*   int? conversationType; //会话类型 参见 RCConversationType

*   int? conversationType; //会话类型 参见 RCConversationType

*   String? targetId; //会话 id

*   int? messageId; //messageId ，本地数据库的自增 id

*   int? messageDirection; //消息方向 参见 RCMessageDirection

*   String? senderUserId; //发送者 id

*   int? receivedStatus; //消息接收状态 参见 RCReceivedStatus

*   int? sentStatus; //消息发送状态 参见 RCSentStatus

*   int? sentTime; //发送时间，unix 时间戳，单位毫秒

*   String? objectName; //消息 objName

*   MessageContent? content; //消息内容

*   String? messageUId; //消息 UID，全网唯一 Id

*   String? extra; // 扩展信息

*   bool? canIncludeExpansion; // 消息是否可以包含扩展信息

*   Map? expansionDic; // 消息扩展信息列表

*   ReadReceiptInfo? readReceiptInfo; //阅读回执状态

*   MessageConfig? messageConfig; // 消息配置

*   MessagePushConfig? messagePushConfig; // 推送配置

*   Map? originContentMap;//如果 content 为 null ，说明消息内容本身未被 flutter 层正确解析，则消息内容会保存到该 map 中

#### 3. 获取单个聊天未读数量

> 这里有个巨坑，融云方获取未读数量有个延迟，所以有时候获取的值为0，所以修改源码即可，不过有个问题就是每次换电脑拉取都要修改

\`\`\`
Future<int> onGetUnSeeMessages(memberId) async {
  RongIMClient.onConnectionStatusChange = (int? connectionStatus) {
    if(RCConnectionStatus.KickedByOtherClient == connectionStatus ||
        RCConnectionStatus.TokenIncorrect == connectionStatus ||
        RCConnectionStatus.UserBlocked == connectionStatus){
      initRongIM();
    }
  };
  var countNow = 0;
  await RongIMClient.getUnreadCount(RCConversationType.Private, memberId, (int? count,int? code) {
    if(0 == code) {
      countNow = count!;
      return count;
    }
  });
  return countNow;
}
\`\`\`

##### （1）Param

*   memberId：对方ID

##### （2）Response

*   count：总数

**解决未读消息获取延迟BUG**

\`\`\`
/// 原来代码
static void getUnreadCount(int conversationType, String targetId,
                           Function(int? count, int? code)? finished) async {
  Map map = {"conversationType": conversationType, "targetId": targetId};
  Map? unreadMap =
    await _channel.invokeMethod(RCMethodKey.GetUnreadCountTargetId, map);
  if (finished != null) {
    finished(unreadMap!["count"], unreadMap["code"]);
  }
}

/// 修改后
static Future<int> getUnreadCount(int conversationType, String targetId,
                                  Function(int? count, int? code)? finished) async {
  Map map = {"conversationType": conversationType, "targetId": targetId};
  Map? unreadMap =
    await _channel.invokeMethod(RCMethodKey.GetUnreadCountTargetId, map);
  if (finished != null) {
    finished(unreadMap!["count"], unreadMap["code"]);
  }
  return 1;
}
\`\`\``,119544458:`一、效果图 
 
二、源码 
1. 依赖文件 
（1）lushu.js(飞机路线轨迹) var BMapGLLib = window.BMapGLLib = BMapGLLib || {}; (function() { var e; var b = e = b || { version: "gl 1.0" }; b.guid = "$BAIDU$"; (function() { window[b.guid] = window[b.guid] || {}; b.dom = b.dom || {}; b.dom.g = function(k) { if ("string" == typeof k || k instanceof String) { return document.getElementById(k) } else { if (k && k.nodeName && (k.nodeType == 1 || k.nodeType == 9)) { return k } } return null }; b.g = b.G = b.dom.g; b.lang = b.lang || {}; b.lang.isString = function(k) { return "[object String]" == Object.prototype.toString.call(k) }; b.isString = b.lang.isString; b.dom._g = function(k) { if (b.lang.isString(k)) { return document.getElementById(k) } return k }; b._g = b.dom._g; b.dom.getDocument = function(k) { k = b.dom.g(k); return k.nodeType == 9 ? k : k.ownerDocument || k.document }; b.browser = b.browser || {}; b.browser.ie = b.ie = /msie (\\d+\\.\\d+)/i.test(navigator.userAgent) ? (document.documentMode || +RegExp[ "\\x241"]) : undefined; b.dom.getComputedStyle = function(l, k) { l = b.dom._g(l); var n = b.dom.getDocument(l), m; if (n.defaultView && n.defaultView.getComputedStyle) { m = n.defaultView.getComputedStyle(l, null); if (m) { return m[k] || m.getPropertyValue(k) } } return "" }; b.dom._styleFixer = b.dom._styleFixer || {}; b.dom._styleFilter = b.dom._styleFilter || []; b.dom._styleFilter.filter = function(l, o, p) { var n = b.dom._styleFilter; var m; for (var k = 0; m = n[k]; k++) { if (m = m[p]) { o = m(l, o) } } return o }; b.string = b.string || {}; b.string.toCamelCase = function(k) { if (k.indexOf("-") < 0 && k.indexOf("_") < 0) { return k } return k.replace(/[-_][^-_]/g, function(l) { return l.charAt(1).toUpperCase() }) }; b.dom.getStyle = function(m, l) { var o = b.dom; m = o.g(m); l = b.string.toCamelCase(l); var n = m.style[l] || (m.currentStyle ? m.currentStyle[l] : "") || o.getComputedStyle(m, l); if (!n) { var k = o._styleFixer[l]; if (k) { n = k.get ? k.get(m) : b.dom.getStyle(m, k) } } if (k = o._styleFilter) { n = k.filter(l, n, "get") } return n }; b.getStyle = b.dom.getStyle; b.dom._NAME_ATTRS = (function() { var k = { "cellpadding": "cellPadding", "cellspacing": "cellSpacing", "colspan": "colSpan", "rowspan": "rowSpan", "valign": "vAlign", "usemap": "useMap", "frameborder": "frameBorder" }; if (b.browser.ie < 8) { k["for"] = "htmlFor"; k["class"] = "className" } else { k["htmlFor"] = "for"; k["className"] = "class" } return k })(); b.dom.setAttr = function(l, k, m) { l = b.dom.g(l); if ("style" == k) { l.style.cssText = m } else { k = b.dom._NAME_ATTRS[k] || k; l.setAttribute(k, m) } return l }; b.setAttr = b.dom.setAttr; b.dom.setAttrs = function(m, k) { m = b.dom.g(m); for (var l in k) { b.dom.setAttr(m, l, k[l]) } return m }; b.setAttrs = b.dom.setAttrs; b.dom.create = function(m, k) { var n = document.createElement(m), l = k || {}; return b.dom.setAttrs(n, l) }; b.object = b.object || {}; b.extend = b.object.extend = function(m, k) { for (var l in k) { if (k.hasOwnProperty(l)) { m[l] = k[l] } } return m } })(); WORLD_SIZE_MC_HALF = 20037726.372307256; WORLD_SIZE_MC = WORLD_SIZE_MC_HALF * 2; var h = BMapGLLib.LuShu = function(m, l, k) { if (!l || l.length < 1) { return } this._map = m; if (k["geodesic"]) { this.path = g(l) } else { this.path = l } this.i = 0; this._setTimeoutQuene = []; this._opts = { icon: null, speed: 400, defaultContent: "" }; if (!k["landmarkPois"]) { k["landmarkPois"] = [] } this._setOptions(k); this._rotation = 0; if (!(this._opts.icon instanceof BMapGL.Icon)) { this._opts.icon = defaultIcon } }; h.prototype._setOptions = function(k) { if (!k) { return } for (var l in k) { if (k.hasOwnProperty(l)) { this._opts[l] = k[l] } } }; h.prototype.start = function(_end_callback) { var l = this, k = l.path.length; //########################### 代码不能标红,此标记显示下方是自己添加的################################ //自定义添加 当结束的时候判断回调函数 if(l.end_callback) { //当前路书未结束,新的直接返回 console.log("当前路书没有跑完,等跑完后在start"); return ; } if(_end_callback) { //路书跑完结束回调 l.end_callback = _end_callback ; } //########################### 代码不能标红,此标记显示上方是自己添加的################################ if (l.i && l.i < k - 1) { if (!l._fromPause) { return } else { if (!l._fromStop) { l._moveNext(++l.i) } } } else { l._addMarker(); l._timeoutFlag = setTimeout(function() { l._addInfoWin(); if (l._opts.defaultContent == "") { l.hideInfoWindow() } l._moveNext(l.i) }, 400) } this._fromPause = false; this._fromStop = false }; h.prototype.stop = function() { this.i = 0; this._fromStop = true; clearInterval(this._intervalFlag); this._clearTimeout(); for (var m = 0, l = this._opts.landmarkPois, k = l.length; m < k; m++) { l[m].bShow = false } }; h.prototype.pause = function() { clearInterval(this._intervalFlag); this._fromPause = true; this._clearTimeout() }; h.prototype.hideInfoWindow = function() { this._overlay._div.style.visibility = "hidden" }; h.prototype.showInfoWindow = function() { this._overlay._div.style.visibility = "visible" }; b.object.extend(h.prototype, { _addMarker: function(n) { if (this._marker) { this.stop(); this._map.removeOverlay(this._marker); this._map.removeOverlay(this._markerL); this._map.removeOverlay(this._markerR); clearTimeout(this._timeoutFlag) } this._overlay && this._map.removeOverlay(this._overlay); var k = new BMapGL.Marker(this.path[0]); this._opts.icon && k.setIcon(this._opts.icon); this._map.addOverlay(k); k.setAnimation(BMAP_ANIMATION_DROP); this._marker = k; var l = new BMapGL.Marker(this.path[0], { left: true }); this._opts.icon && l.setIcon(this._opts.icon); this._map.addOverlay(l); l.setAnimation(BMAP_ANIMATION_DROP); this._markerL = l; var m = new BMapGL.Marker(this.path[0], { right: true }); this._opts.icon && m.setIcon(this._opts.icon); this._map.addOverlay(m); m.setAnimation(BMAP_ANIMATION_DROP); this._markerR = m }, _addInfoWin: function() { var l = this; var k = new d(l._marker.getPosition(), l._opts.defaultContent); k.setRelatedClass(this); this._overlay = k; this._map.addOverlay(k) }, _getMercator: function(k) { return this._map.getMapType().getProjection().lngLatToPoint(k) }, _getDistance: function(l, k) { return Math.sqrt(Math.pow(l.x - k.x, 2) + Math.pow(l.y - k.y, 2)) }, _move: function(v, q, u) { var o = this, n = 0, k = 10, l = this._opts.speed / (1000 / k), t = BMapGL.Projection.convertLL2MC(v), s = BMapGL.Projection.convertLL2MC(q); t = new BMapGL.Pixel(t.lng, t.lat); s = new BMapGL.Pixel(s.lng, s.lat); var r = o._getDistance(t, s); var p = null; if (r > 30037726) { if (s.x < t.x) { s.x += WORLD_SIZE_MC; p = "right" } else { s.x -= WORLD_SIZE_MC; p = "left" } } var m = Math.round(o._getDistance(t, s) / l); if (m < 1) { o._moveNext(++o.i); return } o._intervalFlag = setInterval(function() { if (n >= m) { clearInterval(o._intervalFlag); if (o.i > o.path.length) { return } o._moveNext(++o.i) } else { n++; var w = u(t.x, s.x, n, m), B = u(t.y, s.y, n, m), A = BMapGL.Projection.convertMC2LL(new BMapGL.Point(w, B)); if (A.lng > 180) { A.lng = A.lng - 360 } if (A.lng < -180) { A.lng = A.lng + 360 } if (n == 1) { var z = null; if (o.i - 1 >= 0) { z = o.path[o.i - 1] } if (o._opts.enableRotation == true) { o.setRotation(z, v, q, p) } if (o._opts.autoView) { if (!o._map.getBounds().containsPoint(A)) { o._map.setCenter(A) } } } o._marker.setPosition(A); o._markerL.setPosition(A); o._markerR.setPosition(A); o._setInfoWin(A) } }, k) }, setRotation: function(s, l, t, r) { var p = this; var k = 0; l = p._map.pointToPixel(l); t = p._map.pointToPixel(t); if (t.x != l.x) { var q = (t.y - l.y) / (t.x - l.x), m = Math.atan(q); k = m * 360 / (2 * Math.PI); if ((!r && t.x < l.x) || (r === "left")) { k = -k + 90 + 90 } else { k = -k } p._marker.setRotation(-k); p._markerL.setRotation(-k); p._markerR.setRotation(-k) } else { var n = t.y - l.y; var o = 0; if (n > 0) { o = -1 } else { o = 1 } p._marker.setRotation(-o * 90); p._markerL.setRotation(-o * 90); p._markerR.setRotation(-o * 90) } return }, linePixellength: function(l, k) { return Math.sqrt(Math.abs(l.x - k.x) * Math.abs(l.x - k.x) + Math.abs(l.y - k.y) * Math.abs( l.y - k.y)) }, pointToPoint: function(l, k) { return Math.abs(l.x - k.x) * Math.abs(l.x - k.x) + Math.abs(l.y - k.y) * Math.abs(l.y - k.y) }, _moveNext: function(k) { var l = this; if (k < this.path.length - 1) { l._move(l.path[k], l.path[k + 1], l._tween.linear) // 自动转向 this._map.panTo(new BMapGL.Point(l.path[k+1]['lng'], l.path[k+1]['lat']),{ noAnimation: false }) } else { //########################### 代码不能标红,此标记显示下方是自己添加的################################ if(this.end_callback){ this.end_callback(); this.end_callback = null; if(this._marker) this._map.removeOverlay(this._marker); } //########################### 代码不能标红,此标记显示上方是自己添加的################################ } }, _setInfoWin: function(m) { var l = this; if (!l._overlay) { return } l._overlay.setPosition(m, l._marker.getIcon().size); var k = l._troughPointIndex(m); if (k != -1) { clearInterval(l._intervalFlag); l._overlay.setHtml(l._opts.landmarkPois[k].html); l._overlay.setPosition(m, l._marker.getIcon().size); l._pauseForView(k) } else { l._overlay.setHtml(l._opts.defaultContent) } }, _pauseForView: function(k) { var m = this; var l = setTimeout(function() { m._moveNext(++m.i) }, m._opts.landmarkPois[k].pauseTime * 1000); m._setTimeoutQuene.push(l) }, _clearTimeout: function() { for (var k in this._setTimeoutQuene) { clearTimeout(this._setTimeoutQuene[k]) } this._setTimeoutQuene.length = 0 }, _tween: { linear: function(l, p, n, o) { var k = l; var r = p - l; var m = n; var q = o; return r * m / q + k } }, _troughPointIndex: function(l) { var n = this._opts.landmarkPois; var o; for (var m = 0, k = n.length; m < k; m++) { if (!n[m].bShow) { o = this._map.getDistance(new BMapGL.Point(n[m].lng, n[m].lat), l); if (o < 10) { n[m].bShow = true; return m } } } return -1 } }); function g(m) { var n = []; for (var l = 0; l < m.length - 1; l++) { var k = j(m[l], m[l + 1]); n = n.concat(k) } n = n.concat(m[m.length - 1]); return n } function j(q, p) { if (q.equals(p)) { return [q] } var r = BMapGL.Projection.getDistance(f(q.lng), f(q.lat), f(p.lng), f(p.lat)); var r = BMapGL.Projection.getDistanceByLL(q, p); if (r < 250000) { return [q] } var k = []; var o = Math.round(r / 150000); var m = i(q, p); k.push(q); for (var n = 0; n < o; n++) { var l = c(q, p, n / o, m); k.push(l) } k.push(p); return k } function c(u, t, v, C) { var o = u.lat; var n = t.lat; var B = u.lng; var w = t.lng; var D = f(o); var A = f(n); var l = f(B); var k = f(w); var F = Math.sin((1 - v) * C) / Math.sin(C); var E = Math.sin(v * C) / Math.sin(C); var r = F * Math.cos(D) * Math.cos(l) + E * Math.cos(A) * Math.cos(k); var q = F * Math.cos(D) * Math.sin(l) + E * Math.cos(A) * Math.sin(k); var p = F * Math.sin(D) + E * Math.sin(A); var m = Math.atan2(p, Math.sqrt(Math.pow(r, 2) + Math.pow(q, 2))); var s = Math.atan2(q, r); return new BMapGL.Point(a(s), a(m)) } function f(k) { return k * Math.PI / 180 } function a(k) { return k / Math.PI * 180 } function i(o, l) { var p = f(o.lat); var n = f(l.lat); var m = f(o.lng); var k = f(l.lng); return Math.acos(Math.sin(p) * Math.sin(n) + Math.cos(p) * Math.cos(n) * Math.cos(Math.abs(k - m))) } function d(k, l) { this._point = k; this._html = l } d.prototype = new BMapGL.Overlay(); d.prototype.initialize = function(k) { var l = this._div = b.dom.create("div", { style: "border:solid 1px #ccc;width:auto;min-width:50px;text-align:center;position:absolute;background:#fff;color:#000;font-size:12px;border-radius: 10px;padding:5px;white-space: nowrap;" }); l.innerHTML = this._html; k.getPanes().floatPane.appendChild(l); this._map = k; return l }; d.prototype.draw = function() { this.setPosition(this.lushuMain._marker.getPosition(), this.lushuMain._marker.getIcon().size) }; b.object.extend(d.prototype, { setPosition: function(p, q) { var n = this._map.pointToOverlayPixel(p); var l = b.dom.getStyle(this._div, "width"); var o = b.dom.getStyle(this._div, "height"); var k = parseInt(this._div.clientWidth || l, 10); var m = parseInt(this._div.clientHeight || o, 10); this._div.style.left = n.x - k / 2 + "px"; this._div.style.bottom = -(n.y - q.height) + "px" }, setHtml: function(k) { this._div.innerHTML = k }, setRelatedClass: function(k) { this.lushuMain = k } }) })(); 

AI写代码js

1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
54
55
56
57
58
59
60
61
62
63
64
65
66
67
68
69
70
71
72
73
74
75
76
77
78
79
80
81
82
83
84
85
86
87
88
89
90
91
92
93
94
95
96
97
98
99
100
101
102
103
104
105
106
107
108
109
110
111
112
113
114
115
116
117
118
119
120
121
122
123
124
125
126
127
128
129
130
131
132
133
134
135
136
137
138
139
140
141
142
143
144
145
146
147
148
149
150
151
152
153
154
155
156
157
158
159
160
161
162
163
164
165
166
167
168
169
170
171
172
173
174
175
176
177
178
179
180
181
182
183
184
185
186
187
188
189
190
191
192
193
194
195
196
197
198
199
200
201
202
203
204
205
206
207
208
209
210
211
212
213
214
215
216
217
218
219
220
221
222
223
224
225
226
227
228
229
230
231
232
233
234
235
236
237
238
239
240
241
242
243
244
245
246
247
248
249
250
251
252
253
254
255
256
257
258
259
260
261
262
263
264
265
266
267
268
269
270
271
272
273
274
275
276
277
278
279
280
281
282
283
284
285
286
287
288
289
290
291
292
293
294
295
296
297
298
299
300
301
302
303
304
305
306
307
308
309
310
311
312
313
314
315
316
317
318
319
320
321
322
323
324
325
326
327
328
329
330
331
332
333
334
335
336
337
338
339
340
341
342
343
344
345
346
347
348
349
350
351
352
353
354
355
356
357
358
359
360
361
362
363
364
365
366
367
368
369
370
371
372
373
374
375
376
377
378
379
380
381
382
383
384
385
386
387
388
389
390
391
392
393
394
395
396
397
398
399
400
401
402
403
404
405
406
407
408
409
410
411
412
413
414
415
416
417
418
419
420
421
422
423
424
425
426
427
428
429
430
431
432
433
434
435
436
437
438
439
440
441
442
443
444
445
446
447
448
449
450
451
452
453
454
455
456
457
458
459
460
461
462
463
464
465
466
467
468
469
470
471
472
473
474
475
476
477
478
479
480
481
482
483
484
485
486
487
488
489
490
491
492
493
494
495
496
497
498
499
500
501
502
503
504
505
506
507
508
509
510
511
512
513
514
515
516
517
518
519
520
521
522
523
524
525
526
527
528
529
530
531
532
533
534
535
536
537
538
539
540
541
542
543
544
545
546
547
548
549
550
551
552
553
554
555
556
557
558
559
560 
（2）baidu.html <!DOCTYPE html> <html> <head> <meta http-equiv="Content-Type" content="text/html; charset=utf-8" /> <meta name="viewport" content="initial-scale=1.0, user-scalable=no" /> <style type="text/css"> body, html,#allmap {width: 100%;height: 100%;overflow: hidden;margin:0;font-family:"微软雅黑";} </style> <script type="text/javascript" src="http://api.map.baidu.com/api?type=webgl&v=1.0&ak=52PTc99PLGvcTIta0V3yXfK5irWF3c9E"><\/script> <script> window.BMAP_AUTHENTIC_KEY = '7Cc5Kmn672miPzG4qQhvlOrERcXMMinq'; <\/script> <script type="text/javascript" src="lushu.js"><\/script> <title>地球模式</title> <style type="text/css"> .anchorBL{display:none;} </style> </head> <body> <div id="allmap"></div> </body> </html> <script type="text/javascript"> var allCountries = [ {"country": "China", "latitude": 35.86166, "longitude": 104.195397}, {"country": "Andorra", "latitude": 42.546245, "longitude": 1.601554}, {"country": "United Arab Emirates", "latitude": 23.424076, "longitude": 53.847818}, {"country": "Afghanistan", "latitude": 33.93911, "longitude": 67.709953}, {"country": "Antigua and Barbuda", "latitude": 17.060816, "longitude": -61.796428}, {"country": "Anguilla", "latitude": 18.220554, "longitude": -63.068615}, {"country": "Albania", "latitude": 41.153332, "longitude": 20.168331}, {"country": "Armenia", "latitude": 40.069099, "longitude": 45.038189}, {"country": "Netherlands", "latitude": 12.226079, "longitude": -69.060087}, {"country": "Angola", "latitude": -11.202692, "longitude": 17.873887}, {"country": "Antarctica", "latitude": -75.250973, "longitude": -0.071389}, {"country": "Argentina", "latitude": -38.416097, "longitude": -63.616672}, {"country": "American Samoa", "latitude": -14.270972, "longitude": -170.132217}, {"country": "Austria", "latitude": 47.516231, "longitude": 14.550072}, {"country": "Australia", "latitude": -25.274398, "longitude": 133.775136}, {"country": "Aruba", "latitude": 12.52111, "longitude": -69.968338}, {"country": "Azerbaijan", "latitude": 40.143105, "longitude": 47.576927}, {"country": "Bosnia and Herzegovina", "latitude": 43.915886, "longitude": 17.679076}, {"country": "Barbados", "latitude": 13.193887, "longitude": -59.543198}, {"country": "Bangladesh", "longitude": 90.356331, "latitude": 23.684994}, {"country": "Belgium", "longitude": 4.469936, "latitude": 50.503887}, {"country": "Burkina Faso", "longitude": -1.561593, "latitude": 12.238333}, {"country": "Bulgaria", "longitude": 25.48583, "latitude": 42.733883}, {"country": "Bahrain", "longitude": 50.637772, "latitude": 25.930414}, {"country": "Burundi", "longitude": 29.918886, "latitude": -3.373056}, {"country": "Benin", "longitude": 2.315834, "latitude": 9.30769}, {"country": "Bermuda", "longitude": -64.75737, "latitude": 32.321384}, {"country": "Brunei", "longitude": 114.727669, "latitude": 4.535277}, {"country": "Bolivia", "longitude": -63.588653, "latitude": -16.290154}, {"country": "Brazil", "longitude": -51.92528, "latitude": -14.235004}, {"country": "Bahamas", "longitude": -77.39628, "latitude": 25.03428}, {"country": "Bhutan", "longitude": 90.433601, "latitude": 27.514162}, {"country": "Bouvet Island", "longitude": 3.413194, "latitude": -54.423199}, {"country": "Botswana", "longitude": 24.684866, "latitude": -22.328474}, {"country": "Belarus", "longitude": 27.953389, "latitude": 53.709807}, {"country": "Belize", "longitude": -88.49765, "latitude": 17.189877}, {"country": "Canada", "longitude": -106.346771, "latitude": 56.130366}, {"country": "Cocos [Keeling] Islands", "longitude": 96.870956, "latitude": -12.164165}, {"country": "Congo [DRC]", "longitude": 21.758664, "latitude": -4.038333}, {"country": "Central African Republic", "longitude": 20.939444, "latitude": 6.611111}, {"country": "Congo [Republic]", "longitude": 15.827659, "latitude": -0.228021}, {"country": "Switzerland", "longitude": 8.227512, "latitude": 46.818188}, {"country": "Côte d'Ivoire", "longitude": -5.54708, "latitude": 7.539989}, {"country": "Cook Islands", "longitude": -159.777671, "latitude": -21.236736}, {"country": "Chile", "longitude": -71.542969, "latitude": -35.675147}, {"country": "Cameroon", "longitude": 12.354722, "latitude": 7.369722}, {"country": "China", "longitude": 104.195397, "latitude": 35.86166}, {"country": "Colombia", "longitude": -74.297333, "latitude": 4.570868}, {"country": "Costa Rica", "longitude": -83.753428, "latitude": 9.748917}, {"country": "Cuba", "longitude": -77.781167, "latitude": 21.521757}, {"country": "Cape Verde", "longitude": -24.013197, "latitude": 16.002082}, {"country": "Christmas Island", "longitude": 105.690449, "latitude": -10.447525}, {"country": "Cyprus", "longitude": 33.429859, "latitude": 35.126413}, {"country": "Czech Republic", "longitude": 15.472962, "latitude": 49.817492}, {"country": "Germany", "longitude": 10.451526, "latitude": 51.165691}, {"country": "Djibouti", "longitude": 42.590275, "latitude": 11.825138}, {"country": "Denmark", "longitude": 9.501785, "latitude": 56.26392}, {"country": "Dominica", "longitude": -61.370976, "latitude": 15.414999}, {"country": "Dominican Republic", "longitude": -70.162651, "latitude": 18.735693}, {"country": "Algeria", "longitude": 1.659626, "latitude": 28.033886}, {"country": "Ecuador", "longitude": -78.183406, "latitude": -1.831239}, {"country": "Estonia", "longitude": 25.013607, "latitude": 58.595272}, {"country": "Egypt", "longitude": 30.802498, "latitude": 26.820553}, {"country": "Western Sahara", "longitude": -12.885834, "latitude": 24.215527}, {"country": "Eritrea", "longitude": 39.782334, "latitude": 15.179384}, {"country": "Spain", "longitude": -3.74922, "latitude": 40.463667}, {"country": "Ethiopia", "longitude": 40.489673, "latitude": 9.145}, {"country": "Finland", "longitude": 25.748151, "latitude": 61.92411}, {"country": "Fiji", "longitude": 179.414413, "latitude": -16.578193}, {"country": "Falkland Islands [Islas Malvinas]", "longitude": -59.523613, "latitude": -51.796253}, {"country": "Micronesia", "longitude": 150.550812, "latitude": 7.425554}, {"country": "Faroe Islands", "longitude": -6.911806, "latitude": 61.892635}, {"country": "France", "longitude": 2.213749, "latitude": 46.227638}, {"country": "Gabon", "longitude": 11.609444, "latitude": -0.803689}, {"country": "United Kingdom", "longitude": -3.435973, "latitude": 55.378051}, {"country": "Grenada", "longitude": -61.604171, "latitude": 12.262776}, {"country": "Georgia", "longitude": 43.356892, "latitude": 42.315407}, {"country": "French Guiana", "longitude": -53.125782, "latitude": 3.933889}, {"country": "Guernsey", "longitude": -2.585278, "latitude": 49.465691}, {"country": "Ghana", "longitude": -1.023194, "latitude": 7.946527}, {"country": "Gibraltar", "longitude": -5.345374, "latitude": 36.137741}, {"country": "Greenland", "longitude": -42.604303, "latitude": 71.706936}, {"country": "Gambia", "longitude": -15.310139, "latitude": 13.443182}, {"country": "Guinea", "longitude": -9.696645, "latitude": 9.945587}, {"country": "Guadeloupe", "longitude": -62.067641, "latitude": 16.995971}, {"country": "Equatorial Guinea", "longitude": 10.267895, "latitude": 1.650801}, {"country": "Greece", "longitude": 21.824312, "latitude": 39.074208}, {"country": "South Georgia and the South Sandwich Islands", "longitude": -36.587909, "latitude": -54.429579}, {"country": "Guatemala", "longitude": -90.230759, "latitude": 15.783471}, {"country": "Guam", "longitude": 144.793731, "latitude": 13.444304}, {"country": "Guinea-Bissau", "longitude": -15.180413, "latitude": 11.803749}, {"country": "Guyana", "longitude": -58.93018, "latitude": 4.860416}, {"country": "Gaza Strip", "longitude": 34.308825, "latitude": 31.354676}, {"country": "Hong Kong", "longitude": 114.109497, "latitude": 22.396428}, {"country": "Heard Island and McDonald Islands", "longitude": 73.504158, "latitude": -53.08181}, {"country": "Honduras", "longitude": -86.241905, "latitude": 15.199999}, {"country": "Croatia", "longitude": 15.2, "latitude": 45.1}, {"country": "Haiti", "longitude": -72.285215, "latitude": 18.971187}, {"country": "Hungary", "longitude": 19.503304, "latitude": 47.162494}, {"country": "Indonesia", "longitude": 113.921327, "latitude": -0.789275}, {"country": "Ireland", "longitude": -8.24389, "latitude": 53.41291}, {"country": "Israel ", "longitude": 34.851612, "latitude": 31.046051}, {"country": "Isle of Man", "longitude": -4.548056, "latitude": 54.236107}, {"country": "India", "longitude": 78.96288, "latitude": 20.593684}, {"country": "British Indian Ocean Territory", "longitude": 71.876519, "latitude": -6.343194}, {"country": "Iraq", "longitude": 43.679291, "latitude": 33.223191}, {"country": "Iran", "longitude": 53.688046, "latitude": 32.427908}, {"country": "Iceland", "longitude": -19.020835, "latitude": 64.963051}, {"country": "Italy", "longitude": 12.56738, "latitude": 41.87194}, {"country": "Jersey", "longitude": -2.13125, "latitude": 49.214439}, {"country": "Jamaica", "longitude": -77.297508, "latitude": 18.109581}, {"country": "Jordan", "longitude": 36.238414, "latitude": 30.585164}, {"country": "Japan", "longitude": 138.252924, "latitude": 36.204824}, {"country": "Kenya", "longitude": 37.906193, "latitude": -0.023559}, {"country": "Kyrgyzstan ", "longitude": 74.766098, "latitude": 41.20438}, {"country": "Cambodia", "longitude": 104.990963, "latitude": 12.565679}, {"country": "Kiribati", "longitude": -168.734039, "latitude": -3.370417}, {"country": "Comoros", "longitude": 43.872219, "latitude": -11.875001}, {"country": "Saint Kitts and Nevis", "longitude": -62.782998, "latitude": 17.357822}, {"country": "North Korea", "longitude": 127.510093, "latitude": 40.339852}, {"country": "South Korea", "longitude": 127.766922, "latitude": 35.907757}, {"country": "Kuwait ", "longitude": 47.481766, "latitude": 29.31166}, {"country": "Cayman Islands", "longitude": -80.566956, "latitude": 19.513469}, {"country": "Kazakhstan", "longitude": 66.923684, "latitude": 48.019573}, {"country": "Laos", "longitude": 102.495496, "latitude": 19.85627}, {"country": "Lebanon", "longitude": 35.862285, "latitude": 33.854721}, {"country": "Saint Lucia", "longitude": -60.978893, "latitude": 13.909444}, {"country": "Liechtenstein", "longitude": 9.555373, "latitude": 47.166}, {"country": "Sri Lanka", "longitude": 80.771797, "latitude": 7.873054}, {"country": "Liberia", "longitude": -9.429499, "latitude": 6.428055}, {"country": "Lesotho", "longitude": 28.233608, "latitude": -29.609988}, {"country": "Lithuania", "longitude": 23.881275, "latitude": 55.169438}, {"country": "Luxembourg", "longitude": 6.129583, "latitude": 49.815273}, {"country": "Latvia", "longitude": 24.603189, "latitude": 56.879635}, {"country": "Libya", "longitude": 17.228331, "latitude": 26.3351}, {"country": "Morocco", "longitude": -7.09262, "latitude": 31.791702}, {"country": "Monaco", "longitude": 7.412841, "latitude": 43.750298}, {"country": "Moldova", "longitude": 28.369885, "latitude": 47.411631}, {"country": "Montenegro", "longitude": 19.37439, "latitude": 42.708678}, {"country": "Madagascar", "longitude": 46.869107, "latitude": -18.766947}, {"country": "Marshall Islands", "longitude": 171.184478, "latitude": 7.131474}, {"country": "Macedonia [FYROM]", "longitude": 21.745275, "latitude": 41.608635}, {"country": "Mali", "longitude": -3.996166, "latitude": 17.570692}, {"country": "Myanmar [Burma]", "longitude": 95.956223, "latitude": 21.913965}, {"country": "Mongolia", "longitude": 103.846656, "latitude": 46.862496}, {"country": "Macau", "longitude": 113.543873, "latitude": 22.198745}, {"country": "Northern Mariana Islands", "longitude": 145.38469, "latitude": 17.33083}, {"country": "Martinique", "longitude": -61.024174, "latitude": 14.641528}, {"country": "Mauritania", "longitude": -10.940835, "latitude": 21.00789}, {"country": "Montserrat", "longitude": -62.187366, "latitude": 16.742498}, {"country": "Malta", "longitude": 14.375416, "latitude": 35.937496}, {"country": "Mauritius", "longitude": 57.552152, "latitude": -20.348404}, {"country": "Maldives", "longitude": 73.22068, "latitude": 3.202778}, {"country": "Malawi", "longitude": 34.301525, "latitude": -13.254308}, {"country": "Mexico", "longitude": -102.552784, "latitude": 23.634501}, {"country": "Malaysia", "longitude": 101.975766, "latitude": 4.210484}, {"country": "Mozambique", "longitude": 35.529562, "latitude": -18.665695}, {"country": "Namibia", "longitude": 18.49041, "latitude": -22.95764}, {"country": "New Caledonia", "longitude": 165.618042, "latitude": -20.904305}, {"country": "Niger", "longitude": 8.081666, "latitude": 17.607789}, {"country": "Norfolk Island", "longitude": 167.954712, "latitude": -29.040835}, {"country": "Nigeria", "longitude": 8.675277, "latitude": 9.081999}, {"country": "Nicaragua", "longitude": -85.207229, "latitude": 12.865416}, {"country": "Netherlands", "longitude": 5.291266, "latitude": 52.132633}, {"country": "Norway", "longitude": 8.468946, "latitude": 60.472024}, {"country": "Nepal", "longitude": 84.124008, "latitude": 28.394857}, {"country": "Nauru", "longitude": 166.931503, "latitude": -0.522778}, {"country": "Niue", "longitude": -169.867233, "latitude": -19.054445}, {"country": "New Zealand", "longitude": 174.885971, "latitude": -40.900557}, {"country": "Oman", "longitude": 55.923255, "latitude": 21.512583}, {"country": "Panama", "longitude": -80.782127, "latitude": 8.537981}, {"country": "Peru", "longitude": -75.015152, "latitude": -9.189967}, {"country": "French Polynesia", "longitude": -149.406843, "latitude": -17.679742}, {"country": "Papua New Guinea", "longitude": 143.95555, "latitude": -6.314993}, {"country": "Philippines", "longitude": 121.774017, "latitude": 12.879721}, {"country": "Pakistan", "longitude": 69.345116, "latitude": 30.375321}, {"country": "Poland", "longitude": 19.145136, "latitude": 51.919438}, {"country": "Saint Pierre and Miquelon", "longitude": -56.27111, "latitude": 46.941936}, {"country": "Pitcairn Islands", "longitude": -127.439308, "latitude": -24.703615}, {"country": "Puerto Rico", "longitude": -66.590149, "latitude": 18.220833}, {"country": "Palestinian Territories", "longitude": 35.233154, "latitude": 31.952162}, {"country": "Portugal", "longitude": -8.224454, "latitude": 39.399872}, {"country": "Palau", "longitude": 134.58252, "latitude": 7.51498}, {"country": "Paraguay", "longitude": -58.443832, "latitude": -23.442503}, {"country": "Qatar", "longitude": 51.183884, "latitude": 25.354826}, {"country": "Réunion", "longitude": 55.536384, "latitude": -21.115141}, {"country": "Romania", "longitude": 24.96676, "latitude": 45.943161}, {"country": "Serbia ", "longitude": 21.005859, "latitude": 44.016521}, {"country": "Russia", "longitude": 105.318756, "latitude": 61.52401}, {"country": "Rwanda", "longitude": 29.873888, "latitude": -1.940278}, {"country": "Saudi Arabia", "longitude": 45.079162, "latitude": 23.885942}, {"country": "Solomon Islands", "longitude": 160.156194, "latitude": -9.64571}, {"country": "Seychelles", "longitude": 55.491977, "latitude": -4.679574}, {"country": "Sudan", "longitude": 30.217636, "latitude": 12.862807}, {"country": "Sweden", "longitude": 18.643501, "latitude": 60.128161}, {"country": "Singapore", "longitude": 103.819836, "latitude": 1.352083}, {"country": "Saint Helena", "longitude": -10.030696, "latitude": -24.143474}, {"country": "Slovenia", "longitude": 14.995463, "latitude": 46.151241}, {"country": "Svalbard and Jan Mayen", "longitude": 23.670272, "latitude": 77.553604}, {"country": "Slovakia", "longitude": 19.699024, "latitude": 48.669026}, {"country": "Sierra Leone", "longitude": -11.779889, "latitude": 8.460555}, {"country": "San Marino", "longitude": 12.457777, "latitude": 43.94236}, {"country": "Senegal", "longitude": -14.452362, "latitude": 14.497401}, {"country": "Somalia", "longitude": 46.199616, "latitude": 5.152149}, {"country": "Suriname", "longitude": -56.027783, "latitude": 3.919305}, {"country": "São Tomé and Príncipe", "longitude": 6.613081, "latitude": 0.18636}, {"country": "El Salvador", "longitude": -88.89653, "latitude": 13.794185}, {"country": "Syria ", "longitude": 38.996815, "latitude": 34.802075}, {"country": "Swaziland", "longitude": 31.465866, "latitude": -26.522503}, {"country": "Turks and Caicos Islands", "longitude": -71.797928, "latitude": 21.694025}, {"country": "Chad", "longitude": 18.732207, "latitude": 15.454166}, {"country": "French Southern Territories", "longitude": 69.348557, "latitude": -49.280366}, {"country": "Togo", "longitude": 0.824782, "latitude": 8.619543}, {"country": "Thailand", "longitude": 100.992541, "latitude": 15.870032}, {"country": "Tajikistan", "longitude": 71.276093, "latitude": 38.861034}, {"country": "Tokelau", "longitude": -171.855881, "latitude": -8.967363}, {"country": "Timor-Leste ", "longitude": 125.727539, "latitude": -8.874217}, {"country": "Turkmenistan", "longitude": 59.556278, "latitude": 38.969719}, {"country": "Tunisia", "longitude": 9.537499, "latitude": 33.886917}, {"country": "Tonga", "longitude": -175.198242, "latitude": -21.178986}, {"country": "Turkey", "longitude": 35.243322, "latitude": 38.963745}, {"country": "Trinidad and Tobago", "longitude": -61.222503, "latitude": 10.691803}, {"country": "Tuvalu", "longitude": 177.64933, "latitude": -7.109535}, {"country": "Taiwan", "longitude": 120.960515, "latitude": 23.69781}, {"country": "Tanzania", "longitude": 34.888822, "latitude": -6.369028}, {"country": "Ukraine", "longitude": 31.16558, "latitude": 48.379433}, {"country": "Uganda", "longitude": 32.290275, "latitude": 1.373333}, {"country": "United States", "longitude": -95.712891, "latitude": 37.09024}, {"country": "Uruguay", "longitude": -55.765835, "latitude": -32.522779}, {"country": "Uzbekistan", "longitude": 64.585262, "latitude": 41.377491}, {"country": "Vatican City", "longitude": 12.453389, "latitude": 41.902916}, {"country": "Saint Vincent and the Grenadines", "longitude": -61.287228, "latitude": 12.984305}, {"country": "Venezuela", "longitude": -66.58973, "latitude": 6.42375}, {"country": "British Virgin Islands", "longitude": -64.639968, "latitude": 18.420695}, {"country": "U.S. Virgin Islands", "longitude": -64.896335, "latitude": 18.335765}, {"country": "Vietnam", "longitude": 108.277199, "latitude": 14.058324}, {"country": "Vanuatu", "longitude": 166.959158, "latitude": -15.376706}, {"country": "Wallis and Futuna", "longitude": -177.156097, "latitude": -13.768752}, {"country": "Samoa", "longitude": -172.104629, "latitude": -13.759029}, {"country": "Kosovo", "longitude": 20.902977, "latitude": 42.602636}, {"country": "Yemen", "longitude": 48.516388, "latitude": 15.552727}, {"country": "Mayotte", "longitude": 45.166244, "latitude": -12.8275}, {"country": "South Africa", "longitude": 22.937506, "latitude": -30.559482}, {"country": "Zambia", "longitude": 27.849332, "latitude": -13.133897}, {"country": "Zimbabwe", "longitude": 29.154857, "latitude": -19.015438} ] // GL版命名空间为BMapGL var map = new BMapGL.Map("allmap"); // 创建Map实例 map.setMaxZoom(7.0); map.setMinZoom(2.0); map.centerAndZoom(new BMapGL.Point(104.195397, 35.86166), 2); // 初始化地图,设置中心点坐标和地图级别 map.enableScrollWheelZoom(true); //开启鼠标滚轮缩放 map.setMapType(BMAP_EARTH_MAP); // 设置地图类型为地球模式 /// 点击后开始飞行 map.addEventListener('click', function (e) { if(map.getZoom() < 5.0){ map.setZoom(5.0); map.addEventListener('zoomend', function zoomendOver (e) { ready(104.195397, 35.86166, 120.960515, 23.69781) }); } else { ready(104.195397, 35.86166, 120.960515, 23.69781) } }); /// 调用飞行 function ready(longitude1, latitude1, longitude2, latitude2){ var path = [ new BMapGL.Point(longitude1,latitude1), new BMapGL.Point(longitude2,latitude2) ]; var polyline = new BMapGL.Polyline(path, { clip: false, geodesic: true, strokeWeight: 3 }); polyline.setStrokeColor("#00CED1"); polyline.setStrokeStyle("dashed"); var myIconStart = new BMapGL.Icon("light.png", new BMapGL.Size(100, 100)); var ptStart = new BMapGL.Point(longitude1, latitude1); var markerStart = new BMapGL.Marker(ptStart, { icon: myIconStart }); markerStart.setAnimation(Animation.BMAP_ANIMATION_BOUNCE) // 将标注添加到地图 map.addOverlay(markerStart); var myIcon = new BMapGL.Icon("light.png", new BMapGL.Size(100, 100)); var pt = new BMapGL.Point(longitude2, latitude2); var marker = new BMapGL.Marker(pt, { icon: myIcon }); // 将标注添加到地图 map.addOverlay(marker); startLushu(polyline); } function startLushu(polyline) { var fly = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAwCAYAAACFUvPfAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAACXBIWXMAACcQAAAnEAGUaVEZAAABWWlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS40LjAiPgogICA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPgogICAgICA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIgogICAgICAgICAgICB4bWxuczp0aWZmPSJodHRwOi8vbnMuYWRvYmUuY29tL3RpZmYvMS4wLyI+CiAgICAgICAgIDx0aWZmOk9yaWVudGF0aW9uPjE8L3RpZmY6T3JpZW50YXRpb24+CiAgICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogICA8L3JkZjpSREY+CjwveDp4bXBtZXRhPgpMwidZAAAHTUlEQVRoBdVZa2gcVRQ+Z2b2kewm203TNPQRDSZEE7VP1IIoFUFQiig+QS0tqEhLoCJIsUIFQUVBpFQUH/gEtahYlPZHIX981BCbppramjS2Jm3TNNnNupvsZnfmHs+dZCeT7M5mM5ugHpjdmfP85txz7z17F+B/SOgGMxFhby94L/tBkfbLUiAaG3HCjS83Nq5A9/SQLxEeewUJN5BCAgliBtCzG6orfncDYr42ZqbmaySzikA+QLqZAd/C9ltUwGc6iDzz9eVG3xXoyUD4I3+TLej93uj47bbnRbt1DVohPMmoRm3IKoRBrd1DQ0Ebb1FuXYMmQ/QzogszUCHclsbyu2fwFuHBNejI8mAEAE/NwuRFhNauwXjNLP6CProGvRlRB4SuPGhuECpuzcNfMJZr0BIBChN0JgcN4pOdQ7HGHP4CMUoCraPoYRxcJjOJl8OrUFF3fkGkzpQszFNJoEnJyIl41gHKow3DiZsdZCWxSwK9saoqxtG7HRCEVYRdHReo3EHumq1Jy24irz481koKiEAksH8+fQSXQhfxjMxHzL9D8yW2sOzzfHK3PDPTsQFQCeke3t9eHgsn75yfM5SZTjrY+EEoO0+MjoYd5K7YJujQKjAAMcoeuHcQezoiybpivRmq2su6lxz1kTYZuvqwo9yFwATdgpjmNuL8lP16TYhn2ojM0pnLZ3jUf4mLQwJ3Ii5t3HEsmrzCSWG+/OmJSAoDzxJtrxpO3Jd9KvRdX48pIjhRSIdlzaowdsg+fA69osRWNgmo3+YxIAB3d0aTR9eFy87O5UlR4RgJs+OzXNjbP2lvCHjs58vxg3u7u9sD+lKPR8EgKoZPyuRQIGkT5eVjo9vq61OSV4isIF3D8ad4tr8plbPMDNFbv0Tiz08owk9pxRwVDTSvgaKae2kzoMHqNV7t1rBXe47tPAyWMkJMsK28ZzwAOkE6LYSS1KlvQogL/HoaB6liUcAWLskrETdheJxdHCHN91Nr49K/WZ5DWXzQdTn+ECF+yoGUeMaAaFqHWMYYj+l6DxBWMD87KvJbtp/Zhl/6kPfW7se6eckKlkea0Q3I8HAE/B7gcpOrUTun/91MwPjy6dWrZ6xOlp8T0eStqYx+qH88XXYplQHOlOnaUsgTaKFYyK1h22/noKPvIty1/ipoXlUtgUtK8zT4Aj367tbGVQPZeNZEPJdIBk7HU8r5ZBpkecpxlZeS51r4FyGoq67kuhfw1c+nYSg2zkVuRuFWlx4BXX1n36nB+ixoU7K3jbSq2osfcU0/vJyHZwVfhWich7EvMcG16lQIhazzy1TOzsmBEXi/rQvuvaEJNjWtBCFs/hE+jlys3b53M+pWpvO7+g9xCZZAzUkTrzXS356N3BU1jC95AvpkSRQimWBbDgqpFiWTlXBmcBQOHP0ddB7FJ25fBzWhANf1ZBQuleNkGNtbW1Z2SodWputCZYmmCr9YWeZlJoLB+vKSIzT7mnRVFJ4ilRD+Go6ByqvqvTc2QU1leRawnF6HuMfYmgUsHVo5PT4Sf5CXNrnkqbYlLxnL6H+wmn3J43fCIHs11+kpVHIZlJfpz+mlrGBTRvavNC95MstTS548rfqVE/2BmEh9umtdvf1Xv7X28l4BVRKwdBzyqObFy96H3cOxPTENyrKbi/ComiYM1kW5MYAuSNSWezeFNeUFxuyXPE6PPmEIgzcen/THfnnDoUxCN/pSBg0yi9nyYAflBmP22z5VHfNpynn2+5tcAZH0H3Y2rxpheQ7J7EwSMQgZgWkqU78yvFe2XpPXsG9Sc/LzRCRRx9t4TuZtGeecQJR3w8cPX+5vr6ysVH1/++RmFNRB93KmUDfUVCg4HttWxDZugebdkNtRK8w4R3lpbRF9h4TNNb+Ov6ZeWXJyibP3yY3LKn64qabFCsJaiVzNuTnWROSf1t5pdXwvUh04MP3sfPfnn+Tnd73eWcOUnBSKuo9XATvgOUycxSZo8+CQcMWUWqeuKK9tlucaRdBIKFXDoBsKqPIiRPvXh8vOFdCZl8gEnR6QE5KWsiWfYdCLG6vK/irWi0foDVwYtY76hD95PeIzR7kLgVnT8ueWPoxf89h9FRgNfjcfP2zTwvplDjZ8JCz2t4RCOWcjDvpFsU3Qkz+34LWiLGYrEa5xmoLcHx/OZIIHZ5uU+jw9EV14OjoyUsmAr3UwjXIxv75xBY47yF2zSwLtIe9KjnylQ/SPe6uD3zvISmKXBFojpYGjy11tBvGudgZI7H8AkTfFhaeSQPNv6zUMKbf5Jnp77bJK7lkWh1yDnjoXWZsHVrsm4KM8/AVjuQYdGkzwURc1zUIiz072Xbc86HziNMvAzaNr0KqmrOaAciLaqc1PyW/sjMW4N9dpN475wLKZ7ZZM22KCe/g3rq5aFp/mLc6d60xzN7mJIdk6OzqQDpcfWRyYM726yrT5NzOMZfhv5u9tfzO/uhGRe5fFJ1umig8mDxL/zT/0i0f6H9L8B7n+trJOMfuMAAAAAElFTkSuQmCC'; lushu = new BMapGLLib.LuShu(map, polyline.getPath(), { geodesic: true, autoCenter: true, autoView: true, icon: new BMapGL.Icon(fly, new BMapGL.Size(48, 48), { anchor: new BMapGL.Size(12, 12) }), speed: 5000000, /// 设置速度 enableRotation: true }); lushu.start(function() { lushu = null; //当前路书置空 map.clearOverlays(); map.removeEventListener('zoomend'); /// 飞行结束后回调iOS端finishFlyiOS方法 window.webkit.messageHandlers.finishFlyiOS.postMessage(1) }); map.addOverlay(polyline); } <\/script> 

AI写代码html

1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
54
55
56
57
58
59
60
61
62
63
64
65
66
67
68
69
70
71
72
73
74
75
76
77
78
79
80
81
82
83
84
85
86
87
88
89
90
91
92
93
94
95
96
97
98
99
100
101
102
103
104
105
106
107
108
109
110
111
112
113
114
115
116
117
118
119
120
121
122
123
124
125
126
127
128
129
130
131
132
133
134
135
136
137
138
139
140
141
142
143
144
145
146
147
148
149
150
151
152
153
154
155
156
157
158
159
160
161
162
163
164
165
166
167
168
169
170
171
172
173
174
175
176
177
178
179
180
181
182
183
184
185
186
187
188
189
190
191
192
193
194
195
196
197
198
199
200
201
202
203
204
205
206
207
208
209
210
211
212
213
214
215
216
217
218
219
220
221
222
223
224
225
226
227
228
229
230
231
232
233
234
235
236
237
238
239
240
241
242
243
244
245
246
247
248
249
250
251
252
253
254
255
256
257
258
259
260
261
262
263
264
265
266
267
268
269
270
271
272
273
274
275
276
277
278
279
280
281
282
283
284
285
286
287
288
289
290
291
292
293
294
295
296
297
298
299
300
301
302
303
304
305
306
307
308
309
310
311
312
313
314
315
316
317
318
319
320
321
322
323
324
325
326
327
328
329
330
331
332
333
334
335
336
337
338
339
340
341
342 
（3）资源文件 
飞行时，起终点高亮`};export{n as default};

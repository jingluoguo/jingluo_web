const n={106045822:`#### Django中多条件查询

传统模式

当查询条件为两个时，假设我们这里查询条件为tag、name

\`if tag:if name:      all_result = test.objects.filter(tag=tag, name=name)else:all_result = test.objects.filter(tag=tag)else:if name:      all_result = test.objects.filter(name=name)else:all_result = test.objects.all()\`

html

**可想而知，当条件很多时，写这么复杂的工作，足以让人崩溃**

字典模式

**当采用字典存储字段时，可以很高效地优化编写工作**

\`search_dict = dict[]if tag:search_dict['tag'] = tagif name:search_dict['name'] = nameall_result = test.objects.filter(**search_dict)\`

html

**两者代码行数对比，六行解决十行的工作**`,106096147:`##### 1. 为什么使用unitest？

**主要用于自动化测试用例的开发和执行，这里的测试则是创建一个测试数据库，当正常结束时，会删掉测试数据库**

##### 2. 如何使用unittest

1.   在\`app\`下新建\`test.py\`文件

2.   导入\`unittest\`库

\`import unittest\`

3.   创建类继承\`TestCase\`类，eg.

\`class GameTest(unittest.TestCase):\`

4.   在类中定义\`test\`开头的方法，即可使用

##### 3. 注意事项

1.   **必须要有\`setUp\`和\`tearDown\`方法**

2.   \`self.assertEqual\`是\`TestCase\`里断言的方法，类似于\`try except\`

3.   **每个测试用例必须要用\`test\`开头**

4.   当出现\`post\`、\`get\`、\`put\`、\`delete\`同时存在时，需要其间顺序

\`delete put get post\`

5.   **执行顺序按照\`ASCII\`排序**

6.   当使用\`put\`时，需要注意格式

\`\`\`python
response = c.put(url,data=json.dumps({
          "name": "tes1",
          "school": "实验高中"
        }),content_type='application/json')
# 首先将参数json，其次要写上content_type='application/json'
\`\`\`

运行 
    *   1
    *   2
    *   3
    *   4
    *   5

7.   当使用\`django.contrib.auth.models\`时，可以快捷给用户添加权限，参考代码

\`\`\`python
from django.contrib.auth.models import Permission

self.user = UserProfile.objects.create(username='teacher1')
self.user.set_password('12345')
self.user.save()
pers = Permission.objects.filter(codename__in=['add_userinfo', 'change_userinfo', 'delete_userinfo'])
        for per in pers:
            self.user.user_permissions.add(per)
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

##### 4. 具体使用

\`\`\`python
import unittest
from django.test import Client

from users.models import UserProfile, StudentProfile
from django.contrib.auth.models import Permission

class StudentTest(unittest.TestCase):

    def setUp(self):
        self.user = UserProfile.objects.create(username='teacher1')
        self.user.set_password('12345')
        self.user.save()
        pers = Permission.objects.filter(codename__in=['add_studentprofile', 'change_studentprofile', 'delete_studentprofile'])
        	for per in pers:
            	self.user.user_permissions.add(per)

    # put请求
    def test_02_put_student(self):
        c = Client()
        user = UserProfile.objects.filter().first()
        url = f'/api/student/{user.id}/'
        c.login(username='teacher1', password='12345')
        response = c.put(url,data=json.dumps({
        	"name": "小明",
        	"school": "实验高中"
        }),content_type='application/json')
        self.assertEqual(json.loads(response.content)["status"], 'ok')
        c.logout()

    # get请求
    def test_03_get_student_list(self):
        c = Client()
        c.login(username='teacher1', password='12345')
        response = c.get('/api/student/',{'page':1, 'page_size':2})
        self.assertEqual(json.loads(response.content)["status"], 'ok')
        c.logout()

    # post请求
    def test_04_post_student(self):
        c = Client()
        c.login(username='teacher1', password='12345')
        response = c.post('/api/student/',{
        	"name": "小明",
        	"school": "实验高中"
        })
        self.assertEqual(json.loads(response.content)['status'], 'ok')
        c.logout()

	# get请求
    def test_05_get_student_by_id(self):
        c = Client()
        c.login(username='teacher1', password='12345')
        response = c.get('/api/student/',{'id':1})
        self.assertEqual(json.loads(response.content)["status"], 'ok')
        c.logout()

	# delete请求
    def test_01_delete_student(self):
        c = Client()

        c.login(username='teacher1', password='12345')
        user = UserProfile.objects.filter().first()
        url = f'/api/student/{user.id}/'
        response = c.delete(url)
        self.assertEqual(response.status_code, 204)
        c.logout()

    def tearDown(self):
        self.user.delete()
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

##### 5. 运行命令

\`\`\`shell
#运行测试文件
python -m unittest test_module

#测试单个测试类
python -m unittest test_module.test_class

#测试多个测试类
python -m unittest test_module.test_class test_module2.test_class2

#通配符匹配测试文件执行
python -m unittest -p test*.py 

#显示详细信息
python -m unittest -v test_module

#帮助
python -m unittest -h

#Django
python manage.py test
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
*   20`,106108883:`**主要目的：使用filter完成条件查询**

##### 1. 使用\`FilterSet\`

1.   执行\`pip install django_filter\`命令
2.   导入

\`\`\`python
from django_filters import rest_framework as filters
\`\`\`

运行

*   1

1.   使用\`FilterSet\`
2.   将其添加到\`filterset_class\`视图类的参数中
3.   **使用新的\`FilterSet\`时，仅需要更改导入路径**
4.   如果要默认使用\`django-filter\`后端，请将其添加到\`DEFAULT_FILTER_BACKENDS\`设置中。

\`\`\`python
# settings.py
INSTALLED_APPS = [
    ...
    'rest_framework',
    'django_filters',
]

REST_FRAMEWORK = {
    'DEFAULT_FILTER_BACKENDS': (
        'django_filters.rest_framework.DjangoFilterBackend',
        ...
    ),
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

**实现代码**

\`\`\`python
from rest_framework import generics
from django_filters import rest_framework as filters
from myapp import Product

class ProductFilter(filters.FilterSet):
    min_price = filters.NumberFilter(field_name="price", lookup_expr='gte')
    max_price = filters.NumberFilter(field_name="price", lookup_expr='lte')

    class Meta:
        model = Product
        fields = ['category', 'in_stock', 'min_price', 'max_price']

class ProductList(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    filter_backends = [filters.DjangoFilterBackend,]
    filterset_class = ProductFilter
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

##### 2. 使用 \`filterset_fields\`

**\`filterset_fields\`和\`FilterSet\`不可同时使用**

**实例代码**

\`\`\`python
from rest_framework import generics
from django_filters import rest_framework as filters

class ProductList(generics.ListAPIView):
    queryset = Product.objects.all()
    filter_backends = (filters.DjangoFilterBackend,)
    filterset_fields = ('category', 'in_stock')
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8`,106109914:`**为了更精确的序列化，有时候不可避免的需要在序列化时进行\`ORM\`操作，同时有时需要校验该\`user\`是否有权限等，因此，可以通过这种方式**

* * *

##### 1. \`view\`传到\`TestSerializer\`中

\`\`\`python
user = request.user
user_serializer = TestSerializer(instance=userArray, many=True, context={'user': user})
\`\`\`

运行

*   1
*   2

##### 2. 在\`TestSerializer\`中获取

\`\`\`python
class TestSerializer(serializers.ModelSerializer):
    shcool = serializers.SerializerMethodField()

    def get_accessmentjournal(self, obj):
        user = self.context.get("user")
        if user:
            try:
            	school = obj.school.get(user_id=user.id )
                return {
                'id': school.class.id,
                'name': school.class.name,
                'rate': school.class.rate,
                'evaluation': school.class.evaluation}
            except:
                return None
        return None
    class Meta:
        model = LessonImpl
        fields = ('pk', 'lesson', 'add_time', 'start_time', 'status',  'sequence', 'chapterjournal_set', 'accessmentjournal')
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

**注意**

*   尽量少写else，会影响性能
*   使用\`get()\`时，尽量赋值，而不是在判断条件里使用

\`\`\`python
# 推荐
user = self.context.get("user")
if user:

# 不推荐
if self.context.get("user"):
\`\`\`

运行

*   1
*   2
*   3
*   4
*   5
*   6`,106110365:`\`\`\`python
# 读取excel表的内容然后写入数据库
import xlrd,pymysql

# 数据库配置
host = 'localhost' # localhost:本地数据库
user = 'root' # 用户名
password = '123456' # 密码
database = 'test_database' # 数据库名称
charset = 'utf8' # 编码方式

# 创建数据库连接
conn = pymysql.connect(host=host, user=user, password=password
                           , database=database, charset=charset)
cursor = conn.cursor(cursor=pymysql.cursors.DictCursor)

excel_file = "#I1FGQ0数据库.xlsx" # 设置excel文件名
file = xlrd.open_workbook(excel_file) # 读取excel文件

sheets = file.sheet_names() #获取所有的sheet页
for sheet in sheets:
	sheet_values = file.sheet_by_name(sheet) # 获取当前sheet页内地址空间
	sheet_rows = sheet_values.nrows # 获取当前sheet行数
	sheet_cols = sheet_values.ncols # 获取当前sheet列数

	# 因为sheet长度限制在31个字符，所以当sheet过长时，需要手动设置丢失部分

	# sql字符串拼接
	sql = "insert into " + sheet + " ("
	for i in range(0, sheet_cols): # 拼接字段
		field_name = str(sheet_values.cell(0,i).value)
		if(field_name == 'desc'): # 解决自定义字段与sql关键字冲突
			field_name = '\`desc\`'
		if(i == (sheet_cols-1)): # 校验是否到最后一列
			sql +=  field_name + ") values ("
		else:
			sql +=  field_name + ","
	for j in range(0, sheet_cols): # 拼接占位符
		if(j == (sheet_cols-1)):
			sql +=  "%s" + ")"
		else:
			sql +=  "%s" + ","

	# 获取每行value
	for sheet_row in range(1, sheet_rows):
		values = [] # 使用列表存储
		for sheet_col in range(0, sheet_cols):
			sheet_value = str(sheet_values.cell(sheet_row,sheet_col).value)
            # 当有些日期字段必填时，可以在这里自定义
			if (str(sheet_values.cell(0,sheet_col).value) == "add_time"):
				sheet_value = '2020-05-06'
			if not sheet_value:
				sheet_value = None
			values.append(sheet_value)
		values = tuple(values) # 转换成元组
		
		cursor.execute(sql,values) # 执行sql语句插入数据
		conn.commit()
cursor.close()
conn.close()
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
*   59`,106226097:"**问题**\n\n之前遇到的一个问题，我跑`testcase`的时候，突然出现这个问题，一开始以为是数据库迁移的问题，删了之后，发现还是有问题，后来仔细看报错信息，才明白，原来是中文编码的问题。mysql默认编码是`Latin1`，因此，我们需要更改为`utf-8`  \n![Image 1: 遇到的问题](csdn-img/ea06497692.png)  \n**解决方案**  \n![Image 2: 中文乱码](csdn-img/cc791ca543.png)  \n 修改`my.ini`文件"};export{n as default};

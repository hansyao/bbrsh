"""Simplified Chinese copy for the minute edit; share the English cut timings."""
import re


# Line breaks are editorial (at phrase boundaries), not an English word-wrap.
CAPTIONS = (
    '从窗框里的连接件，到脚下的扶梯梯级。',
    '上海宏邦为电梯项目提供门机、驱动部件，\n也为家用电梯供应配件。',
    '在扶梯上，梯级与梳齿板相互配合。',
    '南通基地设有梯级自动化生产线。',
    '上海芭芭拉供应门窗连接件、车辆支架，\n以及光伏车棚的铝制导轨。',
    '南通制造基地，为两家上海公司提供生产支持。',
    '这里可进行压铸、铝材挤压和数控加工。',
    '我们按项目需要测量尺寸，用盐雾试验检验耐腐蚀性，\n用疲劳试验观察零件能否承受反复加载。',
    '欢迎发来图纸、技术要求和预计年用量，\n一起讨论适合的制造方案。',
)

COPY = {
    'COMPANY FILM     /     SHANGHAI': '企业宣传片  /  上海',
    'FIELD NOTES': '零部件特写', 'ELEVATOR COMPONENTS': '电梯零部件',
    'ESCALATOR COMPONENTS': '自动扶梯零部件', 'BUILDING & TRANSPORT': '建筑与交通',
    'NANTONG MANUFACTURING': '南通制造基地', 'TESTING & INSPECTION': '质量检测',
    'PROJECT ENQUIRIES': '项目咨询',
    'INTRO': '简介', 'LIFTS': '电梯', 'STEPS': '扶梯', 'PARTS': '产品',
    'BASE': '基地', 'TEST': '检测', 'CONTACT': '联系',
    'The hidden': '藏在窗框里的', 'connection.': '连接件', 'WINDOW JOINT': '门窗连接件',
    'Behind the': '电梯门后的', 'elevator door.': '驱动机构', 'DOOR MECHANISM': '电梯门机',
    'Beneath': '脚下的', 'each step.': '扶梯梯级', 'ESCALATOR STEP': '自动扶梯梯级',
    'Home elevator': '家用电梯', 'components.': '配套部件', 'APPLICATION   /   HOME ELEVATOR': '应用  /  家用电梯',
    'Escalators': '自动扶梯', 'in service.': '应用现场', 'APPLICATION   /   ESCALATOR': '应用  /  自动扶梯',
    'From casting': '从压铸成形', 'to a step.': '到梯级生产', 'AUTOMATION   /   STEP PRODUCTION': '自动化  /  梯级生产线',
    'Glazing': '门窗系统', 'connectors.': '精密连接件', 'BUILDINGS   /   MACHINED SPIGOTS': '建筑  /  门窗连接件',
    'Vehicle': '车辆部件', 'brackets.': '精密支架', 'TRANSPORT   /   PRECISION PARTS': '交通  /  精密零件',
    'Solar': '光伏车棚', 'carports.': '安装系统', 'ENERGY   /   ALUMINUM MOUNTING SYSTEM': '能源  /  铝制支架系统',
    'Measure': '尺寸', 'dimensions.': '精密测量', 'METROLOGY   /   COORDINATE MEASURING MACHINE': '尺寸检测  /  三坐标测量仪',
    'Check corrosion': '耐腐蚀性', 'resistance.': '盐雾试验', 'EXPOSURE   /   SALT SPRAY TESTING': '耐腐蚀检测  /  盐雾试验',
    'Test repeated': '反复加载', 'loading.': '疲劳测试', 'DURABILITY   /   DYNAMIC FATIGUE': '耐久性  /  动态疲劳试验',
    'Product studies': '产品细节', 'Shanghai HongBang': '上海宏邦', 'Shanghai Barbara': '上海芭芭拉',
    'JZ manufacturing base': 'JZ 制造基地', 'JZ inspection equipment': 'JZ 基地检测设备',
    'Inside the elevator door.': '电梯门机与驱动部件', 'Steps and comb plates.': '扶梯梯级与梳齿板',
    'DOOR OPERATORS & DRIVE PARTS': '门机与驱动部件', 'FRAMES & MOUNTING PARTS': '机架与安装件',
    'STEP DETAIL': '梯级细节', 'COMB PLATE': '梳齿板',
    'One base.': '一个基地', 'Two sales teams.': '两个销售平台', '150,000 m²': '15 万平方米',
    'Nantong JZ manufacturing site': '南通 JZ 制造基地', 'NANTONG   /   MANUFACTURING SITE': '南通  /  制造基地',
    'Manufacturing capabilities.': '从成形到精密加工', 'DIE CASTING': '压铸', 'EXTRUSION': '铝材挤压', 'CNC MACHINING': '数控加工',
    'Let’s discuss': '从一张图纸', 'your drawings.': '谈起', 'Steve Zhang   /   Export enquiries': 'Steve Zhang  /  出口业务咨询',
    'Shanghai Barbara Co., Ltd.': '上海芭芭拉有限公司', 'BARBARA': 'BARBARA', 'steve.zhang@bbrsh.com': 'steve.zhang@bbrsh.com',
}


def translate(value):
    # Preserve chapter and figure numbers, but fail if any display copy is missing.
    prefix = re.match(r'^(\d+\s+(?:/\s+)?)', value)
    if prefix:
        return prefix[0] + COPY[value[prefix.end():]]
    return COPY[value]
// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 设置星座选择功能
    setupZodiacSelection();
    
    // 获取运势按钮事件
    document.getElementById('get-fortune').addEventListener('click', getDailyFortune);
});

// 设置星座选择功能
function setupZodiacSelection() {
    const zodiacButtons = document.querySelectorAll('#zodiac-grid .zodiac-button');
    const zodiacInput = document.getElementById('zodiac-input');
    
    zodiacButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除之前的选择状态
            zodiacButtons.forEach(btn => btn.classList.remove('selected'));
            
            // 添加当前选择状态
            this.classList.add('selected');
            
            // 更新隐藏输入框的值
            zodiacInput.value = this.getAttribute('data-value');
        });
    });
}

// 获取每日运势
function getDailyFortune() {
    const zodiac = document.getElementById('zodiac-input').value;
    
    if (!zodiac) {
        alert('请选择一个星座');
        return;
    }
    
    // 显示加载状态
    const getFortuneBtn = document.getElementById('get-fortune');
    const originalText = getFortuneBtn.textContent;
    getFortuneBtn.textContent = '加载中...';
    getFortuneBtn.disabled = true;
    
    // 模拟API请求延迟
    setTimeout(() => {
        // 生成星座运势数据
        const fortune = generateFortune(zodiac);
        
        // 显示运势结果
        displayFortune(zodiac, fortune);
        
        // 恢复按钮状态
        getFortuneBtn.textContent = originalText;
        getFortuneBtn.disabled = false;
    }, 800);
}

// 生成星座运势数据
function generateFortune(zodiac) {
    // 随机生成整体评星（1-5星）
    const overallRating = Math.floor(Math.random() * 5) + 1;
    const stars = '★'.repeat(overallRating) + '☆'.repeat(5 - overallRating);
    
    // 获取幸运颜色
    const luckyColors = {
        '白羊座': ['红色', '橙色', '金色'],
        '金牛座': ['绿色', '粉色', '米色'],
        '双子座': ['黄色', '银色', '浅绿色'],
        '巨蟹座': ['白色', '银色', '海蓝色'],
        '狮子座': ['橙色', '金色', '深红色'],
        '处女座': ['灰色', '棕色', '深蓝色'],
        '天秤座': ['粉色', '蓝色', '淡紫色'],
        '天蝎座': ['深红色', '黑色', '深紫色'],
        '射手座': ['紫色', '蓝色', '亮黄色'],
        '摩羯座': ['棕色', '黑色', '深灰色'],
        '水瓶座': ['蓝色', '银色', '亮绿色'],
        '双鱼座': ['海绿色', '紫色', '淡粉色']
    };
    
    const luckyColor = luckyColors[zodiac] ? 
        luckyColors[zodiac][Math.floor(Math.random() * luckyColors[zodiac].length)] : 
        '未知颜色';
    
    // 获取幸运数字
    const luckyNumber = Math.floor(Math.random() * 10) + 1;
    
    // 获取宜忌事项
    const dailyAdvice = {
        '白羊座': {
            'do': ['主动出击', '开展新项目', '运动健身', '表达想法'],
            'avoid': ['冲动消费', '与人争执', '拖延任务', '情绪化决策']
        },
        '金牛座': {
            'do': ['理财规划', '享受美食', '整理收纳', '稳定工作'],
            'avoid': ['频繁变动', '过度消费', '急躁情绪', '冒险投资']
        },
        '双子座': {
            'do': ['沟通交流', '学习新知', '社交活动', '多任务处理'],
            'avoid': ['言多必失', '三心二意', '轻率决定', '信息过载']
        },
        '巨蟹座': {
            'do': ['家庭聚会', '情感交流', '烹饪美食', '关注健康'],
            'avoid': ['情绪化', '过度敏感', '封闭自己', '饮食不规律']
        },
        '狮子座': {
            'do': ['展现才华', '领导团队', '创意发挥', '社交表演'],
            'avoid': ['自大傲慢', '独断专行', '虚荣心', '忽视他人感受']
        },
        '处女座': {
            'do': ['精细工作', '健康管理', '制定计划', '学习技能'],
            'avoid': ['过分挑剔', '完美主义', '焦虑情绪', '过度劳累']
        },
        '天秤座': {
            'do': ['美学创作', '人际交往', '平衡协调', '艺术欣赏'],
            'avoid': ['犹豫不决', '过度妥协', '表面功夫', '逃避选择']
        },
        '天蝎座': {
            'do': ['深度思考', '调查研究', '情感专一', '探索未知'],
            'avoid': ['猜疑嫉妒', '报复心理', '过度保密', '极端情绪']
        },
        '射手座': {
            'do': ['旅行探索', '哲学思考', '扩展视野', '自由活动'],
            'avoid': ['粗心大意', '承诺过多', '缺乏耐心', '不负责任']
        },
        '摩羯座': {
            'do': ['职业规划', '长期投资', '目标执行', '稳扎稳打'],
            'avoid': ['过于严肃', '拒绝变化', '压力过大', '忽视健康']
        },
        '水瓶座': {
            'do': ['创新发明', '公益事业', '独立思考', '科技探索'],
            'avoid': ['特立独行', '忽视情感', '固执己见', '脱离现实']
        },
        '双鱼座': {
            'do': ['艺术创作', '心灵疗愈', '梦想规划', '同理心交流'],
            'avoid': ['逃避现实', '感情用事', '缺乏主见', '情绪泛滥']
        }
    };
    
    const advice = dailyAdvice[zodiac] || dailyAdvice['白羊座'];
    const doSuggestions = advice['do'].sort(() => 0.5 - Math.random()).slice(0, 2).join(', ');
    const avoidSuggestions = advice['avoid'].sort(() => 0.5 - Math.random()).slice(0, 1).join(', ');
    
    // 生成运势描述
    const descriptions = {
        '白羊座': '今日能量充沛，适合主动出击，但需注意避免冲动决策',
        '金牛座': '今日财运平稳，适合理财规划，注意保持情绪稳定',
        '双子座': '今日沟通运佳，适合学习交流，但需专注完成任务',
        '巨蟹座': '今日情感丰富，适合家庭时光，注意情绪管理',
        '狮子座': '今日魅力四射，适合展现才华，但需避免过于强势',
        '处女座': '今日细致入微，适合处理细节工作，注意劳逸结合',
        '天秤座': '今日人缘佳，适合社交活动，注意决策果断',
        '天蝎座': '今日洞察力强，适合深度思考，注意控制情绪',
        '射手座': '今日自由洒脱，适合探索新领域，注意安全',
        '摩羯座': '今日目标明确，适合执行计划，注意适当放松',
        '水瓶座': '今日创意无限，适合创新思考，注意人际关系',
        '双鱼座': '今日感性丰富，适合艺术创作，注意现实考量'
    };
    
    const description = descriptions[zodiac] || `${zodiac}今日运势解析`;
    
    // 生成各方面运势
    const loveFortune = generateAspectFortune('love', zodiac);
    const careerFortune = generateAspectFortune('career', zodiac);
    const wealthFortune = generateAspectFortune('wealth', zodiac);
    const healthFortune = generateAspectFortune('health', zodiac);
    
    return {
        overall: {
            rating: overallRating,
            stars: stars,
            description: description
        },
        love: loveFortune,
        career: careerFortune,
        wealth: wealthFortune,
        health: healthFortune,
        lucky: {
            color: luckyColor,
            number: luckyNumber
        },
        advice: {
            do: doSuggestions,
            avoid: avoidSuggestions
        }
    };
}

// 生成特定方面运势
function generateAspectFortune(aspect, zodiac) {
    const ratings = ['很差', '较差', '一般', '较好', '很好'];
    const rating = ratings[Math.floor(Math.random() * ratings.length)];
    
    const descriptions = {
        'love': {
            '很差': '情感波折较大，需要耐心沟通',
            '较差': '情感状态不稳定，需自我调整',
            '一般': '情感平稳，保持现状为宜',
            '较好': '情感和谐，适合深入交流',
            '很好': '桃花运旺，感情生活丰富'
        },
        'career': {
            '很差': '工作压力大，需调整策略',
            '较差': '事业发展缓慢，需积蓄力量',
            '一般': '工作平稳，按部就班即可',
            '较好': '职场运势上升，适合展现能力',
            '很好': '事业运佳，有机会获得突破'
        },
        'wealth': {
            '很差': '财务状况紧张，需谨慎理财',
            '较差': '财运一般，避免高风险投资',
            '一般': '财务平稳，合理规划开支',
            '较好': '财运不错，可适当投资',
            '很好': '财运亨通，投资收益可观'
        },
        'health': {
            '很差': '身体状态不佳，需及时就医',
            '较差': '健康状况需关注，注意休息',
            '一般': '身体健康状况一般，注意保养',
            '较好': '身体状态不错，继续保持',
            '很好': '身体健康，精力充沛'
        }
    };
    
    // 根据星座和运势方面，生成具体建议
    const adviceDescriptions = {
        '白羊座': {
            'love': '白羊座今日爱情运势充满活力，但需注意不要过于急躁',
            'career': '白羊座今日事业运佳，适合积极主动表现',
            'wealth': '白羊座今日财运平稳，适合大胆投资',
            'health': '白羊座今日健康运佳，适合运动健身'
        },
        '金牛座': {
            'love': '金牛座今日情感稳定，适合深造感情',
            'career': '金牛座今日事业运平稳，适合稳健发展',
            'wealth': '金牛座今日财运旺，适合理财规划',
            'health': '金牛座今日健康运势一般，注意饮食'
        },
        '双子座': {
            'love': '双子座今日感情运势多变，需沟通理解',
            'career': '双子座今日职场运佳，适合多线发展',
            'wealth': '双子座今日财运平稳，注意理性消费',
            'health': '双子座今日健康运势一般，注意劳逸结合'
        },
        '巨蟹座': {
            'love': '巨蟹座今日情感丰富，适合温馨时光',
            'career': '巨蟹座今日事业运平稳，注意情绪管理',
            'wealth': '巨蟹座今日财运一般，适合稳健理财',
            'health': '巨蟹座今日健康运佳，注意情绪'
        },
        '狮子座': {
            'love': '狮子座今日魅力四射，桃花运旺',
            'career': '狮子座今日职场运佳，适合领导角色',
            'wealth': '狮子座今日财运不错，适合投资',
            'health': '狮子座今日精力充沛，注意适度'
        },
        '处女座': {
            'love': '处女座今日感情细腻，适合深入交流',
            'career': '处女座今日事业运佳，适合精细工作',
            'wealth': '处女座今日财运平稳，注意理财',
            'health': '处女座今日健康运一般，注意保健'
        },
        '天秤座': {
            'love': '天秤座今日人缘佳，感情和谐',
            'career': '天秤座今日职场运佳，适合协调工作',
            'wealth': '天秤座今日财运平稳，避免冲动消费',
            'health': '天秤座今日健康运佳，注意平衡'
        },
        '天蝎座': {
            'love': '天蝎座今日情感深沉，适合深度交流',
            'career': '天蝎座今日职场运佳，适合深度工作',
            'wealth': '天蝎座今日财运一般，注意保守',
            'health': '天蝎座今日健康运一般，注意情绪'
        },
        '射手座': {
            'love': '射手座今日感情自由，适合拓展社交',
            'career': '射手座今日事业运佳，适合探索新领域',
            'wealth': '射手座今日财运平稳，注意理性',
            'health': '射手座今日健康运佳，适合运动'
        },
        '摩羯座': {
            'love': '摩羯座今日感情务实，适合长远规划',
            'career': '摩羯座今日事业运旺，适合目标执行',
            'wealth': '摩羯座今日财运佳，适合长期投资',
            'health': '摩羯座今日健康运一般，注意劳逸'
        },
        '水瓶座': {
            'love': '水瓶座今日感情创新，适合独特交流',
            'career': '水瓶座今日职场运佳，适合创新思维',
            'wealth': '水瓶座今日财运一般，注意理性',
            'health': '水瓶座今日健康运佳，注意心态'
        },
        '双鱼座': {
            'love': '双鱼座今日情感丰富，适合浪漫时光',
            'career': '双鱼座今日事业运一般，注意现实',
            'wealth': '双鱼座今日财运平稳，注意理财',
            'health': '双鱼座今日健康运佳，注意情绪'
        }
    };
    
    const aspectDescription = adviceDescriptions[zodiac] && adviceDescriptions[zodiac][aspect] ?
        adviceDescriptions[zodiac][aspect] : 
        `${zodiac}今日${aspect === 'love' ? '爱情' : aspect === 'career' ? '事业' : aspect === 'wealth' ? '财富' : '健康'}运势`;
    
    return {
        rating: rating,
        description: aspectDescription
    };
}

// 显示运势结果
function displayFortune(zodiac, fortune) {
    document.getElementById('zodiac-name').textContent = `${zodiac}运势`;
    document.getElementById('fortune-date').textContent = new Date().toISOString().split('T')[0];
    
    // 处理运势数据
    const data = fortune;
    
    document.getElementById('overall-stars').textContent = data.overall.stars;
    document.getElementById('overall-desc').textContent = data.overall.description;
    
    document.getElementById('love-fortune').textContent = data.love.description;
    document.getElementById('career-fortune').textContent = data.career.description;
    document.getElementById('wealth-fortune').textContent = data.wealth.description;
    document.getElementById('health-fortune').textContent = data.health.description;
    
    document.getElementById('lucky-color').textContent = data.lucky.color;
    document.getElementById('lucky-number').textContent = data.lucky.number;
    
    document.getElementById('do-advice').textContent = data.advice.do;
    document.getElementById('avoid-advice').textContent = data.advice.avoid;
    
    // 显示结果区域
    document.getElementById('fortune-result').classList.remove('hidden');
    
    // 滚动到结果区域
    document.getElementById('fortune-result').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// 一些工具函数
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.getFullYear() + '年' + (date.getMonth() + 1) + '月' + date.getDate() + '日';
}
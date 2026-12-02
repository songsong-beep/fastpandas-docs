// 全局状态
let currentQuestion = 0;
let answers = {};
let scores = {
    wisdom: 0,
    logic: 0,
    emotion: 0,
    freedom: 0,
    courage: 0,
    action: 0,
    discipline: 0,
    introspection: 0,
    balance: 0,
    social: 0,
    pragmatism: 0,
    leadership: 0
};

// 页面切换
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// 开始测试
function startTest() {
    currentQuestion = 0;
    answers = {};
    scores = {
        wisdom: 0,
        logic: 0,
        emotion: 0,
        freedom: 0,
        courage: 0,
        action: 0,
        discipline: 0,
        introspection: 0,
        balance: 0,
        social: 0,
        pragmatism: 0,
        leadership: 0
    };
    showPage('questionpage');
    loadQuestion();
}

// 加载题目
function loadQuestion() {
    const question = questions[currentQuestion];
    
    // 更新进度
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = `${currentQuestion + 1}/${questions.length}`;
    
    // 更新题目
    document.getElementById('questionNumber').textContent = `第${currentQuestion + 1}题`;
    document.getElementById('questionText').textContent = question.text;
    
    // 生成选项
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option.text;
        
        // 如果已经选择过，恢复选中状态
        if (answers[currentQuestion] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionDiv.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    // 更新按钮状态
    document.getElementById('prevBtn').disabled = currentQuestion === 0;
    document.getElementById('nextBtn').disabled = answers[currentQuestion] === undefined;
}

// 选择选项
function selectOption(optionIndex) {
    answers[currentQuestion] = optionIndex;
    
    // 更新UI
    document.querySelectorAll('.option').forEach((opt, idx) => {
        if (idx === optionIndex) {
            opt.classList.add('selected');
        } else {
            opt.classList.remove('selected');
        }
    });
    
    // 启用下一题按钮
    document.getElementById('nextBtn').disabled = false;
    
    // 自动跳转到下一题（延迟300ms以显示选中效果）
    setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
            nextQuestion();
        } else {
            // 最后一题，延迟后自动跳转到结果页
            setTimeout(showResult, 500);
        }
    }, 300);
}

// 上一题
function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// 下一题
function nextQuestion() {
    if (currentQuestion < questions.length - 1 && answers[currentQuestion] !== undefined) {
        currentQuestion++;
        loadQuestion();
    } else if (currentQuestion === questions.length - 1 && answers[currentQuestion] !== undefined) {
        showResult();
    }
}

// 计算分数并显示结果
function showResult() {
    // 重置分数
    for (let key in scores) {
        scores[key] = 0;
    }
    
    // 计算各维度得分
    questions.forEach((question, qIndex) => {
        const answerIndex = answers[qIndex];
        if (answerIndex !== undefined) {
            const selectedOption = question.options[answerIndex];
            for (let dimension in selectedOption.scores) {
                scores[dimension] += selectedOption.scores[dimension];
            }
        }
    });
    
    // 标准化分数到0-100
    const maxPossibleScore = questions.length * 2; // 假设每题最多2分
    for (let key in scores) {
        scores[key] = Math.round((scores[key] / maxPossibleScore) * 100);
    }
    
    // 获取匹配的历史人物
    const result = calculateResult(scores);
    
    // 显示结果
    document.getElementById('resultName').textContent = result.name;
    document.getElementById('resultTagline').textContent = result.tagline;
    document.getElementById('resultTraits').textContent = result.traits;
    document.getElementById('resultReason').textContent = result.reason;
    document.getElementById('resultAdvantage').textContent = result.advantage;
    document.getElementById('resultEaster').textContent = result.easter;
    
    // 生成维度图表
    const dimensionNames = {
        wisdom: '智慧',
        logic: '理性',
        emotion: '情感',
        freedom: '自由',
        courage: '勇气',
        action: '行动',
        discipline: '自律',
        introspection: '内省',
        balance: '平衡',
        social: '社交',
        pragmatism: '务实',
        leadership: '领导'
    };
    
    const chartContainer = document.getElementById('dimensionChart');
    chartContainer.innerHTML = '';
    
    // 显示得分最高的前6个维度
    const sortedDimensions = Object.entries(scores)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6);
    
    sortedDimensions.forEach(([dimension, score]) => {
        const item = document.createElement('div');
        item.className = 'dimension-item';
        
        const label = document.createElement('div');
        label.className = 'dimension-label';
        label.innerHTML = `<span>${dimensionNames[dimension]}</span><span>${score}%</span>`;
        
        const bar = document.createElement('div');
        bar.className = 'dimension-bar';
        
        const fill = document.createElement('div');
        fill.className = 'dimension-bar-fill';
        
        item.appendChild(label);
        item.appendChild(bar);
        bar.appendChild(fill);
        chartContainer.appendChild(item);
        
        // 动画效果
        setTimeout(() => {
            fill.style.width = score + '%';
        }, 100);
    });
    
    showPage('resultpage');
}

// 重新测试
function restartTest() {
    startTest();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    // 添加键盘支持
    document.addEventListener('keydown', (e) => {
        if (document.getElementById('questionpage').classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                prevQuestion();
            } else if (e.key === 'ArrowRight') {
                nextQuestion();
            } else if (e.key >= '1' && e.key <= '4') {
                const index = parseInt(e.key) - 1;
                if (index < questions[currentQuestion].options.length) {
                    selectOption(index);
                }
            }
        }
    });
});

// 答案库 - 来自经典"答案之书"的启发
const answers = [
    "是的，绝对是。",
    "当然可以。",
    "不要怀疑。",
    "毫无疑问。",
    "你可以信赖它。",
    "我认为是肯定的。",
    "看起来不错。",
    "是的。",
    "迹象指向是的。",
    "回复朦胧，请再试一次。",
    "稍后再问。",
    "现在最好不告诉你。",
    "现在还不能预测。",
    "集中精神再问一次。",
    "不要指望它。",
    "我的回答是否定的。",
    "我的消息说不。",
    "前景不妙。",
    "非常可疑。",
    "一切皆有可能。",
    "时机未到。",
    "耐心等待。",
    "相信你的直觉。",
    "保持乐观。",
    "勇敢前进。",
    "命运会眷顾你。",
    "顺其自然。",
    "听从内心的声音。",
    "机会就在眼前。",
    "需要更多努力。",
    "答案在你心中。",
    "为什么不呢？",
    "值得一试。",
    "现在就行动。",
    "再等等看。",
    "相信自己。",
    "保持信念。",
    "未来会告诉你。",
    "放手去做。",
    "这是注定的。",
    "谨慎行事。",
    "大胆尝试。",
    "顺应变化。",
    "保持希望。",
    "一切都会好起来。",
    "障碍即是道路。",
    "把握当下。",
    "坚持到底。",
    "改变正在发生。",
    "你已经知道答案了。"
];

// 获取DOM元素
const readyBtn = document.getElementById('readyBtn');
const colorBtns = document.querySelectorAll('.color-btn');
const instruction = document.querySelector('.instruction');
const answerDisplay = document.querySelector('.answer-display');
const answerText = document.querySelector('.answer-text');
const cakeContainer = document.querySelector('.cake-container');

// 当前状态
let isAnswerShown = false;

// 颜色主题切换
function changeTheme(color) {
    // 更新body的data-theme属性
    document.body.setAttribute('data-theme', color);

    // 更新所有颜色按钮的active状态
    colorBtns.forEach(btn => {
        if (btn.getAttribute('data-color') === color) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // 添加主题切换动画
    cakeContainer.style.animation = 'none';
    setTimeout(() => {
        cakeContainer.style.animation = 'floatIn 0.5s ease-out';
    }, 10);
}

// 为所有颜色按钮添加点击事件
colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const color = btn.getAttribute('data-color');
        changeTheme(color);
    });
});

// 获取随机答案
function getRandomAnswer() {
    const randomIndex = Math.floor(Math.random() * answers.length);
    return answers[randomIndex];
}

// 显示答案
function showAnswer() {
    if (isAnswerShown) {
        // 如果已经显示答案，重置状态
        resetAnswer();
        return;
    }

    // 添加按钮点击动画
    readyBtn.classList.add('clicked');
    setTimeout(() => {
        readyBtn.classList.remove('clicked');
    }, 500);

    // 获取随机答案
    const answer = getRandomAnswer();
    answerText.textContent = answer;

    // 隐藏提示文字，显示答案
    instruction.style.display = 'none';
    answerDisplay.classList.remove('hidden');

    // 更新按钮文字
    readyBtn.querySelector('.btn-text').textContent = '再问一次';

    isAnswerShown = true;
}

// 重置答案显示
function resetAnswer() {
    // 添加淡出动画
    answerDisplay.style.animation = 'none';

    setTimeout(() => {
        // 隐藏答案，显示提示文字
        answerDisplay.classList.add('hidden');
        instruction.style.display = 'block';

        // 更新按钮文字
        readyBtn.querySelector('.btn-text').textContent = 'READY';

        isAnswerShown = false;

        // 恢复动画
        setTimeout(() => {
            answerDisplay.style.animation = '';
        }, 10);
    }, 200);
}

// Ready按钮点击事件
readyBtn.addEventListener('click', showAnswer);

// 键盘事件支持
document.addEventListener('keydown', (event) => {
    // 按空格键或回车键触发
    if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        showAnswer();
    }
    // 按ESC键重置
    if (event.key === 'Escape' && isAnswerShown) {
        resetAnswer();
    }
    // 数字键1-4切换主题
    const themeMap = {
        '1': 'pink',
        '2': 'blue',
        '3': 'yellow',
        '4': 'green'
    };
    if (themeMap[event.key]) {
        changeTheme(themeMap[event.key]);
    }
});

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', () => {
    // 默认激活粉色主题
    changeTheme('pink');

    // 添加一些动态效果
    setTimeout(() => {
        cakeContainer.style.transform = 'scale(1)';
    }, 100);
});

// 添加蛋糕点击事件（可选功能）
cakeContainer.addEventListener('click', (event) => {
    // 如果点击的是蛋糕区域本身，也可以触发答案显示
    if (event.target === cakeContainer ||
        event.target.closest('.cake-filling')) {
        showAnswer();
    }
});

// 添加一些趣味互动效果
let clickCount = 0;
const easterEggAnswers = [
    "你发现了一个秘密！",
    "继续探索吧~",
    "命运喜欢有趣的人",
    "你很特别！"
];

document.addEventListener('click', (event) => {
    clickCount++;

    // 每点击50次触发一个小彩蛋
    if (clickCount === 50) {
        const originalAnswer = answerText.textContent;
        answerText.textContent = easterEggAnswers[Math.floor(Math.random() * easterEggAnswers.length)];

        setTimeout(() => {
            if (isAnswerShown) {
                answerText.textContent = originalAnswer;
            }
        }, 2000);

        clickCount = 0;
    }
});

// 添加触摸设备支持
let touchStartTime = 0;
cakeContainer.addEventListener('touchstart', () => {
    touchStartTime = Date.now();
});

cakeContainer.addEventListener('touchend', (event) => {
    const touchDuration = Date.now() - touchStartTime;
    // 长按2秒切换到随机主题
    if (touchDuration > 2000) {
        const themes = ['pink', 'blue', 'yellow', 'green'];
        const randomTheme = themes[Math.floor(Math.random() * themes.length)];
        changeTheme(randomTheme);

        // 阻止触发其他事件
        event.preventDefault();
    }
});

// 添加平滑的颜色过渡
document.body.style.transition = 'background 0.5s ease';

// 导出功能（用于可能的扩展）
window.AnswerBook = {
    getAnswer: getRandomAnswer,
    changeTheme: changeTheme,
    reset: resetAnswer,
    answers: answers
};

console.log('🎂 答案之书已准备就绪！');
console.log('💡 提示：');
console.log('  - 点击 READY 按钮获取答案');
console.log('  - 点击颜色按钮切换主题');
console.log('  - 按空格键或回车键快速获取答案');
console.log('  - 按数字键 1-4 快速切换主题');
console.log('  - 按 ESC 键重置');

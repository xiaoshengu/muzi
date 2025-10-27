// server/web/src/utils/titlechange.js

// 保存原始标题
const originalTitle = document.title;
// 失去焦点时的标题
const inactiveTitle = '快回来呀！有新消息~';

// 监听可见性变化事件
document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'hidden') {
    document.title = inactiveTitle;
    } else {
    document.title = originalTitle;
    }
});
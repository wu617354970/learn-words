/**
 * @file stroke.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 田字格展示和笔顺播放，以及手写画板
 * @updateTime 2026-12-29
 */

(function (root) {
  let writer = null;

  /**
   * 在指定容器中显示汉字
   */
  function showChar(containerId, charText) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    if (!root.HanziWriter) {
      container.textContent = charText;
      container.style.fontSize = '120px';
      container.style.lineHeight = '280px';
      container.style.textAlign = 'center';
      return;
    }
    writer = root.HanziWriter.create(container, charText, {
      width: container.clientWidth || 280,
      height: container.clientHeight || 280,
      padding: 12,
      showOutline: true,
      strokeColor: '#2b2416',
      outlineColor: '#d8c49a',
      /*
       * 默认绘制速度是 1，笔画间隔 1000 毫秒，起笔淡入 400 毫秒。
       * 这里把这三项都提到原来的 2 倍速，认字和复习共用同一套播放。
       */
      strokeAnimationSpeed: 2,
      delayBetweenStrokes: 500,
      strokeFadeDuration: 200,
      charDataLoader: function (char, onComplete) {
        fetch(
          window.location.pathname.replace(/[^/]*$/, '') +
            'node_modules/hanzi-writer-data/' +
            encodeURIComponent(char) +
            '.json'
        )
          .then(function (response) {
            if (!response.ok) {
              throw new Error('missing stroke data');
            }
            return response.json();
          })
          .then(onComplete)
          .catch(function () {
            container.textContent = char;
            container.style.fontSize = '120px';
            container.style.lineHeight = (container.clientHeight || 280) + 'px';
            container.style.textAlign = 'center';
            root.FD_STORE.showNotice('这个字暂时没有笔顺');
          });
      }
    });
  }

  /**
   * 播放当前汉字笔顺
   */
  function animateStroke() {
    if (!writer) {
      root.FD_STORE.showNotice('这个字暂时没有笔顺');
      return;
    }
    writer.animateCharacter({
      onComplete: function () {}
    });
  }

  /**
   * 绑定 canvas 手写
   */
  function bindCanvas(canvas) {
    const context = canvas.getContext('2d');
    let drawing = false;

    function getPoint(event) {
      const rect = canvas.getBoundingClientRect();
      const source = event.touches ? event.touches[0] : event;
      return {
        x: ((source.clientX - rect.left) / rect.width) * canvas.width,
        y: ((source.clientY - rect.top) / rect.height) * canvas.height
      };
    }

    function start(event) {
      event.preventDefault();
      drawing = true;
      const point = getPoint(event);
      context.beginPath();
      context.moveTo(point.x, point.y);
    }

    function move(event) {
      if (!drawing) {
        return;
      }
      event.preventDefault();
      const point = getPoint(event);
      context.lineWidth = 8;
      context.lineCap = 'round';
      context.strokeStyle = '#2b2416';
      context.lineTo(point.x, point.y);
      context.stroke();
    }

    function end() {
      drawing = false;
    }

    canvas.addEventListener('mousedown', start);
    canvas.addEventListener('mousemove', move);
    canvas.addEventListener('mouseup', end);
    canvas.addEventListener('mouseleave', end);
    canvas.addEventListener('touchstart', start, { passive: false });
    canvas.addEventListener('touchmove', move, { passive: false });
    canvas.addEventListener('touchend', end);

    return {
      clear: function () {
        context.clearRect(0, 0, canvas.width, canvas.height);
      },
      toImage: function () {
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = canvas.width;
        exportCanvas.height = canvas.height;
        const exportContext = exportCanvas.getContext('2d');
        exportContext.fillStyle = '#ffffff';
        exportContext.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
        exportContext.drawImage(canvas, 0, 0);
        return exportCanvas.toDataURL('image/png');
      }
    };
  }

  root.FD_STROKE = {
    showChar: showChar,
    animateStroke: animateStroke,
    bindCanvas: bindCanvas
  };
})(window);

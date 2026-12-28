/**
 * @file ocr.js
 * @version 1.0.0
 * @author wuwg <wuwg@thunisoft.com>
 * @createTime 2026-12-28
 * @copyright thunisoft fd
 * @see [jsDoc中文文档]{@link http://www.dba.cn/book/jsdoc/JSDOCKuaiBiaoQianBLOCKTAGS/CONSTRUCTS.html}
 * @description 调用腾讯云通用手写体识别
 * @updateTime 2026-12-28
 */

const tencentcloud = require('tencentcloud-sdk-nodejs');

const OcrClient = tencentcloud.ocr.v20181119.Client;

/**
 * 判断是否已配置密钥
 */
function hasTencentConfig(tencentConfig) {
  return Boolean(tencentConfig && tencentConfig.secretId && tencentConfig.secretKey);
}

/**
 * 识别 canvas 图片中的手写汉字
 */
async function recognizeHandwriting(tencentConfig, imageBase64) {
  if (!hasTencentConfig(tencentConfig)) {
    return {
      ok: false,
      fallback: true,
      message: '尚未配置腾讯云密钥，请家长直接判断对错'
    };
  }

  const client = new OcrClient({
    credential: {
      secretId: tencentConfig.secretId,
      secretKey: tencentConfig.secretKey
    },
    region: tencentConfig.region || 'ap-guangzhou',
    profile: {
      httpProfile: {
        endpoint: 'ocr.tencentcloudapi.com'
      }
    }
  });

  const pureBase64 = String(imageBase64 || '').replace(/^data:image\/\w+;base64,/, '');
  const result = await client.GeneralHandwritingOCR({
    ImageBase64: pureBase64,
    Scene: 'only_hw',
    EnableDetectText: false
  });
  const detections = result.TextDetections || [];
  const text = detections
    .map(function (item) {
      return item.DetectedText || '';
    })
    .join('');

  return {
    ok: true,
    fallback: false,
    text: text,
    raw: detections
  };
}

module.exports = {
  hasTencentConfig: hasTencentConfig,
  recognizeHandwriting: recognizeHandwriting
};

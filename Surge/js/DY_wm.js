const body = $response.body;
if (typeof body === "string" && body.indexOf("</head>") !== -1) {
  $done({ body: body.replace("</head>", "<style>.van-watermark,.van-watermark--full{display:none!important}div[style*=\"999999\"]{display:none!important}div[style*=\"data:image\"]{display:none!important}</style></head>") });
} else if (typeof body === "string" && (body.indexOf("rgba(0, 0, 0, .15)") !== -1 || body.indexOf("rgba(0,0,0,.15)") !== -1)) {
  $done({ body: body.replace(/rgba\(0, 0, 0, \.15\)/g, "rgba(0, 0, 0, 0)").replace(/rgba\(0,0,0,\.15\)/g, "rgba(0,0,0,0)") });
} else {
  $done({});
}

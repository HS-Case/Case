const body = $response.body;
if (typeof body === "string" && body.indexOf("</head>") !== -1) {
  $done({ body: body.replace("</head>", "<style>.van-watermark,.van-watermark--full{display:none!important}div[style*=\"999999\"]{display:none!important}</style></head>") });
} else {
  $done({});
}

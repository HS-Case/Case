const body = $response.body;
if (typeof body === "string" && body.indexOf("</head>") !== -1) {
  $done({ body: body.replace("</head>", "<style>.watermark-container{display:none!important}</style></head>") });
} else {
  $done({});
}

const args = {
  splash: true,
  homeEntry: true,
  homeHotel: true,
  homeBrand: true,
  homeRecommend: true,
  homeCarousel: true,
  homeFooter: true,
  planet: true,
  memberTask: true,
  memberPointMall: true,
  memberPointEntry: true,
  memberPointExchange: true
};
if (typeof $argument === 'string') {
  $argument.split('&').forEach((pair) => {
    const index = pair.indexOf('=');
    if (index < 0) return;
    const name = pair.slice(0, index).trim();
    const value = pair.slice(index + 1).trim().toLowerCase();
    if (Object.prototype.hasOwnProperty.call(args, name) && value.indexOf('{{{') !== 0) {
      args[name] = !(value === 'false' || value === '0' || value === 'off' || value === 'no');
    }
  });
}

const body = $response.body;
let result = body;
try {
  if ($request.url.indexOf('/atourlife/activity/appLaunch') !== -1) {
    if (args.splash) {
      result = '{}';
      console.log('亚朵开屏广告已移除');
    }
  } else if ($request.url.indexOf('h5mall.yaduo.com/pages/mallIndex/index') !== -1 ||
             $request.url.indexOf('ack-frontend-oss.yaduo.com/static-all/atour-planet-h5/') !== -1) {
    if (args.planet) {
      result = ' ';
      console.log('亚朵星球页面内容已移除');
    }
  } else if ($request.url.indexOf('/chain/homeChainPriceDetail') !== -1) {
    if (args.homeHotel) {
      result = JSON.stringify({ result: null, retcode: 0, retmsg: '操作成功' });
      console.log('亚朵首页推荐酒店已移除');
    }
  } else if ($request.url.indexOf('/member/queryMarketingDataV2') !== -1) {
    const data = JSON.parse(body);
    if (data && data.result) {
      if (args.memberTask) data.result.memberTaskList = null;
      if (args.memberPointMall) data.result.pointMallCard = null;
      if (args.memberPointExchange) data.result.pointExchangeCard = null;
      result = JSON.stringify(data);
      if (args.memberTask || args.memberPointMall || args.memberPointExchange) {
        console.log('亚朵会员任务中心、积分商城与积分换房已移除');
      }
    }
  } else if ($request.url.indexOf('/member/queryCommonFunctionEntries') !== -1) {
    if (args.memberPointEntry) {
      const data = JSON.parse(body);
      if (data && data.result) {
        ['allEntries', 'defaultEntries'].forEach((key) => {
          if (Array.isArray(data.result[key])) {
            data.result[key] = data.result[key].filter((item) => item && item.showName !== '积分商城' && item.code !== 'pointsMall');
          }
        });
        result = JSON.stringify(data);
        console.log('亚朵会员积分商城入口已移除');
      }
    }
  } else if ($request.url.indexOf('/api/hotel/home/recommend') !== -1) {
    const data = JSON.parse(body);
    if (data && data.data) {
      if (args.homeRecommend && Array.isArray(data.data.recommendList)) data.data.recommendList = [];
      if (args.homeCarousel && Array.isArray(data.data.bannerInfos)) data.data.bannerInfos = [];
      if (args.homeFooter && Array.isArray(data.data.bottomResources)) data.data.bottomResources = [];
      result = JSON.stringify(data);
      if (args.homeRecommend || args.homeCarousel || args.homeFooter) {
        console.log('亚朵首页推荐更多与底部页脚已移除');
      }
    }
  } else {
    const data = JSON.parse(body);
    if (data && data.data) {
      const list = data.data.businessModuleDataList;
      if (args.homeEntry && Array.isArray(list)) {
        data.data.businessModuleDataList = [];
        console.log('亚朵首页入口已全部移除，共 ' + list.length + ' 项');
      }
      if (args.homeBrand && Array.isArray(data.data.atourBrandInfoList)) {
        data.data.atourBrandInfoList = [];
        console.log('亚朵首页亚朵品牌已移除');
      }
      if (args.homeCarousel) {
        if (Array.isArray(data.data.homeMarkingBanners)) data.data.homeMarkingBanners = [];
        if (Array.isArray(data.data.bannerInfoList)) data.data.bannerInfoList = [];
        console.log('亚朵首页营销轮播已移除');
      }
    }
    result = JSON.stringify(data);
  }
} catch (error) {
  console.log('亚朵净化处理失败：' + error);
}
$done({ body: result });

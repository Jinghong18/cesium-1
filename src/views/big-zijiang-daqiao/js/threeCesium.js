import {
  Color,
  Cartesian3,
  Ion,
  Viewer,
  Math as CesiumMath,
  PolygonHierarchy,
  ScreenSpaceEventHandler,
  ScreenSpaceEventType,
  Material,
  PolygonGeometry,
  EllipsoidSurfaceAppearance,
  Primitive,
  GeometryInstance,
  EasingFunction,
  // WebMapTileServiceImageryProvider,
  // WebMercatorTilingScheme,
} from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";
Ion.defaultAccessToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI2MGU5YzE0NS03NTJlLTQ3MTAtYmUxZi03ZTNhZTM3ZTVmYTQiLCJpZCI6MzM5MDg5LCJpYXQiOjE3NTcyMzEwOTh9.pJl2hL5UljpAU8rskTQF-QCzQy-cCCiq5z3Ga0ioVv0";
window.CESIUM_BASE_URL = "./CesiumUnminified/";
import water from "@/assets/water.jpg";
import divLabel from "./divLabel.js";

// three
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import TWEEN from "@tweenjs/tween.js";

// 益阳
import yiyang from "./430900_full.json";
let viewer = null;
let layer = null;
let container = null;
const three = {
  scene: null, //场景
  camera: null, //相机
  renderer: null, //渲染
  _3DOBS: [], //放3d模型
  _3DOS: [], //放其他模型
  animation: [],
};
let minWGS84 = null;
let maxWGS84 = null;

// 动画
const TW = {
  rtuA: null, //rtu闪烁动画
  carA: null, //汽车动画
};
const clock = new THREE.Clock();
let mixer = null;

/**
 * 加载地图
 * @param {string} dom dom
 */
function initCesium(dom) {
  container = document.getElementById(dom);
  // const url =
  //   "http://127.0.0.1:9000/bigemap.53xdp1s0/wmts?access_token=pk.eyJ1IjoiY3VzX2NqbHhzdGMwIiwiYSI6IjJwdDI4N2trZ203OWQ1NnljZTlvMDdxaHAiLCJ0Ijo0fQ.n4ksFkhlnENzAM5JfJl5IUGYsgalWeKjjBegUizuqa8";

  // 初始化视图
  viewer = new Viewer(dom, {
    // terrain: Terrain.fromWorldTerrain(), // 3D视图
    useDefaultRenderLoop: false,
    selectionIndicator: false,
    homeButton: false,
    sceneModePicker: false,
    navigationHelpButton: false,
    infoBox: false,
    // navigationHelpButton: false,
    navigationInstructionsInitiallyVisible: false,
    animation: false,
    timeline: false,
    fullscreenButton: false,
    allowTextureFilterAnisotropic: false,
    contextOptions: {
      webgl: {
        alpha: false,
        antialias: true,
        preserveDrawingBuffer: true,
        failIfMajorPerformanceCaveat: false,
        depth: true,
        stencil: false,
        anialias: false,
      },
    },
    targetFrameRate: 60,
    resolutionScale: 0.1,
    orderIndependentTranslucency: true,
    // creditContainer: "hidecredit",
    // imageryProvider: new TileMapServiceImageryProvider({
    //   url,
    //   maximumLevel: 18,
    // }),
    baseLayerPicker: false,
    geocoder: false,
    automaticallyTrackDataSourceClocks: false,
    dataSources: null,
    clock: null,
    // terrainShadows: ShadowMode.DISABLED,
  });
  // const wmtsProvider = new WebMapTileServiceImageryProvider({
  //   url: `https://${url}/{Style}/{TileMatrixSet}/{TileMatrix}/{TileRow}/{TileCol}.png`, // 替换为你的WMTS服务URL
  //   layer: "bigemap", // 替换为你的图层名称
  //   style: "default", // 替换为你需要的样式，如果服务支持多种样式
  //   format: "image/png", // 瓦片格式，通常与WMTS服务提供的格式相匹配
  //   tileMatrixSetID: "EPSG:3857", // 替换为你的瓦片矩阵集ID，这取决于你的WMTS服务
  //   maximumLevel: 17, // 最大层级，根据你的WMTS服务设置
  //   tilingScheme: new WebMercatorTilingScheme(), // 切片方案，通常使用WebMercator（EPSG:3857）
  // });

  // 将天地图层添加到观众实例的影像图层集合中
  // viewer.imageryLayers.addImageryProvider(wmtsProvider);
  // 监听相机变化
  viewer.camera.changed.addEventListener(function () {
    // 获取相机的当前位置和姿态
    var position = viewer.camera.positionCartographic; // 获取相机的经纬度和高度（Cartographic坐标）
    var heading = viewer.camera.heading; // 获取相机的航向角（东向为正）
    var pitch = viewer.camera.pitch; // 获取相机的俯仰角（上为正）
    var roll = viewer.camera.roll; // 获取相机的翻滚角（顺时针为正）
    // 将Cartographic坐标转换为度
    var longitude = CesiumMath.toDegrees(position.longitude);
    var latitude = CesiumMath.toDegrees(position.latitude);
    var height = position.height;
    const data = {
      longitude,
      latitude,
      height,
      heading: CesiumMath.toDegrees(heading),
      pitch: CesiumMath.toDegrees(pitch),
      roll: CesiumMath.toDegrees(roll),
    };
    // 输出结果
    console.log(data);
  });
}
/**
 * 加载多边形
 */
function getPolygonCesium() {
  const coordinates = yiyang.features[0].geometry.coordinates[0][0];
  let oneDimArray = coordinates.reduce(
    (accumulator, currentValue) => accumulator.concat(currentValue),
    []
  );
  viewer.entities.add({
    name: "带洞多边形",
    polygon: {
      hierarchy: {
        positions: Cartesian3.fromDegreesArray([
          18.95225643188005, 62.73080951551332, -165.17867950372013,
          65.92741360417511, 141.3102788609745, -50.05405366097493,
          42.35976771725886, -36.99669059338625,
        ]),
        holes: [
          {
            positions: Cartesian3.fromDegreesArray(oneDimArray),
          },
        ],
      },
      material: Color.BLUE.withAlpha(0.5),
      height: 0,
      extrudedHeight: 0, // 如果需要挤压效果，可以设置非零值
      outline: true, // 显示外边框
      outlineColor: Color.BLACK, // 可选：设置边框颜色
      outlineWidth: 2, // 可选：设置边框宽度
    },
  });
}

/**
 * 飞跃视角
 * @param {*} longitude 经度
 * @param {*} latitude 纬度
 * @param {*} height 高度
 * @param {*} heading 获取相机的航向角（东向为正）
 * @param {*} pitch 获取相机的俯仰角（上为正）
 * @param {*} roll 获取相机的翻滚角（顺时针为正）
 */
function flyToCesium(
  longitude,
  latitude,
  height,
  heading,
  pitch,
  roll,
  duration = 3,
  easing = false
) {
  // 笛卡尔坐标
  let center = Cartesian3.fromDegrees(longitude, latitude, height);
  // 视角飞跃
  viewer.camera.flyTo({
    destination: center,
    orientation: {
      heading: CesiumMath.toRadians(heading),
      pitch: CesiumMath.toRadians(pitch),
      roll: CesiumMath.toRadians(roll),
    },
    duration,
    easingFunction: easing ? EasingFunction.LINEAR_NONE : null, // 线性无缓动
  });
}
/**
 * 点击地图
 * 获取经纬度和地图模型数据
 * @returns
 * threeData 模型数据
 * longitude 经度
 * latitude 纬度
 */
function eventCesiumThree(fun) {
  const data = {
    threeData: null, //模型数据
    longitude: null,
    latitude: null,
  };
  // 地图点击事件
  var handler = new ScreenSpaceEventHandler(viewer.scene.canvas);
  handler.setInputAction(function (e) {
    const { x, y } = e.position;
    // 获取鼠标点击位置的二维坐标
    const mouse = new THREE.Vector2();
    mouse.x = (x / window.innerWidth) * 2 - 1;
    mouse.y = -(y / window.innerHeight) * 2 + 1;
    // 使用射线投射来确定鼠标点击位置是否与物体相交
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, three.camera); // camera 是你场景中的相机对象
    // 计算射线投射的物体相交情况
    const intersects = raycaster.intersectObjects(three.scene.children, true); // scene 是你的场景对象
    // 如果有相交的物体  点击到了模型上面
    if (intersects.length > 0) {
      // 获取第一个相交的物体
      const intersectedObject = getEntirety(intersects[0].object);
      data.threeData = intersectedObject;
      // 根据模型名称 找经纬度。 会设置好模型位置
      // console.log("Clicked object Name:", intersectedObject.data.name);
    } else {
      data.threeData = null;
    }
    // 点击到了地图上面 有效点击 经纬度
    if (viewer.camera.pickEllipsoid(e.position)) {
      // 将屏幕坐标转换为笛卡尔坐标
      var cartesian = viewer.scene.globe.ellipsoid.cartesianToCartographic(
        viewer.camera.pickEllipsoid(e.position)
      );
      data.longitude = CesiumMath.toDegrees(cartesian.longitude);
      data.latitude = CesiumMath.toDegrees(cartesian.latitude);
      console.log("您点击的经纬度", data.longitude, data.latitude);
    } else {
      data.longitude = null;
      data.latitude = null;
    }
    // 执行函数
    fun(data);
  }, ScreenSpaceEventType.LEFT_CLICK);
}
/**
 * 递归 找模型整体 不找平面xx
 */
function getEntirety(data) {
  // 给后期添加的模型 名字命名modalSelf。标识
  if (data.name == "modalSelf") {
    return data;
  } else if (data.parent) {
    // 向上查询
    return getEntirety(data.parent);
  } else {
    console.log("没有点到模型整体");
    return null;
  }
}
/**
 * 显示弹窗
 * @param {array} position  经度,纬度
 * @param {number} height 高度
 * @param {array} offset 偏移
 * @param {string} dom
 */
function showLayerCesium(position, height, offset, dom) {
  // 一个小弹窗 layer
  var val = {
    viewer: viewer,
    position,
    height,
    offset,
    dom: document.getElementById(dom),
  };
  // 初始化弹窗对象
  layer = new divLabel(val);
  // 显示弹窗
  layer.toggleShow(true);
}
/**
 * 隐藏弹窗
 */
function hideLayerCesium() {
  layer.toggleShow(false);
}

/**
 * 初始化场景
 * 型场景定位 基于这个坐标 添加模型 只适用于单模型
 * @param {array} minWGS
 * @param {array} maxWGS
 */
function initThree(minWGS, maxWGS) {
  // 模型场景定位 基于这个坐标 添加模型 只适用于单模型
  minWGS84 = minWGS;
  maxWGS84 = maxWGS;
  let fov = 45;
  let width = window.innerWidth;
  let height = window.innerHeight;
  let aspect = width / height;
  let near = 1;
  let far = 10 * 1000 * 1000;
  three.scene = new THREE.Scene(); //场景
  three.camera = new THREE.PerspectiveCamera(fov, aspect, near, far); //相机
  three.renderer = new THREE.WebGLRenderer({ alpha: true }); //渲染
  let Amlight = new THREE.AmbientLight(0xffffff, 2); //灯光
  three.scene.add(Amlight);
  container.appendChild(three.renderer.domElement);
  mixer = new THREE.AnimationMixer(three.scene);
}
/**
 * 添加GLTF模型
 * @param {string} url 模型地址
 * @param {object} set {} 模型xzy轴的缩放
 * @param {object} position {} 模型xyz轴的移动
 * @param {object} rotation {} 模型xyz轴的旋转
 * @param {object} data {name,id,} 模型其他信息
 * @param {array} minWGS 经纬度
 * @param {array} maxWGS 经纬度
 * @returns {object}  _3DOB Promise
 */
function getDBModelThree(
  url,
  set,
  position,
  rotation,
  data,
  minWGS = null,
  maxWGS = null
) {
  return new Promise((rs) => {
    // 外部模型加载
    const loader = new GLTFLoader();
    loader.load(url, (gltf) => {
      const { x: sX, y: sY, z: sZ } = set;
      const { x: pX, y: pY, z: pZ } = position;
      const { x: rX, y: rY, z: rZ } = rotation;
      const modelss = gltf.scene;
      // 记录动画
      three.animation.push(...gltf.animations);
      modelss.name = "modalSelf"; //模型本身  因为点击事件获取模型是获取物体 可能只获取到平
      modelss.data = data; //模型其他信息
      console.log(modelss, "加载到模型");
      modelss.scale.set(sX, sY, sZ); // 缩放相关参数 scale object to be visible at planet scale
      // z方向移动一段距离
      modelss.position.x = pX; //
      modelss.position.y = pY; //
      modelss.position.z = pZ; //

      modelss.rotation.x = rX; //
      modelss.rotation.y = rY; //
      modelss.rotation.z = rZ; //
      //   分组
      let dodecahedronMeshYup = new THREE.Group();
      dodecahedronMeshYup.add(modelss);
      // 添加场景当中
      three.scene.add(dodecahedronMeshYup); // don’t forget to add it to the Three.js scene manually
      let _3DOB = {
        threeMesh: dodecahedronMeshYup,
        minWGS84: minWGS || minWGS84, //可以配置经纬度
        maxWGS84: maxWGS || maxWGS84, // 可以配置经纬度
      };
      // 返回对象 以及经纬度
      rs(_3DOB);
      // 存储模型
      three._3DOBS.push(_3DOB);
    });
  });
}
/**
 * 根据名称删除指定的模型对象
 * @param {array} names
 */
function clearDBModelThree(names) {
  console.log(names);
  three._3DOBS.forEach((item) => {
    item.threeMesh.children[0].children.forEach((mesh) => {
      if (names.indexOf(mesh.name) > -1) {
        item.threeMesh.children[0].remove(mesh);
      }
    });
  });
}
/**
 *部署点位
 * @param {array} data
 */
function createRtuModalThree(data) {
  const array = data || [
    {
      id: 1,
      name: "GNSS111",
      type: "rtu",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: -7.2, y: 27.4, z: 1.8 },
    },
    {
      id: 2,
      name: "GNSS222",
      type: "rtu",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: -7.1, y: 26.5, z: 1.8 },
    },
    {
      id: 3,
      name: "GNSS333",
      type: "rtu",
      state: 0,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 0, y: -10, z: 1.8 },
    },
    {
      id: 4,
      name: "GNSS444",
      type: "rtu",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 0.3, y: -11, z: 1.8 },
    },

    {
      id: 5,
      name: "GNSS5",
      type: "rtu",
      state: 0,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 7.2, y: -47.4, z: 1.8 },
    },
    {
      id: 6,
      name: "GNSS6",
      type: "rtu",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 7.4, y: -48.4, z: 1.8 },
    },
    {
      id: 7,
      name: "GNSS7",
      type: "rtu",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 14, y: -84.8, z: 1.8 },
    },
    {
      id: 8,
      name: "GNSS8",
      type: "rtu",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 14.2, y: -85.8, z: 1.8 },
    },

    // -------
    {
      id: 11,
      name: "正弦式压力应变计1",
      type: "rtu",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 20.6, y: -84.5, z: 1.8 },
    },
    {
      id: 12,
      name: "正弦式压力应变计2",
      type: "rtu",
      state: 0,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 20.5, y: -83.5, z: 1.8 },
    },
    {
      id: 13,
      name: "正弦式压力应变计3",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 13.5, y: -47.1, z: 1.8 },
    },
    {
      id: 14,
      name: "正弦式压力应变计4",
      type: "rtu",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 13.3, y: -46.1, z: 1.8 },
    },

    {
      id: 15,
      name: "正弦式压力应变计5",
      type: "rtu",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 6.2, y: -9.7, z: 1.8 },
    },
    {
      id: 16,
      name: "正弦式压力应变计6",
      type: "rtu",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: 6.2, y: -8.7, z: 1.8 },
    },

    {
      id: 17,
      name: "正弦式压力应变计7",
      type: "rtu",
      state: 0,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: -0.9, y: 27.7, z: 1.8 },
    },
    {
      id: 18,
      name: "正弦式压力应变计8",
      type: "rtu",
      state: 1,
      scale: { x: 0.8, y: 0.8, z: 0.8 },
      position: { x: -1, y: 28.7, z: 1.8 },
    },
  ];
  array.forEach((item) => {
    const { state, scale, position } = item;
    const texture = new THREE.TextureLoader().load(
      state ? "b21.png" : "a03.png"
    );

    const spriteMaterial = new THREE.SpriteMaterial({
      map: texture, //设置精灵纹理贴图
      transparent: true, //SpriteMaterial默认是true
    });
    const sprite = new THREE.Sprite(spriteMaterial);
    // 放大物体
    sprite.scale.set(scale.x, scale.y, scale.z); // 放大
    sprite.position.set(position.x, position.y, position.z); // x 左右 y前后  z向上
    sprite.name = "modalSelf";
    sprite.data = item;
    let meshGroup = new THREE.Group();
    meshGroup.add(sprite);
    // 添加至场景
    three.scene.add(meshGroup);
    let _3DOB = {
      threeMesh: meshGroup,
      minWGS84: minWGS84,
      maxWGS84: maxWGS84,
    };
    three._3DOS.push(_3DOB);

    //创建一段rtu 闪烁的动画
    TW.rtuA = new TWEEN.Tween(spriteMaterial)
      .to({ opacity: 0.2 }, 500) // 1秒内从完全不透明变为完全透明
      .easing(TWEEN.Easing.Linear.None)
      .yoyo(true) // 使动画往返进行
      .repeat(Infinity) // 无限重复
      .start();
  });
}

/**
 * 动态水流 添加材质
 * @param {array} RiverPoint 河流数据
 */
function createShuiCesium(RiverPoint) {
  var River1Point = RiverPoint || [
    112.378034591675, 28.614005697248, 112.380502223968, 28.610972902998,
    112.378549575806, 28.608580512834, 112.375609874725, 28.605792461851,
    112.372434139252, 28.60345647028, 112.371575832367, 28.60277826945,
    112.369022369385, 28.601591407466, 112.368421554565, 28.601026230381,
    112.367541790009, 28.600555247155, 112.365953922272, 28.600178459054,
    112.365353107452, 28.599839348608, 112.362349033356, 28.598727812252,
    112.361190319061, 28.598482895882, 112.360117435455, 28.597993061428,
    112.359580993652, 28.597314825338, 112.359130382538, 28.597710463589,
    112.357971668243, 28.59739018512, 112.356791496277, 28.596938025619,
    112.355654239655, 28.596165581972, 112.35479593277, 28.595468493808,
    112.354323863983, 28.59480908183, 112.353250980377, 28.594394592183,
    112.351813316345, 28.59375401406, 112.350053787231, 28.592830821075,
    112.348852157593, 28.59234096028, 112.347972393036, 28.591775733449,
    112.347006797791, 28.590701794098, 112.345848083496, 28.590155399691,
    112.344882488251, 28.590117717213, 112.343637943268, 28.589759733002,
    112.341063022614, 28.589477113028, 112.337608337402, 28.589269857897,
    112.335591316223, 28.589156809471, 112.333831787109, 28.589269857897,
    112.333252429962, 28.589307540678, 112.332608699799, 28.589156809471,
    112.33181476593, 28.588987236605, 112.331128120422, 28.589137968055,
    112.330076694489, 28.588930712256, 112.328917980194, 28.588572724003,
    112.326643466949, 28.587837902193, 112.325119972229, 28.587121917027,
    112.323896884918, 28.58682044813, 112.322759628296, 28.586763922616,
    112.320806980133, 28.586933499068, 112.318768501282, 28.587272651151,
    112.317652702332, 28.587932110404, 112.316601276398, 28.588553882483,
    112.315249443054, 28.588723456048, 112.314455509186, 28.588761139025,
    112.313404083252, 28.589194492293, 112.311515808105, 28.590230764605,
    112.309455871582, 28.592039506348, 112.308232784271, 28.593509086099,
    112.307524681091, 28.595110527819, 112.30700969696, 28.59682498544,
    112.306838035583, 28.598859690062, 112.306923866272, 28.600216137925,
    112.307674884796, 28.600630604613, 112.310078144073, 28.599669792975,
    112.311902046204, 28.601082748226, 112.311623096466, 28.598822010705,
    112.311151027679, 28.596636584871, 112.311065196991, 28.595223569842,
    112.31125831604, 28.594225027766, 112.311751842499, 28.593320679587,
    112.313103675842, 28.592227915157, 112.314584255218, 28.59158732383,
    112.316644191742, 28.59098441078, 112.318360805511, 28.590513382554,
    112.320528030396, 28.590080034722, 112.322244644165, 28.590061193471,
    112.324304580688, 28.590249605825, 112.326493263245, 28.590513382554,
    112.328746318817, 28.591135139367, 112.329668998718, 28.591361231841,
    112.330677509308, 28.59158732383, 112.332801818848, 28.591945301817,
    112.337372303009, 28.592623572555, 112.340312004089, 28.593113432033,
    112.342629432678, 28.593396042232, 112.344281673431, 28.593565607987,
    112.345247268677, 28.593659811066, 112.346084117889, 28.594055463075,
    112.348659038544, 28.594865603018, 112.355353832245, 28.598991567706,
  ];
  // data.forEach(item => {
  //     const { jingdu,
  //         weidu } = item;
  //     River1Point.push(jingdu - 0.0059, weidu + 0.0032)
  // })
  //河道1多边形
  var polygon1 = new PolygonGeometry({
    polygonHierarchy: new PolygonHierarchy(
      Cartesian3.fromDegreesArray(River1Point)
    ),
    extrudedHeight: 0,
    height: 0,
    vertexFormat: EllipsoidSurfaceAppearance.VERTEX_FORMAT,
  });
  var River1 = new Primitive({
    geometryInstances: new GeometryInstance({
      geometry: polygon1,
    }),
    appearance: new EllipsoidSurfaceAppearance({
      aboveGround: true,
    }),
    show: true,
  });
  var River1_Material = new Material({
    fabric: {
      type: "Water",
      uniforms: {
        baseWaterColor: new Color(151 / 255.0, 201 / 255.0, 185 / 255.0, 0.8),
        // blendColor: new Color(0.0, 1.0, 0.7, 1),
        normalMap: water,
        frequency: 500.0,
        animationSpeed: 0.01,
        amplitude: 10.0,
      },
    },
  });
  var scene = viewer.scene;
  River1.appearance.material = River1_Material;
  scene.primitives.add(River1); //添加到场景

  viewer.camera.setView({
    destination: Cartesian3.fromDegrees(119.093492, 31.16358791, 3000),
  });
}

/**
 * 模型透明度
 * @param {number} opacity 透明度为0.35 1透明度为1
 * @param {string} type 需要透明的 模型类型（自定义的）
 */
function opacityModalThree(opacity, type) {
  three._3DOBS.forEach((threeMeshItem) => {
    threeMeshItem.threeMesh.children.forEach((item) => {
      console.log(item.data.type);
      if (item.data.type == type) {
        item.traverse(function (child) {
          // 检查对象是否是网格
          if (child.isMesh) {
            // 设置材质的透明度属性
            child.material.transparent = !opacity; // 启用透明度
            child.material.opacity = opacity ? 1 : 0.2; // 设置透明度值，例如0.5为半透明
          }
        });
      }
      console.log(item);
    });
  });
}
/**
 * 根据动画名称播放动画
 * @param {string} name
 */
function palyAnimationByName(name) {
  three.animation.forEach((item) => {
    if (item.name == name) {
      const clipAction = mixer.clipAction(item); //创建动画clipAction对象
      clipAction.play(); //播放动画
      // 如果想播放动画,需要周期性执行`mixer.update()`更新AnimationMixer时间数据
    }
  });
}

/**
 * 小汽车动画
 */
async function carQiaoThree() {
  const modal = await getDBModelThree(
    "/modal/car.glb",
    { x: 0.4, y: 0.4, z: 0.4 },
    { x: 0, y: 0, z: 0 },
    { x: CesiumMath.PI / 2, y: 0.19, z: 0 },
    { name: "小汽车1", type: "car" },
    [112.33124881435724, 28.587927693177438],
    [112.33128061107594, 28.58799380302639]
  );
  const threeMesh = modal.threeMesh.children[0];
  //创建一段汽车的动画
  TW.carA = new TWEEN.Tween(threeMesh)
    .to(
      {
        position: { x: 14.8, y: -80, z: 9 },
      },
      1000 * 5
    ) // 1秒内从完全不透明变为完全透明
    .easing(TWEEN.Easing.Linear.None)
    // 第二段
    .onComplete(function () {
      new TWEEN.Tween(threeMesh)
        .to(
          {
            position: { x: 71, y: -372, z: 8 },
          },
          1000 * 15
        ) // 1秒内从完全不透明变为完全透明
        .easing(TWEEN.Easing.Linear.None)
        // 第三段
        .onComplete(function () {
          new TWEEN.Tween(threeMesh)
            .to(
              {
                position: { x: 86, y: -450, z: 1 },
              },
              1000 * 5
            ) // 1秒内从完全不透明变为完全透明
            .easing(TWEEN.Easing.Linear.None)

            .start();
        })

        .start();
    })
    .onStart(function () {
      flyToCesium(
        112.33095798583932,
        28.589348757853145,
        9.70677443281772,
        347.6515985751144,
        -2.0196611864997087,
        0.00004974526774126226,
        15,
        true
      );
      setTimeout(() => {
        flyToCesium(
          112.33144052062501,
          28.59066476654278,
          62.4888360948069,
          312.1107184383778,
          -27.54949531113535,
          0.00019721415548975052,
          10,
          true
        );
      }, 10000);
    })
    .start();
}

/**
 * three.js每次刷新的操作
 */
function renderThreeObj() {
  // register Three.js scene with Cesium
  // 镜头同步
  three.camera.fov = CesiumMath.toDegrees(viewer.camera.frustum.fovy); // ThreeJS FOV is vertical
  //three.camera.updateProjectionMatrix();
  let cartToVec = function (cart) {
    return new THREE.Vector3(cart.x, cart.y, cart.z);
  };
  const _3Dobjects = [...three._3DOBS, ...three._3DOS];
  // 将Three.js网格配置为相对于地球仪中心位置向上
  for (let id in _3Dobjects) {
    minWGS84 = _3Dobjects[id].minWGS84;
    maxWGS84 = _3Dobjects[id].maxWGS84;
    // convert lat/long center position to Cartesian3
    let center = Cartesian3.fromDegrees(
      (minWGS84[0] + maxWGS84[0]) / 2,
      (minWGS84[1] + maxWGS84[1]) / 2
    );
    // get forward direction for orienting model
    let centerHigh = Cartesian3.fromDegrees(
      (minWGS84[0] + maxWGS84[0]) / 2,
      (minWGS84[1] + maxWGS84[1]) / 2,
      1
    );
    // use direction from bottom left to top left as up-vector
    let bottomLeft = cartToVec(
      Cartesian3.fromDegrees(minWGS84[0], minWGS84[1])
    );
    let topLeft = cartToVec(Cartesian3.fromDegrees(minWGS84[0], maxWGS84[1]));
    let latDir = new THREE.Vector3()
      .subVectors(bottomLeft, topLeft)
      .normalize();
    // configure entity position and orientation
    // 配置实体位置和方向
    _3Dobjects[id].threeMesh.position.copy(center); // 控制更新后的模型位置
    // if(_3Dobjects[id].myType) _3Dobjects[id].threeMesh.position.y += 10.0;

    _3Dobjects[id].threeMesh.lookAt(centerHigh.x, centerHigh.y, centerHigh.z);
    _3Dobjects[id].threeMesh.up.copy(latDir);
  }
  // Clone Cesium Camera projection position so the
  // Three.js Object will appear to be at the same place as above the Cesium Globe
  // 克隆铯相机的投影位置，使Three.js对象看起来与铯地球仪上方的位置相同
  three.camera.matrixAutoUpdate = false;
  let cvm = viewer.camera.viewMatrix;
  let civm = viewer.camera.inverseViewMatrix;

  // 注意这里，经大神博客得知，three高版本这行代码需要放在 three.camera.matrixWorld 之前
  three.camera.lookAt(0, 0, 0);

  three.camera.matrixWorld.set(
    civm[0],
    civm[4],
    civm[8],
    civm[12],
    civm[1],
    civm[5],
    civm[9],
    civm[13],
    civm[2],
    civm[6],
    civm[10],
    civm[14],
    civm[3],
    civm[7],
    civm[11],
    civm[15]
  );

  three.camera.matrixWorldInverse.set(
    cvm[0],
    cvm[4],
    cvm[8],
    cvm[12],
    cvm[1],
    cvm[5],
    cvm[9],
    cvm[13],
    cvm[2],
    cvm[6],
    cvm[10],
    cvm[14],
    cvm[3],
    cvm[7],
    cvm[11],
    cvm[15]
  );

  // 设置three宽高
  let width = container.clientWidth;
  let height = container.clientHeight;
  let aspect = width / height;
  three.camera.aspect = aspect;
  three.camera.updateProjectionMatrix();
  three.renderer.setSize(width, height);
  three.renderer.clear();
  three.renderer.render(three.scene, three.camera);
}
// cesium 渲染
function renderCesium() {
  viewer.render();
}

/**
 * 更新渲染
 */
function loop() {
  TWEEN.update();
  requestAnimationFrame(loop);
  renderCesium();
  renderThreeObj();
  const frameT = clock.getDelta();
  // 更新播放器相关的时间
  mixer.update(frameT);
}

export {
  initCesium,
  flyToCesium,
  createShuiCesium,
  showLayerCesium,
  hideLayerCesium,
  eventCesiumThree,
  initThree,
  getDBModelThree,
  clearDBModelThree,
  palyAnimationByName,
  createRtuModalThree,
  opacityModalThree,
  carQiaoThree,
  getPolygonCesium,
  loop,
};

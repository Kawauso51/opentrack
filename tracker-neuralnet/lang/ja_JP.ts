<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="ja_JP">
<context>
    <name>Form</name>
    <message>
        <source>Tracker settings</source>
        <translation>トラッカー設定</translation>
    </message>
    <message>
        <source>Head Center Offset</source>
        <translation>頭部中心オフセット</translation>
    </message>
    <message>
        <source>Right</source>
        <translation>右</translation>
    </message>
    <message>
        <source>Forward</source>
        <translation>前</translation>
    </message>
    <message>
        <source>Up</source>
        <translation>上</translation>
    </message>
    <message>
        <source> mm</source>
        <translation> mm</translation>
    </message>
    <message>
        <source>Use only yaw and pitch while calibrating.
Don&apos;t roll or change position.</source>
        <translation>キャリブレーション中はヨーとピッチだけを使ってください。
ロールしたり位置を変えたりしないでください。</translation>
    </message>
    <message>
        <source>Start calibration</source>
        <translation>キャリブレーション開始</translation>
    </message>
    <message>
        <source>Internal Noise Filter</source>
        <translation>内部ノイズフィルター</translation>
    </message>
    <message>
        <source>Face Crop Options:</source>
        <translation>顔の切り抜きオプション:</translation>
    </message>
    <message>
        <source>Smoothing Alpha</source>
        <translation>Smoothing Alpha</translation>
    </message>
    <message>
        <source>Show</source>
        <translation>表示</translation>
    </message>
    <message>
        <source>Zoom</source>
        <translation>ズーム</translation>
    </message>
    <message>
        <source>Camera Configuration</source>
        <translation>カメラ設定</translation>
    </message>
    <message>
        <source>Diagonal FOV</source>
        <translation>対角 FOV</translation>
    </message>
    <message>
        <source>Camera name</source>
        <translation>カメラ名</translation>
    </message>
    <message>
        <source>Field of view. Needed to transform the pose to world coordinates.</source>
        <translation>視野角。姿勢をワールド座標へ変換するために必要です。</translation>
    </message>
    <message>
        <source>The requested resolution for cases where the camera delivers maximum frame rate only for a particular resolution. The image may still be downscaled to the internal resolution.</source>
        <translation>カメラが特定の解像度でのみ最大フレームレートを出せる場合に要求する解像度です。画像は内部解像度へ縮小される場合があります。</translation>
    </message>
    <message>
        <source>Resolution</source>
        <translation>解像度</translation>
    </message>
    <message>
        <source>Requested video frame rate. Actual setting may not be supported by the camera.</source>
        <translation>要求するビデオフレームレート。実際の値はカメラが対応していない場合があります。</translation>
    </message>
    <message>
        <source>Frames per second</source>
        <translation>フレームレート (fps)</translation>
    </message>
    <message>
        <source>MJPEG</source>
        <translation>MJPEG</translation>
    </message>
    <message>
        <source>Camera settings</source>
        <translation>カメラ設定</translation>
    </message>
    <message>
        <source>Tuning / Debug</source>
        <translation>調整 / デバッグ</translation>
    </message>
    <message>
        <source>Thread Count</source>
        <translation>スレッド数</translation>
    </message>
    <message>
        <source>Number of threads. Can be used to balance the CPU load between the game and the tracker.</source>
        <translation>スレッド数。ゲームとトラッカーの間で CPU 負荷を調整するために使えます。</translation>
    </message>
    <message>
        <source>Show the image patch that the pose estimation model sees.</source>
        <translation>姿勢推定モデルが見る画像パッチを表示します。</translation>
    </message>
    <message>
        <source>Amount of smoothing of the face region coordinates. Can help stabilize the pose.</source>
        <translation>顔領域の座標を平滑化する量です。姿勢の安定化に役立つ場合があります。</translation>
    </message>
    <message>
        <source>Zoom factor for the face region. Applied before the patch is fed into the pose estimation model. There is a sweet spot near 1.</source>
        <translation>顔領域のズーム倍率です。パッチを姿勢推定モデルへ入力する前に適用されます。1 付近に最適値があります。</translation>
    </message>
    <message>
        <source>Select the pose network. Changes take affect on the next tracker start</source>
        <translation>姿勢ネットワークを選択してください。変更は次回のトラッカー開始時に反映されます</translation>
    </message>
    <message>
        <source>Select Pose Net ONNX</source>
        <translation>姿勢ネット ONNX を選択</translation>
    </message>
    <message>
        <source>&lt;the pose net file&gt;</source>
        <translation>&lt;姿勢ネットファイル&gt;</translation>
    </message>
</context>
<context>
    <name>neuralnet_tracker_ns::NeuralNetDialog</name>
    <message>
        <source>Default</source>
        <translation>既定</translation>
    </message>
    <message>
        <source>Tracker Offline</source>
        <translation>トラッカー オフライン</translation>
    </message>
    <message>
        <source>%1x%2 @ %3 FPS / Inference: %4 ms</source>
        <translation>%1x%2 @ %3 FPS / 推論: %4 ms</translation>
    </message>
    <message>
        <source>%1 yaw samples. Yaw more to %2 samples for stable calibration.</source>
        <translation>ヨーのサンプル %1 件。安定したキャリブレーションのため、ヨーをさらに動かして %2 件にしてください。</translation>
    </message>
    <message>
        <source>%1 pitch samples. Pitch more to %2 samples for stable calibration.</source>
        <translation>ピッチのサンプル %1 件。安定したキャリブレーションのため、ピッチをさらに動かして %2 件にしてください。</translation>
    </message>
    <message>
        <source>%1 samples. Over %2, good!</source>
        <translation>サンプル %1 件。%2 件を超えました。良好です!</translation>
    </message>
    <message>
        <source>Stop calibration</source>
        <translation>キャリブレーション停止</translation>
    </message>
    <message>
        <source>Start calibration</source>
        <translation>キャリブレーション開始</translation>
    </message>
    <message>
        <source>Select Pose Net ONNX</source>
        <translation>姿勢ネット ONNX を選択</translation>
    </message>
    <message>
        <source>ONNX Files (*.onnx)</source>
        <translation>ONNX ファイル (*.onnx)</translation>
    </message>
</context>
</TS>

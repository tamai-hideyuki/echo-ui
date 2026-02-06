# Echo UI - Ambient Particle System

作業中のBGM的な映像として、落ち着きつつも動きのあるアンビエント・パーティクルシステムです。

## 特徴

- ✨ パステルカラーの美しいパーティクル
- 🎨 4種類の形状（円、三角、四角、線）
- 🌊 呼吸するようなパルスアニメーション
- 🖱️ マウスインタラクション（カーソルに反応）
- 🔄 ゆっくりとした浮遊感のある動き
- 📱 レスポンシブ対応

## 開発環境

```bash
# 依存関係のインストール
npm install --legacy-peer-deps

# 開発サーバー起動
npm run dev

# ビルド
npm run build
```

![スクリーンショット](images/スクリーンショット.png)

## プロジェクト構造（アトミックデザイン）

```
src/
├── atoms/              # 最小単位のコンポーネント
│   └── Particle.tsx    # 個々のパーティクル要素
├── molecules/          # Atomsの組み合わせ（未使用）
├── organisms/          # 複雑なコンポーネント
│   └── ParticleSystem.tsx  # パーティクルシステム全体
├── templates/          # ページテンプレート（未使用）
├── pages/              # 実際のページ（未使用）
├── utils/              # ユーティリティ関数
│   ├── types.ts        # TypeScript型定義
│   └── particleHelpers.ts  # パーティクル生成・更新ロジック
├── App.tsx             # アプリケーションルート
├── main.tsx            # エントリーポイント
└── index.css           # グローバルスタイル
```

## アーキテクチャ図

### コンポーネント相関図

```
┌─────────────────────────────────────────────────┐
│                   App.tsx                       │
│            (アプリケーションルート)                │
└─────────────────┬───────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────┐
│          ParticleSystem.tsx (Organism)          │
│     ┌─────────────────────────────────────┐    │
│     │ State Management:                   │    │
│     │ - particles: ParticleData[]         │    │
│     │ - dimensions: {width, height}       │    │
│     │ - mouseRef: {x, y}                  │    │
│     │ - animationFrameRef                 │    │
│     └─────────────────────────────────────┘    │
│                                                  │
│     ┌─────────────────────────────────────┐    │
│     │ Effects:                             │    │
│     │ - ウィンドウリサイズ監視               │    │
│     │ - パーティクル初期化                   │    │
│     │ - マウス位置追跡                       │    │
│     │ - アニメーションループ                 │    │
│     └─────────────────────────────────────┘    │
└──────────────────┬──────────────────────────────┘
                   │
                   │ particles.map()
                   │
                   ▼
┌─────────────────────────────────────────────────┐
│            Particle.tsx (Atom)                  │
│     ┌─────────────────────────────────────┐    │
│     │ Props: ParticleData                 │    │
│     │ - position (x, y)                   │    │
│     │ - velocity (vx, vy)                 │    │
│     │ - visual (size, opacity, color)     │    │
│     │ - animation (rotation, pulsePhase)  │    │
│     └─────────────────────────────────────┘    │
│                                                  │
│     ┌─────────────────────────────────────┐    │
│     │ Shape Rendering:                    │    │
│     │ - circle  (円形)                     │    │
│     │ - triangle (三角形)                  │    │
│     │ - square  (四角形)                   │    │
│     │ - line    (線)                       │    │
│     └─────────────────────────────────────┘    │
└─────────────────────────────────────────────────┘
```

### データフロー図

```
┌─────────────────────────────────────────────────────┐
│              particleHelpers.ts (Utils)             │
│  ┌──────────────────────────────────────────────┐  │
│  │  createParticle(width, height, id)           │  │
│  │  → ParticleData を生成                        │  │
│  │    - ランダムな位置・速度                      │  │
│  │    - ランダムな形状・色                        │  │
│  │    - 初期のアニメーション値                    │  │
│  └──────────────────────────────────────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │  updateParticle(particle, dimensions, mouse) │  │
│  │  → 更新された ParticleData を返す             │  │
│  │    1. マウスとの距離を計算                    │  │
│  │    2. 反発力を適用（近い場合）                 │  │
│  │    3. 位置を更新 (x += vx, y += vy)          │  │
│  │    4. 速度を減衰 (vx *= 0.99)                │  │
│  │    5. 画面端で反転                            │  │
│  │    6. ランダムな力を追加（浮遊感）             │  │
│  │    7. 回転・パルスを更新                       │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
                           ▲
                           │
                           │ 使用
                           │
         ┌─────────────────┴─────────────────┐
         │                                    │
    ┌────┴────┐                         ┌────┴────┐
    │ 初期化時 │                         │ 毎フレーム │
    │         │                         │         │
    │ Array   │                         │  map +  │
    │ .from() │                         │ update  │
    └─────────┘                         └─────────┘
```

### 型定義 (types.ts)

```typescript
ParticleData {
  id: string              // 一意の識別子
  x, y: number           // 位置座標
  vx, vy: number         // 速度ベクトル
  size: number           // サイズ
  opacity: number        // 透明度 (0.2-0.8)
  color: string          // パステルカラー
  shape: 'circle' | 'triangle' | 'square' | 'line'
  rotation: number       // 回転角度（ラジアン）
  rotationSpeed: number  // 回転速度
  pulsePhase: number     // パルスアニメーションの位相
}

MousePosition {
  x: number
  y: number
}
```

## アニメーションロジック

### 1. パーティクル初期化

```
Window Resize → dimensions 更新
                      ↓
              createParticle() × N
                      ↓
            particles State に保存
```

### 2. アニメーションループ

```
requestAnimationFrame
         ↓
    particles.map(particle =>
         ↓
      updateParticle(
        particle,
        dimensions,
        mousePosition  ← mousemove イベント
      )
         ↓
    ) → 新しい particles 配列
         ↓
    setState → 再レンダリング
         ↓
    requestAnimationFrame (繰り返し)
```

### 3. マウスインタラクション

```
mousemove イベント
       ↓
  mouseRef.current に保存 (useRef)
       ↓
  アニメーションループ内で参照
       ↓
  各パーティクルとの距離を計算
       ↓
  距離 < 100px → 反発力を適用
       ↓
  速度ベクトル (vx, vy) を更新
```

## カスタマイズ例

### パーティクル数の変更

```tsx
// App.tsx
<ParticleSystem particleCount={60} />
```

### 背景色の変更

```tsx
// App.tsx
<ParticleSystem backgroundColor="#1a1a1a" />
```

### カラーパレットの変更

```typescript
// utils/particleHelpers.ts
const colors = [
  '#FFD1DC', // 好きな色に変更
  '#AEC6CF',
  // ...
]
```

### マウス反応距離の変更

```typescript
// utils/particleHelpers.ts
const minDistance = 150 // 100 から 150 に変更
```

## 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - 型安全性
- **Vite** - 高速ビルドツール
- **CSS-in-JS** - インラインスタイル
- **requestAnimationFrame** - 滑らかなアニメーション

## パフォーマンス最適化

- `useMemo` で形状レンダリングをメモ化
- `useCallback` でイベントハンドラを最適化
- `useRef` でマウス位置を保存（再レンダリング回避）
- `requestAnimationFrame` で効率的なアニメーション
- CSS `transform` でGPUアクセラレーション

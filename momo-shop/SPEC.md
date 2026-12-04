# momo-shop 規格

位置：`jimmy-project/momo-shop`

規格按段拆開。目錄、依賴和技術留在這份索引。每一段的畫面與資料契約寫在 `spec/` 裡。上一段有規格之後，才寫下一段。首頁目前只有四個大區塊，沒有 mock 回應。

## 程式架構

一個 pnpm monorepo，裡面有兩個 app 和多個 shared modules。資料之後只從 mock server 來，不呼叫 momo。

```text
apps/storefront                 頁面與 Redux store。向 mock 取該段資料，再交給畫面套件
apps/mock-server                該段的資料。聽 127.0.0.1:4100
packages/commerce               shared module：該段的型別與順序
packages/ui                     shared module：只畫已經決定的區塊，不取資料、不碰 store
packages/config-typescript      shared module：共用 TypeScript 設定
```

不新增第三個 app。結帳留在 `apps/storefront`。

### Module boundaries

依賴只往下走。shared module 不依賴任何 app。

```text
apps/storefront → packages/ui → packages/commerce
apps/mock-server → packages/commerce
```

- `packages/ui` 不呼叫 mock，不建立 Redux store，不依賴 `apps/storefront`。
- `packages/commerce` 不依賴 `packages/ui`，也不依賴 React。
- `apps/mock-server` 不依賴 `packages/ui` 或 `apps/storefront`。
- 只有 `apps/storefront` 建立 store、發送 action，以及向 mock 取資料。

店面位址是 http://127.0.0.1:3100 。

## 函式寫法

`apps/` 與 `packages/` 裡的函式都用箭頭函數，包含 React 元件、事件處理與一般函式。

```tsx
const Header = () => {
  return <header>頁首</header>;
};
```

不使用 `function` 宣告。

## 樣式

畫面樣式只用 Tailwind CSS。設定與進入點放在 `apps/storefront`，類別寫在 `packages/ui` 的元件上。不另寫區塊樣式表。

## 必須遵守的技術

後面每一段都沿用這張表。不另換套件管理、框架、樣式寫法或函式寫法。

| 技術 | 放在 | 做什麼 |
| --- | --- | --- |
| pnpm workspaces 10 | 根目錄 | 把店面、mock、型別、畫面放在同一個倉庫 |
| TypeScript | `packages/config-typescript`，所有套件沿用 | 讓每一段的資料形狀在店面和 mock 之間對得起來 |
| Next.js 15 App Router | `apps/storefront` | 伺服器渲染該段頁面。店面在 http://127.0.0.1:3100 |
| React 19 | `apps/storefront`、`packages/ui` | 畫出區塊。元件是箭頭函數 |
| Redux Toolkit | `apps/storefront` | 跨區塊的客戶端狀態。slice 的資料形狀用 `packages/commerce` 的型別。首頁四個大區塊還沒有狀態，下一段需要時才建立 store |
| Tailwind CSS 4 | `apps/storefront` 用 PostCSS 載入，`packages/ui` 寫類別 | 所有畫面樣式。不另寫區塊樣式表 |
| Node HTTP | `apps/mock-server` | 之後回傳該段的 GET。聽 127.0.0.1:4100 |

函式寫法與樣式見上面兩節，與這張表一起遵守。

這一版不用 Docker、Kubernetes、GTM、真實金流，也不接 momo API。

## 分段

| 順序 | 段 | 規格 | 狀態 |
| --- | --- | --- | --- |
| 1 | 首頁 | [spec/home.md](spec/home.md) | 已建立四個大區塊，內部未實作 |
| 2 | 搜尋 | 尚未寫 | 等首頁做完再寫 |
| 3 | 分類 | 尚未寫 | 等搜尋做完再寫 |
| 4 | 商品 | 尚未寫 | 等分類做完再寫 |
| 5 | 購物車 | 尚未寫 | 等商品做完再寫 |
| 6 | 結帳 | 尚未寫 | 等購物車做完再寫 |
| 7 | 會員 | 尚未寫 | 等結帳做完再寫 |

頁首右側的會員捷徑屬於首頁固定框。會員段才處理登入之後的狀態。

## 全程不做

- 真實 momo API、商標圖檔、金流
- 第二個結帳應用、微前端、GTM、Docker、Kubernetes

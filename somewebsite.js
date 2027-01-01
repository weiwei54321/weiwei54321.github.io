/* =========================================================
   友站清單
   在這裡新增 / 修改友站，網頁會自動產生卡片。

   每個友站的欄位：
     name        網站名稱（必填）
     url         網址（必填，http:// 或 https://，.onion 也可以）
     description 介紹文字
     avatar      頭像圖片網址（沒有就顯示名稱第一個字）
     banner      橫幅圖片網址（沒有就顯示純色橫幅）
     background  卡片背景圖片網址（會自動調淡，避免擋到文字）
     button      按鈕文字（預設「前往」）

   圖片可以放在 friends/ 資料夾用相對路徑，
   也可以直接用對方網站的完整圖片網址。
   ========================================================= */
window.FRIEND_SITES = [
    {
        name: "指令貓",
        url: "https://cmdcat.com/",
        description: "這是一隻貓，如同名稱。",
        avatar: "https://cmdcat.com/img/cat.png",
        banner: "friends/example-banner.svg",
        background: "friends/example-bg.svg",
        button: "前去看看"
    },
    {
        name: "CreeperDEV",
        url: "https://creeperdev.me/",
        description: "帥哥一個。",
        avatar: "https://creeperdev.me/assets/img/avatar.png",
        banner: "friends/example-banner.svg",
        background: "friends/example-bg.svg",
        button: "前去看看"
    },
    {
        name: "Wayne",
        url: "https://wayne227304.dpdns.org/",
        description: "一位窮逼😭",
        avatar: "https://avatars.githubusercontent.com/u/251603416?v=4",
        banner: "friends/example-banner.svg",
        background: "friends/example-bg.svg",
        button: "前往"
    },
    {
        name: "Kevin",
        url: "https://kevin.com.tw/",
        description: "我不知道要說什麼，所以我說這個證明我說了",
        avatar: "https://kevin.com.tw/upload/kevin.png?width=400",
        banner: "https://kevin.com.tw/upload/decor2-c-cloud.png",
        background: "friends/example-bg.svg",
        button: "前往"
    },
    {
        name: "LALALA",
        url: "https://lalala.wtf/",
        description: "百合萬歲",
        avatar: "https://lalala.wtf/web.jpg",
        banner: "friends/example-banner.svg",
        background: "friends/example-bg.svg",
        button: "前往"
    },
    {
        name: "Howard",
        url: "https://howard.cloudnexio.com/",
        description: "LALALA是lala",
        avatar: "https://howard.cloudnexio.com/Howard.png",
        banner: "friends/example-banner.svg",
        background: "friends/example-bg.svg",
        button: "前往"
    },
    {
        name: "LuChen411",
        url: "https://luchen411.github.io/",
        description: "嗨你好我是411，马来西亚的珍稀物种",
        avatar: "https://luchen411.github.io/avatar.png",
        banner: "https://luchen411.github.io/banner.png",
        background: "friends/example-bg.svg",
        button: "认识我！"
    },
    {
        name: "範例友站",
        url: "https://example.com/",
        description: "這是一個範例卡片，換成你朋友的網站資料就可以了(我保留他因為方便複製:>)。",
        avatar: "friends/example-avatar.svg"
    },
    {
        name: "沒有圖片的友站",
        url: "https://example.org/",
        description: "沒有填圖片時，會自動用名稱第一個字當頭像、用主題色當橫幅(我保留他因為方便複製:>)。"
    }

    /* 新增範本（複製這段，記得前一個項目後面要加逗號）：
    ,{
        name: "",
        url: "",
        description: "",
        avatar: "",
        banner: "",
        background: ""
    }
    */
];

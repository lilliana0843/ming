
/* ==============================
   人物資料
============================== */

const characters = [

  // ==============================
  // 加州清光
  // ==============================

  {
    id: "kiyomitsu",

    name: "加州清光",

    category: "初始刀",

    swordType: "打刀",

    image: "../img/touken/03.webp",

    fullImage: "../img/touken/03.webp",

    intro: "觀月城的初始刀。",

    overview:
      "這裡填寫明里與加州清光之間的關係概述。",

    masterView:
      "這裡填寫明里對加州清光的印象與看法。",

    swordView:
      "這裡填寫加州清光對明里的印象與看法。",

    interaction:
      "這裡填寫兩人平時的相處方式、互動習慣。",

    events: [

      {
        date: "初始",

        description:
          "這裡填寫兩人初次相遇時發生的事情。"
      },

      {
        date: "後續",

        description:
          "這裡填寫兩人關係逐漸變化的重要事件。"
      }

    ],

    currentRelation:
      "這裡填寫目前明里與加州清光之間的關係。"

  },


  // ==============================
  // 獅子王
  // ==============================

  {
    id: "shishio",

    name: "獅子王",

    category: "近侍",

    swordType: "太刀",

    image: "../img/touken/01.webp",

    fullImage: "../img/touken/01.webp",

    intro: "觀月城的近侍。",

    overview:
      "這裡填寫明里與獅子王之間的關係概述。",

    masterView:
      "這裡填寫明里對獅子王的印象與看法。",

    swordView:
      "這裡填寫獅子王對明里的印象與看法。",

    interaction:
      "這裡填寫兩人平時的相處方式、互動習慣。",

    events: [

      {
        date: "初始",

        description:
          "這裡填寫兩人初次相遇時發生的事情。"
      },

      {
        date: "後續",

        description:
          "這裡填寫兩人關係逐漸變化的重要事件。"
      }

    ],

    currentRelation:
      "這裡填寫目前明里與獅子王之間的關係。"

  }

];



/* ==============================
   取得 HTML 元素
============================== */

const characterList =
  document.getElementById("character-list");

const detailSection =
  document.getElementById("detail-section");

const detailContainer =
  document.getElementById("detail-container");

const lightbox =
  document.getElementById("lightbox");

const lightboxImage =
  document.getElementById("lightbox-image");



/* ==============================
   目前選取的人物
============================== */

let currentCharacterId = null;



/* ==============================
   生成人物名錄
============================== */

function renderCharacters() {

  characterList.innerHTML = "";

  characters.forEach(character => {

    const card = document.createElement("div");

    card.className = "character-card";

    card.dataset.id = character.id;

    card.innerHTML = `

      <img
        src="${character.image}"
        alt="${character.name}"
        loading="lazy"
      >

      <div class="character-name">
        ${character.name}
      </div>

      <div class="character-category">
        ${character.category}
      </div>

    `;


    // 點擊人物卡片

    card.addEventListener("click", function () {

      toggleCharacter(character.id);

    });


    characterList.appendChild(card);

  });

}



/* ==============================
   點擊人物卡片
   展開 / 收起詳細資料
============================== */

function toggleCharacter(id) {

  // 如果點擊的是目前已開啟的人物
  // 就收起詳細資料

  if (currentCharacterId === id) {

    closeDetail();

    return;

  }


  // 找到對應人物資料

  const character = characters.find(
    item => item.id === id
  );

  if (!character) return;


  // 更新目前選取人物

  currentCharacterId = id;


  // 更新人物卡片的 active 狀態

  document.querySelectorAll(".character-card").forEach(card => {

    card.classList.toggle(
      "active",
      card.dataset.id === id
    );

  });


  // 顯示詳細資料

  renderDetail(character);

}



/* ==============================
   產生人物詳細資料
============================== */

function renderDetail(character) {

  // 產生重要事件列表

  const eventHTML = character.events.map(event => {

    return `

      <div class="event-item">

        <div class="event-date">
          ${event.date}
        </div>

        <div class="event-description">
          ${event.description}
        </div>

      </div>

    `;

  }).join("");


  // 詳細資料 HTML

  detailContainer.innerHTML = `

    <!-- 人物基本資料 -->

    <div class="detail-header">

      <img
        src="${character.fullImage}"
        alt="${character.name}"
        class="detail-image"
        onclick="openLightbox(this.src)"
        title="點擊查看原圖"
      >

      <div class="detail-title">

        <h2>${character.name}</h2>

        <p>
          ${character.intro}
        </p>

        <p>
          刀種：${character.swordType}
        </p>

        <p>
          關係定位：${character.category}
        </p>

      </div>

    </div>


    <!-- 詳細資料內容 -->

    <div class="detail-content">


      <!-- 關係概述 -->

      <div class="detail-block">

        <h3>關係概述</h3>

        <p>
          ${character.overview}
        </p>

      </div>


      <!-- 雙方印象 -->

      <div class="detail-block">

        <h3>雙方印象</h3>

        <div class="relation-view">

          <div class="relation-item">

            <h4>明里 → ${character.name}</h4>

            <p>
              ${character.masterView}
            </p>

          </div>

          <div class="relation-item">

            <h4>${character.name} → 明里</h4>

            <p>
              ${character.swordView}
            </p>

          </div>

        </div>

      </div>


      <!-- 相處模式 -->

      <div class="detail-block">

        <h3>相處模式</h3>

        <p>
          ${character.interaction}
        </p>

      </div>


      <!-- 重要事件 -->

      <div class="detail-block">

        <h3>重要事件</h3>

        <div class="event-list">

          ${eventHTML}

        </div>

      </div>


      <!-- 現階段關係 -->

      <div class="current-relation">

        <h3>現階段關係</h3>

        <p>
          ${character.currentRelation}
        </p>

      </div>


    </div>

  `;


  // 顯示詳細資料區塊

  detailSection.classList.add("active");


  // 將詳細資料移動到畫面中

  detailSection.scrollIntoView({

    behavior: "smooth",

    block: "start"

  });

}



/* ==============================
   關閉人物詳細資料
============================== */

function closeDetail() {

  currentCharacterId = null;


  // 移除人物卡片的選取狀態

  document.querySelectorAll(".character-card").forEach(card => {

    card.classList.remove("active");

  });


  // 隱藏詳細資料

  detailSection.classList.remove("active");

  detailContainer.innerHTML = "";

}



/* ==============================
   Lightbox 圖片放大功能
============================== */


// 開啟大圖

function openLightbox(imageSrc) {

  lightboxImage.src = imageSrc;

  lightbox.classList.add("active");

  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

}



// 關閉大圖

function closeLightbox() {

  lightbox.classList.remove("active");

  lightbox.setAttribute("aria-hidden", "true");

  lightboxImage.src = "";

  document.body.style.overflow = "";

}



// 點擊圖片外的背景關閉

lightbox.addEventListener("click", function (event) {

  if (event.target === lightbox) {

    closeLightbox();

  }

});



// 防止點擊圖片本身時關閉

lightboxImage.addEventListener("click", function (event) {

  event.stopPropagation();

});



// 按下 ESC 關閉

document.addEventListener("keydown", function (event) {

  if (event.key === "Escape") {

    closeLightbox();

  }

});



/* ==============================
   初始化
============================== */

renderCharacters();

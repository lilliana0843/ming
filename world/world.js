
// ========================================
// 觀月城｜世界觀檔案室
// WORLD ARCHIVE
// ========================================


// 取得所有分類按鈕
const categoryButtons = document.querySelectorAll(".category-btn");

// 取得所有內容區塊
const archiveSections = document.querySelectorAll(".archive-section");


// ========================================
// 01. 分類切換功能
// ========================================

categoryButtons.forEach(button => {

  button.addEventListener("click", () => {

    // 取得按鈕指定的目標分類
    const target = button.dataset.target;


    // 移除所有按鈕的 active
    categoryButtons.forEach(item => {
      item.classList.remove("active");
    });


    // 隱藏所有內容區塊
    archiveSections.forEach(section => {
      section.classList.remove("active");
    });


    // 啟用目前選擇的按鈕
    button.classList.add("active");


    // 顯示指定的內容區塊
    const targetSection = document.getElementById(target);

    if (targetSection) {
      targetSection.classList.add("active");
    }


    // 切換分類後回到頁面上方
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

});


// ========================================
// 02. 名詞搜尋功能
// ========================================


// 取得搜尋框
const glossarySearch = document.getElementById("glossarySearch");

// 取得所有名詞條目
const glossaryItems = document.querySelectorAll(".glossary-item");

// 取得搜尋無結果提示
const noResults = document.querySelector(".no-results");


if (glossarySearch) {

  glossarySearch.addEventListener("input", () => {

    // 取得輸入文字並轉成小寫
    const keyword = glossarySearch.value
      .trim()
      .toLowerCase();


    // 記錄符合搜尋條件的數量
    let visibleCount = 0;


    // 逐一檢查名詞條目
    glossaryItems.forEach(item => {

      // 取得條目內的全部文字
      const content = item.textContent.toLowerCase();


      // 判斷是否包含搜尋文字
      const isMatch = content.includes(keyword);


      // 顯示或隱藏條目
      item.style.display = isMatch ? "" : "none";


      // 統計搜尋結果
      if (isMatch) {
        visibleCount++;
      }

    });


    // 沒有符合的結果時顯示提示
    if (noResults) {
      noResults.style.display =
        visibleCount === 0 ? "block" : "none";
    }

  });

}

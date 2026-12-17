
const tabs = document.querySelectorAll(".tab");
const views = document.querySelectorAll(".timeline-view");

tabs.forEach(tab => {

  tab.addEventListener("click", () => {

    // 取得要顯示的時間線
    const target = tab.dataset.target;

    // 移除所有按鈕的 active
    tabs.forEach(item => {
      item.classList.remove("active");
    });

    // 隱藏所有時間線
    views.forEach(view => {
      view.classList.remove("active");
    });

    // 啟用目前選擇的按鈕
    tab.classList.add("active");

    // 顯示指定時間線
    document.getElementById(target)
      .classList.add("active");

    // 回到頁面頂端
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

});

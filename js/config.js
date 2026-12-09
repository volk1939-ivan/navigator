/* ==========================================================================
   Настройки отправки ответов «Мой ответ» с поддержкой персональных ссылок.
   ========================================================================== */

(function () {
  var defaultEmail = "ilyamironu@mail.ru";
  var defaultTg = "@wkondrw";
  var storageEmailKey = "navigator_custom_email";
  var storageTgKey = "navigator_custom_tg";

  var activeEmail = defaultEmail;
  var activeTg = defaultTg;

  try {
    var params = new URLSearchParams(window.location.search);

    var urlEmail = params.get("email");
    if (urlEmail && urlEmail.indexOf("@") > 0) {
      activeEmail = urlEmail.trim();
      localStorage.setItem(storageEmailKey, activeEmail);
    } else {
      var savedEmail = localStorage.getItem(storageEmailKey);
      if (savedEmail && savedEmail.indexOf("@") > 0) {
        activeEmail = savedEmail;
      }
    }

    var urlTg = params.get("tg");
    if (urlTg) {
      activeTg = urlTg.trim();
      if (activeTg.charAt(0) !== "@") {
        activeTg = "@" + activeTg;
      }
      localStorage.setItem(storageTgKey, activeTg);
    } else if (activeEmail !== defaultEmail) {
      var savedTg = localStorage.getItem(storageTgKey);
      activeTg = savedTg ? savedTg : "";
    }
  } catch (e) {}

  window.CONFIG = {
    EMAIL: activeEmail,
    PROVIDER: "formsubmit",
    ACCESS_KEY: "ВСТАВЬТЕ_КЛЮЧ_WEB3FORMS_ЗДЕСЬ",
    SUBJECT_PREFIX: "Навигатор — ответ читателя",
    LOCAL_STORAGE_KEY: "navigator_reader_id",
    DEBUG: false
  };

  if (activeEmail !== defaultEmail) {
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
        a.setAttribute("href", "mailto:" + activeEmail);
        if (a.textContent.indexOf("@") > -1) {
          a.textContent = activeEmail;
        }
      });

      document.querySelectorAll('a[href*="t.me/"]').forEach(function (a) {
        if (activeTg) {
          var cleanTg = activeTg.replace(/^@/, "");
          a.setAttribute("href", "https://" + "t.me/" + cleanTg);
          a.textContent = activeTg;
        } else {
          var parent = a.parentNode;
          if (parent && parent.tagName === "P") {
            parent.style.display = "none";
          } else {
            a.style.display = "none";
          }
        }
      });

      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
      var node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue) {
          if (node.nodeValue.indexOf(defaultEmail) > -1) {
            node.nodeValue = node.nodeValue.replace(new RegExp(defaultEmail, "g"), activeEmail);
          }
          if (node.nodeValue.indexOf(defaultTg) > -1) {
            node.nodeValue = node.nodeValue.replace(new RegExp(defaultTg, "g"), activeTg);
          }
        }
      }
    });
  }
})();

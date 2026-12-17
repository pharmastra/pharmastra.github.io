      (function () {
        var shown = false;
        function showBootHelp() {
          if (shown || window.__SIM_BOOTED__) return;
          shown = true;
          var box = document.createElement("div");
          box.setAttribute("role", "alert");
          box.style.cssText =
            "position:fixed;inset:0;z-index:200;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#060b18;color:#ffffff;font-family:sans-serif;padding:24px;text-align:center;";
          var msg = document.createElement("p");
          msg.style.cssText = "font-size:14px;line-height:1.7;margin:0;";
          msg.textContent =
            "読み込みが終わりませんでした。通信状態を確認して、開き直してみてください。";
          var btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = "開き直す";
          btn.style.cssText =
            "min-height:48px;padding:0 32px;border:none;border-radius:9999px;background:#06c755;color:#ffffff;font-size:15px;font-weight:700;cursor:pointer;";
          btn.addEventListener("click", function () {
            window.location.reload();
          });
          box.appendChild(msg);
          box.appendChild(btn);
          document.body.appendChild(box);
        }
        window.setTimeout(showBootHelp, 15000);
      })();

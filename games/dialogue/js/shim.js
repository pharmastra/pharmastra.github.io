// 静的公開用: サーバー保存（./actions）を localStorage へ置き換える。
(function(){
  var PREFIX = "lg-dialogue-";
  function get(k){ try { return localStorage.getItem(PREFIX+k); } catch(e){ return null; } }
  function set(k,v){ try { localStorage.setItem(PREFIX+k,v); } catch(e){} }
  var handlers = {
      getHistory: function(){ return {history: get("history")||""}; },
      saveHistory: function(a){ set("history", a.value||""); return {ok:true}; },
      getLifelineUse: function(){ return {value: get("lifelines")||""}; },
      saveLifelineUse: function(a){ set("lifelines", a.value||""); return {ok:true}; },
      getLearnCheck: function(){ return {value: get("learncheck")||""}; },
      saveLearnCheck: function(a){ set("learncheck", a.value||""); return {ok:true}; },
      getRuns: function(){ return {value: get("runs3")||""}; },
      saveRuns: function(a){ set("runs3", a.value||""); return {ok:true}; },
      kwChat: function(){ return {ok:false, text:null, error:"unavailable"}; }
    };
  var origFetch = window.fetch.bind(window);
  window.fetch = function(input, init){
    var url = (typeof input === "string") ? input : (input && input.url) || "";
    if (/\/actions(\?|$)/.test(url) || url.endsWith("/actions")) {
      var body = {};
      try { body = JSON.parse((init && init.body) || "{}"); } catch(e){}
      var fn = handlers[body.action];
      var data;
      try { data = fn ? fn(body.args || {}) : { ok: true }; }
      catch(e){ data = { ok: false, error: String(e) }; }
      return Promise.resolve(new Response(JSON.stringify({ data: data }),
        { status: 200, headers: { "content-type": "application/json" } }));
    }
    return origFetch(input, init);
  };
})();

$(function() {
  // jQueryを記述
    //$("p").fadeOut();
   //$("p").fadeOut(5000);
    $("p").fadeOut(2000,function(){
      alert("フェードアウトしました");
    });
});
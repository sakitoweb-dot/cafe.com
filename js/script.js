
jQuery("#js-menu").on("click" , function () {
    jQuery("#js-drawer").slideToggle();
});

// スクロールしたらボタンが現れる処理
//ウィンドウがスクロールされたら
jQuery(window).scroll( function () {
    // トップから80pxスクロールしたら
    if(jQuery(this).scrollTop() > 80) {
        jQuery("#js-scroll-top").fadeIn(300); //0.3秒かけて表示
     } else {
        jQuery("#js-scroll-top").fadeOut(300);  //0.3秒かけて非表示
        }
})

// ボタンを押したらトップに戻る処理
jQuery("#js-scroll-top").on("click" ,function() {
    jQuery("html, body").animate({ scrollTop:0 },500);
});

//モーダルで画像の拡大表示
jQuery(".menu-img a").click(function(){//画像のdivとaタグがクリックされたら
    var imgSrc = jQuery(this).children().prop("src");//子要素のsrc属性を取得
    jQuery(".menu-bigimg").prop("src",imgSrc);//拡大htmlのsrc属性に上書き
    jQuery(".menu-modal").fadeIn();//フェードイン表示
    jQuery("body").css("overflow", "hidden");//画面下をスクロールさせない
    return false;//aタグの無効化
});
jQuery(window).click(function(){//画面のどこかがクリックされたら
    jQuery(".menu-modal").fadeOut();//フェードアウト表示
    jQuery("body").css("overflow","auto");//スクロールロック解除
});
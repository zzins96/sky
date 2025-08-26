$(function () {
    // gotop 코드
    $('.top').click(function (e) {
        e.preventDefault()
        $('html,body').stop().animate({
            scrollTop: 0
        }, 500)
    })

    // 1) 팝업 열기
    $('#openPopup').on('click', function (e) {
        e.preventDefault()
        $('#popupOverlay').fadeIn(200);
    });

    // 2) 닫기 버튼 클릭
    $('.close-btn').on('click', function () {
        $('#popupOverlay').fadeOut(200);
    });

    // 3) 오버레이(배경) 클릭 시 팝업 닫기
    $('#popupOverlay').on('click', function (e) {
        // 팝업 내용 박스(.popup-content) 내부 클릭은 무시
        if ($(e.target).is('#popupOverlay')) {
            $(this).fadeOut(200);
        }
    });

    $(window).on('scroll', function () {
        $('.pre,.ab,.pre-1,.using, .section2text1').each(function () {
            const elemTop = $(this).offset().top;
            const scrollTop = $(window).scrollTop();
            const windowHeight = $(window).height();

            if (scrollTop + windowHeight > elemTop + 50) {
                // 이미 클래스가 없을 때만 실행
                if (!$(this).hasClass('fadeInUp')) {
                    $(this).addClass('fadeInUp');
                }
            }
            // else 안에 removeClass 안 넣기 → 다시 실행되지 않게
        });
    });

})

// 햄버거 메뉴 토글
$(document).ready(function(){
    // 햄버거 메뉴 열기
    $(".hamburger").click(function(){
        $(".nav-menu").addClass("active");
    });

    // 바깥 영역이나 닫기 버튼으로 닫기
    $(".close-btn").click(function(){
        $(".nav-menu").removeClass("active");
    });

    // 세부 메뉴 토글
    $(".nav-menu ul li > a").click(function(e){
        if ($(window).width() <= 800) {
            e.preventDefault();

            const parentLi = $(this).parent("li");

            if (parentLi.hasClass("active")) {
                parentLi.removeClass("active");
            } else {
                $(".nav-menu ul li").removeClass("active");
                parentLi.addClass("active");
            }
        }
    });
});
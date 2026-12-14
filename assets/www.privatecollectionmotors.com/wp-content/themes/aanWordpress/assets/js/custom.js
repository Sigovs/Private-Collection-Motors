$(window).scroll(function() {
    var scroll = $(window).scrollTop();
    if (scroll >= 30) {
        $(".fixed-top").addClass("addbg");
    } else {
        $(".fixed-top").removeClass("addbg");
    }
});
$("#models-link").click(function() {
    if ($("#models-list").hasClass("show")) {
        $("#models-list").removeClass("show");
    } else {
        $("#models-list").addClass("show");
    }
});

$(document).on('scroll', function() {
    if ($(document).scrollTop() > 86) {
        $('header').addClass('shrink');
    } else {
        $('header').removeClass('shrink');
    }
});
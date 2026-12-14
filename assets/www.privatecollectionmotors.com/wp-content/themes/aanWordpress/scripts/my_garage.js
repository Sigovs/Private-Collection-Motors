var locations = [extractDomain(location.href)];
var pinned_vehicles = {};
//
$(document).ready(function() {
	// $("#savedalerts .viewList,#savedalerts .savelist").slick( {
	// 	fade: false,
	// 	autoplay: false,
	// 	autoplaySpeed: 5000,
	// 	speed: 1500,
	// 	arrows: true,
	// 	dots: false,
	// 	slidesToShow: 4,
	// 	slidesToScroll: 1,
	// 	pauseOnHover: false,
	// 	pauseOnDotsHover: true,
	// 	responsive: [
	// 		{
	// 			breakpoint: 1400,
	// 			settings: {
	// 			slidesToShow: 3,
	// 			slidesToScroll: 1,
	// 			arrows: false,
	// 			dots: false,
	// 			}
	// 		},
	// 		{
	// 		  breakpoint: 1199,
	// 		  settings: {
	// 			slidesToShow: 2,
	// 			slidesToScroll: 1,
	// 			arrows: false,
	// 			dots: false,
	// 		  }
	// 		},
	// 		{
	// 		  breakpoint: 991,
	// 		  settings: {
	// 			slidesToShow: 2,
	// 			slidesToScroll: 1,
	// 			arrows: false,
	// 			dots: false,
	// 		  }
	// 		},
	// 		{
	// 		  breakpoint: 767,
	// 		  settings: {
	// 			slidesToShow: 1,
	// 			slidesToScroll: 1,
	// 			arrows: false,
	// 			dots: false,
	// 		  }
	// 		}]
	// });
    pincountFill();
});

function init_garage() {
    $(".view_more").click(function(e) {
        $(this).parents('.garage_col').find('.hide_this').removeClass("hide_this");
        $(this).hide()
    });
    $("select[name='priceMn']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="priceMx"] option').show();
        $('select[name="priceMx"] option').filter(function() {
            return parseInt($(this).val()) < minP;
        }).hide();
    });
    $("select[name='priceMx']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="priceMn"] option').show();
        $('select[name="priceMn"] option').filter(function() {
            return parseInt($(this).val()) > minP;
        }).hide();
    });
    $("select[name='yearMn']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="yearMx"] option').show();
        $('select[name="yearMx"] option').filter(function() {
            return parseInt($(this).val()) < minP;
        }).hide();
    });
    $("select[name='yearMx']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="yearMn"] option').show();
        $('select[name="yearMn"] option').filter(function() {
            return parseInt($(this).val()) > minP;
        }).hide();
    });
    $("select[name='mileageMn']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="mileageMx"] option').show();
        $('select[name="mileageMx"] option').filter(function() {
            return parseInt($(this).val()) < minP;
        }).hide();
    });
    $("select[name='mileageMx']").on('change', function() {
        var minP = parseInt($(this).val());
        $('select[name="mileageMn"] option').show();
        $('select[name="mileageMn"] option').filter(function() {
            return parseInt($(this).val()) > minP;
        }).hide();
    });
    $("#add_price_carx").click(function(e) {
        e.stopImmediatePropagation();

        if (typeof $.cookie('user_id') == 'undefined' || $.cookie('user_id') == '0') {
            loginPopup();
            return;
        }

        let make = $("#mgg_make").val(),
            model = $("#mgg_model").val(),
            mxYear = $('#yearMx').val(),
            mnYear = $('#yearMn').val(),
            mnPrice = 0,
            mxPrice = $('#priceMx').val();

        if (make) {
            $.post("/isapi_xml.php?module=my_garage", {
                action: "notification_add",
                make: make,
                model: model,
                yearMn: mnYear,
                yearMx: mxYear,
                priceMn: mnPrice,
                priceMx: mxPrice,
            }, function(data, status) {
                if (status === "success") {
                    if (data.type === 'success') {
                        var nitif_el = '<div class="save_car">\
                                            <div class="deteil">\
                                                <div class="car_list_hide">\
                                                    <div>\
                                                        '+ data.message.make +' '+ data.message.model +'\
                                                    </div>\
                                                    <div><span>Year Range:</span>\
                                                        '+ data.message.beginyear +' - '+ data.message.endyear +'\
                                                    </div>\
                                                    <div><span>Price Range:</span> \
                                                        '+ (data.message.highprice ? "$" + number_format(data.message.highprice) : "Any") +'\
                                                    </div>\
                                                </div>\
                                                <div class="sClinks">\
                                                    <span class="notification_delete" data-id="'+ data.message.id +'">\
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="10.917" height="14.036" viewBox="0 0 10.917 14.036">\
                                                                        <path id="ic_delete_forever_24px" d="M5.78,15.476a1.564,1.564,0,0,0,1.56,1.56h6.238a1.564,1.564,0,0,0,1.56-1.56V6.119H5.78ZM7.7,9.924l1.1-1.1,1.661,1.653,1.653-1.653,1.1,1.1-1.653,1.653,1.653,1.653-1.1,1.1-1.653-1.653L8.805,14.33l-1.1-1.1,1.653-1.653ZM13.187,3.78,12.408,3h-3.9l-.78.78H5v1.56H15.917V3.78Z" transform="translate(-5 -3)" fill="#bc0000"/>\
                                                                    </svg>\
                                                        <span>Remove vehicle</span>\
                                                    </span>\
                                                </div>\
                                            </div>\
                                        </div>';

                        $("#notif_car").parent('.garage_col').find('.errors').text('');
                        $("#notif_car").append(nitif_el);
                        $("#notif_count").text(data.count);
                    } else if (data.type === 'error') {
                        alert(data.message);
                    }
                }
            });
        } else {
            alert("Please select at least make.");
        }
    });
    $('.saved_cars_bl').on('click', '.save_car .title', function() {
        $(this).parent().toggleClass("open");
    });
    $('.notif_car').on('click', '.save_car .vv_W', function() {
        $(this).parents('.save_car').toggleClass("open");
    });
    $(".pin:not(.hasFunc)").addClass("hasFunc");
    $(".save_this").click(function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).parents(".car-col").find(".pin").trigger("click");
    });
    $('body').on('click', ".save_this_deteil", function(e) {
        e.preventDefault();
        $(this).parents(".deteil").find(".pin").trigger("click");
    });
    $('.del_alert').on('click', function(e) {
        e.preventDefault();
        $.post("/isapi_xml.php?module=my_garage", {
            action: "delete_alert",
            alert_id: $(this).attr("data-id")
        }, function(data, status) {
            if (status === "success") {
                if (data.type === 'success') {
                    $(".notif_car").find("[data-id='" + data.id + "']").parents(".save_car").remove();
                     $("#alerts_count").text(data.count);
                } else if (data.type === 'error') {
                    alert(data.message);
                }
            }
        });
    });
    $('.notif_car').on('click', '.save_car span.notification_delete', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $.post("/isapi_xml.php?module=my_garage", {
            action: "notification_delete",
            notif_id: $(this).attr("data-id")
        }, function(data, status) {
            if (status === "success") {
                if (data.type === 'success') {
                    $(".notif_car").find("[data-id='" + data.id + "']").parents(".save_car").remove();
                    $("#notif_count").text(data.count);
                } else if (data.type === 'error') {
                    alert(data.message);
                }
            }
        });
    });
    $('.saved_cars_bl').unbind('click').on('click', 'span.del_save', function(e) {
        $.post("/isapi_xml.php?module=my_garage", {
            action: "delete_save",
            car_id: $(this).attr("data-id")
        }, function(data, status) {
            if (status === "success") {
                if (data.type === 'success') {
                    $(".save_car").find("[data-id='" + data.id + "']").parents(".save_car").remove();
                    var count = parseInt($(".pincount .text").text());
                    count = count - 1;
                    count = "0" + count;
                    $(".pincount .text").text(count);
                    $(".hpincount .text").text(count);
                    $("[data-pin='" + data.id + "']").removeClass("active");
                } else if (data.type === 'error') {
                    alert(data.message);
                }
            }
        });
    });
    $('.mygarage-auth-section .inner .form').hide();
    $(".mgg_login").click(function(e) {
        e.preventDefault();
        $('.mygarage-auth-section .inner #login_form').parents(".form").show();
        $('.mygarage-auth-section').fadeIn();
    });
    $('body').on('click', '.mgg_reg', function(e) {
        e.preventDefault();
        $('.mygarage-auth-section .inner #reg_form').parents(".form").show();
        $('.mygarage-auth-section').fadeIn();
    });
    $(".mgg_forgotten").click(function(e) {
        e.preventDefault();
        $('.mygarage-auth-section .inner .form').hide("slow");
        $('.mygarage-auth-section .inner #mgg_lostPasword').parents(".form").show("slow");
    });
    $('.mygarage-auth-section .head .exit').on('click', function(e) {
        e.preventDefault();
        $('.mygarage-auth-section').fadeOut("slow", function() {
            $('.mygarage-auth-section .inner .form').hide();
        });
    });
    $('body').on('click', '#edit_prof', function(e) {
        $('.mygarage-auth-section .inner .form:last-child').hide();
        $("#reg_form button").text('Update').addClass('update');
        $("#reg_form").parents(".form").show();
        $('.mygarage-auth-section').fadeIn();
    });
    $('body').on('click', '.see_notif_list', function(e) {
        e.preventDefault();
        $(this).parents('.hide_deteil').find(".car_list_hide").slideToggle("slow", "linear");
    });
    checkPinned();
}

function pincountFill() {
    $.post("/isapi_xml.php?module=my_garage", {
        action: "get_pined",
    }, function(data, status) {
        if (status === "success") {
            if (data.type === 'success') {
				pinned_vehicles = data.message;
                var count = data.message.length;
                if (count != 10) {
                    count = count;
                }
                $(".pincount span.text").text(count);
                $(".hpincount span.text").text(count);
            } else if (data.type === 'error') {
                $(".pincount span.text").text("00");
                $(".hpincount span.text").text("00");
            }
        }
    });
}

function registerPopup() {
	insertForm('form_register', 'register');
    $('.mygarage-auth-section .inner #form_register').parents(".form").show();
    $('.mygarage-auth-section .inner #form_login').parents(".form").hide();
    $('.mygarage-auth-section').fadeIn();
}

function loginPopup() {
	insertForm('form_login', 'login');
    $('.mygarage-auth-section .inner #form_login').parents(".form").show();
    $('.mygarage-auth-section').fadeIn();
}

function checkPinned(){
	var i = 0;
	while (pinned_vehicles[i]) {

		var ids = pinned_vehicles[i].id;
// console.log(ids);
		$("[data-pin='" + ids + "']").addClass("active");
		i++;
	}
	var count = pinned_vehicles.length;
	if (count != 10) {
		count = count;
	}
}

function pinIt(obj) {
	if (!$(obj).hasClass("pincount")) {
		if (!$(obj).hasClass("active")) {
			$.post("/isapi_xml.php?module=my_garage", {
				action: "pin_it",
				car_id: $(obj).attr("data-pin")
			}, function(data, status) {
				if (status === "success") {
					if (data.type === 'success') {
                        if ($(".saved_cars_bl").length)
                            insert_save_car(data.id);

						$("[data-pin='" + data.id + "']").addClass("active");
                        pinned_vehicles.push({id: data.id});
                        
						var count = parseInt($(".pincount .text").text());
						if (count == 9) {
							count = count + 1;
						} else {
							count = count + 1;
							count = count;
						}
						$(".pincount .text").text(count);
                        $(".hpincount .text").text(count);
					} else if (data.type === 'error') {
                        if (data.message == 'no_user') {
                            loginPopup();
                        } else
                            alert(data.message);
					}
				}
			});
		} else {
			$.post("/isapi_xml.php?module=my_garage", {
				action: "delete_save",
				car_id: $(obj).attr("data-pin")
			}, function(data, status) {
				if (status === "success") {
					if (data.type === 'success') {
						$(".save_car").find("[data-id='" + data.id + "']").parents(".save_car").remove();
                        	var i = 0;
                            while (pinned_vehicles[i]) {
                                if (pinned_vehicles[i].id == data.id)
                                    delete pinned_vehicles[i];
                                i++;
                            }
    
						var count = parseInt($(".pincount .text").text());
						count = count - 1;
						count = count;
						$(".pincount .text").text(count);
                        $(".hpincount .text").text(count);
						$("[data-pin='" + data.id + "']").removeClass("active");
					} else if (data.type === 'error') {
						alert(data.message);
					}
				}
			});
		}
	}
}

function insert_save_car($id) {
    $.post("/isapi_xml.php?module=my_garage", {
        action: "get_car",
        car_id: $id
    }, function(data, status) {
        if (status === "success") {
            if (data.type === 'success') {
                data.message = data.message[0];
                var sold = clink = "";
                if (data.message.sold != "Available") {
                    sold = " (Sold)";
                }
                clink = $("[data-pin='" + data.id + "']").parent().attr('onclick');

                im_url = $("[data-pin='" + data.id + "']").parent().find('img').attr('src');
                var $price;
                if (data.message.price != 0) $price = "$" + number_format(data.message.price);
                else $price = "Call for price";
		   		var save_el =
						'<div class="car_elem col-xs-12 col-sm-4 col-md-3 save_car">\
							<div class="wrap">\
								<div class="titleBox">\
									<a href="javascript:;" onclick="'+ clink +'">\
										' + data.message.year + ' ' + data.message.make + ' ' + data.message.model + sold + '\
									</a>\
								</div>\
								<div class="img_bl">\
									<a href="javascript:;" onclick="'+ clink +'">\
										<img src="' + data.message.image_link + '" alt="' + data.message.vehicle_name + '">\
									</a>\
								</div>\
								<div class="botAction">\
									<div class="controls sClinks">\
										<svg class="active" xmlns="http://www.w3.org/2000/svg" width="10.917" height="14.036" viewBox="0 0 10.917 14.036">\
											<path id="ic_delete_forever_24px" d="M5.78,15.476a1.564,1.564,0,0,0,1.56,1.56h6.238a1.564,1.564,0,0,0,1.56-1.56V6.119H5.78ZM7.7,9.924l1.1-1.1,1.661,1.653,1.653-1.653,1.1,1.1-1.653,1.653,1.653,1.653-1.1,1.1-1.653-1.653L8.805,14.33l-1.1-1.1,1.653-1.653ZM13.187,3.78,12.408,3h-3.9l-.78.78H5v1.56H15.917V3.78Z" transform="translate(-5 -3)" fill="#bc0000"/>\
										</svg>\
										<span class="del_save" data-id="' + data.message.id + '">Remove Vehicle</span>\
									</div>\
									<div class="price">\
										Price: '+ data.message.lower_price +'\
									</div>\
								</div>\
							</div>\
						</div>';
                $(".saved_cars_bl .savelist").append(save_el).find(".error").remove();
            } else if (data.type === 'error') {}
        }
    });
}

function login_submit() {
    $('#login_submit').attr('disabled', 'disabled').text('Processing');
    $.post("/isapi_xml.php?module=user", $('#login_form').serializeArray(), function(text) {

        if (text == 'OK') {
            setTimeout(function() {
                location.href = "";
            }, 3000);
        } else {
            $("#login_form .mgg_error_txt").text("Incorrect login information. Please check your credentials and try again.");
            $('#login_submit').removeAttr('disabled').text('Login');
        }
    });
    return false;
}

function mgg_register_submit() {
//     $('#register_submit').attr('disabled', 'disabled').text('Processing');
    $.post("/isapi_xml.php?module=user&formname=register", $('#reg_form').serializeArray(), function(text) {

        if (text == 'OK') {
            setTimeout(function() {
                location.href = "";
            }, 3000);
        } else {
            $('#register_submit').removeAttr('disabled').text('Register');
            $("#reg_form .mgg_error_txt").text(text);
//             console.log(text);
            grecaptcha.reset();
        }
    });
    return false;
}

function logout() {
    $('#logout_submit').attr('disabled', 'disabled').text('Processing');
    $.get("/isapi_xml.php?module=user&action=logout", function(text) {
        if (text == 'OK') {
            setTimeout(function() {
                location.href = "";
            }, 3000);
        }
    });
    return false;
}

function mgg_send_restore() {
    $.post("/isapi_xml.php?module=my_garage", $('#mgg_lostPasword').serializeArray(), function(text) {
        if (!text.match("^Error")) {
            $("#mgg_lostPasword").html(text);
        } else {
            $("#mgg_lostPasword .mgg_error_txt").text(text);
        }
    });
    return false;
}

function number_format(number, decimals, decPoint, thousandsSep) {
    number = (number + '').replace(/[^0-9+\-Ee.]/g, '')
    var n = !isFinite(+number) ? 0 : +number
    var prec = !isFinite(+decimals) ? 0 : Math.abs(decimals)
    var sep = (typeof thousandsSep === 'undefined') ? ',' : thousandsSep
    var dec = (typeof decPoint === 'undefined') ? '.' : decPoint
    var s = ''
    var toFixedFix = function(n, prec) {
        var k = Math.pow(10, prec)
        return '' + (Math.round(n * k) / k).toFixed(prec)
    }
    s = (prec ? toFixedFix(n, prec) : '' + Math.round(n)).split('.')
    if (s[0].length > 3) {
        s[0] = s[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, sep)
    }
    if ((s[1] || '').length < prec) {
        s[1] = s[1] || ''
        s[1] += new Array(prec - s[1].length + 1).join('0')
    }
    return s.join(dec)
}

function extractDomain(url) {
    var domain;
    if (url.indexOf("://") > -1) {
        domain = url.split('/')[2];
    } else {
        domain = url.split('/')[0];
    }
    domain = domain.split(':')[0];
    return domain;
}

function toggleNotifications(checked) {
    var email = JSON.parse($.cookie('mgg_user'))['email'];
    if (email.length < 5) {
        alert('Error!');
        return false;
    }
    $.get("/isapi_xml.php?module=my_garage&action=toggleNotification&active="+ checked +"&email="+ email, function(text) {
        if (text == "OK")
            alert('Notification turned '+ (checked == true ? 'On' : 'Off') +'.');
        else
            alert('Error! No records changed.');
    });
}

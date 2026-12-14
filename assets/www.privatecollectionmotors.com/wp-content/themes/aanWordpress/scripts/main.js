var $ = jQuery.noConflict();
var megaMenu = true;

//Header Specific Code
$(window).load(function(e){
	//initalize my garage
	init_garage();
	e.preventDefault();

	//detailed page header function
	var header = document.getElementById("header");
	var headerHeight = header.scrollHeight;
	var vdpWrapper = document.getElementById("detailed_page_wrapper");
	vdpWrapper.style.top = headerHeight+'px';

	if(megaMenu){
		$.get( "/isapi_xml.php?module=inventory&header&sold=Available").done( function( text ) {
			var text1 = text.split("\n");
			next_search = [];
			next_search = JSON.parse(text1[1]);
			next_search_totals = JSON.parse(text1[2]);
			$('#'+ 'make_menue').append($(
				'<div class="elm">\
                    <div class="title">\
                        <a href="/inventory/">\
                            View All / '+ text1[0] +'\
                    </a>\
                </div>\
            </div>'));
			var split = Math.ceil(next_search['make'].length/2);
			for(var fld in next_search['make']){
				let value = '',
					totlas = typeof(next_search_totals['make'][next_search['make'][fld]]) != 'undefined' ? ' / '+ next_search_totals['make'][next_search['make'][fld]] : '';
				value = next_search['make'][fld].toUpperCase().replace('_', ' ');
				if (fld <= split) {
					$('#' + 'make_menue').append($(
						'<div class="elm">\
                            <div class="title">\
                            <a href="javascript:;" onclick="location.href=\'inventory/?' + 'make' + '=' + next_search['make'][fld] + '\'">\
                            ' + value + totlas + '\
                        </a>\
                    </div>\
                </div>'));
				}else{
					$('#'+ 'make_menue2').append($(
						'<div class="elm">\
                        <div class="title">\
                            <a href="javascript:;" onclick="location.href=\'inventory/?'+ 'make' +'='+ next_search['make'][fld] +'\'">\
                            '+ value + totlas +'\
                        </a>\
                    </div>\
                </div>'));
				}
			}
		});

		$(".invmenu").click(function(e){
			e.preventDefault();
			$("#headInv").slideToggle();
			if($(window).width()<992){
				$(".menuicBox").trigger('click');
			}

		});
	}

});


var current_listing = '';
var spin_gif = '<img style="margin-top: 200px" src="/wp-content/themes/aanWordpress/images/spin.gif" />';


function nl_subscribe( email, name ){
  if (email.length < 3 || name.length < 3) {
    $('#nl_message_box').html('Please, Fill Out All Fields.');
    return;
  }
  
  name = name.split(' ');
  
  $.get( "isapi_xml.php?module=form_popup&formname=newsletter_subscribe&email="+ email +"&fname="+ name[0] +"&lname="+ name[1] +"&sf" ).done( function( text ) {
    if( text == 'OK' ){
      document.cookie = "nl_subscribe=true";
      $('#nl_message_box').html('You are Now subscribed. Thank You.');
      $('#nl_controls_box').hide();
    }else{
      if( text.indexOf('already exists') > -1 ) document.cookie = "nl_subscribe=true";
      $('#nl_message_box').html(text);
    }
  });
}

var $bannerSlider;
var stickyFooter;
var $ = jQuery.noConflict();
;(function(){
	/*
	 * hide title tooltips on mouse over
	 */
	$( document ).ready(function(){
		var cachedTitle = '';
		$( 'a[title]' ).on( 'mouseenter', function(){
			var $this = $( this );
			cachedTitle = $this.attr( 'title' );
			$this.removeAttr( 'title' );
		}).on( 'mouseleave', function(){
			var $this = $( this );
			if( cachedTitle ) {
				$this.attr( 'title', cachedTitle );
			}
		});
		$("#makeAppoitment:not(.mkLink)").click(function(e){
			e.preventDefault();
			 $('html, body').animate({
					scrollTop: ($($.attr(this, 'href')).offset().top-40)
			}, 500);
		});
	});
	
	$(document).ready(function(){

		
		$(".mobileTabs .tabElement").click(function(){
			$(".mobileTabs .tabElement").removeClass('active');
			$(this).addClass("active");
		});


		setTimeout(function(){
			$('.flexWrap ul li:first-child a').trigger('click');
		},700);


		//featcar height
		// $( '.featBox .fet_car .wrap' ).matchHeight();
		$( '#footer .heightEl' ).matchHeight();
		$( '.serviceBox .container>div' ).matchHeight();
		$( '.modelList .element' ).matchHeight();
		$( '.homeWrap .section  .match' ).matchHeight();
		//New NAvy
		$("#newNavy .makes > li .models .model").click(function (e){
			e.stopPropagation();
		})
		
		$("#newNavy .makes > li").click(function(){
			$("#newNavy .makes > li .models").slideUp("fast");
			$(this).find(".models").slideToggle();
		});
		
		/*
		 * main navigation hamburger menu
		 */
		
		$(".menuicBox").click(function(e){
			e.preventDefault();
			var $this = $( this );
			var wasActive = $( 'header .menuicBox' ).hasClass( 'active' );
			if( wasActive ){
				$( 'header .menuBox' ).slideUp( 'slow', function(){
					$( 'header .menuicBox' ).removeClass( 'active' );
				});
			} else {
				$( 'header .menuBox' ).slideDown( 'slow', function(){
					$( 'header .menuicBox' ).addClass( 'active' );
				});
			}
		});
		
		$( 'header #navbarCollapse > ul > li.menu-item-has-children > a' ).on( 'click', function( e ){
			e.preventDefault();
			var $this = $( this );
			var wasActive = $this.hasClass( 'active' );
			if( wasActive ) {
				$this.removeClass( 'active' );
				$this.parent().find( '.sub-menu' ).slideUp( 'slow', function(){
					$( this ).removeClass( 'active' );
				});
			} else {
				$( 'header .menuBox > ul > li.menu-item-has-children > a' ).removeClass( 'active' );
				$( 'header .menuBox > ul > li.menu-item-has-children .sub-menu' ).slideUp( 'slow', function(){
					$( this ).removeClass( 'active' );
				});
				$this.addClass( 'active' );
				$this.parent().find( '.sub-menu' ).slideDown( 'slow', function(){
					$( this ).addClass( 'active' );
				});
			}
		});
	});
	/* 
	 * main banner slider 
	 */
	$bannerSlider = $( 'banner .slider' );
	$bannerSlider.on( 'init', function(event, slick){
		//$( 'banner .slider .slide' ).matchHeight();
		//$( 'banner .slider .slide .matchy' ).matchHeight();
		$( 'banner .slider .slide[data-slick-index="0"]' ).addClass( 'slide-done' );
		/*
		$( 'banner .slider .slide' ).each( function(){
			var $this = $( this );
			var title = $this.attr( 'data-title' );
			var $dot = $( 'banner ul.slick-dots li:nth-child(' + ( $this.index() + 1 ) + ')' );
			var $span = $( '<span/>' ).text( title );
			$dot.addClass( 'clearfix' ).append( $span );
		});
		*/
	});
	$bannerSlider.on('beforeChange', function(event, slick, currentSlide, nextSlide){
		$( 'banner .slider .slide' ).removeClass( 'slide-done' );
		$( 'section.banner-buttons .type' ).removeClass( 'active' );
		$( 'section.banner-buttons .type[data-index="' + nextSlide + '"]' ).addClass( 'active' );
	});
	$bannerSlider.on('afterChange', function(event, slick, currentSlide, nextSlide){
		$( 'banner .slider .slide[data-slick-index="' + currentSlide + '"]' ).addClass( 'slide-done' );
	});
	$(window).load(function(e){
		e.preventDefault();
		setTimeout(function(){
			/*EVENTS*/			
			$("#main_banner .slider .slick-active .textBox .wrap").addClass("fadeInDown");
			$("#main_banner .slider .slick-active .centerBox .wrap").addClass("zoomIn");
			$("#main_banner .slider .slick-active .leftBox .wrap").addClass("fadeInLeft");
			$("#main_banner .slider .slick-active .rightBox .wrap").addClass("fadeInRight");
			
		},700);
	});
	$( document ).ready( function(){

		$("#main_banner .slider").slick( {
			fade: true,
			autoplay: true,
			autoplaySpeed: 5000,
			speed: 1500,
			arrows: false,
			dots: true,
			pauseOnHover: false,
			pauseOnDotsHover: true,
		});

		var $video2 = $( '.home-vid' );
		if($video2.length>0){
			$video2[ 0 ].play();
		}

		
		$video2.bind( 'ended', function( ) {
			$("#main_banner .slider").slick('slickPlay');
			$("#main_banner .slider").slick('slickNext');
			if($(".menuicBox").hasClass("notMob") && !$(".menuicBox").hasClass("active")){
				$(".menuicBox").trigger("click");
			}
		});

		/*EVENTS*/	
		$('#main_banner .slider').on('beforeChange', function(event, slick, currentSlide, nextSlide){			
			$(this).find(".textBox .wrap").removeClass("fadeInDown");
			$(this).find(".textBox .wrap").addClass("fadeOut");
			
			$(this).find(".centerBox .wrap").removeClass("zoomIn");
			$(this).find(".centerBox .wrap").addClass("fadeOut");

			$(this).find(".leftBox .wrap").removeClass("fadeInUp");
			$(this).find(".leftBox .wrap").addClass("fadeOut");
			
			$(this).find(".rightBox .wrap").removeClass("fadeInRight");
			$(this).find(".rightBox .wrap").addClass("fadeOut");			
		});

		$('#main_banner .slider').on('afterChange', function(event, slick, currentSlide, nextSlide){
			$(this).find(".textBox .wrap").removeClass("fadeOut");
			$(this).find(".textBox .wrap").addClass("fadeInDown");
			
			$(this).find(".centerBox .wrap").removeClass("fadeOut");
			$(this).find(".centerBox .wrap").addClass("zoomIn");

			$(this).find(".leftBox .wrap").removeClass("fadeOut");
			$(this).find(".leftBox .wrap").addClass("fadeInLeft");
			
			$(this).find(".rightBox .wrap").removeClass("fadeOut");
			$(this).find(".rightBox .wrap").addClass("fadeInRight");		
		});

		$('#main_banner .slider').on('afterChange', function(event, slick, currentSlide, nextSlide){
			var dataId = $('.slick-active').attr("data-slick-index");
			if($(window).width()>991 && dataId == 0){
				if($( '.home-vid' ).length){
					$("#main_banner .slider").slick('slickPause');
					var $video1 = $( '.home-vid' );
					$video1[ 0 ].play();
					$video1.bind( 'ended', function( ) {
						$("#main_banner .slider").slick('slickPlay');
						$("#main_banner .slider").slick('slickNext');
						if($(".menuicBox").hasClass("notMob") && !$(".menuicBox").hasClass("active")){
							$(".menuicBox").trigger("click");
						}
					});
				}else{
					setTimeout(function(){
						if($(".menuicBox").hasClass("notMob") && !$(".menuicBox").hasClass("active")){
							$(".menuicBox").trigger("click");
						}
					},4000);
				}
			}
		});
		/*END EVENTS*/
		
		$("banner .slider .item .searchBox input").on("focusin", function(e){
			$("#main_banner .slider").slick('slickPause');
		}).on("focusout", function(e){
			$("#main_banner .slider").slick('slickPlay');
		});
	
	
		if($(window).width()>991){
			
			if($( '#videobg' ).length){
				$("#main_banner .slider").slick('slickPause');
				var $video1 = $( '#videobg' );
				$video1[ 0 ].play();
				$video1.bind( 'ended', function( ) {			
					$("#main_banner .slider").slick('slickPlay');
					$("#main_banner .slider").slick('slickNext');
					if($(".menuicBox").hasClass("notMob") && !$(".menuicBox").hasClass("active")){
						$(".menuicBox").trigger("click");
					}				
					$video1[ 0 ].play();
				});
			}else{
				setTimeout(function(){
					if($(".menuicBox").hasClass("notMob") && !$(".menuicBox").hasClass("active")){
						$(".menuicBox").trigger("click");
					}	
				},4000);
			}
		}	
	});
	/*
	 * models
	 */
	$( '.models-section .listing-holder .arrows .arrow ' ).on( 'click', function( e ){
		var $this = $( this );
		var step = -1;
		if( $this.hasClass( 'arrow-right' ) ) {
			step = 1;
		}
		var $list = $( '.models-section .listing-holder .listing' );
		$list.animate( {
			scrollLeft: $list.scrollLeft() + ( $( '.models-section .listing-holder .listing .item' ).outerWidth() * 2 ) * step,
			duration: 1000,
			easing: 'linear'
		});
	});
	
	/* 
	 * matched height 
	 */
	$( document ).ready( function(){
		$( '.models-section .matchy' ).matchHeight();
		$( '.actions-section .action .matchy' ).matchHeight();
		$( '.directions-section .matchy' ).matchHeight();
		$( '.about-section .rate .matchy' ).matchHeight();
		$( '.randomCars .featBox .fet_car .frame' ).matchHeight();
		$('.topMatch').matchHeight();
		$('.shopMatch').matchHeight();
		//$( '.randomCars .featBox .fet_car .wrap' ).matchHeight();
	});
	
	/*
	 * stop propagation
	 */
	$( 'body' ).on( 'click', '.stopprop', function( e ){
		e.stopPropagation();
	});

	/* 
	 * fancybox
	 */
	$( document ).ready( function(){
		//$( '.fancybox' ).fancybox();
	});
	
	/*
	 * datepicker
	 */
	Date.parseDate = function( input, format ){
		// you code for convert string to date object
		// simplest variant - use native Date.parse, not given format parametr
		return Date.parse(input);
	};
	Date.prototype.dateFormat = function( format ){
		var d = this;
		var date = (d.getUTCMonth()+1) + '/' + (d.getUTCDate()) + '/' + (d.getUTCFullYear());
		return date;
	};
	$( document ).ready( function(){
		var d = new Date();
		var date = (d.getUTCMonth()+1) + '/' + (d.getUTCDate()) + '/' + (d.getUTCFullYear());
		jQuery( '.datepicker' ).datetimepicker({
			//value: date,
			mark: false,
			timepicker: false,
			format: 'm/d/Y',
			formatDate: 'm/d/Y',
			inline: false,
			startDate: new Date()
		});
	});
	

	/* 
	 * misc js goes here:
	 */
	 
	$(document).ready(function(){
		$(".bannerWrap").slick({
			fade: false,
			autoplay: true,
			autoplaySpeed: 5000,
			speed: 1500,
			arrows: false,
			dots: false,
			slidesToShow: 1,
			slidesToScroll: 1,
		});
		$(".randomCars .featBox").slick( {
			fade: false,
			autoplay: false,
			autoplaySpeed: 5000,
			speed: 1500,
			arrows: false,
			dots: false,
			slidesToShow: 4,
			slidesToScroll: 2,
			pauseOnHover: false,
			pauseOnDotsHover: true,
			customPaging : function(slider, i){
				return '<button><div></div></button>';
			},
			responsive: [
			{
			  breakpoint: 1400,
			  settings: {
				slidesToShow: 4,
				slidesToScroll: 1,
				arrows: false,
				dots: false,
			  }
			},
			{
			  breakpoint: 1199,
			  settings: {
				slidesToShow: 2,
				slidesToScroll: 1,
				arrows: false,
				dots: false,
			  }
			},
			{
			  breakpoint: 991,
			  settings: {
				slidesToShow: 2,
				slidesToScroll: 1,
				arrows: false,
				dots: false,
			  }
			},
			{
			  breakpoint: 767,
			  settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				arrows: false,
				dots: false,
			  }
			}
			]
		});
		checkPinned();
	});
})();

$( document ).ready(function(){
	"use strict";
	$(".modelList .element .titleBox, .frame").click(function(){
		if($(this).parent().hasClass("active")){
			$(this).parent().removeClass("active");
		}else{
			$(".modelList .element").removeClass("active");
			$(this).parent().addClass("active");
		}
	});

	$(".homeWrap .testimonials").slick( {
		fade: false,
		autoplay: true,
		autoplaySpeed: 5000,
		speed: 1500,
		arrows: false,
		dots: false,
		pauseOnHover: false,
		pauseOnDotsHover: false,
	});
});
$(document).ajaxComplete(function() {
	checkPinned();
});
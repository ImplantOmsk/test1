$(document).ready(function() {

	$('.menu-mob').click(function(){
		if ($(this).hasClass('active')) {
			$('.top-menu-wrap').fadeOut(300);
		} else {
			$('.top-menu-wrap').fadeIn(300);
		}
		$('.menu-mob').toggleClass('active');
	});
	
	$('li.parent').click(function(){
		$(this).toggleClass('active');
	});
	$('.menu a').each(function () {
		if ($(this).hasClass('active')) { 
			$elem = $(this);
			$elem.parents('li').parents('li').addClass('active');
			
			if ($(window).width() <= 1100) {
				$elem.addClass('active');
				$elem.parents('li').parents('li').addClass('active');
			}
		}
	});

	$('.top-contacts-form').click(function(){
		Fancybox.show([{ src: "#contacts-form", type: "inline" }]);
	});

	$('.footer-contacts-form').click(function(){
		Fancybox.show([{ src: "#contacts-form", type: "inline" }]);
	});

	$('.footer-letter-form').click(function(){
		Fancybox.show([{ src: "#letter-form", type: "inline" }]);
	});

	//scroll to top
	$(window).scroll(function(){
		if ($(this).scrollTop() > 800) {
			$('.scrollup').fadeIn();
			} else {
			$('.scrollup').fadeOut();
		}
	});
	$('.scrollup').click(function(){
		$("html, body").animate({ scrollTop: 0 }, 800);
			return false;
	});
	
	$(".top-contacts-search").click(function() {
		$('.top-search').fadeIn(300);
		$('.top-search').css('display','flex');
	});
	$('.top-search-close').click(function(){
	    $('.top-search').fadeOut(300);
	});
	
	$(window).resize(function(){
		if ($(this).width() >= 1100) {
			$('.top-menu-wrap').css('display','block');
			$('.parent').removeClass('active');
			$('.menu-mob').removeClass('active');
		} else {
			if (!($('.menu-mob').hasClass('active'))) {
				$('.top-menu-wrap').css('display','none');
			}
		} 
	});
	
	$(".owl-carousel").owlCarousel({
		loop: true,
		dots:true,
		autoplay: true,
		autoplayTimeout : 3000,
		autoplayHoverPause: true,
		smartSpeed: 500,
		items : 1
	});
	
	var tabs = $('#tabs');
    $('.tabs-content > div', tabs).each(function(i){
        if ( i != 0 ) {
			$(this).hide(0);
			$('.tabs-img').hide(0);
			$('#tab1-img').show();
		}
    });
    tabs.on('click', '.tabs a', function(e){
        e.preventDefault();
        var tabId = $(this).attr('href');
        var tabImg = tabId + '-img';
        $('.tabs a',tabs).removeClass();
        $(this).addClass('active');
        $('.tabs-content > div', tabs).hide(0);
        $(tabId).show();
        $('.tabs-img').hide(0);
        $(tabImg).show();
		
    });

});
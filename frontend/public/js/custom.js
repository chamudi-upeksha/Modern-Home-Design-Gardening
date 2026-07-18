window.initAnimations = function() {
    "use strict";

    var wind = $(window);

    // ScrollIt
    if ($.scrollIt) {
        $.scrollIt({
            upKey: 38,
            downKey: 40,
            easing: 'swing',
            scrollTime: 600,
            activeClass: 'active',
            onPageChange: null,
            topOffset: -70
        });
    }

    // Navbar scrolling background
    wind.on("scroll", function () {
        var bodyScroll = wind.scrollTop(),
            navbar = $(".navbar"),
            logo = $(".navbar .logo> img");
        if (bodyScroll > 100) {
            navbar.addClass("nav-scroll");
            logo.attr('src', 'img/logo.png');
        } else {
            navbar.removeClass("nav-scroll");
            logo.attr('src', 'img/logo.png');
        }
    });

    // Close navbar-collapse when a  clicked
    $(".navbar-nav .dropdown-item a").on('click', function () {
        $(".navbar-collapse").removeClass("show");
    });

    // Close mobile menu "on click"
    var navMain = $(".navbar-collapse");
    navMain.on("click", "a", null, function () {
        navMain.collapse('hide');
    });

    // Sections background image from data background
    var pageSection = $(".bg-img, section");
    pageSection.each(function (indx) {
        if ($(this).attr("data-background")) {
            $(this).css("background-image", "url(" + $(this).data("background") + ")");
        }
    });

    // Isotope Active
    if ($.fn.imagesLoaded) {
        $('.bauen-project-items').imagesLoaded(function () {
            $('.bauen-project-filter li').on('click', function () {
                $(".bauen-project-filter li").removeClass("active");
                $(this).addClass("active");
                var selector = $(this).attr('data-filter');
                $(".bauen-project-items").isotope({
                    filter: selector,
                    animationOptions: { duration: 750, easing: 'linear', queue: false }
                });
                return false;
            });
            $(".bauen-project-items").isotope({ itemSelector: '.single-item', layoutMode: 'masonry' });
        });

        $('.bauen-gallery-items').imagesLoaded(function () {
            $('.bauen-gallery-filter li').on('click', function () {
                $(".bauen-gallery-filter li").removeClass("active");
                $(this).addClass("active");
                var selector = $(this).attr('data-filter');
                $(".bauen-gallery-items").isotope({
                    filter: selector,
                    animationOptions: { duration: 750, easing: 'linear', queue: false }
                });
                return false;
            });
            $(".bauen-gallery-items").isotope({ itemSelector: '.single-item', layoutMode: 'masonry' });
        });
    }

    // Animations
    var contentWayPoint = function () {
        var i = 0;
        if($.fn.waypoint) {
            $('.animate-box').waypoint(function (direction) {
                if (direction === 'down' && !$(this.element).hasClass('animated')) {
                    i++;
                    $(this.element).addClass('item-animate');
                    setTimeout(function () {
                        $('body .animate-box.item-animate').each(function (k) {
                            var el = $(this);
                            setTimeout(function () {
                                var effect = el.data('animate-effect');
                                if (effect === 'fadeIn') el.addClass('fadeIn animated');
                                else if (effect === 'fadeInLeft') el.addClass('fadeInLeft animated');
                                else if (effect === 'fadeInRight') el.addClass('fadeInRight animated');
                                else el.addClass('fadeInUp animated');
                                el.removeClass('item-animate');
                            }, k * 200, 'easeInOutExpo');
                        });
                    }, 100);
                }
            }, { offset: '85%' });
        }
    };
    contentWayPoint();

    // YouTubePopUp
    if($.fn.YouTubePopUp) {
        $("a.vid").YouTubePopUp();
    }

    // Testimonials owlCarousel
    if($.fn.owlCarousel) {
        $('.testimonials .owl-carousel').owlCarousel({
            loop: true, margin: 30, mouseDrag: true, autoplay: false, dots: true, nav: false,
            navText: ["<span class='lnr ti-angle-left'></span>", "<span class='lnr ti-angle-right'></span>"],
            responsiveClass: true, responsive: { 0: { items: 1 }, 600: { items: 1 }, 1000: { items: 1 } }
        });

        $('.projects .owl-carousel').owlCarousel({
            loop: true, margin: 30, mouseDrag: true, autoplay: true, smartSpeed: 2000, dots: true,
            autoplayHoverPause: true, responsiveClass: true,
            responsive: { 0: { items: 1 }, 600: { items: 2 }, 1000: { items: 3 } }
        });

        var owl = $('.header .owl-carousel');
        $('.slider .owl-carousel').owlCarousel({
            items: 1, loop: true, dots: false, margin: 0, autoplay: true, autoplayTimeout: 5000, nav: true,
            navText: ['<i class="ti-angle-left" aria-hidden="true"></i>', '<i class="ti-angle-right" aria-hidden="true"></i>']
        });
        $('.slider-fade .owl-carousel').owlCarousel({
            items: 1, loop: true, dots: false, margin: 0, autoplay: true, autoplayTimeout: 5000, animateOut: 'fadeOut', nav: true,
            navText: ['<i class="ti-angle-left" aria-hidden="true"></i>', '<i class="ti-angle-right" aria-hidden="true"></i>']
        });
        owl.on('changed.owl.carousel', function (event) {
            var item = event.item.index - 2;
            $('h4, h1, p, .butn-light').removeClass('animated fadeInUp');
            $('.owl-item').not('.cloned').eq(item).find('h4, h1, p, .butn-light').addClass('animated fadeInUp');
        });

        // Slider Grid Background owlCarousel *
        $('.slider-grid-bg .owl-carousel').owlCarousel({
            loop: true, margin: 30, mouseDrag: true, autoplay: true, smartSpeed: 2000, navigateByImgClick: true,
            dots: true, nav: false, autoplayHoverPause: false,
            navText: ["<span class='lnr ti-angle-left'></span>", "<span class='lnr ti-angle-right'></span>"],
            responsiveClass: true, responsive: { 0: { items: 1, dots: true, nav: false }, 600: { items: 2, dots: true, nav: false }, 1000: { items: 3 } }
        });

        // Slider Grid img owlCarousel *
        $('.grid-img .owl-carousel').owlCarousel({ autoplay: true });
        
        // Clients owlCarousel
        $('.clients .owl-carousel').owlCarousel({
            loop: true, margin: 30, mouseDrag: true, autoplay: true, dots: false, responsiveClass: true,
            responsive: { 0: { margin: 10, items: 3 }, 600: { items: 3 }, 1000: { items: 5 } }
        });
    }

    // MagnificPopup
    if($.fn.magnificPopup) {
        $(".img-zoom").magnificPopup({
            type: "image", closeOnContentClick: !0, mainClass: "mfp-fade",
            gallery: { enabled: !0, navigateByImgClick: !0, preload: [0, 1] }
        });
        $('.magnific-youtube, .magnific-vimeo, .magnific-custom').magnificPopup({
            disableOn: 700, type: 'iframe', mainClass: 'mfp-fade', removalDelay: 300, preloader: false, fixedContentPos: false
        });
    }

    //  Scroll back to top
    var progressPath = document.querySelector('.progress-wrap path');
    if (progressPath) {
        var pathLength = progressPath.getTotalLength();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
        progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';
        var updateProgress = function () {
            var scroll = $(window).scrollTop();
            var height = $(document).height() - $(window).height();
            var progress = pathLength - (scroll * pathLength / height);
            progressPath.style.strokeDashoffset = progress;
        }
        updateProgress();
        $(window).scroll(updateProgress);
        var offset = 150;
        var duration = 550;
        jQuery(window).on('scroll', function () {
            if (jQuery(this).scrollTop() > offset) {
                jQuery('.progress-wrap').addClass('active-progress');
            } else {
                jQuery('.progress-wrap').removeClass('active-progress');
            }
        });
        jQuery('.progress-wrap').on('click', function (event) {
            event.preventDefault();
            jQuery('html, body').animate({ scrollTop: 0 }, duration);
            return false;
        });
    }

    // Accordion Box
    if ($(".accordion-box").length) {
        $(".accordion-box").on("click", ".acc-btn", function () {
            var outerBox = $(this).parents(".accordion-box");
            var target = $(this).parents(".accordion");
            if ($(this).next(".acc-content").is(":visible")) {
                $(this).removeClass("active");
                $(this).next(".acc-content").slideUp(300);
                $(outerBox).children(".accordion").removeClass("active-block");
            } else {
                $(outerBox).find(".accordion .acc-btn").removeClass("active");
                $(this).addClass("active");
                $(outerBox).children(".accordion").removeClass("active-block");
                $(outerBox).find(".accordion").children(".acc-content").slideUp(300);
                target.addClass("active-block");
                $(this).next(".acc-content").slideDown(300);
            }
        });
    }

    // Slider Grid Background logic
    (function () {
        var imageElements = document.querySelectorAll('.grid-img');
        var itemElements = document.querySelectorAll('.grid-con');
        if (itemElements.length) {
            itemElements.forEach(function (item, index) {
                item.addEventListener('mouseenter', function () {
                    imageElements.forEach(function (image) { image.classList.remove('grid-img-active'); });
                    itemElements.forEach(function (card) { card.classList.remove('grid-con-active'); });
                    item.classList.add('grid-con-active');
                    if(imageElements[index]) {
                        imageElements[index].classList.add('grid-img-active');
                    }
                });
            });
        }
    })();
    
    // Cursor setup
    var cursor = document.querySelector('.cursor');
    var cursorinner = document.querySelector('.cursor2');
    var a = document.querySelectorAll('a');
    
    if (cursor && cursorinner) {
        document.addEventListener('mousemove', function(e){
          cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`
          cursorinner.style.left = e.clientX + 'px';
          cursorinner.style.top = e.clientY + 'px';
        });
        
        document.addEventListener('mousedown', function(){
          cursor.classList.add('click');
          cursorinner.classList.add('cursorinnerhover')
        });
        
        document.addEventListener('mouseup', function(){
          cursor.classList.remove('click')
          cursorinner.classList.remove('cursorinnerhover')
        });
        
        a.forEach(item => {
          item.addEventListener('mouseover', () => { cursor.classList.add('hover'); });
          item.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); });
        });
    }
    
    // Preloader
    if (typeof Pace !== 'undefined') {
        Pace.on('done', function () {
            $('#preloader').delay(500).fadeOut(800);
        });
    } else {
        $('#preloader').delay(500).fadeOut(800);
    }
};

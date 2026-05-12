$(document).ready(function() {

    // --- 1. Animation barres compétences au scroll ---
    var animated = false;
    $(window).on('scroll load', function() {
        var skillsSection = $('#skills');
        if (skillsSection.length && !animated) {
            var top_of_element = skillsSection.offset().top;
            var bottom_of_screen = $(window).scrollTop() + $(window).innerHeight();
            if (bottom_of_screen > top_of_element + 100) {
                $('.skill-level').each(function() {
                    var percent = $(this).data('percent');
                    $(this).css('width', percent);
                });
                animated = true;
            }
        }
    });

    // --- 2. Accordéon Formation jQuery ---
    $('.acc-header').click(function() {
        var body = $(this).next('.acc-body');
        var arrow = $(this).find('.acc-arrow');

        // Fermer tous les autres
        $('.acc-body').not(body).slideUp(300);
        $('.acc-arrow').not(arrow).removeClass('open');

        // Ouvrir/fermer celui cliqué
        body.slideToggle(300);
        arrow.toggleClass('open');
    });

    // --- 3. Smooth Scroll ---
    $('a[href*="#"]').not('[href="#"]').not('[href="#0"]').click(function(event) {
        if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
            var target = $(this.hash);
            target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
            if (target.length) {
                event.preventDefault();
                $('html, body').animate({
                    scrollTop: target.offset().top - 70
                }, 800);
            }
        }
    });

    // --- 4. Navbar shadow scroll ---
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').css('box-shadow', '0 2px 10px rgba(0,0,0,0.1)');
        } else {
            $('.navbar').css('box-shadow', 'none');
        }
    });

    // --- 5. Fade up au scroll ---
    function checkFadeUp() {
        $('.fade-up').each(function() {
            var top = $(this).offset().top;
            var bottom_of_screen = $(window).scrollTop() + $(window).height();
            if (bottom_of_screen > top + 60) {
                $(this).addClass('visible');
            }
        });
    }
    $(window).scroll(checkFadeUp);
    checkFadeUp();

});
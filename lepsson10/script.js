
$(function () {
    $('.box').on('click', function () {
        $(this).animate({
            left: '500px',
            top: '300px'
        }, 2000);
    });
});

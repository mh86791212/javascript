
$(function () {

    $(".fade-button").on("click", function () {

        if ($(".fade-image").is(":animated")) {
            return;
        }

        if ($(".fade-image").is(":visible")) {
            $(this).text("フェードイン");
        } else {
            $(this).text("フェードアウト");
        }

        $(".fade-image").fadeToggle(1500);

    });

});

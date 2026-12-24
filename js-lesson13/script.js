$(function () {

    $(".button").on("click", function () {

        let color = $(".input").val();

        if (color === "赤") {
            $(".box").css("background-color", "red");

        } else if (color === "青") {
            $(".box").css("background-color", "blue");

        } else {
            $(".box").css("background-color", "green");
        }

    });

});

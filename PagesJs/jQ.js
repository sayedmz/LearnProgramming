function CourseJQ() {
  // jq1
  $("#jq1Btn").on("click", function () {
    $("#jq1p").text("Hello mouhamad");
  });
  // jq2
  $("#jq2Btn").on("click", function () {
    $("#jq2p").html("<b>Mouhammad</b>");
  });
  // jq3
  $("#jq3Btn").on("click", function () {
    $("#jq3p").text($("#jq3Inp").val());
  });
  // jq4
  $("#jq4Btn").on("click", function () {
    $("#jq4Box").css("background", "red");
  });
  // jq5
  $("#jq5Btn").on("click", function () {
    $("#jq5Box").addClass("active");
  });
  // jq6
  $("#jq6Btn").on("click", function () {
    $("#jq6Box").removeClass("active");
  });
  // jq7
  $("#jq7Btn").on("click", function () {
    $("#jq7Box").toggleClass("active");
  });
  // jq8
  $("#jq8Btn").on("click", function () {
    $("#box8").text($("#jq8Box").hasClass("active"));
  });

  // jq11
  $("#jq11Btn").on("click", function () {
    $("#jq11Box").hide();
  });
  // jq12
  $("#jq12Btn").on("click", function () {
    $("#jq12Box").show();
  });
  // jq13
  $("#jq13Btn").on("click", function () {
    $("#jq13Box").fadeIn();
  });
  // jq14
  $("#jq14Btn").on("click", function () {
    $("#jq14Box").fadeOut();
  });
  // jq15
  $("#jq15Btn").on("click", function () {
    $("#jq15Box").fadeTo("slow", 0.3);
  });
  // jq16
  $("#jq16Btn").on("click", function () {
    $("#jq16List").append("<li>Item</li>");
  });
  //jq17
  $("#jq17Btn").on("click", function () {
    $("#jq17List").prepend("<li>Item</li>");
  });
  //jq18
  $("#jq18Btn").on("click", function () {
    $("#jq18Box").before("<p>Before</p>");
  });
  //jq19
  $("#jq19Btn").on("click", function () {
    $("#jq19Box").after("<p>After</p>");
  });
  //jq20

  $(document).ready(function () {
    $("#jq20Btn").on("click", function () {
      $("#jq20Box").animate({ top: "20000px" }, 1000);
    });
  });
  // hq21
  $("#btn21").on("click", function () {
    $("#box21").animate({ left: "200px" }, 1000);
  });
  //   jq22
  $("#btn22").on("click", function () {
    $("#box22").animate(
      {
        width: "200px",
        height: "200px",
      },
      800,
    );
  });
  // jq23
  $("#btn23").on("click", function () {
    $("#box23")
      .animate({ left: "150px" }, 600)
      .animate({ bottom: "100px" }, 600)
      .animate({ opacity: 0.5 }, 600);
  });
  //jq24
  $("#btn24").on("click", function () {
    var pos = $("#box24").offset();
    alert("Top: " + pos.top + " Left: " + pos.left);
  });
  //   jq25
  $("#btn25").on("click", function () {
    $("#box25").offset({
      top: 5100,
      left: 500,
    });
  });
}

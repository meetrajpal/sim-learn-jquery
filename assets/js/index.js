$(document).ready(() => {
  const body = $("body");

  body.append("<h1> First JQuery </h1>");

  const main = $("<div>", { id: "main" });

  main.html("<h2>This is main div!!</h2>");

  main.appendTo(body);

  // main.on("click", function () {
  //   $(this).css("box-shadow", "5px 5px 10px");
  // });

  main.click(function () {
    $(this).css("box-shadow", "5px 5px 10px");
  });

  // main.hover(
  //   function () {
  //     $(this).css("border", "1px solid black");
  //   },
  //   function () {
  //     $(this).css("border", "none");
  //   },
  // );

  main.hover(function () {
    $(this).toggleClass("border border-danger");
  });

  body.append("<br><br>");

  const showBtn = $("<button>", { text: "Show" });
  showBtn.appendTo(body);

  const hideBtn = $("<button>", { text: "Hide" });
  hideBtn.appendTo(body);

  hideBtn.click(() => {
    main.hide();
  });

  showBtn.click(() => {
    main.show();
  });

  body.append("<br><br>");

  const fadeInBtn = $("<button>", { text: "Fade In" });
  fadeInBtn.appendTo(body);

  const fadeOutBtn = $("<button>", { text: "Fade Out" });
  fadeOutBtn.appendTo(body);

  fadeInBtn.click(() => {
    main.fadeIn("slow", () => {
      alert("done");
    });
  });

  fadeOutBtn.click(() => {
    main.fadeOut(500);
  });

  body.append("<br><br>");

  const toggleBtn = $("<button>", { text: "Toggle" });
  toggleBtn.appendTo(body);

  toggleBtn.click(() => {
    main.toggle(2000);
  });

  body.append("<br><br>");

  const slideUpBtn = $("<button>", { text: "Slide Up" });
  slideUpBtn.appendTo(body);

  const slideDownBtn = $("<button>", { text: "Slide Down" });
  slideDownBtn.appendTo(body);

  const toggleSldieBtn = $("<button>", { text: "Toggle Sldie" });
  toggleSldieBtn.appendTo(body);

  slideUpBtn.click(() => {
    main.slideUp("slow", () => {
      alert("done");
    });
  });

  slideDownBtn.click(() => {
    main.slideDown(500);
  });

  toggleSldieBtn.click(() => {
    main.slideToggle(2000);
  });

  body.append("<br><br>");

  const animateBtn = $("<button>", { text: "Animate" });
  animateBtn.appendTo(body);

  animateBtn.click(() => {
    main.animate({ marginLeft: "100px" }, 2000);
    main.animate({ marginTop: "100px" }, 2000);
    main.animate({ marginLeft: "0px" }, 2000);
    main.animate({ marginTop: "0px" }, 2000);
  });

  body.append("<br><br>");

  const container = $("<div>", { class: "container" });

  main.wrap(container);

  // main.empty();
  // main.remove();
  // main.replaceWith("<div>replaced</div>");

  body.append("<br><br>");

  const incFSBtn = $("<button>", { text: "Increase Font Size" });
  incFSBtn.appendTo(body);

  incFSBtn.click(() => {
    $("#main > h2").css("font-size", "+=4px");
  });

  const decFSBtn = $("<button>", { text: "Decrease Font Size" });
  decFSBtn.appendTo(body);

  decFSBtn.click(() => {
    $("#main > h2").css("font-size", "-=4px");
  });

  body.append("<br><br>");
});

(function () {
  var INTEGRATION = "nordin";

  function mount(options) {
    if (typeof MedAppWidget === "undefined") return;
    MedAppWidget.mount(Object.assign({ integration: INTEGRATION }, options || {}));
  }

  function optionsFrom(el) {
    var kind = el.getAttribute("data-med-app") || el.id;
    if (kind === "doctor" || kind === "child_doctor" || kind === "button_doctor" || kind === "button_child_doctor") {
      return { doctorId: el.dataset.doctorId };
    }
    if (kind === "direction" || kind === "button_direction") {
      return { directionId: el.dataset.directionId };
    }
    if (kind === "account" || kind === "button_account") {
      return { userId: el.dataset.userId };
    }
    if (kind === "feedback" || kind === "button_feedback") {
      return { appointmentId: el.dataset.appointmentId };
    }
    return {};
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-med-app], #button, #button_doctor, #button_child_doctor, #button_direction, #button_account, #button_feedback").forEach(function (el) {
      if (el.dataset.medBound) return;
      el.dataset.medBound = "1";
      el.addEventListener("click", function () {
        mount(optionsFrom(el));
      });
    });

    var params = new URLSearchParams(window.location.search);
    var uid = params.get("uid");
    if (uid && document.getElementById("button_account")) {
      mount({ userId: uid });
    }

    var utr = params.get("utr");
    if (utr && document.getElementById("button_feedback")) {
      mount({ appointmentId: utr });
    }
  });
})();

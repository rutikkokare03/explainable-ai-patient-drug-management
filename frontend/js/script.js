/* =====================================================
   MEDINSIGHT AI
   MAIN FRONTEND JAVASCRIPT
===================================================== */


/* =========================
   MOBILE SIDEBAR
========================= */

const mobileMenu = document.getElementById("mobileMenu");

const sidebar = document.getElementById("sidebar");


if (mobileMenu) {

    mobileMenu.addEventListener("click", function () {

        sidebar.classList.toggle("mobile-visible");

    });

}


/* =========================
   NAVIGATION ACTIVE STATE
========================= */

const navItems = document.querySelectorAll(".nav-item");


navItems.forEach(function (item) {

    item.addEventListener("click", function (event) {

        event.preventDefault();


        navItems.forEach(function (nav) {

            nav.classList.remove("active");

        });


        item.classList.add("active");

    });

});


/* =========================
   SEARCH
========================= */

const searchInput = document.getElementById("searchInput");


if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchValue =
            searchInput.value.toLowerCase().trim();


        console.log("Searching for:", searchValue);

    });

}


/* =========================
   NOTIFICATION
========================= */

const notificationBtn =
    document.getElementById("notificationBtn");


if (notificationBtn) {

    notificationBtn.addEventListener("click", function () {

        alert(
            "You have 4 new clinical notifications."
        );

    });

}


/* =========================
   QUICK ACTIONS
========================= */

const quickActions =
    document.querySelectorAll(".quick-action");


quickActions.forEach(function (action) {

    action.addEventListener("click", function (event) {

        event.preventDefault();


        const actionName =
            action.querySelector("strong");


        if (actionName) {

            console.log(
                "Selected:",
                actionName.textContent
            );

        }

    });

});


/* =========================
   TABLE ACTIONS
========================= */

const tableActions =
    document.querySelectorAll(".table-action");


tableActions.forEach(function (button) {

    button.addEventListener("click", function () {

        alert(
            "Patient details will open here."
        );

    });

});


/* =========================
   CARD MORE BUTTON
========================= */

const moreButtons =
    document.querySelectorAll(".more-btn");


moreButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        alert(
            "More AI analytics options will be available here."
        );

    });

});


/* =========================
   INITIALIZATION
========================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "MedInsight AI dashboard loaded successfully."
        );

    }
);
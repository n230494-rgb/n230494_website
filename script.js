/* SHOW DASHBOARD */

function showDashboard(id) {

    document.getElementById("teacher").style.display = "none";
    document.getElementById("class").style.display = "none";
    document.getElementById("edu").style.display = "none";

    document.getElementById("eligibility").style.display = "none";
    document.getElementById("progress").style.display = "none";

    document.getElementById(id).style.display = "block";

    document.getElementById("dashboard").scrollIntoView();
}


/* SHOW DETAILS */

function showContent(id) {

    document.getElementById("eligibility").style.display = "none";
    document.getElementById("progress").style.display = "none";

    document.getElementById(id).style.display = "block";
    document.getElementById(id).scrollIntoView();
}


/* DARK MODE */

function darkMode() {

    document.body.classList.toggle("dark");
    let button = document.querySelector("nav button");
    if (document.body.classList.contains("dark")) {
        button.innerText = "☀️ Light Mode";
    }

    else {
        button.innerText = "🌙 Dark Mode";
    }

}


/* CHECKLIST PROGRESS */
let checks = document.querySelectorAll(".check");
checks.forEach(function(item) {

    item.addEventListener("change", function() {
        let completed =
            document.querySelectorAll(".check:checked").length;

        let percent = completed * 25;
        document.getElementById("checkProgress").innerText =
            percent + "% Completed";
        document.getElementById("careerProgress").value = percent;
        document.getElementById("careerText").innerText =
            percent + "% Completed";
    });
});


/* CURRENT YEAR */

document.getElementById("year").innerText =
    new Date().getFullYear();
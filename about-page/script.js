function openTab(evt, tabName) {
    var i, tabcontent, tablinks;

    // Hide all tab content and remove active class
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
        tabcontent[i].classList.remove("active");
    }

    // Deactivate all tab links
    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // Show the specific tab content with animation
    document.getElementById(tabName).style.display = "block";
    setTimeout(function () {
        document.getElementById(tabName).classList.add("active");
    }, 10); // Delay to ensure display is set before opacity transition

    // Activate the button that opened the tab
    evt.currentTarget.className += " active";
}

// Set the first tab to be active by default
document.addEventListener("DOMContentLoaded", function () {
    document.getElementsByClassName("tablinks")[0].click();
});

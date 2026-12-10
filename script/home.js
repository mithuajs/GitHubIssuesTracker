let allIssues = [];

window.onload = function () {
    document.getElementById("hero-button-all").style.backgroundColor = "#4A00FF";
    document.getElementById("hero-button-all").style.color = "white";
};

const manageSpinner = (status) => {
    if (status == true) {
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("issue-container").classList.add("hidden");
    } else {
        document.getElementById("issue-container").classList.remove("hidden");
        document.getElementById("spinner").classList.add("hidden");
    }
}

const issuesContainer = document.getElementById("issue-container")

const loadIssues = async () => {
    manageSpinner(true)
    const url = 'https://phi-lab-server.vercel.app/api/v1/lab/issues';
    const res = await fetch(url);
    const data = await res.json();
    allIssues = data.data;
    displayIssues(allIssues);

    console.log(data);
    console.log(issuesContainer);
    manageSpinner((false))
}

loadIssues();

let heroBUttonAll = document.getElementById("hero-button-all");
let heroBUttonOpen = document.getElementById("hero-button-open");
let heroBUttonClosed = document.getElementById("hero-button-closed");



function resetStyle() {
    const buttons = [heroBUttonAll, heroBUttonOpen, heroBUttonClosed];
    buttons.forEach(function (allBtn) {
        if (allBtn) {
            allBtn.style.backgroundColor = "";
            allBtn.style.color = "";
        }
    })
}

heroBUttonAll.addEventListener("click", function () {
    manageSpinner(true)
    resetStyle();
    this.style.backgroundColor = "#4A00FF";
    this.style.color = "white";
    displayIssues(allIssues);
    manageSpinner(false)
});
heroBUttonOpen.addEventListener("click", function () {
    manageSpinner(true)
    resetStyle();
    this.style.backgroundColor = "#4A00FF";
    this.style.color = "white";
    const openIssues = allIssues.filter(i => i.status.toLowerCase() === 'open');
    displayIssues(openIssues);
    manageSpinner(false)
});
heroBUttonClosed.addEventListener("click", function () {
    manageSpinner(true)
    resetStyle();
    this.style.backgroundColor = "#4A00FF";
    this.style.color = "white";
    const closedIssues = allIssues.filter(i => i.status.toLowerCase() === 'closed');
    displayIssues(closedIssues);
    manageSpinner(false)
});

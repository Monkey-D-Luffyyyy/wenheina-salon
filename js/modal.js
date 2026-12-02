const servicesDialog = document.querySelector("#services-dialog");
const openServicesLink = document.querySelector("[data-open-services]");
const closeServicesButton = servicesDialog.querySelector(".close-btn");

function openServicesDialog() {
    if (!servicesDialog.open) {
        servicesDialog.showModal();
    }

    if (window.location.hash !== "#services") {
        window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#services`);
    }
}

openServicesLink.addEventListener("click", (event) => {
    event.preventDefault();
    openServicesDialog();
});

closeServicesButton.addEventListener("click", () => {
    servicesDialog.close();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && servicesDialog.open) {
        event.preventDefault();
        servicesDialog.close();
    }
});

servicesDialog.addEventListener("click", (event) => {
    if (event.target === servicesDialog) {
        servicesDialog.close();
    }
});

servicesDialog.addEventListener("close", () => {
    if (window.location.hash === "#services") {
        window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }
});

if (window.location.hash === "#services") {
    openServicesDialog();
}
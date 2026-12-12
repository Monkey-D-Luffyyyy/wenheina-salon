const servicesDialog = document.querySelector("#services-dialog");
const openServicesLinks = document.querySelectorAll("[data-open-services]");
const closeServicesButton = servicesDialog?.querySelector(".close-btn");

if (!servicesDialog) {
    throw new Error("Services dialog markup is missing.");
}

function openServicesDialog() {
    if (!servicesDialog.open) {
        servicesDialog.showModal();
    }

    if (window.location.hash !== "#services") {
        window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#services`);
    }
}

openServicesLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        openServicesDialog();
    });
});

if (closeServicesButton) {
    closeServicesButton.addEventListener("click", () => {
        servicesDialog.close();
    });
}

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
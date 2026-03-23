const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");

fileInput.onchange = () => {
    preview.src = URL.createObjectURL(fileInput.files[0]);
};

function upload() {
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select an image!");
        return;
    }

    document.getElementById("status").innerHTML =
        `<i class="fa-solid fa-spinner fa-spin"></i> Analyzing image...`;

    const formData = new FormData();
    formData.append("file", file);

    fetch("/predict", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
    let icon, colorClass;

    if (data.class === "Healthy") {
        icon = `<i class="fa-solid fa-circle-check icon"></i>`;
        colorClass = "healthy";
    } 
    else if (data.class === "Uncertain") {
        icon = `<i class="fa-solid fa-circle-question icon"></i>`;
        colorClass = "warning";
    }
    else {
        icon = `<i class="fa-solid fa-triangle-exclamation icon"></i>`;
        colorClass = "diseased";
    }

    document.getElementById("status").innerHTML = "✔ Analysis Complete";

    document.getElementById("result").innerHTML =
        `${icon}
         <h2 class="${colorClass}">${data.class}</h2>
         <p>Confidence: ${(data.confidence * 100).toFixed(2)}%</p>
         <small>Detected: ${data.raw_label}</small>`;
})
}
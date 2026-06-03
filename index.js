async function predictPrice() {

    const payload = {
        crop: document.getElementById("crop").value,
        state: document.getElementById("state").value,
        district: document.getElementById("district").value,
        season: document.getElementById("season").value
    };

    console.log("Sending:", payload);

    try {
        const response = await fetch("https://e-mandi-3.onrender.com/ai/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        console.log("Status:", response.status);
        console.log("Response:", data);

        document.getElementById("result").innerHTML =
            JSON.stringify(data);

    } catch (err) {
        console.error(err);
        document.getElementById("result").innerHTML =
            err.message;
    }
}
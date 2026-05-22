function generateQR() {
    alert("QR Generated Successfully");
}

function markAttendance() {
    let roll = document.getElementById("roll").value;

    if(roll === "") {
        alert("Enter Roll Number");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        function(position) {
            alert("Attendance Marked Successfully");
            
            let records = JSON.parse(localStorage.getItem("attendance")) || [];

            records.push({
                roll: roll,
                date: new Date().toLocaleDateString(),
                time: new Date().toLocaleTimeString()
            });

            localStorage.setItem("attendance", JSON.stringify(records));
        },
        function() {
            alert("Enable GPS");
        }
    );
}
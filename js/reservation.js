const reservationForm =
    document.getElementById("reservationForm");

reservationForm.addEventListener(
    "submit",
    function (e) {

        e.preventDefault();

        const nama =
            document.getElementById("nama")
                .value.trim();

        const whatsapp =
            document.getElementById("whatsapp")
                .value.trim();

        const jumlah =
            document.getElementById("jumlah")
                .value.trim();

        const tanggal =
            document.getElementById("tanggal")
                .value;

        const area =
            document.getElementById("area")
                .value;

        if (
            nama === "" ||
            whatsapp === "" ||
            jumlah === "" ||
            tanggal === "" ||
            area === ""
        ) {
            alert(
                "Mohon lengkapi seluruh data reservasi."
            );
            return;
        }

        const regexWA =
            /^(08|\+628)[0-9]{8,13}$/;

        if (!regexWA.test(whatsapp)) {

            alert(
                "Nomor WhatsApp tidak valid."
            );

            return;
        }

        alert(
            `Terima kasih ${nama}!\nReservasi Anda berhasil dikirim.`
        );

        reservationForm.reset();

    });
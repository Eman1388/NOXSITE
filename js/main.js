
(function () {

    "use strict";

    // =========================
    // Testimonials
    // =========================

    var q = document.getElementById("tq");
    var tn = document.getElementById("tn");
    var tr = document.getElementById("tr");

    if (q && tn && tr) {

        var testimonials = [
            [
                "NOX وب‌سایتی حرفه‌ای و متناسب با هویت برند ما طراحی کرد. همکاری با این تیم تجربه‌ای مثبت بود.",
                "آرمان رضایی",
                "مدیرعامل، تک‌برند"
            ],
            [
                "طراحی هویت بصری جدید به برند ما انسجام بیشتری بخشید و فرایند راه‌اندازی به‌خوبی انجام شد.",
                "سارا احمدی",
                "بنیان‌گذار، استودیو لومِن"
            ],
            [
                "تیمی منظم و متمرکز که روی کیفیت کار و جزئیات پروژه توجه دارد.",
                "رضا کریمی",
                "مدیر بازاریابی، اوربیت"
            ]
        ];

        var index = 0;

        var dots = document.querySelectorAll(".dots i");
        var buttons = document.querySelectorAll(".ctl button");

        function showTestimonial() {

            q.textContent = testimonials[index][0];
            tn.textContent = testimonials[index][1];
            tr.textContent = testimonials[index][2];

            dots.forEach(function (dot, i) {

                dot.classList.toggle("on", i === index);

            });

        }

        buttons.forEach(function (button) {

            button.addEventListener("click", function () {

                var direction = Number(button.dataset.d);

                if (direction !== 1 && direction !== -1) {
                    return;
                }

                index = (
                    index + direction + testimonials.length
                ) % testimonials.length;

                showTestimonial();

            });

        });

        showTestimonial();

    }


    // =========================
    // Contact Form
    // =========================

    var form = document.getElementById("cf");
    var message = document.getElementById("msg");

    if (form && message) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            var name = form.elements["n"]?.value.trim();
            var email = form.elements["e"]?.value.trim();
            var text = form.elements["m"]?.value.trim();

            if (
                !name ||
                !email ||
                !text ||
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
            ) {

                message.textContent =
                    "لطفاً نام، ایمیل معتبر و پیام خود را وارد کنید.";

                return;

            }

            var subject = encodeURIComponent(
                "درخواست همکاری از طرف " + name
            );

            var body = encodeURIComponent(
                text + "\n\n" + name + " <" + email + ">"
            );

            message.textContent =
                "در حال باز کردن برنامه ایمیل برای ارسال پیام...";

            window.location.href =
                "mailto:hello@nox.agency?subject=" +
                subject +
                "&body=" +
                body;

        });

    }

})();

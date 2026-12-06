```javascript
(function () {

    // بخش نظرات مشتریان
    var q = document.getElementById("tq");

    if (q) {

        var T = [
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

        var i = 0;
        var d = document.querySelectorAll(".dots i");

        function show() {

            q.textContent = T[i][0];

            document.getElementById("tn").textContent = T[i][1];

            document.getElementById("tr").textContent = T[i][2];

            d.forEach(function (x, k) {
                x.className = k === i ? "on" : "";
            });

        }

        document.querySelectorAll(".ctl button").forEach(function (b) {

            b.onclick = function () {

                i = (i + Number(b.dataset.d) + T.length) % T.length;

                show();

            };

        });

    }


    // فرم ارتباط با ما
    var f = document.getElementById("cf");
    var m = document.getElementById("msg");

    if (f) {

        f.onsubmit = function (e) {

            e.preventDefault();

            var n = f.n.value.trim();
            var em = f.e.value.trim();
            var ms = f.m.value.trim();

            if (
                !n ||
                !ms ||
                !/^\S+@\S+\.\S+$/.test(em)
            ) {

                m.textContent = "لطفاً نام، ایمیل معتبر و پیام خود را وارد کنید.";

                return;

            }

            location.href =
                "mailto:hello@nox.agency?subject=" +
                encodeURIComponent("درخواست همکاری از طرف " + n) +
                "&body=" +
                encodeURIComponent(
                    ms + "\n\n" + n + " <" + em + ">"
                );

            m.textContent = "در حال باز کردن برنامه ایمیل برای ارسال پیام...";

        };

    }

})();
```
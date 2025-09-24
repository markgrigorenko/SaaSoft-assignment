module.exports = {
    content: ["./index.html", "./src/**/*.{vue,ts}"],
    theme: { extend: {} },
    plugins: [require("daisyui")],
    daisyui: {
        themes: [
            {
                mytheme: {
                    primary: "#3B82F6",
                    secondary: "#60A5FA",
                    accent: "#2563EB",
                    neutral: "#3D4451",
                    "base-100": "#F6F6FB",
                    info: "#93C5FD",
                    success: "#22C55E",
                    warning: "#F59E0B",
                    error: "#EF4444"
                }
            }
        ]
    }
}

import { useEffect } from "react";

const TawkMessenger = () => {
    useEffect(() => {
        // Ensure Tawk_API is defined globally
        window.Tawk_API = window.Tawk_API || {};
        window.Tawk_LoadStart = new Date();

        // Dynamically create the script element
        const script = document.createElement("script");
        script.async = true;
        script.src = "https://embed.tawk.to/6654197d9a809f19fb35700d/1iqois13b"; // Your specific widget ID
        script.charset = "UTF-8";
        script.setAttribute("crossorigin", "*");

        // Append the script to the body
        document.body.appendChild(script);

        return () => {
            // This ensures it gets removed when component unmounts (like navigating to /login)
            const existingScript = document.getElementById("tawkScript");
            if (existingScript) {
                document.body.removeChild(existingScript);
            }

            // Also remove the Tawk iframe div that gets added
            const tawkIframe = document.querySelector("iframe[src*='tawk']");
            if (tawkIframe?.parentElement) {
                tawkIframe.parentElement.remove();
            }
        };
    }, []);

    return null;
}

export default TawkMessenger;

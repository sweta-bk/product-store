import "./globals.css";

export const metadata = {
    title: "My Product Store",
    description: "My Product Store ",

};

export default function RootLayout({ children }) {
    return(
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
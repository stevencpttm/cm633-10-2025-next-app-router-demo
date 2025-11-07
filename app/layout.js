import "./globals.css";

export default function ({ children }) {
  return (
    <html>
      <head>
        <title>My Website</title>
      </head>
      <body>{children}</body>
    </html>
  );
}

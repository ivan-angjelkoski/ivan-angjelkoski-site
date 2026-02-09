import '../styles/globals.css';
import Navbar from './Navbar';
import 'highlight.js/styles/github.css';

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<head />
			<body className="bg-brand-100 text-brand-900">
				<header>
					<Navbar />
				</header>
				{children}
			</body>
		</html>
	);
}

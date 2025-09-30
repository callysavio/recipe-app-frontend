import { Link } from "react-router-dom";
function Header() {
    return (
        <div>
            <header className="flex bg-blue-900 text-white justify-between p-4">
                <p className="text-2 border-">CookBookPro</p>
                <ul className="flex gap-10 justify-center">
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/about-us">About</Link>
                    </li>
                    <li>
                        <Link to="/contact-us">Contact Us</Link>
                    </li>
                    <li>
                        <Link to="/register">Register</Link>/
                        <Link to="/login">Login</Link>
                    </li>
                </ul>
            </header>
        </div>
    );
}

export default Header;
